/* Real-time 3D scene: 400 blocks that act out each section of the page.
   Plain WebGL2, no libraries. One world unit equals one CSS pixel at z = 0, so
   every formation can be pinned to a normal HTML element (see FORMATIONS). */
(() => {
  const root = document.documentElement;
  const canvas = document.getElementById('scene');
  const gl = canvas && canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  if (!gl) { root.classList.add('no-3d'); return; }

  const COUNT = 400;
  const CAMERA = 1400;            // camera distance in px, shared with the CSS perspective
  const FLOATS = 10;              // per block: xyz, scale, quaternion, tone, brightness
  const page = window.pageState, still = page.calm;
  const $ = selector => document.querySelector(selector);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const mix = (a, b, t) => a + (b - a) * t;
  const smooth = t => t * t * (3 - 2 * t);

  /* ---------- shaders ---------- */
  const PROJECT = `
    uniform vec2 uView;
    vec4 project(vec3 p){
      float d = ${CAMERA}.0 - p.z, n = 100.0, f = 4000.0;
      return vec4(p.xy * 2.0 / uView, ((f + n) * d - 2.0 * f * n) / (f - n) / ${CAMERA}.0, d / ${CAMERA}.0);
    }`;
  const blockVS = `#version 300 es
    precision highp float;
    layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNormal;
    layout(location=2) in vec4 iPos; layout(location=3) in vec4 iRot; layout(location=4) in vec2 iLook;
    out vec3 vLocal; out vec3 vNormal; out vec3 vWorld; flat out vec4 vRot; flat out vec2 vLook;
    ${PROJECT}
    vec3 turn(vec4 q, vec3 v){ return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
    void main(){
      vLocal = aPos; vNormal = aNormal; vRot = iRot; vLook = iLook;
      vWorld = iPos.xyz + turn(iRot, aPos * iPos.w * 0.5);
      gl_Position = project(vWorld);
    }`;
  const blockFS = `#version 300 es
    precision highp float;
    in vec3 vLocal; in vec3 vNormal; in vec3 vWorld; flat in vec4 vRot; flat in vec2 vLook;
    out vec4 outColor;
    vec3 turn(vec4 q, vec3 v){ return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
    vec3 ramp(float t){ // 0 pale, .35 shirt blue, .65 cobalt, 1 navy, 2 red
      vec3 c = mix(vec3(.88,.93,.99), vec3(.50,.71,.95), smoothstep(0.0,.35,t));
      c = mix(c, vec3(.14,.34,.84), smoothstep(.35,.65,t));
      c = mix(c, vec3(.06,.13,.31), smoothstep(.65,1.0,t));
      return mix(c, vec3(1.0,.29,.16), smoothstep(1.0,1.6,t));
    }
    void main(){
      vec3 bevel = sign(vLocal) * smoothstep(.70, 1.0, abs(vLocal)) * (1.0 - abs(vNormal));
      vec3 n = normalize(turn(vRot, vNormal + bevel * .9));
      vec3 eye = normalize(vec3(0.0, 0.0, ${CAMERA}.0) - vWorld);
      vec3 key = normalize(vec3(-.45, .75, .6));
      float diffuse = max(dot(n, key), 0.0);
      float side = max(dot(n, normalize(vec3(.9, -.1, .25))), 0.0);
      float shine = pow(max(dot(n, normalize(key + eye)), 0.0), 38.0);
      float rim = pow(1.0 - max(dot(n, eye), 0.0), 3.0);
      vec3 base = ramp(vLook.x);
      vec3 c = base * (.52 + diffuse * .62 + side * .10)
             + vec3(1.0) * shine * .30 + vec3(.55,.75,1.0) * rim * .16;
      outColor = vec4(c, 1.0);
    }`;
  const maskVS = `#version 300 es
    layout(location=0) in vec3 aPos; ${PROJECT}
    void main(){ gl_Position = project(aPos); }`;
  const maskFS = `#version 300 es
    precision mediump float; out vec4 outColor; void main(){ outColor = vec4(0.0); }`;

  function program(vs, fs) {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([type, source]) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, source); gl.compileShader(s); gl.attachShader(p, s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    });
    gl.linkProgram(p);
    return { p, view: gl.getUniformLocation(p, 'uView') };
  }
  const blocks = program(blockVS, blockFS);
  const mask = program(maskVS, maskFS);

  /* ---------- buffers ---------- */
  const cube = [];
  [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].forEach(n => {
    const u = [n[1], n[2], n[0]];
    const v = [n[1]*u[2]-n[2]*u[1], n[2]*u[0]-n[0]*u[2], n[0]*u[1]-n[1]*u[0]];
    [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]].forEach(([a, b]) => {
      cube.push(n[0]+a*u[0]+b*v[0], n[1]+a*u[1]+b*v[1], n[2]+a*u[2]+b*v[2], ...n);
    });
  });
  const blockVAO = gl.createVertexArray();
  gl.bindVertexArray(blockVAO);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(cube), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
  const data = new Float32Array(COUNT * FLOATS);
  const dataBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, dataBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
  [[2, 4, 0], [3, 4, 16], [4, 2, 32]].forEach(([location, size, offset]) => {
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, gl.FLOAT, false, FLOATS * 4, offset);
    gl.vertexAttribDivisor(location, 1);
  });
  const ARC = 40;
  const maskData = new Float32Array((ARC + 5) * 3);
  const maskVAO = gl.createVertexArray();
  const maskBuffer = gl.createBuffer();
  gl.bindVertexArray(maskVAO);
  gl.bindBuffer(gl.ARRAY_BUFFER, maskBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, maskData.byteLength, gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  /* ---------- quaternions ---------- */
  const qAxis = (x, y, z, a) => { const s = Math.sin(a / 2); return [x * s, y * s, z * s, Math.cos(a / 2)]; };
  const qMul = (a, b) => [
    a[3]*b[0] + a[0]*b[3] + a[1]*b[2] - a[2]*b[1],
    a[3]*b[1] - a[0]*b[2] + a[1]*b[3] + a[2]*b[0],
    a[3]*b[2] + a[0]*b[1] - a[1]*b[0] + a[2]*b[3],
    a[3]*b[3] - a[0]*b[0] - a[1]*b[1] - a[2]*b[2]];
  const qTurn = (q, x, y, z) => {
    const tx = 2*(q[1]*z - q[2]*y), ty = 2*(q[2]*x - q[0]*z), tz = 2*(q[0]*y - q[1]*x);
    return [x + q[3]*tx + q[1]*tz - q[2]*ty, y + q[3]*ty + q[2]*tx - q[0]*tz, z + q[3]*tz + q[0]*ty - q[1]*tx];
  };
  const qMix = (a, b, t) => {
    const sign = a[0]*b[0] + a[1]*b[1] + a[2]*b[2] + a[3]*b[3] < 0 ? -1 : 1;
    const q = a.map((v, i) => mix(v, b[i] * sign, t));
    const l = Math.hypot(...q);
    return q.map(v => v / l);
  };
  const tilt = (x, y) => qMul(qAxis(1, 0, 0, x), qAxis(0, 1, 0, y)); // turn, then lean toward the viewer

  /* ---------- per-block randomness (seeded, so every visit looks the same) ---------- */
  let seed = 7;
  const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const R = Array.from({ length: COUNT }, () => {
    const a = random() * 6.283, z = random() * 2 - 1, r = Math.sqrt(1 - z * z);
    return { a: random(), b: random(), c: random(), d: random(), axis: [r * Math.cos(a), r * Math.sin(a), z] };
  });

  /* ---------- formations: each writes x, y, z, size, tone, spin for block i ---------- */
  const o = [0, 0, 0, 0, 0, 0];
  const put = (x, y, z, size, tone, spin = 0) => { o[0]=x; o[1]=y; o[2]=z; o[3]=size; o[4]=tone; o[5]=spin; };
  const pointer = { x: 0, y: 0, sx: 0, sy: 0, wx: -9999, wy: -9999, power: 0, target: 0 };
  const heat = { skill: [0, 0, 0, 0], step: [0, 0, 0, 0], tower: [] };
  const portrait = { w: 370, h: 465, ry: 0, rx: 0, y: 0 };

  /* Things that move on their own schedule, eased toward what the page says. */
  const people = Array.from({ length: 40 }, (_, i) => ({ x: 0, y: 0, z: 0, tone: .65, hop: 0, i }));
  const bars = Array.from({ length: 30 }, () => 0);
  const box = { x: -1.5, z: 0, cached: 0, shake: 0, off: 0 };
  const LEVELS = 8;
  const biggest = Math.max(...page.repos.map(r => r.bytes));
  const city = [];
  page.repos.forEach((r, t) => { const h = Math.max(1, Math.round(r.bytes / biggest * 21)); for (let y = 0; y < h; y++) for (let k = 0; k < 4; k++) city.push([t, y, k & 1, k >> 1, y === h - 1]); });

  const stairs = [];
  for (let s = 0; s < 4; s++) for (let y = 0; y < (s + 1) * 2; y++) for (let x = 0; x < 4; x++) for (let z = 0; z < 5; z++)
    stairs.push([s*4 + x - 7.5, y - 3.5, z - 2, s, y === s*2 + 1]);

  function animate(ease) {
    people.forEach((p, i) => {
      const s = page.students[i], seated = s.seat >= 0;
      const tx = seated ? (s.seat % 6 - 2.5) * 2.6 : (i % 10 - 4.5) * 1.55;
      const tz = seated ? (Math.floor(s.seat / 6) - 1.5) * 2.4 - 3.4 : 5.2 + Math.floor(i / 10) * 1.5;
      const ty = seated ? 1 + s.level * 2 : 0;
      p.x += (tx - p.x) * ease; p.y += (ty - p.y) * ease; p.z += (tz - p.z) * ease;
      p.hop = Math.min(3, Math.hypot(tx - p.x, tz - p.z) * .45);
      p.tone += ((s.bad ? 2 : seated ? 1 : .65) - p.tone) * ease;
    });
    if (page.bars) ['keyword', 'vector', 'score'].forEach((key, g) => page.bars[key].forEach((v, d) => { bars[g*10 + d] += (v - bars[g*10 + d]) * ease; }));
    const at = { PENDING: -1.5, PACKED: -.5, SHIPPED: .5, DELIVERED: 1.5 };
    const p = page.parcel, gone = p.at === 'CANCELLED';
    if (!gone) box.x += (at[p.at] - box.x) * ease;
    box.off += (gone - box.off) * ease; box.cached += (p.cached - box.cached) * ease;
    box.shake = p.shake; p.shake *= still ? 0 : .93;
    page.repos.forEach((_, i) => { heat.tower[i] = (heat.tower[i] || 0) + ((page.tower === i) - (heat.tower[i] || 0)) * ease; });
  }
  const hide = () => put(0, 0, 0, 0, .35);

  const FORMATIONS = [
    { // Home: a doorway of blocks around the portrait, with a ring orbiting it
      section: '#home', anchor: '.portrait-stage', light: 1,
      turn: () => qMul(qAxis(0, 1, 0, portrait.ry), qAxis(1, 0, 0, -portrait.rx)),
      place(i, t) {
        const w = portrait.w, h = portrait.h, r = R[i], unit = w / 370;
        if (i < 216) {
          const lane = i % 3, along = Math.floor(i / 3) / 71, gap = 20 * unit;
          const rad = w / 2 + gap, side = h - w / 2, total = side * 2 + Math.PI * rad;
          let d = along * total, x, y;
          if (d < side) { x = -rad; y = -h / 2 + d; }
          else if (d < side + Math.PI * rad) { const a = Math.PI - (d - side) / rad; x = Math.cos(a) * rad; y = h / 2 - w / 2 + Math.sin(a) * rad; }
          else { x = rad; y = h / 2 - w / 2 - (d - side - Math.PI * rad); }
          const pulse = Math.pow(Math.max(0, Math.sin(along * 6.283 - t * .7 + lane * .35)), 8);
          put(x, y + portrait.y, -18 * unit - lane * 21 * unit + pulse * 16, 15.5 * unit, mix(.72 + r.a * .28, .12, pulse));
        } else {
          const outer = i >= 350, a = (outer ? r.a : (i - 216 + r.a * 1.6) / 134) * 6.283 + t * (outer ? .07 : .16);
          const rad = w * (outer ? .80 + r.b * .22 : .72 + r.b * .1);
          const p = qTurn(ringTilt, Math.cos(a) * rad, (r.c - .5) * (outer ? 90 : 16) * unit, Math.sin(a) * rad);
          put(p[0], p[1] - h * .2 + portrait.y * .4, p[2], (outer ? 5 + r.d * 7 : 7 + r.d * r.d * 15) * unit, r.c > .93 ? 2 : r.c > .6 ? .04 : .6 + r.d * .4, t * (r.b - .5) * 1.6 + r.a * 6);
        }
      }
    },
    { // KBYOU: 24 seats, 40 students
      section: '#kbyou', anchor: '#stage-kbyou', light: .6,
      turn: t => tilt(.62 - pointer.sy * .1, -.42 + Math.sin(t * .25) * .05 + pointer.sx * .2),
      place(i, t, w, h) {
        const u = Math.min(w / 22, h / 17), r = R[i], lift = u * 1.6;
        if (i < 96) { // four floor blocks per seat
          const s = i >> 2, k = i & 3;
          put(((s % 6 - 2.5) * 2.6 + (k & 1) - .5) * u, lift - u * .9, ((Math.floor(s / 6) - 1.5) * 2.4 - 3.4 + (k >> 1) - .5) * u, u * .94, .12 + r.a * .1);
        } else if (i < 176) { // a student is two blocks tall
          const p = people[(i - 96) >> 1], head = i & 1;
          put(p.x * u, (p.y - .8 + head * .92 + Math.sin(Math.min(1, p.hop) * 3.14) * 1.5) * u + lift, p.z * u, u * (head ? .78 : .98), p.tone, 0);
        } else hide();
      }
    },
    { // SupportPulse: one bar per help page, for each search and for the two combined
      section: '#support', anchor: '#stage-support', light: .6,
      turn: () => [0, 0, 0, 1],
      place(i, t, w, h) {
        if (i >= 30 * LEVELS) return hide();
        const bar = Math.floor(i / LEVELS), n = i % LEVELS, g = Math.floor(bar / 10), d = bar % 10;
        const u = Math.min(w / 3 / (LEVELS + 2), h / 14), fill = clamp(bars[bar] * LEVELS - n), best = page.bars && page.bars.best === d;
        const p = qTurn(tilt(.22 - pointer.sy * .1, -.38 + pointer.sx * .15), (n - LEVELS / 2 + .5) * u, (4.5 - d) * u * 1.28, 0);
        put(p[0] + (g - 1) * w / 3, p[1], p[2], n ? u * .94 * Math.sqrt(fill) : u * (.4 + .54 * fill), best ? 1 : .06);
      }
    },
    { // ParcelTrack: four stations, a parcel, and the cache beside them
      section: '#parcel', anchor: '#stage-parcel', light: .4,
      turn: () => tilt(.42 - pointer.sy * .1, pointer.sx * .12),
      place(i, t, w, h) {
        const gap = w / 4, u = Math.min(gap / 7.4, h / 17), base = -h * .3;
        if (i < 144) { // stations
          const s = i / 36 | 0, k = i % 36, here = Math.max(0, 1 - Math.abs(box.x - (s - 1.5)) * 1.6) * (1 - box.off);
          put((s - 1.5) * gap + (k % 6 - 2.5) * u, base, ((k / 6 | 0) - 2.5) * u, u * .94, mix(.16 + R[i].a * .08, box.shake > .1 ? 2 : .5, here));
        } else if (i < 144 + 54) { // belts between them
          const k = i - 144, s = k / 18 | 0, n = k % 18, room = gap - 6 * u;
          put((s - 1) * gap + ((n % 6) / 5 - .5) * Math.max(0, room - u) , base, ((n / 6 | 0) - 1) * u, Math.min(u * .7, room / 6), .35);
        } else if (i < 198 + 125) { // the parcel, with a pale strip of tape
          const k = i - 198, x = k % 5 - 2, y = (k / 5 | 0) % 5, z = (k / 25 | 0) - 2, wob = Math.sin(t * 46) * box.shake * u * 1.1;
          const fall = box.off, lift = Math.sin(clamp(Math.abs(box.x % 1)) * 3.14) * 0;
          put(box.x * gap + x * u * .92 + wob + (R[i].a - .5) * fall * gap * .5, base + u + y * u * .92 + lift - fall * (y * u * .7), z * u * .92 + (R[i].b - .3) * fall * u * 9, u * .9, mix(x === 0 ? .04 : .72 + R[i].a * .16, 2, Math.max(fall, box.shake > .1 ? 1 : 0)), fall * R[i].c * 5);
        } else if (i < 323 + 45) { // Redis: glows navy while it holds a copy
          const k = i - 323, x = k % 3 - 1, z = (k / 3 | 0) % 3 - 1, y = k / 9 | 0;
          put(w * .5 - u * 4 + x * u * .8, h * .5 - u * 6 + y * u * .8 + Math.sin(t * 1.4) * 4, z * u * .8, u * .7, mix(.08, y % 2 ? 1 : .55, box.cached));
        } else hide();
      }
    },
    { // More work: the blocks step aside
      section: '#more', anchor: '#more', light: 0, turn: () => [0, 0, 0, 1],
      place(i, t, w) { put((R[i].a - .5) * w * 1.2, (R[i].b - .5) * 500, -300, 0, .35); }
    },
    { // Skills: four layers, one per discipline; the one being read lifts out and lights up
      section: '#skills', anchor: '#stage-skills', light: 1,
      turn: t => tilt(.5 - pointer.sy * .15, .785 + Math.sin(t * .3) * .16 + pointer.sx * .3),
      place(i, t, w, h) {
        const layer = Math.floor(i / 100), x = i % 10, z = Math.floor(i % 100 / 10), r = R[i], on = heat.skill[layer];
        const unit = Math.min(w / 17, h / 19, 27);
        let rise = 0, lit = .3;
        if (layer === 0) { const bar = z < 2, card = z > 3 && x % 5 !== 4 && z < 9; rise = bar || card ? .28 : 0; lit = bar ? 0 : card ? .3 : .55; }
        if (layer === 1) { const path = z === 4 || (x === 3 && z < 5 && z > 1) || (z === 2 && x > 2 && x < 8) || (x === 7 && z > 1 && z < 5); rise = path ? .3 : 0; lit = path ? 0 : .5; }
        if (layer === 2) { rise = on * (.3 + 1.0 * Math.pow(.5 + .5 * Math.sin(x * 1.3 + z * .8 + t * .8), 2)); lit = .55 - rise * .42; }
        if (layer === 3) { const ring = Math.floor(Math.hypot(x - 4.5, z - 4.5)); rise = Math.sin(ring * 1.5 - t * 2) * .16 * on; lit = ring % 2 ? 0 : .45; }
        let open = 0;
        for (let m = 0; m < 4; m++) open += heat.skill[m] * (layer < m ? 1.9 : 0) - heat.skill[m] * m * .45;
        put((x - 4.5) * unit, (1.5 - layer) * unit * 3.4 + open * unit + rise * unit + on * unit * .5, (z - 4.5) * unit, unit * .88, mix(.60 + r.a * .06, lit, on));
      }
    },
    { // GitHub: one tower per repository, height is the amount of code
      section: '#github', anchor: '#stage-github', light: .3,
      turn: () => tilt(.1 - pointer.sy * .06, pointer.sx * .05),
      place(i, t, w, h) {
        if (i >= city.length) return hide();
        const c = city[i], gap = w / page.repos.length, u = Math.min(gap * .42, h / 24), on = heat.tower[c[0]] || 0;
        put((c[0] - (page.repos.length - 1) / 2) * gap + (c[2] - .5) * u, -h / 2 + (c[1] + .5) * u + on * u * .25, (c[3] - .5) * u, u * .92, mix(.3 + (c[1] * 7 + c[2] + c[3] * 3) % 5 * .07, 0, on));
      }
    },
    { // Background: one step per milestone
      section: '#background', anchor: '#stage-background', light: 1,
      turn: t => tilt(.42 - pointer.sy * .15, -.55 + Math.sin(t * .35) * .12 + pointer.sx * .3),
      place(i, t, w) {
        const s = stairs[i], unit = Math.min(w / 19, 21), on = heat.step[s[3]];
        put(s[0] * unit, s[1] * unit + (s[4] ? on * unit * .3 : 0), s[2] * unit, unit * .9, s[4] ? mix(.35, 1, on) : mix(.08 + R[i].a * .12, .5, on));
      }
    },
    { // Contact: a globe
      section: '#contact', anchor: '#stage-contact', light: 1,
      turn: t => qMul(tilt(.35 - pointer.sy * .2, pointer.sx * .3), qAxis(0, 1, 0, t * .16)),
      place(i, t, w, h) {
        const y = 1 - (i + .5) / COUNT * 2, ring = Math.sqrt(1 - y * y), a = i * 2.39996;
        const x = Math.cos(a) * ring, z = Math.sin(a) * ring, rad = Math.min(w, h) * .44;
        const pulse = Math.pow(.5 + .5 * Math.sin(x * 3 + y * 4 - t * 1.2), 6), out = rad * (1 + pulse * .07);
        put(x * out, y * out, z * out, rad * .08 + pulse * 5, R[i].d > .97 ? 2 : mix(.7 + R[i].a * .3, 0, pulse), 0);
      }
    }
  ];
  const ringTilt = qMul(qAxis(0, 0, 1, -.2), qAxis(1, 0, 0, .3));
  FORMATIONS.forEach(f => { f.sectionEl = $(f.section); f.anchorEl = f.anchor && $(f.anchor); });

  /* ---------- sizing and input ---------- */
  const view = { w: 1, h: 1 };
  function resize() {
    view.w = canvas.clientWidth; view.h = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(view.w * ratio); canvas.height = Math.round(view.h * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }
  addEventListener('resize', resize);
  resize();
  if (!still && matchMedia('(pointer:fine)').matches) {
    addEventListener('pointermove', e => {
      pointer.x = e.clientX / view.w * 2 - 1; pointer.y = 1 - e.clientY / view.h * 2;
      pointer.wx = e.clientX - view.w / 2; pointer.wy = view.h / 2 - e.clientY; pointer.target = 1;
    }, { passive: true });
    root.addEventListener('pointerleave', () => { pointer.target = 0; pointer.x = pointer.y = 0; });
  }

  /* ---------- frame ---------- */
  const heroVisual = $('.hero-visual'), portraitStage = $('.portrait-stage'), portraitWrap = $('.portrait-wrap');
  let progress = null, last = 0, started = 0;

  function updatePortrait(t) {
    const stage = portraitStage.getBoundingClientRect(), hero = heroVisual.getBoundingClientRect();
    portrait.w = stage.width; portrait.h = stage.height;
    portrait.ry = -.13 + pointer.sx * .24; portrait.rx = .03 + pointer.sy * .14;
    portrait.y = still ? 0 : Math.sin(t * .9) * 6;
    if (hero.bottom < -100) return false;
    // Give the photo the exact camera the canvas uses, so blocks pass behind and in front of it correctly.
    heroVisual.style.perspectiveOrigin = `${view.w / 2 - hero.left}px ${view.h / 2 - hero.top}px`;
    portraitWrap.style.transform = `rotateY(${portrait.ry}rad) rotateX(${portrait.rx}rad) translateY(${-portrait.y}px)`;
    const cx = stage.left + stage.width / 2 - view.w / 2, cy = view.h / 2 - stage.top - stage.height / 2;
    const q = FORMATIONS[0].turn(), hw = portrait.w / 2, hh = portrait.h / 2;
    let k = 0;
    const point = (x, y) => { const p = qTurn(q, x, y + portrait.y, 0); maskData[k++] = p[0] + cx; maskData[k++] = p[1] + cy; maskData[k++] = p[2]; };
    point(0, 0); point(-hw, -hh); point(hw, -hh);
    for (let i = 0; i <= ARC; i++) { const a = i / ARC * Math.PI; point(Math.cos(a) * hw, hh - hw + Math.sin(a) * hw); }
    point(-hw, -hh);
    return true;
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (!started) started = now;
    const dt = Math.min((now - last) / 1000, .1); last = now;
    const life = (now - started) / 1000, t = still ? 2 : life + 2;
    const ease = 1 - Math.exp(-dt * 5);
    pointer.sx += (pointer.x - pointer.sx) * ease; pointer.sy += (pointer.y - pointer.sy) * ease;
    pointer.power += (pointer.target - pointer.power) * ease;
    animate(still ? 1 : 1 - Math.exp(-dt * 7));
    for (let i = 0; i < 4; i++) {
      heat.skill[i] += ((page.skill === i) - heat.skill[i]) * (still ? 1 : ease);
      heat.step[i] += ((page.step === 3 - i) - heat.step[i]) * (still ? 1 : ease);
    }

    // How far through the page are we, measured in formations (0 = home)?
    let target = 0;
    for (let i = 1; i < FORMATIONS.length; i++) {
      let step = clamp((view.h * (i === 1 ? 1.15 : .9) - FORMATIONS[i].sectionEl.getBoundingClientRect().top) / (view.h * (i === 1 ? .6 : .75)));
      if (i === 1) step *= clamp(scrollY / (view.h * .4));
      target += step;
    }
    if (progress === null) progress = target;
    progress = still ? Math.round(target) : progress + (target - progress) * ease;
    const from = Math.min(Math.floor(progress), FORMATIONS.length - 1), to = Math.min(from + 1, FORMATIONS.length - 1);
    const part = progress - from;

    const heroVisible = updatePortrait(t);
    const ends = [from, to].map(index => {
      const f = FORMATIONS[index];
      if (!f.anchorEl) return { f, q: f.turn(t), x: 0, y: 0, w: view.w, h: view.h };
      const b = f.anchorEl.getBoundingClientRect();
      return { f, q: f.turn(t), x: b.left + b.width / 2 - view.w / 2, y: view.h / 2 - b.top - b.height / 2, w: b.width, h: b.height };
    });

    for (let i = 0; i < COUNT; i++) {
      const r = R[i], k = smooth(clamp(part * 1.6 - r.d * .6));
      let x = 0, y = 0, z = 0, size = 0, tone = 0, light = 0, spin = 0;
      for (let e = 0; e < 2; e++) {
        const weight = e ? k : 1 - k;
        if (!weight) continue;
        const end = ends[e];
        end.f.place(i, t, end.w, end.h);
        const p = qTurn(end.q, o[0], o[1], o[2]);
        x += (p[0] + end.x) * weight; y += (p[1] + end.y) * weight; z += p[2] * weight;
        size += o[3] * weight; tone += o[4] * weight; spin += o[5] * weight; light += end.f.light * weight;
      }
      const flight = Math.sin(k * Math.PI);
      z += flight * (r.a * 260 - 60); spin += flight * 3;

      if (!still && life < 3) { // opening: blocks fly in and assemble
        const a = 1 - Math.pow(1 - clamp((life - .15 - r.d * .9) / 1.5), 4);
        x = mix((r.a - .5) * view.w * 1.8, x, a); y = mix((r.b - .5) * view.h * 1.8, y, a); z = mix(r.c * 700 - 200, z, a);
        spin += (1 - a) * 7; size *= clamp(a * 1.5);
      }
      const dx = x - pointer.wx, dy = y - pointer.wy, near = Math.exp(-(dx * dx + dy * dy) / 7000) * pointer.power * light;
      if (near > .01) { const l = Math.hypot(dx, dy) + 1; x += dx / l * near * 20; y += dy / l * near * 20; z += near * 34; }

      const q = qMul(qMix(ends[0].q, ends[1].q, k), qAxis(r.axis[0], r.axis[1], r.axis[2], spin));
      data.set([x, y, z, size, q[0], q[1], q[2], q[3], tone, light], i * FLOATS);
    }

    gl.colorMask(true, true, true, true);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    if (heroVisible) { // invisible cut-out of the portrait: hides blocks that are behind it
      gl.useProgram(mask.p); gl.uniform2f(mask.view, view.w, view.h);
      gl.bindVertexArray(maskVAO); gl.bindBuffer(gl.ARRAY_BUFFER, maskBuffer);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, maskData);
      gl.colorMask(false, false, false, false);
      gl.drawArrays(gl.TRIANGLE_FAN, 0, ARC + 5);
      gl.colorMask(true, true, true, true);
    }
    gl.useProgram(blocks.p); gl.uniform2f(blocks.view, view.w, view.h);
    gl.bindVertexArray(blockVAO); gl.bindBuffer(gl.ARRAY_BUFFER, dataBuffer);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, data);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, COUNT);
  }
  canvas.addEventListener('webglcontextlost', () => root.classList.add('no-3d'));
  requestAnimationFrame(frame);
})();
