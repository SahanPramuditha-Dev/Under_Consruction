import * as THREE from 'three';
import { LIGHT } from '../massing';

const { smoothstep, clamp } = THREE.MathUtils;

export interface Cloud {
  sprite: THREE.Sprite;
  draw(camera: THREE.Vector3, on: boolean): void;
}

const paint = /* glsl */ `
  varying vec2 vUv; uniform float seed;
  float h(vec2 p) { p = fract(p * vec2(123.34, 456.21) + seed); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float n(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.0), f.x), f.y); }
  float billow(vec2 p) {
    float sum = 0.0, size = 0.5;
    for (int i = 0; i < 7; i++) { sum += size * (i < 2 ? 0.2 + 0.9 * n(p) : sqrt(abs(2.0 * n(p) - 1.0) + 0.004)); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 3.7; size *= 0.52; }
    return sum;
  }
  float thick(vec2 uv) {
    vec2 c = (uv - 0.5) * vec2(2.0, 2.7);
    vec2 bend = vec2(n(uv * 3.0 + 5.0), n(uv * 3.0 + 9.0)) - 0.5;
    return (1.0 - length(c + bend * 0.5)) * 1.25 + (billow(uv * 2.6 + bend * 0.35) - 0.6) * 1.5;
  }
  void main() {
    float d = thick(vUv);
    // Lit from above, so its billows throw shadows on each other
    float shade = clamp(0.5 + (d - thick(vUv + vec2(-0.012, 0.03))) * 1.9 + (vUv.y - 0.5) * 0.55, 0.0, 1.0);
    float edge = min(min(vUv.x, 1.0 - vUv.x), min(vUv.y, 1.0 - vUv.y));
    gl_FragColor = vec4(mix(vec3(0.11, 0.135, 0.19), vec3(0.86, 0.91, 1.0), shade * shade), smoothstep(0.02, 0.62, d) * smoothstep(0.0, 0.07, edge));
  }`;

/** Pictures of clouds with real billows, painted once by the graphics card, so they stay sharp up close. */
function pictures(renderer: THREE.WebGLRenderer, count: number) {
  const size = LIGHT ? 512 : 1024;
  const material = new THREE.ShaderMaterial({ vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: paint, uniforms: { seed: { value: 0 } }, depthTest: false, depthWrite: false, blending: THREE.NoBlending });
  const [scene, camera] = [new THREE.Scene(), new THREE.Camera()];
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  sheet.frustumCulled = false;
  scene.add(sheet);
  const made = Array.from({ length: count }, (_, i) => {
    const target = new THREE.WebGLRenderTarget(size, size, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, depthBuffer: false });
    material.uniforms.seed!.value = 0.137 * (i + 1);
    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
    return target;
  });
  renderer.setRenderTarget(null);
  sheet.geometry.dispose();
  material.dispose();
  return made;
}

/** Clouds around the first part of the way from `foot` up to `top`, with the light of the beam on the nearest ones. */
export function clouds(renderer: THREE.WebGLRenderer, foot: THREE.Vector3, top: THREE.Vector3) {
  const maps = pictures(renderer, 4);
  const way = top.clone().sub(foot).normalize();
  const side = new THREE.Vector3(0, 1, 0).cross(way).normalize();
  const back = way.clone().cross(side);
  const count = LIGHT ? 26 : 46;
  const [night, glow] = [new THREE.Color(0x66738c), new THREE.Color(0x86b9de)];
  const list: Cloud[] = Array.from({ length: count }, (_, i) => {
    const share = i / count;
    const high = 0.42 + share ** 1.9 * 5.4;
    // They stand round the beam like the walls of a well, and leave the middle open
    const turn = i * 2.39996;
    const wide = (0.42 + high * 0.24) * (0.95 + ((i * 0.618) % 1) * 1.15);
    const size = (0.5 + high * 0.3) * (0.95 + ((i * 0.377) % 1) * 0.75);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: maps[i % maps.length]!.texture, transparent: true, depthWrite: false, opacity: 0 }));
    sprite.renderOrder = 2;
    sprite.position.copy(foot).addScaledVector(way, high).addScaledVector(side, Math.cos(turn) * wide).addScaledVector(back, Math.sin(turn) * wide);
    sprite.scale.set(size * (i % 2 ? 1 : -1), size * 0.86, 1);
    sprite.material.color.copy(night).lerp(glow, clamp(1.15 - wide / (0.55 + high * 0.3), 0, 0.75));
    return {
      sprite,
      draw(camera, on) {
        const far = sprite.position.distanceTo(camera);
        sprite.visible = on;
        // It thins out before the camera touches it, so nothing is ever drawn larger than its picture
        sprite.material.opacity = 0.92 * smoothstep(far, size * 0.42, size * 1.05) * (1 - smoothstep(far, 5, 10));
      },
    };
  });
  return { list, clear: () => maps.forEach((t) => t.dispose()) };
}
