import json
import tempfile
import threading
import unittest
from concurrent.futures import ThreadPoolExecutor
from http.server import ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from app.server import NEXT_STEPS, Board, guide_text, handler


class BoardTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.board = Board(Path(self.temp.name) / 'test.sqlite3')
        self.board.mutate('topics', {'actor': 'Alice', 'title': 'Transactions'})

    def tearDown(self):
        self.temp.cleanup()

    def act(self, action, actor='Alice', **extra):
        t = self.board.state()['topics'][0]
        return self.board.mutate(action, dict(actor=actor, topic=t['id'], version=t['version'], **extra))

    def note(self, actor='Alice', **extra):
        return self.act('notes', actor, explanation='Atomicity means all or nothing',
                        confidence=extra.get('confidence', 'high'), disputed=extra.get('disputed', False))

    def ready(self):
        self.note()
        self.note('Bob')
        self.act('owner', owner='Bob')
        return self.act('resolve', 'Bob', resolution='Checked against lecture notes: all or nothing.',
                        source='Week 5 slides, p. 12')

    def test_guide_keeps_published_notes_even_if_summary_is_unchanged(self):
        topic = self.ready()['topics'][0]
        self.act('publish')
        self.act('edit', note=topic['notes'][0]['id'], explanation='Changed', confidence='low', disputed=False)
        self.act('resolve', 'Bob', resolution=topic['resolution'], source=topic['source'])
        self.assertFalse(self.board.state()['guide_current'])
        latest, first = self.act('publish')['publications']
        self.assertEqual(first['guide'], latest['guide'])
        self.assertFalse(first['evidence'][0]['notes'][0]['disputed'])
        self.assertEqual(first['evidence'][0]['notes'][0]['explanation'], topic['notes'][0]['explanation'])
        self.assertEqual(latest['evidence'][0]['notes'][0]['explanation'], 'Changed')
        self.assertTrue(self.act('publish')['duplicate'])
        with self.board.connect() as db:
            db.execute('UPDATE publications SET evidence=NULL')
        new, old, _ = self.act('publish')['publications']
        self.assertIsNone(old['evidence'])
        self.assertEqual(new['evidence'], latest['evidence'])

    def test_empty_topic_is_uncovered(self):
        self.assertEqual(self.board.state()['topics'][0]['status'], 'not covered')

    def test_high_confidence_does_not_automatically_agree(self):
        self.assertEqual(self.note()['topics'][0]['status'], 'needs review')

    def test_low_confidence_visible(self):
        self.assertEqual(self.note(confidence='low')['topics'][0]['status'], 'low confidence')

    def test_dispute_overrides_confidence(self):
        self.note(confidence='low')
        self.assertEqual(self.note('Bob', disputed=True)['topics'][0]['status'], 'disputed')

    def test_single_person_cannot_resolve(self):
        self.note()
        self.act('owner', owner='Alice')
        with self.assertRaises(ValueError):
            self.act('resolve', resolution='Self approved', source='Slides')

    def test_only_assigned_contributor_can_resolve(self):
        self.note()
        self.note('Bob')
        self.act('owner', owner='Bob')
        with self.assertRaises(ValueError):
            self.act('resolve', resolution='Wrong reviewer', source='Slides')

    def test_publishing_snapshot_and_reopening(self):
        self.ready()
        published = self.act('publish')['publications'][0]['guide']
        self.note(disputed=True)
        state = self.board.state()
        self.assertEqual(state['topics'][0]['status'], 'disputed')
        self.assertEqual(state['publications'][0]['guide'], published)
        with self.assertRaises(ValueError):
            self.act('publish')

    def test_publish_blocked_for_uncovered_and_empty_board(self):
        with self.assertRaises(ValueError):
            self.act('publish')
        empty = Board(Path(self.temp.name) / 'empty.sqlite3')
        with self.assertRaises(ValueError):
            empty.mutate('publish', {'actor': 'Alice'})

    def test_invalid_note_rolls_back(self):
        with self.assertRaises(ValueError):
            self.act('notes', explanation='test', confidence='certain', disputed=False)
        self.assertEqual(self.board.state()['topics'][0]['notes'], [])

    def test_blank_names_rejected(self):
        with self.assertRaises(ValueError):
            self.act('owner', actor=' ', owner='Bob')

    def test_topic_id_rejects_booleans_and_non_integer_types(self):
        before = self.board.state()
        for action in ('notes', 'owner', 'resolve'):
            for invalid in (True, False, 1.0, '1', None, [], {}):
                with self.subTest(action=action, topic=invalid):
                    with self.assertRaisesRegex(ValueError, 'Topic id must be an integer'):
                        self.board.mutate(action, {
                            'actor': 'Alice', 'topic': invalid, 'version': 0,
                            'owner': 'Bob', 'explanation': 'Test',
                            'confidence': 'high', 'disputed': False,
                            'resolution': 'Test',
                        })
        self.assertEqual(self.board.state(), before)

    def test_next_step_names_the_first_unmet_requirement(self):
        step = lambda: self.board.state()['topics'][0]['next_step']
        self.assertEqual(step(), 'add notes')
        self.note()
        self.assertEqual(step(), 'second contributor')
        self.note()  # a second note by the same person is still one contributor
        self.assertEqual(step(), 'second contributor')
        self.note('Bob')
        self.assertEqual(step(), 'assign owner')
        self.act('owner', owner='Carol')  # Carol wrote no note, so she cannot resolve yet
        self.assertEqual(step(), 'owner must add a note')
        with self.assertRaises(ValueError):
            self.act('resolve', 'Carol', resolution='Not a contributor', source='Slides')
        self.act('owner', owner='Bob')
        self.assertEqual(step(), 'owner confirms')
        self.act('resolve', 'Bob', resolution='Checked against lecture notes.', source='Slides')
        self.assertEqual(step(), '')
        self.note(disputed=True)  # a new note reopens the topic for the same owner
        self.assertEqual(step(), 'owner confirms')

    def test_frontend_has_text_for_every_next_step(self):
        page = (Path(__file__).resolve().parents[1] / 'app' / 'index.html').read_text(encoding='utf-8')
        for code in NEXT_STEPS:
            with self.subTest(code=code):
                self.assertIn(f"'{code}':", page)

    def test_resolution_requires_a_source(self):
        self.note()
        self.note('Bob')
        self.act('owner', owner='Bob')
        for source in (None, '', '   ', 'x' * 501):
            with self.subTest(source=source):
                with self.assertRaisesRegex(ValueError, 'source'):
                    self.act('resolve', 'Bob', resolution='Agreed', source=source)
        self.assertEqual(self.board.state()['topics'][0]['status'], 'needs review')

    def test_source_is_published_and_cleared_by_a_new_note(self):
        self.ready()
        guide = self.act('publish')['publications'][0]['guide']
        self.assertIn('Source: Week 5 slides, p. 12', guide)
        topic = self.note('Bob', disputed=True)['topics'][0]
        self.assertEqual((topic['resolution'], topic['source']), ('', ''))

    def test_guide_names_who_flagged_a_disagreement(self):
        self.note()
        self.note('Bob', disputed=True)
        self.note('Carol', disputed=True)
        self.note('Bob', disputed=True)  # two flagged notes by Bob, one name
        self.act('owner', owner='Alice')
        state = self.act('resolve', resolution='Alice confirms her own answer.', source='Slides p. 14')
        self.assertEqual(state['topics'][0]['status'], 'agreed')  # the owner alone decides
        guide = self.act('publish')['publications'][0]['guide']
        self.assertEqual(guide, '## Transactions\n\nAlice confirms her own answer.\n\n'
                                'Disagreement flagged by: Bob, Carol\n\nSource: Slides p. 14\n\nReviewed by: Alice')

    def test_guide_without_a_flag_has_no_disagreement_line(self):
        self.ready()
        self.assertNotIn('Disagreement', self.act('publish')['publications'][0]['guide'])

    def test_flag_added_or_withdrawn_after_publishing_changes_the_next_guide(self):
        self.ready()
        first = self.act('publish')['publications'][0]['guide']
        note = self.board.state()['topics'][0]['notes'][0]
        confirm = lambda: self.act('resolve', 'Bob', resolution='Checked against lecture notes: all or nothing.',
                                   source='Week 5 slides, p. 12')
        edit = lambda disputed: self.act('edit', note=note['id'], explanation=note['explanation'],
                                         confidence='high', disputed=disputed)
        edit(True)  # Alice now disagrees; Bob confirms the same words again
        confirm()
        second = self.act('publish')
        self.assertNotIn('duplicate', second)
        self.assertEqual(second['publications'][0]['guide'],
                         first.replace('\n\nSource:', '\n\nDisagreement flagged by: Alice\n\nSource:'))
        edit(False)  # Alice withdraws the flag, so the line goes away in the next version
        confirm()
        self.assertEqual(self.act('publish')['publications'][0]['guide'], first)
        self.assertEqual(len(self.board.state()['publications']), 3)

    def test_guide_current_tells_the_page_when_publishing_would_repeat(self):
        current = lambda: self.board.state()['guide_current']
        self.assertFalse(current())  # nothing agreed, nothing published
        self.ready()
        self.assertFalse(current())  # agreed, but no guide yet
        self.act('publish')
        self.assertTrue(current())
        self.assertIn('duplicate', self.act('publish'))  # the server agrees with its own flag
        self.note('Alice', disputed=True)  # reopened
        self.assertFalse(current())
        self.act('resolve', 'Bob', resolution='Checked against lecture notes: all or nothing.',
                 source='Week 5 slides, p. 12')
        self.assertFalse(current())  # same conclusion, but the guide now names Alice
        self.act('publish')
        self.assertTrue(current())
        self.board.mutate('topics', {'actor': 'Alice', 'title': 'Isolation'})
        self.assertFalse(current())  # a new uncovered topic

    def test_page_reads_guide_current_instead_of_rebuilding_the_guide(self):
        page = (Path(__file__).resolve().parents[1] / 'app' / 'index.html').read_text(encoding='utf-8')
        self.assertIn('board.guide_current', page)
        # The page never writes guide text. These two strings exist only where a guide is built.
        # 'Reviewed by' is not checked: the guide comparison in #24 reads it to find where a topic ends.
        self.assertNotIn('(not recorded)', page)
        self.assertNotIn('Disagreement flagged by', page)

    def test_guide_matches_the_fixture_shared_with_the_worker(self):
        golden = json.loads((Path(__file__).parent / 'fixtures' / 'guide-golden.json').read_text(encoding='utf-8'))
        board = Board(Path(self.temp.name) / 'golden.sqlite3')
        for wanted in golden['topics']:
            topic = lambda: board.state()['topics'][-1]
            act = lambda action, actor, **extra: board.mutate(
                action, dict(actor=actor, topic=topic()['id'], version=topic()['version'], **extra))
            board.mutate('topics', {'actor': 'Alice', 'title': wanted['title']})
            for n in wanted['notes']:
                act('notes', **{**n, 'actor': n['author']})
            act('owner', wanted['owner'], owner=wanted['owner'])
            act('resolve', wanted['owner'], resolution=wanted['resolution'], source=wanted['source'])
        self.assertEqual(board.mutate('publish', {'actor': 'Alice'})['publications'][0]['guide'], golden['guide'])

    def test_stored_topic_without_a_source_matches_the_fixture_shared_with_the_worker(self):
        # Confirming requires a source, so no replayed step can produce an empty one. The wording
        # for it is pinned here, on the same stored topic and expected text the Worker test reads.
        stored = json.loads(
            (Path(__file__).parent / 'fixtures' / 'guide-golden.json').read_text(encoding='utf-8'))['stored']
        self.assertEqual(guide_text(stored['topics']), stored['guide'])
        self.assertIn('Source: (not recorded)', stored['guide'])

    def test_board_from_before_the_source_field_still_opens(self):
        import sqlite3
        path = Path(self.temp.name) / 'old.sqlite3'
        db = sqlite3.connect(path)
        db.executescript('''
            CREATE TABLE topics (id INTEGER PRIMARY KEY, title TEXT NOT NULL,
                owner TEXT NOT NULL DEFAULT '', resolution TEXT NOT NULL DEFAULT '',
                resolver TEXT NOT NULL DEFAULT '', version INTEGER NOT NULL DEFAULT 0);
            INSERT INTO topics(title, owner, resolution, resolver) VALUES ('Old', 'Bob', 'Agreed earlier', 'Bob');
        ''')
        db.commit()
        db.close()
        old = Board(path)
        self.assertEqual(old.state()['topics'][0]['source'], '')
        guide = old.mutate('publish', {'actor': 'Alice'})['publications'][0]['guide']
        self.assertIn('Source: (not recorded)', guide)

    def test_concurrent_updates_do_not_silently_overwrite(self):
        data = dict(actor='Alice', topic=1, version=0, owner='Alice')
        def change():
            try:
                self.board.mutate('owner', data)
                return True
            except ValueError:
                return False
        with ThreadPoolExecutor(max_workers=2) as pool:
            self.assertEqual(sorted(pool.map(lambda _: change(), range(2))), [False, True])

    def test_persistent_after_reopen(self):
        self.ready()
        self.assertEqual(Board(self.board.path).state()['topics'][0]['status'], 'agreed')

    def test_two_http_clients_share_state(self):
        server = ThreadingHTTPServer(('127.0.0.1', 0), handler(self.board))
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        base = f'http://127.0.0.1:{server.server_port}'
        try:
            for name, version in [('Alice', 0), ('Bob', 1)]:
                request = Request(base + '/api/notes', data=json.dumps(dict(
                    actor=name, topic=1, version=version, explanation=f'{name} notes',
                    confidence='high', disputed=False)).encode(),
                    headers={'Content-Type': 'application/json'})
                with urlopen(request) as response:
                    self.assertEqual(response.status, 200)
            with urlopen(base + '/api/board') as response:
                self.assertEqual(len(json.load(response)['topics'][0]['notes']), 2)
            with urlopen(base + '/') as response:
                self.assertIn('Study Alignment Board', response.read().decode())
            with self.assertRaises(HTTPError) as error:
                urlopen(Request(base + '/api/topics', data=b'[]'))
            self.assertEqual(error.exception.code, 400)
            error.exception.close()
        finally:
            server.shutdown()
            server.server_close()
            thread.join()


if __name__ == '__main__':
    unittest.main()
