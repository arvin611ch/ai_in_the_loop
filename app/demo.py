"""Create an isolated, fictional rehearsal room via normal board operations."""


def create_demo(board):
    first, second = '小安', '小宇'
    state = board.mutate('create', {'name': '資料庫期末複習（示範）', 'actor': first})
    room = state['room']
    state = board.mutate('join', {'actor': second}, room)
    members = {m['name']: m['id'] for m in state['members']}

    def act(action, actor=first, **fields):
        nonlocal state
        if action not in ('topics', 'publish'):
            topic = state['topics'][-1]
            fields.update(topic=topic['id'], version=topic['version'])
        state = board.mutate(action, dict(actor=actor, member=members[actor], **fields), room)

    act('topics', title='交易的原子性')
    act('notes', explanation='轉帳時，扣款和入帳應該同時生效。', confidence='high', disputed=False)
    act('notes', second, explanation='其中一步失敗時，要回滾整筆交易。', confidence='high', disputed=False)
    act('owner', owner=first)
    act('resolve', resolution='同一筆交易中的變更全部生效，或全部不生效。', source='https://www.sqlite.org/transactional.html')
    act('publish')

    act('topics', title='LEFT JOIN 如何保留沒有選課的學生？')
    act('notes', explanation='把學期條件放進 WHERE，還能列出沒有選課的人嗎？', confidence='low', disputed=False)
    act(
        'notes',
        second,
        confidence='high',
        disputed=True,
        explanation=(
            '把右表的學期條件放在 **ON** 才能保留左表中沒有配對的學生。\n\n'
            '```sql\nSELECT s.name, e.course\nFROM students s\nLEFT JOIN enrollment e\n'
            "  ON e.student_id = s.id AND e.term = 'Fall';\n```\n\n"
            '可以加入一名只在春季選課的學生，再比較兩種寫法。'
        ),
    )
    act('owner', owner=second)
    return room
