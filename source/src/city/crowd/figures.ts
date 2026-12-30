import * as THREE from 'three';
import { person, suitcase } from '../airport';
import { heightAt } from '../ground';
import type { Land } from '../land';
import { Massing } from '../massing';
import type { Finish } from '../surfaces';
import type { Place } from '../types';
import { crowd } from './line';

/*
 * The other visitors, seen from outside: a small figure with a gold ring stands at the place someone is looking at.
 * And one paper lantern floats on the sea at night for each visitor of the day.
 */

/** Where people wait at each place, on its own plot: the first one, how far on the next one stands, and how high the floor is. */
const SPOTS: Record<string, [x: number, z: number, step: number, up?: number]> = {
  home: [1.6, 8.2, 0.9], school: [5, 11, 0.9], university: [1.2, 7.4, 0.9], offices: [-1.8, 7.6, -0.9], lab: [1.4, 8, 0.9],
  'coffee-shop': [1.8, 7, 0.9], station: [2.2, 4, 0.9, 0.43], 'clock-tower': [6.4, 3.6, 0.9], cinema: [2.6, 8, 0.9], shop: [0.2, 6, -0.9],
  'basketball-court': [-3, 7.6, 0.9], newspaper: [1.6, 7.6, 0.9], museum: [1.6, 8.4, 0.9], 'signal-tower': [-1.4, 6.4, 0.9],
  harbour: [-13.6, -1.6, 0.9], airport: [-10.6, -5.8, -0.9],
};
const COATS = ['#c4553d', '#3b7dd8', '#e0a33a', '#5b8f54', '#7a5fb0', '#e08aa8'];
/** So many stand at one place. The satellite counts the others. */
const SIDE_BY_SIDE = 5;
const LANTERNS = 160;
const GOLD = 0xffc861;

const numberOf = (id: string) => [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);

export interface Outside {
  group: THREE.Group;
  /** `night` runs from 0 to 1. Says whether something still changes. */
  move(seconds: number, night: number, still: boolean): boolean;
}

/** `wake` is called when somebody comes or goes. */
export function buildOutside(places: Place[], land: Land, materials: [body: THREE.Material, glass: THREE.Material], finish: Finish, wake: () => void): Outside {
  const group = new THREE.Group();
  const plots = new Map(places.map((p) => [p.id, p]));
  const looks = new Map<number, THREE.Group>();
  const figure = (look: number) => {
    if (!looks.has(look)) {
      const m = new Massing(finish);
      person(m, 0, 0, 0, 0, COATS[look]!, look % 2 ? '#39424f' : '#5b4a3a', look % 3 === 0, look % 3 === 1 ? suitcase('#2f7f86') : undefined);
      const made = m.build(...materials);
      made.traverse((o) => (o.castShadow = false));
      looks.set(look, made);
    }
    return looks.get(look)!.clone();
  };
  const ring = new THREE.RingGeometry(0.34, 0.44, 32).rotateX(-Math.PI / 2);
  const shine = new THREE.MeshBasicMaterial({ color: GOLD, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false });

  interface One { body: THREE.Group; size: number; to: number; at: string; slot: number; beat: number }
  const all = new Map<string, One[]>();
  const taken = (at: string) => new Set([...all.values()].flat().filter((o) => o.at === at && o.to).map((o) => o.slot));
  const put = (id: string, at: string) => {
    const mine = all.get(id) ?? [];
    const before = mine.find((o) => o.to);
    if (before?.at === at) return;
    if (before) before.to = 0;
    const place = plots.get(at);
    const spot = SPOTS[at];
    if (!place || !spot) return;
    const used = taken(at);
    const slot = Array.from({ length: SIDE_BY_SIDE }, (_, i) => i).find((i) => !used.has(i));
    if (slot === undefined) return;
    const body = new THREE.Group();
    const halo = new THREE.Mesh(ring, shine);
    halo.position.y = 0.05;
    halo.renderOrder = 2;
    body.add(figure(numberOf(id) % COATS.length), halo);
    const [x, z] = [spot[0] + spot[2] * slot, spot[1] + (slot % 2) * 0.4];
    const a = THREE.MathUtils.degToRad(place.turn);
    const [px, pz] = [place.position[0] + x * Math.cos(a) + z * Math.sin(a), place.position[1] - x * Math.sin(a) + z * Math.cos(a)];
    body.position.set(px, heightAt(px, pz) + (spot[3] ?? 0) + 0.12, pz);
    // They look at the place, each a little differently
    body.rotation.y = a + Math.PI + (slot % 2 ? 0.35 : -0.3);
    body.scale.setScalar(0.001);
    group.add(body);
    all.set(id, [...mine, { body, size: 0, to: 1, at, slot, beat: numberOf(id) % 7 }]);
  };

  /* ---------- the lanterns ---------- */
  const free = land.shore.filter(([x, z]) => z > -60 && !(x < -48 && z > 14 && z < 70) && !(x > 40 && z > 66));
  const spots = Array.from({ length: LANTERNS }, (_, i) => {
    const [x, z, wx, wz] = free[Math.floor(((i * 0.618034) % 1) * free.length)]!;
    const far = Math.hypot(wx - x, wz - z) || 1;
    const out = 5 + ((i * 0.7548) % 1) * 13;
    return new THREE.Vector3(wx + ((wx - x) / far) * out, 0, wz + ((wz - z) / far) * out);
  });
  const paper = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.42, 0.32, 0.8, 6).translate(0, 0.45, 0), new THREE.MeshBasicMaterial({ color: 0xffb45e, toneMapped: false }), LANTERNS);
  paper.frustumCulled = false;
  const glow = new THREE.BufferGeometry();
  glow.setAttribute('position', new THREE.BufferAttribute(new Float32Array(LANTERNS * 3), 3));
  const map = halo();
  const light = new THREE.Points(glow, new THREE.PointsMaterial({ map, color: 0xffa347, size: 6.5, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  light.frustumCulled = false;
  light.renderOrder = 5;
  group.add(paper, light);
  let lit = 0;
  const m = new THREE.Matrix4();

  crowd.changed.add(() => {
    for (const [id, list] of all) if (!crowd.others.has(id)) list.forEach((o) => (o.to = 0));
    for (const v of crowd.others.values()) put(v.id, v.at);
    wake();
  });

  let last = 0;
  return {
    group,
    move(seconds, night, still) {
      const step = THREE.MathUtils.clamp(seconds - last, 0, 0.1);
      last = seconds;
      let busy = false;
      for (const [id, list] of all) {
        for (const o of list) {
          const off = o.to - o.size;
          if (off) {
            busy = true;
            o.size = still || Math.abs(off) < 0.01 ? o.to : o.size + off * (1 - Math.exp(-step * 5));
          }
          o.body.scale.setScalar(Math.max(0.001, o.size) * 1.15);
          if (!still) o.body.children[1]!.scale.setScalar(1 + 0.09 * Math.sin(seconds * 2 + o.beat));
          if (!o.size && !o.to) o.body.removeFromParent();
        }
        const left = list.filter((o) => o.size || o.to);
        if (left.length) all.set(id, left);
        else all.delete(id);
      }
      const want = crowd.known ? Math.min(LANTERNS, crowd.today) : 0;
      if (lit !== want) {
        busy = true;
        lit = still || Math.abs(want - lit) < 0.01 ? want : lit + THREE.MathUtils.clamp(want - lit, -step * 14, step * Math.max(1, (want - lit) * 0.8));
      }
      const on = night > 0.02 && lit > 0;
      paper.visible = light.visible = on;
      if (!on) return busy;
      const n = Math.ceil(lit);
      paper.count = n;
      glow.setDrawRange(0, n);
      const at = glow.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < n; i++) {
        const p = spots[i]!;
        const s = still ? 0 : seconds;
        const [x, y, z] = [p.x + Math.sin(s * 0.11 + i) * 0.9, 0.1 + Math.sin(s * 0.9 + i * 2.1) * 0.07, p.z + Math.cos(s * 0.09 + i * 1.7) * 0.9];
        const size = Math.min(1, lit - i) * Math.min(1, night * 1.6);
        paper.setMatrixAt(i, m.makeScale(size, size, size).setPosition(x, y, z));
        at.setXYZ(i, x, size < 0.5 ? -50 : y + 0.6, z);
      }
      paper.instanceMatrix.needsUpdate = at.needsUpdate = true;
      (light.material as THREE.PointsMaterial).opacity = night * 0.8;
      return busy;
    },
  };
}

function halo() {
  const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
  const draw = c.getContext('2d')!;
  const g = draw.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [at, a] of [[0, 0.9], [0.2, 0.4], [0.55, 0.1], [1, 0]] as const) g.addColorStop(at, `rgba(255,255,255,${a})`);
  draw.fillStyle = g;
  draw.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
