const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Everything the 3D scene needs to know about the page lives here.
const state = window.pageState = { calm, students: null, bars: null, parcel: { at: 'PENDING', cached: false, shake: 0 }, skill: 0, step: 0, tower: 0, repos: [] };

/* ---------- navigation ---------- */
const top_ = $('.top'), nav = $('nav'), menu = $('.menu');
const setMenu = open => { nav.classList.toggle('open', open); top_.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; };
menu.onclick = () => setMenu(!nav.classList.contains('open'));
nav.onclick = e => { if (e.target.closest('a')) setMenu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

/* ---------- headline letters ---------- */
if (!calm) {
  const name = $('.name');
  let i = 0;
  name.replaceChildren(...[...name.textContent].map(c => {
    if (c === ' ') return document.createTextNode(' ');
    const s = document.createElement('span');
    s.textContent = c; s.style.setProperty('--i', i++); s.setAttribute('aria-hidden', 'true');
    return s;
  }));
}

/* ---------- arrive on scroll ---------- */
const arrivals = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); arrivals.unobserve(e.target); } }), { threshold: .08 });
$$('.intro .in, .about-project, .panel, .more h2, .work-list li, .skills h2, .github h2, .background h2, .big, .side h3, .contact h2').forEach(el => { el.classList.add('rise'); arrivals.observe(el); });

/* ---------- scroll: header colour, current link, active items, screenshot tilt ---------- */
const bands = $$('main > *'), skillItems = $$('.layers li'), stepItems = $$('.timeline li'), shot = $('.shot a');
const linkFor = { work: 'work', kbyou: 'work', support: 'work', parcel: 'work', more: 'work', skills: 'skills', github: 'github', background: 'background', contact: 'contact' };
const hover = { skill: -1, step: -1 };
const nearest = items => {
  let best = 0, gap = Infinity;
  items.forEach((el, i) => { const b = el.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - innerHeight * (innerWidth <= 760 ? .68 : .5)); if (d < gap) { gap = d; best = i; } });
  return best;
};
function onScroll() {
  const under = bands.find(b => b.getBoundingClientRect().bottom > 40) || bands.at(-1);
  const middle = bands.find(b => b.getBoundingClientRect().bottom > innerHeight / 2) || bands.at(-1);
  ['white', 'sky', 'night'].forEach(c => top_.classList.toggle('over-' + c, under.classList.contains(c)));
  nav.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.hash === '#' + linkFor[middle.id]));
  state.skill = hover.skill < 0 ? nearest(skillItems) : hover.skill;
  state.step = hover.step < 0 ? nearest(stepItems) : hover.step;
  skillItems.forEach((el, i) => el.classList.toggle('on', i === state.skill));
  stepItems.forEach((el, i) => el.classList.toggle('on', i === state.step));
  if (!calm) {
    const t = Math.min(1, Math.max(0, (shot.parentElement.getBoundingClientRect().top - innerHeight * .25) / (innerHeight * .75)));
    shot.style.setProperty('--tip', `${t * 38}deg`); shot.style.setProperty('--fit', 1 - t * .1);
  }
}
let queued = false;
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; onScroll(); }); } };
addEventListener('scroll', queue, { passive: true }); addEventListener('resize', queue);
if (matchMedia('(hover:hover)').matches) [['skill', skillItems], ['step', stepItems]].forEach(([key, items]) => items.forEach((el, i) => {
  el.onpointerenter = () => { hover[key] = i; queue(); };
  el.onpointerleave = () => { hover[key] = -1; queue(); };
}));
onScroll();

/* ---------- KBYOU: everyone joins at once ---------- */
const crowd = () => Array.from({ length: 40 }, () => ({ seat: -1, bad: false, level: 0 }));
state.students = crowd();
const joinBtn = $('#join'), lock = $('#lock'), joinOut = $('#join-out');
const say = (el, text, bad) => { el.textContent = text; el.classList.toggle('bad', !!bad); };
const reset = () => { state.students = crowd(); };
lock.onchange = () => {
  lock.parentElement.lastChild.textContent = lock.checked ? 'Database lock on' : 'Database lock off';
  if (joinBtn.disabled) return;
  reset(); say(joinOut, lock.checked ? 'Lock on: students are let in one at a time. Press Join.' : 'Lock off: everyone reads the seat count at the same time. Press Join.');
};
joinBtn.onclick = async () => {
  joinBtn.disabled = lock.disabled = true; reset();
  const run = Logic.simulateJoins({ lock: lock.checked });
  await new Promise(r => setTimeout(r, calm ? 0 : 500));
  let joined = 0;
  for (const r of run.results) {
    const s = state.students[r.id];
    if (r.joined) { s.seat = r.seat % run.capacity; s.level = r.seat >= run.capacity ? 1 : 0; s.bad = r.seat >= run.capacity; joined++; }
    if (!calm) { joinOut.classList.toggle('bad', joined > run.capacity); joinOut.textContent = `${joined} of ${run.capacity} seats taken`; await new Promise(q => setTimeout(q, 65)); }
  }
  if (run.over) say(joinOut, `${run.joined} students got in, but there are only ${run.capacity} seats. ${run.over} too many (in red). This is the bug the lock prevents.`, true);
  else if (!lock.checked) say(joinOut, `Lucky run: exactly ${run.joined} got in, but nothing was stopping more. Press Join again.`);
  else say(joinOut, `Exactly ${run.joined} got in. The other ${run.refused} were told “Activity is fully booked”. Now try it with the lock off.`);
  joinBtn.disabled = lock.disabled = false;
};

/* ---------- SupportPulse: hybrid search ---------- */
const search = Logic.createIndex(Logic.DOCS), ask = $('#ask'), askOut = $('#ask-out');
function runSearch() {
  const rows = search(ask.value), ranked = [...rows].sort((a, b) => b.score - a.score);
  const found = ranked[0].score > 0.05;
  // Bars compare pages within one search, so each search is scaled to its own best page.
  const scaled = key => { const top = Math.max(...rows.map(r => r[key])) || 1; return rows.map(r => found ? r[key] / top : 0); };
  state.bars = { keyword: scaled('keyword'), vector: scaled('vector'), score: scaled('score'), best: found ? ranked[0].i : -1 };
  if (!found) { const li = document.createElement('li'); li.textContent = 'Type a question to see how both searches rank the ten help pages.'; askOut.replaceChildren(li); return; }
  askOut.replaceChildren(...ranked.slice(0, 3).map(r => {
    const li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span'), p = document.createElement('p');
    b.textContent = r.title; s.textContent = `${Math.round(r.score * 100)}%`; p.textContent = r.text;
    li.append(b, s, p); return li;
  }));
}
ask.oninput = runSearch;
$('#asks').onclick = e => { if (e.target.matches('button')) { ask.value = e.target.textContent; runSearch(); } };
runSearch();

/* ---------- ParcelTrack: status rules and cache ---------- */
let parcel = Logic.createParcel();
const parcelOut = $('#parcel-out');
function log(request, code, message, bad) {
  const li = document.createElement('li'), b = document.createElement('b');
  b.textContent = `${code} `; li.append(b, message, document.createElement('br'), request);
  li.classList.toggle('bad', !!bad); parcelOut.prepend(li);
  while (parcelOut.children.length > 3) parcelOut.lastChild.remove();
}
function showParcel() {
  state.parcel.at = parcel.status; state.parcel.cached = parcel.cached;
  $$('#steps button').forEach(b => { const now = b.dataset.to === parcel.status; b.classList.toggle('now', now); b.setAttribute('aria-pressed', now); });
}
$$('[data-to]').forEach(b => b.onclick = () => {
  const r = parcel.update(b.dataset.to);
  if (!r.ok) state.parcel.shake = 1;
  log(`PATCH status ${b.dataset.to}`, r.code, r.ok ? `Now ${parcel.status}. Cached copy cleared.` : r.detail, !r.ok);
  showParcel();
});
$('#read').onclick = () => { const r = parcel.read(); log('GET parcel', 200, `${r.status}, ${r.hit ? 'straight from the Redis cache.' : 'read from PostgreSQL, then cached.'}`); showParcel(); };
$('#fresh').onclick = () => { parcel = Logic.createParcel(); log('POST parcel', 201, 'New parcel, PENDING.'); showParcel(); };
log('POST parcel', 201, 'New parcel, PENDING. Try to deliver it straight away.');
showParcel();

/* ---------- GitHub skyline: bytes of code per public repository, from GitHub, 22 December 2026 ---------- */
state.repos = [
  ['Information-Technology', 14863, 'HTML', 'Feb 2023'], ['News-app', 402567, 'JavaScript', 'Mar 2023'], ['php-login', 3570, 'PHP', 'Jul 2023'],
  ['ThetNaingOo2004', 31325, 'HTML', 'Sep 2023', 'my GitHub profile page'], ['shop_ecormmance', 119890, 'PHP', 'Sep 2023', 'an online shop'], ['Text_To_Speech_py', 749, 'Python', 'Oct 2023'],
  ['blog-site', 18998, 'JavaScript', 'Nov 2023'], ['simple-Portfolio-Html-Css', 12496, 'HTML', 'Nov 2023'], ['HahaHub', 411, 'HTML', 'Nov 2023'],
  ['html-css', 1901, 'HTML', 'May 2024'], ['dti412-lab02', 19900, 'Python', 'Nov 2026', 'Django coursework'], ['blog_DjangoForBeginnerBook', 15451, 'Python', 'Nov 2026', 'a Django blog'],
  ['django-orm-lab-week3-4', 21352, 'Python', 'Nov 2026', 'Django coursework'], ['portfolio', 115532, 'JavaScript', 'Nov 2026', 'my previous portfolio'], ['dti412-lab05_internship-system', 37019, 'Python', 'Nov 2026', 'an internship system'],
  ['student-connect', 321946, 'JavaScript', 'Dec 2026', 'Student Connect'], ['RAG-testing-', 194098, 'Python', 'Dec 2026', 'SupportPulse'], ['KBYou', 606599, 'TypeScript', 'Dec 2026', 'KBYOU'],
  ['parceltrack', 52823, 'TypeScript', 'Dec 2026', 'ParcelTrack'], ['event_hub', 16642, 'Python', 'Dec 2026', 'EventHub API']
].map(([name, bytes, language, date, about]) => ({ name, bytes, language, date, about }));
const towers = $('#towers'), towerOut = $('#tower-out');
towers.style.gridTemplateColumns = `repeat(${state.repos.length},1fr)`;
const pick = i => {
  state.tower = i; const r = state.repos[i], kb = r.bytes / 1000;
  towerOut.textContent = `${r.name}${r.about && r.about !== r.name ? ` (${r.about})` : ''}: ${kb < 10 ? kb.toFixed(1) : Math.round(kb)} KB, mostly ${r.language}, started ${r.date}`;
};
state.repos.forEach((r, i) => {
  const a = document.createElement('a');
  a.href = `https://github.com/ThetNaingOo2004/${r.name}`; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', `${r.name} on GitHub`);
  a.onpointerenter = a.onfocus = () => pick(i);
  if (!matchMedia('(hover:hover)').matches) a.onclick = e => { if (state.tapped !== i) { e.preventDefault(); state.tapped = i; pick(i); } };
  towers.append(a);
});
pick(state.repos.findIndex(r => r.name === 'KBYou'));

/* ---------- contact ---------- */
$('#copy').onclick = async e => {
  try { await navigator.clipboard.writeText('thetnaingoo1224@gmail.com'); e.target.textContent = 'Copied'; }
  catch { e.target.textContent = 'thetnaingoo1224@gmail.com'; }
  setTimeout(() => { e.target.textContent = 'Copy my address'; }, 2500);
};
