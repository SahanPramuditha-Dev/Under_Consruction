import * as THREE from 'three';
import { LAUNCH } from './countdown';
import { LIGHT, Massing } from './massing';
import { plates } from './plates';
import { ARMS, BOOSTER, buildRocket, capShape, ENGINES, towerShape, walkShape } from './rocket';
import type { Finish } from './surfaces';

/*
 * What the red button in the secret lair does: the clock tower sinks into the ground, a rocket comes up in its
 * place, the city counts down from ten, and it leaves. The boosters fall away first, then the tank, and what is
 * left carries a dream into space.
 */

const DARK = '#2b2f3a';
const STEEL = '#8d95a5';
const YELLOW = '#d8a73a';
const siloFinish: Finish = { bevel: 0.03, colours: { [DARK]: 'metal', [STEEL]: 'metal', [YELLOW]: 'paint' } };

/** How far the clock tower goes down. */
export const TOWER_DEEP = 25;
/** The rocket waits this far down. */
const SHIP_DEEP = 25;
/** The hole in the square: how wide, and how deep its walls go. */
const HOLE = { r: 4.13, deep: 30 };
/** How high the rocket is, seconds after lift-off. */
export const heightAt = (t: number) => (t <= 0 ? 0 : 0.34 * t * t + 0.17 * t * t * t);
const speedAt = (t: number) => (t <= 0 ? 0 : 0.68 * t + 0.51 * t * t);

function silo(m: Massing) {
  m.turned([[4.12, 0], [4.12, 0.42], [4.36, 0.42], [4.44, 0.32], [4.48, 0]], 0, 0, 0, STEEL, 60);
  for (let i = 0; i < 32; i++) m.at(0, 0.425, 0, (i * 360) / 32, (p) => p.box(0.42, 0.015, 0.2, 0, 0, 4.24, i % 2 ? DARK : YELLOW));
}

/** The steel floor the rocket comes up on, which closes the hole. */
function pad(m: Massing) {
  m.cylinder(HOLE.r - 0.02, HOLE.r - 0.02, 0.3, 0, -0.34, 0, DARK, 60).cylinder(3.3, 3.3, 0.02, 0, -0.04, 0, STEEL, 48).cylinder(3.18, 3.18, 0.022, 0, -0.038, 0, DARK, 48);
  for (let i = 0; i < 12; i++) m.at(0, -0.04, 0, i * 30, (p) => p.box(0.1, 0.02, 0.6, 0, 0, 3.7, YELLOW));
}

/**
 * The square itself, as far as the hole goes, so it can sink together with the tower. It has the same surface and
 * lies in the same place, so nobody can see when the hole opens.
 */
function floorOf(city: THREE.Object3D, middle: THREE.Vector3) {
  const floor = new THREE.Group();
  const [a, b, c] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  city.updateMatrixWorld(true);
  city.traverse((o) => {
    const mesh = o as THREE.Mesh<THREE.BufferGeometry, THREE.Material>;
    if (!mesh.isMesh || (mesh as unknown as THREE.InstancedMesh).isInstancedMesh || !mesh.visible || !mesh.receiveShadow || Array.isArray(mesh.material) || mesh.material.transparent) return;
    const { index, attributes } = mesh.geometry;
    const at = attributes.position!;
    const kept: number[] = [];
    const many = index ? index.count : at.count;
    for (let i = 0; i < many; i += 3) {
      const [p, q, r] = [0, 1, 2].map((k) => (index ? index.getX(i + k) : i + k)) as [number, number, number];
      a.fromBufferAttribute(at, p).applyMatrix4(mesh.matrixWorld);
      b.fromBufferAttribute(at, q).applyMatrix4(mesh.matrixWorld);
      c.fromBufferAttribute(at, r).applyMatrix4(mesh.matrixWorld);
      if (Math.max(a.y, b.y, c.y) > 0.2 || Math.min(a.y, b.y, c.y) < -0.3) continue;
      if (Math.max(a.x, b.x, c.x) < middle.x - HOLE.r || Math.min(a.x, b.x, c.x) > middle.x + HOLE.r) continue;
      if (Math.max(a.z, b.z, c.z) < middle.z - HOLE.r || Math.min(a.z, b.z, c.z) > middle.z + HOLE.r) continue;
      kept.push(p, q, r);
    }
    if (!kept.length) return;
    const piece = new THREE.BufferGeometry();
    for (const [name, values] of Object.entries(attributes)) piece.setAttribute(name, values);
    piece.setIndex(kept);
    const copy = new THREE.Mesh(piece, mesh.material);
    copy.matrixAutoUpdate = false;
    copy.matrix.copy(mesh.matrixWorld);
    copy.receiveShadow = true;
    copy.renderOrder = 3;
    copy.frustumCulled = false;
    floor.add(copy);
  });
  return floor;
}

const NOISE = /* glsl */ `
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }`;

const smokeVertex = /* glsl */ `
  attribute vec4 dice; attribute float born;
  uniform float uT; uniform float uPixels;
  varying float vAge; varying float vHeat; varying float vTone; varying vec2 vSeed; varying float vLow;
  float high(float t) { return t <= 0.0 ? 0.0 : 0.34 * t * t + 0.17 * t * t * t; }
  void main() {
    float life = 5.0 + dice.w * 3.6;
    float age = uT - born;
    vAge = age / life;
    float from = high(born);
    float turn = dice.x * 6.2832;
    // Near the ground it rolls outwards, higher up it hangs where the rocket was
    float ground = 1.0 - smoothstep(1.0, 15.0, from);
    float strong = smoothstep(-0.6, 0.6, born);
    float out_ = ground * (1.6 + dice.y * 2.2) * (1.0 - exp(-age * (0.6 + 0.4 * strong))) * (3.6 + 2.6 * strong) + (0.3 + dice.y * 0.7) * (0.3 + age * 0.32);
    vec3 p = vec3(cos(turn) * out_, 0.7 + from * step(0.0, born) + (1.0 - ground) * (-1.4 * age) + age * (0.2 + dice.z * 0.75) * (1.0 + strong * ground * 0.6) + dice.z * 1.2, sin(turn) * out_);
    // Two trails, one under each booster
    p.x += (1.0 - ground) * (dice.w > 0.5 ? 1.0 : -1.0) * ${BOOSTER.x.toFixed(2)} * exp(-age * 0.4) + age * age * 0.05;
    vHeat = (1.0 - smoothstep(0.0, 0.5, age)) * step(-3.4, uT) * step(-3.6, born);
    vTone = 0.8 + 0.2 * dice.z;
    vSeed = dice.xy * 37.0;
    vLow = ground;
    vec4 eye = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * eye;
    float size = (1.7 + dice.w * 2.0) * (0.4 + 0.95 * sqrt(max(age, 0.0))) * (1.0 + 0.25 * strong);
    gl_PointSize = age < 0.0 || vAge > 1.0 ? 0.0 : clamp(size * uPixels / -eye.z, 0.0, 460.0);
    if (gl_PointSize < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  }`;
const smokeFragment = /* glsl */ `
  uniform float uDark; uniform float uFire;
  varying float vAge; varying float vHeat; varying float vTone; varying vec2 vSeed; varying float vLow;
  ${NOISE}
  void main() {
    vec2 q = gl_PointCoord * 2.0 - 1.0;
    // Round heaps on heaps, as real smoke has
    float bumps = noise(q * 1.9 + vSeed) * 0.62 + noise(q * 4.6 + vSeed.yx) * 0.38;
    float r = length(q) + (bumps - 0.5) * 0.62;
    float a = smoothstep(0.92, 0.5, r) * smoothstep(0.0, 0.05, vAge) * pow(1.0 - vAge, 1.3) * 0.8;
    if (a < 0.004) discard;
    float top = clamp(0.62 - q.y * 0.34 + (bumps - 0.5) * 0.7, 0.0, 1.0);
    vec3 grey = mix(mix(vec3(0.62, 0.64, 0.7), vec3(1.0, 0.99, 0.97), top), mix(vec3(0.13, 0.14, 0.23), vec3(0.42, 0.44, 0.58), top), uDark) * vTone;
    // The fire lights it from inside, most of all low down
    vec3 warm = mix(vec3(1.0, 0.45, 0.14), vec3(1.0, 0.8, 0.5), top);
    vec3 c = grey + warm * uFire * (0.18 + 0.5 * (1.0 - vAge)) * (0.45 + 0.55 * vLow);
    gl_FragColor = vec4(mix(c, vec3(1.0, 0.86, 0.6), vHeat), a);
    #include <colorspace_fragment>
  }`;

const flameVertex = /* glsl */ `
  varying float vDown; varying float vEdge; varying vec2 vWrap;
  void main() {
    vDown = -position.y;
    vWrap = vec2(atan(position.x, position.z), position.y);
    vec4 eye = modelViewMatrix * vec4(position, 1.0);
    vEdge = abs(dot(normalize(normalMatrix * normal), normalize(-eye.xyz)));
    gl_Position = projectionMatrix * eye;
  }`;
/** From white at the engine to orange at the end, and soft at its sides. */
const flameFragment = /* glsl */ `
  uniform float uT; uniform float uPower; uniform vec3 uHot; uniform vec3 uCold;
  varying float vDown; varying float vEdge; varying vec2 vWrap;
  ${NOISE}
  void main() {
    float torn = noise(vec2(vWrap.x * 2.5, vWrap.y * 5.0 + uT * 9.0)) * 0.6 + noise(vec2(vWrap.x * 6.0, vWrap.y * 12.0 + uT * 17.0)) * 0.4;
    float a = pow(vEdge, 1.25) * smoothstep(1.0, 0.25, vDown + torn * 0.35) * uPower;
    gl_FragColor = vec4(mix(uHot, uCold, smoothstep(0.1, 0.95, vDown + torn * 0.25)) * a, a);
    #include <colorspace_fragment>
  }`;

function round(stops: [number, number][], rays = false) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const draw = c.getContext('2d')!;
  const g = draw.createRadialGradient(64, 64, 0, 64, 64, 64);
  stops.forEach(([at, a]) => g.addColorStop(at, `rgba(255,255,255,${a})`));
  draw.fillStyle = g;
  draw.fillRect(0, 0, 128, 128);
  if (rays) {
    draw.globalCompositeOperation = 'lighter';
    for (const [w, h] of [[128, 1.6], [1.6, 128]] as const) {
      const ray = w > h ? draw.createLinearGradient(0, 0, 128, 0) : draw.createLinearGradient(0, 0, 0, 128);
      for (const [at, a] of [[0, 0], [0.5, 0.9], [1, 0]] as const) ray.addColorStop(at, `rgba(255,255,255,${a})`);
      draw.fillStyle = ray;
      draw.fillRect(64 - w / 2, 64 - h / 2, w, h);
    }
  }
  return new THREE.CanvasTexture(c);
}

/** The new star over the city, with a smaller one beside it for a visitor's own dream. */
export function buildStars() {
  const map = round([[0, 1], [0.06, 0.9], [0.16, 0.28], [0.45, 0.06], [1, 0]], true);
  const group = new THREE.Group();
  const stars = ([[3, 63, -20, 26, 0xfff0d0], [-13, 53, -20, 15, 0xbfe3ff]] as const).map(([x, y, z, size, color]) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    s.position.set(x, y, z);
    s.userData.size = size;
    group.add(s);
    return s;
  });
  stars[1]!.visible = false;
  return {
    group,
    /** Whether a visitor's dream has a star too. */
    second: (on: boolean) => (stars[1]!.visible = on),
    /** `born` runs from 0 to 1 while they light up, and past 1 they only twinkle. `dark` hides them by day. */
    move(s: number, born: number, dark: number) {
      stars.forEach((star, i) => {
        const k = THREE.MathUtils.clamp(born * 1.4 - i * 0.4, 0, 1);
        star.scale.setScalar(star.userData.size * (0.35 + 0.65 * k + 1.6 * Math.sin(k * Math.PI) ** 2) * (0.93 + 0.07 * Math.sin(s * (1.3 + i * 0.4))));
        star.material.opacity = Math.min(1, k * 3) * dark;
      });
    },
  };
}
export type Stars = ReturnType<typeof buildStars>;

export function buildLaunch(finish: (m: THREE.MeshStandardMaterial) => THREE.MeshStandardMaterial, name: string, city: THREE.Object3D, tower: THREE.Object3D) {
  const group = new THREE.Group();
  const paint = finish(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }));
  const pane = new THREE.MeshStandardMaterial({ color: 0x3b3320, emissive: 0xffcf7a, emissiveIntensity: 1.1, roughness: 0.3 });
  const rocket = buildRocket(paint, pane, name);
  const ship = rocket.group;
  const stand = new THREE.Group();
  stand.add(rocket.made(towerShape));
  const arms = ([[walkShape, ARMS.walk, 1.9], [capShape, ARMS.cap, 1.5]] as const).map(([shape, { at, turn }, away]) => {
    const arm = rocket.made(shape);
    arm.position.set(...(at as [number, number, number]));
    arm.userData = { on: -turn, off: -turn - away };
    stand.add(arm);
    return arm;
  });
  const ring = new Massing(siloFinish);
  silo(ring);
  const collar = ring.build(paint, pane);
  stand.add(rocket.made(pad));
  group.add(ship, stand, collar);

  // The hole. First it is marked where the ground can be seen, then everything behind it is taken away there, and
  // then its walls and whatever stands in it are drawn.
  const hole = new THREE.Group();
  const mouth = new THREE.CircleGeometry(HOLE.r, 72).rotateX(-Math.PI / 2);
  const mark = new THREE.Mesh(mouth, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilZPass: THREE.ReplaceStencilOp }));
  mark.renderOrder = 1;
  const clear = new THREE.Mesh(mouth, new THREE.ShaderMaterial({
    vertexShader: 'void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'void main() { gl_FragDepth = 1.0; gl_FragColor = vec4(0.004, 0.003, 0.01, 1.0); }',
    depthFunc: THREE.AlwaysDepth, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc,
  }));
  clear.renderOrder = 2;
  const lining = plates();
  lining.repeat.set(14, HOLE.deep / 2.2);
  lining.offset.y = 0.12;
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(HOLE.r, HOLE.r, HOLE.deep, 72, 1, true).translate(0, -HOLE.deep / 2, 0), new THREE.MeshBasicMaterial({ map: lining, side: THREE.BackSide, fog: false }));
  wall.renderOrder = 3;
  hole.add(mark, clear, wall);
  // The ground of the square is a little under the foot of the tower
  hole.position.y = -0.045;
  group.add(hole);
  const floor = floorOf(city, tower.position);
  [ship, stand, collar].forEach((part) => part.traverse((o) => (o.renderOrder = 3)));
  tower.traverse((o) => {
    o.userData.order = o.renderOrder;
    o.renderOrder += 3;
  });

  // A line of light that runs round before the ground moves
  const line = new THREE.Mesh(new THREE.RingGeometry(HOLE.r + 0.02, HOLE.r + 0.2, 120, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xb98cff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
  line.position.y = 0.03;
  line.renderOrder = 4;
  group.add(line);

  const soft = round([[0, 1], [0.25, 0.5], [0.6, 0.12], [1, 0]]);
  const glow = (colour: number) => new THREE.MeshBasicMaterial({ map: soft, color: colour, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const fire = new THREE.Mesh(new THREE.PlaneGeometry(64, 64).rotateX(-Math.PI / 2), glow(0xff9a45));
  fire.position.y = 0.55;
  group.add(fire);

  // Three thin blue flames under the orbiter, and a wide column of fire under each booster
  const uT = { value: 0 };
  const [main, boost] = [{ value: 0 }, { value: 0 }];
  const fuel = (power: { value: number }, hot: number, cold: number) => new THREE.ShaderMaterial({ uniforms: { uT, uPower: power, uHot: { value: new THREE.Color(hot) }, uCold: { value: new THREE.Color(cold) } }, vertexShader: flameVertex, fragmentShader: flameFragment, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const cone = (top: number, foot: number) => new THREE.CylinderGeometry(top, foot, 1, 22, 14, true).translate(0, -0.5, 0);
  const [blue, wide, core] = [fuel(main, 0xe8f2ff, 0x5a86ff), fuel(boost, 0xfff1d2, 0xff7a22), fuel(boost, 0xffffff, 0xffe2a0)];
  const [thin, column, inner] = [cone(0.25, 0.1), cone(0.44, 1.05), cone(0.34, 0.62)];
  const jets = ENGINES.map(([x, z]) => {
    const jet = new THREE.Mesh(thin, blue);
    jet.position.set(x, -0.5, z);
    rocket.orbiter.add(jet);
    return jet;
  });
  const columns = [rocket.left, rocket.right].flatMap((b) => [column, inner].map((shape, i) => {
    const mesh = new THREE.Mesh(shape, i ? core : wide);
    mesh.position.y = -0.05;
    mesh.userData.long = i ? 7.5 : 10.5;
    // In front of the smoke, which would swallow it
    mesh.renderOrder = 5;
    b.add(mesh);
    return mesh;
  }));
  const glares = [rocket.left, rocket.right, rocket.orbiter].map((b, i) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color: i === 2 ? 0x9fc0ff : 0xffb060, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
    s.position.set(0, -0.8, i === 2 ? 0.6 : 0);
    s.renderOrder = 5;
    b.add(s);
    return s;
  });

  const many = LIGHT ? 300 : 640;
  const smoke = new THREE.BufferGeometry();
  const [at, dice, born] = [new Float32Array(many * 3), new Float32Array(many * 4), new Float32Array(many)];
  let seed = 5;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < many; i++) {
    dice.set([random(), random(), random(), random()], i * 4);
    const u = i / many;
    // First steam from the well, then the engines, then a trail for each booster
    born[i] = u < 0.08 ? LAUNCH.sink[0] + random() * 20 : u < 0.2 ? LAUNCH.burn + random() * 3 : u < 0.62 ? LAUNCH.boost + random() ** 1.5 * 3.2 : 1.7 + random() * (LAUNCH.apart - 1.6);
  }
  smoke.setAttribute('position', new THREE.BufferAttribute(at, 3));
  smoke.setAttribute('dice', new THREE.BufferAttribute(dice, 4));
  smoke.setAttribute('born', new THREE.BufferAttribute(born, 1));
  const cloud = new THREE.ShaderMaterial({ uniforms: { uT: { value: -99 }, uPixels: { value: 800 }, uDark: { value: 1 }, uFire: { value: 0 } }, vertexShader: smokeVertex, fragmentShader: smokeFragment, transparent: true, depthWrite: false });
  const puffs = new THREE.Points(smoke, cloud);
  puffs.frustumCulled = false;
  puffs.renderOrder = 4;
  group.add(puffs);

  // The stars come out as the air gets thin
  const far = new Float32Array(420 * 3);
  for (let i = 0; i < 420; i++) {
    const [turn, tall] = [random() * Math.PI * 2, random() * 1.25 - 0.35];
    const flat = Math.sqrt(Math.max(0, 1 - tall * tall));
    far.set([Math.cos(turn) * flat * 430, tall * 430 + 60, Math.sin(turn) * flat * 430], i * 3);
  }
  const heaven = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(far, 3)), new THREE.PointsMaterial({ color: 0xdfe8ff, size: LIGHT ? 3 : 2.2, sizeAttenuation: false, transparent: true, depthWrite: false, fog: false, opacity: 0 }));
  heaven.frustumCulled = false;
  group.add(heaven);

  const ember = new THREE.Color(1, 0.5, 0.2);
  /** A stage that has let go keeps its speed for a while, and falls behind. `s` counts from there. */
  const behind = (s: number, from: number, up: number) => heightAt(from) + speedAt(from) * s - 5.5 * s * s - up;
  const { smoothstep, smootherstep } = THREE.MathUtils;
  return {
    group,
    /** The piece of the square that goes down with the tower. It stands in the city and not in this group. */
    floor,
    ship,
    /** `t` counts from lift-off, `pixels` is how large something one metre away and one metre tall is on screen. */
    set(t: number, dark: number, pixels: number) {
      const c = LAUNCH;
      const up = heightAt(t);
      const rise = smootherstep(t, ...c.rise);
      const lift = smoothstep(t, 0, 2);
      main.value = smoothstep(t, c.burn, c.burn + 1.2);
      boost.value = smoothstep(t, c.boost, c.boost + 0.3) * (1 - smoothstep(t, c.apart - 0.35, c.apart + 0.15));
      const burn = Math.max(main.value * 0.3, boost.value);
      const low = (1 - rise) * -SHIP_DEEP;
      ship.visible = t > c.rise[0] && t < c.space + 1;
      stand.visible = t > c.rise[0] && t < c.space + 0.6;
      const shake = burn * (1 - lift) * 0.022;
      ship.position.set(Math.sin(t * 61) * shake, 0.4 + low + up, Math.cos(t * 47) * shake);
      stand.position.y = 0.4 + low;
      // It turns its side to us before the tank lets go
      ship.rotation.y = -0.95 * smootherstep(t, 2.6, 6.8);
      const swing = smootherstep(t, ...c.arms);
      arms.forEach((arm) => (arm.rotation.y = THREE.MathUtils.lerp(arm.userData.on as number, arm.userData.off as number, swing)));

      const s1 = Math.max(0, t - c.apart);
      for (const [b, side] of [[rocket.left, -1], [rocket.right, 1]] as const) {
        b.visible = s1 < 4;
        b.position.set(side * (BOOSTER.x + 1.6 * s1 + 0.9 * s1 * s1), s1 ? behind(s1, c.apart, up) : 0, -0.35 * s1);
        b.rotation.set(0.12 * s1, 0, -side * 0.34 * s1);
      }
      const s2 = Math.max(0, t - c.alone);
      rocket.tank.position.set(0, s2 ? behind(s2, c.alone, up) : 0, -1.3 * s2 - 0.6 * s2 * s2);
      rocket.tank.rotation.x = -0.2 * s2;

      const out = smootherstep(t, ...c.collar) * (1 - smootherstep(t, ...c.shut));
      collar.visible = out > 0.001;
      collar.position.y = -0.5 * (1 - out);
      hole.visible = floor.visible = t > c.sink[0] && t < c.tower[1];
      floor.position.y = -TOWER_DEEP * smootherstep(t, ...c.sink) * (1 - smootherstep(t, ...c.tower));
      // Its lights come on as the tower goes down, and turn from violet to the colour of fire
      wall.material.color.setRGB(0.62, 0.36, 1).lerp(ember, burn).multiplyScalar(smoothstep(t, c.sink[0], c.sink[0] + 2.4) * (0.95 + 0.05 * Math.sin(t * 2.3)));
      const round = smootherstep(t, ...c.seam);
      line.visible = round > 0 && t < c.sink[0] + 2.5;
      line.geometry.setDrawRange(0, Math.floor(round * 120) * 6);
      line.material.opacity = 0.95 * (1 - smoothstep(t, c.sink[0], c.sink[0] + 2.4));
      uT.value = t;
      jets.forEach((jet, i) => {
        jet.visible = main.value > 0.01;
        jet.scale.set(1, (1.25 + 0.08 * Math.sin(t * (37 + i * 5))) * main.value, 1);
      });
      const reach = 0.62 + 0.38 * smoothstep(t, 0.4, 2.4);
      columns.forEach((f, i) => {
        f.visible = boost.value > 0.01;
        f.scale.set(0.9 + 0.35 * reach, (f.userData.long as number) * reach * boost.value * (0.95 + 0.05 * Math.sin(t * (29 + i * 7))), 0.9 + 0.35 * reach);
      });
      glares.forEach((g, i) => {
        const power = i === 2 ? main.value * 0.35 : boost.value * 0.62;
        g.scale.setScalar(i === 2 ? 3 : 8 + 3 * boost.value);
        g.material.opacity = power;
        g.visible = power > 0.01;
      });
      heaven.material.opacity = 0.9 * dark * smoothstep(t, 3, 6.5) * (1 - smoothstep(t, c.space, c.space + 1));
      heaven.visible = heaven.material.opacity > 0.01;
      const near = 1 - smoothstep(up, 4, 60);
      fire.material.opacity = burn * near * (0.6 + 0.06 * Math.sin(t * 37));
      fire.visible = burn > 0.01;
      cloud.uniforms.uT!.value = t;
      cloud.uniforms.uDark!.value = dark;
      cloud.uniforms.uFire!.value = burn * near;
      cloud.uniforms.uPixels!.value = pixels;
      puffs.visible = t < c.space + 1;
    },
    dispose() {
      tower.traverse((o) => (o.renderOrder = (o.userData.order as number | undefined) ?? 0));
      // The surfaces belong to the city, and so do the points
      floor.children.forEach((o) => (o as THREE.Mesh).geometry.setIndex(null));
      lining.dispose();
      group.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!(o instanceof THREE.Sprite)) m.geometry?.dispose?.();
        (m.material as THREE.Material | undefined)?.dispose();
      });
      rocket.dispose();
      soft.dispose();
    },
  };
}
export type Launch = ReturnType<typeof buildLaunch>;
