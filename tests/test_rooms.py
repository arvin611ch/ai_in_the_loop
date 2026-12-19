import tempfile
import unittest
from pathlib import Path

from app.server import Board


class RoomTests(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.board = Board(Path(tmp.name) / 'board.sqlite3')
        self.state = self.board.mutate('create', dict(name='DB', actor='A'))
        self.room = self.state['room']
        self.act('join', 'B')
        self.act('topics', title='SQL')

    def act(self, action, actor='A', **values):
        data = dict(
            actor=actor, member=next((m['id'] for m in self.state['members'] if m['name'] == actor), None)
        )
        if self.state['topics']:
            t = self.state['topics'][0]
            data.update(topic=t['id'], version=t['version'])
        self.state = self.board.mutate(action, {**data, **values}, self.room)

    def ready(self):
        for name in ['A', 'B']:
            self.act('notes', name, explanation='join', confidence='high', disputed=False)
        self.act('owner', owner='A')
        self.act('resolve', resolution='join', source='test')
        self.act('publish')

    def test_topic_limit_is_per_room_and_removal_frees_space(self):
        with self.board.connect() as db:
            db.executemany('INSERT INTO topics(title,room,creator) VALUES (?, ?, ?)',
                           [(str(i), self.room, 'A') for i in range(198)])
        self.act('topics', title='Last slot')
        with self.assertRaisesRegex(ValueError, '200-topic'):
            self.act('topics', title='Overflow')
        self.board.mutate('topics', dict(actor='A', title='Other room'))
        self.act('remove')
        self.act('topics', title='Replacement')
        self.assertEqual(len(self.state['topics']), 200)

    def test_full_topic_still_allows_edits(self):
        note = dict(explanation='join', confidence='high', disputed=False)
        for _ in range(100):
            self.act('notes', **note)
        with self.assertRaisesRegex(ValueError, 'Note limit'):
            self.act('notes', **note)
        first = self.state['topics'][0]['notes'][0]
        self.act('edit', note=first['id'], **{**note, 'explanation': 'updated'})
        self.assertEqual(self.state['topics'][0]['notes'][0]['explanation'], 'updated')

    def test_full_guide_history_allows_duplicate_only(self):
        self.ready()
        with self.board.connect() as db:
            db.executemany('INSERT INTO publications(publisher,guide,room) VALUES (?, ?, ?)',
                           [('A', 'prior', self.room)] * 98)
        self.act('publish')
        self.act('publish')
        self.assertTrue(self.state['duplicate'])
        self.act('resolve', resolution='changed', source='test')
        with self.assertRaisesRegex(ValueError, '100 版'):
            self.act('publish')
        self.assertEqual(len(self.board.state(room=self.room)['publications']), 100)

    def test_reassignment_invalidates_approval(self):
        self.ready()
        self.act('owner', owner='B')
        self.assertEqual(self.state['topics'][0]['resolution'], '')
        with self.assertRaises(ValueError):
            self.act('publish')
        self.assertEqual(self.state['events'][0]['action'], 'owner')
        self.assertEqual(len(self.state['publications']), 1)

    def test_edit_and_rename(self):
        self.ready()
        note = self.state['topics'][0]['notes'][0]
        data = dict(note=note['id'], explanation='update', confidence='low', disputed=True)
        with self.assertRaises(ValueError):
            self.act('edit', 'B', **data)
        self.act('edit', **data)
        self.assertEqual(self.state['topics'][0]['status'], 'disputed')
        self.assertEqual(self.state['events'][0]['disputed'], 1)
        self.act('rename', title='SQL II')
        self.assertNotIn('SQL II', self.state['publications'][0]['guide'])
        with self.assertRaises(ValueError):
            self.act('remove')

    def test_isolation_and_membership(self):
        self.ready()
        other = self.board.mutate('create', dict(name='Other', actor='A'))
        for key in ['topics', 'publications', 'events']:
            self.assertFalse(self.board.state()[key])
        self.assertEqual(len(other['members']), 1)
        self.assertFalse(other['topics'])
        with self.assertRaises(ValueError):
            self.board.mutate(
                'rename',
                dict(
                    actor='A',
                    member=other['members'][0]['id'],
                    topic=self.state['topics'][0]['id'],
                    version=4,
                    title='test',
                ),
                other['room'],
            )
        with self.assertRaises(ValueError):
            self.act('topics', member=-1, title='invalid')
        with self.assertRaises(ValueError):
            self.act('owner', owner='unknown')
        self.assertEqual(Board(self.board.path).state(room=self.room), self.state)

    def test_remove_own_empty_only(self):
        old = self.state['topics'][0]['id']
        with self.assertRaises(ValueError):
            self.act('remove', 'B')
        self.act('remove')
        self.assertFalse(self.state['topics'])
        self.act('topics', title='New')
        self.assertNotEqual(self.state['topics'][0]['id'], old)

    def test_unchanged_poll_and_duplicate_publication(self):
        self.ready()
        rev = self.state['revision']
        self.assertEqual(self.board.state(room=self.room, since=str(rev)), dict(unchanged=True, revision=rev))
        self.act('publish', 'B')
        self.assertTrue(self.state['duplicate'])
        self.assertEqual(self.state['revision'], rev)
        self.assertEqual(len(self.state['publications']), 1)
        self.act('resolve', resolution='Updated', source='test')
        self.assertGreater(self.state['revision'], rev)
        self.act('publish')
        self.assertEqual([p['id'] for p in self.state['publications']], [2, 1])

    def test_unicode_limit(self):
        self.act('notes', explanation='😀' * 8000, confidence='high', disputed=False)
        with self.assertRaises(ValueError):
            self.act('notes', explanation='😀' * 8001, confidence='high', disputed=False)

    def test_rehearsal_rooms_are_independent_and_keep_previous_guides(self):
        from app.demo import create_demo

        original = self.board.state(room=self.room)
        first = create_demo(self.board)
        second = create_demo(self.board)
        self.assertNotEqual(first, second)
        self.assertEqual(self.board.state(room=self.room), original)
        for room in (first, second):
            state = self.board.state(room=room)
            self.assertEqual([t['status'] for t in state['topics']], ['agreed', 'disputed'])
            self.assertEqual(len(state['publications']), 1)
            self.assertEqual(state['publications'][0]['id'], 1)
            self.assertNotIn('LEFT JOIN', state['publications'][0]['guide'])
            self.assertEqual(state['topics'][1]['owner'], '小宇')
