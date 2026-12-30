import * as THREE from 'three';
import { along, AXIS, between, deg, glide, ISLAND, Opening, place, R, WAY, type Options } from '../opening/opening';
import { clouds, type Cloud } from './clouds';
import lamps from './lights.webp?url';
import { Soft } from './watch';

/*
 * Space, for the spy mission and for the satellite afterwards. It uses the Earth and the satellite of the opening,
 * but nothing in the opening changes: this is another picture on a canvas of its own, moved by hand.
 *
 * The camera is always somewhere between two views. A view is a function that says where it stands and how it
 * looks, so a change from one to the next is one smooth movement, also when both of them move.
 */

const UP = new THREE.Vector3(0, 1, 0);
const { clamp, lerp } = THREE.MathUtils;

export interface View {
  at: THREE.Vector3;
  turn: THREE.Quaternion;
  lens: number;
}
type Viewer = (seconds: number) => View;

/** Where the satellite waits: high above the sea, south of the island. */
const POST_WAY = WAY - 9;
const HIGH = 17;
const POST = along(POST_WAY).multiplyScalar(R + HIGH);
/** One unit in this picture, in kilometres. */
export const KM = 6371 / R;

export interface Mark {
  lat: number;
  lon: number;
  colour: number;
  /** How large it looks, in CSS pixels. */
  size: number;
  high?: number;
}

const look = new THREE.Matrix4();
/** Standing at `at` and looking at `to`, with `up` at the top. */
function facing(at: THREE.Vector3, to: THREE.Vector3, up: THREE.Vector3, lens: number): View {
  return { at, turn: new THREE.Quaternion().setFromRotationMatrix(look.lookAt(at, to, up)), lens };
}

/** The beam is one ribbon that always faces the camera: a hair-thin bright core in a faint glow, with waves of light that run up it. */
const beamVertex = /* glsl */ `
  uniform vec3 foot; uniform vec3 top; uniform float wide; uniform float pixel;
  varying float vAlong; varying float vAcross; varying float vFar;
  void main() {
    vec3 at = mix(foot, top, position.y);
    float far = distance(cameraPosition, at);
    vec3 side = normalize(cross(top - foot, cameraPosition - at));
    vec3 p = at + side * position.x * clamp(wide, pixel * far * 4.5, pixel * far * 6.5);
    vAlong = position.y; vAcross = position.x; vFar = far;
    gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  }`;
const beamFragment = /* glsl */ `
  uniform float seconds; uniform float power; uniform float reach;
  varying float vAlong; varying float vAcross; varying float vFar;
  void main() {
    float x = abs(vAcross);
    float at = vAlong * reach;
    // Two slow waves over each other, so it never looks like a chain
    float wave = 0.5 + 0.32 * sin(at * 1.5 - seconds * 5.2) + 0.18 * sin(at * 3.7 - seconds * 8.1);
    float core = exp(-x * x * 90.0);
    float glow = exp(-x * x * 9.0) * (1.0 - smoothstep(0.75, 1.0, x));
    float ends = smoothstep(0.0, 0.015, vAlong) * (1.0 - smoothstep(0.965, 0.992, vAlong));
    vec3 c = vec3(0.75, 0.94, 1.0) * core * (0.5 + 0.7 * wave) + vec3(0.1, 0.5, 1.0) * glow * (0.1 + 0.22 * wave);
    gl_FragColor = vec4(c * power * ends * smoothstep(0.12, 0.7, vFar), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

/** A bright point in a soft ring, which can be seen over land, sea and night. */
function pin() {
  const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
  const d = c.getContext('2d')!;
  const g = d.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [at, a] of [[0, 1], [0.32, 1], [0.38, 0.42], [0.78, 0.3], [0.86, 0.85], [0.94, 0.7], [1, 0]] as const) g.addColorStop(at, `rgba(255,255,255,${a})`);
  d.fillStyle = g;
  d.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export class Space extends Opening {
  private from: Viewer;
  private to: Viewer;
  private began = 0;
  private lasts = 0;
  private arrived: (() => void) | null = null;
  private clock = 0;
  private running = false;
  private beam: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private beamPower = 0;
  private dots: { sprite: THREE.Sprite; size: number; from: THREE.Vector3 }[] = [];
  private orbits: THREE.LineLoop[] = [];
  /** While lines are drawn from their first point to their last. */
  private drawing: { from: number; seconds: number } | null = null;
  private sunGoal = new THREE.Vector3();
  private sunSpeed = 0.7;
  private sheet: Cloud[];
  private sheetOver: () => void;
  /** How the satellite is turned away from where it should look, in radians, and how far its panels are out. */
  tilt = { x: 0, y: 0, z: 0 };
  wings = 1;
  /** Looking round the whole Earth by hand. */
  private readonly ease = { lat: new Soft(12), lon: new Soft(80.7), far: new Soft(2.6) };
  private grip = 2.4;
  private gripTo = 2.4;
  globe = { lat: 12, lon: 80.7, far: 2.6, toLat: 12, toLon: 80.7, toFar: 2.6 };
  /** Called for every picture, before it is drawn. */
  onFrame: ((seconds: number, step: number) => void) | null = null;
  onChase: ((share: number) => void) | null = null;
  /** The look at the island from above: how far it is zoomed in, 0 to 1. */
  closer = 0;
  /** Space that is covered by words, in CSS pixels. */
  covered = { left: 0, right: 0, top: 0, bottom: 0 };
  private aside = { x: 0, y: 0 };
  private dot: THREE.Texture | null = null;

  constructor(o: Options) {
    super(o);
    // Only the Earth, the stars and the satellite are needed here
    if (this.santa) this.camera.remove(this.santa.sleigh.group, this.santa.trail.points);
    this.santa = null;
    this.ring.forEach((r) => (r.visible = false));
    this.puffs.forEach((p) => (p.visible = false));
    this.scene.add(this.satellite.group);
    this.satellite.group.position.copy(POST);
    // The solar cells lie so close on their board that from far away the board showed through
    this.satellite.group.traverse((o) => {
      const m = o instanceof THREE.Mesh && o.material;
      if (m instanceof THREE.MeshStandardMaterial && m.map && m.color.getHex() === 0xffffff) Object.assign(m, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -40 });
    });
    // Closer to the ground at night than the opening ever is: finer lights, and round ones where the picture has only squares
    this.scene.children.forEach((o) => {
      const m = (o as THREE.Mesh).material as THREE.ShaderMaterial;
      if (!m?.isShaderMaterial || m.uniforms.detail?.value !== 0) return;
      m.fragmentShader = m.fragmentShader.replace('void main() {', `float lampsAt(vec2 uv) {
    vec2 size = vec2(textureSize(lit, 0)), at = uv * size - 0.5, f = fract(at);
    at -= f;
    vec2 w0 = (1.0 - f) * (1.0 - f) * (1.0 - f) / 6.0, w1 = (4.0 - 6.0 * f * f + 3.0 * f * f * f) / 6.0, w3 = f * f * f / 6.0, w2 = 1.0 - w0 - w1 - w3;
    vec2 g0 = w0 + w1, g1 = w2 + w3, a = (at - 0.5 + w1 / g0) / size, b = (at + 1.5 + w3 / g1) / size;
    return g0.y * (g0.x * texture2D(lit, a).r + g1.x * texture2D(lit, vec2(b.x, a.y)).r) + g1.y * (g0.x * texture2D(lit, vec2(a.x, b.y)).r + g1.x * texture2D(lit, b).r);
  }
  void main() {`).replace('texture2D(lit, vUv).r', 'lampsAt(vUv)');
      new THREE.TextureLoader().loadAsync(lamps).then((map) => {
        if (this.over) return map.dispose();
        map.wrapS = THREE.RepeatWrapping;
        map.anisotropy = 8;
        (m.uniforms.lit!.value as THREE.Texture).dispose();
        m.uniforms.lit!.value = map;
      }, () => {});
    });
    // The opening only looks down or along the edge of the Earth. Here the camera also looks up, where the air gets thinner
    this.scene.children.forEach((o) => {
      const m = (o as THREE.Mesh).material as THREE.ShaderMaterial;
      if (m?.isShaderMaterial && m.side === THREE.BackSide) m.fragmentShader = m.fragmentShader.replace('float light =', 'float rising = dot(cameraPosition, d) / length(cameraPosition);\n    high = mix(high, max(length(cameraPosition) - 100.0, 0.0) + rising * 5.0, smoothstep(-0.02, 0.06, rising));\n    float light =');
    });

    const foot = ISLAND.clone().multiplyScalar(R);
    const steps = 120;
    const shape = new THREE.PlaneGeometry(2, 1, 1, steps).translate(0, 0.5, 0);
    this.beam = new THREE.Mesh(shape, new THREE.ShaderMaterial({
      vertexShader: beamVertex, fragmentShader: beamFragment,
      uniforms: { seconds: { value: 0 }, power: { value: 0 }, foot: { value: foot }, top: { value: POST }, wide: { value: 0.016 }, pixel: { value: 0.001 }, reach: { value: foot.distanceTo(POST) } },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    }));
    this.beam.frustumCulled = false;
    this.beam.renderOrder = 3;
    this.scene.add(this.beam);

    // Clouds around the first part of the way up
    const made = clouds(this.renderer, foot, POST);
    this.sheet = made.list;
    this.sheetOver = made.clear;
    this.sheet.forEach((c) => this.scene.add(c.sprite));
    this.sun.copy(this.sunTo);
    this.sunGoal.copy(this.sunTo);
    this.from = this.to = this.waiting;
  }

  /* ---------- views ---------- */

  private frameOf(at: THREE.Vector3) {
    const up = at.clone().normalize();
    return { up, ahead: AXIS.clone().cross(up).normalize(), side: AXIS };
  }
  private get tall() {
    return Math.max(0, 1 - this.camera.aspect);
  }

  /** Beside the satellite, with the edge of the Earth below it. It never hangs quite still. */
  readonly waiting: Viewer = (s) => {
    const { up, ahead } = this.frameOf(POST);
    const far = 1.42 + this.tall * 0.95;
    const at = POST.clone().addScaledVector(ahead, -far).addScaledVector(up, 0.68 + this.tall * 0.3 + Math.sin(s * 0.23) * 0.04).addScaledVector(AXIS, 0.35 * Math.sin(s * 0.11));
    return facing(at, POST.clone().addScaledVector(up, -0.03), up, 42);
  };
  /** From the side, so the sun that comes up falls on the satellite and on its panels. */
  readonly dawn: Viewer = (s) => {
    const { up, ahead } = this.frameOf(POST);
    const way = ahead.clone().applyAxisAngle(up, (24 - this.tall * 16 + Math.sin(s * 0.13) * 3) * deg);
    const at = POST.clone().addScaledVector(way, -(1.75 + this.tall * 2.3)).addScaledVector(up, 0.62 + this.tall * 0.35);
    return facing(at, POST.clone().addScaledVector(up, -0.36 - this.tall * 0.3), up, 42);
  };
  /** Behind and above it, looking down at the island. `closer` zooms in on it. */
  readonly down: Viewer = (s) => {
    const { up, ahead } = this.frameOf(POST);
    const k = this.closer;
    const at = POST.clone().addScaledVector(up, 0.75).addScaledVector(ahead, 0.32 + Math.sin(s * 0.2) * 0.01);
    const to = ISLAND.clone().multiplyScalar(R);
    const north = ahead.clone();
    return facing(at, to, north, lerp(34 + this.tall * 14, 2.2, 1 - (1 - k) ** 2.2));
  };
  /** The whole Earth, turned by hand. */
  readonly around: Viewer = () => {
    const g = this.globe;
    const at = place(g.lat, g.lon).multiplyScalar(R * (g.far + this.tall * 1.5));
    return facing(at, new THREE.Vector3(), UP, 38);
  };

  /** Up the beam, from just above the island to the satellite. */
  private climb = (share: number): View => {
    const foot = ISLAND.clone().multiplyScalar(R);
    const way = POST.clone().sub(foot);
    const long = way.length();
    way.normalize();
    // Even in how it feels: the height grows by the same share every second, so the clouds pass at a steady pace
    const u = clamp(share, 0, 1);
    const g = 0.9 * u + 0.1 * u * u;
    const high = 0.34 * (Math.exp(Math.log((long - 1.65) / 0.34 + 1) * g) - 1) + 0.2;
    const side = AXIS.clone().addScaledVector(way, -AXIS.dot(way)).normalize();
    const back = way.clone().cross(side);
    const turn = 0.5 + u * 5.2;
    const off = 0.24 + 0.36 * Math.sin(u * Math.PI);
    const at = foot.addScaledVector(way, high).addScaledVector(side, Math.cos(turn) * off).addScaledVector(back, Math.sin(turn) * off);
    const up = back.clone().multiplyScalar(-1).applyAxisAngle(way, Math.sin(u * Math.PI * 2) * 0.45);
    return facing(at, POST, up, 62 - 14 * u);
  };

  /** Moves over to another view, and says when it is there. */
  go(view: Viewer, seconds: number) {
    this.from = this.lasts && this.clock < this.began + this.lasts ? this.held() : this.to;
    this.to = view;
    this.began = this.clock;
    this.lasts = seconds;
    this.arrived?.();
    return new Promise<void>((done) => {
      this.arrived = done;
      if (!seconds) done();
    });
  }
  private held(): Viewer {
    const now = this.see();
    return () => now;
  }
  private see(): View {
    const k = this.lasts ? glide(this.clock, this.began, this.began + this.lasts) : 1;
    if (k >= 1) return this.to(this.clock);
    const [a, b] = [this.from(this.clock), this.to(this.clock)];
    // Between two views of the satellite it goes round it, so the satellite never leaves the picture
    const seen = [a, b].map((w) => POST.clone().sub(w.at).normalize().applyQuaternion(w.turn.clone().invert())) as [THREE.Vector3, THREE.Vector3];
    if (seen.every((d) => d.z < -0.75)) {
      const spin = (from: THREE.Vector3, to: THREE.Vector3) => new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(from, to), k);
      const [oa, ob] = [a.at.clone().sub(POST), b.at.clone().sub(POST)];
      const long = lerp(oa.length(), ob.length(), k);
      const at = oa.normalize().applyQuaternion(spin(oa.clone(), ob.normalize())).multiplyScalar(long).add(POST);
      const turn = a.turn.clone().slerp(b.turn, k);
      const goal = seen[0].clone().applyQuaternion(spin(seen[0], seen[1]));
      const now = POST.clone().sub(at).normalize().applyQuaternion(turn.clone().invert());
      return { at, turn: turn.multiply(new THREE.Quaternion().setFromUnitVectors(goal, now)), lens: lerp(a.lens, b.lens, k) };
    }
    // Round the Earth, never through it
    const [far, near] = [a.at.length(), b.at.length()];
    const way = a.at.clone().normalize();
    const arc = new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(way, b.at.clone().normalize()), k);
    const close = a.at.distanceTo(b.at) < 6;
    const at = close ? a.at.clone().lerp(b.at, k) : way.applyQuaternion(arc).multiplyScalar(lerp(far, near, k));
    return { at, turn: a.turn.clone().slerp(b.turn, k), lens: lerp(a.lens, b.lens, k) };
  }

  /** The race up the beam. It ends in the view beside the satellite. */
  async chase(seconds: number) {
    const start = this.clock;
    this.beamPower = 1;
    this.to = (s) => this.climb((s - start) / seconds);
    this.from = this.to;
    this.lasts = 0;
    this.chasing = { start, seconds };
    await new Promise<void>((done) => (this.arrived = done));
  }
  private chasing: { start: number; seconds: number } | null = null;

  /** The sun: just coming up behind the edge of the Earth, or where it really is now. */
  sunrise() {
    const { up, ahead } = this.frameOf(POST);
    const dip = Math.acos(R / (R + HIGH));
    const angle = -dip + 3.2 * deg;
    this.sunGoal.copy(ahead).applyAxisAngle(up, -9 * deg).multiplyScalar(Math.cos(angle)).addScaledVector(up, Math.sin(angle)).normalize();
    this.sunSpeed = 0.42;
  }
  /** Night over the island, with the sun far behind the Earth. */
  dusk(at = this.sunTo) {
    this.sunGoal.copy(at);
    this.sun.copy(at);
  }
  /** Whether the sun is up there now. Runs after `noon`. */
  sunUp(lat: number, lon: number) {
    return this.sunGoal.dot(place(lat, lon)) > 0;
  }
  /** Where the sun stands straight overhead at a moment, near enough to see where it is day. */
  noon(when = Date.now(), slowly = true) {
    const days = when / 864e5 - 10957.5;
    const g = (357.529 + 0.98560028 * days) * deg;
    const l = (280.459 + 0.98564736 * days + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * deg;
    const e = 23.439 * deg;
    const lat = Math.asin(Math.sin(e) * Math.sin(l)) / deg;
    const right = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)) / deg;
    const sidereal = 280.46062 + 360.98564737 * days;
    this.sunGoal.copy(place(lat, ((((right - sidereal + 180) % 360) + 360) % 360) - 180));
    this.sunSpeed = 1.4;
    if (!slowly) this.sun.copy(this.sunGoal);
  }

  /* ---------- points on the Earth ---------- */

  marks(list: Mark[]) {
    this.dots.forEach(({ sprite }) => {
      this.scene.remove(sprite);
      sprite.material.dispose();
    });
    this.dot ??= pin();
    this.dots = list.map((m) => {
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.dot, color: m.colour, transparent: true, depthWrite: false, depthTest: false, toneMapped: false }));
      sprite.renderOrder = 5;
      const from = place(m.lat, m.lon).multiplyScalar(R + 0.3 + (m.high ?? 0));
      sprite.position.copy(from);
      this.scene.add(sprite);
      return { sprite, size: m.size, from };
    });
  }
  /** Moves one of them, such as the Space Station. */
  shift(i: number, lat: number, lon: number, high = 0) {
    const d = this.dots[i];
    if (d) d.sprite.position.copy(d.from.copy(place(lat, lon)).multiplyScalar(R + 0.3 + high));
  }
  /** Where a mark is on the screen, or null when it is on the far side. */
  spot(i: number) {
    const d = this.dots[i];
    return d ? this.onScreen(d.from) : null;
  }
  onScreen(p: THREE.Vector3) {
    const cam = this.camera;
    const to = p.clone().sub(cam.position);
    // Hidden when the Earth is in the way
    const way = to.clone().normalize();
    const near = -cam.position.dot(way);
    const close = Math.sqrt(Math.max(0, cam.position.lengthSq() - near * near));
    const q = p.clone().project(cam);
    if (q.z > 1 || (close < R && near > 0 && to.length() > near - Math.sqrt(R * R - close * close) + 1.4)) return null;
    return { x: ((q.x + 1) / 2) * this.o.layer.clientWidth, y: ((1 - q.y) / 2) * this.o.layer.clientHeight };
  }
  /** Lines round the Earth, each from a list of points: latitude, longitude, height. They can take some seconds to be drawn. */
  paths(list: { points: [number, number, number][]; colour: number }[], drawn = 0) {
    this.drawing = drawn ? { from: this.clock, seconds: drawn } : null;
    this.orbits.forEach((o) => {
      this.scene.remove(o);
      o.geometry.dispose();
      (o.material as THREE.Material).dispose();
    });
    this.orbits = list.map(({ points, colour }) => {
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points.map(([lat, lon, high]) => place(lat, lon).multiplyScalar(R + 0.35 + high))), new THREE.LineBasicMaterial({ color: colour, transparent: true, opacity: 0.6, toneMapped: false })) as unknown as THREE.LineLoop;
      this.scene.add(line);
      return line;
    });
  }
  /** Turns the globe to a place. */
  turnTo(lat: number, lon: number, far = this.globe.toFar) {
    const g = this.globe;
    g.toLat = clamp(lat, -78, 78);
    // The short way round
    g.toLon = g.lon + ((((lon - g.lon + 180) % 360) + 360) % 360) - 180;
    g.toFar = clamp(far, 1.35, 3.6);
    // A long way round it takes calmly. Under a hand it follows at once.
    if (Math.abs(g.toLon - g.lon) + Math.abs(g.toLat - g.lat) > 12) Object.assign(this, { grip: 0.3, gripTo: 2.6 });
  }
  /** There at once, for visitors who want less movement. */
  arrive() {
    const g = this.globe;
    Object.assign(g, { lat: g.toLat, lon: g.toLon, far: g.toFar });
  }
  drag(dx: number, dy: number) {
    const g = this.globe;
    this.grip = this.gripTo = 10;
    const speed = 0.16 * (g.far - 0.95);
    g.toLon -= dx * speed;
    g.toLat = clamp(g.toLat + dy * speed, -78, 78);
  }

  /** Switches the beam on or off. */
  shine(on: boolean) {
    this.beamPower = on ? 1 : 0;
  }
  get satelliteSpot() {
    return this.onScreen(this.satellite.group.position);
  }
  /** The satellite drawn at another place of its orbit, or back at its post. */
  park(at: { lat: number; lon: number } | null) {
    this.satellite.group.position.copy(at ? place(at.lat, at.lon).multiplyScalar(R + HIGH) : POST);
  }

  /* ---------- drawing ---------- */

  override draw() {
    this.paint(0);
  }

  private paint(step: number) {
    const s = this.clock;
    const g = this.globe;
    if (step > 0) {
      const { lat, lon, far } = this.ease;
      this.grip += (this.gripTo - this.grip) * (1 - Math.exp(-step * 1.8));
      // Someone else may have moved it in the meantime
      for (const [e, value] of [[lat, g.lat], [lon, g.lon], [far, g.far]] as const) if (Math.abs(e.value - value) > 0.001) e.set(value);
      g.lat = lat.to(g.toLat, this.grip, step);
      g.lon = lon.to(g.toLon, this.grip, step);
      // On a long way it rises first and comes down again at the end
      const left = this.gripTo > 5 ? 0 : Math.hypot(g.toLat - g.lat, (g.toLon - g.lon) * Math.cos(g.lat * deg));
      g.far = far.to(Math.max(g.toFar, Math.min(2.5, g.toFar + clamp((left - 14) / 70, 0, 1) * 0.9)), 3, step);
    }
    const cam = this.camera;
    const v = this.see();
    cam.position.copy(v.at);
    cam.quaternion.copy(v.turn);
    if (cam.fov !== v.lens) {
      cam.fov = v.lens;
      cam.updateProjectionMatrix();
    }
    const [w, h] = [this.o.layer.clientWidth, this.o.layer.clientHeight];
    const slow = 1 - Math.exp(-step * 2.6);
    this.aside.x += ((this.covered.right - this.covered.left) / 2 - this.aside.x) * slow;
    this.aside.y += ((this.covered.bottom - this.covered.top) / 2 - this.aside.y) * slow;
    if (Math.abs(this.aside.x) + Math.abs(this.aside.y) > 0.3) cam.setViewOffset(w, h, this.aside.x, this.aside.y, w, h);
    else if (cam.view?.enabled) cam.clearViewOffset();
    cam.updateMatrixWorld();

    // The sun goes round the Earth to where it should be
    const angle = this.sun.angleTo(this.sunGoal);
    if (angle > 1e-4) {
      const part = Math.min(1, 1 - Math.exp(-step * this.sunSpeed));
      const axis = this.sun.clone().cross(this.sunGoal);
      if (axis.lengthSq() < 1e-8) axis.copy(UP);
      this.sun.applyAxisAngle(axis.normalize(), angle * part).normalize();
    }
    this.uniforms.drift.value = s * 0.0004;
    this.disc.position.copy(this.sun).multiplyScalar(700).add(cam.position);
    this.glare.position.copy(this.disc.position);
    const far = cam.position.length();
    const dip = Math.acos(clamp(R / far, -1, 1));
    const above = (Math.PI / 2 + dip - this.sun.angleTo(cam.position)) / deg;
    const seen = between(above, -0.6, 3) * between(this.sun.dot(new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion)), 0.5, 0.9);
    this.glare.visible = seen > 0.001;
    this.glare.material.opacity = seen * 0.5;
    this.glare.scale.setScalar(140 + 420 * seen);
    this.renderer.toneMappingExposure = 1.35;

    const { group } = this.satellite;
    const { up, ahead } = this.frameOf(group.position);
    // Its dish looks down and a little ahead, at the island
    const rest = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(AXIS.clone(), up, AXIS.clone().cross(up).normalize()));
    if (rest.lengthSq() < 0.5) rest.identity();
    group.quaternion.copy(rest).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0.2 + this.tilt.x, 0.24 + this.tilt.y, this.tilt.z)));
    this.satellite.move(s, -0.35, this.wings);
    group.visible = cam.position.distanceTo(group.position) < 60;
    this.light.target.position.copy(group.position);
    // The sun, or in the dark the faint light of the Earth and the stars
    const lit = between(above, -1.5, 3.5);
    const shade = up.clone().multiplyScalar(0.9).addScaledVector(ahead, -1.1).addScaledVector(AXIS, -0.7).normalize();
    this.light.position.copy(this.sun).multiplyScalar(lit).addScaledVector(shade, 1 - lit).normalize().multiplyScalar(2).add(group.position);
    this.light.intensity = 0.75 + 5 * lit;
    // While the panels open, there is enough light to see them
    this.soft.intensity = 0.5 + 2.1 * lit + 9 * Math.min(1, 6 * Math.max(0, this.wings - 0.05) * (1 - this.wings)) * (1 - lit);
    this.light.color.setRGB(lerp(0.55, 1, lit), lerp(0.72, 0.94, lit), lerp(1, 0.86, lit));

    const u = this.beam.material.uniforms;
    u.seconds!.value = s;
    u.power!.value += (this.beamPower - (u.power!.value as number)) * (1 - Math.exp(-step * 2.4));
    u.pixel!.value = (Math.tan((cam.fov * deg) / 2) * 2) / this.o.layer.clientHeight;
    this.beam.visible = (u.power!.value as number) > 0.01;

    const share = this.chasing ? (s - this.chasing.start) / this.chasing.seconds : 1;
    this.sheet.forEach((c) => c.draw(cam.position, share < 1));
    const pixel = (2 * Math.tan((cam.fov * deg) / 2)) / this.o.layer.clientHeight;
    this.dots.forEach(({ sprite, size, from }, i) => {
      sprite.visible = !!this.onScreen(from);
      sprite.scale.setScalar((size + 3) * 2.6 * pixel * cam.position.distanceTo(from) * (1 + 0.1 * Math.sin(s * 2.4 + i * 1.7)));
    });
    if (this.drawing) {
      const k = between(s, this.drawing.from, this.drawing.from + this.drawing.seconds);
      this.orbits.forEach(({ geometry: line }) => line.setDrawRange(0, Math.ceil(line.attributes.position!.count * k)));
      if (k >= 1) this.drawing = null;
    }
    this.renderer.render(this.scene, cam);
  }

  /** Starts drawing. It goes on until `rest` or `clear`. */
  async start() {
    await Promise.race([this.loaded, new Promise((r) => setTimeout(r, 9000))]);
    if (this.over) return;
    this.o.layer.classList.add('is-playing');
    this.wake();
  }
  /** Everything is sent to the graphics card once, so the first moment doesn't stumble. */
  warm() {
    return this.loaded.then(() => this.over || this.paint(0));
  }
  rest() {
    this.running = false;
  }
  wake() {
    if (this.running || this.over) return;
    this.running = true;
    let last = 0;
    let usual = 1 / 60;
    const frame = (now: number) => {
      if (this.over || !this.running) return;
      requestAnimationFrame(frame);
      if (document.hidden) return void (last = 0);
      const gap = last ? (now - last) / 1000 : usual;
      last = now;
      usual += (Math.min(gap, 0.1) - usual) * 0.12;
      const step = Math.min(0.1, usual + clamp(gap - usual, -0.002, 0.002));
      this.keepPace(gap);
      this.clock += step;
      this.onFrame?.(this.clock, step);
      const c = this.chasing;
      if (c) {
        const share = (this.clock - c.start) / c.seconds;
        this.onChase?.(Math.min(1, share));
        if (share >= 1) {
          this.chasing = null;
          this.arrived?.();
          this.arrived = null;
        }
      } else if (this.arrived && this.clock >= this.began + this.lasts) {
        const done = this.arrived;
        this.arrived = null;
        done();
      }
      this.paint(step);
    };
    requestAnimationFrame(frame);
  }

  /** A picture of what is on the screen now. */
  photo() {
    this.paint(0);
    return this.renderer.domElement;
  }
  override end() {
    this.running = false;
    this.arrived?.();
    this.sheetOver();
    this.dot?.dispose();
    super.end();
  }
}
