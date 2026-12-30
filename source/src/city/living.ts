import * as THREE from 'three';
import { GOLD, INK, LEAF, PAPER, RED, STEEL } from './furniture';
import type { Massing } from './massing';
import type { Act, Kit } from './room';

const plain = (options: THREE.MeshBasicMaterialParameters = {}) => new THREE.MeshBasicMaterial({ vertexColors: true, ...options });
const flat = (group: THREE.Group) => {
  group.children.forEach((c) => (c.castShadow = c.receiveShadow = false));
  return group;
};

/* ---------- the computer ---------- */

/** The desktop at dusk on one screen, with the music playing, and the island on the other. */
export function computerScreens({ part, every }: Kit) {
  const glow = plain();
  flat(part([0, 0, 0], (m) => {
    ['#1c2a52', '#4b3a66', '#8f526f', '#d97a63', '#f6a873'].forEach((c, i) => m.box(1.42, 0.164, 0.01, -0.55, 2.266 - i * 0.164, -0.19, c));
    m.rod([-0.3, 1.86, -0.186], [-0.3, 1.86, -0.18], 0.1, '#ffe7b0', 0.1, 24);
    m.box(1.42, 0.22, 0.01, -0.55, 1.61, -0.178, '#2a2344').box(0.62, 0.09, 0.01, -0.95, 1.83, -0.18, '#55345a').box(0.4, 0.05, 0.01, 0.0, 1.83, -0.179, '#55345a');
    ['#3f8f8a', '#c0504d', '#a8743a'].forEach((c, i) => m.box(0.1, 0.1, 0.01, -1.16, 2.24 - i * 0.16, -0.18, c));
    m.box(0.97, 0.82, 0.01, 0.95, 1.61, -0.19, '#3f86a0');
    m.box(0.62, 0.42, 0.01, 0.95, 1.8, -0.18, '#e2cf9f').box(0.52, 0.32, 0.01, 0.95, 1.85, -0.17, LEAF).box(0.08, 0.2, 0.01, 0.85, 1.95, -0.16, PAPER).box(0.08, 0.12, 0.01, 1.05, 1.95, -0.16, RED);
  }, glow));
  const bars = [0, 1, 2, 3, 4, 5, 6].map((i) => flat(part([-0.8 + i * 0.075, 1.65, -0.165], (m) => m.box(0.045, 0.2, 0.01, 0, 0, 0, i % 2 ? '#ffcf87' : '#ef8a62'), glow)));
  every((s) => bars.forEach((bar, i) => (bar.scale.y = 0.25 + 0.7 * Math.abs(Math.sin(s * (1.6 + (i % 3) * 0.5) + i * 1.9)))));
}

/* ---------- the kettle ---------- */

let puff: THREE.Texture | null = null;
function softSpot() {
  if (puff) return puff;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const draw = canvas.getContext('2d')!;
  const fade = draw.createRadialGradient(32, 32, 0, 32, 32, 32);
  fade.addColorStop(0, 'rgba(255,255,255,0.85)');
  fade.addColorStop(0.5, 'rgba(255,255,255,0.3)');
  fade.addColorStop(1, 'rgba(255,255,255,0)');
  draw.fillStyle = fade;
  draw.fillRect(0, 0, 64, 64);
  return (puff = new THREE.CanvasTexture(canvas));
}

/** A blue flame, then steam from the spout. */
export function kettle({ part, every, sound }: Kit): Act {
  const flame = flat(part([-0.34, 0.15, 0], (m) => {
    for (let i = 0; i < 14; i++) m.at(0, 0, 0, i * 25.7, (f) => f.cylinder(0.004, 0.017, 0.06, 0.17, 0, 0, '#5aa9ff', 6));
  }, plain({ transparent: true, opacity: 0.9 })));
  flame.visible = false;
  const holder = part([-0.34, 0.54, 0.54], () => {});
  const clouds = Array.from({ length: 16 }, () => {
    const cloud = new THREE.Sprite(new THREE.SpriteMaterial({ map: softSpot(), color: 0xffffff, transparent: true, opacity: 0, depthWrite: false }));
    cloud.scale.setScalar(0.001);
    holder.add(cloud);
    return cloud;
  });
  let on = false;
  let heat = 0;
  let last = 0;
  every((s) => {
    const passed = Math.min(0.5, Math.max(0, s - last));
    last = s;
    heat = THREE.MathUtils.clamp(heat + (on ? passed / 2.2 : -passed / 2.5), 0, 1);
    flame.scale.y = 0.85 + 0.3 * Math.abs(Math.sin(s * 17));
    clouds.forEach((cloud, i) => {
      const age = (s * 0.42 + i / clouds.length) % 1;
      cloud.position.set(0.07 * Math.sin(s * 1.1 + i * 2) * age + 0.1 * age, age * 1.15, 0.12 * age + 0.03);
      cloud.scale.setScalar(0.12 + age * 0.55);
      (cloud.material as THREE.SpriteMaterial).opacity = heat * 0.85 * Math.sin(Math.min(1, age * 1.15) * Math.PI) ** 1.2;
    });
  });
  return {
    press() {
      on = !on;
      flame.visible = on;
      sound.bubble(on);
    },
    say: () => (on ? 'Turn it off' : 'Put the kettle on'),
  };
}

/* ---------- the radio ---------- */

export const radio = {
  build(m: Massing) {
    m.soft(0.66, 0.38, 0.28, 0, 0, 0, '#8a5430', 0.16).of('fabric').box(0.32, 0.25, 0.01, -0.15, 0.06, 0.143, '#d9b878');
    for (let i = 0; i < 6; i++) m.box(0.3, 0.008, 0.008, -0.15, 0.09 + i * 0.036, 0.15, '#a9854a');
    m.of('metal');
    for (const x of [0.12, 0.23]) m.rod([x, 0.12, 0.14], [x, 0.12, 0.18], 0.035, GOLD, 0.032, 18);
    m.rod([0.27, 0.37, -0.07], [0.47, 0.9, -0.1], 0.008, STEEL).of();
  },
  alive({ part, every, sound }: Kit): Act {
    const dial = plain();
    const rest = new THREE.Color(0xbdb196);
    const lit = new THREE.Color(0xffffff);
    dial.color.copy(rest);
    flat(part([0.17, 0.23, 0.143], (m) => m.box(0.2, 0.07, 0.01, 0, 0, 0, '#ffe3a0').box(0.16, 0.005, 0.004, 0, 0.018, 0.006, INK), dial));
    const needle = flat(part([0.15, 0.235, 0.152], (m) => m.box(0.007, 0.06, 0.006, 0, 0, 0, RED), plain()));
    // Music notes drift up while it plays
    const ink = plain({ transparent: true });
    const notes = [0, 1, 2].map((i) => {
      const note = flat(part([0, 0.5, 0.1], (m) => m.pillow(0.075, 0.055, 0.02, 0, 0, 0, i % 2 ? '#fff4d6' : GOLD, 0, 0.9).box(0.011, 0.16, 0.012, 0.03, 0, 0, i % 2 ? '#fff4d6' : GOLD).box(0.055, 0.018, 0.012, 0.055, 0.145, 0, i % 2 ? '#fff4d6' : GOLD), ink));
      note.scale.setScalar(0.001);
      return note;
    });
    every((s) => {
      dial.color.copy(sound.playing ? lit : rest);
      needle.position.x = 0.15 + (sound.playing ? 0.004 * Math.sin(s * 5) : 0);
      notes.forEach((note, i) => {
        const age = (s * 0.28 + i / 3) % 1;
        note.position.set(-0.15 + i * 0.16 + 0.08 * Math.sin(s * 1.5 + i * 2), 0.42 + age * 0.75, 0.12);
        note.rotation.z = 0.25 * Math.sin(s * 1.9 + i);
        note.scale.setScalar(sound.playing ? Math.max(0.001, Math.sin(age * Math.PI) * 1.15) : 0.001);
      });
    });
    return { press: () => sound.play(!sound.playing), say: () => (sound.playing ? 'Turn it off' : 'Turn it on') };
  },
};

/* ---------- the cat ---------- */

const FUR = '#d58a42';
const STRIPE = '#a95f28';
const CREAM = '#f3dfbd';

/** Asleep on the sofa. It looks up when someone strokes it. */
export const cat = {
  build(m: Massing) {
    // Front paws stay put under the chin
    m.of('fabric').pillow(0.13, 0.075, 0.2, 0.1, 0.045, 0.22, CREAM, 0, 0.8).pillow(0.13, 0.075, 0.2, 0.25, 0.045, 0.2, CREAM, 0, 0.8).of();
  },
  alive({ part, every, sound }: Kit): Act {
    const body = part([0, 0, 0], (m) => {
      m.of('fabric').pillow(0.68, 0.36, 0.46, -0.02, 0.17, 0, FUR, 0, 0.82).pillow(0.36, 0.33, 0.4, -0.22, 0.17, 0.07, FUR, 0, 0.88).pillow(0.3, 0.12, 0.13, -0.12, 0.06, 0.27, FUR, 0, 0.85);
      // Stripes over the back
      for (const [x, r] of [[-0.27, 0.165], [-0.15, 0.18], [-0.03, 0.18], [0.09, 0.17]] as const) m.tube(Array.from({ length: 7 }, (_, i) => {
        const a = 0.45 + i * 0.37;
        return [x + 0.02 * Math.sin(i), 0.17 + Math.sin(a) * r * 1.02, Math.cos(a) * r * 1.27] as const;
      }), 0.016, STRIPE, 16);
      m.of();
    });
    const tail = part([-0.33, 0.07, -0.05], (m) => m.of('fabric').tube([[0, 0, 0], [-0.1, -0.01, 0.12], [-0.06, -0.015, 0.29], [0.1, -0.02, 0.38], [0.26, -0.02, 0.4]], 0.043, FUR, 26).globe(0.046, 0.26, -0.02, 0.4, CREAM).of());
    const head = part([0.2, 0.16, 0.14], (m) => {
      m.of('fabric').pillow(0.3, 0.25, 0.25, 0, 0, 0, FUR, 0, 0.95).pillow(0.16, 0.1, 0.08, 0, -0.045, 0.105, CREAM, 0, 0.95).pillow(0.036, 0.024, 0.02, 0, -0.012, 0.146, '#c9606a', 0, 0.9);
      for (const side of [-1, 1]) {
        m.rod([side * 0.09, 0.08, -0.01], [side * 0.115, 0.19, -0.015], 0.055, FUR, 0.006, 12).rod([side * 0.09, 0.085, 0.014], [side * 0.112, 0.168, 0.006], 0.034, '#e8a99a', 0.004, 10);
        for (const y of [-0.045, -0.06]) m.rod([side * 0.05, y, 0.13], [side * 0.2, y * 1.4 + 0.02, 0.1], 0.0025, PAPER, 0.001, 5);
      }
      for (const x of [-0.035, 0, 0.035]) m.tube([[x, 0.07, 0.108], [x * 1.1, 0.115, 0.06], [x * 1.1, 0.126, 0.0]], 0.009, STRIPE, 8);
      m.of();
    });
    // Closed eyes are two curved lines. Open ones wait inside the head until it wakes up.
    const eyes = (open: boolean) => {
      const made = flat(part([0, 0, 0], (m) => {
        for (const side of [-1, 1]) {
          if (open) m.pillow(0.058, 0.052, 0.02, side * 0.066, 0.022, 0.118, '#9fc25a', 0, 0.95).pillow(0.017, 0.044, 0.02, side * 0.066, 0.022, 0.125, INK, 0, 0.95);
          else m.tube([[side * 0.04, 0.02, 0.123], [side * 0.066, 0.008, 0.124], [side * 0.092, 0.022, 0.112]], 0.006, '#4a2c16', 8);
        }
      }, plain()));
      head.add(made);
      return made;
    };
    const [shut, open] = [eyes(false), eyes(true)];
    open.visible = false;
    const lie = (up: number) => {
      head.position.y = 0.16 + 0.13 * up;
      head.rotation.set(0.24 - 0.3 * up, 0.2 - 0.25 * up, -0.2 * (1 - up));
      shut.visible = up < 0.5;
      open.visible = up >= 0.5;
    };
    lie(0);
    let awake = 0;
    every((s) => {
      const breath = Math.sin(s * 1.5);
      body.scale.set(1 + 0.006 * breath, 1 + 0.028 * breath, 1 + 0.012 * breath);
      tail.rotation.y = awake ? 0.14 * Math.sin(s * 3.2) : 0.03 * Math.sin(s * 0.5);
    });
    return {
      press() {
        sound.purr();
        return (s) => {
          const up = THREE.MathUtils.smoothstep(s, 0.1, 0.8) * (1 - THREE.MathUtils.smoothstep(s, 5.2, 6.6));
          awake = up;
          lie(up);
          // A slow blink, and a look around
          if (s > 2.3 && s < 2.6) [shut.visible, open.visible] = [true, false];
          head.rotation.y += up * 0.3 * Math.sin(s * 1.3);
          return s < 6.7;
        };
      },
      say: () => 'Stroke it again',
    };
  },
};
