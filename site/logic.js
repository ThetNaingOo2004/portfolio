/* The rules behind the three demos, ported from the project repositories.
   No page code in here, so it can be tested on its own (see logic.test.js). */
(function (root) {

  /* ---- KBYOU: join_activity() in supabase/migrations/003_kbyou_rpcs.sql ----
     Every join reads the current count, checks it against capacity, then inserts a row.
     `for update` makes the joins queue; without it they can all read the same old count. */
  function simulateJoins({ students = 40, capacity = 24, lock = true, random = Math.random } = {}) {
    const requests = Array.from({ length: students }, (_, id) => ({
      id, arrives: random() * 40, takes: 5 + random() * 6
    })).sort((a, b) => a.arrives - b.arrives);
    let freeAt = 0;
    const commits = [];
    requests.forEach(r => {
      const reads = lock ? Math.max(r.arrives, freeAt) : r.arrives;
      const seen = commits.filter(c => c.at <= reads).length;
      const joined = seen < capacity;
      const done = reads + (joined ? r.takes : 1);
      if (lock) freeAt = done;
      if (joined) commits.push({ at: done, id: r.id });
      r.joined = joined; r.done = done;
    });
    const order = commits.sort((a, b) => a.at - b.at).map(c => c.id);
    const results = requests.map(r => ({ id: r.id, joined: r.joined, done: r.done, seat: r.joined ? order.indexOf(r.id) : -1 }))
      .sort((a, b) => a.done - b.done);
    return { results, joined: order.length, refused: students - order.length, over: Math.max(0, order.length - capacity), capacity, students };
  }

  /* ---- ParcelTrack: update_parcel_status() and the Redis cache around it ---- */
  const NEXT = { PENDING: 'PACKED', PACKED: 'SHIPPED', SHIPPED: 'DELIVERED' };
  function checkTransition(current, next) {
    if (current === 'DELIVERED' || current === 'CANCELLED') return { ok: false, code: 409, detail: `${current} is a final status.` };
    if (next === 'CANCELLED') {
      if (current !== 'PENDING' && current !== 'PACKED') return { ok: false, code: 409, detail: 'Cancellation is only allowed for PENDING or PACKED parcels.' };
    } else if (NEXT[current] !== next) return { ok: false, code: 409, detail: `Invalid status transition: ${current} -> ${next}.` };
    return { ok: true, code: 200 };
  }
  function createParcel() {
    const parcel = { status: 'PENDING', cached: false };
    parcel.read = () => { const hit = parcel.cached; parcel.cached = true; return { hit, status: parcel.status }; };
    parcel.update = next => {
      const result = checkTransition(parcel.status, next);
      if (result.ok) { parcel.status = next; parcel.cached = false; }
      return result;
    };
    return parcel;
  }

  /* ---- SupportPulse RAG: app/rag/bm25.py, retriever.py and the offline embedder ---- */
  const STOP = new Set(('a an and are as at be but by can could did do does for from has have he how i in is it its me my of on or should ' +
    'that the to was were what when where which who why will with would you your').split(' '));
  function tokenize(text) {
    const out = [];
    (text.toLowerCase().match(/[a-z0-9_]+/g) || []).forEach(word => {
      if (!STOP.has(word)) out.push(word);
      if (word.includes('_')) (word.match(/[a-z0-9]+/g) || []).forEach(part => { if (!STOP.has(part)) out.push(part); });
    });
    return out;
  }
  const DIM = 384;
  function hash(text) { let h = 2166136261; for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); return (h ^ (h >>> 13)) >>> 0; }
  function embed(text) {
    const v = new Float32Array(DIM), words = text.toLowerCase().match(/[a-z0-9_]+/g) || [];
    const add = (feature, weight) => { const h = hash(feature); v[(h >>> 1) % DIM] += h & 1 ? -weight : weight; };
    words.forEach((w, i) => {
      add('w:' + w, 1.5);
      if (w.length >= 4) for (let k = 0; k < w.length - 2; k++) add('c:' + w.slice(k, k + 3), .45);
      if (i) add(`b:${words[i - 1]}_${w}`, 1.1);
    });
    const norm = Math.hypot(...v) || 1;
    return v.map(x => x / norm);
  }
  function createIndex(docs) {
    const K1 = 1.5, B = .75, DELTA = .5;
    const items = docs.map(d => {
      const text = `${d.title}\n${d.text}`, tokens = tokenize(text), tf = {};
      tokens.forEach(t => { tf[t] = (tf[t] || 0) + 1; });
      return { ...d, tf, length: tokens.length || 1, vector: embed(text) };
    });
    const df = {};
    items.forEach(d => Object.keys(d.tf).forEach(t => { df[t] = (df[t] || 0) + 1; }));
    const average = items.reduce((s, d) => s + d.length, 0) / items.length;
    return function search(query) {
      const terms = tokenize(query), q = embed(query), unique = [...new Set(terms)];
      const rows = items.map((d, i) => {
        let keyword = 0;
        terms.forEach(t => {
          const tf = d.tf[t]; if (!tf) return;
          keyword += Math.max(0, Math.log((items.length + 1) / (df[t] + .5))) * (tf * (K1 + 1) / (tf + K1 * (1 - B + B * d.length / average)) + DELTA);
        });
        let vector = 0; for (let k = 0; k < DIM; k++) vector += q[k] * d.vector[k];
        return { i, title: d.title, text: d.text, raw: keyword, vector: Math.max(0, vector), rrf: 0 };
      });
      if (!terms.length) return rows.map(r => ({ ...r, keyword: 0, vector: 0, score: 0 }));
      const top = Math.max(...rows.map(r => r.raw)) || 1;
      [...rows].sort((a, b) => b.vector - a.vector).forEach((r, n) => { r.rrf += .55 / (60 + n + 1); });
      rows.filter(r => r.raw > 0).sort((a, b) => b.raw - a.raw).forEach((r, n) => { r.rrf += .45 / (60 + n + 1); });
      rows.forEach(r => {
        r.keyword = Math.min(1, r.raw / top * Math.min(1, r.raw / 4));
        const overlap = unique.filter(t => items[r.i].tf[t]).length / unique.length;
        r.score = Math.min(1, .40 * r.vector + .25 * r.keyword + .20 * r.rrf * 61 + .15 * overlap);
      });
      return rows;
    };
  }

  /* Ten passages from the project's sample knowledge base (NovaCloud is its made-up company). */
  const DOCS = [
    { title: 'ERR_401: Invalid API key', text: 'The Authorization Bearer token header is missing, expired, or uses a revoked key. Verify the key status is Active under Settings, Developer, API Keys.' },
    { title: 'ERR_403: Insufficient scope', text: 'The API key or user role lacks permission for the requested workspace resource. Ask a Workspace Admin to verify your role, Viewer, Editor or Admin.' },
    { title: 'ERR_429: Rate limit exceeded', text: 'Requests exceeded your plan burst limit. Respect the Retry-After response header and implement exponential backoff with jitter.' },
    { title: 'ERR_502: Webhook timeout', text: 'Your webhook receiver did not return a 2xx status within 5 seconds. Acknowledge webhooks immediately and process heavy workloads in a background queue.' },
    { title: 'Annual refunds, 30 days', text: 'New annual subscriptions are eligible for a full 100% refund within 30 calendar days of the initial purchase. After 30 days, annual plans are non-refundable.' },
    { title: 'Refund processing time', text: 'Approved refunds are issued back to the original payment method. Credit and debit cards take 5 to 7 business days, international wire 7 to 10 business days.' },
    { title: 'Monthly to annual billing', text: 'Go to Settings, Billing, Plan and switch to annual. Unused days from the monthly cycle are credited and you receive the 17% annual discount.' },
    { title: 'Lost 2FA device', text: 'Reset your password with one of the 10 single-use backup recovery codes generated when you enabled 2FA. If you lost both your device and codes, create a support ticket.' },
    { title: 'International shipping', text: 'International orders arrive in 6 to 12 business days via DHL Express. Local import duties may apply depending on destination country. Tracking numbers are emailed.' },
    { title: 'Export or delete your data', text: 'Export all workspace data in JSON or CSV anytime from Settings, Privacy. Account deletion permanently purges production backups within 30 days, in compliance with GDPR.' }
  ];

  const api = { simulateJoins, checkTransition, createParcel, tokenize, createIndex, DOCS };
  if (typeof module !== 'undefined') module.exports = api; else root.Logic = api;
})(this);
