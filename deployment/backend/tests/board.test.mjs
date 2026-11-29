import {test} from 'node:test';
import assert from 'node:assert/strict';
import worker, {mutate, view} from '../worker/index.js';

const fresh = () => ({topics: [], publications: []});
function act(s, action, data = {}) {
  return mutate(s, action, {actor:'Alice', topic:1, version:s.topics[0]?.version, ...data});
}
function note(s, actor='Alice', extra={}) {
  return act(s,'notes',{actor, explanation:'Test notes', confidence:'high', disputed:false,...extra});
}
function ready() {
  const s = fresh(); act(s,'topics',{title:'Transactions'}); note(s); note(s,'Bob');
  act(s,'owner',{owner:'Bob'}); act(s,'resolve',{actor:'Bob',resolution:'Verified against lecture notes',source:'Week 5 slides, p. 12'});
  return s;
}
test('confidence and dispute states never auto-agree',()=>{
  const s=fresh();act(s,'topics',{title:'SQL'});
  assert.equal(view(s).topics[0].status,'not covered');
  note(s);assert.equal(view(s).topics[0].status,'needs review');
  note(s,'Bob',{confidence:'low'});assert.equal(view(s).topics[0].status,'low confidence');
  note(s,'Bob',{disputed:true});assert.equal(view(s).topics[0].status,'disputed');
});
test('owner and two distinct note authors required',()=>{
  const s=fresh();act(s,'topics',{title:'SQL'});note(s);act(s,'owner',{owner:'Alice'});
  assert.throws(()=>act(s,'resolve',{resolution:'No second author',source:'Slides'}));
  note(s,'Bob');act(s,'owner',{owner:'Bob'});
  assert.throws(()=>act(s,'resolve',{resolution:'Wrong reviewer',source:'Slides'}));
  act(s,'resolve',{actor:'Bob',resolution:'Agreed after checking',source:'Slides'});
  assert.equal(view(s).topics[0].status,'agreed');
});
test('publication snapshot survives reopened discussion',()=>{
  const s=ready();act(s,'publish');const guide=s.publications[0].guide;
  note(s,'Alice',{disputed:true});assert.equal(view(s).topics[0].status,'disputed');
  assert.throws(()=>act(s,'publish'));assert.equal(s.publications[0].guide,guide);
});
test('stale writes, blank fields and invalid data rejected',()=>{
  const s=ready();assert.throws(()=>act(s,'owner',{owner:'Alice',version:0}));
  assert.throws(()=>act(s,'topics',{title:' '}));
  assert.throws(()=>act(s,'publish',{actor:' '}));
  assert.throws(()=>note(s,'Bob',{confidence:'invalid'}));
  assert.throws(()=>note(s,'Bob',{disputed:1}));
  assert.throws(()=>mutate(s,'topics',[]));
});
test('next_step matches the Python order of requirements',()=>{
  const s=fresh();act(s,'topics',{title:'SQL'});const step=()=>view(s).topics[0].next_step;
  assert.equal(step(),'add notes');
  note(s);assert.equal(step(),'second contributor');
  note(s);assert.equal(step(),'second contributor');
  note(s,'Bob');assert.equal(step(),'assign owner');
  act(s,'owner',{owner:'Carol'});assert.equal(step(),'owner must add a note');
  act(s,'owner',{owner:'Bob'});assert.equal(step(),'owner confirms');
  act(s,'resolve',{actor:'Bob',resolution:'Checked against lecture notes',source:'Slides'});assert.equal(step(),'');
  note(s,'Alice',{disputed:true});assert.equal(step(),'owner confirms');
  assert.equal(s.topics[0].next_step,undefined,'next_step is derived in view(), not stored');
});
test('a resolution needs a source, which is published and cleared by new notes',()=>{
  const s=fresh();act(s,'topics',{title:'SQL'});note(s);note(s,'Bob');act(s,'owner',{owner:'Bob'});
  for(const source of [undefined,'','   ','x'.repeat(501)])
    assert.throws(()=>act(s,'resolve',{actor:'Bob',resolution:'Agreed',source}),/source/);
  assert.equal(view(s).topics[0].status,'needs review');
  act(s,'resolve',{actor:'Bob',resolution:'Agreed',source:'Week 5 slides, p. 12'});act(s,'publish');
  assert.match(s.publications[0].guide,/Source: Week 5 slides, p\. 12/);
  note(s,'Alice',{disputed:true});assert.deepEqual([s.topics[0].resolution,s.topics[0].source],['','']);
});
test('a stored board from before the source field still publishes',()=>{
  const s={topics:[{id:1,title:'Old',owner:'Bob',resolution:'Agreed earlier',resolver:'Bob',version:3,notes:[]}],publications:[]};
  mutate(s,'publish',{actor:'Alice'});assert.match(s.publications[0].guide,/Source: \(not recorded\)/);
});
class MemoryD1 {
  row=null;
  withSession(){return this;}
  prepare(sql){
    const db=this;let values=[];
    return {bind(...args){values=args;return this;},
      async first(){return structuredClone(db.row);},
      async run(){
        if(sql.startsWith('INSERT')){db.row??={revision:0,data:values[0]};return {meta:{changes:0}};}
        if(db.row.revision!==values[1])return {meta:{changes:0}};
        db.row={revision:db.row.revision+1,data:values[0]};return {meta:{changes:1}};
      }};
  }
}
function req(path,body,origin='https://xiaoce.me'){
  return new Request('https://backend.example'+path,{method:body?'POST':'GET',
    headers:{Origin:origin,'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{})});
}
test('separate HTTP clients share persistent state',async()=>{
  const env={DB:new MemoryD1()};
  const r=await worker.fetch(req('/api/topics',{actor:'Alice',title:'SQL'}),env);assert.equal(r.status,200);
  const b=await worker.fetch(req('/api/board'),env);assert.equal((await b.json()).topics[0].title,'SQL');
  assert.equal(b.headers.get('Access-Control-Allow-Origin'),'https://xiaoce.me');
});
test('concurrent HTTP topic creates are retained through CAS retry',async()=>{
  const env={DB:new MemoryD1()};
  const rs=await Promise.all(['A','B'].map(title=>worker.fetch(req('/api/topics',{actor:'Alice',title}),env)));
  assert.ok(rs.every(r=>r.status===200));
  const r=await worker.fetch(req('/api/board'),env);assert.equal((await r.json()).topics.length,2);
});
test('CORS preflight, malformed body and unknown paths',async()=>{
  const env={DB:new MemoryD1()};
  assert.equal((await worker.fetch(req('/api/board',null,'https://unrelated.example'),env)).status,403);
  assert.equal((await worker.fetch(new Request('https://backend.example/api/board',{method:'OPTIONS',headers:{Origin:'https://xiaoce.me'}}),env)).status,204);
  assert.equal((await worker.fetch(req('/api/topics',[]),env)).status,400);
  assert.equal((await worker.fetch(req('/api/missing'),env)).status,404);
  assert.equal((await worker.fetch(new Request('https://backend.example/api/topics',{method:'POST',body:'{'}),env)).status,400);
});
