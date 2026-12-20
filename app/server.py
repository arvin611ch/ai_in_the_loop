"""Shared study board; Python standard library only."""
from contextlib import contextmanager
import argparse
import json
import sqlite3
import secrets
from urllib.parse import urlsplit, parse_qs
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


def flagged_by(topic):
    """Names of the members whose notes on this topic are marked as disagreeing, in note order."""
    return list(dict.fromkeys(n['author'] for n in topic['notes'] if n['disputed']))


def guide_text(topics):
    """The Markdown that publishing stores. Same layout as guideText in the Worker.

    A confirmed topic can still hold notes marked as disagreeing, because the owner alone
    confirms. The guide names who flagged them, so a reader of the download can ask.
    The line sits right under the conclusion. "Reviewed by" stays the last line of a topic.
    """
    sections = []
    for t in topics:
        flagged = flagged_by(t)
        sections.append(
            f"## {t['title']}\n\n{t['resolution']}\n\n"
            + (f"Disagreement flagged by: {', '.join(flagged)}\n\n" if flagged else '')
            + f"Source: {t['source'] or '(not recorded)'}\n\nReviewed by: {t['resolver']}"
        )
    return '\n\n'.join(sections)


def guide_evidence(topics):
    return [
        {'title': t['title'], 'notes': [
            dict(author=n['author'], explanation=n['explanation'],
                 confidence=n['confidence'], disputed=bool(n['disputed']))
            for n in t['notes']
        ]}
        for t in topics
    ]


class Board:
    def __init__(self, path):
        self.path = str(path)
        with self.connect() as db:
            db.executescript(
                '''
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
            '''
            )
            # Boards created before the source field existed get the column added in place.
            if 'source' not in {c['name'] for c in db.execute('PRAGMA table_info(topics)')}:
                db.execute("ALTER TABLE topics ADD COLUMN source TEXT NOT NULL DEFAULT ''")

            db.executescript(
                """
                CREATE INDEX IF NOT EXISTS notes_topic ON notes(topic);
                CREATE TABLE IF NOT EXISTS rooms(id INTEGER PRIMARY KEY, name TEXT NOT NULL);
                INSERT OR IGNORE INTO rooms VALUES(1,'共用示範組');
                CREATE TABLE IF NOT EXISTS members(id INTEGER PRIMARY KEY, room INTEGER, name TEXT, UNIQUE(room,name));
                CREATE TABLE IF NOT EXISTS activity(id INTEGER PRIMARY KEY, room INTEGER, created TEXT DEFAULT CURRENT_TIMESTAMP,
                    actor TEXT, action TEXT, topic INTEGER, title TEXT, disputed INTEGER);
            """
            )
            db.execute("CREATE INDEX IF NOT EXISTS activity_room ON activity(room,id)")
            for table, column, definition in [
                ('topics', 'room', 'INTEGER NOT NULL DEFAULT 1'),
                ('topics', 'creator', "TEXT NOT NULL DEFAULT ''"),
                ('topics', 'hidden', 'INTEGER NOT NULL DEFAULT 0'),
                ('publications', 'room', 'INTEGER NOT NULL DEFAULT 1'),
                ('publications', 'evidence', 'TEXT'),
            ]:
                if column not in {c['name'] for c in db.execute(f'PRAGMA table_info({table})')}:
                    db.execute(f'ALTER TABLE {table} ADD COLUMN {column} {definition}')
            db.execute(
                "INSERT OR IGNORE INTO members(room,name) SELECT t.room,n.author FROM notes n JOIN topics t ON n.topic=t.id"
            )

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
        if (
            not isinstance(value, str)
            or not value.strip()
            or len(value) > limit
            or len(value.encode('utf-8', 'ignore').decode('utf-8')) != len(value)
        ):
            raise ValueError(f'{key}: enter 1–{limit} characters')
        return value.strip()

    def state(self, db=None, room=1, since=None):
        if db is None:
            with self.connect() as connection:
                connection.execute('BEGIN')
                return self.state(connection, room, since)
        group = db.execute('SELECT name FROM rooms WHERE id=?', (room,)).fetchone()
        if not group:
            raise ValueError('找不到這個小組，請檢查邀請碼。')
        revision = db.execute('SELECT COALESCE(MAX(id),0) FROM activity WHERE room=?', (room,)).fetchone()[0]
        if str(revision) == since:
            return {'unchanged': True, 'revision': revision}
        topics = []
        for row in db.execute('SELECT * FROM topics WHERE room=? AND hidden=0 ORDER BY id', (room,)):
            topic = dict(row)
            topic['notes'] = [
                dict(n) for n in db.execute('SELECT * FROM notes WHERE topic=? ORDER BY id', (row['id'],))
            ]
            notes = topic['notes']
            topic['status'] = (
                'agreed'
                if topic['resolution']
                else 'not covered'
                if not notes
                else 'disputed'
                if any(n['disputed'] for n in notes)
                else 'low confidence'
                if any(n['confidence'] == 'low' for n in notes)
                else 'needs review'
            )
            topic['next_step'] = next_step(topic)
            topics.append(topic)
        publications = [
            dict(p, evidence=json.loads(p['evidence']) if p['evidence'] else None)
            # Match the Worker: guide versions start at 1 in each room.
            for p in db.execute(
                'SELECT ROW_NUMBER() OVER (ORDER BY p.id) AS id, created, publisher, guide, room, evidence '
                'FROM publications p WHERE room=? ORDER BY p.id DESC', (room,)
            )
        ]
        return {
            'revision': revision,
            'room': room,
            'name': group['name'],
            'members': [
                dict(r) for r in db.execute('SELECT id,name FROM members WHERE room=? ORDER BY id', (room,))
            ],
            'events': [
                dict(r)
                for r in db.execute(
                    'SELECT created,actor,action,topic,title,disputed FROM activity WHERE room=? ORDER BY id DESC LIMIT 1000',
                    (room,),
                )
            ],
            'topics': topics,
            'publications': publications,
            # True when publishing now would repeat the newest guide. The page reads this
            # instead of rebuilding the guide text itself.
            'guide_current': bool(
                topics
                and publications
                and all(t['status'] == 'agreed' for t in topics)
                and publications[0]['guide'] == guide_text(topics)
                and publications[0]['evidence'] == guide_evidence(topics)
            ),
        }

    def mutate(self, action, data, room=1):
        actor = self.required(data, 'actor', 80)
        with self.connect() as db:
            # Serialize read/modify/write, including publishing, across clients.
            db.execute('BEGIN IMMEDIATE')
            topic_id, title = None, ''
            if action == 'create':
                room = secrets.randbelow(900000000000) + 100000000000
                db.execute('INSERT INTO rooms VALUES(?,?)', (room, self.required(data, 'name', 80)))
            if not db.execute('SELECT 1 FROM rooms WHERE id=?', (room,)).fetchone():
                raise ValueError('找不到這個小組，請檢查邀請碼。')
            if room != 1 and action not in ('create', 'join'):
                member = db.execute(
                    'SELECT id FROM members WHERE room=? AND name=?', (room, actor)
                ).fetchone()
                if not member or member['id'] != data.get('member'):
                    raise ValueError('請先加入小組。')
            joined = db.execute('INSERT OR IGNORE INTO members(room,name) VALUES(?,?)', (room, actor))
            if action in ('create', 'join'):
                if not joined.rowcount:
                    return self.state(db, room)
            elif action == 'topics':
                count = db.execute(
                    'SELECT COUNT(*) FROM topics WHERE room=? AND hidden=0', (room,)
                ).fetchone()[0]
                if count >= 200:
                    raise ValueError('This classroom board has reached its 200-topic limit')
                title = self.required(data, 'title', 200)
                topic_id = db.execute(
                    'INSERT INTO topics(title,room,creator) VALUES (?,?,?)', (title, room, actor)
                ).lastrowid
            elif action == 'publish':
                state = self.state(db, room)
                topics = state['topics']
                if not topics or any(t['status'] != 'agreed' for t in topics):
                    raise ValueError('Every topic must be covered and explicitly agreed before publishing')
                guide = guide_text(topics)
                history = state['publications']
                if state['guide_current']:
                    return {**state, 'duplicate': True}
                if len(history) >= 100:
                    raise ValueError('已達 100 版指南上限。')
                db.execute(
                    'INSERT INTO publications(publisher,guide,room,evidence) VALUES (?,?,?,?)',
                    (actor, guide, room, json.dumps(guide_evidence(topics), ensure_ascii=False))
                )
            elif action in ('notes', 'owner', 'resolve', 'rename', 'remove', 'edit'):
                if type(data.get('topic')) is not int:
                    raise ValueError('Topic id must be an integer')
                topic = db.execute(
                    'SELECT * FROM topics WHERE id=? AND room=? AND hidden=0', (data.get('topic'), room)
                ).fetchone()
                if topic is None:
                    raise ValueError('Topic does not exist')
                if type(data.get('version')) is not int or data['version'] != topic['version']:
                    raise ValueError('This topic changed. Refresh, review the latest notes, and try again')
                topic_id, title = topic['id'], topic['title']
                reopen = False
                if action in ('notes', 'edit'):
                    confidence = data.get('confidence')
                    if confidence not in ('low', 'medium', 'high'):
                        raise ValueError('Invalid confidence')
                    if type(data.get('disputed')) is not bool:
                        raise ValueError('Disputed must be true or false')
                    values = (
                        self.required(data, 'explanation'),
                        confidence,
                        data['disputed'],
                        topic_id,
                        actor,
                    )
                    if action == 'edit':
                        if (
                            type(data.get('note')) is not int
                            or not db.execute(
                                'UPDATE notes SET explanation=?,confidence=?,disputed=? WHERE topic=? AND author=? AND id=?',
                                (*values, data['note']),
                            ).rowcount
                        ):
                            raise ValueError('只能修改自己的筆記。')
                    else:
                        count = db.execute(
                            'SELECT COUNT(*) FROM notes WHERE topic=?', (topic_id,)
                        ).fetchone()[0]
                        if count >= 100:
                            raise ValueError('Note limit reached for this topic')
                        db.execute(
                            'INSERT INTO notes(explanation,confidence,disputed,topic,author) VALUES (?,?,?,?,?)',
                            values,
                        )
                    reopen = True
                elif action == 'owner':
                    owner = self.required(data, 'owner', 80)
                    if (
                        room != 1
                        and not db.execute(
                            'SELECT 1 FROM members WHERE room=? AND name=?', (room, owner)
                        ).fetchone()
                    ):
                        raise ValueError('請選擇組員。')
                    reopen = owner != topic['owner']
                    db.execute('UPDATE topics SET owner=? WHERE id=?', (owner, topic_id))
                elif action == 'rename':
                    title = self.required(data, 'title', 200)
                    reopen = title != topic['title']
                    db.execute('UPDATE topics SET title=? WHERE id=?', (title, topic_id))
                elif action == 'remove':
                    if (
                        topic['creator'] != actor
                        or db.execute('SELECT 1 FROM notes WHERE topic=?', (topic_id,)).fetchone()
                    ):
                        raise ValueError('只能刪除自己建立且沒有筆記的主題。')
                    db.execute('UPDATE topics SET hidden=1 WHERE id=?', (topic_id,))
                else:
                    authors = {
                        r['author']
                        for r in db.execute('SELECT author FROM notes WHERE topic=?', (topic['id'],))
                    }
                    if len(authors) < 2 or actor not in authors:
                        raise ValueError(
                            'Two distinct named contributors must add notes; one of them must review the resolution'
                        )
                    if actor != topic['owner']:
                        raise ValueError('The assigned owner must record the resolution')
                    db.execute(
                        'UPDATE topics SET resolution=?,resolver=?,source=? WHERE id=?',
                        (
                            self.required(data, 'resolution'),
                            actor,
                            self.required(data, 'source', 500),
                            topic['id'],
                        ),
                    )
                if reopen:
                    db.execute(
                        "UPDATE topics SET resolution='', resolver='', source='' WHERE id=?", (topic_id,)
                    )
                db.execute('UPDATE topics SET version=version+1 WHERE id=?', (topic['id'],))
            else:
                raise ValueError('Unknown action')
            db.execute(
                'INSERT INTO activity(room,actor,action,topic,title,disputed) VALUES(?,?,?,?,?,?)',
                (
                    room,
                    actor,
                    action,
                    topic_id,
                    title,
                    int(data['disputed']) if action in ('notes', 'edit') else None,
                ),
            )
            return self.state(db, room)


def handler(board):
    class Handler(BaseHTTPRequestHandler):
        def reply(self, status, body, content_type='application/json; charset=utf-8'):
            payload = (
                body.encode()
                if isinstance(body, str)
                else json.dumps(body, ensure_ascii=False, separators=(',', ':')).encode()
            )
            self.send_response(status)
            self.send_header('Content-Type', content_type)
            self.send_header('Content-Length', str(len(payload)))
            self.send_header('Cache-Control', 'no-store')
            self.send_header('X-Content-Type-Options', 'nosniff')
            self.end_headers()
            self.wfile.write(payload)

        def do_GET(self):
            if urlsplit(self.path).path == '/api/board':
                try:
                    since = parse_qs(urlsplit(self.path).query).get('since', [None])[0]
                    self.reply(200, board.state(room=self.room_id(), since=since))
                except ValueError as exc:
                    self.reply(400, {'error': str(exc)})
            elif self.path == '/':
                self.reply(
                    200,
                    Path(__file__).with_name('index.html').read_text(encoding='utf-8'),
                    'text/html; charset=utf-8',
                )
            else:
                self.reply(404, {'error': 'Not found'})

        def room_id(self):
            codes = parse_qs(urlsplit(self.path).query, keep_blank_values=True).get('room', ['1'])
            code = codes[0]
            if len(codes) != 1 or (
                code != '1' and not (len(code) == 12 and code.isascii() and code.isdigit() and code[0] != '0')
            ):
                raise ValueError('邀請碼格式不正確。')
            return int(code)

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
                self.reply(200, board.mutate(urlsplit(self.path).path[5:], data, self.room_id()))
            except (ValueError, TypeError, sqlite3.IntegrityError) as exc:
                self.reply(400, {'error': str(exc)})

    return Handler


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--host', default='127.0.0.1')
    parser.add_argument('--port', type=int, default=8000)
    parser.add_argument('--db', default='board.sqlite3')
    parser.add_argument('--demo', action='store_true', help='Create a new sample room and print its URL')
    args = parser.parse_args()
    board = Board(args.db)
    server = ThreadingHTTPServer((args.host, args.port), handler(board))
    try:
        fragment = ''
        if args.demo:
            from app.demo import create_demo

            fragment = f'#{create_demo(board)}'
        host = '127.0.0.1' if args.host == '0.0.0.0' else args.host
        print(f'Study Alignment Board: http://{host}:{server.server_port}/{fragment}', flush=True)
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == '__main__':
    main()
