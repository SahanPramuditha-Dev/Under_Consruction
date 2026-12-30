import * as THREE from 'three';
import { bayShape, buildRocket, DOOR, doorShape, ORBITER } from '../rocket';
import { along, between, deg, glide, ISLAND, Opening, R, WAY, AXIS, type Options } from './opening';

/*
 * The opening the other way round: the orbiter comes up from the island, looks back at how small it is, and puts a
 * satellite into orbit. The doors open, the arm lifts it out and lets go, it unrolls its wings, turns away, lights
 * its engine, and far out it becomes a star.
 */

const LONG = 25.5;
/** Every part of it, in seconds. */
const PLAN = {
  doors: [[4.2, 6.4], [5.0, 7.2]],
  reach: [6.6, 8.3],
  lift: [8.6, 12.0],
  free: 12.5,
  fold: [12.9, 16.2],
  wings: [13.2, 16.4],
  turn: [14.6, 17.6],
  burn: 17.4,
  star: 20,
} as const;
/** The orbiter as seen by the camera: right, up, ahead. */
const ROAD = [[0.1, -1.9, -2.6], [0.62, -0.42, -3.3], [0.62, -0.44, -2.55], [2.6, -1.5, -4.4]] as const;

/** The satellite's size in the hold. Its nose points the way the orbiter's does, and its dish lies at the bottom. */
const SIZE = 0.4;
const STOWED = new THREE.Vector3(0, 4.1, 0.62);
const LIFTED = new THREE.Vector3(0.1, 4.7, 2.75);
const LAID = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 1, 0)));
const TILTED = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.3, 0.12, -0.16)).multiply(LAID);
/** Where the arm holds it, on the satellite, and the arm itself: its shoulder, its place of rest, half its length. */
const GRIP = new THREE.Vector3(-0.8, -0.72, -1.72);
const ARM = { shoulder: new THREE.Vector3(-0.6, 2.05, 1.16), rest: new THREE.Vector3(-0.66, 5.85, 1.22), half: 1.95 };
const Y = new THREE.Vector3(0, 1, 0);

export class Orbit extends Opening {
  private orbiter = new THREE.Group();
  private jets: THREE.Sprite;
  private star: THREE.Sprite;
  private words: HTMLElement[];
  private shone = false;
  private loose = false;
  private doors: THREE.Object3D[];
  private bones: THREE.Mesh[];
  private joints: THREE.Mesh[];
  private glow: THREE.Sprite;
  private ship: THREE.Object3D;

  constructor(o: Options) {
    super(o);
    this.long = LONG;
    this.speed = 1;
    const paint = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 });
    const pane = new THREE.MeshStandardMaterial({ color: 0x20242c, emissive: 0xffd9a0, emissiveIntensity: 0.5, roughness: 0.2 });
    const rocket = buildRocket(paint, pane);
    rocket.group.remove(rocket.left, rocket.right, rocket.tank);
    [rocket.left, rocket.right, rocket.tank].forEach((part) => part.traverse((p) => (p as THREE.Mesh).geometry?.dispose()));
    rocket.orbiter.position.set(0, -ORBITER.long / 2, -0.6);
    rocket.orbiter.add(rocket.made(bayShape));
    this.ship = rocket.orbiter;
    this.doors = [1, -1].map((side) => {
      const door = rocket.made((m) => doorShape(m, side));
      door.position.copy(DOOR.side(side));
      rocket.orbiter.add(door);
      return door;
    });
    const [white, dark] = [new THREE.MeshStandardMaterial({ color: 0xe8ebef, roughness: 0.5 }), new THREE.MeshStandardMaterial({ color: 0x4a515c, roughness: 0.5, metalness: 0.4 })];
    this.bones = [0.062, 0.05].map((r) => new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1, 14).translate(0, 0.5, 0), white));
    this.joints = [0.1, 0.085, 0.09].map((r) => new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), dark));
    rocket.orbiter.add(...this.bones, ...this.joints);
    this.orbiter.add(rocket.orbiter);
    this.orbiter.scale.setScalar(0.17);
    const map = this.disc.material.map!;
    const shine = (colour: number) => new THREE.Sprite(new THREE.SpriteMaterial({ map, color: colour, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.jets = shine(0x9fc4ff);
    this.jets.position.set(0, -5.2, 0);
    this.orbiter.add(this.jets);
    this.glow = shine(0xa8ccff);
    this.star = shine(0xfff2d8);
    this.star.material.depthTest = false;
    this.camera.add(this.orbiter, this.glow, this.star);
    this.camera.children.forEach((c) => (c.visible = [this.orbiter, this.glow, this.star, this.satellite.group].includes(c as THREE.Group)));
    this.ring.forEach((r) => (r.visible = false));
    this.puffs.forEach((p) => (p.visible = false));
    this.soft.intensity = 1.1;
    this.light.castShadow = false;
    this.words = [...o.layer.querySelectorAll<HTMLElement>('[data-part="words"] > *')];
  }

  override draw(t: number) {
    const cam = this.camera;
    const tall = Math.max(0, 1 - cam.aspect);
    // Up and a little back to the south, so the island comes to lie in front of us
    const far = 1.5 + 9 * glide(t, -2.5, 7.5) + 9 * glide(t, 15.4, 22);
    cam.position.copy(along(WAY - far)).multiplyScalar(R + 4 + 15 * glide(t, -2.5, 7) * (1 + tall * 0.6));
    const up = cam.position.clone().normalize();
    const ahead = AXIS.clone().cross(up).normalize();
    const to = ISLAND.clone().multiplyScalar(R).sub(cam.position);
    const down = Math.atan2(-to.dot(up), to.dot(ahead));
    // First down at the island, then up to the edge of the Earth and the dark above it
    const lean = THREE.MathUtils.lerp(down - 0.1, 13 * deg, glide(t, 15.2, 20.6));
    const look = cam.position.clone().addScaledVector(ahead, Math.cos(lean)).addScaledVector(up, -Math.sin(lean));
    cam.up.copy(up).multiplyScalar(Math.cos(lean)).addScaledVector(ahead, Math.sin(lean));
    cam.lookAt(look);
    cam.fov = 42;
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();

    this.sun.copy(this.sunTo);
    this.uniforms.drift.value = t * 0.0009;
    this.disc.position.copy(this.sun).multiplyScalar(700).add(cam.position);
    this.glare.visible = false;
    this.renderer.toneMappingExposure = this.o.dark ? 1.4 : 1.05;
    // The light on the orbiter comes from over our shoulder, wherever the sun is
    this.light.intensity = this.o.dark ? 2.6 : 3.8;
    this.light.position.copy(new THREE.Vector3(-1.4, 1.5, 1.1).applyQuaternion(cam.quaternion)).add(cam.position);
    this.light.target.position.copy(new THREE.Vector3(0.5, -0.4, -3).applyQuaternion(cam.quaternion)).add(cam.position);

    const narrow = Math.min(1, cam.aspect / 1.2);
    const spot = (road: readonly (readonly [number, number, number])[], k: number) => {
      const i = Math.min(road.length - 2, Math.floor(k));
      return new THREE.Vector3(...road[i]!).lerp(new THREE.Vector3(...road[i + 1]!), THREE.MathUtils.clamp(k - i, 0, 1));
    };
    const { orbiter } = this;
    orbiter.position.copy(spot(ROAD, glide(t, -1.4, 5) + glide(t, 4, 11) + glide(t, 14.2, 21)));
    orbiter.position.x *= 0.05 + 0.95 * narrow;
    orbiter.position.z *= 1 + (1 - narrow) * 0.75;
    // Nose up as it arrives, then over on its side so its open hold looks at us
    orbiter.rotation.set(-0.35 - 0.3 * glide(t, 1, 6.5), -0.55 + 0.2 * glide(t, 1.2, 6.6), -0.25 - 0.45 * glide(t, 0.5, 6.4) - 0.12 * glide(t, 14, 21), 'ZXY');
    this.jets.scale.setScalar(5);
    this.jets.material.opacity = 0.9 * (1 - between(t, 1.6, 3.2));

    this.doors.forEach((door, i) => {
      const [from, to] = PLAN.doors[i]!;
      door.rotation.y = (i ? -1 : 1) * DOOR.swing * glide(t, from, to);
    });
    this.orbiter.updateMatrixWorld(true);

    // In the hold, and up on the arm. Its measures are the orbiter's until the arm lets go.
    const lift = glide(t, ...PLAN.lift);
    const at = STOWED.clone().lerp(LIFTED, lift);
    const held = LAID.clone().slerp(TILTED, glide(t, PLAN.lift[0] + 1, PLAN.lift[1]));
    const grip = GRIP.clone().multiplyScalar(SIZE).applyQuaternion(held).add(at);
    const hand = ARM.rest.clone().lerp(grip, glide(t, ...PLAN.reach)).lerp(ARM.rest, glide(t, ...PLAN.fold));
    // On its way there and back the hand keeps clear of the hold
    hand.z += 0.9 * Math.sin(Math.PI * glide(t, ...PLAN.reach)) + 0.5 * Math.sin(Math.PI * glide(t, ...PLAN.fold));
    this.bend(hand);

    // Free: it drifts off along the way it was lifted, turns its nose to the dark, and leaves
    const sat = this.satellite.group;
    const toCamera = (p: THREE.Vector3) => cam.worldToLocal(this.ship.localToWorld(p));
    const carried = orbiter.quaternion.clone().multiply(held);
    const own = Math.max(0, t - PLAN.free);
    const place = toCamera(at.clone());
    const drift = glide(t, PLAN.free, PLAN.free + 5.4);
    place.lerp(new THREE.Vector3(-0.34 * narrow, 0.34, -2.9 - 1.6 * (1 - narrow)), drift);
    const away = Math.max(0, t - PLAN.burn);
    place.add(new THREE.Vector3(0.12, 0.62, -5).multiplyScalar(0.32 * away * away * (1 + 0.3 * away)));
    const dark = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.12, Math.PI + 0.02, 0.05 * Math.sin(own * 0.4), 'YXZ'));
    sat.visible = t < PLAN.star + 0.5;
    sat.position.copy(place);
    sat.quaternion.copy(carried).slerp(dark, glide(t, ...PLAN.turn));
    sat.scale.setScalar(SIZE * orbiter.scale.x);
    // The cells face us, first over its back and then as two sails
    this.satellite.move(t, -Math.PI + 1.75 * glide(t, ...PLAN.turn), glide(t, ...PLAN.wings));
    // Its engine: a small blue light behind it
    const push = between(t, PLAN.burn - 0.1, PLAN.burn + 0.5) * (1 - between(t, PLAN.star, PLAN.star + 0.4));
    this.glow.visible = push > 0.01;
    this.glow.position.set(0, 0, -3.4).multiplyScalar(sat.scale.x).applyQuaternion(sat.quaternion).add(place);
    this.glow.material.opacity = 0.9 * push;
    this.glow.scale.setScalar((0.42 + 0.03 * Math.sin(t * 40)) * (1 + away * 0.9));

    const born = THREE.MathUtils.clamp((t - PLAN.star) / 1.6, 0, 1);
    const size = -place.z / 13;
    this.star.position.copy(place);
    this.star.visible = born > 0;
    this.star.material.opacity = Math.min(1, born * 2);
    this.star.scale.setScalar(size * (1.3 * born + 4.2 * Math.sin(born * Math.PI) ** 2 + 0.06 * Math.sin(t * 3)));
    this.renderer.render(this.scene, cam);

    this.el.name.style.opacity = '0';
    const here = ISLAND.clone().multiplyScalar(R).project(cam);
    this.el.spot.style.opacity = String(between(t, 2, 2.8) * (1 - between(t, 6.4, 7.2)));
    this.el.spot.style.transform = `translate(${(((here.x + 1) / 2) * this.o.layer.clientWidth).toFixed(1)}px, ${(((1 - here.y) / 2) * this.o.layer.clientHeight).toFixed(1)}px)`;
    ([[7.4, 14.4], [20.8, 99]] as const).forEach(([a, b], i) => {
      const el = this.words[i];
      if (el) el.style.opacity = String(between(t, a, a + 0.8) * (1 - between(t, b - 0.7, b)));
    });
    this.el.veil.style.opacity = String(1 - between(t, 0, 0.9) + between(t, LONG - 1, LONG - 0.05));
  }

  protected override hear(t: number) {
    if (t > 2.2 && !this.pinged) {
      this.pinged = true;
      this.o.sound.ping();
    }
    if (t > PLAN.free && !this.loose) {
      this.loose = true;
      this.o.sound.tick();
    }
    if (t > PLAN.star + 0.1 && !this.shone) {
      this.shone = true;
      this.o.sound.chime();
    }
  }

  /** The arm: two straight parts of the same length from its shoulder to the hand, with the elbow outside. */
  private bend(hand: THREE.Vector3) {
    const { shoulder, half } = ARM;
    const way = hand.clone().sub(shoulder);
    const far = Math.min(way.length(), half * 2 - 0.001);
    way.normalize();
    const side = new THREE.Vector3(-0.8, 0, 0.75);
    side.addScaledVector(way, -side.dot(way)).normalize();
    const elbow = shoulder.clone().addScaledVector(way, far / 2).addScaledVector(side, Math.sqrt(half * half - (far * far) / 4));
    ([[shoulder, elbow], [elbow, hand]] as const).forEach(([from, to], i) => {
      const bone = this.bones[i]!;
      const long = to.clone().sub(from);
      bone.position.copy(from);
      bone.scale.y = long.length();
      bone.quaternion.setFromUnitVectors(Y, long.normalize());
    });
    [shoulder, elbow, hand].forEach((p, i) => this.joints[i]!.position.copy(p));
  }
}
