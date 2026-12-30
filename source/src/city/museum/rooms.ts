import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Massing } from '../massing';
import type { FloorId } from './hall';

/*
 * Each floor is a ring of rooms round the opening. Walls run in from the outer walls and stop short of the walk round the railing,
 * and a beam on two posts marks the way into each room.
 */

/** How far the rooms on each side reach towards the opening. */
export const EDGE = { west: -14.4, east: 16.2, back: -11.5, front: 11.5 } as const;
const [W, D, T] = [24, 16, 0.26];

interface Plan {
  /** Where walls stand on each side: along z in the west and the east, along x at the back and the front. */
  west: number[]; east: number[]; back: number[]; front: number[];
  wall: string; post: string;
}
export const PLANS: Record<FloorId, Plan> = {
  b2: { west: [-9, 0, 9], east: [-9, 0.4, 9], back: [-14.4, 7, 16.2], front: [-6.6, 6.6], wall: '#5a5048', post: '#463d35' },
  b1: { west: [-9, -0.4, 9], east: [-9, 1.6, 9], back: [-7.6, 6.2], front: [-6.6, 6.6], wall: '#8e5f49', post: '#5f3f30' },
  g: { west: [-9, 0, 9], east: [-9, -0.6, 9], back: [-7, 7], front: [], wall: '#ece6da', post: '#a9794a' },
  l1: { west: [-9, -0.6], east: [-9, 0, 9], back: [-7, 7], front: [], wall: '#dfe5ea', post: '#8f989f' },
  l2: { west: [-6, 6], east: [-6, 6], back: [-7, 7], front: [-7, 7], wall: '#3f5a4d', post: '#a9794a' },
  l3: { west: [-7, 7], east: [-5.4, 5.4], back: [-7, 7], front: [], wall: '#f4f1ea', post: '#a9794a' },
};

export interface Level { id: FloorId; y: number; h: number }
const beamOf = (h: number) => Math.max(1.05, h * 0.21);

export function rooms(m: Massing, glow: Massing, levels: readonly Level[]) {
  for (const { id, y, h } of levels) {
    const { west, east, back, front, wall, post } = PLANS[id];
    const tall = h - 0.4;
    const foot = '#3b4147';
    /** A wall along x (`flat`) or along z, with a dark foot and a post at its free end. */
    const run = (flat: boolean, at: number, from: number, to: number) => {
      const [mid, long] = [(from + to) / 2, Math.abs(to - from)];
      const put = (w: number, hh: number, d: number, yy: number, shade: string) => (flat ? m.box(w, hh, d, mid, yy, at, shade) : m.box(d, hh, w, at, yy, mid, shade));
      put(long, tall, T, y, wall);
      put(long, 0.14, T + 0.05, y, foot);
      put(long, 0.09, T + 0.07, y + tall - 0.09, post);
      const [px, pz] = flat ? [to, at] : [at, to];
      m.box(0.46, tall, 0.46, px, y, pz, post).box(0.54, 0.2, 0.54, px, y, pz, foot).box(0.56, 0.1, 0.56, px, y + tall - beamOf(h) - 0.1, pz, post);
    };
    for (const z of west) run(true, z, -W, EDGE.west);
    for (const z of east) run(true, z, W, EDGE.east);
    for (const x of back) if (x > EDGE.west && x < EDGE.east) run(false, x, -D, EDGE.back);
    for (const x of front) run(false, x, D, EDGE.front);
    // The beams over the ways in
    const low = y + tall - beamOf(h);
    const beam = (flat: boolean, at: number, from: number, to: number) => {
      const [mid, long] = [(from + to) / 2, Math.abs(to - from) - 0.4];
      const put = (w: number, hh: number, d: number, yy: number, shade: string) => (flat ? m.box(w, hh, d, mid, yy, at, shade) : m.box(d, hh, w, at, yy, mid, shade));
      put(long, beamOf(h), T, low, wall);
      put(long, 0.08, T + 0.1, low - 0.04, post);
      if (flat) glow.box(long - 0.3, 0.02, 0.05, mid, low - 0.06, at, '#ffe6bd');
      else glow.box(0.05, 0.02, long - 0.3, at, low - 0.06, mid, '#ffe6bd');
    };
    const between = (list: number[], go: (a: number, b: number) => void) => list.slice(1).forEach((b, i) => go(list[i]!, b));
    between(west, (a, b) => beam(false, EDGE.west, a, b));
    between(east, (a, b) => beam(false, EDGE.east, a, b));
    between(back.filter((x) => x > EDGE.west && x < EDGE.east), (a, b) => beam(true, EDGE.back, a, b));
    if (front.length) between(front, (a, b) => beam(true, EDGE.front, a, b));
  }
}

/** Shade along the feet and the tops of the new walls, on both faces, in the same way as on the outer ones. */
export function roomShade(levels: readonly Level[]) {
  const sheets: THREE.BufferGeometry[] = [];
  const sheet = (w: number, h: number, x: number, y: number, z: number, turn: number) => sheets.push(new THREE.PlaneGeometry(w, h).rotateY(turn).translate(x, y + h / 2, z));
  for (const { id, y, h } of levels) {
    const { west, east, back, front } = PLANS[id];
    const tall = h - 0.4;
    const off = T / 2 + 0.03;
    for (const [list, edge, side] of [[west, EDGE.west, -W], [east, EDGE.east, W]] as const) for (const z of list) {
      sheet(Math.abs(edge - side), tall, (edge + side) / 2, y, z + off, 0);
      sheet(Math.abs(edge - side), tall, (edge + side) / 2, y, z - off, Math.PI);
    }
    for (const [list, edge, side] of [[back.filter((x) => x > EDGE.west && x < EDGE.east), EDGE.back, -D], [front, EDGE.front, D]] as const) for (const x of list) {
      sheet(Math.abs(edge - side), tall, x + off, y, (edge + side) / 2, Math.PI / 2);
      sheet(Math.abs(edge - side), tall, x - off, y, (edge + side) / 2, -Math.PI / 2);
    }
  }
  return mergeGeometries(sheets)!;
}
