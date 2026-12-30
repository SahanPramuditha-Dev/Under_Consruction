import * as THREE from 'three';
import { Massing } from '../massing';
import { underLamps } from '../night';
import { finished } from '../surfaces';
import { BALL, fly, GRAVITY, launch, perfectPull, type Knock, type Result, type Shot, thrown, type Vec } from './flight';
import { BOARD, courtFinish, FLOOR, MAROON, RACK, RIM, SCORE, SLAB, SPOTS, SUN, arms, player, watcher } from './outside';
import { floor, glassMarks, leather, paintScore, picture, type Score, wire } from './paint';

export interface Court {
  group: THREE.Group;
  /** Where someone stands who shoots from this spot, and where they look. A tall screen stands a little further back. */
  view(spot: number, tall: boolean): { eye: THREE.Vector3; look: THREE.Vector3 };
  /** Puts a ball in the visitor's hands, or takes it away. */
  hold(spot: number | null, two?: boolean): void;
  /** Shows where the shot would go: `turn` in radians to the right, `pull` from 0 to 1. Null when nobody aims. */
  aim(turn: number, pull: number): void;
  relax(): void;
  /** Lets go. Says whether there was a ball. `done` hears how it ended. */
  shoot(turn: number, pull: number, done: (result: Result) => void): boolean;
  /** How far to pull from here for a good shot, for those who aim with keys. */
  good(spot: number): number;
  score(now: Score): void;
  /** Clears the floor of balls that were thrown. */
  clear(): void;
  cheer(loud: boolean): void;
  /** Moves everything on. `away` is how far the camera is. Says whether a ball is still moving. */
  move(s: number, away: number, still: boolean): boolean;
}

const HAND = { ahead: 0.12, y: FLOOR + 1.56 } as const;
const STRANDS = 12;
const RINGS = 5;
const NET = 0.44;

const handAt = (spot: number): Vec => {
  const [x, z] = SPOTS[spot]!;
  const d = Math.hypot(RIM.x - x, z);
  return { x: x + ((RIM.x - x) / d) * HAND.ahead, y: HAND.y, z: z - (z / d) * HAND.ahead };
};

/** A net of string that swings when a ball falls through it. */
function buildNet(material: THREE.Material, middle: THREE.Vector3) {
  const rows = RINGS + 1;
  const points = Array.from({ length: STRANDS * rows }, (_, i) => {
    const [ring, strand] = [Math.floor(i / STRANDS), i % STRANDS];
    const down = ring / RINGS;
    const a = ((strand + (ring % 2) * 0.5) / STRANDS) * Math.PI * 2;
    const r = (RIM.r + 0.005) * (1 - 0.42 * down ** 0.75);
    const at = new THREE.Vector3(Math.cos(a) * r, -0.015 - down * NET, Math.sin(a) * r);
    return { at, was: at.clone(), home: at.clone(), fixed: ring === 0 };
  });
  const strings: [number, number][] = [];
  for (let ring = 0; ring < RINGS; ring++) for (let i = 0; i < STRANDS; i++) {
    const below = (ring + 1) * STRANDS;
    strings.push([ring * STRANDS + i, below + i], [ring * STRANDS + i, below + ((i + (ring % 2 ? 1 : STRANDS - 1)) % STRANDS)]);
  }
  const mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.0085, 0.0085, 1, 5, 1, true), material, strings.length);
  mesh.position.copy(middle);
  mesh.frustumCulled = false;
  const [o, up, way] = [new THREE.Object3D(), new THREE.Vector3(0, 1, 0), new THREE.Vector3()];
  const draw = () => {
    strings.forEach(([a, b], i) => {
      const [p, q] = [points[a]!.at, points[b]!.at];
      way.subVectors(q, p);
      const long = way.length() || 1e-6;
      o.position.addVectors(p, q).multiplyScalar(0.5);
      o.quaternion.setFromUnitVectors(up, way.divideScalar(long));
      o.scale.set(1, long, 1);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
  draw();
  let busy = 0;
  const old = new THREE.Vector3();
  return {
    mesh,
    /** A ball at this spot pushes the strings apart. */
    move(step: number, ball: THREE.Vector3 | null) {
      const near = ball && ball.distanceTo(middle) < 0.9 ? old.subVectors(ball, middle).clone() : null;
      if (near) busy = 1.6;
      if (busy <= 0) return;
      busy -= step;
      const last = busy <= 0;
      for (let n = 0; n < 3; n++) for (const p of points) {
        if (p.fixed) continue;
        old.copy(p.at);
        // Each knot swings back to where it hangs
        p.at.x += (p.at.x - p.was.x) * 0.955 + (p.home.x - p.at.x) * 0.028;
        p.at.y += (p.at.y - p.was.y) * 0.94 + (p.home.y - p.at.y) * 0.034;
        p.at.z += (p.at.z - p.was.z) * 0.955 + (p.home.z - p.at.z) * 0.028;
        p.was.copy(old);
        if (near) {
          way.subVectors(p.at, near);
          const far = way.length();
          if (far < BALL + 0.02 && far > 1e-5) {
            p.at.addScaledVector(way, (BALL + 0.02 - far) / far);
            p.at.y -= 0.004;
          }
        }
        if (last) p.was.copy(p.at.copy(p.home));
      }
      draw();
    },
  };
}

export function buildCourt(changed: () => void, heard: (what: Knock, hard: number, at: THREE.Vector3) => void): Court {
  const group = new THREE.Group();
  const swept = <T extends THREE.MeshStandardMaterial>(m: T, own = 0.1) => underLamps(m, 0, own);
  const plain = (o: THREE.MeshStandardMaterialParameters, own?: number) => swept(new THREE.MeshStandardMaterial(o), own);
  const cloth = swept(finished(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 })), 0.14);
  const make = (build: (m: Massing) => void) => {
    const m = new Massing(courtFinish);
    build(m);
    return m.build(cloth, cloth);
  };

  // The floor is swept, also when it snows
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(SLAB.w, SLAB.d).rotateX(-Math.PI / 2), plain({ map: floor(), roughness: 0.82 }, 0.13));
  ground.position.y = FLOOR;
  ground.receiveShadow = true;
  group.add(ground);

  /* ---------- hoops ---------- */
  const glass = new THREE.MeshStandardMaterial({ map: glassMarks(), transparent: true, roughness: 0.12, side: THREE.DoubleSide, depthWrite: false, emissive: 0xffffff, emissiveIntensity: 0.06 });
  const orange = plain({ color: 0xe2572b, roughness: 0.4, metalness: 0.3 }, 0.22);
  const string = plain({ color: 0xf6f1e4, roughness: 0.9 }, 0.3);
  const nets = [1, -1].map((side) => {
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(BOARD.w, BOARD.h), glass);
    pane.position.set(side * BOARD.x, BOARD.low + BOARD.h / 2, 0);
    pane.rotation.y = (-side * Math.PI) / 2;
    pane.renderOrder = 2;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(RIM.r + 0.004, 0.017, 10, 40).rotateX(Math.PI / 2), orange);
    ring.position.set(side * RIM.x, RIM.y, 0);
    ring.castShadow = true;
    const net = buildNet(string, new THREE.Vector3(side * RIM.x, RIM.y, 0));
    group.add(pane, ring, net.mesh);
    return net;
  });

  const netting = wire();
  netting.repeat.set(46, 13);
  const fence = new THREE.Mesh(new THREE.PlaneGeometry(9.2, 2.6), swept(new THREE.MeshStandardMaterial({ map: netting, transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.5 })));
  fence.position.set(-9, 1.56, 0);
  fence.rotation.y = Math.PI / 2;
  group.add(fence);

  /* ---------- balls ---------- */
  const skins = [false, true].map((two) => plain({ map: leather(two), roughness: 0.62 }, 0.16));
  const round = new THREE.SphereGeometry(BALL, 30, 20);
  const blob = new THREE.MeshBasicMaterial({
    map: picture(64, 64, (d) => {
      const g = d.createRadialGradient(32, 32, 2, 32, 32, 31);
      g.addColorStop(0, 'rgb(20 10 12 / 0.75)');
      g.addColorStop(1, 'rgb(20 10 12 / 0)');
      d.fillStyle = g;
      d.fillRect(0, 0, 64, 64);
    }), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2,
  });
  const flatShade = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const newBall = (two = false) => {
    const o = new THREE.Mesh(round, skins[+two]!);
    o.rotation.set(0.5, 0.7, 0.2);
    const shade = new THREE.Mesh(flatShade, blob);
    group.add(o, shade);
    return { o, shade };
  };
  type Ball = ReturnType<typeof newBall>;
  /** The shadow under a ball, softer the higher it is. */
  const settle = ({ o, shade }: Ball) => {
    const high = Math.max(0, o.position.y - FLOOR - BALL);
    shade.position.set(o.position.x, FLOOR + 0.012, o.position.z);
    shade.scale.setScalar(0.34 + high * 0.13);
    shade.visible = o.visible && high < 2.4 && Math.abs(o.position.x) < SLAB.w / 2 && Math.abs(o.position.z) < SLAB.d / 2;
  };
  // Balls that wait in the rack
  for (const [i, y] of [0.36, 0.36, 0.36, 0.36, 0.86, 0.86, 0.86].entries()) {
    const o = new THREE.Mesh(round, skins[+(i % 4 === 3)]!);
    o.position.set(RACK.x - 0.57 + (i % 4) * 0.38 + (i > 3 ? 0.19 : 0), FLOOR + y + 0.115, RACK.z);
    o.rotation.set(i * 1.3, i * 2.1, i);
    group.add(o);
  }

  /* ---------- the visitor's ball ---------- */
  const mine = [newBall(), newBall(), newBall(), newBall()];
  mine.forEach((b) => (b.o.visible = b.shade.visible = false));
  const flying: { ball: Ball; shot: Shot; from: Vec; done: ((r: Result) => void) | null; told: number }[] = [];
  let held: { ball: Ball; at: Vec; since: number } | null = null;
  let aimed: { turn: number; pull: number } | null = null;
  const axis = new THREE.Vector3();
  const dots = Array.from({ length: 13 }, (_, i) => {
    const o = new THREE.Mesh(new THREE.SphereGeometry(0.03 - i * 0.0011, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff3d4, transparent: true, opacity: 0.95 - i * 0.062, depthTest: false }));
    o.visible = false;
    o.renderOrder = 5;
    group.add(o);
    return o;
  });

  /* ---------- the scoreboard ---------- */
  const lamps = picture(1000, 382, (d) => paintScore(d, { points: 0, best: null, left: 10 }));
  const board = new THREE.Mesh(new THREE.PlaneGeometry(SCORE.w, SCORE.h * 0.7), new THREE.MeshBasicMaterial({ map: lamps }));
  const title = new THREE.Mesh(new THREE.PlaneGeometry(SCORE.w, SCORE.h * 0.3), new THREE.MeshBasicMaterial({
    map: picture(1000, 164, (d) => {
      d.fillStyle = MAROON;
      d.fillRect(0, 0, 1000, 164);
      d.fillStyle = SUN;
      d.textAlign = 'center';
      d.textBaseline = 'middle';
      d.font = '700 92px "Hanken Grotesk Variable", system-ui, sans-serif';
      d.fillText('Shooting guard', 500, 82);
    }), color: 0xe6e2da,
  }));
  const frame = new THREE.Group();
  frame.position.set(SCORE.x, SCORE.y, SCORE.z);
  frame.rotation.y = THREE.MathUtils.degToRad(SCORE.turn);
  board.position.set(0, -SCORE.h * 0.15, 0.005);
  title.position.set(0, SCORE.h * 0.35, 0.005);
  frame.add(board, title);
  group.add(frame);
  let shown: Score = { points: 0, best: null, left: 10 };
  const showScore = () => {
    paintScore((lamps.image as HTMLCanvasElement).getContext('2d')!, shown);
    lamps.needsUpdate = true;
    changed();
  };
  // The page's own letters may arrive a little later
  void document.fonts.load('700 80px "Hanken Grotesk Variable"').catch(() => null).then(showScore);

  /* ---------- people ---------- */
  const crowd = ([[-3.6, 0.89, -7.02, '#3b7dd8', '#39424f', 4], [-2.5, 0.89, -7.02, SUN, '#2f4858', -6], [1.7, 0.47, -6.12, '#4f8f6a', '#5b4a7a', 14], [3.1, 1.31, -7.88, '#f1ece0', '#26384f', 10], [-7.5, FLOOR, 3.1, MAROON, '#26384f', 100]] as const).map(([x, y, z, top, legs, turn], i) => {
    const o = make((m) => watcher(m, top, legs));
    o.position.set(x, y, z);
    o.rotation.y = THREE.MathUtils.degToRad(turn);
    group.add(o);
    return { o, y, late: i * 0.13 };
  });
  let cheered = -99;
  let cheering = 0;

  // One player practises at the other hoop all day
  const guard = new THREE.Group();
  const trunk = make(player);
  const arm = make(arms);
  guard.add(trunk, arm);
  arm.position.set(0, 1.3, 0);
  group.add(guard);
  const own = newBall();
  const places = [[-2.4, 0.4], [-3.2, 2.3], [-2.9, -2.0], [-1.7, 1.2]] as const;
  const LAP = 7.2;
  const [from, to, hoop] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(-RIM.x, RIM.y, 0)];
  function practise(s: number, step: number) {
    const lap = Math.floor(s / LAP);
    const t = s - lap * LAP;
    const [a, b] = [places[lap % 4]!, places[(lap + 1) % 4]!];
    const walk = THREE.MathUtils.smootherstep(t, 5, 6.9);
    from.set(a[0], FLOOR, a[1]);
    to.set(b[0], FLOOR, b[1]);
    guard.position.lerpVectors(from, to, walk);
    const facing = Math.atan2(hoop.x - guard.position.x, hoop.z - guard.position.z);
    guard.rotation.y = facing;
    const jump = t > 2.55 && t < 3.15 ? Math.sin(((t - 2.55) / 0.6) * Math.PI) * 0.34 : 0;
    const bend = THREE.MathUtils.smoothstep(t, 2.1, 2.4) * (1 - THREE.MathUtils.smoothstep(t, 2.5, 2.65));
    guard.position.y += jump;
    trunk.scale.y = 1 - bend * 0.07;
    // Arms point down while the ball bounces, and up for the shot
    const up = THREE.MathUtils.smoothstep(t, 2.15, 2.6) * (1 - THREE.MathUtils.smoothstep(t, 3.5, 4.1));
    arm.rotation.x = THREE.MathUtils.lerp(0.55, -1.25, up);
    const side = new THREE.Vector3(Math.sin(facing) * 0.42, 0, Math.cos(facing) * 0.42);
    const { o } = own;
    const release = 2.86;
    const air = 1.02;
    if (t < 2.15 || t > 6.2) {
      const beat = Math.abs(Math.sin(t * 5.2));
      o.position.copy(guard.position).add(side).setY(FLOOR + BALL + beat * 0.72);
    } else if (t < release) {
      const k = THREE.MathUtils.smoothstep(t, 2.15, 2.6);
      o.position.copy(guard.position).add(side.multiplyScalar(1 - 0.35 * k));
      o.position.y = THREE.MathUtils.lerp(FLOOR + 0.85, guard.position.y + 1.86, k);
    } else if (t < release + air) {
      const k = t - release;
      from.set(a[0] + side.x * 0.65, FLOOR + 1.86 + 0.34, a[1] + side.z * 0.65);
      const vy = (hoop.y - from.y) / air + (GRAVITY * air) / 2;
      o.position.lerpVectors(from, hoop, k / air);
      o.position.y = from.y + vy * k - (GRAVITY * k * k) / 2;
      o.rotation.x -= step * 9;
    } else {
      // Down through the net, then it bounces back to where the player goes next
      const k = t - release - air;
      const fall = Math.sqrt((2 * (hoop.y - FLOOR - BALL)) / GRAVITY) * 1.12;
      if (k < fall) o.position.copy(hoop).setY(hoop.y - (hoop.y - FLOOR - BALL) * (k / fall) ** 2);
      else {
        const back = Math.min(1, (k - fall) / (6.2 - release - air - fall));
        to.set(b[0], 0, b[1]).lerp(from.set(a[0], 0, a[1]), 1 - THREE.MathUtils.smootherstep(6.2, 5, 6.9));
        const turn = Math.atan2(hoop.x - to.x, hoop.z - to.z);
        to.x += Math.sin(turn) * 0.42;
        to.z += Math.cos(turn) * 0.42;
        o.position.lerpVectors(hoop, to, back);
        o.position.y = FLOOR + BALL + Math.abs(Math.sin(back * Math.PI * 3)) * (0.95 - 0.35 * back);
      }
      o.rotation.x += step * 5;
    }
    settle(own);
  }

  const drop = (n: number) => {
    const [gone] = flying.splice(n, 1);
    gone!.ball.o.visible = gone!.ball.shade.visible = false;
  };
  let last = 0;
  group.traverse((o) => o instanceof THREE.Mesh && o !== ground && !(o.material === orange) && (o.castShadow = false));
  practise(0.4, 0);

  return {
    group,
    view(spot, tall) {
      const [x, z] = SPOTS[spot]!;
      const d = Math.hypot(RIM.x - x, z);
      const way = new THREE.Vector3((RIM.x - x) / d, 0, -z / d);
      const eye = new THREE.Vector3(x, FLOOR + (tall ? 2.05 : 2.0), z).addScaledVector(way, tall ? -1.75 : -1.35);
      return { eye, look: new THREE.Vector3(RIM.x, FLOOR + (tall ? 2.62 : 2.14), 0).addScaledVector(way, -0.4) };
    },
    hold(spot, two = false) {
      if (held) held.ball.o.visible = held.ball.shade.visible = false;
      held = aimed = null;
      if (spot === null) return;
      const ball = mine.find((b) => !flying.some((f) => f.ball === b)) ?? (drop(0), mine.find((b) => !flying.some((f) => f.ball === b))!);
      ball.o.material = skins[+two]!;
      ball.o.visible = true;
      ball.o.rotation.set(0.35, 0.6 - Math.atan2(-SPOTS[spot]![1], RIM.x - SPOTS[spot]![0]), 0);
      const at = handAt(spot);
      ball.o.position.set(at.x, at.y, at.z);
      held = { ball, at, since: last };
      settle(ball);
      changed();
    },
    aim(turn, pull) {
      if (held) aimed = { turn, pull };
    },
    relax: () => void (aimed = null),
    shoot(turn, pull, done) {
      if (!held) return false;
      const { ball, at } = held;
      flying.push({ ball, shot: thrown(at, launch(at, turn, pull)), from: at, done, told: 0 });
      held = aimed = null;
      return true;
    },
    good: (spot) => perfectPull(handAt(spot)),
    score(now) {
      shown = now;
      showScore();
    },
    clear() {
      while (flying.length) drop(0);
    },
    cheer(loud) {
      cheered = last;
      cheering = loud ? 1 : 0.55;
    },
    move(s, away, still) {
      const step = Math.min(0.1, Math.max(0, s - last));
      last = s;
      const near = away < 95;
      for (const o of [guard, own.o, own.shade, ...crowd.map((c) => c.o)]) o.visible = near;
      if (near && !still) practise(s, step);
      crowd.forEach(({ o, y, late }) => {
        const t = s - cheered - late;
        const on = t > 0 && t < 1.7 && !still;
        o.position.y = y + (on ? Math.abs(Math.sin(t * 6.4)) * 0.3 * cheering * (1 - t / 1.7) : 0);
      });

      for (let n = flying.length - 1; n >= 0; n--) {
        const f = flying[n]!;
        const { o } = f.ball;
        fly(f.shot, step, f.from, (what, hard) => heard(what, hard, o.position));
        o.position.set(f.shot.at.x, f.shot.at.y, f.shot.at.z);
        const flat = Math.hypot(f.shot.v.x, f.shot.v.z);
        if (flat > 0.05) o.rotateOnWorldAxis(axis.set(f.shot.v.z / flat, 0, -f.shot.v.x / flat), f.shot.spin * step);
        settle(f.ball);
        if (f.shot.result && f.done) {
          const { done } = f;
          f.done = null;
          done(f.shot.result);
        }
        if (f.shot.age > 6.5) drop(n);
      }
      const live = flying.at(-1);
      nets[0]!.move(step, live ? live.ball.o.position : null);
      if (near && !still) nets[1]!.move(step, own.o.position);

      if (held) {
        // The ball breathes a little in the hands, and moves back when it is pulled
        const { ball, at, since } = held;
        const come = still ? 1 : THREE.MathUtils.smootherstep(s - since, 0, 0.35);
        const pull = aimed?.pull ?? 0;
        const [dx, dz] = [RIM.x - at.x, -at.z];
        const d = Math.hypot(dx, dz);
        const rise = still ? 0 : Math.sin(s * 2) * 0.008;
        ball.o.position.set(at.x - (dx / d) * pull * 0.2, at.y - (1 - come) * 0.5 - pull * 0.13 + rise, at.z - (dz / d) * pull * 0.2);
        settle(ball);
      }
      const v = held && aimed && aimed.pull > 0.1 ? launch(held.at, aimed.turn, aimed.pull) : null;
      dots.forEach((o, i) => {
        o.visible = !!v;
        if (!v || !held) return;
        const t = 0.07 + i * 0.052;
        o.position.set(held.at.x + v.x * t, held.at.y + v.y * t - (GRAVITY * t * t) / 2, held.at.z + v.z * t);
      });
      return flying.some((f) => !f.shot.lies) || !!aimed;
    },
  };
}
