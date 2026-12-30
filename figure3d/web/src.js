// Figure viewer. createFigure(canvas, {base, who}) -> controls. Loads nothing until called.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

async function gunzip(r) { return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }
const weave = {};
function fabric(kind) {            // small repeating bump so cloth doesn't look like plastic
  if (weave[kind]) return weave[kind];
  const n = 128, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'), im = g.createImageData(n, n);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let v = kind === 'skin' ? 128 + (Math.random() - .5) * 120 : kind === 'denim' ? 128 + 70 * Math.sin((x + y) * Math.PI / 4) + 30 * Math.sin(x * Math.PI / 2) : 128 + 60 * Math.sin(x * Math.PI / 4) * Math.cos((y + (x >> 3) % 2 * 4) * Math.PI / 4);
    v += (Math.random() - .5) * 40; const i = (y * n + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255;
  }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.setScalar({ denim: 46, skin: 22 }[kind] || 36); t.anisotropy = 4; return weave[kind] = t;
}

function studio() {                 // soft salon-style light: one big window, a dim fill and two thin strips behind
  const s = new THREE.Scene(); s.add(new THREE.Mesh(new THREE.SphereGeometry(30, 24, 16), new THREE.MeshBasicMaterial({ color: '#2b2633', side: THREE.BackSide })));
  for (const [w, h, x, y, z, c, k] of [[16, 18, -15, 9, 14, '#fff1e2', 5], [12, 14, 18, 5, 10, '#cfd8ff', 1.1], [3, 18, -17, 6, -13, '#ffd9ec', 5], [3, 18, 17, 6, -13, '#d5ccff', 6], [20, 20, 0, 22, 0, '#fff6ee', 1.3]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  } return s;
}
const skinLight = s => {            // light bleeds a little past the shadow edge, red furthest, as it does in real skin
  s.fragmentShader = s.fragmentShader.replace('#include <lights_physical_pars_fragment>', THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert', 'float nl = dot( geometryNormal, directLight.direction ); vec3 wr = vec3( .34, .13, .08 ); vec3 bleed = max( ( vec3( nl ) + wr ) / ( ( 1. + wr ) * ( 1. + wr ) ), 0. ) * directLight.color; reflectedLight.directDiffuse += bleed * BRDF_Lambert'));
};
const eyeShade = s => {             // the upper lid throws a soft shadow over the eyeball
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOn;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOn = normal;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vOn;').replace('#include <map_fragment>', '#include <map_fragment>\nfloat ey = normalize( vOn ).y, ex = abs( normalize( vOn ).x ); diffuseColor.rgb *= mix( 1., .42, smoothstep( .02, .42, ey ) ) * mix( 1., .72, smoothstep( .3, .75, ex ) );');
};

export async function createFigure(canvas, { base = 'data/', who = 'lucia', look = 2 } = {}) {   // look 1 = the first light and materials, kept as they were
  const [meta, buf] = await Promise.all([fetch(`${base}${who}.json`).then(r => r.json()), fetch(`${base}${who}.bin.gz`).then(gunzip)]);
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
  R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.02; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  if (look > 1) R.toneMappingExposure = 1.38;
  const S = new THREE.Scene(), cam = new THREE.PerspectiveCamera(24, 1, .5, 200);
  const pm = new THREE.PMREMGenerator(R); S.environment = pm.fromScene(look > 1 ? studio() : new RoomEnvironment(), look > 1 ? .02 : .04).texture; S.environmentIntensity = look > 1 ? .72 : .34; pm.dispose();
  const key = new THREE.DirectionalLight(0xfff0e0, 2.8); key.position.set(-9, 26, 16); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0006; key.shadow.normalBias = .03; key.shadow.radius = 5;
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 19, bottom: -2, near: 5, far: 60 }); key.target.position.set(0, 8, 0);
  const rim = new THREE.DirectionalLight(0xd8d0ff, .25); rim.position.set(12, 14, -14); const fill = new THREE.DirectionalLight(0xbfd0ff, .5); fill.position.set(12, 8, 14); const rig = new THREE.Group(); rig.add(key, key.target, rim, fill); S.add(rig);   // the lights turn with the camera, so her back is lit too
  const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 48), new THREE.ShadowMaterial({ opacity: .45 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);
  if (look > 1) { key.intensity = 2.3; key.position.set(-10, 25, 17); key.shadow.radius = 9; rim.intensity = .7; fill.intensity = .6; }
  const root = new THREE.Group(); S.add(root);
  const TL = new THREE.TextureLoader(), jobs = [];
  const tex = (f, srgb) => { let t; jobs.push(new Promise((ok, no) => { t = TL.load(base + f, () => { draw(); ok(); }, undefined, no); })); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const soft = []; const st = { ...meta.defaults, worn: {}, colour: {} }, M = {};
  const U8 = new Uint8Array(buf);
  function arr(T, [o, n], diff) {    // undo the byte planes and differences written by build.py
    const w = T.BYTES_PER_ELEMENT, b = new Uint8Array(n * w); for (let k = 0; k < w; k++) for (let i = 0, s = o + k * n; i < n; i++) b[i * w + k] = U8[s + i];
    const a = new T(b.buffer); if (diff) for (let i = 1; i < n; i++) a[i] += a[i - 1]; return a;
  }
  const planes = (r, dim, k) => { const a = arr(Int16Array, r), n = a.length / dim, f = new Float32Array(a.length); for (let c = 0; c < dim; c++) for (let i = 0; i < n; i++) f[i * dim + c] = a[c * n + i] * k; return f; };
  for (const m of meta.meshes) {
    const map = arr(Uint32Array, m.map, true), idx = arr(Uint32Array, m.idx, true), g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(map.length * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(map.length * 3), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(planes(m.uv, 2, 1 / 8192), 2)); g.setIndex(new THREE.BufferAttribute(idx.slice(), 1));
    let mt; const map_ = tex(m.tex, true);
    if (m.kind === 'skin') mt = new THREE.MeshPhysicalMaterial({ map: map_, roughness: .56, sheen: .06, sheenRoughness: .5, sheenColor: new THREE.Color('#ff9a78'), specularIntensity: .55 });
    else if (m.kind === 'eye') mt = new THREE.MeshPhysicalMaterial({ map: map_, roughness: .3, clearcoat: .8, clearcoatRoughness: .06, envMapIntensity: .55, alphaTest: .5 });
    else if (m.id === 'hair') mt = new THREE.MeshPhysicalMaterial({ map: map_, roughness: .46, specularIntensity: .5, envMapIntensity: .5, side: THREE.DoubleSide, alphaTest: .55 });
    else if (m.kind === 'hair') mt = new THREE.MeshStandardMaterial({ map: map_, roughness: .5, side: THREE.DoubleSide, alphaTest: .02, transparent: true, depthWrite: false });
    else { mt = new THREE.MeshPhysicalMaterial({ map: map_, roughness: m.fabric === 'rubber' ? .6 : .88, side: THREE.DoubleSide, sheen: m.fabric === 'rubber' ? 0 : .3, sheenRoughness: .7 }); if (m.fabric !== 'rubber') { mt.bumpMap = fabric(m.fabric); mt.bumpScale = .6; } }
    if (m.kind === 'skin') { mt.bumpMap = fabric('skin'); mt.bumpScale = .25; }
    if (look > 1) {
      if (m.kind === 'skin') { Object.assign(mt, { roughness: .52, sheen: .12, clearcoat: .16, clearcoatRoughness: .36, specularIntensity: .6 }); mt.bumpScale = .4; mt.onBeforeCompile = skinLight; }
      else if (m.kind === 'eye') { Object.assign(mt, { roughness: .22, clearcoat: 1, clearcoatRoughness: .08, envMapIntensity: .3 }); mt.onBeforeCompile = eyeShade; }
      else if (m.id === 'hair') Object.assign(mt, { roughness: .5, specularIntensity: .38, envMapIntensity: .3 });
    }
    if (m.trim) mt.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', 'vec4 tx = texture2D(map, vMapUv); diffuseColor.rgb = mix(tx.rgb, diffuseColor.rgb * tx.rgb, clamp((tx.a - .255) / .745, 0., 1.));'); };   // zips and prints keep their own colour
    if (m.nrm) { mt.normalMap = tex(m.nrm); mt.bumpMap = null; }
    const o = new THREE.Mesh(g, mt); o.castShadow = m.kind !== 'eye' && m.id !== 'lashes'; o.receiveShadow = true; o.frustumCulled = false; root.add(o);
    if (m.id === 'hair') { const f = mt.clone(); f.alphaTest = .03; f.transparent = true; f.depthWrite = false; const o2 = new THREE.Mesh(g, f); o2.renderOrder = 2; o2.receiveShadow = true; o2.frustumCulled = false; o.add(o2); soft.push(f); }   // second pass: soft strand ends over the solid middle
    const p0 = planes(m.pos, 3, 1 / 2000), tri = new Uint32Array(idx.length); for (let i = 0; i < idx.length; i++) tri[i] = map[idx[i]];
    M[m.id] = { m, o, g, map, idx, tri, p0, p: new Float32Array(p0.length), n: new Float32Array(p0.length), d: m.d.map(d => d ? planes(d, 3, .001) : null), hide: Object.fromEntries(Object.entries(m.hide || {}).map(([k, v]) => [k, arr(Uint8Array, v)])) };
    if (m.colours) { st.worn[m.id] = true; st.colour[m.id] = m.colours[0][1]; }
  }
  function weights() {               // bilinear on the 3x3 grid of simulated body shapes, plus the one-way extras
    const w = {}, hat = (v, i) => Math.max(0, 1 - Math.abs(v * 2 - i));
    for (const n of meta.morphs) { const c = /^w(\d)m(\d)$/.exec(n); w[n] = c ? hat(st.weight, +c[1]) * hat(st.fitness, +c[2]) : st[n] || 0; } return meta.morphs.map(n => w[n]);
  }
  function nearest(p, u, bare) {           // for every cloth point, the closest point of the layer below (found once)
    const c = .3, H = new Map(), key = (x, y, z) => (x + 512) * 1048576 + (y + 512) * 1024 + z + 512, r = new Int32Array(p.length / 3).fill(-1);
    for (let j = 0; j < u.length; j += 3) { if (bare && Math.abs(u[j]) > 1.58 && u[j + 1] < 3.5) continue; const k = key(Math.floor(u[j] / c), Math.floor(u[j + 1] / c), Math.floor(u[j + 2] / c)); let a = H.get(k); if (!a) H.set(k, a = []); a.push(j); }
    for (let i = 0; i < p.length; i += 3) {
      const X = Math.floor(p[i] / c), Y = Math.floor(p[i + 1] / c), Z = Math.floor(p[i + 2] / c); let best = .14;
      for (let x = X - 1; x <= X + 1; x++) for (let y = Y - 1; y <= Y + 1; y++) for (let z = Z - 1; z <= Z + 1; z++) { const a = H.get(key(x, y, z)); if (a) for (const j of a) { const d = (p[i] - u[j]) ** 2 + (p[i + 1] - u[j + 1]) ** 2 + (p[i + 2] - u[j + 2]) ** 2; if (d < best) { best = d; r[i / 3] = j; } } }
    } return r;
  }
  function layer(q, k) {             // cloth never sinks into what is worn below it, whatever the sliders say
    const p = q.p, D = q.push ||= new Float32Array(p.length), E = q.push2 ||= new Float32Array(p.length), C = q.cnt ||= new Float32Array(p.length / 3), T = q.tri;
    for (const u in M) {
      if (u === k) break; const b = M[u]; if (u !== 'body' && !(b.m.kind === 'cloth' && b.m.slot !== 'Shoes' && st.worn[u])) continue;
      const near = (q.near ||= {})[u] ||= nearest(p, b.p, u === 'body'), B = b.p, N = b.n, gap = u === 'body' ? .035 : .06; let any = 0; D.fill(0);
      for (let i = 0; i < near.length; i++) {
        const j = near[i]; if (j < 0 || (b.seen && !b.seen[j / 3])) continue; const x = N[j], y = N[j + 1], z = N[j + 2], l = Math.hypot(x, y, z) || 1, a = i * 3, d = ((p[a] - B[j]) * x + (p[a + 1] - B[j + 1]) * y + (p[a + 2] - B[j + 2]) * z) / l;
        if (d < gap) { const t = Math.min(gap - d, .6) / l; D[a] = x * t; D[a + 1] = y * t; D[a + 2] = z * t; any = 1; }
      }
      if (!any) continue;
      for (let r = 0; r < 3; r++) {  // spread each push to its neighbours, so the cloth swells smoothly instead of denting
        E.fill(0); C.fill(0); for (let i = 0; i < T.length; i += 3) { const a = T[i], b = T[i + 1], c = T[i + 2]; for (let w = 0; w < 3; w++) { const s = D[a * 3 + w] + D[b * 3 + w] + D[c * 3 + w]; E[a * 3 + w] += s; E[b * 3 + w] += s; E[c * 3 + w] += s; } C[a] += 3; C[b] += 3; C[c] += 3; }
        for (let i = 0; i < C.length; i++) { if (!C[i]) continue; const a = i * 3, x = E[a] / C[i], y = E[a + 1] / C[i], z = E[a + 2] / C[i]; if (x * x + y * y + z * z > D[a] ** 2 + D[a + 1] ** 2 + D[a + 2] ** 2) { D[a] = x; D[a + 1] = y; D[a + 2] = z; } }
      }
      for (let i = 0; i < p.length; i++) p[i] += D[i];
    }
  }
  function shape() {
    const w = weights(); let lo = 1e9;
    for (const k in M) {
      const q = M[k], { p, p0, n, tri, map } = q; p.set(p0);
      q.d.forEach((d, i) => { const f = d && w[i]; if (f) for (let j = 0; j < d.length; j++) p[j] += d[j] * f; });
      if (q.m.kind === 'cloth' && q.m.slot !== 'Shoes' && st.worn[k]) layer(q, k);
      n.fill(0);
      for (let i = 0; i < tri.length; i += 3) {
        const a = tri[i] * 3, b = tri[i + 1] * 3, c = tri[i + 2] * 3, ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
        const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; n[a] += x; n[a + 1] += y; n[a + 2] += z; n[b] += x; n[b + 1] += y; n[b + 2] += z; n[c] += x; n[c + 1] += y; n[c + 2] += z;
      }
      if (k === 'eyes') { const c = [[0, 0, 0, 0], [0, 0, 0, 0]]; for (let j = 0; j < p.length; j += 3) { const s = c[p[j] > 0 ? 1 : 0]; s[0] += p[j]; s[1] += p[j + 1]; s[2] += p[j + 2]; s[3]++; } for (let j = 0; j < p.length; j += 3) { const s = c[p[j] > 0 ? 1 : 0]; n[j] = p[j] - s[0] / s[3]; n[j + 1] = p[j + 1] - s[1] / s[3]; n[j + 2] = p[j + 2] - s[2] / s[3] + .06; } }   // smooth round shine
      if (k === 'hair') for (let j = 0; j < p.length; j += 3) {   // light hair as one rounded shape, with only a little of each strip's own angle
        const l = Math.hypot(n[j], n[j + 1], n[j + 2]) || 1, x = p[j], y = Math.max(0, p[j + 1] - 7.7), z = p[j + 2] - .45, r = Math.hypot(x, y, z) || 1; n[j] = n[j] / l * .3 + x / r; n[j + 1] = n[j + 1] / l * .3 + y / r; n[j + 2] = n[j + 2] / l * .3 + z / r;
      }
      const P = q.g.attributes.position, N = q.g.attributes.normal;
      for (let i = 0; i < map.length; i++) { const j = map[i] * 3, l = Math.hypot(n[j], n[j + 1], n[j + 2]) || 1; P.array[i * 3] = p[j]; P.array[i * 3 + 1] = p[j + 1]; P.array[i * 3 + 2] = p[j + 2]; N.array[i * 3] = n[j] / l; N.array[i * 3 + 1] = n[j + 1] / l; N.array[i * 3 + 2] = n[j + 2] / l; }
      P.needsUpdate = N.needsUpdate = true;
      if (k === 'body' || (st.worn[k] && q.m.slot === 'Shoes')) for (let j = 1; j < p.length; j += 3) if (p[j] < lo) lo = p[j];
    }
    root.position.y = -lo; draw();
  }
  function dress() {
    for (const k in M) {
      const q = M[k], hs = Object.entries(q.hide).filter(([g]) => st.worn[g]).map(([, b]) => b), src = q.idx, dst = q.g.index.array; let n = 0; if (q.m.colours) q.seen = new Uint8Array(q.p.length / 3);
      if (q.m.colours) { q.o.visible = !!st.worn[k]; q.o.material.color.set(st.colour[k]).multiplyScalar(1.45); }
      for (let t = 0; t < src.length / 3; t++) if (!hs.some(b => b[t >> 3] >> (7 - (t & 7)) & 1)) { dst[n++] = src[t * 3]; dst[n++] = src[t * 3 + 1]; dst[n++] = src[t * 3 + 2]; if (q.seen) for (let c = 0; c < 3; c++) q.seen[q.map[src[t * 3 + c]]] = 1; }
      q.g.setDrawRange(0, n); q.g.index.needsUpdate = true;
    }
    shape();
  }
  const C = new OrbitControls(cam, canvas); C.enableDamping = true; C.enablePan = false; C.minPolarAngle = .5; C.maxPolarAngle = 1.75; C.minDistance = 5; C.maxDistance = 70;
  const VIEWS = { full: [8.35, 45], top: [12.6, 20], legs: [6.2, 24], face: [15.35, 9.5], feet: [1.2, 13] };
  let goal = null, want = true, dead = false;
  const draw = () => { want = true; };
  function view(n, now) { const [y, d] = VIEWS[n]; goal = { y, d: d * Math.max(1, .62 / cam.aspect) }; if (now) { const v = cam.position.clone().sub(C.target).normalize(); C.target.y = goal.y; cam.position.copy(C.target).addScaledVector(v, goal.d); goal = null; C.update(); } draw(); }
  function turn(a) { const d = Math.hypot(cam.position.x, cam.position.z); cam.position.x = Math.sin(a) * d; cam.position.z = Math.cos(a) * d; C.update(); draw(); }
  function size() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w) return; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); draw(); }
  const ro = new ResizeObserver(size); ro.observe(canvas); C.addEventListener('change', draw); C.addEventListener('start', () => { goal = null; });
  cam.position.set(0, 9.5, 45); C.target.set(0, 8.35, 0); size(); view('full', true); dress(); await Promise.all(jobs);
  const F = { frames: 0, draws: 0 };
  (function loop() { if (dead) return; requestAnimationFrame(loop); if (goal) { const v = cam.position.clone().sub(C.target), l = v.length(), k = .14; C.target.y += (goal.y - C.target.y) * k; v.setLength(l + (goal.d - l) * k); cam.position.copy(C.target).add(v); if (Math.abs(l - goal.d) < .03) goal = null; draw(); } C.update(); rig.rotation.y = Math.atan2(cam.position.x, cam.position.z); F.frames++; if (want) { want = false; R.render(S, cam); F.draws++; } })();
  return { meta, state: st, stats: F, view, turn, render: () => { rig.rotation.y = Math.atan2(cam.position.x, cam.position.z); R.render(S, cam); },
    set(k, v) { st[k] = v; shape(); }, wear(id, on) { st.worn[id] = on; dress(); }, colour(id, c) { st.colour[id] = c; dress(); },
    reset() { Object.assign(st, meta.defaults); shape(); },
    dispose() { dead = true; ro.disconnect(); C.dispose(); for (const k in M) { M[k].g.dispose(); M[k].o.material.map.dispose(); M[k].o.material.dispose(); } soft.forEach(f => f.dispose()); R.dispose(); } };
}
