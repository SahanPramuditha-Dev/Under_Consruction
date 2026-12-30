import * as THREE from 'three';
import { beam, BEAM, board, BRASS, darkens, ease, type Kit, type Piece, STEEL, TEAK } from './kit';

const GOLD = '#b98a3a';
const FILES = {
  mona: () => import('../../photos/art/mona-lisa.webp?url'),
  pearl: () => import('../../photos/art/pearl.webp?url'),
  wave: () => import('../../photos/art/wave.webp?url'),
  starry: () => import('../../photos/art/starry.webp?url'),
  night: () => import('../../photos/art/night.webp?url'),
  scream: () => import('../../photos/art/scream.webp?url'),
  kiss: () => import('../../photos/art/kiss.webp?url'),
  sunrise: () => import('../../photos/art/sunrise.webp?url'),
  jatte: () => import('../../photos/art/jatte.webp?url'),
  wanderer: () => import('../../photos/art/wanderer.webp?url'),
};
async function painting(name: keyof typeof FILES) {
  const map = await new THREE.TextureLoader().loadAsync((await FILES[name]()).default);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  return map;
}

/** A carved gold frame around something w by h, whose middle is at height y, with a lamp above and a bench before it. */
function frame({ m, glow }: Kit, w: number, h: number, y: number) {
  for (const [grow, thick, out, shade] of [[0.0, 0.05, 0.05, '#8c6526'], [0.05, 0.09, 0.09, GOLD], [0.14, 0.045, 0.06, '#d3aa5c']] as const) for (const s of [-1, 1]) {
    m.of('metal').box(thick, h + (grow + thick) * 2, out, s * (w / 2 + grow + thick / 2), y - h / 2 - grow - thick, out / 2, shade).box(w + grow * 2, thick, out, 0, y + s * (h / 2 + grow + thick / 2) - thick / 2, out / 2, shade);
  }
  for (const a of [-1, 1]) for (const b of [-1, 1]) m.mesh(new THREE.SphereGeometry(0.075, 14, 10).scale(1, 1, 0.6), a * (w / 2 + 0.095), y + b * (h / 2 + 0.095), 0.09, '#d3aa5c');
  const n = Math.round(w / 0.16);
  for (let i = 0; i <= n; i++) for (const s of [-1, 1]) m.ball(0.022, -w / 2 + (i * w) / n, y + s * (h / 2 + 0.095), 0.095, '#e0bd74');
  const k = Math.round(h / 0.16);
  for (let i = 1; i < k; i++) for (const s of [-1, 1]) m.ball(0.022, s * (w / 2 + 0.095), y - h / 2 + (i * h) / k, 0.095, '#e0bd74');
  m.box(w, h, 0.02, 0, y - h / 2, 0, '#2a2119');
  const top = y + h / 2 + 0.2;
  m.rod([0, top, 0.02], [0, top + 0.16, 0.36], 0.013, BRASS).mesh(new THREE.CylinderGeometry(0.035, 0.035, Math.min(1.2, w * 0.6), 16).rotateZ(Math.PI / 2), 0, top + 0.15, 0.36, BRASS).of();
  glow.box(Math.min(1.1, w * 0.55), 0.01, 0.03, 0, top + 0.112, 0.36, '#fff0cf');
}
function bench({ m }: Kit, z: number) {
  m.of('fabric').soft(1.7, 0.16, 0.5, 0, 0.32, z, '#8a3b3b').of('wood').box(1.6, 0.06, 0.44, 0, 0.27, z, TEAK);
  for (const x of [-0.7, 0.7]) m.box(0.07, 0.27, 0.36, x, 0, z, TEAK);
  m.of();
}

/** A painting that can move: `body` bends `p`, the place on it, before its colour is looked up. */
function alive(map: THREE.Texture, body: string, uniforms: Record<string, THREE.IUniform> = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { map: { value: map }, on: { value: 0 }, s: { value: 0 }, beam, ...uniforms },
    vertexShader: 'varying vec2 p; void main() { p = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D map; uniform float on; uniform float s; uniform vec4 beam; varying vec2 p;
      ${Object.keys(uniforms).map((u) => `uniform float ${u};`).join(' ')}
      void main() { vec4 c; ${body} gl_FragColor = c;
        ${BEAM}
        #include <colorspace_fragment>
      }`,
  });
}

/** One of the painted women of the rock: jewels, a cloth and flowers, rising out of a cloud. */
function maiden(c: CanvasRenderingContext2D, x: number, y: number, k: number, skin: string, cloth: string, flip: 1 | -1) {
  const line = '#6e2f1c';
  c.save();
  c.translate(x, y);
  c.scale(k * flip, k);
  c.lineJoin = c.lineCap = 'round';
  c.strokeStyle = line;
  c.lineWidth = 3;
  const shape = (fill: string, draw: () => void, stroke = true) => { c.beginPath(); draw(); c.fillStyle = fill; c.fill(); if (stroke) c.stroke(); };
  // Far arm, holding a lotus
  shape(skin, () => { c.moveTo(58, 8); c.bezierCurveTo(104, 30, 116, 74, 88, 96); c.bezierCurveTo(74, 104, 60, 92, 70, 82); c.bezierCurveTo(88, 66, 78, 48, 44, 40); });
  // Shoulders and body in a wrapped cloth
  shape(skin, () => { c.moveTo(-16, -34); c.bezierCurveTo(-20, -14, -62, -12, -70, 14); c.bezierCurveTo(-66, 60, -48, 90, -42, 150); c.lineTo(46, 150); c.bezierCurveTo(48, 90, 66, 60, 66, 12); c.bezierCurveTo(56, -12, 20, -14, 16, -34); });
  shape(cloth, () => { c.moveTo(-64, 34); c.bezierCurveTo(-30, 54, 20, 30, 62, 28); c.bezierCurveTo(62, 66, 46, 96, 48, 152); c.lineTo(-44, 152); c.bezierCurveTo(-48, 96, -62, 70, -64, 34); });
  c.lineWidth = 2;
  for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-58 + i * 5, 52 + i * 18); c.bezierCurveTo(-20, 72 + i * 18, 20, 56 + i * 18, 54 - i * 2, 48 + i * 19); c.strokeStyle = 'rgba(255,232,180,.55)'; c.stroke(); }
  c.strokeStyle = line;
  c.lineWidth = 3;
  // Near arm across the body
  shape(skin, () => { c.moveTo(-68, 8); c.bezierCurveTo(-104, 46, -100, 96, -58, 104); c.bezierCurveTo(-34, 106, -14, 92, -8, 80); c.bezierCurveTo(-12, 72, -26, 76, -38, 82); c.bezierCurveTo(-70, 84, -74, 60, -46, 30); });
  // Neck, face, hair
  shape(skin, () => { c.moveTo(-15, -64); c.lineTo(-17, -26); c.bezierCurveTo(-6, -12, 8, -12, 18, -26); c.lineTo(17, -64); });
  shape('#2a1a14', () => { c.ellipse(4, -108, 46, 50, 0.1, 0, 7); });
  shape(skin, () => { c.moveTo(-32, -112); c.bezierCurveTo(-34, -72, -14, -52, 2, -52); c.bezierCurveTo(22, -52, 34, -80, 32, -112); c.bezierCurveTo(26, -138, -24, -140, -32, -112); });
  // A tall headdress with jewels
  shape('#d39a3c', () => { c.moveTo(-38, -126); c.bezierCurveTo(-34, -150, -16, -178, 6, -190); c.bezierCurveTo(26, -174, 42, -150, 42, -124); c.bezierCurveTo(16, -142, -14, -142, -38, -126); });
  for (const [a, b, r] of [[2, -156, 9], [-18, -143, 5], [23, -142, 5], [4, -176, 5]] as const) shape(r > 6 ? '#a43a2a' : '#f0d18a', () => c.arc(a, b, r, 0, 7), false);
  // Long half-closed eyes, brows, nose, lips
  c.lineWidth = 2.4;
  for (const s of [-1, 1]) {
    c.beginPath(); c.moveTo(s * 15 - 11, -98); c.quadraticCurveTo(s * 15, -106, s * 15 + 11, -98); c.quadraticCurveTo(s * 15, -92, s * 15 - 11, -98); c.fillStyle = '#f7ead0'; c.fill(); c.stroke();
    shape('#24140f', () => c.arc(s * 15 + 1, -99, 3.6, 0, 7), false);
    c.beginPath(); c.moveTo(s * 15 - 13, -110); c.quadraticCurveTo(s * 15, -119, s * 15 + 13, -110); c.stroke();
  }
  c.beginPath(); c.moveTo(1, -104); c.quadraticCurveTo(-1, -86, -4, -80); c.quadraticCurveTo(1, -77, 6, -80); c.stroke();
  shape('#a8402f', () => { c.moveTo(-9, -69); c.quadraticCurveTo(0, -74, 11, -69); c.quadraticCurveTo(1, -60, -9, -69); }, false);
  // Earrings, necklaces, bangles
  c.strokeStyle = '#c98a2c';
  c.lineWidth = 5;
  for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 35, -74, 8, 0, 7); c.stroke(); }
  for (const d of [0, 12, 26]) { c.beginPath(); c.moveTo(-20 - d * 0.8, -22 + d * 0.4); c.quadraticCurveTo(0, 6 + d * 1.5, 20 + d * 0.8, -22 + d * 0.4); c.lineWidth = d ? 3 : 5; c.stroke(); }
  c.lineWidth = 6;
  for (const [a, b, e, f] of [[-34, 78, -30, 104], [-88, 40, -66, 48], [72, 76, 90, 90]] as const) { c.beginPath(); c.moveTo(a, b); c.lineTo(e, f); c.stroke(); }
  // Lotus
  c.lineWidth = 2;
  c.strokeStyle = line;
  c.beginPath(); c.moveTo(78, 90); c.bezierCurveTo(96, 60, 98, 20, 90, -14); c.strokeStyle = '#5d7440'; c.lineWidth = 5; c.stroke();
  c.strokeStyle = line; c.lineWidth = 2;
  for (const a of [-0.95, -0.5, 0, 0.5, 0.95]) { c.save(); c.translate(90, -12); c.rotate(a); shape('#efc3ab', () => { c.moveTo(0, 0); c.quadraticCurveTo(-13, -22, 0, -42); c.quadraticCurveTo(13, -22, 0, 0); }); c.restore(); }
  c.restore();
}

/** A painting on the wall that does one thing, which is written in `body` as in `alive`. */
function hung(id: keyof typeof FILES, at: Piece['at'], w: number, h: number, y: number, far: number, body: string, seat = false): Piece {
  return {
    id, floor: 'l2', at, view: { far, up: 1.75, look: Math.min(y, 1.95) }, size: [w + 0.4, y + h / 2 + 0.3, 0.4], top: Math.min(4.9, y + h / 2 + 0.42),
    async build(kit) {
      frame(kit, w, h, y);
      if (seat) bench(kit, far + 0.4);
      const map = await painting(id).catch(() => null);
      if (!map) return;
      const skin = alive(map, body);
      const mesh = kit.sheet(w, h, null, [0, y, 0.026]);
      mesh.material = skin as unknown as THREE.MeshBasicMaterial;
      return (on, _, s) => { skin.uniforms.on!.value = on; skin.uniforms.s!.value = s; };
    },
  };
}

export const ART: Piece[] = [
  // The varnish that turned day into night comes off from left to right
  hung('night', [-23.97, -11, 90], 4.37, 3.52, 2.3, 4.9, `c = texture2D(map, p);
    float clean = smoothstep(0.0, 0.06, on * 1.12 - p.x - 0.02 * sin(p.y * 30.0));
    c.rgb = mix(c.rgb * vec3(0.62, 0.46, 0.24), pow(c.rgb, vec3(0.78)) * 1.12, clean);`),
  // The sky and the water will not keep still
  hung('scream', [19.4, -15.97, 0], 0.735, 0.91, 1.7, 2.1, `float k = smoothstep(0.0, 0.06, p.x) * smoothstep(1.0, 0.94, p.x) * smoothstep(0.0, 0.05, p.y) * smoothstep(1.0, 0.95, p.y);
    vec2 d = (p - vec2(0.54, 0.33)) * vec2(1.0, 0.75); float person = smoothstep(0.13, 0.24, length(d));
    vec2 q = p; q.y += on * k * person * 0.02 * sin(p.x * 11.0 - s * 1.7 + p.y * 6.0); q.x += on * k * person * 0.014 * sin(p.y * 15.0 + s * 1.3);
    c = texture2D(map, q);`),
  // Light runs over the gold
  hung('kiss', [23.97, -11, -90], 1.8, 1.8, 1.85, 3.2, `c = texture2D(map, p);
    float gold = smoothstep(0.02, 0.16, min(c.r, c.g) - c.b);
    float grain = fract(sin(dot(floor(p * 260.0), vec2(12.9, 78.2))) * 43758.5);
    float sweep = exp(-pow((p.x + p.y * 0.5 - fract(s * 0.16) * 2.2 + 0.3) * 5.0, 2.0));
    c.rgb += on * gold * vec3(1.0, 0.8, 0.4) * (sweep * 0.42 + sweep * step(0.93, grain) * 0.9);`, true),
  // Without its colours the sun is as bright as the sky, and all but disappears
  hung('sunrise', [23.97, 10.8, -90], 0.63, 0.485, 1.68, 1.6, `c = texture2D(map, p);
    float grey = dot(c.rgb, vec3(0.2126, 0.7152, 0.0722)); c.rgb = mix(c.rgb, vec3(grey), smoothstep(0.1, 0.9, on));`),
  // Pure dots, which run together again from far off
  hung('jatte', [-23.97, 11, 90], 3.08, 2.03, 1.95, 4.2, `c = texture2D(map, p);
    float n = mix(420.0, 84.0, on); vec2 g = p * vec2(n, n * 0.66); vec2 f = fract(g) - 0.5; vec4 dot1 = texture2D(map, (floor(g) + 0.5) / vec2(n, n * 0.66));
    vec3 strong = mix(vec3(dot(dot1.rgb, vec3(0.33))), dot1.rgb, 1.5);
    c.rgb = mix(c.rgb, mix(vec3(0.86, 0.82, 0.72) * 0.7, strong, smoothstep(0.5, 0.4, length(f))), smoothstep(0.05, 0.5, on));`),
  // The fog drifts, and the man and his rock stay
  hung('wanderer', [-19.4, -15.97, 0], 0.748, 0.948, 1.7, 2.1, `float rock = smoothstep(0.42, 0.34, p.y + abs(p.x - 0.47) * 0.75); float man = smoothstep(0.17, 0.1, abs(p.x - 0.47)) * step(p.y, 0.7);
    float k = (1.0 - max(rock, man)) * smoothstep(0.62, 0.5, p.y) * smoothstep(0.0, 0.08, p.x) * smoothstep(1.0, 0.92, p.x) * on;
    float t = s * 0.09; float u = fract(t); float v = fract(t + 0.5); vec2 f = vec2(0.075, 0.006 * sin(p.x * 9.0)) * k;
    c = mix(texture2D(map, p - f * (u - 0.5)), texture2D(map, p - f * (v - 0.5)), abs(u - 0.5) * 2.0);`),
  {
    id: 'mona', floor: 'l2', at: [0, -15.97, 0], view: { far: 2.75, up: 1.75, look: 1.72 }, size: [1.6, 2.2, 0.4], top: 2.95,
    async build(kit) {
      frame(kit, 1.06, 1.58, 1.76);
      bench(kit, 4.6);
      const map = await painting('mona').catch(() => null);
      const picture = kit.sheet(1.06, 1.58, map, [0, 1.76, 0.026], { transparent: true });
      const note = board(400, 260, (c) => {
        c.fillStyle = '#f3ead6';
        c.fillRect(0, 0, 400, 260);
        c.fillStyle = '#2a2119';
        c.textAlign = 'center';
        c.font = "700 54px Georgia, 'Times New Roman', serif";
        c.fillText('21 August', 200, 112);
        c.fillText('1911', 200, 180);
      });
      darkens(picture.material);
      const card = kit.sheet(0.4, 0.26, note.map, [0, 1.76, 0.022]);
      for (const x of [-0.12, 0.12]) kit.m.ball(0.012, x, 2.3, 0.008, STEEL);
      // The thief lifts it off its hooks, and later it comes home
      return (on, t) => {
        const c = on > 0.02 ? t : 0;
        const away = ease((c - 0.5) / 1.6) * (1 - ease((c - 6.5) / 1.6));
        picture.position.set(away * 0.35, 1.76 + away * 0.42, 0.026 + away * 0.7);
        picture.rotation.set(-0.35 * away, 0, 0.16 * away);
        picture.material.opacity = 1 - ease(away * 1.5 - 0.45);
        card.visible = away > 0.4;
      };
    },
  },
  {
    id: 'pearl', floor: 'l2', at: [-12.45, -15.97, 0], view: { far: 2.6, up: 1.75, look: 1.74 }, size: [1.6, 2, 0.4], top: 2.85,
    async build(kit) {
      frame(kit, 1.2, 1.42, 1.78);
      bench(kit, 4.4);
      const map = await painting('pearl').catch(() => null);
      if (!map) return;
      // The light wanders over her face, and the pearl answers
      const skin = alive(map, `c = texture2D(map, p);
        vec2 l = vec2(0.36 + 0.2 * sin(s * 0.7), 0.6 + 0.08 * cos(s * 0.9));
        float near = exp(-dot((p - l) * vec2(1.0, 1.15), (p - l) * vec2(1.0, 1.15)) * 9.0);
        c.rgb *= mix(1.0, 0.42 + 1.05 * near, on);
        vec2 e = (p - vec2(0.622, 0.462)) * vec2(1.0, 1.18);
        float glint = exp(-dot(e, e) * 9000.0) + 0.35 * exp(-abs(e.x) * 260.0 - abs(e.y) * 60.0) + 0.35 * exp(-abs(e.y) * 260.0 - abs(e.x) * 60.0);
        c.rgb += vec3(1.0, 0.95, 0.85) * glint * on * (0.55 + 0.45 * sin(s * 2.2));`);
      const mesh = kit.sheet(1.2, 1.42, null, [0, 1.78, 0.026]);
      mesh.material = skin as unknown as THREE.MeshBasicMaterial;
      return (on, _, s) => { skin.uniforms.on!.value = on; skin.uniforms.s!.value = s; };
    },
  },
  {
    id: 'wave', floor: 'l2', at: [12.45, -15.97, 0], view: { far: 2.9, up: 1.75, look: 1.68 }, size: [2.6, 2, 0.4], top: 2.75,
    async build(kit) {
      frame(kit, 2.0, 1.345, 1.78);
      bench(kit, 4.6);
      const map = await painting('wave').catch(() => null);
      if (!map) return;
      // The sea heaves. The sky, the mountain and the writing stay where they are
      const sea = alive(map, `vec2 q = p;
        float claw = smoothstep(0.62, 0.3, p.x) * smoothstep(0.98, 0.8, p.y);
        float low = smoothstep(0.46, 0.16, p.y);
        float k = max(claw * smoothstep(0.1, 0.22, p.x), low) * smoothstep(0.0, 0.05, p.y) * smoothstep(1.0, 0.95, p.x) * smoothstep(0.0, 0.05, p.x);
        q.y += on * k * 0.017 * sin(s * 1.3 - p.x * 9.0);
        q.x += on * k * 0.013 * sin(s * 1.05 - p.x * 6.0 + p.y * 5.0);
        c = texture2D(map, q);`);
      const mesh = kit.sheet(2.0, 1.345, null, [0, 1.78, 0.026]);
      mesh.material = sea as unknown as THREE.MeshBasicMaterial;
      return (on, _, s) => { sea.uniforms.on!.value = on; sea.uniforms.s!.value = s; };
    },
  },
  {
    id: 'starry', floor: 'l2', at: [-23.97, 0, 90], view: { far: 3.2, up: 1.75, look: 1.72 }, size: [2.3, 2.2, 0.4], top: 3.05,
    async build(kit) {
      frame(kit, 2.02, 1.6, 1.82);
      bench(kit, 4.6);
      const map = await painting('starry').catch(() => null);
      if (!map) return;
      // The paint flows along the sky's own curls, one short push at a time, so it never comes apart
      const sky = alive(map, `vec2 a = p - vec2(0.50, 0.70); vec2 b = p - vec2(0.66, 0.54);
        float ea = exp(-dot(a, a) * 26.0); float eb = exp(-dot(b, b) * 70.0);
        vec2 f = vec2(-a.y, a.x) * ea * 5.0 + vec2(-b.y, b.x) * eb * 8.0 + vec2(0.35, 0.08 * sin(p.x * 14.0)) * smoothstep(0.42, 0.7, p.y) * 0.5;
        float hill = smoothstep(0.40, 0.52, p.y); float tree = 1.0 - smoothstep(0.30, 0.24, p.x) * smoothstep(0.12, 0.16, p.x);
        float edge = smoothstep(0.0, 0.05, p.x) * smoothstep(1.0, 0.95, p.x) * smoothstep(1.0, 0.95, p.y);
        f *= hill * tree * edge * on * 0.034;
        float t = s * 0.28; float u = fract(t); float v = fract(t + 0.5);
        c = mix(texture2D(map, p - f * (u - 0.5)), texture2D(map, p - f * (v - 0.5)), abs(u - 0.5) * 2.0);`);
      const mesh = kit.sheet(2.02, 1.6, null, [0, 1.82, 0.026]);
      mesh.material = sky as unknown as THREE.MeshBasicMaterial;
      return (on, _, s) => { sky.uniforms.on!.value = on; sky.uniforms.s!.value = s; };
    },
  },
  {
    id: 'sigiriya', floor: 'l2', at: [23.2, 0, -90], view: { far: 4.7, up: 1.75, look: 1.75 }, size: [6, 3.8, 1.2], top: 4.05,
    build({ m, group }) {
      // A piece of the rock, curved like the sheltered pocket the paintings are in
      const [r, wide] = [5.2, 0.98];
      const rings = Array.from({ length: 27 }, (_, i) => {
        const y = (i / 26) * 4.0;
        return Array.from({ length: 41 }, (_, j) => {
          const a = -0.62 + (j / 40) * 1.24;
          const edge = Math.max(0, Math.abs(a) - wide / 2) * 3.2 + Math.max(0, y - 3.25) * 0.55 + Math.max(0, 0.55 - y) * 0.6;
          const rough = 0.05 * Math.sin(a * 23 + y * 3) + 0.04 * Math.sin(y * 9 + a * 11);
          return [Math.sin(a) * r, y, 4.55 - Math.cos(a) * r + edge + rough * Math.min(1, edge * 4)] as [number, number, number];
        });
      });
      const face: number[] = [];
      for (let i = 0; i < 26; i++) for (let j = 0; j < 40; j++) { const [a, b, c, d] = [rings[i]![j]!, rings[i]![j + 1]!, rings[i + 1]![j + 1]!, rings[i + 1]![j]!]; face.push(...a, ...b, ...c, ...a, ...c, ...d); }
      const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(face, 3));
      g.computeVertexNormals();
      m.of('stone').mesh(g, 0, 0, 0, '#a5764f').of();
      m.rod([-2.7, 0.95, 1.1], [2.7, 0.95, 1.1], 0.022, BRASS);
      for (const x of [-2.7, -0.9, 0.9, 2.7]) m.rod([x, 0, 1.1], [x, 0.95, 1.1], 0.02, BRASS);
      const wall = board(1536, 768, (c) => {
        c.fillStyle = '#c98d58';
        c.fillRect(0, 0, 1536, 768);
        for (let i = 0; i < 900; i++) { const a = (i * 0.618034) % 1; const b = (i * 0.754878) % 1; c.fillStyle = `rgba(${i % 3 ? '120,66,34' : '238,196,140'},${0.05 + (i % 5) * 0.02})`; c.beginPath(); c.ellipse(a * 1536, b * 768, 12 + (i % 7) * 9, 6 + (i % 5) * 5, i, 0, 7); c.fill(); }
        maiden(c, 270, 400, 1.42, '#d9a05f', '#a8503a', 1);
        maiden(c, 660, 440, 1.3, '#b67442', '#5f7a55', -1);
        maiden(c, 900, 380, 1.45, '#e0ab6b', '#8e3f3c', 1);
        maiden(c, 1270, 430, 1.34, '#c98a50', '#b98431', -1);
        // Clouds that hide them from the waist down
        for (let i = 0; i < 26; i++) { const x = 20 + i * 60; for (const [d, col] of [[0, '#e9cfa0'], [16, '#dcb37c'], [32, '#c98d58']] as const) { c.fillStyle = col; c.beginPath(); c.arc(x + (i % 2) * 14, 700 + (i % 3) * 12 + d * 1.1, 58 - d * 0.6, 0, 7); c.fill(); } }
        // Time has taken parts of them
        for (const [x, y, w, h] of [[80, 120, 60, 44], [486, 90, 72, 60], [1090, 190, 48, 90], [1450, 250, 66, 80], [770, 610, 64, 30]] as const) { c.fillStyle = 'rgba(176,118,74,.92)'; c.beginPath(); c.ellipse(x, y, w, h, x, 0, 7); c.fill(); }
      });
      const paint = new THREE.ShaderMaterial({
        transparent: true,
        uniforms: { map: { value: wall.map }, on: { value: 0 }, x: { value: 0.5 }, beam },
        vertexShader: 'varying vec2 p; void main() { p = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `uniform sampler2D map; uniform float on; uniform float x; uniform vec4 beam; varying vec2 p;
          void main() {
            vec4 c = texture2D(map, p);
            vec2 d = (p - vec2(x, 0.55)) * vec2(2.0, 1.0);
            float lamp = exp(-dot(d, d) * 7.0);
            c.rgb *= mix(vec3(0.8), vec3(0.16) + vec3(1.18, 1.02, 0.8) * lamp, on);
            vec2 e = smoothstep(vec2(0.0), vec2(0.07, 0.12), p) * smoothstep(vec2(0.0), vec2(0.07, 0.1), 1.0 - p);
            c.a = e.x * e.y;
            gl_FragColor = c;
            ${BEAM}
            #include <colorspace_fragment>
          }`,
      });
      const at = new THREE.PlaneGeometry(1, 1, 40, 1);
      const p = at.attributes.position!;
      for (let i = 0; i < p.count; i++) { const a = p.getX(i) * wide * 1.02; p.setXYZ(i, Math.sin(a) * (r - 0.03), 1.98 + p.getY(i) * 2.6, 4.55 - Math.cos(a) * (r - 0.03)); }
      const mesh = new THREE.Mesh(at, paint);
      group.add(mesh);
      return (on, _, s) => { paint.uniforms.on!.value = on; paint.uniforms.x!.value = 0.5 + 0.4 * Math.sin(s * 0.45); };
    },
  },
];
