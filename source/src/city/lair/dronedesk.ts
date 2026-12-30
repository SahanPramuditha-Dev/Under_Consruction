import * as THREE from 'three';
import { DRONE } from '../../drone';
import { buildDrone } from '../drone/model';
import { curve } from '../ground';
import { COAST } from '../land';
import { LIGHT, type Massing } from '../massing';

/*
 * The desk from which the drone is flown: one screen with its map, a stick, a throttle, and a model of the drone
 * hanging above it. Everything stands round the middle of the desk, with the front to +z.
 */

const [IRON, PALE, INK, LIME] = ['#4d4a5c', '#a7a4b8', '#1b1a22', '#c9e265'];
const TILT = -0.22;
const HIGH = 1.42;

export function deskShape(p: Massing) {
  p.box(0.74, 0.08, 0.5, 0, 0, -0.04, INK).box(0.6, 0.76, 0.36, 0, 0.08, -0.08, IRON).box(1.06, 0.06, 0.62, 0, 0.84, 0, PALE);
  // The arm of the screen, and its frame
  p.box(0.1, 0.32, 0.06, 0, 0.9, -0.24, INK).tilted(1.0, 0.68, 0.05, 0, HIGH - 0.34, -0.2, TILT, INK);
  // A stick on the right, a throttle on the left, and keys between them
  p.cylinder(0.07, 0.085, 0.03, 0.36, 0.9, 0.12, INK, 20).rod([0.36, 0.92, 0.12], [0.36, 1.07, 0.14], 0.016, INK).ball(0.035, 0.36, 1.09, 0.142, INK);
  p.box(0.13, 0.03, 0.24, -0.38, 0.9, 0.1, INK).rod([-0.38, 0.92, 0.06], [-0.38, 1.01, 0.04], 0.012, PALE).box(0.09, 0.035, 0.035, -0.38, 1.0, 0.04, INK);
  for (let i = 0; i < 6; i++) p.box(0.05, 0.018, 0.05, -0.19 + i * 0.076, 0.9, 0.2, i === 5 ? '#d6493b' : INK);
  p.box(0.4, 0.014, 0.12, 0, 0.9, 0.07, IRON);
}

export function buildDroneDesk() {
  const group = new THREE.Group();
  const canvas = Object.assign(document.createElement('canvas'), { width: 512, height: 336 });
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.93, 0.61), new THREE.MeshBasicMaterial({ map }));
  glass.position.set(0, HIGH, -0.244);
  glass.rotation.x = TILT;
  group.add(glass);

  // Sahan's drone, as a model on two wires
  const drone = LIGHT ? null : buildDrone(null, DRONE.name.toUpperCase());
  if (drone) {
    drone.group.scale.setScalar(0.115);
    drone.group.position.set(0, 2.04, 0);
    drone.group.rotation.set(0.12, 0.62, 0.1, 'YXZ');
    const wires = new THREE.BufferGeometry().setFromPoints([-0.2, 0.2].flatMap((x) => [new THREE.Vector3(x, 2.06, 0), new THREE.Vector3(x * 0.6, 3.6, 0)]));
    group.add(drone.group, new THREE.LineSegments(wires, new THREE.LineBasicMaterial({ color: 0x8d89a3 })));
  }

  const coast = curve(COAST, true).getSpacedPoints(90);
  let painted = -1;
  const paint = (s: number) => {
    const c = canvas.getContext('2d')!;
    const { width: w, height: h } = canvas;
    c.fillStyle = '#10160e';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = 'rgb(201 226 101 / 0.16)';
    c.lineWidth = 1;
    c.beginPath();
    for (let x = 32; x < w; x += 64) {
      c.moveTo(x, 0);
      c.lineTo(x, h);
    }
    for (let y = 8; y < h; y += 64) {
      c.moveTo(0, y);
      c.lineTo(w, y);
    }
    c.stroke();
    const [mx, my, k] = [w / 2, h / 2 + 20, 1.42];
    c.beginPath();
    coast.forEach((p, i) => (i ? c.lineTo(mx + (p.x - 14) * k, my + (p.z - 14) * k) : c.moveTo(mx + (p.x - 14) * k, my + (p.z - 14) * k)));
    c.closePath();
    c.fillStyle = 'rgb(201 226 101 / 0.14)';
    c.fill();
    c.strokeStyle = LIME;
    c.lineWidth = 2;
    c.stroke();
    // It circles slowly
    const a = s * 0.12;
    const [x, y] = [mx + Math.cos(a) * 146, my + Math.sin(a) * 124];
    c.setLineDash([7, 8]);
    c.strokeStyle = 'rgb(255 194 71 / 0.6)';
    c.beginPath();
    c.ellipse(mx, my, 146, 124, 0, 0, Math.PI * 2);
    c.stroke();
    c.setLineDash([]);
    c.save();
    c.translate(x, y);
    c.rotate(Math.atan2(Math.cos(a) * 124, -Math.sin(a) * 146) + Math.PI / 2);
    c.fillStyle = '#ffc247';
    c.beginPath();
    c.moveTo(0, -15);
    c.lineTo(11, 11);
    c.lineTo(0, 5);
    c.lineTo(-11, 11);
    c.fill();
    c.restore();
    c.font = '600 30px "Barlow Condensed", sans-serif';
    c.fillStyle = LIME;
    c.fillText(DRONE.name.toUpperCase(), 18, 36);
    c.textAlign = 'right';
    c.fillStyle = '#eef0e4';
    c.fillText('AUTOPILOT ON', w - 18, 36);
    c.textAlign = 'left';
    map.needsUpdate = true;
  };
  return {
    group,
    show(s: number, light: number) {
      glass.material.color.setScalar(light);
      const now = Math.floor(s * (LIGHT ? 2 : 6));
      if (light && now !== painted) {
        painted = now;
        paint(s);
      }
    },
    dispose() {
      drone?.dispose();
      map.dispose();
    },
  };
}
