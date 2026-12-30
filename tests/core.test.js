const test = require('node:test');
const assert = require('node:assert/strict');
const {activities, childStep, cases, rubric} = require('../src/core.js');

test('first success skips all hints', () => {
  assert.equal(childStep('start', 3).next, 'transfer');
});
test('translation changes language before quantity', ()=>{
  assert.equal(childStep('start', 7).next, 'home');
  assert.equal(activities.home.answer, activities.start.answer);
  assert.equal(childStep('home', 3).next, 'english');
  assert.equal(childStep('english', 2).next, 'transfer');
});
test('worked example only after visual support, skips stay distinct', ()=>{
  assert.deepEqual(childStep('home', null), {id:'home',result:'skip',next:'show'});
  assert.equal(childStep('show', 9).next, 'example');
  assert.equal(childStep('show', 3).next, 'transfer');
});
test('all paths terminate with one fresh check within five attempts', ()=>{
  const seen = new Set();
  function walk(id, depth) {
    assert.ok(depth <= 5);
    seen.add(id);
    for(const answer of [null, 0, activities[id].answer]){
      const next = childStep(id,answer).next;
      if(next==='done') assert.equal(id,'transfer');
      else walk(next==='example' ? 'transfer' : next, depth+1);
    }
  }
  walk('start',0);
  assert.deepEqual([...seen].sort(),Object.keys(activities).sort());
});
test('invalid input cannot advance a lesson', ()=>{
  for(const n of [-1,11,1.2,'3',undefined]) assert.throws(()=>childStep('start',n));
  assert.throws(()=>childStep('bogus',2));
});
test('each decision probes a distinct weakness and allows both outcomes', ()=>{
  const branches=cases.launch.choices.map(([,id])=>id);
  assert.equal(new Set(branches).size,3);
  for (const id of branches) {
    assert.deepEqual(cases[id].choices.map(([,outcome])=>outcome).sort(),['covered','missing']);
    assert.ok(cases[id].feedback && cases[id].focus);
  }
  assert.equal(rubric.length,4);
});
