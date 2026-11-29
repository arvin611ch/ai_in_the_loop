"""Shared study board; Python standard library only."""
from contextlib import contextmanager
import argparse
import json
import sqlite3
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


# What still stands between a topic and "agreed", in the order the board checks it.
NEXT_STEPS = ('add notes', 'second contributor', 'assign owner', 'owner must add a note', 'owner confirms')


def next_step(topic):
    """Return the first unmet requirement for resolving a topic, or '' once it is agreed."""
    if topic['resolution']:
        return ''
    authors = {n['author'] for n in topic['notes']}
    if len(authors) < 2:
        return 'second contributor' if authors else 'add notes'
    if not topic['owner']:
        return 'assign owner'
    if topic['owner'] not in authors:
        return 'owner must add a note'
    return 'owner confirms'


class Board:
    def __init__(self, path):
        self.path = str(path)
        with self.connect() as db:
            db.executescript('''
                CREATE TABLE IF NOT EXISTS topics (
                    id INTEGER PRIMARY KEY, title TEXT NOT NULL,
                    owner TEXT NOT NULL DEFAULT '', resolution TEXT NOT NULL DEFAULT '',
                    resolver TEXT NOT NULL DEFAULT '', version INTEGER NOT NULL DEFAULT 0,
                    source TEXT NOT NULL DEFAULT '');
                CREATE TABLE IF NOT EXISTS notes (
                    id INTEGER PRIMARY KEY, topic INTEGER NOT NULL REFERENCES topics(id),
                    author TEXT NOT NULL, explanation TEXT NOT NULL,
                    confidence TEXT NOT NULL, disputed INTEGER NOT NULL);
                CREATE TABLE IF NOT EXISTS publications (
                    id INTEGER PRIMARY KEY, created TEXT DEFAULT CURRENT_TIMESTAMP,
                    publisher TEXT NOT NULL, guide TEXT NOT NULL);
            ''')
            # Boards created before the source field existed get the column added in place.
            if 'source' not in {c['name'] for c in db.execute('PRAGMA table_info(topics)')}:
                db.execute("ALTER TABLE topics ADD COLUMN source TEXT NOT NULL DEFAULT ''")

    @contextmanager
    def connect(self):
        db = sqlite3.connect(self.path, timeout=10)
        db.row_factory = sqlite3.Row
        db.execute('PRAGMA foreign_keys=ON')
        try:
            with db:
                yield db
        finally:
            db.close()

    @staticmethod
    def required(data, key, limit=8000):
        value = data.get(key)
        if not isinstance(value, str) or not value.strip() or len(value) > limit:
            raise ValueError(f'{key}: enter 1–{limit} characters')
        return value.strip()

    def state(self, db=None):
        if db is None:
            with self.connect() as connection:
                return self.state(connection)
        topics = []
        for row in db.execute('SELECT * FROM topics ORDER BY id'):
            topic = dict(row)
            topic['notes'] = [dict(n) for n in db.execute(
                'SELECT * FROM notes WHERE topic=? ORDER BY id', (row['id'],))]
            notes = topic['notes']
            topic['status'] = ('agreed' if topic['resolution'] else
                'not covered' if not notes else
                'disputed' if any(n['disputed'] for n in notes) else
                'low confidence' if any(n['confidence'] == 'low' for n in notes) else
                'needs review')
            topic['next_step'] = next_step(topic)
            topics.append(topic)
        return {'topics': topics, 'publications': [dict(p) for p in db.execute(
            'SELECT * FROM publications ORDER BY id DESC')]}

    def mutate(self, action, data):
        actor = self.required(data, 'actor', 80)
        with self.connect() as db:
            # Serialize read/modify/write, including publishing, across clients.
            db.execute('BEGIN IMMEDIATE')
            if action == 'topics':
                db.execute('INSERT INTO topics(title) VALUES (?)',
                           (self.required(data, 'title', 200),))
            elif action == 'publish':
                topics = self.state(db)['topics']
                if not topics or any(t['status'] != 'agreed' for t in topics):
                    raise ValueError('Every topic must be covered and explicitly agreed before publishing')
                guide = '\n\n'.join(f"## {t['title']}\n\n{t['resolution']}\n\n"
                                    f"Source: {t['source'] or '(not recorded)'}\n\nReviewed by: {t['resolver']}"
                                    for t in topics)
                db.execute('INSERT INTO publications(publisher,guide) VALUES (?,?)', (actor, guide))
            elif action in ('notes', 'owner', 'resolve'):
                if type(data.get('topic')) is not int:
                    raise ValueError('Topic id must be an integer')
                topic = db.execute('SELECT * FROM topics WHERE id=?', (data.get('topic'),)).fetchone()
                if topic is None:
                    raise ValueError('Topic does not exist')
                if type(data.get('version')) is not int or data['version'] != topic['version']:
                    raise ValueError('This topic changed. Refresh, review the latest notes, and try again')
                if action == 'notes':
                    confidence = data.get('confidence')
                    if confidence not in ('low', 'medium', 'high'):
                        raise ValueError('Invalid confidence')
                    if type(data.get('disputed')) is not bool:
                        raise ValueError('Disputed must be true or false')
                    db.execute('INSERT INTO notes(topic,author,explanation,confidence,disputed) VALUES (?,?,?,?,?)',
                        (topic['id'], actor, self.required(data, 'explanation'), confidence, data['disputed']))
                    db.execute("UPDATE topics SET resolution='', resolver='', source='' WHERE id=?", (topic['id'],))
                elif action == 'owner':
                    db.execute('UPDATE topics SET owner=? WHERE id=?',
                               (self.required(data, 'owner', 80), topic['id']))
                else:
                    authors = {r['author'] for r in db.execute('SELECT author FROM notes WHERE topic=?', (topic['id'],))}
                    if len(authors) < 2 or actor not in authors:
                        raise ValueError('Two distinct named contributors must add notes; one of them must review the resolution')
                    if actor != topic['owner']:
                        raise ValueError('The assigned owner must record the resolution')
                    db.execute('UPDATE topics SET resolution=?,resolver=?,source=? WHERE id=?',
                               (self.required(data, 'resolution'), actor,
                                self.required(data, 'source', 500), topic['id']))
                db.execute('UPDATE topics SET version=version+1 WHERE id=?', (topic['id'],))
            else:
                raise ValueError('Unknown action')
            return self.state(db)


def handler(board):
    class Handler(BaseHTTPRequestHandler):
        def reply(self, status, body, content_type='application/json; charset=utf-8'):
            payload = body.encode() if isinstance(body, str) else json.dumps(body).encode()
            self.send_response(status)
            self.send_header('Content-Type', content_type)
            self.send_header('Content-Length', str(len(payload)))
            self.send_header('Cache-Control', 'no-store')
            self.send_header('X-Content-Type-Options', 'nosniff')
            self.end_headers()
            self.wfile.write(payload)

        def do_GET(self):
            if self.path == '/api/board':
                self.reply(200, board.state())
            elif self.path == '/':
                self.reply(200, Path(__file__).with_name('index.html').read_text(encoding='utf-8'), 'text/html; charset=utf-8')
            else:
                self.reply(404, {'error': 'Not found'})

        def do_POST(self):
            try:
                length = int(self.headers.get('Content-Length', '0'))
                if length <= 0 or length > 50000:
                    raise ValueError('Invalid request size')
                data = json.loads(self.rfile.read(length))
                if not isinstance(data, dict):
                    raise ValueError('Expected a JSON object')
                if not self.path.startswith('/api/'):
                    self.reply(404, {'error': 'Not found'})
                    return
                self.reply(200, board.mutate(self.path[5:], data))
            except (ValueError, TypeError, sqlite3.IntegrityError) as exc:
                self.reply(400, {'error': str(exc)})

    return Handler


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--host', default='127.0.0.1')
    parser.add_argument('--port', type=int, default=8000)
    parser.add_argument('--db', default='board.sqlite3')
    args = parser.parse_args()
    server = ThreadingHTTPServer((args.host, args.port), handler(Board(args.db)))
    print(f'Study Alignment Board: http://{args.host}:{args.port}', flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == '__main__':
    main()
