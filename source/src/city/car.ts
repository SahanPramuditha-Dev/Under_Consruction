import * as THREE from 'three';
import { AXLE, brakes, headlamps, painted, tailLamps, TRACK, trim, wheel, WHEEL, windows } from './mustang';
import { underLamps } from './night';
import { beams, driver, LANE, movable, shadeUnder, type Road } from './road';

/*
 * Sahan's dream car: the wide silver Mustang with blue stripes.
 * mustang.ts holds its shape. Here it gets its paint and lamps, and drives.
 */
const SIZE = 0.62;
const mix = THREE.MathUtils.lerp;

/** What paint and glass mirror: a bright sky with soft clouds, a pale band where it meets the ground, and dark ground. */
export function surroundings() {
  const [w, h] = [128, 64];
  const data = new Float32Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    // Rows start at the bottom
    const up = (y + 0.5) / h - 0.5;
    const cloud = up > 0.05 ? Math.max(0, Math.sin(x * 0.147 + Math.sin(up * 17) * 1.3) * Math.sin(up * 21 + x * 0.049)) * 0.75 : 0;
    const sky = up > 0 ? mix(0.95, 0.42, Math.min(1, up * 3.2)) + cloud : mix(0.34, 0.1, Math.min(1, -up * 5));
    data.set(up > 0 ? [sky * 0.88, sky * 0.96, sky * 1.08, 1] : [sky, sky * 0.96, sky * 0.9, 1], (y * w + x) * 4);
  }
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat, THREE.FloatType);
  t.mapping = THREE.EquirectangularReflectionMapping;
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

export interface DreamCar {
  group: THREE.Group;
  /** Where it is on its way round, and how far to the left of the middle. */
  readonly at: number;
  readonly aside: number;
  /** How fast it drives, in units of the city a second. */
  readonly speed: number;
  /** Drives on. `bus` is where the bus is on its way round, so the car can pass it. */
  move(seconds: number, night: number, bus: number): void;
}

/** The lane it takes to pass the bus. */
const PASS = -0.95;

/** Silver under the warm street lamps stays silver: it takes on only a little of their colour. */
function staysCool(material: THREE.MeshStandardMaterial) {
  const before = material.onBeforeCompile;
  const kind = material.customProgramCacheKey();
  material.onBeforeCompile = (shader, renderer) => {
    before.call(material, shader, renderer);
    shader.fragmentShader = shader.fragmentShader.replace('diffuseColor.rgb * lamps *', 'diffuseColor.rgb * mix(vec3(dot(lamps, vec3(0.4, 0.45, 0.15))) * vec3(0.95, 1.0, 1.08), lamps, 0.22) * 0.72 *');
  };
  material.customProgramCacheKey = () => `${kind}, cool`;
  return material;
}

export function buildCar(road: Road): DreamCar {
  const group = new THREE.Group();
  const mirrored = surroundings();
  const paint = staysCool(underLamps(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.3, metalness: 0.72, envMap: mirrored }), 0, 0.08));
  const dark = staysCool(underLamps(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.15, envMap: mirrored }), 0, 0.08));
  const glass = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.06, metalness: 0, envMap: mirrored });
  const front = new THREE.MeshStandardMaterial({ color: 0xdfe8ee, emissive: 0xeaf4ff, roughness: 0.2 });
  const back = new THREE.MeshStandardMaterial({ color: 0x7a0a0c, emissive: 0xff1a14, roughness: 0.3 });
  const shell = new THREE.Group();
  shell.add(movable(painted, paint), movable(trim, dark), movable(windows, glass), movable(headlamps, front), movable(tailLamps, back));
  const pattern = movable(wheel, dark);
  const wheels = [[-TRACK, AXLE], [TRACK, AXLE], [-TRACK, -AXLE], [TRACK, -AXLE]].map(([x, z]) => {
    const hub = new THREE.Group();
    const spin = pattern.clone();
    hub.position.set(x!, WHEEL, z!);
    // The same wheel, turned round, stands on the other side
    if (x! < 0) spin.rotation.y = Math.PI;
    hub.add(spin);
    return { hub, spin, steers: z! > 0 };
  });
  const [shade, light] = [shadeUnder(3.1, 6.2), beams(4.4, 9.5, 2.2, 0xf2f6ff)];
  group.add(shell, movable(brakes, dark), ...wheels.map((w) => w.hub), shade.mesh, light.mesh);
  group.scale.setScalar(SIZE);

  const drive = driver(road, { fast: 9.5, bend: 4.9, push: 2.8, brake: 4.2, nose: 3.5 }, road.long * 0.1);
  const reach = AXLE * SIZE;
  const [frontAt, backAt] = [new THREE.Vector3(), new THREE.Vector3()];
  let [before, rolled, steer, lean, dip, brake, aside, turned] = [NaN, 0, 0, 0, 0, 0, LANE, 0];

  return {
    group,
    get at() { return drive.at; },
    get aside() { return aside; },
    get speed() { return drive.speed; },
    move(seconds, night, bus) {
      const ms = Number.isNaN(before) ? 0 : THREE.MathUtils.clamp(seconds - before, 0, 0.1);
      before = seconds;
      // Nobody comes the other way, so it passes the slow bus on the right, and stays behind until it is over there
      const gap = road.ahead(drive.at, bus);
      const gone = drive.step(seconds, ms, null, aside > PASS + 0.35 && gap < 60 ? gap - 4.9 : Infinity);
      rolled += gone / (WHEEL * SIZE);
      const to = gap < 14 || gap > road.long - 6.5 ? PASS : LANE;
      const over = THREE.MathUtils.clamp(to - aside, -gone * 0.26, gone * 0.26);
      aside += over;

      // Both axles follow the lane, so the car takes the corners like a real one
      road.on(drive.at + reach, aside, frontAt);
      road.on(drive.at - reach, aside, backAt);
      group.position.lerpVectors(backAt, frontAt, 0.5).setY(0.055);
      const slide = gone > 1e-5 ? Math.atan2(over, gone) : 0;
      const bend = road.bend(drive.at + reach);
      const ease = 1 - Math.exp(-ms * 6);
      turned += (slide - turned) * ease;
      group.rotation.y = Math.atan2(frontAt.x - backAt.x, frontAt.z - backAt.z) + turned;
      steer += (THREE.MathUtils.clamp(Math.atan(bend * reach * 2.4) + (slide - turned) * 0.8, -0.5, 0.5) - steer) * ease;
      lean += (bend * drive.speed * drive.speed * 0.012 - lean) * ease;
      dip += (THREE.MathUtils.clamp(-drive.pull * 0.004, -0.014, 0.02) - dip) * ease;
      brake += ((drive.pull < -0.8 || drive.speed < 0.1 ? 1 : 0) - brake) * (1 - Math.exp(-ms * 14));
      shell.rotation.set(dip, 0, lean);
      for (const w of wheels) {
        w.spin.rotation.x = rolled % (Math.PI * 2);
        if (w.steers) w.hub.rotation.y = steer;
      }
      front.emissiveIntensity = 0.55 + night * 2.6;
      back.emissiveIntensity = 0.12 + night * 0.7 + brake * 1.1;
      light.set(night);
      shade.set(night);
      paint.envMapIntensity = 1.05 * (1 - night * 0.88);
      dark.envMapIntensity = 0.5 * (1 - night * 0.8);
      glass.envMapIntensity = 0.4 * (1 - night * 0.7);
    },
  };
}
