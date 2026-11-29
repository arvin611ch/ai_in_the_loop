"""Run two technical workflows with HTTP clients, not research participants."""
import json
import platform
import sys
import tempfile
import threading
from datetime import datetime, timezone
from http.server import ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, build_opener

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from app.server import Board, handler


def run_scenario(name, workflow):
    with tempfile.TemporaryDirectory() as directory:
        database = Board(Path(directory) / 'verification.sqlite3')
        request_handler = handler(database)
        request_handler.log_message = lambda *args: None
        server = ThreadingHTTPServer(('127.0.0.1', 0), request_handler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        clients = {name: build_opener() for name in ('A', 'B', 'outsider')}
        events = []

        def call(action=None, client='A', expected=200, **data):
            url = f'http://127.0.0.1:{server.server_port}/api/{action or "board"}'
            payload = json.dumps({'actor': client, **data}).encode('utf-8') if action else None
            request = Request(url, data=payload, headers={'Content-Type': 'application/json'})
            try:
                response = clients[client].open(request, timeout=10)
            except HTTPError as error:
                response = error
            with response:
                code = response.code
                result = json.loads(response.read())
            assert code == expected, (action, expected, code, result)
            events.append({'action': action or 'read', 'client': client, 'http_status': code,
                           'check': 'passed', **({'message': result['error']} if code != 200 else {})})
            return result

        def edit(action, topic_id=1, client='A', expected=200, **data):
            if action == 'resolve':
                data.setdefault('source', 'Technical-verification fixture; no participant claim')
            current = next(t for t in call(client=client)['topics'] if t['id'] == topic_id)
            return call(action, client=client, expected=expected,
                        topic=topic_id, version=current['version'], **data)

        def note(topic_id=1, client='A', confidence='high', disputed=False):
            return edit('notes', topic_id, client, explanation=f'{client}: technical verification note',
                        confidence=confidence, disputed=disputed)

        try:
            checks = workflow(call, edit, note)
            state = call(client='B')
            assert state == call(client='A'), 'Independent clients disagree'
            assert Board(database.path).state() == state, 'State did not persist'
            checks.extend(['independent clients read the same state', 'state survives database reopen'])
            return {'name': name, 'result': 'passed', 'checks': checks, 'events': events,
                    'topics': len(state['topics']), 'publications': len(state['publications'])}
        finally:
            server.shutdown()
            server.server_close()
            thread.join()


def coverage(call, edit, note):
    call('topics', title='Covered topic')
    call('topics', title='Initially missing topic')
    assert all(t['status'] == 'not covered' for t in call(client='B')['topics'])
    call('publish', expected=400)
    assert note(confidence='low')['topics'][0]['status'] == 'low confidence'
    assert note(client='B', disputed=True)['topics'][0]['status'] == 'disputed'
    edit('resolve', client='B', resolution='No owner yet', expected=400)
    edit('owner', owner='B')
    edit('resolve', client='outsider', resolution='Not a contributor', expected=400)
    assert edit('resolve', client='B', resolution='Checked shared conclusion')['topics'][0]['status'] == 'agreed'
    call('publish', expected=400)
    note(topic_id=2)
    note(topic_id=2, client='B')
    edit('owner', topic_id=2, owner='B')
    edit('resolve', topic_id=2, client='B', resolution='Second checked conclusion')
    published = call('publish', client='B')['publications'][0]
    assert 'Covered topic' in published['guide'] and 'Initially missing topic' in published['guide']
    return ['uncovered, low-confidence and disputed states observed by a second client',
            'missing owner and outsider resolution rejected',
            'uncovered topic blocks publication', 'reviewed two-topic guide publishes successfully']


def reopening(call, edit, note):
    call('topics', title='Reopening and snapshot topic')
    note()
    assert note(client='B')['topics'][0]['status'] == 'needs review'
    edit('owner', owner='A')
    edit('resolve', resolution='First checked conclusion')
    first = call('publish')['publications'][0]
    call('owner', client='B', topic=1, version=0, owner='B', expected=400)
    assert note(client='B', disputed=True)['topics'][0]['status'] == 'disputed'
    assert call()['publications'][0] == first
    call('publish', expected=400)
    edit('resolve', resolution='Revised checked conclusion')
    publications = call('publish')['publications']
    assert len(publications) == 2 and publications[1] == first
    assert 'Revised checked conclusion' in publications[0]['guide']
    return ['high confidence alone does not imply agreement', 'stale edit rejected',
            'new disputed note reopens review and blocks publication',
            'old published snapshot unchanged after revision', 'second guide version publishes after re-review']


if __name__ == '__main__':
    report = {'recorded_at_utc': datetime.now(timezone.utc).isoformat(),
              'method': 'Two automated local HTTP-client scenarios; no browser or external human participants',
              'python': platform.python_version(), 'platform': platform.system(),
              'scenarios': [run_scenario('coverage and owner handoff', coverage),
                            run_scenario('stale edits, reopening and guide snapshots', reopening)]}
    target = Path(__file__).with_name('evidence') / 'technical-workflows.json'
    target.write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')
    print(f'{target}: {len(report["scenarios"])} technical scenarios passed')
