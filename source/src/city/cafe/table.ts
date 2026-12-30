import * as THREE from 'three';
import { paintPage, typeReady } from '../daily/page';
import type { Story } from '../daily/front';
import { clockwork } from './drinks';
import { FRONT, PANE, TABLE } from './plan';

/** The breath on the window: a finger draws in it, drops run down from the lines, and after a while it is gone. */
export function buildFog() {
  const [W, H] = [1280, Math.round((1280 * (PANE.high - PANE.low)) / (PANE.x * 2))];
  const el = document.createElement('canvas');
  [el.width, el.height] = [W, H];
  const c = el.getContext('2d')!;
  const wipe = () => {
    c.globalCompositeOperation = 'source-over';
    c.fillStyle = '#fff';
    c.fillRect(0, 0, W, H);
  };
  wipe();
  const map = new THREE.CanvasTexture(el);
  map.minFilter = THREE.LinearFilter;
  map.generateMipmaps = false;
  const amount = { value: 0 };
  const night = { value: 0 };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(PANE.x * 2, PANE.high - PANE.low), new THREE.ShaderMaterial({
    uniforms: { uMap: { value: map }, uAmount: amount, uNight: night }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 vUv; uniform sampler2D uMap; uniform float uAmount, uNight;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
      void main() {
        float mask = texture2D(uMap, vUv).r;
        vec2 p = vUv * vec2(5.0, 2.04);
        // It spreads from the middle and is thinnest along the edges
        float edge = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x) * smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.8, vUv.y);
        float spread = smoothstep(0.0, 0.35, uAmount * 1.4 - length((vUv - vec2(0.5, 0.45)) * vec2(1.0, 0.8)) * (1.0 - uAmount * 0.55));
        float grain = 0.86 + 0.1 * noise(p * 4.0) + 0.1 * noise(p * 70.0);
        // Where a finger went, the edge of the line is a little brighter
        float rim = clamp(abs(dFdx(mask)) + abs(dFdy(mask)), 0.0, 1.0);
        vec3 colour = mix(vec3(0.83, 0.88, 0.9), vec3(0.42, 0.45, 0.5), uNight) * grain;
        gl_FragColor = vec4(colour + rim * 0.12, (mask * 0.8 + rim * 0.12) * edge * spread * min(1.0, uAmount * 2.0));
      }`,
  }));
  mesh.position.set(0, (PANE.low + PANE.high) / 2, FRONT - 0.045);
  mesh.renderOrder = 6;
  mesh.visible = false;
  let wants = 0;
  let before: [number, number] | null = null;
  const runs: { x: number; y: number; long: number; wide: number }[] = [];
  const brush = 20;
  c.lineCap = c.lineJoin = 'round';
  return {
    mesh, night,
    /** Breathes on the glass, or lets it clear. */
    breathe(on: boolean) {
      if (on && amount.value < 0.05) wipe();
      wants = on ? 1 : 0;
      map.needsUpdate = true;
    },
    wipe() {
      runs.length = 0;
      wipe();
      map.needsUpdate = true;
    },
    /** A finger at a spot on the glass. Null lifts it. */
    draw(uv: THREE.Vector2 | null) {
      if (!uv) return void (before = null);
      // From the room the window is seen from behind
      const at: [number, number] = [uv.x * W, (1 - uv.y) * H];
      c.globalCompositeOperation = 'source-over';
      c.strokeStyle = c.fillStyle = 'rgb(0 0 0 / 0.92)';
      c.lineWidth = brush;
      c.beginPath();
      c.moveTo(...(before ?? at));
      c.lineTo(at[0] + 0.01, at[1]);
      c.stroke();
      if (Math.random() < 0.045) runs.push({ x: at[0] + (Math.random() - 0.5) * brush * 0.6, y: at[1] + brush * 0.4, long: 40 + Math.random() * 130, wide: 3 + Math.random() * 3 });
      before = at;
      map.needsUpdate = true;
    },
    /** What is drawn, for a test. */
    canvas: el,
    move(step: number, still: boolean) {
      // It comes with a breath, and leaves slowly
      const rate = wants ? 0.75 : 0.055;
      const gap = wants - amount.value;
      amount.value += still ? gap : Math.sign(gap) * Math.min(Math.abs(gap), step * rate);
      mesh.visible = amount.value > 0.004;
      if (!mesh.visible || still) return amount.value !== wants;
      for (const r of runs) {
        const d = Math.min(r.long, step * (26 + r.wide * 9));
        c.strokeStyle = 'rgb(0 0 0 / 0.75)';
        c.lineWidth = r.wide;
        c.beginPath();
        c.moveTo(r.x, r.y);
        r.y += d;
        r.x += Math.sin(r.y * 0.09) * 0.5;
        c.lineTo(r.x, r.y);
        c.stroke();
        r.long -= d;
        map.needsUpdate = true;
      }
      for (let i = runs.length - 1; i >= 0; i--) if (runs[i]!.long < 0.5) runs.splice(i, 1);
      return amount.value !== wants || runs.length > 0;
    },
  };
}

/** Today's paper, on the table and in the hands. */
export function buildPaper(changed: () => void) {
  const [W, H] = [0.42, 0.56];
  const el = document.createElement('canvas');
  [el.width, el.height] = [1080, 1440];
  const map = new THREE.CanvasTexture(el);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  const front = new THREE.MeshStandardMaterial({ map, color: 0xb9b5aa, roughness: 0.92, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.4, side: THREE.DoubleSide });
  const g = new THREE.PlaneGeometry(W, H, 14, 18);
  const p = g.attributes.position!;
  // Folded once and opened again, so it doesn't lie quite flat
  for (let i = 0; i < p.count; i++) p.setZ(i, 0.007 + 0.011 * Math.exp(-((p.getY(i) / 0.03) ** 2)) + 0.004 * Math.sin(p.getX(i) * 11) + 0.006 * Math.abs(p.getX(i) / W));
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, front);
  const under = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.0, H * 0.995), new THREE.MeshStandardMaterial({ color: 0xcfcabb, roughness: 1, emissive: 0xcfcabb, emissiveIntensity: 0.3 }));
  const group = new THREE.Group();
  group.add(mesh, under);
  under.position.set(0.006, -0.004, 0.003);
  const rest = { at: new THREE.Vector3(0.37, TABLE.y + 0.002, 1.42), turn: new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, Math.PI + 0.22)) };
  group.position.copy(rest.at);
  group.quaternion.copy(rest.turn);
  let told = 0;
  const paint = (stories: Story[]) => {
    const mine = ++told;
    const draw = (picture: HTMLImageElement | null) => {
      if (mine !== told) return;
      paintPage(el, stories, picture);
      map.needsUpdate = true;
      changed();
    };
    void typeReady().then(() => {
      draw(null);
      const cover = stories[0]?.cover;
      if (!cover) return;
      const picture = new Image();
      picture.onload = () => draw(picture);
      picture.src = cover;
    });
  };
  paint([]);
  return { group, rest, size: [W, H] as const, news: paint };
}

/** A candle in a glass, for the evening. */
export function buildCandle(x: number, y: number, z: number) {
  const group = new THREE.Group();
  group.position.set(x, y, z);
  const glass = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [0.05, 0], [0.06, 0.09], [0.056, 0.09], [0.047, 0.008], [0, 0.008]].map(([r, h]) => new THREE.Vector2(r, h)), 32), new THREE.MeshStandardMaterial({ color: 0xe9c79a, roughness: 0.1, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.DoubleSide }));
  glass.renderOrder = 4;
  const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.044, 0.045, 28).translate(0, 0.031, 0), new THREE.MeshStandardMaterial({ color: 0xf3e4c8, roughness: 0.8, emissive: 0xf0b56a, emissiveIntensity: 0.3 }));
  const lit = { value: 0 };
  const flame = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.13).translate(0, 0.05, 0), new THREE.ShaderMaterial({
    uniforms: { uTime: clockwork.time, uLit: lit }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vUv; void main() { vUv = uv; vec4 at = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); at.xy += position.xy; gl_Position = projectionMatrix * at; }',
    fragmentShader: `varying vec2 vUv; uniform float uTime, uLit;
      void main() {
        vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y);
        p.x += sin(uTime * 7.0 + p.y * 5.0) * 0.07 * p.y + sin(uTime * 2.3) * 0.08 * p.y;
        float body = smoothstep(1.0, 0.25, abs(p.x) / (0.34 * sqrt(max(0.0, p.y * 1.6)) * smoothstep(0.86, 0.2, p.y) + 0.001)) * step(0.02, p.y);
        float halo = exp(-dot(p - vec2(0.0, 0.34), p - vec2(0.0, 0.34)) * 7.0) * 0.4;
        vec3 c = mix(vec3(1.0, 0.45, 0.1), vec3(1.0, 0.9, 0.6), smoothstep(0.75, 0.15, p.y) * body);
        gl_FragColor = vec4(c * (body + halo) * uLit, 1.0);
      }`,
  }));
  flame.position.y = 0.055;
  flame.renderOrder = 7;
  group.add(wax, flame, glass);
  return { group, lit };
}
