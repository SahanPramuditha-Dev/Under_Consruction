import * as THREE from 'three';
import { HOLE } from './mouth';
import { LIGHT } from '../massing';
import { plates } from '../plates';
import type { Delivery, DeliveryCues, Shot } from '../delivery';
import type { Plane } from '../../blackbird';
import { buildPlane } from './darkstar';
import { glowPicture, jetRoom, SHINE, STANDS } from './jet';
import { Flow, soft } from './smooth';

/*
 * The runway opens and the SR-71 comes up out of the ground, or it comes home and goes down again.
 * As in the letter's film, everything is worked out from one clock. Places are given as on the plan of the airport.
 */

const { clamp, degToRad, lerp, smoothstep } = THREE.MathUtils;
const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** How large the jet is in the city. */
const SIZE = 0.38;
const HIGH = STANDS * SIZE;
export const CLOUD = 46;

/** Seconds after the start of the way out. */
const OUT = { seam: 2.6, doors: [3.3, 6.6], rise: [5.4, 11.8], one: 12.9, two: 13.9, burn: 15.4, roll: 16.9 } as const;
/** The visitor has seen the doors open from the cockpit, so the picture from outside begins while they still slide apart. */
const FROM = 6.1;
/** And of the way home. */
const HOME = { touch: 7, stop: 11.6, sink: [13.6, 19.4], doors: [18.6, 21.8], end: 25 } as const;

/** The ways of the camera: how far round the jet, how far away, how high, where it looks and how wide. They never stop between two points. */
const WAY = {
  turn: new Flow([[FROM - 1, 52], [12.2, 126], [OUT.roll + 0.5, 154]], 6), away: new Flow([[FROM - 1, 20], [12.4, 15.2], [OUT.roll + 0.5, 13]]), up: new Flow([[FROM - 1, 14.4], [12.2, 4.4], [OUT.roll + 0.5, 2.3]], -0.6),
  look: new Flow([[FROM - 1, -0.7], [11.4, 0.8], [OUT.roll, 1.2]]), lens: new Flow([[FROM, 37], [13, 36.4], [OUT.roll + 0.6, 41], [OUT.roll + 5, 52]]),
};
const BACK = {
  turn: new Flow([[7, 34], [19, 72], [HOME.end + 1, 84]]), away: new Flow([[7, 17], [HOME.end + 1, 18]]), up: new Flow([[7, 2.4], [12.6, 5], [18.6, 14], [HOME.end + 1, 19.4]]), lens: new Flow([[0, 46], [9, 40], [HOME.end + 1, 38]]),
};
/** The larger of two values, without a corner where they cross. */
const larger = (a: number, b: number, round: number) => (a + b + Math.sqrt((a - b) ** 2 + round * round) - round) / 2;

export function buildRunway({ airport, renderer, tall, home, plane = 'blackbird' }: { airport: THREE.Group; renderer: THREE.WebGLRenderer; tall: boolean; home: boolean; plane?: Plane }): Delivery & { cut: boolean; opens: typeof OUT; from: number } {
  const group = new THREE.Group();
  airport.updateWorldMatrix(true, true);
  const A = (x: number, y: number, z: number, into = v3(0, 0, 0)) => airport.localToWorld(into.set(x, y, z));
  /** Its own copy of the airport's place, so everything below can be given as on the plan. */
  const field = new THREE.Group();
  airport.matrixWorld.decompose(field.position, field.quaternion, field.scale);
  group.add(field);
  const spot = glowPicture();
  const junk: { dispose(): void }[] = [spot];

  /* ---------- the opening ---------- */

  const { x: HX, z: HZ, w, d, deep, top } = HOLE;
  const mouth = new THREE.PlaneGeometry(w * 2, d * 2).rotateX(-Math.PI / 2);
  const mark = new THREE.Mesh(mouth, new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, transparent: true, stencilWrite: true, stencilRef: 2, stencilZPass: THREE.ReplaceStencilOp }));
  const clear = new THREE.Mesh(mouth, new THREE.ShaderMaterial({
    vertexShader: 'void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'void main() { gl_FragDepth = 1.0; gl_FragColor = vec4(0.002, 0.003, 0.006, 1.0); }',
    transparent: true, depthFunc: THREE.AlwaysDepth, stencilWrite: true, stencilRef: 2, stencilFunc: THREE.EqualStencilFunc,
  }));
  const hole = new THREE.Group();
  hole.position.set(HX, top + 0.035, HZ);
  hole.add(mark, clear);
  mark.renderOrder = 1;
  clear.renderOrder = 2;
  field.add(hole);
  const inHole = { stencilWrite: true, stencilRef: 2, stencilFunc: THREE.EqualStencilFunc, transparent: true } as const;
  const lining = plates();
  lining.repeat.set(4, 5);
  junk.push(lining);
  const wallPaint = new THREE.MeshBasicMaterial({ map: lining, side: THREE.BackSide, fog: false, ...inHole });
  const walls = new THREE.Mesh(new THREE.BoxGeometry(w * 2, deep, d * 2).translate(0, -deep / 2, 0), wallPaint);
  walls.renderOrder = 3;
  hole.add(walls);

  // The two halves of the runway: exactly what lies there, so nobody can see it before it moves
  const halves = [-1, 1].map((side) => ({ side, leaf: new THREE.Group(), plane: new THREE.Plane() }));
  const [a, b, c] = [v3(0, 0, 0), v3(0, 0, 0), v3(0, 0, 0)];
  const back = airport.matrixWorld.clone().invert();
  renderer.localClippingEnabled = true;
  airport.traverse((o) => {
    const mesh = o as THREE.Mesh<THREE.BufferGeometry, THREE.Material>;
    if (!mesh.isMesh || (mesh as unknown as THREE.InstancedMesh).isInstancedMesh || !mesh.visible || Array.isArray(mesh.material) || !mesh.geometry.attributes.surface) return;
    const { index, attributes } = mesh.geometry;
    const at = attributes.position!;
    const local = back.clone().multiply(mesh.matrixWorld);
    const kept: number[] = [];
    const many = index ? index.count : at.count;
    for (let i = 0; i < many; i += 3) {
      const three = [0, 1, 2].map((k) => (index ? index.getX(i + k) : i + k)) as [number, number, number];
      [a, b, c].forEach((q, k) => q.fromBufferAttribute(at, three[k]!));
      if (local.elements[12] || local.elements[13]) [a, b, c].forEach((q) => q.applyMatrix4(local));
      if (Math.max(a.y, b.y, c.y) > 0.2 || Math.min(a.y, b.y, c.y) < 0.05) continue;
      if (Math.max(a.x, b.x, c.x) < HX - w || Math.min(a.x, b.x, c.x) > HX + w || Math.max(a.z, b.z, c.z) < HZ - d || Math.min(a.z, b.z, c.z) > HZ + d) continue;
      kept.push(...three);
    }
    if (!kept.length) return;
    for (const half of halves) {
      const piece = new THREE.BufferGeometry();
      for (const [name, values] of Object.entries(attributes)) piece.setAttribute(name, values);
      piece.setIndex(kept);
      const paint = Object.assign(mesh.material.clone(), { onBeforeCompile: mesh.material.onBeforeCompile, customProgramCacheKey: mesh.material.customProgramCacheKey, clippingPlanes: [half.plane], opacity: 1, ...inHole });
      const copy = new THREE.Mesh(piece, paint);
      copy.matrixAutoUpdate = false;
      copy.matrix.copy(local);
      copy.renderOrder = 4;
      copy.frustumCulled = false;
      copy.receiveShadow = true;
      half.leaf.add(copy);
      junk.push(paint, { dispose: () => piece.setIndex(null) });
    }
  });
  const steel = new THREE.MeshStandardMaterial({ color: 0x3b4149, roughness: 0.5, metalness: 0.4, transparent: true });
  const stripes = (() => {
    const pic = document.createElement('canvas');
    [pic.width, pic.height] = [512, 32];
    const pen = pic.getContext('2d')!;
    pen.fillStyle = '#101216';
    pen.fillRect(0, 0, 512, 32);
    pen.fillStyle = '#e0a92f';
    for (let i = -1; i < 17; i++) {
      pen.beginPath();
      [[i * 32, 32], [i * 32 + 16, 32], [i * 32 + 32, 0], [i * 32 + 16, 0]].forEach(([x, y], k) => (k ? pen.lineTo(x!, y!) : pen.moveTo(x!, y!)));
      pen.fill();
    }
    const map = new THREE.CanvasTexture(pic);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    return map;
  })();
  const warning = new THREE.MeshStandardMaterial({ map: stripes, roughness: 0.6, transparent: true });
  const inside = Object.assign(warning.clone(), inHole);
  junk.push(steel, stripes, warning, inside);
  halves.forEach(({ leaf, side }) => {
    // Its thick front edge
    const edge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.42, d * 2), inside);
    edge.position.set(HX + side * 0.08, top - 0.23, HZ);
    edge.renderOrder = 4;
    leaf.add(edge);
    field.add(leaf);
  });
  // A frame of lamps round the opening
  const lamps: THREE.Sprite[] = [];
  for (const [lx, lz] of [...[-7.4, -4.4, -1.5, 1.5, 4.4, 7.4].flatMap((x) => [[x, -4.42], [x, 4.42]]), [-7.4, 0], [7.4, 0]] as [number, number][]) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: spot, color: 0xffa630, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    s.position.set(HX + lx, 0.3, HZ + lz);
    s.renderOrder = 8;
    field.add(s);
    lamps.push(s);
  }
  const line = new THREE.Mesh(new THREE.PlaneGeometry(0.14, d * 2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffc766, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, toneMapped: false }));
  line.position.set(HX, top + 0.05, HZ);
  line.renderOrder = 5;
  field.add(line);
  // Light that stands in the opening
  const shine = new THREE.Mesh(new THREE.BoxGeometry(w * 1.96, 4.6, d * 1.96).translate(0, 2.3, 0), new THREE.ShaderMaterial({
    uniforms: { uShow: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: 'varying float vUp; void main() { vUp = position.y / 4.6; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform float uShow; varying float vUp; void main() { gl_FragColor = vec4(vec3(0.62, 0.8, 1.0) * uShow * pow(max(0.0, 1.0 - vUp), 2.4) * 0.13, 1.0); }',
  }));
  shine.position.set(HX, top, HZ);
  shine.renderOrder = 5;
  field.add(shine);

  /* ---------- the platform and the jet on it ---------- */

  const deck = new THREE.Group();
  const plate = new THREE.Mesh(new THREE.BoxGeometry(w * 2 - 0.06, 0.3, d * 2 - 0.06), Object.assign(steel.clone(), inHole));
  plate.position.y = -0.15;
  const rims = [[w * 2 - 0.06, 0.34, 0, -d + 0.2], [w * 2 - 0.06, 0.34, 0, d - 0.2], [0.34, d * 2 - 0.7, -w + 0.2, 0], [0.34, d * 2 - 0.7, w - 0.2, 0]].map(([lw, ld, x, z]) => {
    const g = new THREE.PlaneGeometry(lw!, ld!).rotateX(-Math.PI / 2);
    const rim = new THREE.Mesh(g, inside);
    rim.position.set(x!, 0.006, z!);
    return rim;
  });
  const post = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, deep, 24).translate(0, -deep / 2 - 0.3, 0), plate.material);
  deck.add(plate, ...rims, post);
  deck.traverse((o) => (o.renderOrder = 4));
  deck.position.set(HX, top, HZ);
  junk.push(plate.material);
  field.add(deck);

  const jet = buildPlane(plane);
  // The light of the hangar goes with it, and the lamps of the airport add only a little
  const room = jetRoom(renderer);
  junk.push(room);
  jet.mirror(room.texture, SHINE);
  jet.own(1, 0.2);
  jet.group.scale.setScalar(SIZE);
  jet.group.rotation.order = 'YZX';
  jet.materials.forEach((m) => (m.transparent = true));
  jet.group.traverse((o) => (o.renderOrder ||= 5));
  jet.group.traverse((o) => (o as THREE.Mesh).isMesh && ((o as THREE.Mesh).castShadow = false));
  field.add(jet.group);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(15, 9).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: spot, color: 0x04060a, transparent: true, opacity: 0, depthWrite: false }));
  shadow.renderOrder = 4.5;
  field.add(shadow);

  /* smoke round the opening, and behind the engines */
  const puffMap = (() => {
    const pic = document.createElement('canvas');
    pic.width = pic.height = 128;
    const pen = pic.getContext('2d')!;
    let dice = 11;
    const random = () => (dice = (dice * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 26; i++) {
      const [turn, r] = [random() * Math.PI * 2, random() ** 0.7 * 34];
      const [x, y, size] = [64 + Math.cos(turn) * r, 64 + Math.sin(turn) * r * 0.8, 14 + random() * 16];
      const g = pen.createRadialGradient(x, y, 0, x, y, size);
      g.addColorStop(0, 'rgba(255,255,255,0.26)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      pen.fillStyle = g;
      pen.fillRect(0, 0, 128, 128);
    }
    return new THREE.CanvasTexture(pic);
  })();
  junk.push(puffMap);
  let dice = 5;
  const random = () => (dice = (dice * 16807) % 2147483647) / 2147483647;
  const puff = () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffMap, transparent: true, opacity: 0, depthWrite: false, rotation: random() * 6 }));
    s.renderOrder = 5.5;
    field.add(s);
    return { s, a: random(), b: random(), c: random(), d: random() };
  };
  const steam = Array.from({ length: LIGHT ? 16 : 30 }, puff);
  const dust = Array.from({ length: home ? 14 : LIGHT ? 22 : 44 }, puff);
  /** Pieces of cloud that fly past, so that the way through the cloud is seen as a way. The flight goes on with its own. */
  const shreds = Array.from({ length: home ? 0 : LIGHT ? 12 : 22 }, puff);
  shreds.forEach(({ s }) => Object.assign(s.material, { fog: false, toneMapped: false }));

  /* the parachute that stops it */
  const chute = new THREE.Group();
  if (home) {
    const cloth = new THREE.MeshStandardMaterial({ color: 0xff7a26, roughness: 0.9, side: THREE.DoubleSide, emissive: 0x7a2a08, emissiveIntensity: 0.5, transparent: true });
    const g = new THREE.SphereGeometry(1.7, 28, 10, 0, Math.PI * 2, 0.16, 1.25);
    const at = g.attributes.position!;
    for (let i = 0; i < at.count; i++) {
      const k = 1 + 0.05 * Math.cos(Math.atan2(at.getZ(i), at.getX(i)) * 14);
      at.setXYZ(i, at.getX(i) * k, at.getY(i), at.getZ(i) * k);
    }
    g.computeVertexNormals();
    const canopy = new THREE.Mesh(g.rotateZ(-Math.PI / 2).translate(3.4, 0, 0), cloth);
    const cords: number[] = [];
    for (let i = 0; i < 14; i++) cords.push(0, 0, 0, 3.75, Math.cos((i / 14) * Math.PI * 2) * 1.68, Math.sin((i / 14) * Math.PI * 2) * 1.68);
    const strings = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(cords, 3)), new THREE.LineBasicMaterial({ color: 0xe9dcc8, transparent: true, opacity: 0.6 }));
    canopy.renderOrder = strings.renderOrder = 5;
    chute.add(canopy, strings);
    junk.push(cloth, strings.material);
  }
  field.add(chute);

  /* ---------- where the jet is ---------- */

  const TOP = 38;
  const RAMP = 5;
  const along = (r: number) => {
    const k = clamp(r / RAMP, 0, 1);
    return r <= 0 ? 0 : TOP * (RAMP * (k ** 3 - k ** 4 / 2) + Math.max(0, r - RAMP));
  };
  const climb = (r: number) => 0.62 * smoothstep(r, 3.1, 6);
  const heights = [0];
  const STEP = 0.02;
  for (let r = 0; r < 20; r += STEP) heights.push(heights[heights.length - 1]! + Math.tan(climb(r)) * TOP * smoothstep(r, 0, RAMP) * STEP);
  const heightAt = (r: number) => {
    const i = clamp(r / STEP, 0, heights.length - 2);
    return lerp(heights[Math.floor(i)]!, heights[Math.floor(i) + 1]!, i % 1);
  };
  let gone: number = OUT.roll;
  while (heightAt(gone - OUT.roll) < CLOUD) gone += 0.05;
  /** Down to the runway from the east, a gentle flare, and the parachute. */
  const TOUCH = HX + 44;
  const FAST = 27;
  const landAt = (t: number, into: THREE.Vector3) => {
    const s = t - HOME.touch;
    if (s < 0) return into.set(TOUCH - FAST * s, HIGH + top + 0.9 * (1 - Math.exp(s * 1.2)) + 0.98 * Math.max(0, -s - 0.8) ** 2.02 * 1.2, HZ);
    const long = HOME.stop - HOME.touch;
    const p = (FAST * long) / 44;
    return into.set(HX + 44 * (1 - clamp(s / long, 0, 1)) ** p, HIGH + top, HZ);
  };
  const level = (t: number) => (home ? -deep * 0.92 * soft(t, ...HOME.sink) : -deep * 0.92 * (1 - soft(t, ...OUT.rise)));
  /** The jet's place on the plan at a moment. */
  const jetAt = (t: number, into = v3(0, 0, 0)) => {
    if (home) {
      landAt(t, into);
      into.y += level(t);
      return into;
    }
    const r = t - OUT.roll;
    return into.set(HX - along(r), HIGH + top + level(t) + heightAt(r), HZ);
  };

  /* ---------- the camera ---------- */

  const seen: Shot = { at: v3(0, 0, 0), look: v3(0, 0, 0), lens: 40, lean: 0 };
  const [p, q, e, l] = [v3(0, 0, 0), v3(0, 0, 0), v3(0, 0, 0), v3(0, 0, 0)];
  const far = tall ? 1.08 : 1;
  /** Round a place: 0 is in front of the nose, 90 on the side of the sea, 180 behind. */
  const round = (x: number, y: number, turn: number, away: number, up: number, into: THREE.Vector3) => into.set(x - Math.cos(degToRad(turn)) * away, y + up, HZ + Math.sin(degToRad(turn)) * away);
  function view(t: number): Shot {
    if (!home) {
      const [turn, away, up] = [WAY.turn.at(t), WAY.away.at(t) * far, WAY.up.at(t)];
      round(HX, 0, turn, away, up, e);
      l.set(HX, WAY.look.at(t), HZ);
      // It stays behind at first, and then flies after it
      const r = t - OUT.roll;
      jetAt(t, p);
      const follow = soft(r, 0.15, 4.9);
      q.copy(p).add(v3(lerp(10, 15, soft(r, 2, 7)) * Math.sqrt(far), lerp(2.6, -1.6, soft(r, 3, 7.5)), lerp(7, 3.6, soft(r, 2, 7))));
      q.y = larger(q.y, 1.6, 0.8);
      e.lerp(q, follow);
      l.lerp(p, soft(r, -0.6, 1.4));
      seen.lens = WAY.lens.at(t) + (tall ? 20 : 0);
      seen.lean = -0.06 * soft(r, 4, 7);
    } else {
      jetAt(t, p);
      // Beside it on the way down, then it rolls towards the camera, and the camera walks round to see it sink
      q.copy(p).add(v3(lerp(-13, -11, soft(t, 0, 6)) * Math.sqrt(far), lerp(3.4, 1.4, soft(t, 1, 6)), lerp(5, 11, soft(t, 0, 6))));
      q.y = larger(q.y, 1.5, 0.8);
      round(HX, 0, BACK.turn.at(t), BACK.away.at(t) * far, BACK.up.at(t), e);
      e.lerpVectors(q, e, soft(t, 6, 12.5));
      l.copy(p).lerp(q.set(HX, 0.4, HZ), soft(t, 12, 16));
      seen.lens = BACK.lens.at(t) + (tall ? 20 : 0);
      seen.lean = 0;
    }
    A(e.x, e.y, e.z, seen.at);
    A(l.x, l.y, l.z, seen.look);
    return seen;
  }

  /* ---------- the clock ---------- */

  const cues: DeliveryCues = home
    ? { scan: 0, lock: 0, go: 0, wait: 0, roll: HOME.touch, drop: 0, shut: HOME.doors[1], up: 0, clouds: 1e6, words: HOME.stop + 0.6, end: HOME.end }
    : { scan: OUT.seam, lock: OUT.one, go: OUT.two, wait: OUT.burn, roll: OUT.roll, drop: 1e6, shut: 1e6, up: OUT.roll + 3.2, clouds: gone - 0.7, words: 1e6, end: gone + 9 };
  const flash = (t: number, at: number) => (t < at ? 0 : Math.exp(-(((t - at - 0.16) / 0.17) ** 2)) + 0.35 * Math.exp(-(t - at) * 5));
  const NIGHT = new THREE.Color(0.1, 0.125, 0.23);
  const mist = new THREE.Color();
  let moment = 0;
  function set(t: number, night: number, camera: THREE.Camera, sky: THREE.Color, fog: THREE.Fog) {
    moment = t;
    const open = home ? 1 - soft(t, ...HOME.doors) : soft(t, ...OUT.doors);
    const drop = home ? 1 - soft(t, HOME.doors[1] - 0.5, HOME.doors[1]) : soft(t, OUT.doors[0] - 0.4, OUT.doors[0] + 0.5);
    const shown = home ? t < HOME.doors[1] + 0.2 : t > OUT.doors[0] - 0.5;
    hole.visible = deck.visible = shown;
    halves.forEach(({ leaf, side, plane }) => {
      leaf.visible = shown && open < 0.999;
      leaf.position.set(side * w * open, -0.3 * drop, 0);
      // Only its own half is drawn, wherever it has moved to
      p.set(side, 0, 0).applyQuaternion(field.quaternion);
      plane.setFromNormalAndCoplanarPoint(p, A(HX + side * w * open, 0, HZ, q));
    });
    const down = level(t);
    deck.position.y = top + down;
    lining.offset.y = 0;
    const busy = home ? soft(t, HOME.sink[0] - 1, HOME.sink[0]) * (1 - soft(t, HOME.doors[1], HOME.doors[1] + 0.8)) : soft(t, 0.8, 1.6) * (1 - soft(t, OUT.rise[1], OUT.rise[1] + 1.2));
    wallPaint.color.setRGB(0.55, 0.72, 1).multiplyScalar(0.25 + 0.95 * open);
    lamps.forEach((s, i) => {
      const k = Math.max(0, Math.sin(t * 5.2 - i * 0.5)) ** 2;
      s.material.opacity = busy * (0.2 + 0.8 * k);
      s.scale.setScalar(0.5 + 0.7 * k);
    });
    line.material.opacity = home ? 0 : soft(t, OUT.seam, OUT.seam + 0.4) * (1 - soft(t, OUT.doors[0] + 0.3, OUT.doors[0] + 1.2));
    line.scale.z = home ? 1 : Math.max(0.001, soft(t, OUT.seam, OUT.doors[0]));
    const glow = open * clamp(-down / 4, 0, 1) * (0.5 + 0.5 * night);
    shine.material.uniforms.uShow!.value = glow;
    shine.visible = glow > 0.01;

    // The jet: the engines light one after the other, each with a green flash
    jetAt(t, jet.group.position);
    const r = t - OUT.roll;
    const power = home ? 0 : 0.16 * soft(t, OUT.one, OUT.one + 0.8) + 0.84 * soft(t, OUT.burn, OUT.burn + 1);
    const green = home ? 0 : Math.max(flash(t, OUT.one), flash(t, OUT.two));
    const dark = plane === 'darkstar';
    // The green flash belongs to the SR-71; the Darkstar's fire turns blue
    jet.burn(t, home ? 0.12 * (1 - soft(t, 0, 6)) : dark ? Math.max(power * 1.25, 0.5 * green) : power, dark ? 0 : green, home ? 0.35 : Math.max(power, 0.2 * soft(t, OUT.one, OUT.two)));
    if (!home) {
      const only = t < OUT.two;
      jet.flames.forEach((f, i) => (f.visible &&= !only || i < 2));
    }
    jet.group.visible = home ? down > -deep * 0.9 : down > -deep * 0.92 || t > OUT.rise[0];
    let nose = 0;
    if (home) nose = 0.15 * soft(t, 1.5, 5) * (1 - soft(t, HOME.touch + 0.5, HOME.touch + 1.9)) - 0.16 * (1 - soft(t, 1, 5));
    else nose = larger(climb(r + 0.4), 0.2 * soft(r, 2.1, 3.5) * (1 - soft(r, 3.7, 5.4)), 0.05);
    // The engines push against the brakes, and the nose goes down a little until they let go
    const held = home ? 0 : 0.018 * soft(t, OUT.burn, OUT.burn + 1.1) * (1 - soft(r, 0, 1.3));
    jet.group.rotation.set(0.12 * Math.sin(r * 0.7) * smoothstep(r, 5, 8), 0, -nose + held);
    if (!home) jet.group.position.y += Math.sin(nose) * 1.1 * (1 - smoothstep(r, 3.4, 4.6));
    jet.wheels(home ? soft(t, 0.4, 2.6) : 1 - soft(r, 3.9, 5.6));
    jet.lights(t, 0.4 + 0.5 * night, home ? 0.8 * (1 - soft(t, HOME.stop, HOME.stop + 1)) : 0.7 * soft(t, OUT.rise[1] - 2, OUT.rise[1]) * (1 - soft(r, 4, 5.5)));
    const high = jet.group.position.y - HIGH - top;
    shadow.visible = high > -0.4 && high < 14 && jet.group.position.x < HX + 52;
    shadow.position.set(jet.group.position.x + 0.8, top + 0.04, HZ);
    (shadow.material as THREE.MeshBasicMaterial).opacity = 0.85 * (1 - clamp(high / 14, 0, 1)) * (1 - 0.4 * night) * clamp(1 + high * 2.5, 0, 1);

    chute.visible = home && t > HOME.touch + 0.5 && t < HOME.stop + 0.9;
    if (chute.visible) {
      const out = soft(t, HOME.touch + 0.5, HOME.touch + 1.2);
      const loose = soft(t, HOME.stop - 0.6, HOME.stop + 0.8);
      chute.position.set(jet.group.position.x + 5.4, 1.35 - 0.95 * loose, HZ);
      chute.scale.set(lerp(0.3, 1, out), lerp(0.12, 1, out) * (1 - 0.86 * loose), lerp(0.12, 1, out) * (1 + 0.2 * loose));
      chute.rotation.set(0, Math.sin(t * 2.6) * 0.06, Math.sin(t * 3.3) * 0.04);
    }

    // Cold air falls over the edge of the opening, and the engines blow dust behind the jet
    mist.setRGB(0.86, 0.88, 0.9).lerp(NIGHT, night * 0.72);
    steam.forEach(({ s, a: k1, b: k2, c: k3, d: k4 }) => {
      const from = home ? HOME.sink[0] + k1 * 5 : OUT.doors[0] + 0.4 + k1 * 6.5;
      const age = t - from;
      const long = 2.4 + k2 * 1.8;
      const u = age / long;
      s.visible = u > 0 && u < 1;
      if (!s.visible) return;
      const side = k3 > 0.5 ? 1 : -1;
      const x = (k4 * 2 - 1) * w;
      s.position.set(HX + x * (1 + 0.25 * u), 0.15 + 0.8 * u, HZ + side * (d * 0.75 + 3.2 * u * (0.5 + k2)));
      s.scale.setScalar(1.4 + 3.6 * u);
      s.material.color.copy(mist);
      s.material.opacity = 0.42 * smoothstep(u, 0, 0.2) * (1 - u) ** 1.2;
    });
    dust.forEach(({ s, a: k1, b: k2, c: k3, d: k4 }, i) => {
      const from = home ? HOME.touch + k1 * 0.25 : OUT.burn + 0.2 + (i / dust.length) * 4.6;
      const age = t - from;
      const long = 1.7 + k2 * 1.8;
      const u = age / long;
      s.visible = u > 0 && u < 1;
      if (!s.visible) return;
      const start = jetAt(from, p).x + (home ? 1 : 6.2);
      const side = k3 > 0.5 ? 1 : -1;
      s.position.set(start + (home ? 3 : 9) * k4 * (1 - Math.exp(-age * 2.4)), 0.35 + (0.7 + k2) * age * 0.7, HZ + side * ((home ? 0.95 : 1.8) + (k4 - 0.5) + age * 1.1));
      s.scale.setScalar((home ? 0.7 : 1.5) + age * (home ? 1.4 : 2.9));
      s.material.color.copy(mist);
      if (!home) s.material.color.lerp(e.set(1, 0.6, 0.34) as unknown as THREE.Color, 0);
      s.material.opacity = (home ? 0.4 : 0.36) * smoothstep(u, 0, 0.12) * (1 - u) ** 1.3;
    });

    // Into the clouds
    const thick = home ? 1 - soft(t, 0.2, 2.6) : soft(t, gone - 2.6, gone - 0.4);
    if (thick > 0) {
      const cloud = mist.setRGB(0.8, 0.83, 0.87).lerp(NIGHT, night);
      sky.lerp(cloud, thick);
      fog.color.copy(sky);
      // The jet itself stays clear, as it is above the clouds
      fog.near = fog.near * ((home ? 6 : 17) / fog.near) ** thick;
      fog.far = fog.far * (34 / fog.far) ** thick;
    }
    shreds.forEach(({ s, a: k1, b: k2, c: k3, d: k4 }, i) => {
      const u = (((t * (0.62 + 0.2 * k2) + i / shreds.length + k1 * 0.1) % 1) + 1) % 1;
      s.visible = thick > 0.02;
      if (!s.visible) return;
      const [way, turn, wide] = [lerp(-46, 15, u), (k3 + i * 0.382) * Math.PI * 2, 5 + 11 * k4];
      const [cos, sin] = [Math.cos(nose), Math.sin(nose)];
      const up = Math.sin(turn) * wide;
      s.position.copy(jet.group.position).add(p.set(way * cos + up * sin, -way * sin + up * cos, Math.cos(turn) * wide));
      s.scale.set(17 + 13 * k2, 8 + 7 * k1, 1);
      s.material.rotation = -0.9 + 0.5 * k3;
      s.material.color.copy(mist).multiplyScalar(k2 > 0.4 ? 1.35 : 0.72);
      s.material.opacity = 0.62 * thick * smoothstep(u, 0, 0.3) * (1 - smoothstep(u, 0.72, 0.98));
    });
    return 0;
  }
  // Everything is sent to the graphics card before it is needed
  set(home ? 0 : OUT.roll, 0, new THREE.PerspectiveCamera(), new THREE.Color(), new THREE.Fog(0));

  return {
    group, cues, view, set, cut: true, opens: OUT, from: home ? 0 : FROM,
    heard(camera) {
      const t = moment;
      const near = 1 / (1 + (jet.group.getWorldPosition(p).distanceTo(camera.position) / 22) ** 2);
      const loud = home ? 0.5 * (1 - soft(t, HOME.stop, HOME.stop + 2.5)) : 0.25 * soft(t, OUT.one, OUT.one + 1) + 0.15 * soft(t, OUT.two, OUT.two + 1) + 0.75 * soft(t, OUT.burn, OUT.burn + 0.7);
      return { drone: 0, effort: 0, jet: loud * near };
    },
    dispose() {
      group.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!(o instanceof THREE.Sprite) && !m.geometry?.attributes.surface) m.geometry?.dispose?.();
        if (!m.geometry?.attributes.surface) (m.material as THREE.Material | undefined)?.dispose?.();
      });
      junk.forEach((x) => x.dispose());
      jet.dispose();
      renderer.localClippingEnabled = false;
    },
  };
}
