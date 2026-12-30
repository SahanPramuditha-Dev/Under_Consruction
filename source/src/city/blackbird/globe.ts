import * as THREE from 'three';
import type { Plane } from '../../blackbird';
import cloudMap from '../opening/clouds.webp?url';
import daySmall from '../opening/earth-small.webp?url';
import dayMap from '../opening/earth.webp?url';
import lampMap from '../spy/lights.webp?url';

/*
 * The way from one place to the next, seen from space: the real Earth from high above, and the jet as a small light shape that
 * draws a thin white line across it. It begins and ends in the white of a cloud, so the flight never cuts.
 * The Earth is 1 across its radius here. North is always more or less at the top, so that it reads like a map.
 */

const { clamp, degToRad, lerp } = THREE.MathUtils;
const soft = (t: number, from: number, to: number) => {
  const k = clamp((t - from) / (to - from), 0, 1);
  return k ** 3 * (k * (k * 6 - 15) + 10);
};
const v3 = () => new THREE.Vector3();
/** From the middle of the Earth to a place on it, as the pictures wrap round a sphere. */
export const spotOf = ([lat, lon]: readonly [number, number]) => {
  const [across, down] = [degToRad(lon + 180), degToRad(90 - lat)];
  return new THREE.Vector3(-Math.cos(across) * Math.sin(down), Math.cos(down), Math.sin(across) * Math.sin(down));
};

const NOISE = /* glsl */ `
  float hash(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float noise(vec3 p) {
    vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }`;
const END = /* glsl */ `
    #include <tonemapping_fragment>
    #include <colorspace_fragment>`;

const ground = {
  vertexShader: /* glsl */ `varying vec2 vUv; varying vec3 vP; void main() { vUv = uv; vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `
  uniform sampler2D day, lamps, sky; uniform vec3 sun, mistColour; uniform float mist;
  varying vec2 vUv; varying vec3 vP;
  ${NOISE}
  void main() {
    vec3 n = normalize(vP), v = normalize(cameraPosition - vP);
    float up = dot(n, sun), light = smoothstep(-0.12, 0.34, up);
    vec3 land = texture2D(day, vUv).rgb;
    float water = smoothstep(1.02, 1.5, land.b / (max(land.r, land.g) + 0.002));
    land = mix(min(land * 1.5, vec3(0.62) + land * 0.12), vec3(0.006, 0.030, 0.072) + land * 0.2, water * 0.9);
    // Clouds, with finer edges than the picture has. The side towards the sun is bright, and they throw a shadow
    float round = max(0.12, length(n.xz));
    vec3 east = normalize(vec3(n.z, 0.0, -n.x)), north = cross(n, east);
    vec2 way = vec2(dot(sun, east) / round / 6.2832, dot(sun, north) / 3.1416);
    float fine = noise(n * 90.0) * 0.55 + noise(n * 210.0) * 0.3 + noise(n * 480.0) * 0.15;
    vec2 at = vUv + (fine - 0.5) * vec2(0.0035 / round, 0.0035);
    float raw = texture2D(sky, at).r, ahead = texture2D(sky, at + way * 0.0075).r, over = texture2D(sky, vUv + way * 0.013).r;
    float cover = smoothstep(0.1, 0.85, raw + (fine - 0.5) * 0.5 * smoothstep(0.04, 0.3, raw));
    float relief = clamp((raw - ahead) * 2.6 + (fine - 0.5) * 0.7, -0.6, 0.8);
    float shade = 1.0 - 0.6 * smoothstep(0.2, 0.8, over) * (1.0 - cover);
    vec3 warm = mix(vec3(1.0, 0.66, 0.46), vec3(1.0, 0.95, 0.89), smoothstep(0.0, 0.4, up));
    vec3 c = land * warm * (0.01 + light * (0.22 + 0.72 * max(up, 0.0)) * shade);
    // The sun on the sea
    float shine = max(dot(reflect(-sun, n), v), 0.0);
    c += warm * water * light * (0.16 * pow(shine, 60.0) + 0.045 * pow(shine, 8.0)) * (1.0 - cover);
    // Towns after dark
    float town = texture2D(lamps, vUv).r, night = 1.0 - smoothstep(-0.12, 0.12, up);
    c += land * vec3(0.4, 0.6, 1.0) * 0.07 * night;
    c += night * (vec3(1.0, 0.6, 0.26) * town * 1.25 + vec3(1.0, 0.9, 0.7) * town * town) * (1.0 - 0.6 * cover);
    vec3 white = mix(vec3(0.10, 0.15, 0.23), warm * 0.92, clamp(0.42 + relief, 0.0, 1.0)) * light + vec3(0.010, 0.014, 0.022);
    c = mix(c, white, cover * 0.88);
    // Air, thicker towards the edge
    float rim = pow(1.0 - max(dot(n, v), 0.0), 2.6);
    c = mix(c, mix(vec3(0.8, 0.4, 0.2), vec3(0.24, 0.46, 0.78), smoothstep(-0.02, 0.35, up)) * (0.55 + 0.6 * rim), rim * light * 0.85);
    // A little cooler and quieter than a map
    c = mix(vec3(dot(c, vec3(0.3, 0.55, 0.15))) * vec3(0.9, 1.0, 1.14), c, 0.72);
    gl_FragColor = vec4(mix(c, mistColour, mist), 1.0);${END}
  }`,
};
const space = {
  vertexShader: /* glsl */ `varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + position * 20.0, 1.0); }`,
  fragmentShader: /* glsl */ `
  uniform vec3 sun, mistColour; uniform float mist; varying vec3 vD;
  ${NOISE}
  void main() {
    vec3 d = normalize(vD);
    vec3 near = cameraPosition - d * min(0.0, dot(cameraPosition, d)) ;
    float high = max(length(near) - 1.0, 0.0) * 100.0, light = smoothstep(-0.25, 0.25, dot(normalize(near), sun));
    float glare = max(dot(d, sun), 0.0);
    vec3 c = (vec3(0.26, 0.52, 0.95) * exp(-high * 0.8) * 0.95 + vec3(1.0, 0.74, 0.46) * pow(glare, 40.0) * exp(-high * 0.35)) * light;
    vec3 cell = floor(d * 230.0);
    float star = hash(cell + 7.0);
    c += step(0.9985, star) * smoothstep(0.42, 0.0, length(fract(d * 230.0) - 0.5)) * vec3(0.4, 0.46, 0.56) * (0.3 + 0.7 * fract(star * 7919.0)) * smoothstep(2.0, 6.0, high);
    gl_FragColor = vec4(mix(c, mistColour, mist), 1.0);${END}
  }`,
};
const trail = {
  vertexShader: /* glsl */ `
  attribute vec3 way; attribute vec2 part;
  uniform float head, pixel; varying float vOld, vSide; varying vec3 vN;
  void main() {
    vOld = head - part.x; vSide = part.y; vN = normalize(position);
    float far = distance(cameraPosition, position);
    // Thin and sharp behind the jet, and wider where the wind had time
    float wide = pixel * far * (2.9 + 5.5 * smoothstep(0.0, 0.7, vOld));
    vec3 side = normalize(cross(way, cameraPosition - position));
    gl_Position = projectionMatrix * viewMatrix * vec4(position + side * part.y * wide, 1.0);
  }`,
  fragmentShader: /* glsl */ `
  uniform vec3 sun; uniform float mist; varying float vOld, vSide; varying vec3 vN;
  ${NOISE}
  void main() {
    if (vOld < 0.0) discard;
    float light = smoothstep(-0.25, 0.3, dot(vN, sun));
    float old = smoothstep(0.0, 0.7, vOld);
    float torn = mix(1.0, 0.45 + 0.8 * noise(vN * 260.0), old);
    // White, with a hint of shadow round it, so that it can also be seen over ice
    float core = exp(-vSide * vSide * 8.0) * mix(1.0, 0.55, old) * torn, dusk = 0.4 * (1.0 - smoothstep(0.35, 1.0, abs(vSide))) * light;
    float a = core + dusk * (1.0 - core);
    vec3 c = mix(vec3(0.42, 0.52, 0.7), vec3(1.25, 1.2, 1.12), light);
    c = mix(vec3(0.02, 0.04, 0.07), c, core / max(a, 0.001));
    gl_FragColor = vec4(c, clamp(a * (1.0 - mist), 0.0, 1.0));${END}
  }`,
};

/** How many pieces the line has. */
const PIECES = 200;
/** How high above the ground the line is, much too high, so that it never touches the clouds. */
const HIGH = 0.006;
/** The way up into space: how far it goes over the ground, and how high. Far higher than it is, or nobody would see it. */
const SPACE = { along: 0.4, high: 0.4 } as const;

export interface Leg {
  from: readonly [number, number];
  to: readonly [number, number];
  names: readonly [string, string];
  /** It arrives where it is dark. */
  dark: boolean;
  /** Space is no place on the ground: the jet climbs away from the Earth, or comes down from there. */
  space?: 'up' | 'down';
}

export class Globe {
  readonly scene = new THREE.Scene();
  /** How long this leg takes, in seconds. */
  long = 7;
  private u = { sun: { value: new THREE.Vector3(1, 0, 0) }, mist: { value: 1 }, mistColour: { value: new THREE.Color(1, 1, 1) }, head: { value: 0 }, pixel: { value: 0.001 } };
  private maps: THREE.Texture[] = [];
  private loaded: Promise<unknown>;
  private line: THREE.BufferGeometry;
  private jet: THREE.Group;
  private points: THREE.Vector3[] = [];
  private mid = v3();
  private centre = v3();
  private north = v3();
  private high = 1;
  /** Set when the leg goes up into space or comes back: the side it is seen from. */
  private beside: THREE.Vector3 | null = null;
  /** How far apart the two places are across the screen. */
  private apart = 1;
  private labels: { el: HTMLElement; at: THREE.Vector3 }[];
  private over = false;
  private eye = v3();
  private look = v3();
  private spare = v3();
  private basis = new THREE.Matrix4();

  constructor(private renderer: THREE.WebGLRenderer, private plane: Plane, private box: HTMLElement) {
    const small = matchMedia('(pointer: coarse)').matches || innerWidth < 700;
    const waits: Promise<unknown>[] = [];
    const load = (src: string, colour = false) => {
      const map = new THREE.Texture();
      this.maps.push(map);
      waits.push(new THREE.ImageLoader().loadAsync(src).then((image) => {
        map.image = image;
        if (colour) map.colorSpace = THREE.SRGBColorSpace;
        map.wrapS = THREE.RepeatWrapping;
        map.anisotropy = small ? 4 : 8;
        map.needsUpdate = true;
      }));
      return { value: map };
    };
    const { u } = this;
    const earth = new THREE.Mesh(new THREE.SphereGeometry(1, 192, 128), new THREE.ShaderMaterial({ ...ground, uniforms: { ...u, day: load(small ? daySmall : dayMap, true), lamps: load(lampMap), sky: load(cloudMap) } }));
    const stars = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 24), new THREE.ShaderMaterial({ ...space, uniforms: u, side: THREE.BackSide, depthWrite: false, depthTest: false }));
    stars.renderOrder = -1;

    this.line = new THREE.BufferGeometry();
    const parts = new Float32Array((PIECES + 1) * 4);
    const order: number[] = [];
    for (let i = 0; i <= PIECES; i++) {
      parts.set([i / PIECES, -1, i / PIECES, 1], i * 4);
      if (i < PIECES) order.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    this.line.setAttribute('position', new THREE.BufferAttribute(new Float32Array((PIECES + 1) * 6), 3));
    this.line.setAttribute('way', new THREE.BufferAttribute(new Float32Array((PIECES + 1) * 6), 3));
    this.line.setAttribute('part', new THREE.BufferAttribute(parts, 2));
    this.line.setIndex(order);
    const white = new THREE.Mesh(this.line, new THREE.ShaderMaterial({ ...trail, uniforms: u, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    this.jet = this.shape();
    this.scene.add(stars, earth, white, this.jet);
    for (const o of [stars, earth, white]) o.frustumCulled = false;
    this.labels = [0, 1].map(() => ({ el: document.createElement('span'), at: v3() }));
    box.replaceChildren(...this.labels.map((l) => l.el));
    this.loaded = Promise.all(waits);
  }

  /** The jet from above, from the same outline as on the buttons in the lift, and the light of its engines. */
  private shape() {
    const c = Object.assign(document.createElement('canvas'), { width: 280, height: 144 });
    const d = c.getContext('2d')!;
    d.setTransform(8, 0, 0, 8, 16, 72);
    const outline = new Path2D(document.querySelector(`#lift-panel [data-plane="${this.plane}"] path`)?.getAttribute('d') ?? 'M0 0L30 8L30 -8Z');
    const paint = d.createLinearGradient(0, -8, 0, 8);
    for (const [at, tone] of [[0, '#f4f7fb'], [0.47, '#dfe5ec'], [0.5, '#ffffff'], [0.53, '#aab4c0'], [1, '#c3ccd6']] as const) paint.addColorStop(at, tone);
    Object.assign(d, { fillStyle: paint, strokeStyle: 'rgb(8 12 18 / 0.75)', lineWidth: 0.9, lineJoin: 'round' });
    d.stroke(outline);
    d.fill(outline);
    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    // The nose points along x
    const body = new THREE.Mesh(new THREE.PlaneGeometry(1, 144 / 280).rotateZ(Math.PI).translate(-0.42, 0, 0), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
    const g = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
    const e = g.getContext('2d')!;
    const glow = e.createRadialGradient(32, 32, 0, 32, 32, 32);
    const tone = this.plane === 'darkstar' ? '120 180 255' : '255 190 120';
    for (const [at, a] of [[0, 1], [0.2, 0.55], [0.5, 0.14], [1, 0]] as const) glow.addColorStop(at, `rgb(${tone} / ${a})`);
    e.fillStyle = glow;
    e.fillRect(0, 0, 64, 64);
    const fire = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1).translate(-0.86, 0, 0), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(g), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false }));
    const group = new THREE.Group().add(fire, body);
    fire.renderOrder = 3;
    body.renderOrder = 4;
    return group;
  }

  /** Gets one leg ready. Says no when the pictures of the Earth could not be loaded. */
  async plan(leg: Leg, camera: THREE.Camera) {
    const ok = await Promise.race([this.loaded.then(() => true, () => false), new Promise<boolean>((done) => setTimeout(done, 9000, false))]);
    if (!ok || this.over) return false;
    const [a, b] = [spotOf(leg.from), spotOf(leg.to)];
    const angle = Math.max(0.15, a.angleTo(b));
    const axis = a.clone().cross(b).normalize();
    // Over the ground in a wide bend, not along a ruler
    const bend = clamp(angle * 0.26, 0.05, 0.34);
    this.beside = null;
    this.course = (s, into) => into.copy(a).applyAxisAngle(axis, angle * s).addScaledVector(axis, bend * Math.sin(Math.PI * s) * (1 - 0.35 * s)).setLength(1 + HIGH);
    // Towards the east, and steeper and steeper
    const down = leg.space === 'down';
    const pole = v3().set(0, 1, 0).addScaledVector(down ? b : a, -(down ? b : a).y).normalize();
    if (leg.space) {
      this.beside = pole.clone().negate();
      this.course = (s, into) => {
        const k = ((down ? 1 - s : s) * Math.PI) / 2;
        const over = SPACE.along * Math.sin(k) * (down ? -1 : 1);
        return into.copy(down ? b : a).applyAxisAngle(pole, over).setLength(1 + HIGH + SPACE.high * (1 - Math.cos(k)));
      };
    }
    this.points = Array.from({ length: PIECES + 1 }, (_, i) => this.course(i / PIECES, v3()));
    const [place, way] = [this.line.attributes.position!, this.line.attributes.way!];
    this.points.forEach((p, i) => {
      const along = this.spare.copy(this.points[Math.min(PIECES, i + 1)]!).sub(this.points[Math.max(0, i - 1)]!).normalize();
      for (const k of [i * 2, i * 2 + 1]) {
        place.setXYZ(k, p.x, p.y, p.z);
        way.setXYZ(k, along.x, along.y, along.z);
      }
    });
    place.needsUpdate = way.needsUpdate = true;

    this.mid.copy(this.points[PIECES / 2]!).normalize();
    // Between the bend and the straight way, so that both places are on the screen
    this.centre.copy(a).add(b).normalize().lerp(this.mid, 0.35).normalize();
    // North, leaning a little, so that the edge of the Earth is never quite level. Near the pole the way itself is up
    this.north.set(0, 1, 0).addScaledVector(this.mid, -this.mid.y);
    if (this.north.length() < 0.3) this.north.copy(b).sub(a).addScaledVector(this.mid, -this.spare.copy(b).sub(a).dot(this.mid));
    this.north.normalize().applyAxisAngle(this.mid, degToRad(-13));
    this.high = clamp(0.52 + angle * 0.56, 0.72, 1.7);
    const { sun } = this.u;
    const side = this.spare.crossVectors(this.north, this.mid);
    this.apart = Math.abs(side.dot(a) - side.dot(b));
    if (leg.dark) sun.value.copy(a).addScaledVector(b, -0.95).normalize().addScaledVector(this.mid, 0.12).addScaledVector(this.north, -0.15).normalize();
    else sun.value.copy(this.mid).multiplyScalar(0.62).addScaledVector(side, -0.6).addScaledVector(this.north, 0.35).normalize();
    this.long = clamp(5.6 + angle * 1.7, 6.6, 9) * (this.plane === 'darkstar' ? 0.84 : 1);
    if (leg.space) {
      // Seen from the side, with the Earth below and black sky above
      this.north.copy(this.mid);
      this.centre.copy(this.mid);
      const east = this.spare.crossVectors(pole, this.mid).normalize();
      if (leg.dark) sun.value.copy(east).multiplyScalar(-0.95).addScaledVector(this.mid, -0.06).addScaledVector(pole, -0.2).normalize();
      else sun.value.copy(this.mid).multiplyScalar(0.55).addScaledVector(pole, -0.55).addScaledVector(east, -0.5).normalize();
      this.long = this.plane === 'darkstar' ? 6 : 7;
    }
    this.labels.forEach((l, i) => {
      const high = leg.space === (i ? 'up' : 'down');
      if (high) this.course(i, l.at);
      else l.at.copy(i ? b : a).setLength(1 + HIGH);
      l.el.classList.toggle('is-high', high);
      l.el.textContent = leg.names[i]!;
    });
    this.u.mist.value = 1;
    await this.renderer.compileAsync(this.scene, camera).catch(() => null);
    if (this.over) return false;
    this.maps.forEach((m) => this.renderer.initTexture(m));
    return true;
  }

  /** The way itself, not the pieces the line is drawn with: the camera follows it, and it would feel every corner. */
  private course: (s: number, into: THREE.Vector3) => THREE.Vector3 = (_, into) => into;
  private along(s: number, into: THREE.Vector3) {
    return this.course(clamp(s, 0, 1), into);
  }

  /** `t` seconds after it began. `mist` is how much of it the cloud still covers. */
  draw(t: number, mist: number, tint: THREE.Color, camera: THREE.PerspectiveCamera, tall: number) {
    const { u, eye, look, centre, north, spare } = this;
    const at = clamp(t / this.long, 0, 1);
    const s = lerp(at, soft(at, 0, 1), 0.55) * 0.975 + 0.02;
    u.mist.value = mist;
    u.mistColour.value.copy(tint);
    u.head.value = s;
    // It rises until both places fit, and comes down where the jet is going
    const whole = soft(at, -0.16, 0.46) * (1 - soft(at, 0.56, 1.12));
    // High enough for a narrow screen too
    const fits = clamp((this.apart * 1.35) / (2 * Math.tan(degToRad(20 + 4 * tall)) * camera.aspect), 0, 3.4);
    const high = lerp(0.3, Math.max(this.high * (1 + 0.45 * tall), fits), whole);
    this.along(s, look).normalize().lerp(centre, 0.8 * whole).addScaledVector(north, -0.1 * whole).normalize();
    const lean = degToRad(lerp(46, 22, whole));
    eye.copy(look).addScaledVector(look, high * Math.cos(lean)).addScaledVector(north, -high * Math.sin(lean));
    if (this.beside) {
      const wide = Math.max(1.02, 0.66 / (2 * Math.tan(degToRad(20 + 4 * tall)) * camera.aspect));
      const still = soft(at, -0.2, 0.5) * (1 - soft(at, 0.62, 1.25));
      this.along(s, look).lerp(spare.copy(centre).setLength(1 + SPACE.high * 0.42), 0.86 * still);
      const [far, rise] = [lerp(0.5, wide, still), degToRad(13)];
      eye.copy(look).addScaledVector(this.beside, far * Math.cos(rise)).addScaledVector(north, far * Math.sin(rise));
    }
    camera.clearViewOffset();
    camera.near = 0.02;
    camera.far = 60;
    camera.fov = 40 + 8 * tall;
    camera.position.copy(eye);
    camera.up.copy(north);
    camera.lookAt(look);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    u.pixel.value = (2 * Math.tan(degToRad(camera.fov / 2))) / innerHeight;

    // The jet lies flat over the ground, always about as large on the screen
    const { jet } = this;
    this.along(s, jet.position);
    const nose = this.along(s + 0.006, spare).sub(this.along(s - 0.006, look)).normalize();
    // From the side it leans over, so that its shape can still be seen
    const up = this.beside ? look.copy(camera.position).sub(jet.position) : look.copy(jet.position);
    up.addScaledVector(nose, -up.dot(nose)).normalize();
    this.basis.makeBasis(nose, eye.crossVectors(up, nose).normalize(), up);
    jet.quaternion.setFromRotationMatrix(this.basis);
    jet.scale.setScalar(u.pixel.value * camera.position.distanceTo(jet.position) * clamp(innerHeight * 0.066, 36, 62));
    (jet.children as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>[]).forEach((m) => (m.material.opacity = 1 - mist));

    this.labels.forEach((l, i) => {
      const seen = spare.copy(camera.position).sub(l.at).normalize().dot(look.copy(l.at).normalize());
      const p = spare.copy(l.at).project(camera);
      const show = (l.el.classList.contains('is-high') ? 1 : clamp((seen - 0.08) * 8, 0, 1)) * clamp((0.95 - Math.max(Math.abs(p.x), Math.abs(p.y))) * 12, 0, 1) * (1 - mist) ** 2 * (i ? 1 : 1 - soft(at, 0.62, 0.8));
      l.el.style.opacity = show.toFixed(3);
      // Near the right edge the name stands on the other side of its ring
      l.el.classList.toggle('is-left', ((p.x + 1) / 2) * innerWidth > innerWidth - 40 - l.el.textContent!.length * 10);
      l.el.style.transform = `translate(${(((p.x + 1) / 2) * innerWidth).toFixed(1)}px, ${(((1 - p.y) / 2) * innerHeight).toFixed(1)}px)`;
    });
    this.renderer.render(this.scene, camera);
  }
  hide() {
    this.labels.forEach((l) => (l.el.style.opacity = '0'));
  }

  dispose() {
    this.over = true;
    this.scene.traverse((o) => {
      if (!(o instanceof THREE.Mesh)) return;
      o.geometry.dispose();
      (o.material as THREE.MeshBasicMaterial).map?.dispose();
      (o.material as THREE.Material).dispose();
    });
    this.maps.forEach((m) => m.dispose());
    this.box.replaceChildren();
  }
}
