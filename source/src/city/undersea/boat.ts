import * as THREE from 'three';
import { abyss, abyssScrew, companion, SAIL, SAIL_TOP } from '../abyss';
import { LIGHT, Massing } from '../massing';
import { halo } from './life';
import { inWater } from './water';

/*
 * The submarine of the tour (its shape is in abyss.ts), with everything that shines and turns.
 */

/** A cone of light in the water. */
function beam(wide: number, long: number, colour: number) {
  const power = { value: 1 };
  const material = new THREE.ShaderMaterial({
    uniforms: { uPower: power, uTint: { value: new THREE.Color(colour) }, uLong: { value: long } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: 'varying float vT; varying vec3 vN, vV; uniform float uLong; void main() { vT = position.z / uLong; vN = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(position, 1.0); vV = normalize(-v.xyz); gl_Position = projectionMatrix * v; }',
    fragmentShader: 'varying float vT; varying vec3 vN, vV; uniform float uPower; uniform vec3 uTint; void main() { float e = pow(abs(dot(normalize(vN), normalize(vV))), 2.2); gl_FragColor = vec4(uTint * e * pow(clamp(1.0 - vT, 0.0, 1.0), 1.7) * smoothstep(0.0, 0.04, vT) * uPower, 1.0); }',
  });
  const mesh = new THREE.Mesh(new THREE.ConeGeometry(wide, long, 28, 1, true).translate(0, -long / 2, 0).rotateX(-Math.PI / 2), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 5;
  return { mesh, power };
}

export interface Boat {
  group: THREE.Group;
  mini: THREE.Group;
  /** Turns the propeller, and sets how bright the lamps are: its own, and those of the small one. */
  move(seconds: number, lamps: number, small: number): void;
  /** Points the lamps, as a direction from the submarine itself. */
  aim(x: number, y: number, z: number): void;
}

export function buildBoat(): Boat {
  const group = new THREE.Group();
  // Light runs along its edges, as it does on wet paint, and the sun dances on its back
  const paint = inWater(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.12 }), {
    net: true,
    shine: 'outgoingLight += (uUp * 0.5 + uMid * 0.25) * pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 3.0);',
  });
  const lit = inWater(new THREE.MeshStandardMaterial({ color: 0x40362a, emissive: 0xffc873, emissiveIntensity: 1.5, roughness: 0.3 }));
  const made = (build: (m: Massing) => void) => {
    const m = new Massing();
    build(m);
    return m.build(paint, lit);
  };
  group.add(made(abyss));

  // Its name on both sides
  const plate = document.createElement('canvas');
  plate.width = 512;
  plate.height = 96;
  const draw = plate.getContext('2d')!;
  draw.font = '700 76px "Hanken Grotesk Variable", sans-serif';
  draw.textAlign = 'center';
  draw.textBaseline = 'middle';
  draw.fillStyle = '#eef3f4';
  [...'ABYSS'].forEach((c, i) => draw.fillText(c, 96 + i * 80, 52));
  const map = new THREE.CanvasTexture(plate);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  for (const s of [-1, 1]) {
    const name = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 1.2), inWater(new THREE.MeshLambertMaterial({ map, transparent: true, depthWrite: false })));
    name.position.set(s * 3.22, 0.35, 10.9);
    name.rotation.y = (s * Math.PI) / 2;
    group.add(name);
  }

  const screw = made(abyssScrew);
  screw.position.z = -20.6;
  group.add(screw);

  /* The lamps: real lights, and what they look like in the water */
  const spots = (LIGHT ? [0] : [-1, 1]).map((s) => {
    const spot = new THREE.SpotLight(0xffefd0, 0, 150, LIGHT ? 0.56 : 0.44, 0.7, 1.15);
    spot.position.set(s * 2.05, 0.8, 18.4);
    spot.target.position.set(s * 7, -9, 70);
    group.add(spot, spot.target);
    return spot;
  });
  const glows: THREE.SpriteMaterial[] = [];
  const beams = [-1, 1].map((s) => {
    const b = beam(13, 78, 0xffedc8);
    b.mesh.position.set(s * 2.05, 0.8, 18.1);
    b.mesh.rotation.set(0.12, s * 0.09, 0);
    const h = halo('#fff0d2', 4.6);
    h.position.set(s * 2.05, 0.8, 18.5);
    // The glow counts as a little nearer than it is, or the tip of the bow would stand out of it as a dark disc
    h.material.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader.replace('gl_Position = projectionMatrix * mvPosition;', `$&
        vec4 nearer = projectionMatrix * vec4(mvPosition.xyz - normalize(mvPosition.xyz) * 2.4, 1.0);
        gl_Position.z = nearer.z / nearer.w * gl_Position.w;`);
    };
    glows.push(h.material);
    group.add(b.mesh, h);
    return b;
  });
  const flash = halo('#ff5a48', 1.7);
  flash.position.set(0, SAIL_TOP + 3.9, SAIL - 1.5);
  group.add(flash);

  /* The small one */
  const mini = new THREE.Group();
  mini.rotation.order = 'YXZ';
  mini.add(made((m) => companion(m)));
  const glass = new THREE.Mesh(new THREE.SphereGeometry(0.83, 24, 16), new THREE.MeshStandardMaterial({ color: 0x9fe2ff, transparent: true, opacity: 0.26, roughness: 0.05, metalness: 0.1, depthWrite: false }));
  glass.position.set(0, 0.28, 1.15);
  const cone = beam(4.6, 26, 0xcff5ff);
  cone.mesh.position.set(0, -0.5, 1.95);
  cone.mesh.rotation.x = 0.16;
  const eye = halo('#cff5ff', 2.6);
  eye.position.set(0, -0.5, 2.05);
  mini.add(glass, cone.mesh, eye);
  mini.scale.setScalar(1.12);
  group.add(mini);

  const [ahead, way] = [new THREE.Vector3(0, 0, 1), new THREE.Vector3()];
  return {
    group,
    mini,
    aim(x, y, z) {
      spots.forEach((spot, i) => spot.target.position.set(x * 60, y * 60, 18 + z * 60).add(way.set(LIGHT ? 0 : i ? 5 : -5, 0, 0)));
      beams.forEach((b, i) => b.mesh.quaternion.setFromUnitVectors(ahead, way.set(x + (i ? 0.09 : -0.09), y, z).normalize()));
    },
    move(s, lamps, small) {
      screw.rotation.z = -s * 2.6;
      spots.forEach((l) => (l.intensity = lamps * (LIGHT ? 1500 : 900)));
      beams.forEach((b) => {
        b.power.value = lamps * 0.34;
        b.mesh.visible = lamps > 0.01;
      });
      glows.forEach((g) => (g.opacity = lamps));
      flash.material.opacity = Math.sin(s * 3) > 0.7 ? 1 : 0.12;
      cone.power.value = 0.42 * small;
      cone.mesh.visible = small > 0.01;
      eye.material.opacity = small;
    },
  };
}
