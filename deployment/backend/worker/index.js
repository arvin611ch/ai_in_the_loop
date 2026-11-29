const SITE = 'https://xiaoce.me/study-board/';
const ALLOWED_ORIGINS = new Set(['https://xiaoce.me', 'https://www.xiaoce.me', 'https://xiao-0001.github.io']);
const initialState = () => ({topics: [], publications: []});

function required(data, key, limit = 8000) {
  const value = data[key];
  if (typeof value !== 'string' || !value.trim() || value.length > limit)
    throw new Error(`${key}: enter 1–${limit} characters`);
  return value.trim();
}

function status(t) {
  return t.resolution ? 'agreed' : !t.notes.length ? 'not covered' :
    t.notes.some(n => n.disputed) ? 'disputed' :
    t.notes.some(n => n.confidence === 'low') ? 'low confidence' : 'needs review';
}

// Same order and codes as NEXT_STEPS in app/server.py: the first unmet requirement for resolving.
export function nextStep(t) {
  if (t.resolution) return '';
  const authors = new Set(t.notes.map(n => n.author));
  if (authors.size < 2) return authors.size ? 'second contributor' : 'add notes';
  if (!t.owner) return 'assign owner';
  if (!authors.has(t.owner)) return 'owner must add a note';
  return 'owner confirms';
}

export function view(state) {
  return {...state, topics: state.topics.map(t => ({...t, status: status(t), next_step: nextStep(t)}))};
}

export function mutate(state, action, data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Expected a JSON object');
  const actor = required(data, 'actor', 80);
  if (action === 'topics') {
    if (state.topics.length >= 200) throw new Error('This classroom board has reached its 200-topic limit');
    state.topics.push({id: Math.max(0, ...state.topics.map(t => t.id)) + 1,
      title: required(data, 'title', 200), owner: '', resolution: '', resolver: '', source: '', version: 0, notes: []});
  } else if (action === 'publish') {
    if (!state.topics.length || state.topics.some(t => status(t) !== 'agreed'))
      throw new Error('Every topic must be covered and explicitly agreed before publishing');
    if (state.publications.length >= 100) throw new Error('Publication limit reached');
    const guide = state.topics.map(t => `## ${t.title}\n\n${t.resolution}\n\n` +
      `Source: ${t.source || '(not recorded)'}\n\nReviewed by: ${t.resolver}`).join('\n\n');
    state.publications.unshift({id: Math.max(0, ...state.publications.map(p => p.id)) + 1,
      created: new Date().toISOString().replace('T', ' ').slice(0, 19), publisher: actor, guide});
  } else if (['notes', 'owner', 'resolve'].includes(action)) {
    const topic = state.topics.find(t => t.id === data.topic);
    if (!topic) throw new Error('Topic does not exist');
    if (!Number.isInteger(data.version) || data.version !== topic.version)
      throw new Error('This topic changed. Refresh, review the latest notes, and try again');
    if (action === 'notes') {
      if (!['low', 'medium', 'high'].includes(data.confidence)) throw new Error('Invalid confidence');
      if (typeof data.disputed !== 'boolean') throw new Error('Disputed must be true or false');
      if (topic.notes.length >= 100) throw new Error('Note limit reached for this topic');
      topic.notes.push({id: topic.notes.length + 1, topic: topic.id, author: actor,
        explanation: required(data, 'explanation'), confidence: data.confidence, disputed: data.disputed});
      topic.resolution = ''; topic.resolver = ''; topic.source = '';
    } else if (action === 'owner') {
      topic.owner = required(data, 'owner', 80);
    } else {
      const authors = new Set(topic.notes.map(n => n.author));
      if (authors.size < 2 || !authors.has(actor))
        throw new Error('Two distinct named contributors must add notes; one of them must review the resolution');
      if (actor !== topic.owner) throw new Error('The assigned owner must record the resolution');
      const resolution = required(data, 'resolution'), source = required(data, 'source', 500);
      topic.resolution = resolution; topic.resolver = actor; topic.source = source;
    }
    topic.version++;
  } else throw new Error('Unknown action');
  return state;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    const allowed = !origin || ALLOWED_ORIGINS.has(origin) || origin === url.origin;
    const headers = {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff', 'Vary': 'Origin'};
    if (origin && allowed) headers['Access-Control-Allow-Origin'] = origin;
    const reply = (code, data) => new Response(JSON.stringify(data), {status: code, headers});
    if (!allowed) return reply(403, {error: 'Origin not allowed'});
    if (request.method === 'OPTIONS') return new Response(null, {status: 204, headers: {...headers,
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '3600'}});
    if (request.method === 'GET' && url.pathname === '/') return Response.redirect(SITE, 302);
    if (!url.pathname.startsWith('/api/')) return reply(404, {error: 'Not found'});
    if (!['GET', 'POST'].includes(request.method)) return reply(405, {error: 'Method not allowed'});
    if (request.method === 'GET' && url.pathname !== '/api/board') return reply(404, {error: 'Not found'});
    try {
      const db = env.DB.withSession ? env.DB.withSession('first-primary') : env.DB;
      await db.prepare('INSERT OR IGNORE INTO study_board (id, revision, data) VALUES (1, 0, ?)')
        .bind(JSON.stringify(initialState())).run();
      let data;
      if (request.method === 'POST') {
        const body = await request.text();
        if (new TextEncoder().encode(body).length > 50000) return reply(413, {error: 'Request too large'});
        try { data = JSON.parse(body); } catch { return reply(400, {error: 'Invalid JSON'}); }
      }
      for (let attempt = 0; attempt < 5; attempt++) {
        const row = await db.prepare('SELECT revision, data FROM study_board WHERE id=1').first();
        const state = JSON.parse(row.data);
        if (request.method === 'GET') return reply(200, view(state));
        let next;
        try { next = mutate(state, url.pathname.slice(5), data); }
        catch (error) { return reply(400, {error: error.message}); }
        const serialized = JSON.stringify(next);
        if (new TextEncoder().encode(serialized).length > 1500000)
          return reply(400, {error: 'Classroom board storage limit reached'});
        const result = await db.prepare('UPDATE study_board SET data=?, revision=revision+1 WHERE id=1 AND revision=?')
          .bind(serialized, row.revision).run();
        if (result.meta.changes === 1) return reply(200, view(next));
      }
      return reply(409, {error: 'Board is busy. Refresh and try again'});
    } catch (error) {
      console.error('Board storage failed', error);
      return reply(503, {error: 'Storage temporarily unavailable. Please retry'});
    }
  }
};
