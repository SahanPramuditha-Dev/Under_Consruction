import * as THREE from 'three';
import { lightPlane, lightProp, lightWheels } from './airport';
import { Massing } from './massing';
import { letters, SKY_VIEW, type Cues } from './show';

/*
 * Small planes write a message in smoke over the city. For a birthday one plane tows a banner, another writes the
 * name in colours, and balloons go up from the streets. All of it follows from one number: the seconds since it began.
 */

export interface SkyWords {
  /** What the smoke says, line by line. */
  lines: string[];
  birthday: boolean;
  aspect: number;
  /** Balloons start from here. */
  streets: readonly (readonly [number, number])[];
  finish(material: THREE.MeshStandardMaterial): THREE.MeshStandardMaterial;
}

export interface SkyWriting {
  group: THREE.Group;
  cues: Cues;
  /** When each plane passes the camera, for the sound. */
  passes: number[];
  /** `light` goes from 0 by day to 1 at night. */
  set(t: number, light: number): void;
  dispose(): void;
}

const FAR = -52;
const NEVER: [number, number] = [1e6, 1e6 + 1];
const PARTY = [0xff6f91, 0xffc145, 0x3ec1b8, 0xff8a5c, 0x8f7bea, 0x5db4f0];

/** At night these keep a little light of their own, or nobody would see them against the sky. */
function lit<T extends THREE.MeshStandardMaterial>(material: T, night: { value: number }, how: number): T {
  const before = material.onBeforeCompile;
  material.onBeforeCompile = (shader, renderer) => {
    before.call(material, shader, renderer);
    shader.uniforms.uOwn = night;
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uOwn;').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * uOwn * ${how.toFixed(2)};`);
  };
  const key = material.customProgramCacheKey.bind(material);
  material.customProgramCacheKey = () => `${key()}-own-${how}`;
  return material;
}

/** Up to four lines of about the same length, so the words fill the sky. */
export function inLines(text: string, small: boolean) {
  const words = text.split(' ');
  const long = [...text].length;
  const count = Math.min(words.length, small ? Math.min(4, Math.ceil(long / 13)) : Math.min(3, Math.ceil(long / 17)));
  let best = [text];
  let least = Infinity;
  // Every way to break it, and the one whose longest line is shortest wins
  const tryFrom = (at: number, lines: string[]) => {
    if (lines.length === count - 1) {
      const all = [...lines, words.slice(at).join(' ')];
      const longest = Math.max(...all.map((l) => [...l].length));
      // A line that ends with a comma or a full stop reads better
      const cost = longest - 3 * all.slice(0, -1).filter((l) => /[.,!?]$/.test(l)).length;
      if (cost < least) [least, best] = [cost, all];
      return;
    }
    for (let to = at + 1; to <= words.length - (count - lines.length - 1); to++) tryFrom(to, [...lines, words.slice(at, to).join(' ')]);
  };
  tryFrom(0, []);
  return best;
}

export function buildSkywriting({ lines, birthday, aspect, streets, finish }: SkyWords): SkyWriting {
  let seed = 31;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const { smoothstep, clamp, degToRad } = THREE.MathUtils;
  const tall = Math.tan(degToRad(SKY_VIEW.lens / 2)) * (SKY_VIEW.from.z - FAR);
  const half = tall * aspect;
  const middle = SKY_VIEW.from.x;
  const small = aspect < 0.8;
  const group = new THREE.Group();
  group.visible = false;

  /* ---------- the words ---------- */
  const { spots, gap, line: lineHigh } = letters(lines, half * 2 * (small ? 0.88 : 0.72), tall * (birthday ? 0.42 : small ? 0.62 : 0.66), small ? 1500 : 2400);
  const high = 33.5 + tall * (birthday ? (small ? 0.56 : 0.58) : small ? 0.44 : 0.42);
  const whole = lineHigh * lines.length;
  const row = (y: number) => clamp(Math.floor((whole / 2 - y) / lineHigh), 0, lines.length - 1);
  const wide = Math.max(...spots.map(([x]) => Math.abs(x)), 1);
  const starts = birthday ? 8.6 : 3.4;
  const takes = 3.2 + wide * (small ? 0.075 : 0.05);
  const lag = 1.15;
  /** Where the smoke leaves the plane of a line. */
  const pen = (line: number, t: number) => -wide + (2 * wide * (t - starts - line * lag)) / takes;
  const written = starts + (lines.length - 1) * lag + takes;
  const greeting = written + 0.9;
  const home = greeting + (birthday ? 11 : 8.5);
  const cues: Cues = { start: 0, tree: NEVER, sky: [0.2, 4.2], words: written, santa: NEVER, greeting, home, end: home + 5 };

  /* ---------- smoke, and confetti ---------- */
  const [from, tint, life]: number[][] = [[], [], []];
  const put = (x: number, y: number, z: number, c: THREE.Color, when: number, size: number, kind: number) => {
    from!.push(x, y, z);
    tint!.push(c.r, c.g, c.b);
    life!.push(when, size, kind, random());
  };
  const white = new THREE.Color(1, 1, 1);
  const shade = new THREE.Color();
  for (const [x, y] of spots) {
    const line = row(y);
    // At a birthday the colour changes slowly along the name
    if (birthday) {
      const at = ((x + wide) / (2 * wide)) * 4 + 0.001;
      shade.set(PARTY[Math.floor(at) % 6]!).lerp(new THREE.Color(PARTY[(Math.floor(at) + 1) % 6]!), smoothstep(at % 1, 0.3, 0.7)).lerp(white, random() * 0.22);
    } else shade.copy(white);
    for (let n = 0; n < 2; n++) put(middle + x + (random() - 0.5) * gap * 0.7, high + y + (random() - 0.5) * gap * 0.7, FAR + (random() - 0.5) * 2, shade, starts + line * lag + ((x + wide) / (2 * wide)) * takes, gap * (2.3 + random() * 1.1), 0);
  }
  if (birthday) for (let i = 0; i < (small ? 260 : 620); i++) {
    const depth = -40 + random() * 120;
    const reach = ((SKY_VIEW.from.z - depth) / (SKY_VIEW.from.z - FAR)) * half * 1.1;
    put(middle + (random() * 2 - 1) * reach, 0, depth, shade.set(PARTY[i % 6]!), written - 0.4 + random() * 7, 0.55 + random() * 0.45, 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(from!, 3));
  g.setAttribute('tint', new THREE.Float32BufferAttribute(tint!, 3));
  g.setAttribute('life', new THREE.Float32BufferAttribute(life!, 4));
  const u = { uT: { value: 0 }, uHeight: { value: 1 }, uNight: { value: 0 }, uGone: { value: cues.home } };
  const points = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: u,
    vertexShader: /* glsl */ `
      attribute vec3 tint; attribute vec4 life;
      uniform float uT, uHeight, uGone; varying vec3 vTint; varying float vShow, vKind, vTurn;
      void main() {
        vec3 p = position; float own = life.w; float t = uT - life.x; float size = life.y;
        vKind = life.z; vTint = tint;
        if (life.z < 0.5) {
          // It leaves the plane thin, swells, hangs in the air, and the wind takes it at the end
          float gone = max(0.0, uT - uGone - own * 1.2);
          size *= 0.35 + 0.65 * (1.0 - exp(-max(t, 0.0) * 2.2)) + gone * 0.55;
          p.x += sin(uT * 0.5 + own * 30.0 + position.y * 0.2) * 0.16 + gone * gone * (0.5 + own * 0.9);
          p.y += sin(uT * 0.4 + own * 50.0) * 0.12 + gone * own * 1.4;
          vShow = smoothstep(0.0, 0.5, t) * (1.0 - smoothstep(0.0, 3.4, gone));
        } else {
          p.y = 78.0 - t * (7.0 + own * 5.0);
          p.x += sin(t * (1.4 + own) + own * 40.0) * 1.6;
          vShow = step(0.0, t) * smoothstep(1.0, 5.0, p.y);
          // It turns as it falls, so it is thin now and then
          vTurn = abs(sin(t * (3.0 + own * 4.0) + own * 20.0));
        }
        vec4 at = viewMatrix * vec4(p, 1.0);
        gl_Position = vShow > 0.003 ? projectionMatrix * at : vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = clamp(size * projectionMatrix[1][1] * uHeight * 0.5 / max(-at.z, 1.0), 1.5, 90.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uNight; varying vec3 vTint; varying float vShow, vKind, vTurn;
      void main() {
        vec2 q = gl_PointCoord - 0.5;
        if (vKind > 0.5) {
          if (abs(q.x) > 0.42 || abs(q.y) > 0.12 + 0.3 * vTurn) discard;
          gl_FragColor = vec4(vTint * (0.7 + 0.3 * vTurn) * mix(1.0, 0.85, uNight), vShow);
        } else {
          float d = length(q) * 2.0;
          float soft = smoothstep(1.0, 0.15, d);
          // Lighter on top, as if the sun or the moon stood over it
          vec3 c = vTint * mix(mix(0.84, 1.0, smoothstep(0.35, -0.3, q.y)), 0.96, uNight * 0.5);
          gl_FragColor = vec4(c, soft * 0.62 * vShow);
        }
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false,
  }));
  points.frustumCulled = false;
  points.renderOrder = 8;
  const view = new THREE.Vector2();
  points.onBeforeRender = (renderer) => (u.uHeight.value = renderer.getDrawingBufferSize(view).y);
  group.add(points);

  /* ---------- the planes ---------- */
  const paint = lit(finish(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 })), u.uNight, 0.5);
  const glass = new THREE.MeshStandardMaterial({ color: 0x59646c, roughness: 0.3 });
  const shape = new Massing();
  lightPlane(shape);
  lightWheels(shape);
  shape.at(-2.2, 1, 0, 0, lightProp);
  const model = shape.build(paint, glass);
  const size = small ? 1.5 : 1.9;
  const disc = new THREE.Mesh(new THREE.CircleGeometry(0.8, 28).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x39424a, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }));
  disc.position.set(-2.26, 1, 0);
  model.add(disc);
  const craft = () => {
    const holder = new THREE.Group();
    const one = model.clone();
    // Its nose looks to -x, and everything here flies to the right. A little from above, so its wings can be seen
    one.rotation.y = Math.PI;
    one.position.y = -1;
    const lean = new THREE.Group();
    lean.add(one);
    holder.add(lean);
    holder.scale.setScalar(size);
    group.add(holder);
    return { holder, lean };
  };
  const writers = lines.map(() => craft());

  /* ---------- the banner ---------- */
  const tow = birthday ? craft() : null;
  const long = Math.min(56, half * 1.2);
  const deep = long * 0.14;
  let banner: THREE.Mesh | null = null;
  let rope: THREE.Mesh | null = null;
  const wave = { value: 0 };
  if (birthday) {
    const canvas = document.createElement('canvas');
    [canvas.width, canvas.height] = [2048, 266];
    const draw = canvas.getContext('2d')!;
    draw.fillStyle = '#fff6e2';
    draw.fillRect(0, 0, 2048, 266);
    PARTY.forEach((c, i) => {
      draw.fillStyle = `#${new THREE.Color(c).getHexString()}`;
      draw.fillRect(i * 22, 0, 22, 266);
      draw.fillRect(2048 - (i + 1) * 22, 0, 22, 266);
    });
    draw.fillStyle = '#c2294b';
    draw.textAlign = 'center';
    draw.textBaseline = 'middle';
    draw.font = '700 188px "Hanken Grotesk Variable", sans-serif';
    draw.fillText('Happy birthday', 1024, 142, 1700);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    const cloth = new THREE.MeshBasicMaterial({ map, side: THREE.DoubleSide });
    cloth.onBeforeCompile = (s) => {
      s.uniforms.uWave = wave;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uWave; varying float vFold;').replace('#include <begin_vertex>', /* glsl */ `#include <begin_vertex>
        float loose = 0.25 + 0.75 * (1.0 - uv.x);
        float ripple = uv.x * 17.0 + uWave * 5.2;
        transformed.y += sin(ripple) * 0.42 * loose;
        transformed.z += cos(ripple) * 0.9 * loose;
        vFold = sin(ripple) * loose;`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFold;').replace('#include <opaque_fragment>', 'outgoingLight *= 0.94 + 0.1 * vFold;\n#include <opaque_fragment>');
    };
    banner = new THREE.Mesh(new THREE.PlaneGeometry(long, deep, 70, 1), cloth);
    rope = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 5).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x4a4f55 }));
    group.add(banner, rope);
  }

  /* ---------- the balloons ---------- */
  const count = birthday ? (small ? 34 : 64) : 0;
  const balloons = count ? new THREE.InstancedMesh(new THREE.LatheGeometry([[0, -1.32], [0.16, -1.3], [0.07, -1.14], [0.42, -0.86], [0.82, -0.3], [0.96, 0.2], [0.82, 0.68], [0.45, 0.98], [0, 1.08]].map(([x, y]) => new THREE.Vector2(x, y)), 14), lit(new THREE.MeshStandardMaterial({ roughness: 0.28 }), u.uNight, 0.75), count) : null;
  const strings = count ? new THREE.InstancedMesh(new THREE.CylinderGeometry(0.022, 0.022, 3, 4).translate(0, -2.8, 0), new THREE.MeshBasicMaterial({ color: 0xe8e4da }), count) : null;
  const floats = Array.from({ length: count }, (_, i) => {
    const [x, z] = streets[i % streets.length]!;
    return { x: x + (random() - 0.5) * 9, z: Math.min(48, z + (random() - 0.5) * 9), when: written - 1.6 + random() * 5.5, speed: 5.2 + random() * 3, size: 0.95 + random() * 0.6, sway: random() * 7 };
  });
  if (balloons && strings) {
    floats.forEach((_, i) => balloons.setColorAt(i, shade.set(PARTY[(i * 5) % 6]!)));
    balloons.frustumCulled = strings.frustumCulled = false;
    group.add(balloons, strings);
  }

  const put4 = new THREE.Matrix4();
  const turn = new THREE.Quaternion();
  const spot = new THREE.Vector3();
  const scale = new THREE.Vector3();
  const edge = half + 14;
  return {
    group,
    cues,
    passes: [...(birthday ? [2.6] : []), ...lines.map((_, i) => starts + i * lag - 0.6)],
    set(t, light) {
      group.visible = true;
      u.uT.value = t;
      u.uNight.value = light;
      disc.rotation.x = t * 40;
      writers.forEach(({ holder, lean }, i) => {
        // It keeps its speed before and after the words, and climbs away once the line is done
        const x = pen(i, t) + 2.6 * size;
        const past = Math.max(0, x - wide - 4);
        holder.visible = x > -edge && x < edge + 30 && past < 90;
        const y = high + whole / 2 - lineHigh * (i + 0.5) + Math.sin(t * 1.7 + i * 2) * 0.35 + past * past * 0.012;
        holder.position.set(middle + x, y, FAR + 3);
        lean.rotation.set(0.42 + Math.sin(t * 1.3 + i) * 0.06, 0, Math.min(0.5, past * 0.022));
      });
      if (tow && banner && rope) {
        // Quick at the edges of the picture, slow in the middle, so the banner can be read
        const k = -1.55 + (t - 1.2) * 0.2;
        const x = middle + (long + 8) / 2 + (half + long * 0.75) * (0.34 * k + 0.42 * k ** 3);
        const on = k > -1.6 && k < 1.9;
        tow.holder.visible = banner.visible = rope.visible = on;
        const y = 33.5 + tall * (small ? 0.12 : 0.13) + Math.sin(t * 0.9) * 0.5;
        const z = FAR + 14;
        tow.holder.position.set(x, y, z);
        tow.lean.rotation.set(0.36 + Math.sin(t * 1.1) * 0.05, 0, 0.03);
        const back = x - 2.4 * size;
        const start = back - 5;
        rope.position.set((back + start) / 2, y, z);
        rope.scale.set(back - start, 1, 1);
        banner.position.set(start - long / 2, y, z);
        wave.value = t;
        (banner.material as THREE.MeshBasicMaterial).color.setScalar(1 - light * 0.16);
      }
      if (balloons && strings) {
        floats.forEach((f, i) => {
          const age = t - f.when;
          const y = Math.max(0, age) * f.speed;
          const own = age > 0 && y < 110 ? f.size * smoothstep(age, 0, 0.7) : 0;
          spot.set(f.x + Math.sin(age * 0.8 + f.sway) * 1.3, y, f.z);
          turn.setFromEuler(new THREE.Euler(0, f.sway, Math.sin(age * 0.8 + f.sway) * 0.12));
          put4.compose(spot, turn, scale.setScalar(own));
          balloons.setMatrixAt(i, put4);
          strings.setMatrixAt(i, put4);
        });
        balloons.instanceMatrix.needsUpdate = strings.instanceMatrix.needsUpdate = true;
      }
    },
    dispose() {
      group.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.geometry) return;
        mesh.geometry.dispose();
        for (const m of [mesh.material].flat()) {
          (m as THREE.MeshBasicMaterial).map?.dispose();
          m.dispose();
        }
      });
    },
  };
}
