// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');
const { simulateJoins, checkTransition, createParcel, tokenize, createIndex, DOCS } = require('./logic.js');

// A fixed random sequence, so every run of the tests checks exactly the same cases.
function seeded(seed) {
  return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

test('with the row lock, an activity is never overbooked', () => {
  const random = seeded(1);
  for (let i = 0; i < 2000; i++) {
    const r = simulateJoins({ lock: true, random });
    assert.equal(r.joined, 24); assert.equal(r.over, 0); assert.equal(r.refused, 16);
    assert.equal(new Set(r.results.filter(x => x.joined).map(x => x.seat)).size, 24);
  }
});
test('without the lock it is almost always overbooked, and never by more than fits the demo', () => {
  const random = seeded(2);
  let overbooked = 0, high = 0;
  for (let i = 0; i < 2000; i++) { const r = simulateJoins({ lock: false, random }); if (r.over) overbooked++; high = Math.max(high, r.over); }
  assert.ok(overbooked > 1980, `overbooked ${overbooked}`); assert.ok(high <= 16, `high ${high}`);
});
test('parcel statuses follow the same rules as the API', () => {
  const all = ['PENDING', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];
  const allowed = all.flatMap(a => all.filter(b => checkTransition(a, b).ok).map(b => `${a}>${b}`));
  assert.deepEqual(allowed, ['PENDING>PACKED', 'PENDING>CANCELLED', 'PACKED>SHIPPED', 'PACKED>CANCELLED', 'SHIPPED>DELIVERED']);
  assert.equal(checkTransition('PENDING', 'DELIVERED').detail, 'Invalid status transition: PENDING -> DELIVERED.');
});
test('cache misses first, then hits, and is cleared only by a successful update', () => {
  const p = createParcel();
  assert.equal(p.read().hit, false); assert.equal(p.read().hit, true);
  p.update('DELIVERED'); assert.equal(p.read().hit, true);
  p.update('PACKED'); assert.equal(p.read().hit, false);
});
test('search finds exact codes and reworded questions', () => {
  assert.deepEqual(tokenize('What is ERR_403?'), ['err_403', 'err', '403']);
  const search = createIndex(DOCS);
  const best = q => search(q).sort((a, b) => b.score - a.score)[0].title;
  assert.match(best('ERR_403'), /403/);
  assert.match(best('my webhooks are timing out'), /502/);
  assert.match(best('can I get my money back on a yearly plan refund'), /refund/i);
  assert.match(best('I lost my 2FA phone'), /2FA/);
  assert.match(best('how long does shipping abroad take'), /shipping/i);
  assert.ok(search('').every(r => r.score === 0));
});
