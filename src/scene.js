import { DayNightSystem } from './DayNightSystem.js';
import { CloudSystem } from './CloudSystem.js';
import { RainSystem } from './RainSystem.js';
import { WindSystem } from './WindSystem.js';
import { AtmosphericSystem } from './AtmosphericSystem.js';
import { isChristmasSeason } from './SeasonalDecorations.js';
import {
  CraneActivityController,
  CRANE_CYCLE_SECONDS,
  getSiteShift,
  isSiteWorkActive,
  SiteActivityController
} from './SiteActivityController.js';
import { NightSceneActivity } from './NightSceneActivity.js';
import { ARCHITECTURE_HOTSPOTS, isArchitectureHotspotAvailable } from './ArchitectureGuide.js';
import { createWorkerShelterState, updateWorkerShelter } from './WorkerShelterController.js';
import {
  FREE_ORBIT_MAX_ELEVATION,
  FREE_ORBIT_MIN_ELEVATION,
  FREE_ORBIT_MIN_DISTANCE,
  rotateCameraOrbit,
  scaleCameraOrbitDistance
} from './CameraOrbit.js';
import {
  DEVELOPMENT_ANIMATION_DURATION_SECONDS,
  CINEMATIC_CONSTRUCTION_END_SECONDS,
  DEVELOPMENT_START_SECONDS,
  getConstructionAdvanceFactor,
  FOUNDATION_START_SECONDS,
  PLANNING_END_SECONDS,
  SLAB_START_SECONDS,
  getConstructionProgress,
  getCinematicConstructionTime
} from './ConstructionTimeline.js';

export function initializeScene(THREE, reduceMotion, options = {}) {
const {
  clock,
  envController,
  onTick = () => {},
  onQuality = () => {},
  isArchitectureGuideEnabled = () => false,
  onArchitectureTargets = () => {}
} = options;
let randomSeed = 0x51a7a;
const random = () => {
  randomSeed = (randomSeed * 1664525 + 1013904223) >>> 0;
  return randomSeed / 4294967296;
};
const rnd = (a, b) => a + random() * (b - a);
const sceneActivity = () => {
  const snapshot = envController?.getSnapshot();
  const hour = snapshot?.hour ?? clock?.hour ?? 16.5;
  if (snapshot?.phase === 'Night' || clock?.isNight) return 'quiet hours · crew off shift';
  if (hour >= 17.5) return 'winding down for the evening';
  if ((snapshot?.smoothed?.rainFactor ?? 0) > .75) return 'reduced activity · light rain';
  return `${currentWorkerTask} · ${currentSupervisorTask} · ${currentMaterialTask} · crane ${currentCraneTask}`;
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
renderer.toneMappingExposure = 0.94;

const scene = new THREE.Scene();
const HORIZON = new THREE.Color(0xd9967a);
scene.fog = new THREE.Fog(HORIZON, 40, 150);

const camera = new THREE.PerspectiveCamera(54, 1, 0.1, 1200);
const architectureVectors = new Map(
  ARCHITECTURE_HOTSPOTS.map(hotspot => [
    hotspot.id,
    new THREE.Vector3(hotspot.position.x, hotspot.position.y, hotspot.position.z)
  ])
);
const architectureProjectionVector = new THREE.Vector3();
let architectureUpdateAt = 0;

function updateArchitectureTargets(phase, constructionTime, now) {
  if (!isArchitectureGuideEnabled() || (!reduceMotion && now - architectureUpdateAt < 50)) return;
  architectureUpdateAt = now;
  camera.updateMatrixWorld(true);
  const bounds = canvas.getBoundingClientRect();
  const projected = {};
  for (const hotspot of ARCHITECTURE_HOTSPOTS) {
    const point = architectureProjectionVector.copy(architectureVectors.get(hotspot.id)).project(camera);
    const available = isArchitectureHotspotAvailable(hotspot.id, phase, constructionTime);
    projected[hotspot.id] = {
      x: bounds.left + (point.x + 1) * bounds.width / 2,
      y: bounds.top + (1 - point.y) * bounds.height / 2,
      available,
      visible: available &&
        point.x >= -0.95 && point.x <= 0.95 &&
        point.y >= -0.9 && point.y <= 0.9 &&
        point.z >= -1 && point.z <= 1
    };
  }
  const destination = cameraModes[cameraMode];
  const settled = destination && camera.position.distanceToSquared(destination.position) < .04 &&
    target.distanceToSquared(destination.target) < .04;
  onArchitectureTargets(projected, settled ? cameraMode : null);
}

/* ------------------------------------------------------------------ */
/*  Sky and celestial lighting                                         */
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
        vec3 c = mix(horizon, mid, smoothstep(0.015, 0.42, h));
        c = mix(c, top, smoothstep(0.12, 0.78, h));
        c = mix(ground, c, smoothstep(-0.38, -0.065, h));
        float sunlight = smoothstep(-0.035, 0.12, sunDir.y);
        float s = max(dot(normalize(vDir), sunDir), 0.0);
        c += vec3(1.0, 0.62, 0.35) * pow(s, 6.0) * 0.35 * sunlight;
        c += vec3(1.0, 0.9, 0.7) * pow(s, 600.0) * 3.0 * sunlight;
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        // Match the distant ground fog at the skyline before tapering into the sky.
        float fogBlend = 1.0 - smoothstep(0.025, 0.20, abs(h));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, horizon, fogBlend);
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
let cloudMaterial;
scene.add(clouds);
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
const cloudTexture = makeTex(256, g => {
  const puffs = [
    [35, 83, 34, 30], [73, 63, 43, 38], [115, 77, 47, 34],
    [160, 62, 42, 38], [199, 82, 38, 29], [128, 99, 67, 25]
  ];
  g.save();
  g.translate(128, 78);
  g.scale(1, .34);
  const base = g.createRadialGradient(0, 0, 18, 0, 0, 142);
  base.addColorStop(0, 'rgba(255,255,255,.2)');
  base.addColorStop(.58, 'rgba(255,255,255,.12)');
  base.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = base;
  g.beginPath();
  g.arc(0, 0, 142, 0, Math.PI * 2);
  g.fill();
  g.restore();
  puffs.forEach(([x, y, width, height]) => {
    g.save();
    g.translate(x, y);
    g.scale(1, height / width);
    const gradient = g.createRadialGradient(0, 0, width * .12, 0, 0, width);
    gradient.addColorStop(0, 'rgba(255,255,255,.55)');
    gradient.addColorStop(.58, 'rgba(255,255,255,.28)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gradient;
    g.beginPath();
    g.arc(0, 0, width, 0, Math.PI * 2);
    g.fill();
    g.restore();
  });
}, 1, 1, false);
cloudMaterial = new THREE.SpriteMaterial({
  map: cloudTexture,
  color: 0xbfcbd5,
  transparent: true,
  opacity: .08,
  depthWrite: false,
  fog: false
});
for (let i = 0; i < 7; i++) {
  const cloud = new THREE.Sprite(cloudMaterial);
  cloud.position.set(rnd(-86, 86), rnd(46, 68), rnd(-96, 96));
  cloud.scale.set(rnd(42, 64) * (i % 2 ? -1 : 1), rnd(9, 16), 1);
  clouds.add(cloud);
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
const craneYellow = new THREE.MeshStandardMaterial({
  color: 0xf0b000,
  emissive: 0x382300,
  emissiveIntensity: .12,
  metalness: .35,
  roughness: .5
});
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
  m.userData.settled = false;
  m.userData.growOriginY = 0;
  if (mode === 'grow' && m.isMesh) {
    m.geometry.computeBoundingBox();
    m.userData.growOriginY = m.geometry.boundingBox.min.y;
  }
  m.visible = false; pieces.push(m); return m;
}
function settleInProgressPieces(t) {
  for (const m of pieces) {
    const progress = Math.min(Math.max((t - m.userData.start) / 1.25, 0), 1);
    if (progress > 0 && progress < 1) m.userData.settled = true;
  }
}
function updatePieces(t, animate = true) {
  for (const m of pieces) {
    let p = m.userData.settled
      ? 1
      : Math.min(Math.max((t - m.userData.start) / 1.25, 0), 1);
    m.visible = p > 0;
    if (!m.visible) continue;
    if (!animate && p < 1) {
      m.userData.settled = true;
      p = 1;
    }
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
/* Distant tropical canopy clusters use shared geometry and instancing. */
const trunkGeo = new THREE.CylinderGeometry(.12, .16, 1, 5);
const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3828, roughness: 1 });
const trees = new THREE.Group();
const treeCount = 94;
const treeCanopyGeometry = new THREE.SphereGeometry(1, 8, 6);
const canopyLayers = [
  { y: .62, width: .82, height: .22, color: 0x304b35, strength: .8 },
  { y: .82, width: 1, height: .2, color: 0x3b573b, strength: .65 },
  { y: 1, width: .74, height: .18, color: 0x2d4633, strength: .5 }
];
const canopyMeshes = canopyLayers.map(layer => {
  const mesh = new THREE.InstancedMesh(
    treeCanopyGeometry,
    new THREE.MeshStandardMaterial({ color: layer.color, roughness: 1, flatShading: true }),
    treeCount
  );
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  trees.add(mesh);
  return mesh;
});
const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
const windTargets = [];
const canopyWindInstances = canopyMeshes.map(() => []);
const trunkWindInstances = [];
{
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion();
  const backX = -Math.sin(.72), backZ = -Math.cos(.72);
  const acrossX = Math.cos(.72), acrossZ = -Math.sin(.72);
  const groveCenters = [-62, -39, -15, 18, 44, 68];
  for (let i = 0; i < treeCount; i++) {
    const distance = rnd(67, 112);
    const lateral = groveCenters[i % groveCenters.length] + rnd(-9, 9);
    const x = backX * distance + acrossX * lateral;
    const z = backZ * distance + acrossZ * lateral;
    const h = rnd(3.8, 11.6), w = h * rnd(.32, .48);
    trunks.setMatrixAt(i, m4.compose(V(x, .6, z), q, V(1, 1.4, 1)));
    const phase = random() * Math.PI * 2;
    trunkWindInstances.push({ x, z, offsetY: .6, sx: 1, sy: 1.4, sz: 1, phase });
    canopyLayers.forEach((layer, layerIndex) => {
      const instance = {
        x: x + (random() - .5) * w * .36,
        z: z + (random() - .5) * w * .36,
        offsetY: h * layer.y,
        sx: w * layer.width,
        sy: h * layer.height,
        sz: w * layer.width,
        phase: phase + layerIndex * .2
      };
      canopyMeshes[layerIndex].setMatrixAt(
        i,
        m4.compose(V(instance.x, instance.offsetY, instance.z), q, V(instance.sx, instance.sy, instance.sz))
      );
      canopyWindInstances[layerIndex].push(instance);
    });
  }
}
scene.add(trees, trunks);
canopyMeshes.forEach(mesh => { mesh.instanceMatrix.needsUpdate = true; });
trunks.instanceMatrix.needsUpdate = true;
canopyMeshes.forEach((mesh, index) => {
  windTargets.push({ mesh, instances: canopyWindInstances[index], strength: canopyLayers[index].strength });
});
windTargets.push({ mesh: trunks, instances: trunkWindInstances, strength: .35 });

const grassBladeGeometry = new THREE.BufferGeometry();
grassBladeGeometry.setAttribute('position', new THREE.Float32BufferAttribute([
  -.06, 0, 0, .06, 0, 0, 0, 1, 0,
  0, 0, -.06, 0, 0, .06, 0, 1, 0
], 3));
grassBladeGeometry.setIndex([0, 1, 2, 3, 4, 5]);
grassBladeGeometry.computeVertexNormals();
const grassClumps = new THREE.InstancedMesh(
  grassBladeGeometry,
  new THREE.MeshStandardMaterial({ color: 0x536345, roughness: 1, side: THREE.DoubleSide }),
  120
);
grassClumps.castShadow = false;
grassClumps.receiveShadow = false;
const grassWindInstances = [];
{
  const matrix = new THREE.Matrix4();
  const rotation = new THREE.Quaternion();
  for (let i = 0; i < 120; i++) {
    const edge = i % 4;
    const x = edge === 2 ? rnd(-18.5, -17.2)
      : edge === 3 ? rnd(17.2, 19)
        : rnd(-16.5, 16.5);
    const z = edge === 0 ? rnd(9.2, 11.6)
      : edge === 1 ? rnd(-14.2, -12.4)
        : rnd(-11.5, 9);
    const height = rnd(.35, .8);
    const instance = {
      x,
      z,
      offsetY: 0,
      sx: .8 + random() * .5,
      sy: height,
      sz: .8 + random() * .5,
      phase: random() * Math.PI * 2,
      yaw: random() * Math.PI * 2
    };
    grassWindInstances.push(instance);
    rotation.setFromAxisAngle(V(0, 1, 0), instance.yaw);
    matrix.compose(V(x, 0, z), rotation, V(instance.sx, instance.sy, instance.sz));
    grassClumps.setMatrixAt(i, matrix);
  }
}
grassClumps.instanceMatrix.needsUpdate = true;
grassClumps.computeBoundingSphere();
scene.add(grassClumps);
windTargets.push({ mesh: grassClumps, instances: grassWindInstances, strength: 1.5 });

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
const anchorMetal = new THREE.MeshStandardMaterial({ color: 0x7d8587, metalness: .68, roughness: .36 });
const anchorNuts = new THREE.MeshStandardMaterial({ color: 0x596165, metalness: .72, roughness: .32 });
function addAnchorBolt(x, z) {
  const anchor = new THREE.Group();
  anchor.position.set(x, 0, z);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .17, 8), anchorMetal);
  rod.position.y = SLAB_H + .045;
  const washer = new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, .018, 8), anchorMetal);
  washer.position.y = SLAB_H + .012;
  const nut = new THREE.Mesh(new THREE.CylinderGeometry(.037, .037, .035, 6), anchorNuts);
  nut.position.y = SLAB_H + .055;
  anchor.add(rod, washer, nut);
  house.add(anchor);
  reg(anchor, SLAB_START_SECONDS, 'drop', 0);
}
[-4.2, -2.1, 2.1, 4.2].forEach(x => {
  addAnchorBolt(x, 3.63);
  addAnchorBolt(x, -3.63);
});
[-2.7, -.9, .9, 2.7].forEach(z => {
  addAnchorBolt(5.12, z);
  addAnchorBolt(-5.12, z);
});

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
const windowFrame = new THREE.MeshStandardMaterial({ color: 0x303940, metalness: .48, roughness: .42 });
const windowGlass = new THREE.MeshStandardMaterial({ color: 0x718c98, metalness: .28, roughness: .2 });
const siding = new THREE.MeshStandardMaterial({ color: 0xb9ad96, roughness: .88 });
const doorFinish = new THREE.MeshStandardMaterial({ color: 0x35434a, roughness: .62 });
const doorHardware = new THREE.MeshStandardMaterial({ color: 0xb78a45, metalness: .58, roughness: .38 });
function installWindow(g, a, b, bottom, top, start) {
  const width = b - a, height = top - bottom, centerX = (a + b) / 2;
  const faceZ = DEP / 2 + .035, glassZ = DEP / 2 + .014;
  const rail = .055, paneHeight = height - rail * 2;
  const pieces = [
    box(rail, height, .045, windowFrame, a + rail / 2, (bottom + top) / 2, faceZ, g),
    box(rail, height, .045, windowFrame, b - rail / 2, (bottom + top) / 2, faceZ, g),
    box(width, rail, .045, windowFrame, centerX, bottom + rail / 2, faceZ, g),
    box(width, rail, .045, windowFrame, centerX, top - rail / 2, faceZ, g),
    box(width - rail * 2, paneHeight, .018, windowGlass, centerX, (bottom + top) / 2, glassZ, g),
    box(.035, paneHeight, .035, windowFrame, centerX, (bottom + top) / 2, faceZ + .018, g)
  ];
  pieces.forEach((piece, i) => reg(piece, start + (i === 4 ? .12 : i * .025)));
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
[1.71, 2.93, 4.15].forEach((x, i) => {
  [-2.33, 0, 2.33].forEach((z, j) => {
    if (x === 4.15 && z === 2.33) return;
    reg(box(1.21, .018, 2.32, osb, x, DECK + .009, z, house), 4.65 + i * .18 + j * .08);
  });
});

// Compact interior stair run links the slab to the partly decked upper floor.
const stairX = 2.45, stairStartZ = 1.85, stairRise = (DECK - F1) / 10;
for (let i = 0; i < 10; i++) {
  const y = F1 + stairRise * (i + 1);
  const z = stairStartZ - i * .25;
  reg(box(.95, .07, .28, wood(), stairX, y, z, house), 4.15 + i * .06);
}
reg(between(V(stairX - .48, F1, stairStartZ + .12), V(stairX - .48, DECK, stairStartZ - 2.38), .07, .08, wood(), house), 4.15);
reg(between(V(stairX + .48, F1, stairStartZ + .12), V(stairX + .48, DECK, stairStartZ - 2.38), .07, .08, wood(), house), 4.15);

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

// A small sheathed roof section makes the transition from framing to weatherproofing legible.
const roofAngle = Math.atan2(RISE, 3.5 + OH);
const roofDeckY = PLATE + RISE / 2 + .02;
const roofDeckZ = (3.5 + OH) / 2;
let roofPanelIndex = 0;
for (let x = -4.5; x <= -1.5; x += 1, roofPanelIndex++) {
  const roofPanel = box(.94, .06, 3.95, osb, x, roofDeckY, roofDeckZ, house);
  roofPanel.rotation.x = roofAngle;
  reg(roofPanel, 7.35 + roofPanelIndex * .12);
}
const roofShingles = new THREE.MeshStandardMaterial({ color: 0x4c555b, roughness: .92 });
const shingleColumns = [-4.45, -3.8, -3.15, -2.5, -1.85];
for (let row = 0; row < 6; row++) {
  const z = 3.55 - row * .55;
  const y = roofDeckY - Math.tan(roofAngle) * (z - roofDeckZ) + .045;
  const offset = row % 2 ? .32 : 0;
  shingleColumns.forEach((x, column) => {
    if (row % 2 && column === 0) return;
    const shingle = box(.61, .025, .5, roofShingles, x + offset, y, z, house);
    shingle.rotation.x = roofAngle;
    reg(shingle, 7.8 + row * .045 + column * .012);
  });
}

// Install the roof trim after the decking and shingles can support it.
const roofMetal = new THREE.MeshStandardMaterial({ color: 0x687276, metalness: .48, roughness: .48 });
reg(box(3.9, .12, .08, woodMats[2], -3, PLATE + .02, 3.93, house), 9);
reg(between(V(-4.9, PLATE - .08, 4.02), V(-1.1, PLATE - .08, 4.02), .075, .075, roofMetal, house), 9.1);
reg(between(V(-1.1, PLATE - .08, 4.02), V(-1.1, .22, 3.67), .07, .07, roofMetal, house), 9.2);
reg(box(3.9, .07, .18, roofShingles, -3, PLATE + RISE + .05, 0, house), 9.35);

// Temporary guardrails protect the open upper-floor edges while the frame is unfinished.
const upperGuardrailSegments = [];
const upperFloorEdge = 5.0;
const upperRailTop = DECK + 1.05;
const upperRailMid = DECK + .52;
[-3.38, 3.38].forEach(z => {
  upperGuardrailSegments.push(
    [V(1.2, upperRailMid, z), V(4.88, upperRailMid, z)],
    [V(1.2, upperRailTop, z), V(4.88, upperRailTop, z)]
  );
  for (let x = 1.2; x <= 4.9; x += 1.2) {
    upperGuardrailSegments.push([V(x, DECK, z), V(x, upperRailTop, z)]);
  }
});
upperGuardrailSegments.push(
  [V(upperFloorEdge, upperRailMid, -3.38), V(upperFloorEdge, upperRailMid, 3.38)],
  [V(upperFloorEdge, upperRailTop, -3.38), V(upperFloorEdge, upperRailTop, 3.38)]
);
for (let z = -3.38; z <= 3.39; z += 1.2) {
  upperGuardrailSegments.push([V(upperFloorEdge, DECK, z), V(upperFloorEdge, upperRailTop, z)]);
}
reg(tubes(upperGuardrailSegments, .035, galv), 8.05);

// OSB sheathing on visible faces
sheathe(front1, 0, .95, 0, H1, 7.2); sheathe(front1, 2.55, 4.4, 0, H1, 3.35);
sheathe(right1, 0, 2.45, 0, H1, 7.5); sheathe(right1, 4.05, 6.5, 0, H1, 7.65);
sheathe(right1, 2.45, 4.05, 0, .85, 7.8);

// Finish a small section early so the house reads clearly even when weather pauses construction.
installWindow(front1, 1, 2.5, .9, 2.1, 3.45);
installWindow(front1, 7, 9, .9, 2.1, 3.6);
for (let y = .18, row = 0; y < H1 - .08; y += .19, row++) {
  reg(box(1.78, .2, .035, siding, 3.47, y, DEP / 2 + .035, front1), 3.65 + row * .015);
}
[2.58, 4.37].forEach(x =>
  reg(box(.065, H1, .05, windowFrame, x, H1 / 2, DEP / 2 + .045, front1), 3.82));
const windowFlashing = new THREE.MeshStandardMaterial({ color: 0x8c999b, metalness: .55, roughness: .4 });
[[1.75, 1.5], [8, 2]].forEach(([centerX, width]) => {
  reg(box(width + .12, .045, .09, windowFlashing, centerX, 2.14, DEP / 2 + .07, front1), 3.82);
  reg(box(width + .08, .045, .11, windowFlashing, centerX, .85, DEP / 2 + .08, front1), 3.82);
});

// A partially finished entry gives the framed opening a clear, readable purpose.
const doorX = 4.95, doorZ = DEP / 2 + .045;
[
  box(.055, 2.08, .05, windowFrame, 4.48, 1.04, doorZ, front1),
  box(.055, 2.08, .05, windowFrame, 5.42, 1.04, doorZ, front1),
  box(.99, .055, .05, windowFrame, doorX, 2.07, doorZ, front1),
  box(.84, 1.96, .035, doorFinish, doorX, 1.01, doorZ - .012, front1),
  box(.24, .58, .018, windowGlass, doorX - .18, 1.59, doorZ + .01, front1),
  box(.025, .24, .04, doorHardware, doorX + .27, 1.05, doorZ + .025, front1)
].forEach((piece, i) => reg(piece, 3.7 + i * .035));
reg(box(.96, .045, .16, windowFlashing, doorX, .035, doorZ + .04, front1), 3.8);

// Exposed meter and conduit make the unfinished utility rough-in readable.
const serviceMeter = box(.42, .56, .12, windowFrame, 5.3, 1.32, .13, right1);
const meterFace = new THREE.Mesh(new THREE.CylinderGeometry(.105, .105, .035, 16), windowFlashing);
meterFace.rotation.x = Math.PI / 2;
meterFace.position.set(5.3, 1.38, .21);
meterFace.castShadow = true;
right1.add(meterFace);
reg(serviceMeter, 3.8);
reg(meterFace, 3.8);
reg(between(V(5.3, .25, .16), V(5.3, 1.02, .16), .045, .045, roofMetal, right1), 3.8);
reg(between(V(5.3, 1.61, .16), V(5.3, 2.25, .16), .045, .045, roofMetal, right1), 3.8);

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
  [2.1, 4.1].forEach(y => box(.08, .14, 7.2, craneYellow, 6.4, y + .08, 0, scaff));
  between(V(5.72, .25, 3.35), V(5.72, 4.12, 3.35), .055, .065, galv, scaff);
  between(V(6.18, .25, 3.35), V(6.18, 4.12, 3.35), .055, .065, galv, scaff);
  for (let y = .55; y < 4.1; y += .42) {
    box(.52, .035, .07, galv, 5.95, y, 3.35, scaff);
  }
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
const crane = new THREE.Group(); crane.position.set(4, 0, -8); crane.scale.setScalar(.49); scene.add(crane);
box(3, .5, 3, concrete, 0, .25, 0, crane);
[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, z]) => box(.9, .6, .9, concrete, x * 1.05, .8, z * 1.05, crane));
const mast = lattice(1.3, MAST, 1.3);
crane.add(tubes(mast.chords, .07, craneYellow), tubes(mast.braces, .035, craneYellow));
const mastLadderSegments = [];
for (let y = .55; y <= MAST - .3; y += 1.3) {
  mastLadderSegments.push([V(-.22, y, .69), V(.22, y, .69)]);
}
crane.add(tubes([
  [V(-.22, .45, .69), V(-.22, MAST - .2, .69)],
  [V(.22, .45, .69), V(.22, MAST - .2, .69)],
  ...mastLadderSegments
], .025, darkSteel));
const mastCollarSegments = [];
[.12, MAST - .22].forEach(y => {
  mastCollarSegments.push(
    [V(-.65, y, -.65), V(.65, y, -.65)],
    [V(.65, y, -.65), V(.65, y, .65)],
    [V(.65, y, .65), V(-.65, y, .65)],
    [V(-.65, y, .65), V(-.65, y, -.65)]
  );
});
crane.add(tubes(mastCollarSegments, .055, darkSteel));

const slew = new THREE.Group(); slew.position.y = MAST; crane.add(slew);
const turntableBase = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.12, .2, 24), craneYellow);
turntableBase.position.y = .1; turntableBase.castShadow = true; slew.add(turntableBase);
const slewBearing = new THREE.Mesh(new THREE.CylinderGeometry(.94, .94, .26, 24), darkSteel);
slewBearing.position.y = .3; slewBearing.castShadow = true; slew.add(slewBearing);
const turntable = new THREE.Mesh(new THREE.CylinderGeometry(.78, .78, .25, 24), galv);
turntable.position.y = .48; turntable.castShadow = true; slew.add(turntable);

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
for (let i = 0; i < 3; i++) {
  const counterweightX = -3.4 - i * .85;
  box(.8, 1.6, 1.3, concrete, counterweightX, -.2, 0, jibGroup);
  box(.46, .22, .045, craneYellow, counterweightX, -.2, .67, jibGroup);
  [-.12, .12].forEach(offset =>
    box(.035, .22, .018, darkSteel, counterweightX + offset, -.2, .698, jibGroup));
}
const cab = new THREE.Group();
cab.position.set(1.2, -.9, 1.2);
jibGroup.add(cab);
box(1.45, .14, 1.45, craneYellow, 0, -.68, 0, cab);
box(1.5, .13, 1.5, craneYellow, 0, .72, 0, cab);
[-.69, .69].forEach(x => [-.69, .69].forEach(z => box(.1, 1.28, .1, darkSteel, x, .03, z, cab)));
box(.035, 1.02, 1.27, glass, .72, .03, 0, cab);
box(.035, 1.02, 1.27, glass, -.72, .03, 0, cab);
box(1.27, 1.02, .035, glass, 0, .03, .72, cab);
box(1.27, 1.02, .035, glass, 0, .03, -.72, cab);
[-.69, .69].forEach(x => {
  box(.08, .08, 1.5, craneYellow, x, -.53, 0, cab);
  box(.08, .08, 1.5, craneYellow, x, .59, 0, cab);
});
[-.69, .69].forEach(z => {
  box(1.5, .08, .08, craneYellow, 0, -.53, z, cab);
  box(1.5, .08, .08, craneYellow, 0, .59, z, cab);
});
box(.48, .48, .48, darkSteel, -.25, -.36, -.23, cab);
box(.32, .06, .46, craneYellow, -.25, -.08, -.23, cab);
box(.5, .08, .55, darkSteel, -.25, -.62, -.23, cab);
const cabRoofLight = new THREE.Mesh(new THREE.BoxGeometry(.32, .08, .2), new THREE.MeshBasicMaterial({ color: 0xffc64a }));
cabRoofLight.position.set(.35, .81, .48);
cab.add(cabRoofLight);
const cabVestMaterial = new THREE.MeshStandardMaterial({ color: 0xe7a91b, roughness: .8 });
const cabSkinMaterial = new THREE.MeshStandardMaterial({ color: 0xb87951, roughness: .8 });
const cabHelmetMaterial = new THREE.MeshStandardMaterial({ color: 0xf0b51b, roughness: .55 });
const cabOperator = new THREE.Group();
cabOperator.position.set(-.25, -.08, -.2);
cab.add(cabOperator);
box(.26, .38, .18, cabVestMaterial, 0, 0, 0, cabOperator);
const cabOperatorHead = new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 8), cabSkinMaterial);
cabOperatorHead.position.set(0, .26, .015);
cabOperator.add(cabOperatorHead);
const cabOperatorHelmet = new THREE.Mesh(
  new THREE.SphereGeometry(.13, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2),
  cabHelmetMaterial
);
cabOperatorHelmet.position.set(0, .3, .015);
cabOperator.add(cabOperatorHelmet);
box(.3, .035, .22, cabHelmetMaterial, 0, .29, .015, cabOperator);
[-1, 1].forEach(side => {
  const operatorArm = new THREE.Mesh(new THREE.CylinderGeometry(.035, .045, .24, 8), cabVestMaterial);
  operatorArm.position.set(side * .14, -.04, .1);
  operatorArm.rotation.x = -.55;
  cabOperator.add(operatorArm);
});

const jibWalkway = new THREE.InstancedMesh(
  new THREE.BoxGeometry(.72, .065, .72),
  darkSteel,
  21
);
const walkwayMatrix = new THREE.Matrix4();
for (let i = 0; i < 21; i++) {
  walkwayMatrix.makeTranslation(1.1 + i * .72, -.78, 0);
  jibWalkway.setMatrixAt(i, walkwayMatrix);
}
jibWalkway.castShadow = jibWalkway.receiveShadow = true;
jibGroup.add(jibWalkway);
const walkwayRails = [];
[-.4, .4].forEach(z => {
  walkwayRails.push([V(.75, -.14, z), V(16.2, -.14, z)]);
  for (let x = 1; x <= 16; x += 1.5) {
    walkwayRails.push([V(x, -.78, z), V(x, -.14, z)]);
  }
});
jibGroup.add(tubes(walkwayRails, .025, galv));
const hoistMotor = box(1.65, .85, 1.05, darkSteel, 3.2, -.02, 0, jibGroup);
box(1.25, .12, 1.1, craneYellow, 3.2, .47, 0, jibGroup);
const hoistDrum = new THREE.Mesh(new THREE.CylinderGeometry(.32, .32, 1.2, 16), galv);
hoistDrum.rotation.x = Math.PI / 2;
hoistDrum.position.set(3.2, -.02, 0);
hoistDrum.castShadow = true;
jibGroup.add(hoistDrum);
for (let i = -4; i <= 4; i++) {
  const groove = new THREE.Mesh(new THREE.TorusGeometry(.325, .012, 6, 14), darkSteel);
  groove.position.set(3.2, -.02, i * .12);
  groove.castShadow = true;
  jibGroup.add(groove);
}
const trolley = new THREE.Group();
box(1.15, .2, .95, darkSteel, 0, -.72, 0, trolley);
box(.72, .18, .72, craneYellow, 0, -.54, 0, trolley);
for (const x of [-.42, .42]) {
  for (const z of [-.46, .46]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, .12, 12), galv);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(x, -.43, z);
    wheel.castShadow = true;
    trolley.add(wheel);
  }
}
jibGroup.add(trolley);
const cableGeo = new THREE.CylinderGeometry(.018, .018, 1, 5); cableGeo.translate(0, -.5, 0);
const cable = new THREE.Mesh(cableGeo, darkSteel);
cable.userData.offset = 0;
jibGroup.add(cable);
const cableLines = [cable];
[-.13, .13].forEach(offset => {
  const line = new THREE.Mesh(cableGeo, darkSteel);
  line.userData.offset = offset;
  jibGroup.add(line);
  cableLines.push(line);
});

const hook = new THREE.Group(); jibGroup.add(hook);
box(.58, .34, .42, darkSteel, 0, .02, 0, hook);
[-.2, .2].forEach(x => {
  box(.09, .42, .5, craneYellow, x, .02, 0, hook);
  const sheave = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .12, 16), galv);
  sheave.rotation.x = Math.PI / 2;
  sheave.position.set(x, .03, .31);
  sheave.castShadow = true;
  hook.add(sheave);
});
const hookWarning = new THREE.MeshStandardMaterial({ color: 0xe9b52e, roughness: .7 });
[-.2, .2].forEach(x => box(.055, .045, .38, hookWarning, x, .22, 0, hook));
const liftingHook = new THREE.Mesh(
  new THREE.TorusGeometry(.25, .045, 8, 18, Math.PI * 1.55),
  darkSteel
);
liftingHook.rotation.z = Math.PI / 2;
liftingHook.position.set(0, -.31, 0);
liftingHook.castShadow = true;
hook.add(liftingHook);
const hookTip = new THREE.Mesh(new THREE.SphereGeometry(.055, 8, 6), craneYellow);
hookTip.position.set(.23, -.17, 0);
hook.add(hookTip);
const bundle = new THREE.Group(); bundle.position.y = -1.6; hook.add(bundle);
for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) box(4.8, .09, .14, wood(), 0, j * .095, i * .145 - .22, bundle);
const liftingSling = new THREE.MeshStandardMaterial({ color: 0xd65a31, roughness: .78 });
const tagLineMaterial = new THREE.MeshStandardMaterial({ color: 0x3c4746, roughness: .9 });
[-1.45, 1.45].forEach(x => {
  const slingPoints = [
    V(x, .34, -.32), V(x, -.12, -.32),
    V(x, -.12, .32), V(x, .34, .32), V(x, .34, -.32)
  ];
  for (let i = 0; i < slingPoints.length - 1; i++) {
    between(slingPoints[i], slingPoints[i + 1], .028, .028, liftingSling, bundle);
  }
});
[-2.2, 2.2].forEach(x =>
  between(V(x, .08, 0), V(x, -.62, .06), .022, .022, tagLineMaterial, bundle));
[-1.6, 1.6].forEach(x => {
  box(.06, .32, .62, darkSteel, x, .1, 0, bundle);
  between(V(0, -.25, 0), V(x, -1.3, 0), .025, .025, darkSteel, hook);
});

const beacon = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 8), new THREE.MeshBasicMaterial({ color: 0xff3b2f }));
beacon.position.set(0, 4.6, 0); apex.add(beacon);
const tipMarkerMaterial = new THREE.MeshStandardMaterial({
  color: 0xff4b3b,
  emissive: 0xc9231e,
  emissiveIntensity: .35,
  roughness: .35
});
[-5.1, 16.65].forEach(x => {
  const marker = new THREE.Mesh(new THREE.SphereGeometry(.11, 10, 8), tipMarkerMaterial);
  marker.position.set(x, .55, 0);
  jibGroup.add(marker);
});
const beaconLight = new THREE.PointLight(0xff3028, 0, 14, 2);
beaconLight.position.copy(beacon.position);
apex.add(beaconLight);

/* ------------------------------------------------------------------ */
/*  Site props                                                         */
/* ------------------------------------------------------------------ */
const props = new THREE.Group(); scene.add(props);
const accessRamp = new THREE.Group();
accessRamp.position.set(-.05, .22, 4.5);
accessRamp.rotation.x = .22;
props.add(accessRamp);
box(1.35, .1, 1.4, woodMats[0], 0, 0, 0, accessRamp);
[-.42, -.14, .14, .42].forEach(z =>
  box(1.27, .025, .09, woodMats[1], 0, .06, z, accessRamp));
[-.66, .66].forEach(x =>
  box(.09, .12, 1.42, woodMats[2], x, -.015, 0, accessRamp));

const drainageGravel = new THREE.MeshStandardMaterial({ color: 0x716c63, roughness: 1 });
const drainageStones = new THREE.MeshStandardMaterial({ color: 0x999187, roughness: .98 });
box(1.05, .045, 7.1, drainageGravel, 7.35, .025, 0, props);
const drainagePipe = between(V(7.35, .1, -3.3), V(7.35, .1, 3.3), .055, .055, darkSteel, props);
drainagePipe.castShadow = false;
const drainStoneMesh = new THREE.InstancedMesh(
  new THREE.IcosahedronGeometry(.075, 0),
  drainageStones,
  22
);
const drainStoneTransform = new THREE.Object3D();
for (let index = 0; index < 22; index++) {
  drainStoneTransform.position.set(
    6.92 + random() * .86,
    .075,
    -3.15 + random() * 6.3
  );
  drainStoneTransform.rotation.set(random(), random() * Math.PI, random());
  const scale = .65 + random() * .65;
  drainStoneTransform.scale.set(scale, scale * .72, scale);
  drainStoneTransform.updateMatrix();
  drainStoneMesh.setMatrixAt(index, drainStoneTransform.matrix);
}
drainStoneMesh.instanceMatrix.needsUpdate = true;
props.add(drainStoneMesh);
[-3.05, 3.05].forEach(z => {
  const cleanout = new THREE.Mesh(
    new THREE.CylinderGeometry(.075, .075, .28, 10),
    anchorMetal
  );
  cleanout.position.set(7.35, .16, z);
  cleanout.castShadow = true;
  props.add(cleanout);
  const cap = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, .045, 10), craneYellow);
  cap.position.set(7.35, .32, z);
  props.add(cap);
});

const cableReel = new THREE.Group();
cableReel.position.set(8.8, 0, -3.35);
props.add(cableReel);
[-.24, .24].forEach(x => {
  const flange = new THREE.Mesh(new THREE.CylinderGeometry(.42, .42, .1, 18), craneYellow);
  flange.rotation.z = Math.PI / 2;
  flange.position.set(x, .58, 0);
  flange.castShadow = true;
  cableReel.add(flange);
});
const reelCore = new THREE.Mesh(new THREE.CylinderGeometry(.15, .15, .42, 16), darkSteel);
reelCore.rotation.z = Math.PI / 2;
reelCore.position.set(0, .58, 0);
cableReel.add(reelCore);
const coiledCable = new THREE.Mesh(
  new THREE.TorusGeometry(.26, .025, 8, 24),
  new THREE.MeshStandardMaterial({ color: 0x262b2c, roughness: .85 })
);
coiledCable.rotation.y = Math.PI / 2;
coiledCable.position.set(.31, .58, 0);
cableReel.add(coiledCable);
[-1, 1].forEach(side => {
  const leg = box(.08, .55, .1, darkSteel, side * .34, .27, 0, cableReel);
  leg.rotation.z = side * -.18;
});
box(.52, .68, .28, new THREE.MeshStandardMaterial({ color: 0x4a6570, roughness: .7 }), 8.05, .34, -3.35, props);
box(.3, .25, .02, doorHardware, 8.05, .42, -3.2, props);

// The framing worker stays inside the slab and works along the front wall.
const worker = new THREE.Group();
const workerHome = V(.17, 0, 1.4);
const workerWork = V(.17, 0, 3.2);
worker.position.copy(workerHome);
worker.scale.setScalar(1.1);
scene.add(worker);
const workwear = new THREE.MeshStandardMaterial({ color: 0xe7a91b, roughness: .8 });
const workwearTrim = new THREE.MeshStandardMaterial({ color: 0xf3e5b3, roughness: .7 });
const workPants = new THREE.MeshStandardMaterial({ color: 0x343b43, roughness: .9 });
const skin = new THREE.MeshStandardMaterial({ color: 0xb87951, roughness: .8 });
const hardhat = new THREE.MeshStandardMaterial({ color: 0xf0b51b, roughness: .55 });
const bootMat = new THREE.MeshStandardMaterial({ color: 0x292522, roughness: .9 });
const gloveMat = new THREE.MeshStandardMaterial({ color: 0x343a3b, roughness: .92 });
const toolPouchMat = new THREE.MeshStandardMaterial({ color: 0x5d4935, roughness: .9 });
const safetyFrame = new THREE.MeshStandardMaterial({ color: 0x353d40, metalness: .28, roughness: .42 });
const safetyLens = new THREE.MeshStandardMaterial({
  color: 0x9eb7bc,
  metalness: .12,
  roughness: .24,
  transparent: true,
  opacity: .62
});
const helmetLampMat = new THREE.MeshStandardMaterial({
  color: 0xffe6a8,
  emissive: 0xffb94d,
  emissiveIntensity: .35,
  roughness: .4
});
const workerBody = new THREE.Group(); worker.add(workerBody);
box(.42, .55, .25, workwear, 0, 1.12, 0, workerBody);
box(.34, .045, .27, workwearTrim, 0, 1.17, .135, workerBody);
box(.34, .045, .27, workwearTrim, 0, 1.02, .135, workerBody);
[-.12, .12].forEach(x => box(.035, .46, .018, workwearTrim, x, 1.12, .142, workerBody));
between(V(-.14, 1.34, -.14), V(.14, 1.08, -.14), .035, .022, workwearTrim, workerBody);
between(V(.14, 1.34, -.14), V(-.14, 1.08, -.14), .035, .022, workwearTrim, workerBody);
box(.46, .065, .29, darkSteel, 0, .82, 0, workerBody);
box(.13, .16, .08, toolPouchMat, -.16, .83, .17, workerBody);
box(.12, .12, .08, toolPouchMat, .15, .83, .17, workerBody);
const legPivots = [];
[-1, 1].forEach(side => {
  const leg = new THREE.Group();
  leg.position.set(side * .12, .84, 0); workerBody.add(leg); legPivots.push(leg);
  const trousers = new THREE.Mesh(new THREE.BoxGeometry(.12, .58, .2), workPants);
  trousers.position.y = -.29; trousers.castShadow = true; leg.add(trousers);
  const boot = new THREE.Mesh(new THREE.BoxGeometry(.16, .12, .28), bootMat);
  boot.position.set(0, -.7, .045); boot.castShadow = true; leg.add(boot);
  box(.17, .035, .3, darkSteel, 0, -.77, .045, leg);
  box(.18, .13, .045, toolPouchMat, 0, -.4, .12, leg);
  box(.15, .045, .09, darkSteel, 0, -.68, .16, leg);
});
const headPivot = new THREE.Group();
headPivot.position.set(0, 1.55, 0); workerBody.add(headPivot);
const workerHead = new THREE.Mesh(new THREE.SphereGeometry(.14, 16, 12), skin);
workerHead.castShadow = true; headPivot.add(workerHead);
[-1, 1].forEach(side => {
  box(.11, .075, .025, safetyFrame, side * .058, .005, .125, headPivot);
  box(.085, .05, .012, safetyLens, side * .058, .005, .143, headPivot);
});
box(.035, .025, .025, safetyFrame, 0, .005, .137, headPivot);
between(V(-.11, .005, .12), V(-.16, .005, -.015), .018, .018, safetyFrame, headPivot);
between(V(.11, .005, .12), V(.16, .005, -.015), .018, .018, safetyFrame, headPivot);
const helmetDome = new THREE.Mesh(new THREE.SphereGeometry(.18, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), hardhat);
helmetDome.position.y = .08; helmetDome.castShadow = true; headPivot.add(helmetDome);
box(.38, .035, .25, hardhat, 0, .06, .015, headPivot);
box(.24, .025, .025, workwearTrim, 0, .15, .08, headPivot);
box(.1, .055, .045, helmetLampMat, 0, .13, .18, headPivot);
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
  const hand = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), gloveMat);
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
const hammer = new THREE.Group();
hammer.position.set(0, -.31, .035);
elbowPivots[1].add(hammer);
const hammerHandle = new THREE.Mesh(new THREE.BoxGeometry(.045, .25, .045), woodMats[0]);
hammerHandle.position.y = .07;
hammerHandle.castShadow = true;
hammer.add(hammerHandle);
box(.23, .075, .085, darkSteel, .04, .21, 0, hammer);
const chalkMark = new THREE.Mesh(new THREE.BoxGeometry(.035, .09, .012), workwearTrim);
chalkMark.position.set(.47, 1.55, 3.44); chalkMark.visible = false; scene.add(chalkMark);

const extraWorkers = [];
const createWorker = ({ role, vestColor, hardhatColor, pantsColor, home, scale = 1 }) => {
  const workerGroup = new THREE.Group();
  workerGroup.position.copy(home);
  workerGroup.scale.setScalar(scale);
  scene.add(workerGroup);

  const vest = new THREE.MeshStandardMaterial({ color: vestColor, roughness: .75 });
  const pants = new THREE.MeshStandardMaterial({ color: pantsColor, roughness: .9 });
  const skinMat = new THREE.MeshStandardMaterial({ color: role === 'supervisor' ? 0xc58a62 : 0x9c6648, roughness: .8 });
  const helmet = new THREE.MeshStandardMaterial({ color: hardhatColor, roughness: .55 });
  const boots = new THREE.MeshStandardMaterial({ color: 0x25221f, roughness: .9 });

  const body = new THREE.Group(); workerGroup.add(body);
  box(.44, .58, .26, vest, 0, 1.12, 0, body);
  box(.36, .045, .28, workwearTrim, 0, 1.17, .135, body);
  box(.36, .045, .28, workwearTrim, 0, 1.02, .135, body);
  between(V(-.14, 1.34, -.14), V(.14, 1.08, -.14), .035, .022, workwearTrim, body);
  between(V(.14, 1.34, -.14), V(-.14, 1.08, -.14), .035, .022, workwearTrim, body);

  const legs = [];
  [-1, 1].forEach(side => {
    const leg = new THREE.Group();
    leg.position.set(side * .13, .84, 0);
    body.add(leg);
    legs.push(leg);
    const trouser = new THREE.Mesh(new THREE.BoxGeometry(.13, .58, .21), pants);
    trouser.position.y = -.29; trouser.castShadow = true; leg.add(trouser);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(.17, .12, .29), boots);
    boot.position.set(0, -.7, .045); boot.castShadow = true; leg.add(boot);
    box(.18, .035, .31, darkSteel, 0, -.77, .045, leg);
    box(.19, .13, .045, toolPouchMat, 0, -.4, .12, leg);
    box(.16, .045, .09, darkSteel, 0, -.68, .17, leg);
  });

  const head = new THREE.Group();
  head.position.set(0, 1.55, 0); body.add(head);
  const face = new THREE.Mesh(new THREE.SphereGeometry(.14, 14, 10), skinMat);
  face.castShadow = true; head.add(face);
  [-1, 1].forEach(side => {
    box(.11, .075, .025, safetyFrame, side * .058, .005, .125, head);
    box(.085, .05, .012, safetyLens, side * .058, .005, .143, head);
  });
  box(.035, .025, .025, safetyFrame, 0, .005, .137, head);
  between(V(-.11, .005, .12), V(-.16, .005, -.015), .018, .018, safetyFrame, head);
  between(V(.11, .005, .12), V(.16, .005, -.015), .018, .018, safetyFrame, head);
  const helmetDome = new THREE.Mesh(
    new THREE.SphereGeometry(.18, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2),
    helmet
  );
  helmetDome.position.y = .08; helmetDome.castShadow = true; head.add(helmetDome);
  box(.38, .035, .25, helmet, 0, .06, .015, head);
  box(.24, .025, .025, workwearTrim, 0, .15, .08, head);
  box(.1, .055, .045, helmetLampMat, 0, .13, .18, head);

  [-.12, .12].forEach(x => box(.035, .46, .018, workwearTrim, x, 1.12, .142, body));
  box(.46, .065, .29, darkSteel, 0, .82, 0, body);
  box(.13, .16, .08, toolPouchMat, -.16, .83, .17, body);
  box(.12, .12, .08, toolPouchMat, .15, .83, .17, body);
  if (role === 'supervisor') {
    box(.12, .18, .07, darkSteel, .2, 1.31, .14, body);
    box(.035, .035, .025, workwearTrim, .2, 1.35, .18, body);
  }

  const arms = [];
  [-1, 1].forEach(side => {
    const arm = new THREE.Group();
    arm.position.set(side * .26, 1.34, 0); body.add(arm); arms.push(arm);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(.065, .075, .32, 8), vest);
    upper.position.y = -.17; upper.castShadow = true; arm.add(upper);
    const glove = new THREE.Mesh(new THREE.SphereGeometry(.07, 8, 6), gloveMat);
    glove.position.set(0, -.37, .035);
    glove.castShadow = true;
    arm.add(glove);
  });

  let flashlight = null, flashlightLight = null;
  if (role === 'supervisor') {
    flashlight = new THREE.Group();
    flashlight.position.set(0, -.34, .12);
    arms[1].add(flashlight);
    const casing = new THREE.Mesh(
      new THREE.CylinderGeometry(.035, .045, .22, 8),
      darkSteel
    );
    casing.rotation.x = Math.PI / 2;
    flashlight.add(casing);
    const lens = new THREE.Mesh(
      new THREE.SphereGeometry(.038, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffe6a8 })
    );
    lens.position.z = .12;
    flashlight.add(lens);
    flashlightLight = new THREE.SpotLight(0xffe5ad, 0, 9, .34, .58, 1.6);
    flashlightLight.position.set(0, 0, .1);
    flashlightLight.target.position.set(0, -.6, 8);
    flashlight.add(flashlightLight, flashlightLight.target);
  }

  const clipboard = role === 'supervisor' ? new THREE.Group() : null;
  if (clipboard) {
    clipboard.position.set(-.2, 1.05, .28); workerGroup.add(clipboard);
    box(.32, .4, .035, woodMats[1], 0, 0, 0, clipboard);
    box(.16, .012, .004, darkSteel, 0, .05, .021, clipboard);
  }

  const load = role === 'material' ? new THREE.Group() : null;
  if (load) {
    load.position.set(.02, 1.15, .48); workerGroup.add(load);
    box(.62, .08, .24, woodMats[0], 0, 0, 0, load);
    box(.62, .075, .22, woodMats[1], 0, .09, 0, load);
    box(.62, .075, .22, woodMats[0], 0, .18, 0, load);
    const loadBand = new THREE.MeshStandardMaterial({ color: 0xd65a31, roughness: .8 });
    [-.22, .22].forEach(x => box(.035, .28, .26, loadBand, x, .09, 0, load));
  }

  const record = {
    role,
    group: workerGroup,
    body,
    head,
    arms,
    legs,
    clipboard,
    load,
    flashlight,
    flashlightLight,
    home
  };
  extraWorkers.push(record);
  return record;
};

createWorker({
  role: 'supervisor',
  vestColor: 0xf2eee2,
  hardhatColor: 0xf0b51b,
  pantsColor: 0x30383e,
  home: V(-4.2, 0, 2.2),
  scale: 1.15
});
const materialHome = V(-8.8, 0, 4.8);
const materialApproach = V(-.05, .26, 4.55);
const materialDrop = V(3.2, SLAB_H - .02, 1.4);
const materialApproachProgress = .66;
createWorker({
  role: 'material',
  vestColor: 0xd98227,
  hardhatColor: 0xe0dfd3,
  pantsColor: 0x26313a,
  home: materialHome,
  scale: 1.1
});
const shelterCrew = [
  {
    role: 'framing',
    group: worker,
    body: workerBody,
    head: headPivot,
    arms: armPivots,
    legs: legPivots,
    elbows: elbowPivots,
    clipboard,
    tools: workerTool,
    hammer
  },
  ...extraWorkers.map(record => ({
    role: record.role,
    group: record.group,
    body: record.body,
    head: record.head,
    arms: record.arms,
    legs: record.legs,
    clipboard: record.clipboard,
    load: record.load,
    flashlight: record.flashlight,
    flashlightLight: record.flashlightLight
  }))
].map((record, order) => ({
  ...record,
  order,
  shelter: createWorkerShelterState()
}));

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
  new THREE.MeshStandardMaterial({ color: 0x99815f, roughness: 1 }));
sand.scale.set(1.5, .52, 1.16); sand.position.set(12.6, 0, -.4); sand.receiveShadow = sand.castShadow = true;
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
[[1.6, 6.6], [3.4, 6.9], [5.2, 6.7], [-1, 6.8], [-3.6, 9.3], [3.6, 9.3]].forEach(([x, z]) => {
  const c = new THREE.Group(); c.position.set(x, 0, z); props.add(c);
  box(.36, .03, .36, darkSteel, 0, .015, 0, c);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(.14, .6, 16), coneMat); cone.position.y = .33; cone.castShadow = true; c.add(cone);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(.075, .095, .1, 16), bandMat); band.position.y = .38; c.add(band);
});
// portable toilet + site office
const loo = box(1.15, 2.3, 1.15, new THREE.MeshStandardMaterial({ color: 0x2f6fb0, roughness: .6 }), -12.5, 1.15, -6.5, props);
box(1.25, .12, 1.25, bandMat, 0, 1.2, 0, loo);
const office = new THREE.Group();
office.position.set(-14, 1.3, -1);
office.rotation.y = Math.PI / 2;
props.add(office);
const officeWallMaterial = new THREE.MeshStandardMaterial({ color: 0x2f4a3a, roughness: .7 });
const officeRoofMaterial = new THREE.MeshStandardMaterial({ color: 0x26342c, roughness: .82 });
// Build the front wall around a real doorway so the open door reveals an entrance.
box(6, 2.6, .04, officeWallMaterial, 0, 0, -1.18, office);
box(.04, 2.6, 2.4, officeWallMaterial, -2.98, 0, 0, office);
box(.04, 2.6, 2.4, officeWallMaterial, 2.98, 0, 0, office);
box(6, .12, 2.4, officeRoofMaterial, 0, 1.3, 0, office);
box(6, .12, 2.4, darkSteel, 0, -1.25, 0, office);
box(.95, 2.6, .04, officeWallMaterial, -2.525, 0, 1.18, office);
box(1.65, 2.6, .04, officeWallMaterial, -.325, 0, 1.18, office);
box(1.1, 2.6, .04, officeWallMaterial, 2.45, 0, 1.18, office);
box(.9, .6, .04, officeWallMaterial, -1.6, 1, 1.18, office);
box(1.4, 1.1, .04, officeWallMaterial, 1.2, -.75, 1.18, office);
box(1.4, .5, .04, officeWallMaterial, 1.2, 1.05, 1.18, office);
const siteFill = new THREE.DirectionalLight(0xd7e1ed, 0);
siteFill.position.set(12, 25, 7);
scene.add(siteFill);
const siteSpots = [{ light: siteFill, intensity: 1.32 }];
const emissiveMaterials = [];
const officeWindowMaterial = new THREE.MeshStandardMaterial({
  color: 0x80563b,
  emissive: 0xffa35c,
  emissiveIntensity: 0,
  roughness: .45
});
emissiveMaterials.push({ material: officeWindowMaterial, intensity: 1.1 });
box(1.4, 1, .04, officeWindowMaterial, 1.2, .3, 1.22, office);
const officeDoorPivot = new THREE.Group();
officeDoorPivot.position.set(-2.05, -.3, 1.22);
office.add(officeDoorPivot);
box(.9, 2, .04, darkSteel, .45, 0, 0, officeDoorPivot);
box(.035, .12, .035, doorHardware, .73, -.05, .035, officeDoorPivot);
let officeDoorOpen = 0;
const officeSilhouette = new THREE.Group();
officeSilhouette.position.set(1.2, .3, 1.245);
const silhouetteMaterial = new THREE.MeshBasicMaterial({ color: 0x3e3028 });
const silhouetteBody = new THREE.Mesh(new THREE.BoxGeometry(.18, .42, .035), silhouetteMaterial);
silhouetteBody.position.y = -.04;
const silhouetteHead = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), silhouetteMaterial);
silhouetteHead.position.y = .22;
officeSilhouette.add(silhouetteBody, silhouetteHead);
officeSilhouette.visible = false;
office.add(officeSilhouette);

const christmasTree = new THREE.Group();
christmasTree.position.set(-13.6, 0, 3.4);
christmasTree.visible = false;
props.add(christmasTree);
const christmasTrunk = new THREE.Mesh(
  new THREE.CylinderGeometry(.13, .17, .55, 8),
  new THREE.MeshStandardMaterial({ color: 0x68472c, roughness: .95 })
);
christmasTrunk.position.y = .275;
christmasTrunk.castShadow = true;
christmasTree.add(christmasTrunk);
const christmasFoliageGeometry = new THREE.ConeGeometry(1, 1, 12);
const christmasFoliageLayers = [
  { radius: .92, height: 1.7, base: .35, color: 0x173b2c },
  { radius: .72, height: 1.45, base: 1.15, color: 0x204832 },
  { radius: .5, height: 1.25, base: 2.0, color: 0x2a5539 }
];
christmasFoliageLayers.forEach(({ radius, height, base, color }) => {
  const foliage = new THREE.Mesh(
    christmasFoliageGeometry,
    new THREE.MeshStandardMaterial({ color, emissive: 0x07190d, emissiveIntensity: .45, roughness: .88 })
  );
  foliage.position.y = base + height / 2;
  foliage.scale.set(radius, height, radius);
  foliage.castShadow = true;
  christmasTree.add(foliage);
});
const christmasTreeRadiusAt = y => Math.max(0, ...christmasFoliageLayers.map(layer =>
  y >= layer.base && y <= layer.base + layer.height
    ? layer.radius * (1 - (y - layer.base) / layer.height)
    : 0
));
const christmasLightMaterial = new THREE.MeshStandardMaterial({
  color: 0xffe6be,
  emissive: 0xffbb60,
  emissiveIntensity: 2.2,
  roughness: .3
});
const christmasLightGeometry = new THREE.SphereGeometry(.065, 8, 6);
const christmasLightCount = 21;
const christmasLights = new THREE.InstancedMesh(
  christmasLightGeometry,
  christmasLightMaterial,
  christmasLightCount
);
const christmasLightTransform = new THREE.Object3D();
const christmasLightPoints = [];
for (let index = 0; index < christmasLightCount; index++) {
  const progress = index / (christmasLightCount - 1);
  const y = .55 + progress * 2.45;
  const radius = christmasTreeRadiusAt(y) + .025;
  const angle = progress * Math.PI * 6;
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;
  christmasLightTransform.position.set(x, y, z);
  christmasLightTransform.updateMatrix();
  christmasLights.setMatrixAt(index, christmasLightTransform.matrix);
  christmasLightPoints.push(V(x, y, z));
}
christmasLights.instanceMatrix.needsUpdate = true;
christmasTree.add(christmasLights);
const christmasString = new THREE.Line(
  new THREE.BufferGeometry().setFromPoints(christmasLightPoints),
  new THREE.LineBasicMaterial({ color: 0xd7b26a, transparent: true, opacity: .62 })
);
christmasTree.add(christmasString);
const christmasOrnamentGeometry = new THREE.SphereGeometry(.09, 8, 6);
const christmasOrnaments = [
  { y: .9, angle: .5, color: 0xa82e26 },
  { y: 1.25, angle: 2.5, color: 0xd2a13c },
  { y: 1.65, angle: 4.5, color: 0xa82e26 },
  { y: 2.0, angle: 1.5, color: 0xd2a13c },
  { y: 2.32, angle: 3.5, color: 0xa82e26 },
  { y: 2.58, angle: 5.3, color: 0xd2a13c }
];
christmasOrnaments.forEach(({ y, angle, color }) => {
  const radius = Math.max(.02, christmasTreeRadiusAt(y) - .025);
  const ornament = new THREE.Mesh(
    christmasOrnamentGeometry,
    new THREE.MeshStandardMaterial({ color, metalness: .28, roughness: .38 })
  );
  ornament.position.set(Math.sin(angle) * radius, y, Math.cos(angle) * radius);
  christmasTree.add(ornament);
});
const christmasStar = new THREE.Mesh(
  new THREE.OctahedronGeometry(.17),
  new THREE.MeshStandardMaterial({
    color: 0xffd36b,
    emissive: 0xffb52e,
    emissiveIntensity: 1.2,
    metalness: .35,
    roughness: .32
  })
);
christmasStar.position.y = 3.35;
christmasTree.add(christmasStar);
const christmasGlow = new THREE.PointLight(0xffb364, 0, 4.8, 2);
christmasGlow.position.set(0, 1.75, .4);
christmasTree.add(christmasGlow);
const updateChristmasTree = (snapshot, time, nightMix) => {
  const inSeason = isChristmasSeason(snapshot?.formattedDate);
  christmasTree.visible = inSeason;
  if (inSeason) {
    const shimmer = reduceMotion ? 0 : Math.sin(time * .55) * .08;
    christmasLightMaterial.emissiveIntensity = 1.35 + nightMix * .85 + shimmer;
    christmasGlow.intensity = nightMix * 3.5;
  }
};

const officeLight = new THREE.PointLight(0xffc98d, 0, 14, 2);
officeLight.position.set(-14, 2.1, .2);
siteSpots.push({ light: officeLight, intensity: 6 });
scene.add(officeLight);

// Temporary site fencing keeps a clear, vehicle-width entrance to the work area.
const fenceBaseMaterial = new THREE.MeshStandardMaterial({ color: 0x6b6b6b, roughness: .9 });
function fence(x1, z1, x2, z2) {
  const L = Math.hypot(x2 - x1, z2 - z1), n = Math.round(L / 3.5);
  const ang = -Math.atan2(z2 - z1, x2 - x1);
  const t = fenceTex.clone(); t.needsUpdate = true; t.repeat.set(n * 3, 2);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(L, 2),
    new THREE.MeshStandardMaterial({ map: t, alphaTest: .5, transparent: true, side: THREE.DoubleSide, metalness: .5, roughness: .5 }));
  mesh.position.set((x1 + x2) / 2, 1.1, (z1 + z2) / 2); mesh.rotation.y = ang; mesh.castShadow = true;
  props.add(mesh);
  between(V(x1, .18, z1), V(x2, .18, z2), .045, .045, galv, props);
  between(V(x1, 2.02, z1), V(x2, 2.02, z2), .045, .045, galv, props);
  for (let i = 0; i <= n; i++) {
    const x = x1 + (x2 - x1) * i / n, z = z1 + (z2 - z1) * i / n;
    box(.05, 2.1, .05, galv, x, 1.1, z, props);
    box(.6, .15, .22, fenceBaseMaterial, x, .075, z, props).rotation.y = ang;
  }
}
fence(-17, -12, 17, -12);
fence(-17, -12, -17, 9);
fence(17, -12, 17, 9);
fence(-17, 9, -7.5, 9);
fence(7.5, 9, 17, 9);

const accessSignTexture = makeTex(512, (g, s) => {
  g.fillStyle = '#c1b393';
  g.fillRect(0, 0, s, s);
  g.strokeStyle = '#252b2e';
  g.lineWidth = 18;
  g.strokeRect(10, 10, s - 20, s - 20);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#252b2e';
  g.font = '700 58px system-ui, sans-serif';
  g.fillText('SITE ACCESS', s / 2, s * .43);
  g.font = '600 34px system-ui, sans-serif';
  g.fillText('PPE REQUIRED', s / 2, s * .72);
});
const accessSignX = 8.7;
box(1.76, .9, .14, darkSteel, accessSignX, 1.45, 9.02, props);
const accessSign = new THREE.Mesh(
  new THREE.PlaneGeometry(1.62, .79),
  new THREE.MeshStandardMaterial({ map: accessSignTexture, roughness: .8 })
);
accessSign.position.set(accessSignX, 1.45, 9.1);
accessSign.castShadow = true;
props.add(accessSign);

const accessRoadTexture = makeTex(256, (g, s) => {
  g.fillStyle = '#655747';
  g.fillRect(0, 0, s, s);
  speckle(g, s, 4200, ['#42392f', '#9c896d', '#b6a181'], 1, 4, .08, .22);
});
const accessRoad = new THREE.Mesh(
  new THREE.PlaneGeometry(7.2, 15),
  new THREE.MeshStandardMaterial({ map: accessRoadTexture, roughness: 1 })
);
accessRoad.rotation.x = -Math.PI / 2;
accessRoad.position.set(0, .025, 16.5);
accessRoad.receiveShadow = true;
props.add(accessRoad);
const wheelTrackMaterial = new THREE.MeshStandardMaterial({
  color: 0x342e27,
  roughness: 1,
  transparent: true,
  opacity: .2,
  depthWrite: false
});
[-1.2, 1.2].forEach(x => {
  const track = new THREE.Mesh(new THREE.PlaneGeometry(.3, 13.8), wheelTrackMaterial);
  track.rotation.x = -Math.PI / 2;
  track.position.set(x, .033, 16.5);
  props.add(track);
});

// A small safety pennant catches the same weather-driven wind as the vegetation.
{
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(.035, .045, 3.2, 8), galv);
  pole.position.set(-16.4, 1.6, 8.2);
  pole.castShadow = false;
  props.add(pole);
  const flagGeometry = new THREE.PlaneGeometry(1.05, .58, 8, 3);
  flagGeometry.translate(.525, 0, 0);
  const flag = new THREE.Mesh(
    flagGeometry,
    new THREE.MeshStandardMaterial({
      color: 0xd4af70,
      roughness: .85,
      side: THREE.DoubleSide
    })
  );
  flag.position.set(-16.38, 2.92, 8.2);
  flag.castShadow = false;
  props.add(flag);
  windTargets.push({
    type: 'cloth',
    mesh: flag,
    basePositions: new Float32Array(flagGeometry.attributes.position.array),
    phase: random() * Math.PI * 2,
    strength: 1.5
  });
}

// work light tower
{
  const wl = new THREE.Group(); wl.position.set(-4.5, 0, 8.5); props.add(wl);
  box(1.2, .5, .8, new THREE.MeshStandardMaterial({ color: 0xe8c22a, roughness: .6 }), 0, .45, 0, wl);
  box(.08, 4, .08, darkSteel, 0, 2.6, 0, wl);
  const head = box(1.2, .35, .15, darkSteel, 0, 4.6, 0, wl);
  head.rotation.x = -.5; head.rotation.y = .5;
  const lampMaterial = new THREE.MeshStandardMaterial({
    color: 0xfff3d6,
    emissive: 0xfff0cc,
    emissiveIntensity: 0
  });
  emissiveMaterials.push({ material: lampMaterial, intensity: 3.5 });
  box(.48, .27, .02, lampMaterial, -.27, 0, -.08, head);
  box(.48, .27, .02, lampMaterial, .27, 0, -.08, head);
  const spot = new THREE.SpotLight(0xffeccc, 0, 30, .65, .7, 1.6);
  spot.position.set(-4.5, 4.6, 8.5); spot.target.position.set(0, 1.5, 0);
  const spotSecondary = new THREE.SpotLight(0xffeccc, 0, 30, .58, .75, 1.6);
  spotSecondary.position.set(-4.1, 5.5, 8.5);
  spotSecondary.target.position.set(4, 3.5, -1);
  siteSpots.push({ light: spot, intensity: 86 }, { light: spotSecondary, intensity: 80 });
  scene.add(spot, spot.target, spotSecondary, spotSecondary.target);
}

// Night patrol vehicle follows the clear road in front of the building.
const patrolVehicle = new THREE.Group();
patrolVehicle.position.z = 11.4;
patrolVehicle.visible = false;
props.add(patrolVehicle);
const vehicleBodyMaterial = new THREE.MeshStandardMaterial({
  color: 0x44545b,
  roughness: .68,
  metalness: .12
});
const vehicleGlassMaterial = new THREE.MeshStandardMaterial({
  color: 0x182a32,
  roughness: .35,
  metalness: .18
});
const vehicleWheelMaterial = new THREE.MeshStandardMaterial({ color: 0x202326, roughness: .9 });
const vehicleBody = new THREE.Mesh(new THREE.BoxGeometry(2.7, .62, 1.35), vehicleBodyMaterial);
vehicleBody.position.y = .55;
const vehicleCab = new THREE.Mesh(new THREE.BoxGeometry(1.25, .6, 1.14), vehicleGlassMaterial);
vehicleCab.position.set(-.12, 1.13, 0);
patrolVehicle.add(vehicleBody, vehicleCab);
vehicleBody.castShadow = vehicleCab.castShadow = false;
for (const x of [-.85, .85]) {
  for (const z of [-.57, .57]) {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(.27, .27, .12, 12), vehicleWheelMaterial);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(x, .29, z);
    wheel.castShadow = false;
    patrolVehicle.add(wheel);
  }
}
const headlightGroup = new THREE.Group();
patrolVehicle.add(headlightGroup);
const headlightMaterial = new THREE.MeshBasicMaterial({ color: 0xffe8b3 });
for (const z of [-.47, .47]) {
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(.09, 8, 6), headlightMaterial);
  lamp.position.set(1.34, .58, z);
  headlightGroup.add(lamp);
}
const tailLightMaterial = new THREE.MeshBasicMaterial({ color: 0xb52d27 });
for (const z of [-.47, .47]) {
  const lamp = new THREE.Mesh(new THREE.BoxGeometry(.07, .16, .22), tailLightMaterial);
  lamp.position.set(-1.36, .58, z);
  patrolVehicle.add(lamp);
}
const vehicleHeadlight = new THREE.SpotLight(0xffe7b7, 0, 22, .32, .62, 1.4);
vehicleHeadlight.position.set(1.35, .58, 0);
vehicleHeadlight.target.position.set(10, .15, 0);
patrolVehicle.add(vehicleHeadlight, vehicleHeadlight.target);

const nightAtmosphere = new THREE.Group();
scene.add(nightAtmosphere);
function createNightMotes(count, color, size, origin, withIndividualGlow = false) {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const particles = [];
  for (let i = 0; i < count; i++) {
    const center = origin(i);
    const particle = {
      x: center.x,
      y: center.y,
      z: center.z,
      radius: center.radius,
      phase: random() * Math.PI * 2,
      speed: rnd(.55, 1.45),
      pulse: rnd(1.3, 2.4)
    };
    particles.push(particle);
    positions[i * 3] = particle.x;
    positions[i * 3 + 1] = particle.y;
    positions[i * 3 + 2] = particle.z;
    colors[i * 3] = withIndividualGlow ? .05 : 1;
    colors[i * 3 + 1] = withIndividualGlow ? .04 : 1;
    colors[i * 3 + 2] = withIndividualGlow ? .015 : 1;
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  if (withIndividualGlow) geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const material = new THREE.PointsMaterial({
    color: withIndividualGlow ? 0xffffff : color,
    size,
    sizeAttenuation: true,
    vertexColors: withIndividualGlow,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  nightAtmosphere.add(points);
  return { points, particles, positions, colors, material };
}
const fireflies = createNightMotes(10, 0xffd77e, .18, index => ({
  x: 9.5 + (index % 5) * 1.3,
  y: .45 + random() * 1.1,
  z: 5.2 + Math.floor(index / 5) * 2.4,
  radius: .25 + random() * .28
}), true);
const floodlightInsects = createNightMotes(8, 0xffedc4, .1, () => ({
  x: -4.5 + (random() - .5) * 1.7,
  y: 4.7 + random() * 1.2,
  z: 8.5 + (random() - .5) * 1.4,
  radius: .15 + random() * .3
}));

/* ------------------------------------------------------------------ */
/*  Camera framing, interaction, resize                                */
/* ------------------------------------------------------------------ */
const freeOrbit = {
  azimuth: .72,
  targetAzimuth: .72,
  elevation: .28,
  targetElevation: .28,
  distance: 42,
  targetDistance: 42,
  pointers: new Map(),
  pinchDistance: null,
  dragging: false,
  initialized: false,
  maxDistance: 90
};
let cameraMode = 'overview', viewMode = 'construction';
let manualOrbitActive = false, overviewAmbientOffset = 0;
let touchOrbitEnabled = false;
const canOrbit = () => cameraMode === 'overview' || cameraMode === 'free';
const syncOrbitInput = () => {
  canvas.style.touchAction = canOrbit() && touchOrbitEnabled ? 'none' : '';
  canvas.style.cursor = canOrbit() ? 'grab' : '';
};
const pointerDistance = pointers => {
  const [first, second] = [...pointers.values()];
  return first && second ? Math.hypot(first.x - second.x, first.y - second.y) : null;
};
const stopOrbitGesture = () => {
  freeOrbit.pointers.clear();
  freeOrbit.pinchDistance = null;
  freeOrbit.dragging = false;
};
canvas.addEventListener('pointerdown', event => {
  if (!canOrbit() || event.button !== 0 || freeOrbit.pointers.size >= 2) return;
  if (event.pointerType === 'touch' && !touchOrbitEnabled) return;
  if (cameraMode === 'overview') activateOverviewOrbit();
  else initializeFreeOrbitFromCurrentView(false);
  event.preventDefault();
  freeOrbit.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  freeOrbit.dragging = freeOrbit.pointers.size === 1;
  freeOrbit.pinchDistance = pointerDistance(freeOrbit.pointers);
  canvas.setPointerCapture(event.pointerId);
  canvas.style.cursor = freeOrbit.dragging ? 'grabbing' : 'grab';
});
canvas.addEventListener('pointermove', event => {
  if (!['overview', 'free'].includes(cameraMode)) return;
  const previous = freeOrbit.pointers.get(event.pointerId);
  if (!previous) return;

  freeOrbit.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (freeOrbit.pointers.size === 2) {
    const distance = pointerDistance(freeOrbit.pointers);
    if (distance > 0 && freeOrbit.pinchDistance > 0) {
      freeOrbit.targetDistance = scaleCameraOrbitDistance(
        freeOrbit.targetDistance,
        freeOrbit.pinchDistance / distance,
        FREE_ORBIT_MIN_DISTANCE,
        freeOrbit.maxDistance
      );
    }
    freeOrbit.pinchDistance = distance;
  } else if (freeOrbit.dragging) {
    const angles = rotateCameraOrbit(
      freeOrbit.targetAzimuth,
      freeOrbit.targetElevation,
      event.clientX - previous.x,
      event.clientY - previous.y,
      innerHeight
    );
    freeOrbit.targetAzimuth = angles.azimuth;
    freeOrbit.targetElevation = angles.elevation;
  }

  if (reduceMotion) {
    freeOrbit.azimuth = freeOrbit.targetAzimuth;
    freeOrbit.elevation = freeOrbit.targetElevation;
    freeOrbit.distance = freeOrbit.targetDistance;
    renderNow();
  }
});
const finishOrbitPointer = event => {
  if (!freeOrbit.pointers.has(event.pointerId)) return;
  freeOrbit.pointers.delete(event.pointerId);
  freeOrbit.dragging = freeOrbit.pointers.size === 1;
  freeOrbit.pinchDistance = pointerDistance(freeOrbit.pointers);
  canvas.style.cursor = ['overview', 'free'].includes(cameraMode)
    ? freeOrbit.dragging ? 'grabbing' : 'grab'
    : '';
};
canvas.addEventListener('pointerup', finishOrbitPointer);
canvas.addEventListener('pointercancel', finishOrbitPointer);
canvas.addEventListener('lostpointercapture', finishOrbitPointer);
canvas.addEventListener('wheel', event => {
  if (!['overview', 'free'].includes(cameraMode)) return;
  if (cameraMode === 'overview') activateOverviewOrbit();
  else initializeFreeOrbitFromCurrentView(false);
  event.preventDefault();
  const deltaScale = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
  freeOrbit.targetDistance = scaleCameraOrbitDistance(
    freeOrbit.targetDistance,
    Math.exp(event.deltaY * deltaScale * .001),
    FREE_ORBIT_MIN_DISTANCE,
    freeOrbit.maxDistance
  );
  if (reduceMotion) {
    freeOrbit.distance = freeOrbit.targetDistance;
    renderNow();
  }
}, { passive: false });

let portrait = false, radius = 42, radiusTarget = 42, cameraFramed = false;
const sceneSafeSpan = aspect => {
  const progress = Math.max(0, Math.min(1, (aspect - 1.15) / .25));
  const eased = progress * progress * (3 - 2 * progress);
  return 34 + eased * 11;
};
function resize() {
  const w = innerWidth, h = innerHeight, aspect = w / h;
  portrait = aspect < 1.2;
  renderer.setSize(w, h);
  camera.aspect = aspect;
  camera.fov = 56;
  camera.setViewOffset(w, h, portrait ? w * .08 : -w * .155, portrait ? h * .22 : h * .076, w, h);
  const halfFovTangent = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const viewDistance = Math.max(
    sceneSafeSpan(aspect) / (2 * aspect * halfFovTangent),
    (portrait ? 29.5 : 27.5) / (2 * halfFovTangent)
  );
  radiusTarget = Math.sqrt(Math.max(1, viewDistance * viewDistance - 12 * 12));
  if (!cameraFramed) radius = radiusTarget;
  freeOrbit.maxDistance = Math.max(90, Math.sqrt(radiusTarget * radiusTarget + 12 * 12) * 2.4);
  if (freeOrbit.initialized) {
    freeOrbit.targetDistance = scaleCameraOrbitDistance(
      freeOrbit.targetDistance,
      1,
      FREE_ORBIT_MIN_DISTANCE,
      freeOrbit.maxDistance
    );
    freeOrbit.distance = scaleCameraOrbitDistance(
      freeOrbit.distance,
      1,
      FREE_ORBIT_MIN_DISTANCE,
      freeOrbit.maxDistance
    );
  }
  camera.updateProjectionMatrix();
  if (reduceMotion && !document.hidden) renderer.render(scene, camera);
}
addEventListener('resize', resize);
resize();

/* ------------------------------------------------------------------ */
/*  Loop                                                               */
/* ------------------------------------------------------------------ */
const target = V(.5, 8.5, 0);
const smoothBetween = (a, b, value) => {
  const p = Math.min(Math.max((value - a) / (b - a), 0), 1);
  return p * p * (3 - 2 * p);
};
const blend = (a, b, amount) => a + (b - a) * amount;

const cameraModes = {
  ground: { position: V(12, 10, 26), target: V(1, 5, 0) },
  aerial: { position: V(8, 27, 34), target: V(2, 7.5, 0) },
  detail: { position: V(15, 9, 16), target: V(0, 4.2, 0) },
  'tour-foundation': { position: V(11, 9, 19), target: V(0, 2.2, 1) },
  'tour-walls': { position: V(5, 9, 23), target: V(0, 3.1, 0) },
  'tour-scaffolding': { position: V(19, 11, 11), target: V(3, 4, 0) },
  'tour-roof': { position: V(12, 16, 19), target: V(-1.7, 6.4, 0) }
};
const overviewTarget = V(.5, 7.8, 0);
const overviewPosition = V(0, 0, 0);
const initializeFreeOrbitFromCurrentView = preserveAmbient => {
  if (freeOrbit.initialized) return;
  const offsetX = camera.position.x - target.x;
  const offsetY = camera.position.y - target.y;
  const offsetZ = camera.position.z - target.z;
  const currentDistance = Math.hypot(offsetX, offsetY, offsetZ);
  const hasFramedView = cameraFramed && currentDistance > FREE_ORBIT_MIN_DISTANCE;
  const distance = hasFramedView ? currentDistance : Math.sqrt(radius * radius + 12 * 12);
  const ambientOffset = preserveAmbient ? overviewAmbientOffset : 0;
  freeOrbit.azimuth = hasFramedView
    ? Math.atan2(offsetX, offsetZ) - ambientOffset
    : .72 - ambientOffset;
  freeOrbit.elevation = hasFramedView
    ? Math.asin(Math.max(-1, Math.min(1, offsetY / distance)))
    : Math.atan2(12, radius);
  freeOrbit.elevation = Math.max(
    FREE_ORBIT_MIN_ELEVATION,
    Math.min(FREE_ORBIT_MAX_ELEVATION, freeOrbit.elevation)
  );
  freeOrbit.targetAzimuth = freeOrbit.azimuth;
  freeOrbit.targetElevation = freeOrbit.elevation;
  freeOrbit.distance = distance;
  freeOrbit.targetDistance = distance;
  freeOrbit.maxDistance = Math.max(90, Math.sqrt(radiusTarget * radiusTarget + 12 * 12) * 2.4);
  freeOrbit.initialized = true;
};
const activateOverviewOrbit = () => {
  if (cameraMode !== 'overview') return;
  initializeFreeOrbitFromCurrentView(true);
  manualOrbitActive = true;
};
const updateFreeOrbitCamera = (delta, ambientOffset = 0) => {
  const orbitBlend = reduceMotion ? 1 : 1 - Math.exp(-delta * 9);
  freeOrbit.azimuth += (freeOrbit.targetAzimuth - freeOrbit.azimuth) * orbitBlend;
  freeOrbit.elevation += (freeOrbit.targetElevation - freeOrbit.elevation) * orbitBlend;
  freeOrbit.distance += (freeOrbit.targetDistance - freeOrbit.distance) * orbitBlend;
  target.lerp(overviewTarget, reduceMotion ? 1 : 1 - Math.exp(-delta * 1.8));
  const azimuth = freeOrbit.azimuth + ambientOffset;
  camera.position.set(
    target.x + Math.sin(azimuth) * Math.cos(freeOrbit.elevation) * freeOrbit.distance,
    target.y + Math.sin(freeOrbit.elevation) * freeOrbit.distance,
    target.z + Math.cos(azimuth) * Math.cos(freeOrbit.elevation) * freeOrbit.distance
  );
  camera.lookAt(target);
};
const blueprintMaterials = [];
let currentWorkerTask = 'reviewing the plans';
let currentCraneTask = 'waiting';
let currentSupervisorTask = 'checking the work';
let currentMaterialTask = 'holding for dispatch';
const grid = new THREE.GridHelper(16, 16, 0x4c9bd4, 0x285276);
grid.position.y = .025;
grid.visible = false;
scene.add(grid);
const sceneRoots = [sky, moon, grass, dirt, trees, trunks, grassClumps, house, scaff, crane, props, worker, ...extraWorkers.map(record => record.group), clouds, moonlight, siteFill, stars, nightAtmosphere, planningLayout, foundationPrep];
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
    [grass, dirt, trees, trunks, grassClumps, crane, props, worker, clouds, moon, moonlight, siteFill, stars, nightAtmosphere, planningLayout, foundationPrep].forEach(root => { root.visible = false; });
    extraWorkers.forEach(record => { record.group.visible = false; });
  }
  nightAtmosphere.visible = environmentalEffectsEnabled && mode === 'construction';
  rainSystem.setEnabled(environmentalEffectsEnabled && mode === 'construction');
}
const qualitySettings = {
  low: { pixelRatio: 1, size: 512 },
  medium: { pixelRatio: 1.5, size: 1024 },
  high: { pixelRatio: 2, size: 2048 }
};
let qualityName = 'medium', automaticQuality = true, slowFrameWindows = 0, fastFrameWindows = 0;
let dynamicShadowsEnabled = true;
let environmentalEffectsEnabled = true;
let ambientCameraMovement = true;
let scenePaused = false;
let lastPausedRenderAt = 0;
let lastEnvironmentSnapshot = null;
let qualityFrameCount = 0, qualitySampleAt = performance.now();
function applyQuality(name) {
  const selected = qualitySettings[name];
  if (!selected) return;
  qualityName = name;
  const mobileCap = innerWidth < 600 ? 1.25 : selected.pixelRatio;
  renderer.setPixelRatio(Math.min(devicePixelRatio, selected.pixelRatio, mobileCap));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = dynamicShadowsEnabled;
  sun.shadow.mapSize.set(selected.size, selected.size);
  sun.shadow.map?.dispose();
  sun.shadow.map = null;
  onQuality(qualityName, automaticQuality);
}
onQuality(qualityName, automaticQuality);
let elapsed = DEVELOPMENT_START_SECONDS + DEVELOPMENT_ANIMATION_DURATION_SECONDS;
// Let visitors watch the planning and foundation sequence before the scene
// settles on the framing stage. Construction remains illustrative and only
// advances during eligible daytime work.
let constructionElapsed = CINEMATIC_CONSTRUCTION_END_SECONDS;
let constructionReplayActive = false;
let constructionReplayStarted = false;
let previousConstructionWorkEligible = false;
const cranePose = { trolleyX: 5.5, cableDepth: 8, slewRotation: -2.55 };
updatePieces(constructionElapsed, false);
let lastFrameAt = performance.now(), frameRequest = 0, uiUpdateAt = 0;
let initialFrameRendered = false;
function frame(now = performance.now()) {
  const delta = Math.min(Math.max((now - lastFrameAt) / 1000, 0), .05);
  if (scenePaused && !reduceMotion && now - lastPausedRenderAt < 100) {
    frameRequest = requestAnimationFrame(frame);
    return;
  }
  if (scenePaused) lastPausedRenderAt = now;
  const environmentDelta = scenePaused ? 0 : reduceMotion ? 1 : delta;
  const animationDelta = reduceMotion || scenePaused ? 0 : delta;
  lastFrameAt = now;
  const simulationRunning = !reduceMotion && !scenePaused && !clock?.paused;
  if (simulationRunning) elapsed += delta;
  clock?.update(animationDelta, new Date());
  let environmentSnapshot = null;
  if (envController) {
    if (!scenePaused) {
      envController.update(environmentDelta);
      environmentSnapshot = envController.getSnapshot();
      lastEnvironmentSnapshot = environmentSnapshot;
    } else {
      environmentSnapshot = lastEnvironmentSnapshot ?? envController.getSnapshot();
    }
    dayNightSystem.update(environmentSnapshot, environmentDelta, viewMode === 'construction');
    updateChristmasTree(environmentSnapshot, elapsed, dayNightSystem.nightMix);
    cloudSystem.update(environmentSnapshot, animationDelta, dayNightSystem.nightMix);
    rainSystem.update(environmentSnapshot, animationDelta);
    windSystem.update(environmentSnapshot, animationDelta);
    atmosphericSystem.update(environmentSnapshot, animationDelta);
    if (!scenePaused) {
      lastActivityInfo = siteActivityController.update(environmentSnapshot, environmentDelta);
    }
  }
  const hour = environmentSnapshot?.hour ?? clock?.hour ?? 16.5;
  const siteShift = lastActivityInfo.shift ?? getSiteShift(hour).name;
  const activityFactor = lastActivityInfo.factor;
  const constructionAdvanceFactor = getConstructionAdvanceFactor(
    siteShift,
    activityFactor,
    lastActivityInfo.weatherRestricted
  );
  const constructionWorkEligible = constructionAdvanceFactor > 0;
  if (!constructionReplayActive && previousConstructionWorkEligible && !constructionWorkEligible) {
    settleInProgressPieces(constructionElapsed);
  }
  previousConstructionWorkEligible = constructionWorkEligible;
  const constructionClockRunning = !reduceMotion && !scenePaused && !clock?.paused &&
    !(envController?.mode === 'TIME_LAPSE' && envController.paused);
  if (constructionReplayActive && constructionClockRunning && constructionWorkEligible) {
    constructionElapsed = getCinematicConstructionTime(
      constructionElapsed,
      delta * constructionAdvanceFactor,
      true
    );
    if (constructionElapsed >= CINEMATIC_CONSTRUCTION_END_SECONDS) constructionReplayActive = false;
  }
  const t = elapsed;
    const rainFactor = environmentSnapshot?.smoothed?.rainFactor ?? 0;
  const overcastFactor = environmentSnapshot?.smoothed?.overcastFactor ?? 0;
  const nightVisualFactor = dayNightSystem.nightMix;
  updateNightMotes(fireflies, t, nightVisualFactor * (1 - overcastFactor * .36), rainFactor, true);
  updateNightMotes(floodlightInsects, t, nightVisualFactor * (1 - overcastFactor * .18), rainFactor, false);
  const constructionTime = constructionElapsed;
  const constructionProgress = getConstructionProgress(constructionTime);
  const constructionStage = constructionProgress.phase;
  planningLayout.visible = constructionStage === 'planning';
  foundationPrep.visible = constructionStage === 'foundation' && constructionTime < SLAB_START_SECONDS;
  const isNight = siteShift === 'night';
  const nightState = scenePaused && lastNightState
    ? lastNightState
    : nightSceneActivity.update(
      environmentSnapshot ?? { hour, smoothed: { rainFactor: 0, stormFactor: 0 } },
      animationDelta
    );
  lastNightState = nightState;
  updatePieces(constructionTime, !reduceMotion);

  const craneState = craneActivityController.update({
    shift: siteShift,
    activityFactor,
    weatherRestricted: lastActivityInfo.weatherRestricted
  }, animationDelta);
  const cranePhase = craneState.phase * (56 / CRANE_CYCLE_SECONDS);
  const craneMotion = craneState.motion;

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
  currentCraneTask = siteShift === 'wrap_up'
    ? craneState.finishing ? 'finishing current lift' : 'idle'
    : !craneState.active
      ? 'idle'
      : cranePhase < 5 ? 'waiting' :
    cranePhase < 10 ? 'moving to materials' :
    cranePhase < 15 ? 'lowering the hook' :
    cranePhase < 20 ? 'securing the load' :
    cranePhase < 25 ? 'lifting the load' :
    cranePhase < 34 ? 'carrying materials' :
    cranePhase < 39 ? 'placing the load' :
    cranePhase < 44 ? 'retracting the hook' : 'returning to standby';
  const targetSlewRotation = -2.55 + .2 * (travelOut - travelBack) * craneMotion;
  const targetTrolleyX = craneState.active
    ? 5.5 + 6 * (travelOut - travelBack) * craneMotion
    : 1.8;
  const targetCableDepth = craneState.active
    ? 8 + (
      3.5 * (lowerLoad - raiseLoad) + 3.5 * (placeLoad - retractLoad)
    ) * craneMotion
    : 2.2;
  const cranePoseBlend = reduceMotion
    ? 1
    : 1 - Math.exp(-Math.max(animationDelta, 0) * 2.8);
  cranePose.trolleyX += (targetTrolleyX - cranePose.trolleyX) * cranePoseBlend;
  cranePose.cableDepth += (targetCableDepth - cranePose.cableDepth) * cranePoseBlend;
  cranePose.slewRotation += (targetSlewRotation - cranePose.slewRotation) * cranePoseBlend;
  slew.rotation.y = cranePose.slewRotation;
  trolley.position.x = cranePose.trolleyX;
  cableLines.forEach(line => {
    line.position.set(cranePose.trolleyX + line.userData.offset, -.9, 0);
    line.scale.y = cranePose.cableDepth - .9;
  });
  hook.position.set(cranePose.trolleyX, -cranePose.cableDepth, 0);
  hook.rotation.y = Math.sin(t * .75) * .035 * travelling;
  hook.rotation.z = Math.sin(t * 1.1 + .6) * .045 * travelling;
  bundle.visible = craneState.carryingLoad;
  const beaconNightFactor = smoothBetween(.16, .8, nightVisualFactor);
  const beaconPhase = ((t % 2.8) + 2.8) % 2.8;
  const beaconPulse = reduceMotion
    ? .24
    : beaconPhase < .62
      ? smoothBetween(0, .13, beaconPhase) * (1 - smoothBetween(.42, .62, beaconPhase))
      : 0;
  beacon.visible = beaconNightFactor < .05 || beaconPulse > .08;
  beaconLight.intensity = beaconNightFactor * beaconPulse * 3.2;
  tipMarkerMaterial.emissiveIntensity = .25 + beaconNightFactor * beaconPulse * 1.6;

  patrolVehicle.position.x = nightState.vehicle.x;
  patrolVehicle.rotation.y = nightState.vehicle.heading;
  patrolVehicle.visible = viewMode === 'construction' && nightState.vehicle.visible;
  headlightGroup.visible = nightState.vehicle.headlights;
  vehicleHeadlight.intensity = nightState.vehicle.headlights
    ? (7 + rainFactor * 2.5) * nightVisualFactor
    : 0;
  officeSilhouette.visible = viewMode === 'construction' && nightState.office.visible;
  officeSilhouette.position.x = 1.2 +
    Math.sin(nightState.office.progress * Math.PI) * nightState.office.direction * .34;
  officeLight.intensity *= 1 + (nightState.office.visible ? Math.sin(t * .55) * .025 : 0);

  const phase = constructionStage === 'planning'
    ? t
    : constructionStage === 'foundation'
      ? 10 + t - FOUNDATION_START_SECONDS
      : (constructionTime - DEVELOPMENT_START_SECONDS) % 42;
  const walkTo = smoothBetween(0, 4, phase);
  const walkHome = smoothBetween(29, 34, phase);
  const pathProgress = constructionStage === 'planning'
    ? smoothBetween(3, PLANNING_END_SECONDS, t) * .35
    : constructionStage === 'foundation'
      ? .35 + .65 * smoothBetween(FOUNDATION_START_SECONDS, FOUNDATION_START_SECONDS + 1.5, t)
      : phase <= 28 ? walkTo : 1 - walkHome;
  const stepBack = smoothBetween(25, 26, phase) * (1 - smoothBetween(28, 29, phase)) * .1;
  const slabProgress = smoothBetween(SLAB_START_SECONDS, SLAB_START_SECONDS + 1.25, constructionTime);
  worker.position.x = blend(workerHome.x, workerWork.x, pathProgress);
  worker.position.y = blend(0, SLAB_H - .02, slabProgress);
  worker.position.z = blend(workerHome.z, workerWork.z, pathProgress)
    + (constructionStage === 'development' ? stepBack * .5 : 0);
  worker.rotation.y = 0;

  const walking = activityFactor * Math.max(
    smoothBetween(0, 1, phase) * (1 - smoothBetween(3.2, 4.2, phase)),
    smoothBetween(28.5, 29.5, phase) * (1 - smoothBetween(33, 34, phase))
  );
  const reading = activityFactor * Math.max(
    smoothBetween(34, 35, phase) * (1 - smoothBetween(38, 39, phase))
  );
  const measuring = activityFactor * smoothBetween(5, 6, phase) * (1 - smoothBetween(12, 13, phase));
  const marking = activityFactor * smoothBetween(12, 13, phase) * (1 - smoothBetween(18, 19, phase));
  const hammering = activityFactor * smoothBetween(18, 19, phase) * (1 - smoothBetween(25, 26, phase));
  const inspecting = activityFactor * smoothBetween(25, 26, phase) * (1 - smoothBetween(29, 30, phase));
  const walkProgress = phase < 29 ? walkTo : walkHome;
  const step = Math.sin(walkProgress * Math.PI * 4);
  const cycleVariation = Math.sin(Math.floor(t / 28) * 1.7);
  currentWorkerTask = constructionStage === 'planning'
    ? phase < 3 ? 'reviewing the plans' : 'surveying the plot'
    : constructionStage === 'foundation'
      ? phase < 16 ? 'setting out the foundation' : 'preparing the concrete pour'
      : phase < 6 ? 'moving to the wall frame' :
        phase < 12 ? 'measuring the wall studs' :
          phase < 18 ? 'marking the cut and fixing points' :
            phase < 25 ? 'fastening the timber frame' :
              phase < 29 ? 'checking the wall alignment' :
                phase < 34 ? 'returning to the workbench' :
                  phase < 39 ? 'checking the next measurements' : 'preparing the next task';
  worker.visible = viewMode === 'construction' && isSiteWorkActive(siteShift, activityFactor);

  workerBody.position.y = Math.abs(step) * .025 * walking + Math.sin(t * .8) * .008 * (1 - walking) * activityFactor;
  workerBody.rotation.x = .035 * inspecting + .02 * marking;
  workerBody.rotation.y = -.025 * step * walking;
  headPivot.rotation.x = .22 * reading + .08 * inspecting + Math.sin(t * .45) * .012 * (1 - walking);
  headPivot.rotation.y = .035 * measuring + cycleVariation * .015 * reading;
  armPivots[0].rotation.x = -.35 * reading - .62 * measuring - .25 * marking - .12 * inspecting + step * .14 * walking;
  armPivots[1].rotation.x = -.28 * reading - .82 * measuring - .72 * marking - .08 * inspecting -
    .82 * hammering + (Math.sin(t * 9) * .28 - step * .14) * Math.max(walking, hammering);
  armPivots[0].rotation.z = .16 * reading + .08 * measuring - .1 * walking * step;
  armPivots[1].rotation.z = -.08 * measuring + .12 * marking + .1 * walking * step;
  elbowPivots[0].rotation.x = -.45 * reading - .35 * measuring - .18 * inspecting;
  elbowPivots[1].rotation.x = -.35 * reading - .28 * measuring - .72 * marking -
    .4 * hammering + Math.sin(t * 9) * .18 * hammering;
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
  hammer.visible = hammering > .08;
  hammer.rotation.x = Math.sin(t * 9) * .38 * hammering;
  chalkMark.visible = constructionStage === 'development' &&
    constructionTime >= DEVELOPMENT_START_SECONDS + 12.2;

  extraWorkers.forEach(record => {
    const isSupervisor = record.role === 'supervisor';
    const guardVisible = isSupervisor && nightState.guard.visible;
    if (isSupervisor) {
      record.flashlight.visible = guardVisible;
      if (!guardVisible) record.flashlightLight.intensity = 0;
    }
    const active = viewMode === 'construction' && (
      isSiteWorkActive(siteShift, activityFactor) ||
      guardVisible
    );
    record.group.visible = active;
    if (!active) return;

    if (isSupervisor) {
      if (guardVisible) {
        const guard = nightState.guard;
        const step = Math.sin(t * 5.2 + guard.phase);
        record.group.position.set(guard.x, 0, guard.z);
        record.group.rotation.y = guard.heading;
        record.body.position.y = Math.abs(step) * .025 * guard.gait;
        record.body.rotation.x = .035 * guard.inspect;
        record.head.rotation.x = .12 * guard.inspect;
        record.head.rotation.y = guard.inspect
          ? Math.sin(t * .48 + guard.phase) * .32
          : Math.sin(t * .22 + guard.phase) * .12;
        record.arms[0].rotation.x = -.08 + step * .14 * guard.gait - .22 * guard.inspect;
        record.arms[1].rotation.x = .34 + step * .08 * guard.gait;
        record.arms[1].rotation.z = -.08 * guard.gait;
        record.legs[0].rotation.x = step * .34 * guard.gait;
        record.legs[1].rotation.x = -step * .34 * guard.gait;
        record.clipboard.visible = false;
        record.flashlight.rotation.y = guard.inspect
          ? Math.sin(t * .43 + guard.phase) * .52
          : Math.sin(t * .2 + guard.phase) * .14;
        record.flashlightLight.intensity = (7 + rainFactor * 1.5) *
          nightVisualFactor * Math.max(.25, nightState.activityFactor);
        currentSupervisorTask = guard.state === 'returning'
          ? 'supervisor returning after the night watch'
          : guard.state === 'inspecting'
            ? 'supervisor inspecting the quiet site'
            : guard.state === 'walking'
              ? 'supervisor walking the site perimeter'
              : guard.state === 'turning'
                ? 'supervisor scanning the site'
                : 'supervisor standing watch';
        return;
      }
      const patrolPhase = t * .18 - .8;
      const patrol = smoothBetween(0, 1, (Math.sin(patrolPhase) + 1) / 2);
      const reducedPatrol = patrol * (siteShift === 'wrap_up' ? activityFactor : 1);
      const patrolWalking = Math.abs(Math.cos(patrolPhase)) * activityFactor;
      const patrolStep = Math.sin(t * 4.8);
      record.group.position.x = record.home.x + reducedPatrol * 3.4;
      record.group.position.y = (SLAB_H - .02) * slabProgress;
      record.group.position.z = record.home.z + Math.sin(t * .12) * .35 * activityFactor;
      record.group.rotation.y = -.35 + reducedPatrol * .7;
      record.body.position.y = Math.abs(patrolStep) * .025 * patrolWalking;
      record.body.rotation.x = .035 * patrolWalking;
      record.head.rotation.y = Math.sin(t * .32) * .18 * activityFactor;
      record.arms[0].rotation.x = (-.42 + patrolStep * .14 * patrolWalking) * activityFactor;
      record.arms[1].rotation.x = (-.38 - patrolStep * .12 * patrolWalking) * activityFactor;
      record.legs[0].rotation.x = patrolStep * .28 * patrolWalking;
      record.legs[1].rotation.x = -patrolStep * .28 * patrolWalking;
      record.clipboard.visible = true;
      const taskPhase = t % 42;
      const inspecting = smoothBetween(10, 13, taskPhase) * (1 - smoothBetween(22, 25, taskPhase));
      record.head.rotation.y += Math.sin(t * .55) * .28 * inspecting;
      record.body.rotation.x += .035 * inspecting;
      currentSupervisorTask = taskPhase < 10
        ? 'supervisor walking the framing'
        : taskPhase < 25
          ? 'supervisor inspecting framing'
          : taskPhase < 34
            ? 'supervisor checking materials'
            : 'supervisor returning across the worksite';
    } else {
      const deliveryPhase = t % 42;
      const loadOut = smoothBetween(4, 15, deliveryPhase);
      const returnTrip = smoothBetween(27, 39, deliveryPhase);
      const progress = deliveryPhase < 15
        ? loadOut
        : deliveryPhase < 27
          ? 1
          : 1 - returnTrip;
      const carriedProgress = progress * activityFactor;
      const firstRouteLeg = carriedProgress < materialApproachProgress;
      const routeProgress = firstRouteLeg
        ? carriedProgress / materialApproachProgress
        : (carriedProgress - materialApproachProgress) / (1 - materialApproachProgress);
      const routeStart = firstRouteLeg ? record.home : materialApproach;
      const routeEnd = firstRouteLeg ? materialApproach : materialDrop;
      record.group.position.set(
        blend(routeStart.x, routeEnd.x, routeProgress),
        blend(routeStart.y, firstRouteLeg ? routeEnd.y : (SLAB_H - .02) * slabProgress, routeProgress),
        blend(routeStart.z, routeEnd.z, routeProgress)
      );
      const routeHeading = Math.atan2(routeEnd.x - routeStart.x, routeEnd.z - routeStart.z);
      record.group.rotation.y = deliveryPhase >= 27 ? routeHeading + Math.PI : routeHeading;
      record.body.position.y = Math.abs(Math.sin(progress * Math.PI * 4)) * .018 * activityFactor;
      record.legs[0].rotation.x = Math.sin(progress * Math.PI * 8) * .22 * activityFactor;
      record.legs[1].rotation.x = -Math.sin(progress * Math.PI * 8) * .22 * activityFactor;
      record.arms[0].rotation.x = -.55 * activityFactor;
      record.arms[1].rotation.x = -.55 * activityFactor;
      record.head.rotation.y = .12 * activityFactor;
      record.load.visible = isSiteWorkActive(siteShift, activityFactor) &&
        deliveryPhase >= 4 && deliveryPhase < 27;
      currentMaterialTask = deliveryPhase < 4
        ? 'material handler holding for dispatch'
        : deliveryPhase < 15
          ? 'material handler moving timber'
          : deliveryPhase < 27
            ? 'material handler unloading'
            : 'material handler returning';
    }
  });

  const shelterCrewActive = shelterCrew.some(actor => actor.shelter.phase !== 'working');
  const shelterRequired = lastActivityInfo.state === 'sheltered' ||
    (shelterCrewActive && !isSiteWorkActive(siteShift, activityFactor));
  shelterCrew.forEach(actor => {
    const position = actor.group.position;
    const previousPosition = { x: position.x, y: position.y, z: position.z };
    const phase = updateWorkerShelter(
      actor.shelter,
      position,
      position,
      shelterRequired,
      animationDelta,
      actor.order
    );
    if (phase === 'working') {
      const active = isSiteWorkActive(siteShift, activityFactor);
      actor.group.visible = viewMode === 'construction' && (
        active || (actor.role === 'supervisor' && nightState.guard.visible)
      );
      return;
    }

    actor.group.visible = viewMode === 'construction';
    const dx = position.x - previousPosition.x;
    const dz = position.z - previousPosition.z;
    const walking = phase === 'evacuating' || phase === 'returning';
    const step = walking ? Math.sin(t * 7 + actor.order * .8) : 0;
    if (Math.abs(dx) + Math.abs(dz) > .001) {
      actor.group.rotation.y = Math.atan2(dx, dz);
    } else if (phase === 'sheltered') {
      actor.group.rotation.y = Math.PI / 2;
    }
    actor.body.position.y = Math.abs(step) * .025;
    actor.body.rotation.x = walking ? .025 : 0;
    actor.body.rotation.y = 0;
    actor.head.rotation.x = walking ? .025 : 0;
    actor.head.rotation.y = walking ? 0 : Math.sin(t * .28 + actor.order) * .06;
    actor.arms.forEach((arm, index) => {
      arm.rotation.x = walking
        ? -.12 + (index === 0 ? step : -step) * .14
        : -.08;
      arm.rotation.y = 0;
      arm.rotation.z = 0;
    });
    actor.legs.forEach((leg, index) => {
      leg.rotation.x = walking ? (index === 0 ? step : -step) * .3 : 0;
    });
    actor.elbows?.forEach(elbow => {
      elbow.rotation.set(0, 0, 0);
    });
    if (actor.clipboard) actor.clipboard.visible = false;
    if (actor.tools) actor.tools.visible = false;
    if (actor.hammer) actor.hammer.visible = false;
    if (actor.load) actor.load.visible = false;
    if (actor.flashlight) actor.flashlight.visible = false;
    if (actor.flashlightLight) actor.flashlightLight.intensity = 0;

    const task = phase === 'sheltered'
      ? 'waiting in the site office'
      : phase === 'returning'
        ? 'returning to the work area'
        : 'walking to the site office';
    if (actor.role === 'framing') currentWorkerTask = `worker ${task}`;
    if (actor.role === 'supervisor') currentSupervisorTask = `supervisor ${task}`;
    if (actor.role === 'material') currentMaterialTask = `material handler ${task}`;
  });

  const officeDoorNeeded = shelterCrew.some(actor =>
    actor.shelter.phase !== 'working' &&
    Math.hypot(actor.group.position.x + 12.78, actor.group.position.z - .6) < 1.25
  );
  const officeDoorTarget = officeDoorNeeded ? 1 : 0;
  officeDoorOpen = reduceMotion
    ? officeDoorTarget
    : officeDoorOpen + (officeDoorTarget - officeDoorOpen) * Math.min(1, animationDelta * 7);
  officeDoorPivot.rotation.y = -1.05 * officeDoorOpen;

  const crewAtOffice = shelterCrew.some(actor =>
    actor.shelter.phase !== 'working' &&
    actor.group.position.x >= -15.2 && actor.group.position.x <= -12.8 &&
    actor.group.position.z >= -4 && actor.group.position.z <= 2
  );
  if (crewAtOffice && viewMode === 'construction') {
    officeSilhouette.visible = true;
    officeWindowMaterial.emissiveIntensity = Math.max(officeWindowMaterial.emissiveIntensity, .75);
    officeLight.intensity = Math.max(officeLight.intensity, 2.4);
  }

  if (cameraMode === 'overview') {
    const cameraBlend = cameraFramed && !reduceMotion ? 1 - Math.exp(-delta * 3.2) : 1;
    radius += (radiusTarget - radius) * cameraBlend;
    overviewAmbientOffset = Math.sin(t * .025) * .045 * Number(ambientCameraMovement);
    if (manualOrbitActive) {
      updateFreeOrbitCamera(delta, overviewAmbientOffset);
    } else {
      const ang = .72 + overviewAmbientOffset;
      overviewPosition.set(
        Math.sin(ang) * radius,
        overviewTarget.y + 12,
        Math.cos(ang) * radius
      );
      if (cameraFramed) camera.position.lerp(overviewPosition, cameraBlend);
      else camera.position.copy(overviewPosition);
      target.lerp(overviewTarget, cameraBlend);
      camera.lookAt(target);
    }
    cameraFramed = true;
  } else if (cameraMode === 'free') {
    updateFreeOrbitCamera(delta);
  } else {
    const desired = cameraModes[cameraMode];
    const cameraSpeed = cameraMode.startsWith('tour-') ? 5.4 : 1.8;
    const cameraBlend = reduceMotion || scenePaused ? 1 : 1 - Math.exp(-delta * cameraSpeed);
    camera.position.lerp(desired.position, cameraBlend);
    target.lerp(desired.target, cameraBlend);
    camera.lookAt(target);
  }

  updateArchitectureTargets(constructionStage, constructionTime, now);
  renderer.render(scene, camera);
  if (!initialFrameRendered) {
    initialFrameRendered = true;
    canvas.classList.add('ready');
  }
  if (!scenePaused) qualityFrameCount += 1;
  if (!scenePaused && now - qualitySampleAt >= 1000) {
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
  if (now - uiUpdateAt >= 250) {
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
  if (reduceMotion || scenePaused) frame(performance.now());
  else renderer.render(scene, camera);
};
const zoomCamera = scale => {
  if (!['overview', 'free'].includes(cameraMode)) return;
  if (cameraMode === 'overview') activateOverviewOrbit();
  else initializeFreeOrbitFromCurrentView(false);
  freeOrbit.targetDistance = scaleCameraOrbitDistance(
    freeOrbit.targetDistance,
    scale,
    FREE_ORBIT_MIN_DISTANCE,
    freeOrbit.maxDistance
  );
  if (reduceMotion) freeOrbit.distance = freeOrbit.targetDistance;
  renderNow();
};
const setReducedMotion = enabled => {
  const nextValue = Boolean(enabled);
  if (reduceMotion === nextValue) return;
  reduceMotion = nextValue;
  if (reduceMotion) {
    cancelAnimationFrame(frameRequest);
    frameRequest = 0;
    if (!document.hidden) frame(performance.now());
  } else if (!document.hidden) {
    lastFrameAt = performance.now();
    frameRequest = requestAnimationFrame(frame);
  }
};
const setCamera = mode => {
  if (mode === 'overview' || mode === 'free' || cameraModes[mode]) {
    if (mode !== cameraMode) stopOrbitGesture();
    if (mode === 'free') {
      if (cameraMode === 'overview' && manualOrbitActive) {
        freeOrbit.azimuth += overviewAmbientOffset;
        freeOrbit.targetAzimuth += overviewAmbientOffset;
      }
      initializeFreeOrbitFromCurrentView(false);
      manualOrbitActive = false;
    } else {
      manualOrbitActive = false;
      freeOrbit.initialized = false;
    }
    cameraMode = mode;
    syncOrbitInput();
  }
  renderNow();
};
const setPaused = paused => {
  const nextValue = Boolean(paused);
  if (scenePaused === nextValue) return;
  scenePaused = nextValue;
  lastFrameAt = performance.now();
  lastPausedRenderAt = 0;
  qualityFrameCount = 0;
  qualitySampleAt = lastFrameAt;
  if (reduceMotion && !document.hidden) frame(lastFrameAt);
};
const setDynamicShadows = enabled => {
  dynamicShadowsEnabled = Boolean(enabled);
  renderer.shadowMap.enabled = dynamicShadowsEnabled;
  renderNow();
};
const setEnvironmentalEffects = enabled => {
  environmentalEffectsEnabled = Boolean(enabled);
  cloudSystem.setEnabled(environmentalEffectsEnabled);
  rainSystem.setEnabled(environmentalEffectsEnabled && viewMode === 'construction');
  windSystem.setEnabled(environmentalEffectsEnabled);
  atmosphericSystem.setEnabled(environmentalEffectsEnabled);
  nightAtmosphere.visible = environmentalEffectsEnabled && viewMode === 'construction';
  renderNow();
};
const setAmbientCameraMovement = enabled => {
  ambientCameraMovement = Boolean(enabled);
  renderNow();
};
const setWeather = mode => {
  const presets = { clear: 'clear', 'partly-cloudy': 'cloudy', overcast: 'overcast', 'light-rain': 'rain' };
  if (!(mode in presets) || !envController) return;
  envController.setSandboxWeather(presets[mode]);
  envController.setMode('SANDBOX');
  renderNow();
};
const setView = mode => {
  setSceneView(mode);
  renderNow();
};
const resetScene = () => {
  clock?.reset();
  if (reduceMotion && clock) clock.paused = true;
  craneActivityController.reset();
  freeOrbit.initialized = false;
  freeOrbit.azimuth = freeOrbit.targetAzimuth = .72;
  freeOrbit.elevation = freeOrbit.targetElevation = .28;
  stopOrbitGesture();
  setCamera('overview');
  if (envController?.mode === 'SANDBOX') envController.setSandboxWeather('clear');
  camera.position.set(0, 8, 30);
  target.copy(overviewTarget);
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
  siteLights: siteSpots,
  emissiveMaterials
});
const cloudSystem = new CloudSystem(clouds, cloudMaterial);
const rainSystem = new RainSystem(THREE, scene, { isLowPower: isLowPowerDevice });
const windSystem = new WindSystem(windTargets, THREE);
const puddleMat = new THREE.MeshStandardMaterial({
  color: 0x1b242c,
  roughness: 0.08,
  metalness: 0.65,
  transparent: true,
  opacity: 0
});
const puddleGeometry = new THREE.CircleGeometry(1, 20);
const rippleGeometry = new THREE.RingGeometry(.05, .075, 24);
const ripples = [];
const puddles = [
  [-2.5, 5.2, 1.4, 0.9],
  [3.8, 6.4, 1.8, 1.1],
  [-6.2, 2.8, 1.2, 0.8],
  [1.4, 8.2, 1.5, 0.85]
].map(([px, pz, rx, rz]) => {
  const m = new THREE.Mesh(puddleGeometry, puddleMat);
  m.rotation.x = -Math.PI / 2;
  m.position.set(px, 0.015, pz);
  m.scale.set(rx, rz, 1);
  m.visible = false;
  scene.add(m);
  for (let i = 0; i < 2; i++) {
    const material = new THREE.MeshBasicMaterial({
      color: 0xa8becd,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(rippleGeometry, material);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(px, .024, pz);
    ring.scale.set(rx, rz, 1);
    ring.visible = false;
    scene.add(ring);
    ripples.push({
      mesh: ring,
      scaleX: rx,
      scaleZ: rz,
      phase: i * .5 + random(),
      speed: .42 + random() * .18
    });
  }
  return m;
});
const atmosphericSystem = new AtmosphericSystem(scene, { sun, groundMaterial, puddles, ripples });
const siteActivityController = new SiteActivityController();
const craneActivityController = new CraneActivityController();
const nightSceneActivity = new NightSceneActivity(random);
let lastNightState = null;
let lastActivityInfo = { factor: 1, state: 'active', label: 'Normal daytime construction' };
function constructionAdvanceFactorForReplay() {
  return getConstructionAdvanceFactor(
    lastActivityInfo.shift,
    lastActivityInfo.factor,
    lastActivityInfo.weatherRestricted
  ) > 0;
}

function updateNightMotes(system, time, intensity, rainFactor, isFirefly) {
  const { particles, positions, colors, points, material } = system;
  const visibility = Math.max(0, intensity) * (1 - rainFactor * (isFirefly ? .42 : .6));
  material.opacity = visibility * (isFirefly ? .78 : .58);
  points.visible = visibility > .01;
  for (let i = 0; i < particles.length; i++) {
    const particle = particles[i];
    const angle = time * particle.speed + particle.phase;
    const index = i * 3;
    positions[index] = particle.x + Math.sin(angle) * particle.radius;
    positions[index + 1] = particle.y + Math.sin(angle * 1.27) * particle.radius * .55;
    positions[index + 2] = particle.z + Math.cos(angle * .83) * particle.radius;
    if (isFirefly) {
      const pulse = .06 + Math.pow(Math.max(0, Math.sin(time * particle.pulse + particle.phase)), 3) * .94;
      colors[index] = pulse;
      colors[index + 1] = pulse * .72;
      colors[index + 2] = pulse * .34;
    }
  }
  points.geometry.attributes.position.needsUpdate = true;
  if (isFirefly) points.geometry.attributes.color.needsUpdate = true;
}

if (envController) {
  lastEnvironmentSnapshot = envController.getSnapshot();
  lastActivityInfo = siteActivityController.update(lastEnvironmentSnapshot, 0);
  dayNightSystem.update(lastEnvironmentSnapshot, 0, viewMode === 'construction');
  updateChristmasTree(lastEnvironmentSnapshot, elapsed, dayNightSystem.nightMix);
  cloudSystem.update(lastEnvironmentSnapshot, 0, dayNightSystem.nightMix);
  rainSystem.update(lastEnvironmentSnapshot, 0);
  atmosphericSystem.update(lastEnvironmentSnapshot, 0);
}
if (reduceMotion) {
  if (!document.hidden) frame(performance.now());
} else if (!document.hidden) {
  frameRequest = requestAnimationFrame(frame);
}
onTick();
return {
  setCamera,
  setCameraMode: setCamera,
  setTouchOrbitEnabled(enabled) {
    touchOrbitEnabled = enabled;
    if (!enabled) stopOrbitGesture();
    syncOrbitInput();
  },
  zoomCamera,
  setWeather,
  setView,
  setViewMode: setView,
  setReducedMotion,
  setPaused,
  isPaused: () => scenePaused,
  getConstructionPhase: () => getConstructionProgress(constructionElapsed).phase,
  getConstructionReplayState: () => ({
    active: constructionReplayActive,
    available: !scenePaused && !clock?.paused &&
      !(envController?.mode === 'TIME_LAPSE' && envController.paused) &&
      constructionAdvanceFactorForReplay(),
    reducedMotion: reduceMotion,
    scenePaused,
    timeLapsePaused: envController?.mode === 'TIME_LAPSE' && envController.paused,
    weatherRestricted: lastActivityInfo.weatherRestricted,
    shift: lastActivityInfo.shift,
    started: constructionReplayStarted,
    complete: constructionElapsed >= CINEMATIC_CONSTRUCTION_END_SECONDS
  }),
  replayConstruction: () => {
    if (reduceMotion) {
      constructionElapsed = CINEMATIC_CONSTRUCTION_END_SECONDS;
      constructionReplayActive = false;
    } else {
      constructionElapsed = 0;
      constructionReplayActive = true;
      constructionReplayStarted = true;
      previousConstructionWorkEligible = constructionAdvanceFactorForReplay();
    }
    renderNow();
  },
  finishConstructionReplay: () => {
    constructionElapsed = CINEMATIC_CONSTRUCTION_END_SECONDS;
    constructionReplayActive = false;
    renderNow();
  },
  setDynamicShadows,
  setEnvironmentalEffects,
  setAmbientCameraMovement,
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
