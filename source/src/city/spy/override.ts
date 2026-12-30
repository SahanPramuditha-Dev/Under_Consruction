import * as THREE from 'three';
import type { Pilot } from '../fleet';
import { cleanLine } from '../wish';
import { Lookout, seaRoom, toCity } from '../patrol';
import { letters } from '../show';
import type { Voice } from './voice';
import { glide, joined, type Track } from '../glide';
import { Soft, type Target, type Watch } from './watch';

/*
 * Taking something over from space: a plane, the helicopter or the Sentinel. It is a game inside this city. The
 * "code" to break is a wave to match, and nothing here has anything to do with real systems.
 */

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const UP = new THREE.Vector3(0, 1, 0);
const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

export interface Action {
  id: string;
  label: string;
  /** Held down instead of pressed. */
  hold?: boolean;
  /** Asks for a few words first. */
  words?: boolean;
  run(on: boolean, words?: string): void;
}
export interface Remote {
  /** What the stick does, in one line. */
  help: string;
  actions: Action[];
  /** Seconds until the tower notices. */
  time: number;
  /** Not in your hands yet, so the time does not run. */
  waiting?(): boolean;
  /** x and y from -1 to 1. */
  step(step: number, x: number, y: number): void;
  /** What stands over the picture. */
  read(): string;
  /** Things nearby for the radar: how far to the right and ahead, in units. */
  radar?(): { x: number; y: number; hot: boolean }[];
  /** Everything goes back to its own way. */
  end(): void;
}
interface Hands {
  watch: Watch;
  voice(): Voice | null;
  say(words: string): void;
  /** The picture breaks up for a moment, and changes behind that. */
  cut(change: () => void): void;
  still: boolean;
}

/** A camera that follows softly behind something. */
class Tail {
  readonly camera = new THREE.PerspectiveCamera(56, 1, 0.3, 700);
  private at = v();
  private look = v();
  private fresh = true;
  constructor(private watch: Watch) {}
  move(step: number, at: THREE.Vector3, look: THREE.Vector3, up: THREE.Vector3, quick: number) {
    const k = this.fresh ? 1 : 1 - Math.exp(-step * quick);
    this.at.lerp(at, k);
    this.look.lerp(look, this.fresh ? 1 : 1 - Math.exp(-step * quick * 1.6));
    this.fresh = false;
    const { camera } = this;
    camera.up.copy(up);
    camera.position.copy(this.at);
    camera.lookAt(this.look);
    const { w, h } = this.watch.world.size();
    camera.aspect = w / h;
    camera.fov = w < h ? 68 : 56;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    // The city draws in full what this camera is close to
    const near = this.watch.world.near;
    near.camera.position.copy(camera.position);
    near.target.copy(this.look).setY(0);
  }
  jump() {
    this.fresh = true;
  }
}

/* ---------- planes ---------- */

const SMOKE = 44;
/** Words of smoke that lie flat over the sea, so that the satellite can read them. */
function flatWords(words: string, lit: number) {
  const { spots, gap } = letters([words], 150, 34, 1300);
  const n = spots.length;
  const [at, born] = [new Float32Array(n * 3), new Float32Array(n)];
  const half = Math.max(...spots.map(([x]) => Math.abs(x)), 1);
  spots.forEach(([x, y], i) => {
    at.set([x + (Math.sin(i * 91.7) * gap) / 3, Math.sin(i * 13.3) * 0.8, -y + (Math.sin(i * 47.1) * gap) / 3], i * 3);
    born[i] = (x + half) / (2 * half);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(at, 3));
  g.setAttribute('born', new THREE.BufferAttribute(born, 1));
  const uniforms = { share: { value: 0 }, gone: { value: 0 }, size: { value: gap * 3.1 }, high: { value: 1 }, lit: { value: lit } };
  const points = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false,
    vertexShader: 'attribute float born; uniform float share, gone, size, high; varying float show; void main() { float t = (share - born) * 9.0; vec3 p = position; p.x += gone * gone * 9.0 * (0.4 + fract(born * 77.0)); show = smoothstep(0.0, 0.5, t) * (1.0 - smoothstep(0.1, 1.0, gone)); vec4 at = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * at; gl_PointSize = clamp(size * (0.5 + 0.5 * clamp(t, 0.0, 1.0) + gone) * projectionMatrix[1][1] * high * 0.5 / max(1.0, -at.z), 1.5, 120.0); }',
    fragmentShader: 'uniform float lit; varying float show; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vec3(mix(1.0, 0.82, lit)), smoothstep(1.0, 0.1, d) * 0.62 * show); }',
  }));
  points.frustumCulled = false;
  points.renderOrder = 8;
  points.onBeforeRender = (renderer) => (uniforms.high.value = (renderer.getRenderTarget() ?? renderer.domElement).height);
  return { points, uniforms, half };
}

function plane(t: Target, { watch, voice, say, cut, still }: Hands): Remote {
  const fleet = watch.world.fleet!;
  const name = t.plane!;
  const { group, hull } = fleet.craft[name];
  const parent = group.parent!;
  const tail = new Tail(watch);
  let pilot!: Pilot;
  let inside = false;
  let trick: { step(step: number): boolean; end?(): void } | null = null;
  let smoke: ReturnType<typeof flatWords> | null = null;
  let over = false;
  cut(() => {
    pilot = fleet.take(name);
    watch.ride = tail.camera;
  });
  const size = t.radius;
  const eye = { jet: [-4.3, 1.5], liner: [-6.9, 2.5], prop: [-3.2, 1.6], small: [-2.5, 2.2] }[name] as [number, number];
  const [at, look, up, ahead, q] = [v(), v(), v(), v(), new THREE.Quaternion()];
  const aheadOf = () => ahead.set(-Math.cos(pilot.turn) * Math.cos(pilot.pitch), Math.sin(pilot.pitch), Math.sin(pilot.turn) * Math.cos(pilot.pitch));
  const cruise = name === 'small' ? 18 : 26;
  /** Along a line, looking where it goes. */
  const along = (curve: Track, speed: number, done: () => void) => {
    const long = curve.getLength();
    let [far, since] = [0, 0];
    const [w, n] = [v(), v()];
    return (step: number) => {
      since += step;
      pilot.speed += (speed - pilot.speed) * (1 - Math.exp(-step * 1.2));
      far += pilot.speed * step;
      const u = Math.min(1, far / long);
      curve.getPointAt(u, pilot.at);
      curve.getTangentAt(u, w);
      curve.getTangentAt(Math.min(1, u + 0.03), n);
      const soft = 1 - Math.exp(-step * 5 * smoothstep(since, 0, 1.4));
      pilot.turn += wrap(Math.atan2(w.z, -w.x) - pilot.turn) * soft;
      pilot.pitch += (Math.asin(clamp(w.y, -1, 1)) - pilot.pitch) * soft;
      pilot.roll += (clamp(-wrap(Math.atan2(n.z, n.x) - Math.atan2(w.z, w.x)) * 3.4, -0.9, 0.9) - pilot.roll) * (1 - Math.exp(-step * 2.5));
      if (u >= 1) done();
      return u >= 1;
    };
  };
  const local = (x: number, y: number, z: number) => parent.worldToLocal(v(x, y, z));
  /** A gentle way from here to a line, and on along it. */
  const wayTo = (...points: THREE.Vector3[]) => {
    const line = points.length === 2 ? new THREE.LineCurve3(points[0]!, points[1]!) : new THREE.CatmullRomCurve3(points, false, 'centripetal');
    line.arcLengthDivisions = 1200;
    const join = glide(pilot.at.clone(), aheadOf().clone(), points[0]!, line.getTangentAt(0), 36);
    return { path: joined(join, line), join: join.getLength() };
  };
  const loop = () => {
    let k = 0;
    const from = { pitch: pilot.pitch };
    voice()?.wind(0.7);
    say('Hold on.');
    trick = {
      step(step) {
        k = Math.min(1, k + step / 6.2);
        const e = k < 0.5 ? 2 * k * k * 0.4 + k * 0.6 : 1 - (2 * (1 - k) ** 2 * 0.4 + (1 - k) * 0.6);
        pilot.pitch = from.pitch * (1 - k) + e * Math.PI * 2;
        pilot.roll *= Math.exp(-step * 3);
        pilot.speed += (cruise * (1.1 - 0.3 * Math.sin(k * Math.PI)) - pilot.speed) * (1 - Math.exp(-step * 2));
        pilot.at.addScaledVector(aheadOf(), pilot.speed * step);
        if (k >= 1) pilot.pitch = wrap(pilot.pitch);
        return k >= 1;
      },
      end: () => voice()?.wind(0),
    };
  };
  const flypast = () => {
    const side = pilot.at.x > 0 ? 1 : -1;
    const line = [local(side * 60, 36, -36), local(side * 20, 31, -4), local(-side * 30, 33, 22), local(-side * 95, 44, 48)];
    const { path, join } = wayTo(...line);
    let come = 0;
    const stand = v(-side * 6, 17, 27);
    let free = false;
    const go = along(path, cruise * 1.15, () => {});
    say('Low over the city. Watch the clock tower.');
    trick = {
      step(step) {
        const done = go(step);
        t.object.getWorldPosition(at);
        come += pilot.speed * step;
        // The camera on the ground waits until it really comes in
        const near = come > join - 25 && at.distanceTo(stand) < 96;
        if (near !== free) {
          free = near;
          cut(() => {
            shot = near && !done && !over ? { stand } : null;
            tail.jump();
          });
          if (near) voice()?.wind(0.8);
        }
        return done;
      },
      end() {
        voice()?.wind(0);
        if (shot) cut(() => {
          shot = null;
          tail.jump();
        });
      },
    };
  };
  let shot: { stand: THREE.Vector3 } | null = null;
  const write = (words: string) => {
    smoke?.points.removeFromParent();
    const made = (smoke = flatWords(words, watch.world.dark()));
    const [cx, cz] = [-20, -152];
    made.points.position.set(cx, SMOKE, cz);
    watch.world.scene.add(made.points);
    const { path, join } = wayTo(local(cx - made.half - 12, SMOKE + 1, cz), local(cx + made.half + 40, SMOKE + 1, cz));
    const go = along(path, cruise * 1.25, () => {});
    let far = 0;
    say('It writes over the sea, north of the island.');
    const { aspect } = watch.camera;
    const wide = Math.max(74, (made.half * 2.5) / aspect / Math.max(1, 0.9 / aspect));
    cut(() => {
      watch.ride = null;
      watch.release();
      watch.cut(cx, cz, wide, SMOKE);
    });
    trick = {
      step(step) {
        const done = go(step);
        far += pilot.speed * step;
        made.uniforms.share.value = clamp((far - join - 12) / (2 * made.half), 0, 1.2);
        return done;
      },
    };
    writing = 0;
  };
  /** Seconds since the words were finished. */
  let writing = -1;
  return {
    time: 110,
    help: 'Drag, or use the arrow keys, to steer.',
    actions: [
      { id: 'cockpit', label: 'Cockpit', run: () => cut(() => { inside = !inside; tail.jump(); }) },
      ...(still ? [] : [{ id: 'loop', label: 'Loop', run: () => trick || loop() }]),
      { id: 'flypast', label: 'Fly-past', run: () => trick || flypast() },
      { id: 'write', label: 'Write in the sky', words: true, run: (_: boolean, words = '') => {
        const clean = [...cleanLine(words)].slice(0, 14).join('').trim();
        if (clean && !trick) write(clean);
      } },
    ],
    step(step, x, y) {
      if (!pilot) return;
      if (trick) {
        if (trick.step(step)) {
          trick.end?.();
          trick = null;
        }
      } else {
        // Out over the sea it turns back by itself, and it never gets lower than the clock tower
        const home = Math.atan2(-pilot.at.z - 60, pilot.at.x + 12);
        const far = smoothstep(Math.hypot(pilot.at.x + 12, pilot.at.z + 66), 170, 230);
        const steer = clamp(x + clamp(-wrap(home - pilot.turn) * 1.6, -1, 1) * far, -1, 1);
        const want = clamp(-y * 0.42 + (24 - pilot.at.y) * 0.06 * (pilot.at.y < 24 ? 1 : 0) - Math.max(0, pilot.at.y - 88) * 0.03, -0.5, 0.5);
        const floor = pilot.at.y < 30 ? Math.max(want, (24 - pilot.at.y) * 0.05) : want;
        pilot.roll += (-steer * 0.72 - pilot.roll) * (1 - Math.exp(-step * 1.9));
        pilot.turn += pilot.roll * step * 0.62;
        pilot.pitch += (floor - pilot.pitch) * (1 - Math.exp(-step * 1.6));
        pilot.speed += (cruise * (1 - pilot.pitch * 0.35) - pilot.speed) * (1 - Math.exp(-step));
        pilot.at.addScaledVector(aheadOf(), pilot.speed * step);
      }
      if (smoke && !trick && writing >= 0) {
        const before = writing;
        writing += step;
        smoke.uniforms.gone.value = smoothstep(writing, 9, 17);
        if (before < 6 && writing >= 6 && !over) cut(() => {
          watch.ride = tail.camera;
          watch.locked = t;
          tail.jump();
        });
        if (writing > 17) {
          smoke.points.removeFromParent();
          smoke = null;
          writing = -1;
        }
      }
      hull.updateWorldMatrix(true, false);
      hull.getWorldQuaternion(q);
      if (shot) {
        tail.move(step, shot.stand, hull.localToWorld(look.set(0, 1, 0)), UP, 30);
      } else if (inside) {
        tail.move(step, hull.localToWorld(at.set(eye[0] - 0.5, eye[1], 0)), hull.localToWorld(look.set(eye[0] - 40, eye[1] - 1.5, 0)), up.set(0, 1, 0).applyQuaternion(q), 60);
      } else {
        const back = tail.camera.aspect < 0.8 ? 1.6 : 1;
        up.set(0, 1, 0).applyQuaternion(q).lerp(UP, trick ? 0 : 0.65).normalize();
        tail.move(step, hull.localToWorld(at.set(size * 2.5 * back, size * 0.72 * back + 1, 0)), hull.localToWorld(look.set(-size * 2.4, 1, 0)), up, 5.5);
      }
    },
    read: () => (pilot ? `Height ${Math.round(pilot.at.y * 3)} m · ${Math.round(pilot.speed * 3 * 3.6)} km/h` : ''),
    end() {
      over = true;
      trick?.end?.();
      trick = null;
      smoke?.points.removeFromParent();
      fleet.give(still);
    },
  };
}

/* ---------- the helicopter ---------- */

function helicopter(t: Target, { watch, say, cut, voice }: Hands): Remote {
  const port = watch.world.port!;
  const o = port.fleet.helicopter;
  const tail = new Tail(watch);
  const p = { at: o.position.clone(), turn: o.rotation.y, pitch: 0, roll: 0, power: 0.2 };
  const going = v();
  const [pad, at, look, world] = [v(), v(), v(), v()];
  let [rise, landing, down, started] = [0, false, false, 0];
  const deck = () => port.pad(pad);
  cut(() => (watch.ride = tail.camera));
  port.pilot = p;
  const roofs = watch.world.buildings;
  /** The lowest it may go here: over the roofs, over the trees, or over the sea. */
  const floor = () => {
    let low = 4;
    // Here, and where it is in a moment
    for (const soon of [0, 0.7, 1.4]) for (const b of roofs) {
      port.group.localToWorld(world.copy(p.at).addScaledVector(going, soon));
      const far = Math.hypot(world.x - b.group.position.x, world.z - b.group.position.z) - Math.max(...b.reach) * 0.62;
      low = Math.max(low, lerp(b.height + 3, 7, smoothstep(far, 0, 10)));
    }
    deck();
    const near = Math.hypot(p.at.x - pad.x, p.at.z - pad.z);
    return near < 2.2 ? pad.y : Math.max(low, near < 14 ? pad.y + 1.6 : 0);
  };
  /** How fast it climbs and turns now. Nothing about it starts or stops at once. */
  let [climb, swing] = [0, 0];
  const [sail, was] = [v(), v()];
  deck();
  was.copy(pad);
  /** Turns it with a speed that changes gently. */
  const spin = (want: number, step: number) => {
    swing += (want - swing) * (1 - Math.exp(-step * 4));
    p.turn += swing * step;
  };
  const back = (step: number) => {
    const turn = deck();
    // The deck may be under way itself
    if (step > 0) sail.subVectors(pad, was).setY(0).divideScalar(step);
    if (sail.length() > 20) sail.set(0, 0, 0);
    was.copy(pad);
    const [x, z] = [pad.x - p.at.x, pad.z - p.at.z];
    const flat = Math.hypot(x, z);
    if (flat < 1.1) down = true;
    const want = v(x, 0, z).normalize().multiplyScalar(Math.min(13, flat * 0.9)).add(sail);
    going.lerp(want, 1 - Math.exp(-step * 1.9));
    p.at.addScaledVector(going, step);
    const high = down ? pad.y : pad.y + Math.min(16, 3 + flat * 0.3);
    const over = high - p.at.y;
    // The last piece only when it is right over the deck
    const sink = down ? -clamp(-over * 0.9, 0.25, 1.7) * (flat < 0.8 || -over > 2 ? 1 : 0) : clamp(over * 0.9, -4, 5);
    climb += (sink - climb) * (1 - Math.exp(-step * 2.5));
    p.at.y = down ? Math.max(pad.y, p.at.y + climb * step) : p.at.y + climb * step;
    const face = flat > 6 ? Math.atan2(x, z) : turn;
    spin(clamp(wrap(face - p.turn) * 1.5, -1.2, 1.2), step);
    p.pitch += ((down ? 0 : 0.1) - p.pitch) * (1 - Math.exp(-step * 2));
    p.roll *= Math.exp(-step * 2);
    if (down && p.at.y - pad.y < 0.02) {
      // It stands. The last centimetres and degrees even out while the rotor slows down.
      const k = 1 - Math.exp(-step * 4);
      p.power -= step * 0.3;
      p.at.x += (pad.x - p.at.x) * k;
      p.at.z += (pad.z - p.at.z) * k;
      p.at.y = pad.y;
      p.turn += wrap(turn - p.turn) * k;
      climb = swing = 0;
      return p.power <= 0;
    }
    return false;
  };
  const drive = (step: number, x: number, y: number) => {
    started += step;
    p.power += (1 - p.power) * (1 - Math.exp(-step * 0.8));
    const ready = smoothstep(started, 1.8, 3.2);
    if (landing) {
      if (back(step)) {
        p.power = 0.2;
        landing = down = false;
        started = 0;
        say('Down on the deck. Take off again whenever you like.');
        voice()?.good();
      }
      return;
    }
    if (started < 1.9) {
      // The rotor gets up to speed, and the deck carries it
      const turn = deck();
      if (Math.hypot(p.at.x - pad.x, p.at.z - pad.z) < 2.2 && p.at.y < pad.y + 0.5) {
        const k = 1 - Math.exp(-step * 12);
        p.at.lerp(pad, k);
        p.turn += wrap(turn - p.turn) * k;
        was.copy(pad);
        return;
      }
    }
    spin(-x * 1.15 * ready, step);
    const want = v(Math.sin(p.turn), 0, Math.cos(p.turn)).multiplyScalar(-y * 12 * ready);
    going.lerp(want, 1 - Math.exp(-step * 1.1));
    p.pitch += (clamp(-y, -1, 1) * 0.2 * ready - p.pitch) * (1 - Math.exp(-step * 2));
    p.roll += (x * 0.24 * Math.min(1, going.length() / 6) - p.roll) * (1 - Math.exp(-step * 2.2));
    const low = floor();
    const lift = started < 5.5 && p.at.y < pad.y + 5 ? 2.6 : 0;
    // It rises before it reaches a roof, and never sinks onto one
    const rising = clamp(lift + rise * 7, -7, 58 - p.at.y);
    const under = low - p.at.y;
    const least = under > -6 ? clamp(under * 2.4, -7, 12) : -7;
    climb += (Math.max(rising, least) - climb) * (1 - Math.exp(-step * (under > 0 ? 5 : 3)));
    p.at.y += climb * step;
    if (Math.hypot(p.at.x - pad.x, p.at.z - pad.z) < 2.2) p.at.y = Math.max(p.at.y, pad.y);
    p.at.addScaledVector(going, step);
    // Not farther than the sea round the island
    port.group.localToWorld(world.copy(p.at));
    const far = Math.hypot(world.x, world.z + 10);
    if (far > 200) {
      world.multiplyScalar(200 / far);
      p.at.copy(port.group.worldToLocal(world)).setY(p.at.y);
    }
  };
  return {
    time: 120,
    help: 'Drag, or use the arrow keys: up flies ahead, left and right turn.',
    actions: [
      { id: 'up', label: 'Climb', hold: true, run: (on) => (rise = on ? 1 : 0) },
      { id: 'down', label: 'Sink', hold: true, run: (on) => (rise = on ? -1 : 0) },
      { id: 'light', label: 'Searchlight', run: () => (port.searchlight = !port.searchlight) },
      { id: 'land', label: 'Land on the ship', run: () => { landing = true; down = false; say('The autopilot brings it down on the Sentinel.'); } },
    ],
    step(step, x, y) {
      drive(step, x, y);
      const s = tail.camera.aspect < 0.8 ? 1.5 : 1;
      port.group.localToWorld(at.copy(p.at).add(look.set(-Math.sin(p.turn) * 8.5 * s, 3.4 * s, -Math.cos(p.turn) * 8.5 * s)));
      port.group.localToWorld(look.set(p.at.x + Math.sin(p.turn) * 5, p.at.y + 0.2, p.at.z + Math.cos(p.turn) * 5));
      tail.move(step, at, look, UP, 4);
    },
    read: () => `Height ${Math.max(0, Math.round((p.at.y - 1.9) * 3))} m · ${Math.round(going.length() * 3 * 3.6)} km/h`,
    end() {
      port.searchlight = false;
      // It flies home by itself, also after the visitor has looked away
      watch.homing.push((step) => {
        // Someone took it over again
        if (port.pilot !== p) return true;
        if (!back(step)) return false;
        port.pilot = null;
        port.landed();
        return true;
      });
    },
  };
}

/* ---------- the Sentinel ---------- */

function ship(t: Target, { watch, voice, say, cut, still }: Hands): Remote {
  const port = watch.world.port!;
  const { patrol } = port;
  const o = port.fleet.ship;
  const tail = new Tail(watch);
  const [at, look] = [v(), v()];
  let [aim, guns, hold, chasing, since] = [0, false, 0, true, 0];
  /** At sea, and in the visitor's hands. */
  let ready = false;
  let [warned, close] = [0, 0];
  const officer = new Lookout(patrol, (x, z) => {
    const { cargo } = port.fleet;
    if (!cargo.visible) return seaRoom(x, z);
    // The cargo ship is long, so the way to it counts from its keel
    const [dx, dz, s, c] = [x - cargo.position.x, z - cargo.position.z, Math.sin(cargo.rotation.y), Math.cos(cargo.rotation.y)];
    const along = clamp(dx * s + dz * c, -13, 13);
    return Math.min(seaRoom(x, z), Math.hypot(dx - s * along, dz - c * along) - 5);
  });
  const side = new Soft(0);
  cut(() => {
    // At the pier, or on her way in or out, she would keep the visitor waiting. Behind the broken picture she is at sea already.
    if (patrol.doing !== 'patrol' && patrol.doing !== 'drill') port.putOut();
    ready = true;
    watch.ride = tail.camera;
    say('She is at sea, and you have the wheel.');
  });
  const nearest = () => {
    // Bearings change while the ship turns, so they come from the targets themselves
    const list = port.guns.targets.filter((g) => g.o.visible && g.up > 0.4);
    let best: { turn: number; far: number } | null = null;
    for (const g of list) {
      const [dx, dz] = [g.to.x - o.position.x, g.to.z - o.position.z];
      const far = Math.hypot(dx, dz);
      if (far < 80 && (!best || far < best.far)) best = { turn: wrap(Math.atan2(dx, dz) - o.rotation.y), far };
    }
    return best;
  };
  return {
    time: 130,
    waiting: () => !ready,
    help: 'Drag, or use the arrow keys, to steer. Down stops her.',
    actions: [
      { id: 'targets', label: 'Practice targets', run: () => {
        const way = port.practise();
        if (way === null) return say('Not here. Practice is for the open sea.');
        guns = true;
        since = 0;
        aim = way;
        say('Three targets on the water. The guns are turning to them.');
      } },
      { id: 'fire', label: 'Fire', hold: true, run: (on) => {
        hold = on ? 1 : 0;
        if (!on) return;
        if (!guns && !nearest()) return say('Put out the practice targets first.');
        guns = true;
      } },
      { id: 'flares', label: 'Flares', run: () => port.flares() },
      { id: 'view', label: 'From above', run: () => cut(() => {
        chasing = !chasing;
        watch.ride = chasing ? tail.camera : null;
        tail.jump();
      }) },
    ],
    step(step, x, y) {
      if (!ready) return;
      const way = officer.steer(-x);
      patrol.helm = way.helm;
      patrol.pace = Math.min(way.pace, y > 0 ? 1 - y : 1 - y * 0.7);
      // Said once each time, and only when it lasts
      close = officer.busy ? close + step : 0;
      warned -= step;
      if (close > 0.8 && warned < 0 && (x || y)) {
        warned = 14;
        say('No way through here. The officer on watch steers past it.');
      }
      since += step;
      if (guns) {
        const g = nearest();
        if (g) aim += wrap(g.turn - aim) * (1 - Math.exp(-step * 3));
        port.aim = aim;
        if (hold) {
          const said = port.shoot();
          if (said === 'blocked' && hold < 2) {
            hold = 2;
            say('The guns stay quiet: something is in the way.');
          } else if (said === 'fired' && !still) watch.shake = 1;
        }
        if (since > 3 && !g && !port.guns.targets.some((q) => q.o.visible)) {
          guns = false;
          port.aim = null;
          say('All targets down. Good shooting.');
          voice()?.good();
        }
      }
      watch.shake *= Math.exp(-step * 5);
      const s = tail.camera.aspect < 0.8 ? 1.45 : 1;
      // A little to the side of the guns, so their fire can be seen
      const lean = side.to(guns ? clamp(aim, -2.2, 2.2) * 0.8 : 0, 1.8, step);
      o.localToWorld(at.set(-Math.sin(lean) * 25 * s, 10.5 * s, -Math.cos(lean) * 25 * s));
      o.localToWorld(look.set(Math.sin(lean) * 14, 1.5, Math.cos(lean) * 14));
      tail.move(step, at, look, UP, 2.6);
    },
    read: () => {
      if (!ready) return '';
const north = Math.round(watch.heading(t)) % 360;
      return `${Math.round(patrol.speed * 3 * 1.944)} knots · Heading ${String(north).padStart(3, '0')}°`;
    },
    radar() {
      const me = o.position;
      const [c, s] = [Math.cos(o.rotation.y), Math.sin(o.rotation.y)];
      const seen = (p: THREE.Vector3, hot: boolean) => {
        const [dx, dz] = [p.x - me.x, p.z - me.z];
        return { x: -(dx * c - dz * s), y: dx * s + dz * c, hot };
      };
      const { cargo, tug, tug2, trawler, canoe } = port.fleet;
      return [...[cargo, tug, tug2, trawler, canoe, port.submarine].filter((b) => b.visible).map((b) => seen(b.position, false)), ...port.guns.targets.filter((g) => g.o.visible).map((g) => seen(g.to, true))];
    },
    end() {
      ready = false;
      patrol.giveBack();
      // From far out she is back on her patrol at once, so the picture goes there too
      const [x, z] = toCity(patrol.at.x, patrol.at.z);
      if (Math.hypot(x - watch.aim.x, z - watch.aim.z) > 15) watch.cut(x, z, 70);
      port.aim = null;
      watch.shake = 0;
      port.guns.range(null);
    },
  };
}

export const takeOver = (t: Target, hands: Hands) => (t.kind === 'plane' ? plane(t, hands) : t.kind === 'helicopter' ? helicopter(t, hands) : ship(t, hands));

/* ---------- the code to break ---------- */

/** Two waves: the one that comes in, and the visitor's own. When they are the same, the way is open. */
export class Match {
  private canvas: HTMLCanvasElement;
  private raf = 0;
  private want = { fast: 2.2 + Math.random() * 3.2, high: 0.45 + Math.random() * 0.5 };
  private done: ((won: boolean) => void) | null = null;
  constructor(private box: HTMLElement, private voice: Voice | null, private still: boolean) {
    this.canvas = box.querySelector('canvas')!;
  }
  play() {
    const [fast, high] = [...this.box.querySelectorAll<HTMLInputElement>('input')] as [HTMLInputElement, HTMLInputElement];
    fast.value = this.want.fast > 3.8 ? '12' : '88';
    high.value = this.want.high > 0.7 ? '15' : '85';
    const mine = { fast: 0, high: 0 };
    const [n, c] = [this.canvas, this.canvas.getContext('2d')!];
    let [held, long, last] = [0, 0, 0];
    const bar = this.box.querySelector<HTMLElement>('i')!;
    const frame = (now: number) => {
      this.raf = requestAnimationFrame(frame);
      const step = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      long += step;
      mine.fast = 1.8 + (Number(fast.value) / 100) * 4;
      mine.high = 0.2 + (Number(high.value) / 100) * 0.8;
      // After a while the other side comes closer by itself
      const help = long > 22 ? 1 - Math.exp(-step * 0.5) : 0;
      this.want.fast += (mine.fast - this.want.fast) * help;
      this.want.high += (mine.high - this.want.high) * help;
      const near = Math.abs(mine.fast - this.want.fast) < 0.17 && Math.abs(mine.high - this.want.high) < 0.075;
      if (near && !held) this.voice?.tick();
      held = near ? held + step : 0;
      bar.style.scale = `${clamp(held / 0.9, 0, 1)} 1`;
      const size = devicePixelRatio;
      const [w, h] = [n.clientWidth * size, n.clientHeight * size];
      if (n.width !== Math.round(w)) [n.width, n.height] = [Math.round(w), Math.round(h)];
      c.clearRect(0, 0, w, h);
      const wave = (o: { fast: number; high: number }, colour: string, wide: number) => {
        c.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const y = h / 2 + Math.sin((x / w) * o.fast * Math.PI * 2 + (this.still ? 0 : long * 2.4)) * o.high * h * 0.43 * Math.sin((x / w) * Math.PI) ** 0.6;
          if (x) c.lineTo(x, y);
          else c.moveTo(x, y);
        }
        c.strokeStyle = colour;
        c.lineWidth = wide * size;
        c.stroke();
      };
      wave(this.want, 'rgb(255 255 255 / 0.5)', 5);
      wave(mine, near ? '#8ff0c0' : '#7fd0ff', 2);
      if (held > 0.9) this.stop(true);
    };
    this.raf = requestAnimationFrame(frame);
    return new Promise<boolean>((done) => (this.done = done));
  }
  stop(won = false) {
    cancelAnimationFrame(this.raf);
    this.done?.(won);
    this.done = null;
  }
}
