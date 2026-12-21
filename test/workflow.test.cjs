const {test} = require('node:test');
const assert = require('node:assert/strict');
const m = require('../engine.js');

const seed=m.catalogue[0];
test('rankings explain the overlap',()=>{
  const r=m.matches(seed.name,seed.tags,'PC');
  assert.deepEqual(r.map(x=>x.name),['Lunar Drift','Moss Valley','Red Lantern']);
  assert.equal(r[0].score,1);
  assert.equal(r[1].score,2/3);
});
test('platform and seed exclusions happen before scoring',()=>{
  const r=m.matches(seed.name,seed.tags,'Linux');
  assert.ok(r.every(g=>g.name!==seed.name && g.platforms.includes('Linux')));
});
test('empty, repeated and unmatched tags',()=>{
  assert.deepEqual(m.matches('x',[],'PC'),[]);
  assert.deepEqual(m.matches('x',['none'],'PC'),[]);
  assert.equal(m.matches('x',['Puzzle','Puzzle'],'Mac').length,2);
});
