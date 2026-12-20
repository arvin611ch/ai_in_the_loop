const SITE = 'https://xiaoce.me/study-board/';
const ALLOWED_ORIGINS = new Set([
  'https://xiaoce.me',
  'https://www.xiaoce.me',
  'https://xiao-0001.github.io',
]);
const initialState = () => ({ topics: [], publications: [] });

function required(data, key, limit = 8000) {
  const value = data[key];
  if (
    typeof value !== 'string' ||
    !value.trim() ||
    Array.from(value).length > limit ||
    /[\uD800-\uDFFF]/u.test(value)
  )
    throw new Error(`${key}: enter 1–${limit} characters`);
  return value.trim();
}

function status(t) {
  return t.resolution
    ? 'agreed'
    : !t.notes.length
      ? 'not covered'
      : t.notes.some((n) => n.disputed)
        ? 'disputed'
        : t.notes.some((n) => n.confidence === 'low')
          ? 'low confidence'
          : 'needs review';
}

// Same order and codes as NEXT_STEPS in app/server.py: the first unmet requirement for resolving.
export function nextStep(t) {
  if (t.resolution) return '';
  const authors = new Set(t.notes.map((n) => n.author));
  if (authors.size < 2) return authors.size ? 'second contributor' : 'add notes';
  if (!t.owner) return 'assign owner';
  if (!authors.has(t.owner)) return 'owner must add a note';
  return 'owner confirms';
}

// Same layout as guide_text in app/server.py. A confirmed topic can still hold notes marked as
// disagreeing, because the owner alone confirms. The guide names who flagged them, right under
// the conclusion. "Reviewed by" stays the last line of a topic.
export function flaggedBy(t) {
  return [...new Set(t.notes.filter((n) => n.disputed).map((n) => n.author))];
}
export function guideText(topics) {
  return topics
    .map((t) => {
      const flagged = flaggedBy(t);
      return (
        `## ${t.title}\n\n${t.resolution}\n\n` +
        (flagged.length ? `Disagreement flagged by: ${flagged.join(', ')}\n\n` : '') +
        `Source: ${t.source || '(not recorded)'}\n\nReviewed by: ${t.resolver}`
      );
    })
    .join('\n\n');
}

function guideEvidence(topics) {
  // Copy only published fields. Later note edits mutate the originals in place.
  return topics.map(({ title, notes }) => ({
    title,
    notes: notes.map(({ author, explanation, confidence, disputed }) => ({
      author, explanation, confidence, disputed: Boolean(disputed),
    })),
  }));
}

function matchesGuide(last, guide, evidence) {
  return last?.guide === guide && JSON.stringify(last.evidence) === JSON.stringify(evidence);
}

export function view(state) {
  const members = [...(state.members || [])];
  for (const t of state.topics)
    for (const n of t.notes)
      if (!members.some((m) => m.name === n.author)) members.push({ id: members.length + 1, name: n.author });
  return {
    room: 1,
    name: '共用示範組',
    events: [],
    ...state,
    members,
    topics: state.topics.map((t) => ({ ...t, status: status(t), next_step: nextStep(t) })),
    // True when publishing now would repeat the newest guide. The page reads this instead of
    // rebuilding the guide text itself.
    guide_current:
      state.topics.length > 0 &&
      state.publications.length > 0 &&
      state.topics.every((t) => status(t) === 'agreed') &&
      matchesGuide(state.publications[0], guideText(state.topics), guideEvidence(state.topics)),
  };
}

export function mutate(state, action, data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Expected a JSON object');
  const actor = required(data, 'actor', 80);
  state.members = view(state).members;
  const member = state.members.find((m) => m.name === actor);
  if (state.room > 1 && !['create', 'join'].includes(action) && (!member || member.id !== data.member))
    throw new Error('請先加入小組。');
  if (!member) state.members.push({ id: state.members.length + 1, name: actor });
  let eventTopic;
  if (action === 'join' || action === 'create') {
    if (member) return state;
  } else if (action === 'topics') {
    if (state.topics.length >= 200) throw new Error('This classroom board has reached its 200-topic limit');
    state.lastId = Math.max(state.lastId || 0, ...state.topics.map((t) => t.id)) + 1;
    eventTopic = {
      id: state.lastId,
      creator: actor,
      title: required(data, 'title', 200),
      owner: '',
      resolution: '',
      resolver: '',
      source: '',
      version: 0,
      notes: [],
    };
    state.topics.push(eventTopic);
  } else if (action === 'publish') {
    if (!state.topics.length || state.topics.some((t) => status(t) !== 'agreed'))
      throw new Error('Every topic must be covered and explicitly agreed before publishing');

    const guide = guideText(state.topics);
    const evidence = guideEvidence(state.topics);
    if (matchesGuide(state.publications[0], guide, evidence))
      return { ...state, duplicate: true };
    if (state.publications.length >= 100) throw new Error('已達 100 版指南上限。');
    state.publications.unshift({
      id: Math.max(0, ...state.publications.map((p) => p.id)) + 1,
      created: new Date().toISOString().replace('T', ' ').slice(0, 19),
      publisher: actor,
      guide,
      evidence,
    });
  } else if (['notes', 'edit', 'rename', 'remove', 'owner', 'resolve'].includes(action)) {
    const topic = state.topics.find((t) => t.id === data.topic);
    if (!topic) throw new Error('Topic does not exist');
    if (!Number.isInteger(data.version) || data.version !== topic.version)
      throw new Error('This topic changed. Refresh, review the latest notes, and try again');
    eventTopic = topic;
    let reopen = false;
    if (action === 'notes' || action === 'edit') {
      if (!['low', 'medium', 'high'].includes(data.confidence)) throw new Error('Invalid confidence');
      if (typeof data.disputed !== 'boolean') throw new Error('Disputed must be true or false');
      const values = {
        explanation: required(data, 'explanation'),
        confidence: data.confidence,
        disputed: data.disputed,
      };
      if (action === 'edit') {
        const n = topic.notes.find((n) => n.id === data.note && n.author === actor);
        if (!n) throw new Error('只能修改自己的筆記。');
        Object.assign(n, values);
      } else {
        if (topic.notes.length >= 100) throw new Error('Note limit reached for this topic');
        topic.notes.push({ id: topic.notes.length + 1, topic: topic.id, author: actor, ...values });
      }
      reopen = true;
    } else if (action === 'owner') {
      const owner = required(data, 'owner', 80);
      if (state.room > 1 && !state.members.some((m) => m.name === owner)) throw new Error('請選擇組員。');
      reopen = topic.owner !== owner;
      topic.owner = owner;
    } else if (action === 'rename') {
      const title = required(data, 'title', 200);
      reopen = title !== topic.title;
      topic.title = title;
    } else if (action === 'remove') {
      if (topic.creator !== actor || topic.notes.length)
        throw new Error('只能刪除自己建立且沒有筆記的主題。');
      state.lastId = Math.max(state.lastId || 0, topic.id);
      state.topics = state.topics.filter((t) => t !== topic);
    } else {
      const authors = new Set(topic.notes.map((n) => n.author));
      if (authors.size < 2 || !authors.has(actor))
        throw new Error(
          'Two distinct named contributors must add notes; one of them must review the resolution',
        );
      if (actor !== topic.owner) throw new Error('The assigned owner must record the resolution');
      const resolution = required(data, 'resolution'),
        source = required(data, 'source', 500);
      topic.resolution = resolution;
      topic.resolver = actor;
      topic.source = source;
    }
    if (reopen) Object.assign(topic, { resolution: '', resolver: '', source: '' });
    topic.version++;
  } else throw new Error('Unknown action');
  state.events ??= [];
  state.events.unshift({
    created: new Date().toISOString().replace('T', ' ').slice(0, 19),
    actor,
    action,
    topic: eventTopic?.id ?? null,
    title: eventTopic?.title || '',
    disputed: ['notes', 'edit'].includes(action) ? Number(data.disputed) : null,
  });
  state.events.length = Math.min(state.events.length, 1000);
  return state;
}

// Small legacy boards stay inline. Large boards use bounded UTF-8 rows with
// one revision-guarded batch. A racing reader retries instead of mixing revisions.
const encoder = new TextEncoder();
const maxBytes = 12_000_000;
function present(state, revision, bytes) {
  return { ...view(state), revision, storage: { bytes, limit: maxBytes } };
}
function partsOf(text) {
  const parts = [];
  for (let i = 0; i < text.length;) {
    // One UTF-16 code unit occupies at most three bytes in valid UTF-8.
    let end = Math.min(i + 480000, text.length);
    if (end < text.length && /[\uD800-\uDBFF]/.test(text[end - 1])) end--;
    parts.push(text.slice(i, end));
    i = end;
  }
  return parts;
}
async function writeBoard(db, room, row, serialized, bytes, wasSplit) {
  const parts = bytes > 1_400_000 ? partsOf(serialized) : [];
  const data = parts.length ? JSON.stringify({ parts: parts.length, bytes }) : serialized;
  const update = db
    .prepare('UPDATE study_board SET data=?, revision=revision+1 WHERE revision=? AND id=?')
    .bind(data, row.revision, room);
  if (!parts.length && !wasSplit) return update.run();
  // Guard every statement, including cleanup, by the same pre-write revision.
  const guard = 'EXISTS (SELECT 1 FROM study_board WHERE id=? AND revision=?)';
  const commands = [
    db.prepare('DELETE FROM study_board_parts WHERE room=? AND ' + guard).bind(room, room, row.revision),
  ];
  parts.forEach((chunk, index) =>
    commands.push(
      db
        .prepare('INSERT INTO study_board_parts(room,revision,part,payload) SELECT ?,?,?,? WHERE ' + guard)
        .bind(room, row.revision + 1, index, chunk, room, row.revision),
    ),
  );
  commands.push(update);
  const results = await db.batch(commands);
  return results[results.length - 1];
}

// Reuse only one small, byte-identical inline response. Always re-read storage,
// match the room and revision as well as the complete payload, and rebuild headers.
// Split manifests are never cache keys: their referenced parts must be checked.
let lastInline = null;
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    const allowed = !origin || ALLOWED_ORIGINS.has(origin) || origin === url.origin;
    const headers = {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      Vary: 'Origin',
    };
    if (origin && allowed) headers['Access-Control-Allow-Origin'] = origin;
    const reply = (code, data) => new Response(JSON.stringify(data), { status: code, headers });
    if (!allowed) return reply(403, { error: 'Origin not allowed' });
    if (request.method === 'OPTIONS')
      return new Response(null, {
        status: 204,
        headers: {
          ...headers,
          'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
          'Access-Control-Max-Age': '3600',
        },
      });
    if (request.method === 'GET' && url.pathname === '/') return Response.redirect(SITE, 302);
    if (!url.pathname.startsWith('/api/')) return reply(404, { error: 'Not found' });
    if (!['GET', 'POST'].includes(request.method)) return reply(405, { error: 'Method not allowed' });
    if (request.method === 'GET' && url.pathname !== '/api/board') return reply(404, { error: 'Not found' });
    try {
      const db = env.DB.withSession ? env.DB.withSession('first-primary') : env.DB;
      const codes = url.searchParams.getAll('room');
      const room = codes[0] ?? '1';
      if (codes.length > 1 || !/^(1|[1-9][0-9]{11})$/.test(room))
        return reply(400, { error: '邀請碼格式不正確。' });
      let data;
      if (request.method === 'POST') {
        const body = await request.text();
        if (new TextEncoder().encode(body).length > 50000) return reply(413, { error: 'Request too large' });
        try {
          data = JSON.parse(body);
        } catch {
          return reply(400, { error: 'Invalid JSON' });
        }
      }
      if (url.pathname === '/api/create') {
        const id = 100000000000 + Number(crypto.getRandomValues(new BigUint64Array(1))[0] % 900000000000n);
        let next;
        try {
          next = mutate({ ...initialState(), room: id, name: required(data, 'name', 80) }, 'create', data);
        } catch (error) {
          return reply(400, { error: error.message });
        }
        const created = await db
          .prepare('INSERT OR IGNORE INTO study_board (id, revision, data) VALUES (?, 0, ?)')
          .bind(id, JSON.stringify(next))
          .run();
        return created.meta.changes === 1
          ? reply(200, present(next, 0, encoder.encode(JSON.stringify(next)).length))
          : reply(409, { error: '請重試建立小組。' });
      }
      for (let attempt = 0; attempt < 5; attempt++) {
        const since = url.searchParams.get('since');
        if (request.method === 'GET' && since !== null) {
          const head = await db
            .prepare('SELECT revision FROM study_board WHERE id=?')
            .bind(Number(room))
            .first();
          if (head && since === String(head.revision))
            return reply(200, { unchanged: true, revision: head.revision });
        }
        const row = await db
          .prepare('SELECT revision, data FROM study_board WHERE id=?')
          .bind(Number(room))
          .first();
        if (!row) {
          if (room !== '1') return reply(400, { error: '找不到這個小組，請檢查邀請碼。' });
          // Create the shared demo board on first use rather than writing on every request.
          await db
            .prepare('INSERT OR IGNORE INTO study_board (id, revision, data) VALUES (1, 0, ?)')
            .bind(JSON.stringify(initialState()))
            .run();
          continue;
        }
        if (
          request.method === 'GET' &&
          lastInline?.room === room &&
          lastInline.revision === row.revision &&
          lastInline.raw === row.data
        )
          return new Response(lastInline.json, { headers });
        const header = JSON.parse(row.data);
        let state = header;
        const storedBytes = () => (header.parts ? header.bytes : encoder.encode(row.data).length);
        if (header.parts) {
          const { results } = await db
            .prepare('SELECT part,payload FROM study_board_parts WHERE room=? AND revision=? ORDER BY part')
            .bind(Number(room), row.revision)
            .all();
          if (results.length !== header.parts || results.some((p, i) => p.part !== i)) continue;
          state = JSON.parse(results.map((p) => p.payload).join(''));
        }
        if (request.method === 'GET') {
          const json = JSON.stringify(present(state, row.revision, storedBytes()));
          if (!header.parts) lastInline = { room, revision: row.revision, raw: row.data, json };
          return new Response(json, { headers });
        }
        let next;
        try {
          next = mutate(state, url.pathname.slice(5), data);
        } catch (error) {
          return reply(400, { error: error.message });
        }
        if (next.duplicate) return reply(200, present(next, row.revision, storedBytes()));
        const serialized = JSON.stringify(next);
        const size = encoder.encode(serialized).length;
        if (size > maxBytes) return reply(400, { error: '小組資料超過 12 MB，請匯出指南並建立新組。' });
        const result = await writeBoard(db, Number(room), row, serialized, size, !!header.parts);
        if (result.meta.changes === 1) return reply(200, present(next, row.revision + 1, size));
      }
      return reply(409, { error: 'Board is busy. Refresh and try again' });
    } catch (error) {
      console.error('Board storage failed', error);
      return reply(503, { error: 'Storage temporarily unavailable. Please retry' });
    }
  },
};
