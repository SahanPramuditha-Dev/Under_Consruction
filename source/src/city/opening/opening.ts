import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { LIGHT, sharpest } from '../massing';
import { isChristmas } from '../season';
import { buildSleigh, buildTrail } from '../santa';
import type { Sound } from '../sound';
import clouds from './clouds.webp?url';
import earthSmall from './earth-small.webp?url';
import earth from './earth.webp?url';
import lankaLights from './lanka-lights.webp?url';
import lanka from './lanka.webp?url';
import lights from './lights.webp?url';
import { buildSatellite } from './satellite';

/** Earth is 100 across its radius here, so one unit is about 64 km. */
export const R = 100;
export const deg = THREE.MathUtils.DEG2RAD;
/** From the middle of the Earth to a place on it, matching how the pictures wrap around a sphere. */
export const place = (lat: number, lon: number) => {
  const [across, down] = [(lon + 180) * deg, (90 - lat) * deg];
  return new THREE.Vector3(-Math.cos(across) * Math.sin(down), Math.cos(down), Math.sin(across) * Math.sin(down));
};
/** The middle of the island. The flight never points at a town. */
export const ISLAND = place(7.75, 80.7);
/** The flight comes up over the Indian Ocean from the south, so north is always at the top. */
const START = place(-29, 77.5);
export const AXIS = START.clone().cross(ISLAND).normalize();
export const WAY = START.angleTo(ISLAND) / deg;
export const along = (degrees: number) => START.clone().applyAxisAngle(AXIS, degrees * deg);

export const LENGTH = 8;

/** How fast the flight is played. Lower is calmer. */
const SPEED = 0.62;

/** From 0 to 1 between two moments, setting off and arriving so gently that no change of speed shows. */
export const glide = (t: number, from: number, to: number) => {
  const u = THREE.MathUtils.clamp((t - from) / (to - from), 0, 1);
  return u ** 3 * (u * (u * 6 - 15) + 10);
};
/** How far along the way the camera is, in degrees: one long approach, then the last bit straight down. */
const travelled = (t: number) => (WAY - 3.4) * glide(t, -0.4, 5.8) + 3.1 * glide(t, 4.9, 8.4);
/** How high it is: a slow climb, then a fall that gathers speed. */
const height = (t: number) => (13 + 4.5 * glide(t, 0.4, 4.6)) * Math.exp(-3 * Math.max(0, (t - 4.7) / 3.3) ** 2.4);
/** The satellite, as seen by the camera, in three places: right, up, ahead, and how it is turned. */
const PASS = { x: [1.0, -0.52, -1.9], y: [-0.5, 0.5, 1.8], z: [3.2, 1.95, 0.85], rx: [0.3, 0.8, 1.15], ry: [-0.85, -0.2, 0.15], rz: [0.12, -0.12, -0.35] };

/** Santa's way round the Earth in December, as seen by the camera: in from the left behind the name, past the satellite, and down to the island ahead of us. */
const SLEIGH = new THREE.CatmullRomCurve3([[-5.2, -0.9, -7.5], [-2.6, 0.55, -6.4], [0.1, 1.15, -5.6], [1.75, 0.75, -6.2], [1.7, -0.1, -8], [0.75, -0.3, -10.4], [0.1, -0.05, -12.6]].map(([x, y, z]) => new THREE.Vector3(x, y, z)), false, 'centripetal');
const SLEIGH_AT = [1.5, 5.9] as const;

export const between = (t: number, from: number, to: number) => THREE.MathUtils.smoothstep(t, from, to);

const groundVertex = /* glsl */ `
  varying vec2 vUv; varying vec3 vN; varying vec3 vP;
  void main() { vUv = uv; vN = normalize(position); vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`;
const groundFragment = /* glsl */ `
  uniform sampler2D day; uniform sampler2D lit; uniform sampler2D sky; uniform vec3 sun; uniform vec3 clear; uniform float drift; uniform float detail;
  varying vec2 vUv; varying vec3 vN; varying vec3 vP;
  void main() {
    vec3 n = normalize(vN), v = normalize(cameraPosition - vP);
    vec4 ground = texture2D(day, vUv);
    float up = dot(n, sun), light = smoothstep(-0.1, 0.3, up);
    float water = detail > 0.5 ? 0.0 : smoothstep(1.02, 1.5, ground.b / (max(ground.r, ground.g) + 0.002));
    // The picture of the sea is blotchy up close, so most of it is one deep blue
    ground.rgb = mix(ground.rgb, vec3(0.008, 0.045, 0.125) + ground.rgb * 0.28, water * 0.85);
    // Close to the island the sea is one even colour
    if (detail < 0.5) ground.rgb = mix(ground.rgb, vec3(0.009, 0.05, 0.135), water * smoothstep(0.9945, 0.9993, dot(n, clear)));
    // The finer picture covers the island, so the rough one underneath is only sea
    float under = detail > 0.5 ? 0.0 : smoothstep(0.99912, 0.99933, dot(n, clear));
    ground.rgb = mix(ground.rgb, vec3(0.009, 0.05, 0.135), under);
    water = max(water, under);
    vec3 c = ground.rgb * (detail > 0.5 ? 1.0 : mix(1.6, 1.35, water)) * (0.012 + light * (0.35 + 0.75 * max(up, 0.0)));
    c += (ground.rgb * vec3(0.5, 0.7, 1.0) + vec3(0.0, 0.002, 0.006)) * 0.13 * (1.0 - light);
    // The sun on the sea
    c += mix(vec3(1.0, 0.86, 0.66), vec3(0.62, 0.84, 1.0), smoothstep(0.1, 0.5, up)) * water * light * (0.09 * pow(max(dot(reflect(-sun, n), v), 0.0), 40.0) + 0.03 * pow(max(dot(reflect(-sun, n), v), 0.0), 9.0));
    // Towns after dark
    float lamps = texture2D(lit, vUv).r;
    c += (1.0 - smoothstep(-0.12, 0.1, up)) * (detail > 0.5 ? 1.5 : 1.15) * (vec3(1.0, 0.62, 0.27) * lamps + vec3(1.0, 0.9, 0.7) * lamps * lamps * 0.8);
    if (detail < 0.5) {
      float cover = texture2D(sky, vUv + vec2(drift, 0.0)).r;
      cover = smoothstep(0.12, 0.95, cover) * smoothstep(0.9985, 0.985, dot(n, clear));
      vec3 warm = mix(vec3(1.0, 0.55, 0.32), vec3(1.0), smoothstep(0.0, 0.35, up));
      c = mix(c, warm * (0.02 + light * 0.95), cover * 0.85);
    }
    // Air, thicker towards the edge
    float rim = pow(1.0 - max(dot(n, v), 0.0), 3.2);
    c = mix(c, mix(vec3(0.9, 0.42, 0.18), vec3(0.3, 0.56, 0.98), smoothstep(-0.02, 0.32, up)), rim * light * 0.85);
    gl_FragColor = vec4(c, detail > 0.5 ? ground.a : 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;
/** The thin bright line of air around the Earth. */
const airFragment = /* glsl */ `
  uniform vec3 sun; varying vec3 vP;
  void main() {
    vec3 d = normalize(vP - cameraPosition);
    vec3 near = cameraPosition - d * dot(cameraPosition, d);
    float high = max(length(near) - ${R.toFixed(1)}, 0.0);
    float light = smoothstep(-0.3, 0.22, dot(normalize(near), sun));
    float toSun = max(dot(d, sun), 0.0);
    vec3 c = vec3(0.26, 0.55, 1.0) * exp(-high * 0.95) * 0.95;
    c = mix(c, vec3(1.0, 0.5, 0.2) * exp(-high * 1.5) * 1.5, pow(toSun, 14.0) * 0.75);
    c += vec3(1.0, 0.74, 0.46) * pow(toSun, 70.0) * exp(-high * 0.6) * 1.3;
    gl_FragColor = vec4(c * light, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

function spot(draw: (c: CanvasRenderingContext2D, size: number) => void, size = 256) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  draw(canvas.getContext('2d')!, size);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}
const glowSpot = () => spot((c, s) => {
  const g = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  for (const [at, a] of [[0, 1], [0.06, 0.85], [0.16, 0.34], [0.4, 0.09], [1, 0]] as const) g.addColorStop(at, `rgb(255 236 206 / ${a})`);
  c.fillStyle = g;
  c.fillRect(0, 0, s, s);
});
/** One cloud, from many soft round puffs. */
const puffSpot = () => spot((c, s) => {
  for (let i = 0; i < 150; i++) {
    const [a, far, r] = [Math.random() * 6.28, Math.sqrt(Math.random()) * s * 0.34, s * (0.03 + Math.random() * 0.11)];
    const [x, y] = [s / 2 + Math.cos(a) * far, s / 2 + Math.sin(a) * far * 0.7];
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    // Bluish underneath, white on top
    const tone = `${Math.round(250 - (y / s) * 60 + Math.random() * 20)} ${Math.round(252 - (y / s) * 42 + Math.random() * 14)} 255`;
    g.addColorStop(0, `rgb(${tone} / 0.26)`);
    g.addColorStop(1, `rgb(${tone} / 0)`);
    c.fillStyle = g;
    c.fillRect(0, 0, s, s);
  }
});

export interface Options {
  layer: HTMLElement;
  sound: Sound;
  /** Whether it is dark in Sri Lanka now. */
  dark: boolean;
  time: string;
}

/** The flight from space down to the island, on a canvas of its own that is thrown away afterwards. */
export class Opening {
  protected renderer: THREE.WebGLRenderer;
  protected scene = new THREE.Scene();
  protected camera = new THREE.PerspectiveCamera(40, 1, 0.05, 1200);
  protected sun = new THREE.Vector3();
  protected sunFrom: THREE.Vector3;
  protected sunTo: THREE.Vector3;
  protected light = new THREE.DirectionalLight(0xfff0dc, 4);
  protected soft = new THREE.HemisphereLight(0x33415c, 0x6fa3dd, 0.5);
  protected satellite: ReturnType<typeof buildSatellite>;
  protected santa: { sleigh: ReturnType<typeof buildSleigh>; trail: ReturnType<typeof buildTrail>; last: number; bell: number } | null = null;
  protected disc: THREE.Sprite;
  protected glare: THREE.Sprite;
  protected ring: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>[] = [];
  protected puffs: THREE.Sprite[] = [];
  protected uniforms = { sun: { value: this.sun }, drift: { value: 0 } };
  protected el: Record<'name' | 'spot' | 'veil', HTMLElement>;
  protected t = 0;
  private hurry = 0;
  protected over = false;
  protected pinged = false;
  protected long = LENGTH;
  protected speed = SPEED;
  private finish: () => void = () => {};
  protected stop = new AbortController();
  protected loaded: Promise<unknown>;

  constructor(protected o: Options) {
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    o.layer.prepend(canvas);
    const small = matchMedia('(pointer: coarse)').matches || innerWidth < 700;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(this.full);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    // Parts of the satellite shade each other
    this.renderer.shadowMap.enabled = true;
    this.light.castShadow = true;
    this.light.shadow.mapSize.setScalar(small ? 1024 : 2048);
    Object.assign(this.light.shadow.camera, { left: -0.62, right: 0.62, top: 0.62, bottom: -0.62, near: 0.5, far: 4 });
    this.light.shadow.normalBias = 0.002;
    this.light.shadow.radius = 2;
    const find = (name: string) => o.layer.querySelector<HTMLElement>(`[data-part="${name}"]`)!;
    this.el = { name: find('name'), spot: find('spot'), veil: find('veil') };
    find('time').textContent = o.time;

    // It always starts with a sunrise. By the time Sri Lanka appears, the sun is where it is now: up, or gone.
    this.sunFrom = along(90 + travelled(0) + 28.6 + 1.2);
    const east = new THREE.Vector3(0, 1, 0).cross(ISLAND).normalize();
    this.sunTo = o.dark ? ISLAND.clone().multiplyScalar(-0.42).addScaledVector(east, 0.9).normalize() : ISLAND.clone().multiplyScalar(0.8).addScaledVector(east, 0.55).add(new THREE.Vector3(0, 0.25, 0)).normalize();

    const waits: Promise<unknown>[] = [];
    const loader = new THREE.TextureLoader();
    const load = (src: string, colour = false) => {
      const map = new THREE.Texture();
      waits.push(loader.loadAsync(src).then((got) => {
        map.image = got.image as HTMLImageElement;
        if (colour) map.colorSpace = THREE.SRGBColorSpace;
        map.wrapS = THREE.RepeatWrapping;
        map.anisotropy = 8;
        map.needsUpdate = true;
      }));
      return { value: map };
    };
    const sky = load(clouds);
    const ground = (day: string, lit: string, detail: number) => new THREE.ShaderMaterial({
      vertexShader: groundVertex, fragmentShader: groundFragment, transparent: detail > 0,
      uniforms: { day: load(day, true), lit: load(lit), sky: sky, clear: { value: ISLAND }, detail: { value: detail }, ...this.uniforms },
    });
    const globe = ground(small ? earthSmall : earth, lights, 0);
    this.scene.add(new THREE.Mesh(new THREE.SphereGeometry(R, 360, 240), globe));
    // A phone sets off with the small picture of the Earth, and gets the fine one as soon as that is here
    if (small) this.refine = async () => {
      if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
      const fine = await loader.loadAsync(earth);
      await (fine.image as HTMLImageElement).decode();
      if (this.over || this.t > 4) return fine.dispose();
      const { day } = globe.uniforms as { day: THREE.IUniform<THREE.Texture> };
      Object.assign(fine, { colorSpace: THREE.SRGBColorSpace, wrapS: THREE.RepeatWrapping, anisotropy: 8, needsUpdate: true });
      day.value.dispose();
      day.value = fine;
    };
    this.scene.add(new THREE.Mesh(this.patch(77, 83, 5, 12), ground(lanka, lankaLights, 1)));
    this.scene.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.35, 64, 48), new THREE.ShaderMaterial({ vertexShader: groundVertex, fragmentShader: airFragment, uniforms: this.uniforms, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })));

    // Stars
    const dots = new Float32Array(1600 * 3).map(() => Math.random() * 2 - 1);
    for (let i = 0; i < dots.length; i += 3) {
      const l = 900 / Math.hypot(dots[i]!, dots[i + 1]!, dots[i + 2]!);
      for (let k = 0; k < 3; k++) dots[i + k]! *= l;
    }
    const field = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(dots, 3));
    this.scene.add(new THREE.Points(field, new THREE.PointsMaterial({ color: 0xcdd8ee, size: 1.5, sizeAttenuation: false, transparent: true, opacity: 0.75, depthWrite: false })));

    const glow = glowSpot();
    const sprite = (options: THREE.SpriteMaterialParameters) => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, ...options }));
      this.scene.add(s);
      return s;
    };
    this.disc = sprite({ map: glow, blending: THREE.AdditiveBlending });
    this.glare = sprite({ map: glow, blending: THREE.AdditiveBlending, depthTest: false });
    this.disc.scale.setScalar(95);

    for (let i = 0; i < 2; i++) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.988, 1, 128), new THREE.MeshBasicMaterial({ color: 0xf0c978, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide }));
      ring.position.copy(ISLAND).multiplyScalar(R + 0.12);
      ring.lookAt(ISLAND.clone().multiplyScalar(R * 2));
      this.scene.add(ring);
      this.ring.push(ring);
    }

    const puff = puffSpot();
    const floor = ISLAND.clone().multiplyScalar(R);
    const aside = new THREE.Vector3();
    for (let i = 0; i < (small ? 34 : 54); i++) {
      // Around the line the camera falls along, closer together further down
      const deep = (i / 54) ** 0.75 * (small ? 54 / 34 : 1);
      const cloud = sprite({ map: puff, color: o.dark ? 0x3a4a63 : 0xffffff, rotation: (Math.random() - 0.5) * 0.9, toneMapped: false });
      cloud.position.copy(this.point(6.9 + deep * 1.25).lerp(floor, 0.18));
      const high = Math.max(0.35, cloud.position.length() - R);
      aside.randomDirection().multiplyScalar(high * (0.25 + Math.random() * 0.55));
      cloud.position.add(aside);
      cloud.userData.size = high * (0.45 + Math.random() * 0.65);
      this.puffs.push(cloud);
    }

    const studio = new THREE.PMREMGenerator(this.renderer);
    this.satellite = buildSatellite(studio.fromScene(new RoomEnvironment(), 0.04).texture);
    studio.dispose();
    this.satellite.group.scale.setScalar(0.068);
    this.camera.add(this.satellite.group);
    if (isChristmas()) {
      const sleigh = buildSleigh((m) => {
        // A light of its own, in its own colours: we mostly see it from the Earth's dark side
        m.emissiveIntensity = 0.75;
        m.onBeforeCompile = (shader) => {
          shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  totalEmissiveRadiance *= vColor.rgb;');
        };
        return m;
      });
      sleigh.group.scale.setScalar(0.135);
      const trail = buildTrail(220, 0.09);
      this.camera.add(sleigh.group, trail.points);
      this.santa = { sleigh, trail, last: 0, bell: 0 };
    }
    this.scene.add(this.camera, this.light, this.light.target, this.soft);
    this.loaded = Promise.all(waits);
    this.resize();
    addEventListener('resize', () => this.resize(), { signal: this.stop.signal });
  }

  /** A piece of the globe between two lines of longitude and latitude, just above the rest. */
  private patch(west: number, east: number, south: number, north: number) {
    const n = 36;
    const g = new THREE.PlaneGeometry(1, 1, n, n);
    const p = g.attributes.position!;
    for (let i = 0; i < p.count; i++) {
      const v = place(THREE.MathUtils.lerp(south, north, p.getY(i) + 0.5), THREE.MathUtils.lerp(west, east, p.getX(i) + 0.5)).multiplyScalar(R + 0.05);
      p.setXYZ(i, v.x, v.y, v.z);
    }
    return g;
  }

  private point(t: number) {
    return along(travelled(t)).multiplyScalar(R + this.high(t));
  }
  /** On a tall screen the camera stays higher, so the island fits. */
  private high(t: number) {
    const tall = Math.max(0, 1 - this.camera.aspect) * between(t, 3, 5) * (1 - between(t, 6.2, 7.6));
    return height(t) * (1 + tall * 0.75);
  }

  protected resize() {
    const { clientWidth: w, clientHeight: h } = this.o.layer;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  /** Whether the flight is on screen now. */
  get playing() {
    return !this.over && this.t < this.long;
  }

  /** Everything as it is `t` seconds in. */
  draw(t: number) {
    const cam = this.camera;
    cam.position.copy(this.point(t));
    // It looks at the edge of the Earth first, then leans down until the island is in the middle
    const up = cam.position.clone().normalize();
    const ahead = AXIS.clone().cross(up).normalize();
    const to = ISLAND.clone().multiplyScalar(R).sub(cam.position);
    const down = Math.atan2(-to.dot(up), to.dot(ahead));
    const lean = THREE.MathUtils.lerp(23 * deg, down, glide(t, 1.1, 5.5));
    const look = cam.position.clone().addScaledVector(ahead, Math.cos(lean)).addScaledVector(up, -Math.sin(lean));
    cam.up.copy(up).multiplyScalar(Math.cos(lean)).addScaledVector(ahead, Math.sin(lean));
    cam.lookAt(look);
    cam.fov = 40 + 16 * between(t, 6.2, 7.6);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();

    // The sun moves in a curve round the Earth
    this.sun.copy(this.sunFrom).lerp(this.sunTo, glide(t, 1.9, 5.6)).normalize();
    this.uniforms.drift.value = t * 0.0009;
    this.disc.position.copy(this.sun).multiplyScalar(700).add(cam.position);
    this.glare.position.copy(this.disc.position);
    // How much of the sun is above the edge of the Earth
    const dip = Math.acos(R / cam.position.length());
    const above = Math.PI / 2 + dip - this.sun.angleTo(cam.position);
    const seen = between(above / deg, -0.6, 3);
    this.glare.material.opacity = seen * 0.6;
    this.glare.scale.setScalar(140 + 420 * seen);
    this.light.intensity = 0.25 + 4.4 * between(above / deg, -1.5, 4);
    this.renderer.toneMappingExposure = 1.05 + (this.o.dark ? 0.35 : 0) * between(t, 3, 5);

    const { group } = this.satellite;
    const [near, gone] = [glide(t, -0.6, 5.2), glide(t, 5, 7.6)];
    const pass = (name: keyof typeof PASS) => {
      const [a, b, c] = PASS[name] as [number, number, number];
      return a + (b - a) * near + (c - b) * gone;
    };
    const narrow = Math.min(1, cam.aspect / 1.25);
    group.position.set(pass('x') * (0.45 + 0.55 * narrow), pass('y') + (1 - narrow) * 0.12, -pass('z') * (1 + (1 - narrow) * 0.5));
    group.rotation.set(pass('rx'), pass('ry'), pass('rz'));
    group.visible = t < 7.6;
    this.satellite.group.getWorldPosition(this.light.target.position);
    this.light.position.copy(this.sun).multiplyScalar(2).add(this.light.target.position);
    this.satellite.move(t, -0.3 + 0.45 * glide(t, 0, 5));

    if (this.santa) this.drive(t);

    this.ring.forEach((ring, i) => {
      const age = (t - 4.75 - i * 0.3) / 1.45;
      ring.visible = age > 0 && age < 1;
      ring.scale.setScalar(3.75 + 0.5 * (1 - (1 - age) ** 3));
      ring.material.opacity = Math.sin(age * Math.PI) * 0.8;
    });

    const thick = between(t, 6.35, 6.9);
    this.puffs.forEach((p) => {
      const far = p.position.distanceTo(cam.position);
      const size = p.userData.size as number;
      p.visible = thick > 0;
      p.scale.setScalar(size);
      p.material.opacity = thick * 0.95 * between(far, size * 0.06, size * 0.5);
    });
    this.renderer.render(this.scene, cam);

    this.el.name.style.opacity = String(1 - between(t, 1.6, 2.25));
    const here = (cam.aspect < 1 ? place(5.35, 80.7) : place(7.75, 78.35)).multiplyScalar(R).project(cam);
    this.el.spot.style.opacity = String(between(t, 4.85, 5.2) * (1 - between(t, 6.15, 6.5)));
    this.el.spot.style.transform = `translate(${(((here.x + 1) / 2) * this.o.layer.clientWidth).toFixed(1)}px, ${(((1 - here.y) / 2) * this.o.layer.clientHeight).toFixed(1)}px)`;
    this.el.veil.style.opacity = String(between(t, 7.1, LENGTH - 0.08));
  }

  /** Santa and his reindeer. On a narrow screen they keep closer to the middle. */
  private drive(t: number) {
    const s = this.santa!;
    const { group } = s.sleigh;
    const [a, b] = SLEIGH_AT;
    const u = (t - a) / (b - a);
    group.visible = u > 0 && u < 1;
    // The film runs slower than its own clock, so legs and bells follow real seconds
    const now = t / SPEED;
    s.trail.move(now);
    if (!group.visible) return;
    const narrow = Math.min(1, this.camera.aspect / 1.35);
    const spot = (k: number) => {
      const p = SLEIGH.getPointAt(THREE.MathUtils.clamp(k, 0, 1));
      p.x *= narrow;
      return p;
    };
    group.position.copy(spot(u));
    const way = spot(u + 0.012).sub(spot(u - 0.012)).normalize();
    group.quaternion.setFromRotationMatrix(new THREE.Matrix4().lookAt(way, new THREE.Vector3(), new THREE.Vector3(0, 1, 0)));
    group.rotateZ(-0.22 * Math.sin(u * Math.PI));
    group.scale.setScalar(0.135 * between(u, 0, 0.06) * (1 - 0.55 * between(u, 0.75, 1)));
    s.sleigh.pose(now, 1, between(u, 0.2, 0.3) * (1 - between(u, 0.6, 0.7)));
    if (now - s.last > 0.5 || now < s.last) s.last = now;
    while (s.last < now) {
      s.last += 1 / 60;
      s.trail.drop(new THREE.Vector3(0, 0.02, -0.12).applyQuaternion(group.quaternion).add(group.position), 0.035, now);
    }
    if (now - s.bell > 0.36 || now < s.bell) {
      s.bell = now;
      this.o.sound.bell(0.9 * Math.sin(u * Math.PI));
    }
  }

  /** Plays it, and settles when the screen is all cloud. Scrolling or tapping hurries it along. */
  async play() {
    await Promise.race([this.loaded, new Promise((r) => setTimeout(r, 9000))]);
    if (this.over) return;
    this.draw(this.long * 0.86);
    this.draw(0);
    const { signal } = this.stop;
    const hurry = () => (this.hurry = 1.4);
    this.o.layer.addEventListener('wheel', hurry, { passive: true, signal });
    this.o.layer.addEventListener('pointerdown', hurry, { signal });
    this.o.layer.classList.add('is-playing');
    void this.refine?.().catch(() => null);
    this.o.sound.space(true);
    return new Promise<void>((done) => {
      this.finish = done;
      let last = 0;
      let usual = 1 / 60;
      let pace = 1;
      const frame = (now: number) => {
        if (this.over) return;
        const gap = last ? (now - last) / 1000 : usual;
        last = now;
        // Small differences between frames are evened out, so the movement doesn't shiver
        usual += (Math.min(gap, 0.1) - usual) * 0.12;
        const passed = Math.min(0.1, usual + THREE.MathUtils.clamp(gap - usual, -0.002, 0.002));
        this.keepPace(gap);
        this.hurry -= passed;
        pace += ((this.hurry > 0 ? 3.5 : 1) - pace) * Math.min(1, passed * 3);
        this.t += passed * pace * this.speed;
        this.hear(this.t);
        this.draw(Math.min(this.t, this.long));
        if (this.t >= this.long) done();
        else requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    });
  }

  protected hear(t: number) {
    if (t > 4.8 && !this.pinged) {
      this.pinged = true;
      this.o.sound.ping();
    }
    this.o.sound.rush(between(t, 6, 7.8));
  }

  /** A device that can't keep up gets a slightly less sharp picture instead of a jerky one. */
  protected keepPace(gap: number) {
    // 30 pictures a second is what a phone that saves its battery draws, and it is steady, so that counts as keeping up
    this.gaps.push(gap);
    if (this.gaps.length < 30) return;
    const middle = this.gaps.sort((a, b) => a - b)[15]!;
    this.gaps = [];
    const sharpness = this.renderer.getPixelRatio();
    if (middle > 0.04 && sharpness > 0.75) this.renderer.setPixelRatio(Math.max(0.75, sharpness * 0.8));
    else if (middle < 0.02 && sharpness < this.full) this.renderer.setPixelRatio(Math.min(this.full, sharpness * 1.25));
  }
  private gaps: number[] = [];
  private refine: (() => Promise<void>) | null = null;
  private get full() {
    return LIGHT ? sharpest() : Math.min(devicePixelRatio, 1.75);
  }

  /** Fills the screen with cloud, for when the flight was left early. */
  async cover() {
    const { veil } = this.el;
    if (Number(veil.style.opacity) > 0.98) return;
    veil.style.transition = 'opacity 0.7s ease-in-out';
    veil.style.opacity = '1';
    await new Promise((r) => setTimeout(r, 740));
    veil.style.transition = '';
  }

  /** Stops wherever it is. */
  end() {
    if (this.over) return;
    this.over = true;
    this.stop.abort();
    this.o.sound.space(false);
    this.finish();
  }

  /** Gives the graphics memory back. */
  clear() {
    this.end();
    this.scene.traverse((o) => {
      const { geometry, material } = o as THREE.Mesh;
      geometry?.dispose();
      for (const m of [material ?? []].flat()) {
        Object.values(m).forEach((x) => x instanceof THREE.Texture && x.dispose());
        if (m instanceof THREE.ShaderMaterial) Object.values(m.uniforms).forEach((u) => u.value instanceof THREE.Texture && u.value.dispose());
        m.dispose();
      }
    });
    this.renderer.dispose();
    this.renderer.forceContextLoss();
    this.renderer.domElement.remove();
  }
}
