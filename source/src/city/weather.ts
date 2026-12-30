import * as THREE from 'three';

/** The weather over the island. Only the middle of Sri Lanka is asked about, never a town, and nothing about the visitor is sent. */
export interface Weather {
  /** Degrees Celsius. Missing when the weather could not be asked. */
  warm?: number;
  words: string;
  /** How much of the sky is covered, 0 to 1. */
  clouds: number;
  /** 0 is dry, 1 pours. */
  rain: number;
  /** Kilometres an hour. */
  wind: number;
  /** The direction the wind comes from, in degrees: 0 north, 90 east. */
  from: number;
}

const USUAL: Weather = { words: 'A light sea breeze', clouds: 0.3, rain: 0, wind: 14, from: 45 };
const WORDS: [number, string][] = [[0, 'Clear sky'], [1, 'Mostly clear'], [2, 'Some clouds'], [3, 'Cloudy'], [48, 'Misty'], [57, 'Drizzle'], [61, 'Light rain'], [63, 'Rain'], [67, 'Heavy rain'], [80, 'Showers'], [82, 'Heavy showers'], [99, 'Thunderstorm']];
export const compass = (from: number) => ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'][Math.round(from / 45) % 8]!;

let asked: Promise<Weather> | null = null;
export function askWeather(): Promise<Weather> {
  return (asked ??= (async () => {
    try {
      const answer = await fetch('https://api.open-meteo.com/v1/forecast?latitude=7.87&longitude=80.77&current=temperature_2m,weather_code,cloud_cover,precipitation,wind_speed_10m,wind_direction_10m', { signal: AbortSignal.timeout(6000), credentials: 'omit', referrerPolicy: 'no-referrer' });
      if (!answer.ok) return USUAL;
      const { current: c } = (await answer.json()) as { current: Record<string, number> };
      const numbers = [c.temperature_2m, c.weather_code, c.cloud_cover, c.precipitation, c.wind_speed_10m, c.wind_direction_10m];
      if (numbers.some((n) => !Number.isFinite(n))) return USUAL;
      const [warm, code, cover, wet, wind, from] = numbers as [number, number, number, number, number, number];
      const rain = code >= 51 ? THREE.MathUtils.clamp(0.25 + wet / 5, 0.25, 1) : 0;
      return { warm, words: WORDS.find(([up]) => code <= up)?.[1] ?? 'Changeable', clouds: cover / 100, rain, wind, from };
    } catch {
      return USUAL;
    }
  })());
}

/** Clouds that drift over the city, their soft shadows, and rain. */
export class Sky {
  readonly group = new THREE.Group();
  now: Weather = USUAL;
  private clouds: { sprite: THREE.Sprite; x: number; z: number; y: number; size: number; own: number }[] = [];
  private rain: THREE.LineSegments<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private gone = 0;
  private last = 0;
  private cover = 0;
  private wet = 0;

  constructor(private dry: boolean) {
    const map = puff();
    for (let i = 0; i < 9; i++) {
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, opacity: 0, depthWrite: false, fog: false }));
      const own = (i * 0.618) % 1;
      const size = 26 + own * 22;
      sprite.scale.set(size, size * 0.46, 1);
      this.clouds.push({ sprite, own, size, x: -110 + ((i * 97) % 240), z: -95 + ((i * 53) % 190), y: 44 + own * 12 });
      this.group.add(sprite);
    }
    const drops = 1100;
    const at = new Float32Array(drops * 6);
    const end = new Float32Array(drops * 2);
    for (let i = 0; i < drops; i++) {
      const p = [Math.random(), Math.random(), Math.random()];
      at.set([...p, ...p], i * 6);
      end[i * 2 + 1] = 1;
    }
    const shape = new THREE.BufferGeometry();
    shape.setAttribute('position', new THREE.BufferAttribute(at, 3));
    shape.setAttribute('end', new THREE.BufferAttribute(end, 1));
    this.rain = new THREE.LineSegments(shape, new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uMiddle: { value: new THREE.Vector3() }, uLean: { value: new THREE.Vector2() }, uWet: { value: 0 }, uNight: { value: 0 } },
      vertexShader: /* glsl */ `
        attribute float end; uniform float uTime; uniform vec3 uMiddle; uniform vec2 uLean; varying float vFade;
        void main() {
          vec3 box = vec3(90.0, 46.0, 90.0);
          vec3 p = position;
          p.y = fract(p.y - uTime * (0.75 + 0.35 * position.x));
          p = (p - vec3(0.5, 0.0, 0.5)) * box;
          p.y += end * 1.5;
          p.xz -= uLean * p.y;
          vFade = 1.0 - end * 0.9;
          gl_Position = projectionMatrix * viewMatrix * vec4(p + uMiddle, 1.0);
        }`,
      fragmentShader: /* glsl */ `uniform float uWet, uNight; varying float vFade; void main() { gl_FragColor = vec4(mix(vec3(0.82, 0.88, 0.94), vec3(0.55, 0.66, 0.85), uNight), vFade * uWet * 0.42); }`,
      transparent: true,
      depthWrite: false,
    }));
    this.rain.frustumCulled = false;
    this.rain.visible = false;
    this.group.add(this.rain);
  }

  /** The way the wind blows, as a turn around the up axis for something that points along +x. */
  get blows() {
    return THREE.MathUtils.degToRad(-(this.now.from + 90));
  }

  move(seconds: number, camera: THREE.Vector3, middle: THREE.Vector3, night: number, clear: number) {
    const step = THREE.MathUtils.clamp(seconds - this.last, 0, 0.1);
    this.last = seconds;
    const ease = 1 - Math.exp(-step * 0.5);
    this.cover += (this.now.clouds - this.cover) * ease;
    this.wet += ((this.dry ? 0 : this.now.rain) - this.wet) * ease;
    this.gone += step * (0.5 + this.now.wind * 0.05);
    const [dx, dz] = [Math.cos(this.blows), -Math.sin(this.blows)];
    const wrap = (v: number) => ((((v + 150) % 300) + 300) % 300) - 150;
    this.clouds.forEach(({ sprite, own, x, y, z }, i) => {
      sprite.position.set(wrap(x + dx * this.gone), y, wrap(z + dz * this.gone));
      const edge = Math.max(Math.abs(sprite.position.x), Math.abs(sprite.position.z));
      const near = THREE.MathUtils.smoothstep(sprite.position.distanceTo(camera), 45, 95);
      // Never in front of what someone came to see
      const between = 1 - THREE.MathUtils.smoothstep(Math.hypot(sprite.position.x - middle.x, sprite.position.z - middle.z), 34, 70);
      const there = THREE.MathUtils.smoothstep(this.cover * 1.15, i / 9 - 0.05, i / 9 + 0.12);
      const opacity = there * near * clear * (1 - 0.8 * between) * (1 - THREE.MathUtils.smoothstep(edge, 105, 145)) * (0.5 + 0.2 * own) * (1 - 0.55 * night);
      sprite.visible = opacity > 0.01;
      sprite.material.opacity = opacity;
      const grey = 1 - 0.32 * this.wet;
      sprite.material.color.setRGB(grey * (1 - 0.62 * night), grey * (1 - 0.56 * night), grey * (1 - 0.4 * night));
    });
    const { uniforms: u } = this.rain.material;
    this.rain.visible = this.wet * clear > 0.02;
    u.uTime!.value = seconds % 1000;
    u.uMiddle!.value.set(middle.x, 0, middle.z);
    u.uLean!.value.set(dx, dz).multiplyScalar(this.now.wind * 0.006);
    u.uWet!.value = Math.min(1, 0.4 + this.wet) * Math.min(1, this.wet * 4) * clear;
    u.uNight!.value = night;
  }
}

/** One cloud, from many soft round puffs, flat underneath. */
function puff() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const c = canvas.getContext('2d')!;
  for (let i = 0; i < 46; i++) {
    const [a, b] = [(i * 0.618) % 1, (i * 0.755) % 1];
    const x = 34 + a * 188;
    const rise = 1 - ((x - 128) / 104) ** 2;
    const r = 14 + rise * 20 + b * 8;
    const y = 92 - b * rise * 46;
    const g = c.createRadialGradient(x, y - r * 0.2, 0, x, y, r);
    const light = Math.round(246 - (y / 128) * 26);
    g.addColorStop(0, `rgba(${light},${light + 2},${light + 6},0.5)`);
    g.addColorStop(1, `rgba(${light},${light + 2},${light + 6},0)`);
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 128);
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}
