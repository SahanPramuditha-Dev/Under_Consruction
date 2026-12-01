import { DayNightSystem } from './DayNightSystem.js';
import { CloudSystem } from './CloudSystem.js';
import { RainSystem } from './RainSystem.js';
import { WindSystem } from './WindSystem.js';
import { AtmosphericSystem } from './AtmosphericSystem.js';
import { SiteActivityController } from './SiteActivityController.js';
import {
  DEVELOPMENT_START_SECONDS,
  FOUNDATION_START_SECONDS,
  PLANNING_END_SECONDS,
  SLAB_START_SECONDS,
  getConstructionProgress
} from './ConstructionTimeline.js';

export function initializeScene(THREE, reduceMotion, options = {}) {
const {
  clock,
  envController,
  onTick = () => {},
  onQuality = () => {},
  onConstructionProgress = () => {}
} = options;
let randomSeed = 0x51a7a;
const random = () => {
  randomSeed = (randomSeed * 1664525 + 1013904223) >>> 0;
  return randomSeed / 4294967296;
};
const rnd = (a, b) => a + random() * (b - a);
const sceneActivity = () => {
  if (clock?.isNight) return 'quiet hours';
  if ((clock?.hour ?? 16.5) >= 17.5) return 'winding down for the evening';
  if (weatherLevel > .75) return 'reduced activity · light rain';
  return `${currentWorkerTask} · crane ${currentCraneTask}`;
};

/* ------------------------------------------------------------------ */
/*  Renderer, scene, camera                                            */
/* ------------------------------------------------------------------ */
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'default' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;

const scene = new THREE.Scene();
const HORIZON = new THREE.Color(0xd9967a);
scene.fog = new THREE.Fog(HORIZON, 40, 150);

const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 1200);

/* ------------------------------------------------------------------ */
/*  Golden-hour sky                                                    */
/* ------------------------------------------------------------------ */
const SUN_DIR = new THREE.Vector3(-0.55, 0.22, 0.8).normalize();
const skyUniforms = {
  top: { value: new THREE.Color(0x2c4566) },
  mid: { value: new THREE.Color(0x8c7f95) },
  horizon: { value: HORIZON.clone() },
  ground: { value: new THREE.Color(0x3b2e26) },
  sunDir: { value: SUN_DIR.clone() }
};
const sky = new THREE.Mesh(
  new THREE.SphereGeometry(600, 32, 16),
  new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: skyUniforms,
    vertexShader: `varying vec3 vDir;
      void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 top, mid, horizon, ground, sunDir; varying vec3 vDir;
      void main(){
        float h = vDir.y;
        vec3 c = mix(horizon, mid, smoothstep(0.0, 0.18, h));
        c = mix(c, top, smoothstep(0.15, 0.6, h));
        c = mix(c, ground, 1.0 - smoothstep(-0.08, 0.0, h));
        float s = max(dot(normalize(vDir), sunDir), 0.0);
        c += vec3(1.0, 0.62, 0.35) * pow(s, 6.0) * 0.35;
        c += vec3(1.0, 0.9, 0.7) * pow(s, 600.0) * 3.0;
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
);
scene.add(sky);

/* ------------------------------------------------------------------ */
/*  Lighting                                                           */
/* ------------------------------------------------------------------ */
const hemisphere = new THREE.HemisphereLight(0xb9c9e6, 0x6a5040, 0.85);
scene.add(hemisphere);

const sun = new THREE.DirectionalLight(0xffc08a, 3.0);
sun.position.copy(SUN_DIR).multiplyScalar(40);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.bias = -0.0004;
sun.shadow.normalBias = 0.02;
Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 100 });
scene.add(sun);
const moon = new THREE.Mesh(
  new THREE.SphereGeometry(1.35, 16, 12),
  new THREE.MeshBasicMaterial({ color: 0xc7d7e8, fog: false })
);
moon.visible = false;
scene.add(moon);
const moonlight = new THREE.DirectionalLight(0xa6bbd8, 0);
moonlight.castShadow = false;
scene.add(moonlight);
const starGeometry = new THREE.BufferGeometry();
const starPositions = new Float32Array(360 * 3);
for (let i = 0; i < 360; i++) {
  const y = rnd(-.1, 1), angle = random() * Math.PI * 2;
  const ring = Math.sqrt(1 - y * y) * 420;
  starPositions[i * 3] = Math.cos(angle) * ring;
  starPositions[i * 3 + 1] = Math.max(.02, y) * 420;
  starPositions[i * 3 + 2] = Math.sin(angle) * ring;
}
starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
const starMaterial = new THREE.PointsMaterial({ color: 0xd7e3f2, size: 1.3, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false });
const stars = new THREE.Points(starGeometry, starMaterial);
stars.visible = false;
scene.add(stars);
const clouds = new THREE.Group();
const cloudMaterial = new THREE.MeshBasicMaterial({ color: 0xc3b9b1, transparent: true, opacity: .04, depthWrite: false });
const cloudGeometry = new THREE.SphereGeometry(1, 12, 8);
for (let i = 0; i < 9; i++) {
  const cloud = new THREE.Mesh(cloudGeometry, cloudMaterial);
  cloud.position.set(-42 + i * 10, 25 + (i % 3) * 2.5, (i % 2 ? -1 : 1) * (31 + i % 4 * 3));
  cloud.scale.set(7 + i % 3 * 2, 1.2, 3.5 + i % 2);
  clouds.add(cloud);
}
scene.add(clouds);
const palette = [
  { hour: 0, top: 0x07101f, mid: 0x172b47, horizon: 0x303b50, ground: 0x14191c, sun: 0x9caec9, hemi: 0x253750, intensity: .08, hemiIntensity: .28 },
  { hour: 5, top: 0x111b35, mid: 0x4d536d, horizon: 0x966b69, ground: 0x292322, sun: 0xf0a875, hemi: 0x596176, intensity: .45, hemiIntensity: .48 },
  { hour: 6, top: 0x354866, mid: 0xac8190, horizon: 0xf1a479, ground: 0x453027, sun: 0xffc08a, hemi: 0xb9a4a1, intensity: 1.15, hemiIntensity: .72 },
  { hour: 8, top: 0x4d769d, mid: 0xa8c1d0, horizon: 0xf1c39b, ground: 0x575041, sun: 0xfff0d7, hemi: 0xd4dce0, intensity: 2.3, hemiIntensity: .95 },
  { hour: 16, top: 0x46688b, mid: 0xa6a7b3, horizon: 0xdba184, ground: 0x51453b, sun: 0xffdfb2, hemi: 0xcbd4e3, intensity: 2.15, hemiIntensity: .9 },
  { hour: 18, top: 0x343a5b, mid: 0x8f6c83, horizon: 0xef9a72, ground: 0x392a25, sun: 0xffa766, hemi: 0x9b8391, intensity: 1.0, hemiIntensity: .62 },
  { hour: 19, top: 0x121a35, mid: 0x3d4767, horizon: 0x9d7775, ground: 0x201c1c, sun: 0xa9b8d1, hemi: 0x57627a, intensity: .35, hemiIntensity: .42 },
  { hour: 20, top: 0x07101f, mid: 0x172b47, horizon: 0x303b50, ground: 0x14191c, sun: 0x9caec9, hemi: 0x253750, intensity: .08, hemiIntensity: .28 },
  { hour: 24, top: 0x07101f, mid: 0x172b47, horizon: 0x303b50, ground: 0x14191c, sun: 0x9caec9, hemi: 0x253750, intensity: .08, hemiIntensity: .28 }
].map(key => ({
  ...key,
  topColor: new THREE.Color(key.top),
  midColor: new THREE.Color(key.mid),
  horizonColor: new THREE.Color(key.horizon),
  groundColor: new THREE.Color(key.ground),
  sunColor: new THREE.Color(key.sun),
  hemiColor: new THREE.Color(key.hemi)
}));
const overcastPalette = {
  top: new THREE.Color(0x697782),
  mid: new THREE.Color(0x92979a),
  horizon: new THREE.Color(0xb6a69a),
  ground: new THREE.Color(0x474440)
};

/* ------------------------------------------------------------------ */
/*  Procedural textures                                                */
/* ------------------------------------------------------------------ */
const maxAniso = renderer.capabilities.getMaxAnisotropy();
function makeTex(size, draw, rx = 1, ry = 1, srgb = true) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  draw(g, size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = maxAniso;
  return t;
}
function speckle(g, s, n, colors, min, max, aMin = .05, aMax = .35) {
  for (let i = 0; i < n; i++) {
    g.globalAlpha = rnd(aMin, aMax);
    g.fillStyle = colors[(random() * colors.length) | 0];
    const r = rnd(min, max);
    g.fillRect(random() * s, random() * s, r, r);
  }
  g.globalAlpha = 1;
}

const woodTex = makeTex(256, (g, s) => {
  g.fillStyle = '#c99d67'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 70; i++) {
    g.strokeStyle = `rgba(${110 + rnd(-20, 20) | 0},${74 + rnd(-12, 12) | 0},40,${rnd(.06, .25)})`;
    g.lineWidth = rnd(.5, 2.2);
    const y = random() * s;
    g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= s; x += 12) g.lineTo(x, y + Math.sin(x * .025 + i) * rnd(.5, 2.5));
    g.stroke();
  }
  speckle(g, s, 900, ['#8b6038', '#e6c48f'], 1, 2);
});
const concreteTex = makeTex(512, (g, s) => {
  g.fillStyle = '#8d8a84'; g.fillRect(0, 0, s, s);
  speckle(g, s, 9000, ['#6f6c67', '#a7a39c', '#7d7973'], 1, 3);
  speckle(g, s, 60, ['#5f5c57'], 8, 30, .03, .08);
}, 3, 2);
const dirtTex = makeTex(512, (g, s) => {
  g.fillStyle = '#7a5c45'; g.fillRect(0, 0, s, s);
  speckle(g, s, 14000, ['#5f4533', '#93725a', '#6c5140', '#a88b70'], 1, 4);
  speckle(g, s, 140, ['#4e3a2c', '#9a7b62'], 10, 40, .04, .12);
}, 14, 14);
const grassTex = makeTex(512, (g, s) => {
  g.fillStyle = '#5e6438'; g.fillRect(0, 0, s, s);
  speckle(g, s, 16000, ['#4b5230', '#76794a', '#3f4628', '#8a8455'], 1, 3);
}, 60, 60);
const dirtAlpha = makeTex(512, (g, s) => {
  g.fillStyle = '#000'; g.fillRect(0, 0, s, s);
  const grd = g.createRadialGradient(s / 2, s / 2, s * .30, s / 2, s / 2, s * .5);
  grd.addColorStop(0, '#fff'); grd.addColorStop(1, '#000');
  g.fillStyle = grd; g.fillRect(0, 0, s, s);
  speckle(g, s, 4000, ['#000', '#fff'], 3, 14, .05, .25);
}, 1, 1, false);
const osbTex = makeTex(256, (g, s) => {
  g.fillStyle = '#c7a26b'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 1400; i++) {
    g.save(); g.translate(random() * s, random() * s); g.rotate(random() * Math.PI);
    g.globalAlpha = rnd(.15, .5);
    g.fillStyle = ['#a9844f', '#dcbd86', '#b8945d', '#8f6c3e'][(random() * 4) | 0];
    g.fillRect(-rnd(4, 12), -rnd(1, 3), rnd(8, 24), rnd(2, 6)); g.restore();
  }
  g.globalAlpha = 1;
});
const brickTex = makeTex(256, (g, s) => {
  g.fillStyle = '#b8ab98'; g.fillRect(0, 0, s, s);
  const bh = s / 8, bw = s / 4;
  for (let r = 0; r < 8; r++) for (let c = -1; c < 5; c++) {
    g.fillStyle = `hsl(${rnd(8, 18)},${rnd(45, 60)}%,${rnd(32, 42)}%)`;
    g.fillRect(c * bw + (r % 2) * bw / 2 + 2, r * bh + 2, bw - 4, bh - 4);
  }
  speckle(g, s, 1500, ['#000', '#fff'], 1, 2, .03, .1);
}, 2, 2);
const fenceTex = makeTex(128, (g, s) => {
  g.clearRect(0, 0, s, s);
  g.strokeStyle = 'rgba(200,205,210,1)'; g.lineWidth = 3;
  for (let i = 0; i <= s; i += s / 4) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, s); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(s, i); g.stroke(); }
}, 1, 1);

/* ------------------------------------------------------------------ */
/*  Materials                                                          */
/* ------------------------------------------------------------------ */
const woodMats = [0xffffff, 0xf0e0c8, 0xe2cfb2, 0xfff4e4].map(c =>
  new THREE.MeshStandardMaterial({ map: woodTex, color: c, roughness: .82 }));
const wood = () => woodMats[(random() * woodMats.length) | 0];
const concrete = new THREE.MeshStandardMaterial({ map: concreteTex, roughness: .95 });
const osb = new THREE.MeshStandardMaterial({ map: osbTex, roughness: .9 });
const galv = new THREE.MeshStandardMaterial({ color: 0xa3abb3, metalness: .7, roughness: .4 });
const craneYellow = new THREE.MeshStandardMaterial({ color: 0xf0b000, metalness: .35, roughness: .5 });
const darkSteel = new THREE.MeshStandardMaterial({ color: 0x2a2d31, metalness: .6, roughness: .5 });
const glass = new THREE.MeshStandardMaterial({ color: 0x1c2a36, metalness: .9, roughness: .15 });

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
function box(w, h, d, mat, x, y, z, parent) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}
function between(a, b, w, d, mat, parent) {
  const dir = V().subVectors(b, a), len = dir.length();
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, len, d), mat);
  m.position.addVectors(a, b).multiplyScalar(.5);
  m.quaternion.setFromUnitVectors(V(0, 1, 0), dir.normalize());
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}
function tubes(segments, radius, mat) {
  const im = new THREE.InstancedMesh(new THREE.CylinderGeometry(radius, radius, 1, 6), mat, segments.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p = V(), s = V(), d = V(), Y = V(0, 1, 0);
  segments.forEach(([a, b], i) => {
    d.subVectors(b, a); const len = d.length();
    q.setFromUnitVectors(Y, d.normalize());
    p.addVectors(a, b).multiplyScalar(.5); s.set(1, len, 1);
    im.setMatrixAt(i, m4.compose(p, q, s));
  });
  im.castShadow = im.receiveShadow = true;
  return im;
}

/* build-sequence registry: pieces drop softly into place on load */
const pieces = [];
const easeOut = p => 1 - Math.pow(1 - p, 3);
function reg(m, start, mode = 'drop', offset = DEVELOPMENT_START_SECONDS) {
  m.userData.y0 = m.position.y; m.userData.start = start + offset; m.userData.mode = mode;
  m.userData.growOriginY = 0;
  if (mode === 'grow' && m.isMesh) {
    m.geometry.computeBoundingBox();
    m.userData.growOriginY = m.geometry.boundingBox.min.y;
  }
  m.visible = false; pieces.push(m); return m;
}
function updatePieces(t) {
  for (const m of pieces) {
    const p = Math.min(Math.max((t - m.userData.start) / 1.25, 0), 1);
    m.visible = p > 0;
    if (!m.visible) continue;
    const e = easeOut(p);
    if (m.userData.mode === 'grow') {
      m.scale.y = Math.max(e, .001);
      m.position.y = m.userData.y0 + m.userData.growOriginY * (1 - e);
    }
    else m.position.y = m.userData.y0 + (1 - e) * .7;
  }
}

/* ------------------------------------------------------------------ */
/*  Ground                                                             */
/* ------------------------------------------------------------------ */
const groundMaterial = new THREE.MeshStandardMaterial({ map: grassTex, roughness: 1 });
const grass = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), groundMaterial);
grass.rotation.x = -Math.PI / 2; grass.receiveShadow = true;
scene.add(grass);

const dirt = new THREE.Mesh(new THREE.CircleGeometry(24, 64),
  new THREE.MeshStandardMaterial({ map: dirtTex, alphaMap: dirtAlpha, transparent: true, roughness: 1, depthWrite: false }));
dirt.rotation.x = -Math.PI / 2; dirt.position.y = 0.01; dirt.receiveShadow = true;
scene.add(dirt);
let weatherLevel = 0, weatherTarget = 0, weatherMode = 'clear';
const rainCount = 180;
const rainPositions = new Float32Array(rainCount * 3);
for (let i = 0; i < rainCount; i++) {
  rainPositions[i * 3] = rnd(-18, 18);
  rainPositions[i * 3 + 1] = rnd(1, 18);
  rainPositions[i * 3 + 2] = rnd(-14, 14);
}
const rainGeometry = new THREE.BufferGeometry();
rainGeometry.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
const rain = new THREE.Points(rainGeometry, new THREE.PointsMaterial({
  color: 0xb9c7d8, size: .035, transparent: true, opacity: .48, depthWrite: false
}));
rain.visible = false;
scene.add(rain);

/* distant tree line */
const treeGeo = new THREE.ConeGeometry(1, 1, 7), trunkGeo = new THREE.CylinderGeometry(.12, .16, 1, 5);
const treeMat = new THREE.MeshStandardMaterial({ color: 0x34452c, roughness: 1, flatShading: true });
const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3828, roughness: 1 });
const trees = new THREE.InstancedMesh(treeGeo, treeMat, 140), trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, 140);
{
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
  for (let i = 0; i < 140; i++) {
    const a = random() * Math.PI * 2, r = rnd(42, 95);
    const x = Math.cos(a) * r, z = Math.sin(a) * r, h = rnd(5, 11), w = h * rnd(.28, .4);
    trees.setMatrixAt(i, m4.compose(V(x, h / 2 + 1.2, z), q, V(w, h, w)));
    trunks.setMatrixAt(i, m4.compose(V(x, .6, z), q, V(1, 1.4, 1)));
  }
}
scene.add(trees, trunks);

/* ------------------------------------------------------------------ */
/*  The house: concrete slab + timber frame                            */
/* ------------------------------------------------------------------ */
const house = new THREE.Group();
scene.add(house);

const planningLayout = new THREE.Group();
const surveyCorners = [
  [-5.7, -4.1], [5.7, -4.1], [5.7, 4.1], [-5.7, 4.1]
];
const surveyLine = new THREE.MeshStandardMaterial({ color: 0xe0bb70, roughness: 1 });
surveyCorners.forEach(([x, z]) => box(.07, .65, .07, woodMats[2], x, .325, z, planningLayout));
surveyCorners.forEach(([x, z], i) => {
  const [nextX, nextZ] = surveyCorners[(i + 1) % surveyCorners.length];
  between(V(x, .48, z), V(nextX, .48, nextZ), .025, .025, surveyLine, planningLayout);
});
scene.add(planningLayout);

const foundationPrep = new THREE.Group();
const formwork = new THREE.MeshStandardMaterial({ color: 0x805a3b, roughness: .95 });
box(10.6, .3, .1, formwork, 0, .15, -3.8, foundationPrep);
box(10.6, .3, .1, formwork, 0, .15, 3.8, foundationPrep);
box(.1, .3, 7.6, formwork, -5.3, .15, 0, foundationPrep);
box(.1, .3, 7.6, formwork, 5.3, .15, 0, foundationPrep);
for (let z = -3.2; z <= 3.21; z += .8) {
  between(V(-5.1, .2, z), V(5.1, .2, z), .025, .025, galv, foundationPrep);
}
for (let x = -4.8; x <= 4.81; x += .8) {
  between(V(x, .2, -3.6), V(x, .2, 3.6), .025, .025, galv, foundationPrep);
}
foundationPrep.visible = false;
scene.add(foundationPrep);

const SLAB_H = .35;
const slab = box(10.6, SLAB_H, 7.6, concrete, 0, SLAB_H / 2, 0, house);
reg(slab, SLAB_START_SECONDS, 'grow', 0);

const T = .045, DEP = .09;           // stud thickness / depth (≈ 2x4)

function wall(x1, z1, x2, z2, base, height, openings, t0, dur) {
  const g = new THREE.Group();
  g.position.set(x1, base, z1);
  g.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
  house.add(g);
  const L = Math.hypot(x2 - x1, z2 - z1);
  const add = (w, h, x, y, start) => reg(box(w, h, DEP, wood(), x, y, 0, g), start);
  const at = x => t0 + (x / L) * dur;

  // bottom plate (split at doors)
  let s0 = 0;
  [...openings.filter(o => o.bottom === 0), { a: L, b: L }].forEach(o => {
    if (o.a - s0 > .05) add(o.a - s0, T, (s0 + o.a) / 2, T / 2, t0);
    s0 = o.b;
  });
  // double top plate
  add(L, T, L / 2, height - T / 2, t0 + dur + .1);
  add(L, T, L / 2, height - 1.5 * T, t0 + dur);

  const sh = height - 3 * T, sy = T + sh / 2;
  const studs = [];
  for (let s = T / 2; s < L - T; s += .6) studs.push(s);
  studs.push(L - T / 2);
  studs.forEach(s => {
    const o = openings.find(o => s > o.a - .06 && s < o.b + .06);
    if (!o) return add(T, sh, s, sy, at(s));
    if (s <= o.a || s >= o.b) return;
    if (o.bottom > .1) add(T, o.bottom - 2 * T, s, T + (o.bottom - 2 * T) / 2, at(s));     // cripple below sill
    const top = o.top + .2, ch = height - 2 * T - top;
    if (ch > .05) add(T, ch, s, top + ch / 2, at(s));                                         // cripple above header
  });
  openings.forEach(o => {
    const w = o.b - o.a, c = (o.a + o.b) / 2;
    add(T, sh, o.a - T / 2, sy, at(o.a)); add(T, sh, o.b + T / 2, sy, at(o.b));               // king studs
    add(T, o.top - T, o.a + T / 2, T + (o.top - T) / 2, at(o.a));                              // jack studs
    add(T, o.top - T, o.b - T / 2, T + (o.top - T) / 2, at(o.b));
    reg(box(w, .2, DEP, wood(), c, o.top + .1, 0, g), at(c) + .1);                            // header
    if (o.bottom > .1) add(w - 2 * T, T, c, o.bottom - T / 2, at(c));                          // sill
  });
  return g;
}
function sheathe(g, a, b, y0, y1, start) {
  const m = box(b - a - .006, y1 - y0, .012, osb, (a + b) / 2, (y0 + y1) / 2, DEP / 2 + .008, g);
  reg(m, start);
}

// Ground floor (wall top = 3.05)
const F1 = SLAB_H, H1 = 2.7;
const win = (a, b) => ({ a, b, bottom: .9, top: 2.1 });
const front1 = wall(-5, 3.5, 5, 3.5, F1, H1, [win(1, 2.5), { a: 4.45, b: 5.45, bottom: 0, top: 2.1 }, win(7, 9)], .8, 1.4);
const right1 = wall(5, 3.5, 5, -3.5, F1, H1, [win(2.5, 4)], 1.3, 1.0);
wall(5, -3.5, -5, -3.5, F1, H1, [win(2, 3.5), win(6, 8)], 1.0, 1.2);
wall(-5, -3.5, -5, 3.5, F1, H1, [win(2.5, 4.5)], 1.1, 1.0);

// Floor joists + rim
const JY = F1 + H1;   // 3.05
let k = 0;
for (let x = -4.85; x <= 4.86; x += .4, k++) reg(box(.05, .24, 7, wood(), x, JY + .12, 0, house), 2.9 + k * .035);
reg(box(10, .24, .05, wood(), 0, JY + .12, 3.5, house), 2.85);
reg(box(10, .24, .05, wood(), 0, JY + .12, -3.5, house), 2.85);

// Subfloor sheets (partially laid)
const DECK = JY + .24;
[-4.39, -3.17, -1.95, -.73, .49].forEach((x, i) => [-2.33, 0, 2.33].forEach((z, j) => {
  if (i === 4 && j === 0) return;
  reg(box(1.21, .018, 2.32, osb, x, DECK + .009, z, house), 3.9 + i * .12 + j * .05);
}));

// Compact interior stair run links the slab to the partly decked upper floor.
const stairX = 2.45, stairStartZ = 1.85, stairRise = (DECK - F1) / 10;
for (let i = 0; i < 10; i++) {
  const y = F1 + stairRise * (i + 1);
  const z = stairStartZ - i * .25;
  reg(box(.95, .07, .28, wood(), stairX, y, z, house), 4.15 + i * .06);
}
between(V(stairX - .48, F1, stairStartZ + .12), V(stairX - .48, DECK, stairStartZ - 2.38), .07, .08, wood(), house);
between(V(stairX + .48, F1, stairStartZ + .12), V(stairX + .48, DECK, stairStartZ - 2.38), .07, .08, wood(), house);

// Second floor (partial framing)
const F2 = DECK + .018, H2 = 2.5;
const win2 = (a, b) => ({ a, b, bottom: .9, top: 2.0 });
wall(-5, -3.5, -5, 3.5, F2, H2, [win2(2.5, 4.5)], 4.6, .9);
wall(1, -3.5, -5, -3.5, F2, H2, [win2(2, 3.5)], 5.0, .8);
wall(-5, 3.5, 1, 3.5, F2, H2, [win2(.8, 2.3), win2(3.5, 5)], 5.3, .9);

// Roof rafters over the finished end
const PLATE = F2 + H2, RISE = 2.0, OH = .45;
let r = 0;
for (let x = -4.95; x <= -1.3; x += .6, r++) {
  const yE = PLATE - OH * RISE / 3.5 + .1;
  [1, -1].forEach(side => reg(
    between(V(x, yE, side * (3.5 + OH)), V(x, PLATE + RISE + .02, 0), .045, .19, wood(), house), 6.3 + r * .1));
}
reg(box(4.2, .24, .045, wood(), -3.15, PLATE + RISE + .02, 0, house), 6.2);

// OSB sheathing on visible faces
sheathe(front1, 0, .95, 0, H1, 7.2); sheathe(front1, 2.55, 4.4, 0, H1, 7.35);
sheathe(right1, 0, 2.45, 0, H1, 7.5); sheathe(right1, 4.05, 6.5, 0, H1, 7.65);
sheathe(right1, 2.45, 4.05, 0, .85, 7.8);

// Ladder leaning on the front
const ladder = new THREE.Group(); house.add(ladder);
const lb = V(3.2, F1, 4.5), lt = V(3.2, DECK + .9, 3.62);
[-.22, .22].forEach(o => between(V(lb.x + o, lb.y, lb.z), V(lt.x + o, lt.y, lt.z), .05, .07, galv, ladder));
for (let i = 1; i < 12; i++) {
  const p = V().lerpVectors(lb, lt, i / 12);
  between(V(p.x - .22, p.y, p.z), V(p.x + .22, p.y, p.z), .03, .03, galv, ladder);
}
reg(ladder, 7.0);

/* ------------------------------------------------------------------ */
/*  Scaffolding on the right side                                      */
/* ------------------------------------------------------------------ */
const scaff = new THREE.Group(); scene.add(scaff);
{
  const seg = [], X = [5.5, 6.5], Z = [-3.6, -1.8, 0, 1.8, 3.6], TOP = 6.4, LIFTS = [.25, 2.1, 4.1, 6.1];
  X.forEach(x => Z.forEach(z => seg.push([V(x, 0, z), V(x, TOP, z)])));
  LIFTS.forEach(y => {
    X.forEach(x => seg.push([V(x, y, -3.6), V(x, y, 3.6)]));
    Z.forEach(z => seg.push([V(5.4, y, z), V(6.6, y, z)]));
  });
  [3.1, 5.1].forEach(y => seg.push([V(6.5, y, -3.6), V(6.5, y, 3.6)]));      // guardrails
  for (let i = 0; i < 4; i++) seg.push([V(6.5, .25, Z[i]), V(6.5, 2.1, Z[i + 1])], [V(6.5, 2.1, Z[i + 1]), V(6.5, 4.1, Z[i])]);
  scaff.add(tubes(seg, .024, galv));
  [2.1, 4.1].forEach(y => { for (let i = 0; i < 4; i++) box(.22, .04, 7.6, wood(), 5.62 + i * .25, y + .05, 0, scaff); });
  X.forEach(x => Z.forEach(z => box(.16, .02, .16, darkSteel, x, .01, z, scaff)));
}
reg(scaff, 2.0, 'grow');

/* ------------------------------------------------------------------ */
/*  Tower crane                                                        */
/* ------------------------------------------------------------------ */
function lattice(w, h, step) {
  const c = [[-w / 2, -w / 2], [w / 2, -w / 2], [w / 2, w / 2], [-w / 2, w / 2]];
  const chords = c.map(([x, z]) => [V(x, 0, z), V(x, h, z)]), braces = [];
  const n = Math.round(h / step);
  for (let i = 0; i <= n; i++) for (let k = 0; k < 4; k++) {
    const a = c[k], b = c[(k + 1) % 4], y = i * step;
    braces.push([V(a[0], y, a[1]), V(b[0], y, b[1])]);
    if (i < n) braces.push([V(a[0], y, a[1]), V(b[0], y + step, b[1])]);
  }
  return { chords, braces };
}
const swap = (segs, sign) => segs.map(s => s.map(p => V(sign * p.y, p.x, p.z)));

const MAST = 19;
const crane = new THREE.Group(); crane.position.set(11, 0, -8); scene.add(crane);
box(3, .5, 3, concrete, 0, .25, 0, crane);
[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, z]) => box(.9, .6, .9, concrete, x * 1.05, .8, z * 1.05, crane));
const mast = lattice(1.3, MAST, 1.3);
crane.add(tubes(mast.chords, .07, craneYellow), tubes(mast.braces, .035, craneYellow));

const slew = new THREE.Group(); slew.position.y = MAST; crane.add(slew);
const turntable = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, .4, 24), darkSteel);
turntable.position.y = .2; turntable.castShadow = true; slew.add(turntable);

const jibL = lattice(1.0, 17, 1.4), cJib = lattice(1.0, 5.5, 1.4);
const jibGroup = new THREE.Group(); jibGroup.position.y = .9; slew.add(jibGroup);
jibGroup.add(
  tubes(swap(jibL.chords, 1), .055, craneYellow), tubes(swap(jibL.braces, 1), .03, craneYellow),
  tubes(swap(cJib.chords, -1), .055, craneYellow), tubes(swap(cJib.braces, -1), .03, craneYellow)
);
const apexL = lattice(.9, 4, 1.0);
const apex = new THREE.Group(); apex.position.y = .5; jibGroup.add(apex);
apex.add(tubes(apexL.chords, .05, craneYellow), tubes(apexL.braces, .025, craneYellow));
jibGroup.add(tubes([[V(0, 4.5, 0), V(12, .5, 0)], [V(0, 4.5, 0), V(-5, .5, 0)]], .022, darkSteel));
for (let i = 0; i < 3; i++) box(.8, 1.6, 1.3, concrete, -3.4 - i * .85, -.2, 0, jibGroup);
const cab = box(1.5, 1.5, 1.5, craneYellow, 1.2, -.9, 1.2, jibGroup);
box(.04, .9, 1.2, glass, .76, .15, 0, cab);
box(1.2, .9, .04, glass, 0, .15, .76, cab);

const trolley = box(.9, .35, 1.1, darkSteel, 8, -.7, 0, jibGroup);
trolley.castShadow = true;
const cableGeo = new THREE.CylinderGeometry(.018, .018, 1, 5); cableGeo.translate(0, -.5, 0);
const cable = new THREE.Mesh(cableGeo, darkSteel); jibGroup.add(cable);

const hook = new THREE.Group(); jibGroup.add(hook);
box(.45, .55, .3, craneYellow, 0, 0, 0, hook);
const bundle = new THREE.Group(); bundle.position.y = -1.6; hook.add(bundle);
for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) box(4.8, .09, .14, wood(), 0, j * .095, i * .145 - .22, bundle);
[-1.6, 1.6].forEach(x => {
  box(.06, .32, .62, darkSteel, x, .1, 0, bundle);
  between(V(0, -.25, 0), V(x, -1.3, 0), .025, .025, darkSteel, hook);
});

const beacon = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), new THREE.MeshBasicMaterial({ color: 0xff3b2f }));
beacon.position.set(0, 4.6, 0); apex.add(beacon);

/* ------------------------------------------------------------------ */
/*  Site props                                                         */
/* ------------------------------------------------------------------ */
const props = new THREE.Group(); scene.add(props);

// The worker uses the ground-floor framing as the reference for a short task cycle.
const worker = new THREE.Group();
const workerHome = V(.17, 0, 2.55);
const workerWork = V(.17, 0, 3.68);
worker.position.copy(workerHome);
worker.scale.setScalar(1.1);
scene.add(worker);
const workwear = new THREE.MeshStandardMaterial({ color: 0xe7a91b, roughness: .8 });
const workwearTrim = new THREE.MeshStandardMaterial({ color: 0xf3e5b3, roughness: .7 });
const workPants = new THREE.MeshStandardMaterial({ color: 0x343b43, roughness: .9 });
const skin = new THREE.MeshStandardMaterial({ color: 0xb87951, roughness: .8 });
const hardhat = new THREE.MeshStandardMaterial({ color: 0xf0b51b, roughness: .55 });
const bootMat = new THREE.MeshStandardMaterial({ color: 0x292522, roughness: .9 });
const workerBody = new THREE.Group(); worker.add(workerBody);
box(.42, .55, .25, workwear, 0, 1.12, 0, workerBody);
box(.34, .045, .27, workwearTrim, 0, 1.17, .135, workerBody);
box(.34, .045, .27, workwearTrim, 0, 1.02, .135, workerBody);
const legPivots = [];
[-1, 1].forEach(side => {
  const leg = new THREE.Group();
  leg.position.set(side * .12, .84, 0); workerBody.add(leg); legPivots.push(leg);
  const trousers = new THREE.Mesh(new THREE.BoxGeometry(.12, .58, .2), workPants);
  trousers.position.y = -.29; trousers.castShadow = true; leg.add(trousers);
  const boot = new THREE.Mesh(new THREE.BoxGeometry(.16, .12, .28), bootMat);
  boot.position.set(0, -.7, .045); boot.castShadow = true; leg.add(boot);
});
const headPivot = new THREE.Group();
headPivot.position.set(0, 1.55, 0); workerBody.add(headPivot);
const workerHead = new THREE.Mesh(new THREE.SphereGeometry(.14, 16, 12), skin);
workerHead.castShadow = true; headPivot.add(workerHead);
const helmetDome = new THREE.Mesh(new THREE.SphereGeometry(.18, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), hardhat);
helmetDome.position.y = .08; helmetDome.castShadow = true; headPivot.add(helmetDome);
box(.38, .035, .25, hardhat, 0, .06, .015, headPivot);
const armPivots = [], elbowPivots = [];
[-1, 1].forEach(side => {
  const arm = new THREE.Group();
  arm.position.set(side * .25, 1.34, 0); workerBody.add(arm); armPivots.push(arm);
  const upper = new THREE.Mesh(new THREE.CylinderGeometry(.065, .075, .32, 8), workwear);
  upper.position.y = -.17; upper.castShadow = true; arm.add(upper);
  const elbow = new THREE.Group();
  elbow.position.y = -.32; arm.add(elbow); elbowPivots.push(elbow);
  const forearm = new THREE.Mesh(new THREE.CylinderGeometry(.05, .06, .3, 8), workwear);
  forearm.position.y = -.15; forearm.castShadow = true; elbow.add(forearm);
  const hand = new THREE.Mesh(new THREE.SphereGeometry(.055, 8, 6), skin);
  hand.position.set(0, -.31, .02); hand.castShadow = true; elbow.add(hand);
});
const clipboard = new THREE.Group(); worker.add(clipboard);
clipboard.position.set(-.2, 1.04, .27);
const board = new THREE.Mesh(new THREE.BoxGeometry(.3, .38, .035), woodMats[1]);
board.castShadow = true; clipboard.add(board);
const planSheet = new THREE.Mesh(new THREE.PlaneGeometry(.24, .3), new THREE.MeshStandardMaterial({ color: 0xe9e1d1, roughness: 1 }));
planSheet.position.set(0, 0, .019); clipboard.add(planSheet);
const planLines = new THREE.Mesh(new THREE.BoxGeometry(.15, .012, .004), darkSteel);
planLines.position.set(0, .045, .023); clipboard.add(planLines);
const workerTool = new THREE.Group(); worker.add(workerTool);
const tape = new THREE.Mesh(new THREE.BoxGeometry(.12, .1, .06), craneYellow);
tape.position.set(.28, 1.08, .02); tape.castShadow = true; workerTool.add(tape);
const tapeBlade = new THREE.Mesh(new THREE.BoxGeometry(.015, .018, .18), workwearTrim);
tapeBlade.position.set(.28, 1.09, .11); workerTool.add(tapeBlade);
const pencil = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .18, 6), darkSteel);
pencil.position.set(.28, 1.13, .12); pencil.rotation.x = Math.PI / 2; workerTool.add(pencil);
const chalkMark = new THREE.Mesh(new THREE.BoxGeometry(.035, .09, .012), workwearTrim);
chalkMark.position.set(.47, 1.55, 3.552); chalkMark.visible = false; scene.add(chalkMark);

// lumber stack
for (let l = 0; l < 5; l++) {
  [-1.8, 0, 1.8].forEach(x => box(.06, .045, 1.35, wood(), -9 + x, .045 + l * .14, 3.5, props));
  for (let i = 0; i < 7; i++) box(4.8, .09, .14, wood(), -9, .12 + l * .14, 3 + i * .165, props);
}
// OSB pile + brick pallets
box(2.5, .12, 1.3, wood(), -8.8, .06, -.8, props);
box(2.44, .45, 1.22, osb, -8.8, .35, -.8, props);
[[-8.3, -3.4], [-6.9, -3.6]].forEach(([x, z]) => {
  box(1.1, .12, 1.1, wood(), x, .06, z, props);
  const b = box(1, .8, 1, new THREE.MeshStandardMaterial({ map: brickTex, roughness: .9 }), x, .52, z, props);
  b.rotation.y = rnd(-.1, .1);
});
// sand pile
const sand = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2),
  new THREE.MeshStandardMaterial({ color: 0xc8a676, roughness: 1 }));
sand.scale.set(1.7, .75, 1.4); sand.position.set(9.3, 0, 4.4); sand.receiveShadow = sand.castShadow = true;
props.add(sand);

// cement mixer
{
  const mx = new THREE.Group(); mx.position.set(8.6, 0, 1.4); mx.rotation.y = -.6; props.add(mx);
  const prof = [V(0, 0, 0), V(.32, .02, 0), V(.42, .3, 0), V(.4, .55, 0), V(.22, .82, 0), V(.2, .86, 0)].map(v => new THREE.Vector2(v.x, v.y));
  const drum = new THREE.Mesh(new THREE.LatheGeometry(prof, 24), new THREE.MeshStandardMaterial({ color: 0xd2471d, roughness: .55, metalness: .2, side: THREE.DoubleSide }));
  drum.position.set(0, .75, 0); drum.rotation.z = -.55; drum.castShadow = true; mx.add(drum);
  box(.1, .7, .1, darkSteel, -.15, .4, 0, mx); box(1.1, .08, .1, darkSteel, .2, .3, 0, mx);
  [-1, 1].forEach(s => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .1, 16), darkSteel);
    w.rotation.x = Math.PI / 2; w.position.set(.55, .22, s * .3); w.castShadow = true; mx.add(w);
  });
}
// traffic cones
const coneMat = new THREE.MeshStandardMaterial({ color: 0xff5a1a, roughness: .6 });
const bandMat = new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: .4 });
[[1.6, 6.6], [3.4, 6.9], [5.2, 6.7], [-1, 6.8]].forEach(([x, z]) => {
  const c = new THREE.Group(); c.position.set(x, 0, z); props.add(c);
  box(.36, .03, .36, darkSteel, 0, .015, 0, c);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(.14, .6, 16), coneMat); cone.position.y = .33; cone.castShadow = true; c.add(cone);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(.075, .095, .1, 16), bandMat); band.position.y = .38; c.add(band);
});
// portable toilet + site office
const loo = box(1.15, 2.3, 1.15, new THREE.MeshStandardMaterial({ color: 0x2f6fb0, roughness: .6 }), -12.5, 1.15, -6.5, props);
box(1.25, .12, 1.25, bandMat, 0, 1.2, 0, loo);
const office = box(6, 2.6, 2.4, new THREE.MeshStandardMaterial({ color: 0x2f4a3a, roughness: .7 }), -14, 1.3, -1, props);
office.rotation.y = Math.PI / 2;
box(1.4, 1, .04, glass, 1.2, .3, 1.22, office);
box(.9, 2, .04, darkSteel, -1.6, -.3, 1.22, office);
const siteSpots = [];
const officeLight = new THREE.PointLight(0xffc98d, 0, 14, 2);
officeLight.position.set(-14, 2.1, .2);
siteSpots.push({ light: officeLight, intensity: 5 });
scene.add(officeLight);

// temporary fencing
function fence(x1, z1, x2, z2) {
  const L = Math.hypot(x2 - x1, z2 - z1), n = Math.round(L / 3.5);
  const ang = -Math.atan2(z2 - z1, x2 - x1);
  const t = fenceTex.clone(); t.needsUpdate = true; t.repeat.set(n * 3, 2);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(L, 2),
    new THREE.MeshStandardMaterial({ map: t, alphaTest: .5, transparent: true, side: THREE.DoubleSide, metalness: .5, roughness: .5 }));
  mesh.position.set((x1 + x2) / 2, 1.1, (z1 + z2) / 2); mesh.rotation.y = ang; mesh.castShadow = true;
  props.add(mesh);
  for (let i = 0; i <= n; i++) {
    const x = x1 + (x2 - x1) * i / n, z = z1 + (z2 - z1) * i / n;
    box(.05, 2.1, .05, galv, x, 1.1, z, props);
    box(.6, .15, .22, new THREE.MeshStandardMaterial({ color: 0x6b6b6b, roughness: .9 }), x, .075, z, props).rotation.y = ang;
  }
}
fence(-17, -12, 17, -12); fence(-17, -12, -17, 9);

// work light tower
{
  const wl = new THREE.Group(); wl.position.set(-4.5, 0, 8.5); props.add(wl);
  box(1.2, .5, .8, new THREE.MeshStandardMaterial({ color: 0xe8c22a, roughness: .6 }), 0, .45, 0, wl);
  box(.08, 4, .08, darkSteel, 0, 2.6, 0, wl);
  const head = box(1, .35, .15, darkSteel, 0, 4.6, 0, wl);
  head.rotation.x = -.5; head.rotation.y = .5;
  box(.9, .27, .02, new THREE.MeshStandardMaterial({ color: 0xfff3d6, emissive: 0xfff0cc, emissiveIntensity: 2 }), 0, 0, -.08, head);
  const spot = new THREE.SpotLight(0xffeccc, 0, 30, .65, .7, 1.6);
  spot.position.set(-4.5, 4.6, 8.5); spot.target.position.set(0, 1.5, 0);
  siteSpots.push({ light: spot, intensity: 12 });
  scene.add(spot, spot.target);
}

/* ------------------------------------------------------------------ */
/*  Camera framing, interaction, resize                                */
/* ------------------------------------------------------------------ */
const mouse = { x: 0, y: 0, tx: 0, ty: 0, dragging: false };
let cameraMode = 'overview', viewMode = 'construction';
addEventListener('pointermove', e => {
  if (cameraMode === 'free') {
    if (mouse.dragging) {
      mouse.tx = Math.max(-1, Math.min(1, mouse.tx + e.movementX / innerWidth));
      mouse.ty = Math.max(-1, Math.min(1, mouse.ty + e.movementY / innerHeight));
      if (reduceMotion) {
        mouse.x = mouse.tx;
        mouse.y = mouse.ty;
        renderNow();
      }
    }
    return;
  }
  if (reduceMotion) return;
  mouse.tx = e.clientX / innerWidth * 2 - 1;
  mouse.ty = e.clientY / innerHeight * 2 - 1;
});
canvas.addEventListener('pointerdown', event => {
  if (cameraMode !== 'free') return;
  mouse.dragging = true;
  canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener('pointerup', () => { mouse.dragging = false; });

let portrait = false, radius = 30;
function resize() {
  const w = innerWidth, h = innerHeight, aspect = w / h;
  portrait = aspect < 1.2;
  renderer.setSize(w, h);
  camera.aspect = aspect;
  if (portrait) {
    camera.setViewOffset(w, h, 0, h * .2, w, h);       // house in the upper half
    radius = 30 * Math.min(Math.max(1.25 / aspect, 1), 1.9);
  } else {
    camera.setViewOffset(w, h, -w * .19, 0, w, h);     // house to the right of the text
    radius = 30;
  }
  camera.updateProjectionMatrix();
  if (reduceMotion && !document.hidden) renderer.render(scene, camera);
}
addEventListener('resize', resize);
resize();

/* ------------------------------------------------------------------ */
/*  Loop                                                               */
/* ------------------------------------------------------------------ */
const target = V(.5, 3.6, 0);
const smoothBetween = (a, b, value) => {
  const p = Math.min(Math.max((value - a) / (b - a), 0), 1);
  return p * p * (3 - 2 * p);
};
const blend = (a, b, amount) => a + (b - a) * amount;
const moonDirection = V();
const interpolateEnvironment = (hour, delta) => {
  let left = palette[0], right = palette[1];
  for (let i = 0; i < palette.length - 1; i++) {
    if (hour >= palette[i].hour && hour <= palette[i + 1].hour) {
      left = palette[i];
      right = palette[i + 1];
      break;
    }
  }
  const amount = smoothBetween(left.hour, right.hour, hour);
  skyUniforms.top.value.lerpColors(left.topColor, right.topColor, amount);
  skyUniforms.mid.value.lerpColors(left.midColor, right.midColor, amount);
  skyUniforms.horizon.value.lerpColors(left.horizonColor, right.horizonColor, amount);
  skyUniforms.ground.value.lerpColors(left.groundColor, right.groundColor, amount);
  skyUniforms.top.value.lerp(overcastPalette.top, weatherLevel * .58);
  skyUniforms.mid.value.lerp(overcastPalette.mid, weatherLevel * .52);
  skyUniforms.horizon.value.lerp(overcastPalette.horizon, weatherLevel * .42);
  skyUniforms.ground.value.lerp(overcastPalette.ground, weatherLevel * .3);
  sun.color.lerpColors(left.sunColor, right.sunColor, amount);
  hemisphere.color.lerpColors(left.hemiColor, right.hemiColor, amount);
  sun.intensity = blend(left.intensity, right.intensity, amount) * (1 - weatherLevel * .48);
  hemisphere.intensity = blend(left.hemiIntensity, right.hemiIntensity, amount) * (1 - weatherLevel * .25);
  scene.fog.color.copy(skyUniforms.horizon.value);
  scene.fog.near = blend(40, 24, weatherLevel);
  scene.fog.far = blend(150, 100, weatherLevel);
  groundMaterial.roughness = blend(1, .72, weatherMode === 'light-rain' ? weatherLevel : 0);

  const solarAngle = (hour - 6) / 12 * Math.PI;
  const elevation = Math.sin(solarAngle);
  const azimuth = (hour / 24) * Math.PI * 2;
  const nightAmount = Math.max(smoothBetween(18, 20, hour), 1 - smoothBetween(4, 6, hour));
  SUN_DIR.set(Math.cos(azimuth) * Math.cos(solarAngle), elevation, Math.sin(azimuth) * Math.cos(solarAngle)).normalize();
  skyUniforms.sunDir.value.copy(SUN_DIR);
  sun.position.copy(SUN_DIR).multiplyScalar(40);
  moonDirection.copy(SUN_DIR).negate();
  moon.position.copy(moonDirection).multiplyScalar(260);
  moon.visible = elevation < -.08 && viewMode === 'construction';
  moonlight.position.copy(moonDirection).multiplyScalar(35);
  moonlight.intensity = nightAmount * .32;
  const nightFade = Math.max(1 - smoothBetween(4.5, 7.5, hour), smoothBetween(18.5, 20.5, hour));
  starMaterial.opacity = nightFade * .68;
  stars.visible = nightFade > .02 && viewMode === 'construction';
  siteSpots.forEach(({ light, intensity }) => {
    light.intensity = nightAmount * intensity * (1 - weatherLevel * .25);
  });
  cloudMaterial.opacity = .025 + weatherLevel * .22;
  weatherLevel += (weatherTarget - weatherLevel) * Math.min(delta * .3, 1);
};

const cameraModes = {
  ground: { position: V(18, 5.2, 20), target: V(0, 2.2, 0) },
  aerial: { position: V(8, 24, 32), target: V(0, 2.8, 0) },
  detail: { position: V(19, 7, 12), target: V(2, 3.6, 0) }
};
const overviewTarget = V(.5, 3.6, 0);
const blueprintMaterials = [];
let currentWorkerTask = 'reviewing the plans';
let currentCraneTask = 'waiting';
const grid = new THREE.GridHelper(16, 16, 0x4c9bd4, 0x285276);
grid.position.y = .025;
grid.visible = false;
scene.add(grid);
const sceneRoots = [sky, moon, grass, dirt, trees, trunks, house, scaff, crane, props, worker, rain, clouds, moonlight, stars, planningLayout, foundationPrep];
function setSceneView(mode) {
  if (!['construction', 'blueprint', 'structure'].includes(mode)) return;
  if (viewMode === 'blueprint') {
    blueprintMaterials.forEach(([mesh, original, clones]) => {
      mesh.material = original;
      clones.forEach(material => material.dispose());
    });
    blueprintMaterials.length = 0;
  }
  viewMode = mode;
  grid.visible = mode === 'blueprint';
  sceneRoots.forEach(root => { root.visible = true; });
  sky.visible = mode !== 'blueprint' && mode !== 'structure';
  grid.visible = mode === 'blueprint';
  if (mode === 'blueprint') {
    sceneRoots.forEach(root => {
      if (![house, scaff].includes(root)) root.visible = false;
    });
    scene.traverse(object => {
      if (!object.isMesh || object === sky || object === moon) return;
      const original = object.material;
      const sourceMaterials = Array.isArray(original) ? original : [original];
      const wireMaterials = sourceMaterials.map(material => {
        const wire = material.clone();
        wire.wireframe = true;
        wire.color?.set(0x9dd8ff);
        wire.emissive?.set(0x12304a);
        return wire;
      });
      blueprintMaterials.push([object, original, wireMaterials]);
      object.material = Array.isArray(original) ? wireMaterials : wireMaterials[0];
    });
  } else if (mode === 'structure') {
    [grass, dirt, trees, trunks, crane, props, worker, rain, clouds, moon, moonlight, stars, planningLayout, foundationPrep].forEach(root => { root.visible = false; });
  }
}
const qualitySettings = {
  low: { pixelRatio: 1, shadows: false, size: 512 },
  medium: { pixelRatio: 1.5, shadows: true, size: 1024 },
  high: { pixelRatio: 2, shadows: true, size: 2048 }
};
let qualityName = 'medium', automaticQuality = true, slowFrameWindows = 0, fastFrameWindows = 0;
let qualityFrameCount = 0, qualitySampleAt = performance.now();
function applyQuality(name) {
  const selected = qualitySettings[name];
  if (!selected) return;
  qualityName = name;
  const mobileCap = innerWidth < 600 ? 1.25 : selected.pixelRatio;
  renderer.setPixelRatio(Math.min(devicePixelRatio, selected.pixelRatio, mobileCap));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = selected.shadows;
  sun.shadow.mapSize.set(selected.size, selected.size);
  sun.shadow.map?.dispose();
  sun.shadow.map = null;
  onQuality(qualityName, automaticQuality);
}
onQuality(qualityName, automaticQuality);
let elapsed = 0, lastFrameAt = performance.now(), frameRequest = 0, uiUpdateAt = 0;
function frame(now = performance.now()) {
  const delta = Math.min(Math.max((now - lastFrameAt) / 1000, 0), .05);
  lastFrameAt = now;
  const simulationRunning = !reduceMotion && !clock?.paused;
  if (simulationRunning) elapsed += delta;
  clock?.update(delta, new Date());
  interpolateEnvironment(clock?.hour ?? 16.5, delta);
  const t = elapsed;
  const sp = simulationRunning ? 1 : 0;
  const constructionTime = reduceMotion ? DEVELOPMENT_START_SECONDS : t;
  const constructionProgress = reduceMotion
    ? { phase: 'development', progress: 1 }
    : getConstructionProgress(t);
  const constructionStage = constructionProgress.phase;
  planningLayout.visible = constructionStage === 'planning';
  foundationPrep.visible = constructionStage === 'foundation' && constructionTime < SLAB_START_SECONDS;
  clouds.position.x = Math.sin(t * .008) * .8;
  const isNight = clock?.isNight ?? false;
  const hour = clock?.hour ?? 16.5;
  const daylightActivity = smoothBetween(5.5, 7, hour) * (1 - smoothBetween(17.5, 19, hour));
  const activityFactor = daylightActivity * (weatherMode === 'light-rain' ? .4 : 1);

  updatePieces(reduceMotion ? DEVELOPMENT_START_SECONDS + 30 : t);

  // gentle camera: slow intro push-in, then a subtle drift
  mouse.x += (mouse.tx - mouse.x) * .03;
  mouse.y += (mouse.ty - mouse.y) * .03;
  const intro = reduceMotion ? 1 : easeOut(Math.min(t / 5, 1));

  // The crane pauses, carries the load across, then lowers and raises it smoothly.
  const cranePhase = reduceMotion || constructionStage !== 'development' || activityFactor < .08
    ? 0
    : (t - DEVELOPMENT_START_SECONDS) % 56;
  const travelOut = smoothBetween(5, 10, cranePhase);
  const travelBack = smoothBetween(25, 34, cranePhase);
  const lowerLoad = smoothBetween(10, 15, cranePhase);
  const raiseLoad = smoothBetween(20, 25, cranePhase);
  const placeLoad = smoothBetween(34, 39, cranePhase);
  const retractLoad = smoothBetween(39, 44, cranePhase);
  const travelling = Math.max(
    smoothBetween(4.5, 5.5, cranePhase) * (1 - smoothBetween(9.5, 10.5, cranePhase)),
    smoothBetween(24.5, 25.5, cranePhase) * (1 - smoothBetween(33.5, 34.5, cranePhase))
  );
  currentCraneTask = cranePhase < 5 ? 'waiting' :
    cranePhase < 10 ? 'moving to materials' :
    cranePhase < 15 ? 'lowering the hook' :
    cranePhase < 20 ? 'securing the load' :
    cranePhase < 25 ? 'lifting the load' :
    cranePhase < 34 ? 'carrying materials' :
    cranePhase < 39 ? 'placing the load' :
    cranePhase < 44 ? 'retracting the hook' : 'returning to standby';
  slew.rotation.y = -2.55 + .15 * (travelOut - travelBack);
  const tx = 5.5 + 6 * (travelOut - travelBack);
  const depth = 8 + 3.5 * (lowerLoad - raiseLoad) + 3.5 * (placeLoad - retractLoad);
  trolley.position.x = tx;
  cable.position.set(tx, -.9, 0); cable.scale.y = depth - .9;
  hook.position.set(tx, -depth, 0);
  hook.rotation.y = Math.sin(t * .75) * .025 * travelling;
  hook.rotation.z = Math.sin(t * 1.1 + .6) * .035 * travelling;
  bundle.visible = cranePhase >= 15 && cranePhase < 39 && activityFactor > 0;
  beacon.visible = isNight || reduceMotion || Math.sin(t * 1.2) > .2;

  const phase = constructionStage === 'planning'
    ? t
    : constructionStage === 'foundation'
      ? 10 + t - FOUNDATION_START_SECONDS
      : 18 + (constructionTime - DEVELOPMENT_START_SECONDS) % 56;
  const walkTo = smoothBetween(3, 10, phase);
  const walkHome = smoothBetween(32, 38, phase);
  const pathProgress = constructionStage === 'planning'
    ? smoothBetween(3, PLANNING_END_SECONDS, t) * .35
    : constructionStage === 'foundation'
      ? .35 + .65 * smoothBetween(FOUNDATION_START_SECONDS, FOUNDATION_START_SECONDS + 1.5, t)
      : phase <= 31 ? walkTo : 1 - walkHome;
  const stepBack = smoothBetween(26, 27, phase) * (1 - smoothBetween(30, 31, phase)) * .16;
  const slabProgress = smoothBetween(SLAB_START_SECONDS, SLAB_START_SECONDS + 1.25, constructionTime);
  worker.position.x = blend(workerHome.x, workerWork.x, pathProgress);
  worker.position.y = blend(0, SLAB_H - .02, slabProgress);
  worker.position.z = blend(workerHome.z, workerWork.z, pathProgress)
    + (constructionStage === 'development' ? stepBack * .5 : 0);
  worker.rotation.y = Math.PI * pathProgress;

  const walking = Math.max(
    smoothBetween(2.8, 3.4, phase) * (1 - smoothBetween(9.5, 10.2, phase)),
    smoothBetween(31.7, 32.5, phase) * (1 - smoothBetween(37.5, 38.4, phase))
  );
  const reading = Math.max(
    smoothBetween(0, .5, phase) * (1 - smoothBetween(2.4, 3.1, phase)),
    smoothBetween(42, 43, phase) * (1 - smoothBetween(49, 50, phase))
  );
  const measuring = smoothBetween(9.5, 10.5, phase) * (1 - smoothBetween(20.8, 21.5, phase));
  const marking = smoothBetween(21, 22, phase) * (1 - smoothBetween(25, 26, phase));
  const inspecting = smoothBetween(25.5, 26.5, phase) * (1 - smoothBetween(30.5, 31.5, phase));
  const walkProgress = phase < 31 ? walkTo : walkHome;
  const step = Math.sin(walkProgress * Math.PI * 4);
  const cycleVariation = Math.sin(Math.floor(t / 28) * 1.7);
  currentWorkerTask = constructionStage === 'planning'
    ? phase < 3 ? 'reviewing the plans' : 'surveying the plot'
    : constructionStage === 'foundation'
      ? phase < 16 ? 'setting out the foundation' : 'preparing the concrete pour'
      : phase < 21 ? 'measuring the studs' :
        phase < 26 ? 'marking the timber' :
          phase < 31 ? 'inspecting the work' :
            phase < 38 ? 'returning to the plans' : 'reviewing the plans';
  worker.visible = activityFactor > .08;

  workerBody.position.y = Math.abs(step) * .025 * walking + Math.sin(t * .8) * .008 * (1 - walking) * activityFactor;
  workerBody.rotation.x = .035 * inspecting + .02 * marking;
  workerBody.rotation.y = -.025 * step * walking;
  headPivot.rotation.x = .22 * reading + .08 * inspecting + Math.sin(t * .45) * .012 * (1 - walking);
  headPivot.rotation.y = .035 * measuring + cycleVariation * .015 * reading;
  armPivots[0].rotation.x = -.35 * reading - .62 * measuring - .25 * marking - .12 * inspecting + step * .14 * walking;
  armPivots[1].rotation.x = -.28 * reading - .82 * measuring - .72 * marking - .08 * inspecting - step * .14 * walking;
  armPivots[0].rotation.z = .16 * reading + .08 * measuring - .1 * walking * step;
  armPivots[1].rotation.z = -.08 * measuring + .12 * marking + .1 * walking * step;
  elbowPivots[0].rotation.x = -.45 * reading - .35 * measuring - .18 * inspecting;
  elbowPivots[1].rotation.x = -.35 * reading - .28 * measuring - .72 * marking;
  legPivots[0].rotation.x = step * .32 * walking;
  legPivots[1].rotation.x = -step * .32 * walking;
  clipboard.visible = reading > .01;
  clipboard.rotation.x = -.08 * reading;
  workerTool.visible = measuring > .08 || marking > .08;
  tape.visible = measuring > .08;
  tapeBlade.visible = measuring > .08;
  tapeBlade.scale.z = Math.max(.001, measuring);
  tapeBlade.position.z = .02 + .09 * measuring;
  pencil.visible = marking > .08;
  pencil.position.y = 1.13 + Math.sin(t * 7) * .012 * marking;
  chalkMark.visible = constructionStage === 'development' && phase >= 12.2;

  if (weatherMode === 'light-rain' && !isNight) {
    rain.visible = true;
    for (let i = 0; i < rainCount; i++) {
      const yIndex = i * 3 + 1;
      rainPositions[yIndex] -= delta * 9;
      if (rainPositions[yIndex] < 0) {
        rainPositions[yIndex] = rnd(10, 18);
        rainPositions[i * 3] = rnd(-18, 18);
        rainPositions[i * 3 + 2] = rnd(-14, 14);
      }
    }
    rainGeometry.attributes.position.needsUpdate = true;
  } else {
    rain.visible = false;
  }

  if (cameraMode === 'overview') {
    const ang = .72 + Math.sin(t * .025 * sp) * .12 + mouse.x * .08 - (1 - intro) * .25;
    const radius = portrait ? 30 * Math.min(Math.max(1.25 / (innerWidth / innerHeight), 1), 1.9) : 30;
    camera.position.set(Math.sin(ang) * radius * (1 + (1 - intro) * .25), 8 + (1 - intro) * 5 - mouse.y * .8, Math.cos(ang) * radius * (1 + (1 - intro) * .25));
    target.lerp(overviewTarget, reduceMotion ? 1 : 1 - Math.exp(-delta * 1.8));
    camera.lookAt(target);
  } else if (cameraMode === 'free') {
    const azimuth = .72 + mouse.x * 1.8;
    const elevation = .2 + mouse.y * .7;
    const orbitRadius = 24;
    camera.position.set(
      Math.sin(azimuth) * Math.cos(elevation) * orbitRadius,
      4 + Math.sin(elevation) * orbitRadius,
      Math.cos(azimuth) * Math.cos(elevation) * orbitRadius
    );
    target.lerp(overviewTarget, reduceMotion ? 1 : 1 - Math.exp(-delta * 1.8));
    camera.lookAt(target);
  } else {
    const desired = cameraModes[cameraMode];
    camera.position.lerp(desired.position, 1 - Math.exp(-delta * 1.8));
    target.lerp(desired.target, reduceMotion ? 1 : 1 - Math.exp(-delta * 1.8));
    camera.lookAt(target);
  }

  renderer.render(scene, camera);
  qualityFrameCount += 1;
  if (now - qualitySampleAt >= 1000) {
    const fps = qualityFrameCount * 1000 / (now - qualitySampleAt);
    qualityFrameCount = 0;
    qualitySampleAt = now;
    if (automaticQuality && fps < 25) {
      slowFrameWindows += 1;
      fastFrameWindows = 0;
    } else if (automaticQuality && fps > 52) {
      fastFrameWindows += 1;
      slowFrameWindows = 0;
    } else {
      slowFrameWindows = 0;
      fastFrameWindows = 0;
    }
    if (slowFrameWindows >= 3 && qualityName !== 'low') {
      slowFrameWindows = 0;
      applyQuality('low');
    } else if (fastFrameWindows >= 12 && qualityName === 'low') {
      fastFrameWindows = 0;
      applyQuality('medium');
    }
  }
  if (envController) {
    const dt = 0.016;
    envController.update(dt);
    const snapshot = envController.getSnapshot();
    dayNightSystem.update(snapshot, dt);
    cloudSystem.update(snapshot, dt);
    rainSystem.update(snapshot, dt);
    windSystem.update(snapshot, dt);
    atmosphericSystem.update(snapshot);
    lastActivityInfo = siteActivityController.update(snapshot, dt);
  }
  if (now - uiUpdateAt >= 250) {
    onConstructionProgress(constructionProgress.phase, constructionProgress.progress);
    onTick();
    uiUpdateAt = now;
  }
  if (!reduceMotion && !document.hidden) frameRequest = requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    cancelAnimationFrame(frameRequest);
    frameRequest = 0;
    return;
  }
  lastFrameAt = performance.now();
  if (reduceMotion) frame(lastFrameAt);
  else frameRequest = requestAnimationFrame(frame);
});

const renderNow = () => {
  if (reduceMotion) frame(performance.now());
  else renderer.render(scene, camera);
};
const setCamera = mode => {
  if (mode === 'overview' || mode === 'free' || cameraModes[mode]) {
    cameraMode = mode;
    canvas.style.touchAction = mode === 'free' ? 'none' : '';
  }
  renderNow();
};
const setWeather = mode => {
  const targets = { clear: 0, 'partly-cloudy': .3, overcast: .72, 'light-rain': 1 };
  if (!(mode in targets)) return;
  weatherMode = mode;
  weatherTarget = targets[mode];
  if (reduceMotion) weatherLevel = weatherTarget;
  renderNow();
};
const setView = mode => {
  setSceneView(mode);
  renderNow();
};
const resetScene = () => {
  clock?.reset();
  if (reduceMotion && clock) clock.paused = true;
  cameraMode = 'overview';
  weatherMode = 'clear';
  weatherLevel = weatherTarget = 0;
  camera.position.set(0, 8, 30);
  target.set(.5, 3.6, 0);
  setSceneView('construction');
  renderNow();
};
if (typeof canvas.addEventListener === 'function') {
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    cancelAnimationFrame(frameRequest);
    frameRequest = 0;
  });
  canvas.addEventListener('webglcontextrestored', () => {
    lastFrameAt = performance.now();
    if (reduceMotion) frame(lastFrameAt);
    else if (!document.hidden) frameRequest = requestAnimationFrame(frame);
  });
}
const isLowPowerDevice = (typeof navigator !== 'undefined') &&
  ((navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || /Mobi|Android/i.test(navigator.userAgent));
const dayNightSystem = new DayNightSystem(THREE, {
  scene,
  sun,
  moon,
  moonlight,
  hemisphere,
  skyUniforms: sky.material.uniforms,
  stars,
  floodlights: typeof spot !== 'undefined' ? [spot] : [],
  officeLight
});
const cloudSystem = new CloudSystem(clouds, cloudMaterial);
const rainSystem = new RainSystem(THREE, scene, { isLowPower: isLowPowerDevice });
const windSystem = new WindSystem([]);
const puddleMat = new THREE.MeshStandardMaterial({
  color: 0x1b242c,
  roughness: 0.08,
  metalness: 0.65,
  transparent: true,
  opacity: 0
});
const puddles = [
  [-2.5, 5.2, 1.4, 0.9],
  [3.8, 6.4, 1.8, 1.1],
  [-6.2, 2.8, 1.2, 0.8],
  [1.4, 8.2, 1.5, 0.85]
].map(([px, pz, rx, rz]) => {
  const m = new THREE.Mesh(new THREE.CircleGeometry(1, 20), puddleMat);
  m.rotation.x = -Math.PI / 2;
  m.position.set(px, 0.015, pz);
  m.scale.set(rx, rz, 1);
  m.visible = false;
  scene.add(m);
  return m;
});
const atmosphericSystem = new AtmosphericSystem(scene, { sun, groundMaterial, puddles });
const siteActivityController = new SiteActivityController();
let lastActivityInfo = { factor: 1, state: 'active', label: 'Normal daytime construction' };

canvas.classList.add('ready');
if (reduceMotion) {
  if (!document.hidden) frame(performance.now());
} else if (!document.hidden) {
  frameRequest = requestAnimationFrame(frame);
}
onTick();
return {
  setCamera,
  setCameraMode: setCamera,
  setWeather,
  setView,
  setViewMode: setView,
  reset: resetScene,
  setQuality: quality => {
    automaticQuality = quality === 'auto';
    slowFrameWindows = fastFrameWindows = 0;
    applyQuality(automaticQuality ? 'medium' : quality);
    renderNow();
  },
  renderNow,
  getActivity: sceneActivity,
  getActivityInfo: () => lastActivityInfo
};

}
