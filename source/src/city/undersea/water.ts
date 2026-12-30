import * as THREE from 'three';

/*
 * The water itself. Every material down here goes through `inWater`, which does what the sea does to light:
 * colours fade with distance, red first, until only the blue of the water is left. The dome around the camera
 * uses the same colours, so shapes melt into it without an edge.
 */

export const sea = {
  uTime: { value: 0 },
  /** The colour of the water when looking up, ahead and down. */
  uUp: { value: new THREE.Color() },
  uMid: { value: new THREE.Color() },
  uDown: { value: new THREE.Color() },
  /** How fast things fade away. */
  uThick: { value: 0.01 },
  /** How much sunlight is left, from 1 near the surface to 0 far down. */
  uSun: { value: 1 },
  /** Where the submarine is, for the shadow under it. */
  uBoat: { value: new THREE.Vector3() },
  /** How far the last sonar call has travelled. Below zero there is none. */
  uPing: { value: -1 },
};

const COLOURS = /* glsl */ `
  uniform float uTime, uThick, uSun; uniform vec3 uUp, uMid, uDown;
  const vec3 SUNWARD = vec3(0.24, 0.93, 0.28);
  vec3 seaColour(vec3 d) {
    vec3 c = d.y > 0.0 ? mix(uMid, uUp, pow(d.y, 0.75)) : mix(uMid, uDown, pow(-d.y, 0.6));
    return c + uUp * uSun * (0.55 * pow(max(dot(d, SUNWARD), 0.0), 7.0));
  }`;
/** The dancing net of light on the sea floor. */
const NET = /* glsl */ `
  float net(vec2 uv) {
    float t = uTime * 0.42 + 23.0;
    vec2 p = mod(uv * 6.28318, 6.28318) - 250.0;
    vec2 i = p;
    float c = 1.0;
    for (int n = 0; n < 3; n++) {
      float s = t * (1.0 - 3.5 / float(n + 1));
      i = p + vec2(cos(s - i.x) + sin(s + i.y), sin(s - i.y) + cos(s + i.x));
      c += 1.0 / length(vec2(p.x / (sin(i.x + s) / 0.005), p.y / (cos(i.y + s) / 0.005)));
    }
    return pow(abs(1.17 - pow(c / 3.0, 1.4)), 8.0);
  }`;

interface Ways {
  /** Lets sunlight dance on it. Only for what stands in shallow water. */
  net?: boolean;
  /** GLSL that moves `transformed`, and turns `objectNormal` with it if it likes. */
  move?: string;
  /** More GLSL for the top of the vertex shader. */
  head?: string;
  /** GLSL that may add to `outgoingLight`. */
  shine?: string;
  uniforms?: Record<string, { value: unknown }>;
}
let made = 0;
export function inWater<T extends THREE.Material>(material: T, { net = false, move = '', head = '', shine = '', uniforms = {} }: Ways = {}): T {
  const key = `water ${net} ${move.length} ${head.length} ${shine.length} ${move || shine ? made++ : 0}`;
  if ('fog' in material) material.fog = false;
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, sea, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vSea;\nuniform float uTime;\n${head}`)
      .replace('#include <beginnormal_vertex>', move ? `#include <beginnormal_vertex>\nvec3 moved = vec3(position);\n${move}` : '#include <beginnormal_vertex>')
      .replace('#include <begin_vertex>', move ? 'vec3 transformed = moved;' : '#include <begin_vertex>')
      .replace('#include <project_vertex>', /* glsl */ `#include <project_vertex>
        {
          vec4 at = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            at = instanceMatrix * at;
          #endif
          vSea = (modelMatrix * at).xyz;
        }`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vSea;\nuniform vec3 uBoat; uniform float uPing;\n${COLOURS}\n${net ? NET : ''}`)
      .replace('#include <opaque_fragment>', /* glsl */ `
        {
          vec3 toIt = vSea - cameraPosition;
          float far = length(toIt);
          ${net ? /* glsl */ `
            float facing = smoothstep(-0.1, 0.8, inverseTransformDirection(normal, viewMatrix).y);
            float under = clamp((vSea.y + 46.0) / 30.0, 0.0, 1.0);
            vec2 on = vSea.xz + vSea.y * vec2(0.25, 0.3);
            outgoingLight *= 0.82 + (far < 110.0 ? 1.5 * net(on * 0.052) * under * facing * uSun : 0.12);
            // The submarine keeps the sun off the ground below it
            vec2 off = (vSea.xz - uBoat.xz) / vec2(5.0, 21.0);
            outgoingLight *= 1.0 - 0.5 * uSun * exp(-dot(off, off) * 1.6) * step(vSea.y, uBoat.y) * facing;` : ''}
          ${shine}
          outgoingLight *= exp(-far * uThick * vec3(0.8, 0.3, 0.18));
          outgoingLight = mix(outgoingLight, seaColour(toIt / far), 1.0 - exp(-pow(far * uThick, 1.35)));
          // The sonar draws a ring of light over everything it passes
          float call = distance(vSea, uBoat) - uPing;
          outgoingLight += vec3(0.15, 0.85, 0.8) * step(0.0, uPing) * (exp(-call * call * 0.6) + 0.22 * step(call, 0.0) * exp(call * 0.09)) * exp(-uPing * 0.011);
        }
        #include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => key;
  return material;
}

/** The water all around, with rays of sunlight falling through it. */
export function dome() {
  const material = new THREE.ShaderMaterial({
    uniforms: sea,
    side: THREE.BackSide,
    depthWrite: false,
    vertexShader: 'varying vec3 vWay; void main() { vWay = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: /* glsl */ `
      varying vec3 vWay; ${COLOURS}
      void main() {
        vec3 d = normalize(vWay);
        vec3 c = seaColour(d);
        // Rays spread from where the sun stands
        vec3 a = normalize(cross(SUNWARD, vec3(0.0, 0.0, 1.0)));
        vec3 b = cross(SUNWARD, a);
        float turn = atan(dot(d, a), dot(d, b));
        float rays = sin(turn * 11.0 + uTime * 0.13) * sin(turn * 23.0 - uTime * 0.19) + 0.6 * sin(turn * 41.0 + uTime * 0.23);
        c += uUp * uSun * 0.16 * max(rays, 0.0) * smoothstep(0.05, 0.75, dot(d, SUNWARD)) * smoothstep(1.0, 0.8, dot(d, SUNWARD));
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(420, 40, 24), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return mesh;
}

/** The surface seen from below: bright, broken glass overhead. */
export function ceiling() {
  const material = new THREE.ShaderMaterial({
    uniforms: sea,
    side: THREE.DoubleSide,
    transparent: true,
    depthWrite: false,
    vertexShader: 'varying vec3 vSea; void main() { vec4 at = modelMatrix * vec4(position, 1.0); vSea = at.xyz; gl_Position = projectionMatrix * viewMatrix * at; }',
    fragmentShader: /* glsl */ `
      varying vec3 vSea; ${COLOURS} ${NET}
      void main() {
        vec3 to = vSea - cameraPosition;
        float far = length(to);
        vec3 d = to / far;
        float w = net(vSea.xz * 0.021) * 0.8 + net(vSea.zx * 0.0083 + 0.3) * 0.7;
        // Only straight up can one look out of the water
        float hole = smoothstep(0.55, 0.85, d.y);
        vec3 c = mix(uMid * 0.9, uUp * 1.25, 0.25 + 0.75 * hole) + vec3(0.9, 1.0, 0.95) * w * (0.25 + 0.75 * hole) * uSun;
        gl_FragColor = vec4(c, exp(-pow(far * uThick * 0.8, 1.35)) * smoothstep(0.0, 0.3, uSun));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(300, 40).rotateX(Math.PI / 2), material);
  mesh.frustumCulled = false;
  return mesh;
}

/** Shafts of light that hang in the water between things. They turn to the camera and fade when it comes close. */
export function shafts(count: number) {
  const g = new THREE.InstancedBufferGeometry();
  const flat = new THREE.PlaneGeometry(1, 1);
  g.index = flat.index;
  g.setAttribute('position', flat.attributes.position!);
  g.setAttribute('uv', flat.attributes.uv!);
  g.setAttribute('seat', new THREE.InstancedBufferAttribute(new Float32Array(Array.from({ length: count }, (_, i) => [((i * 0.618) % 1) * 190 - 95, 5 + ((i * 0.37) % 1) * 11, ((i * 0.414) % 1) * 220, i * 1.7]).flat()), 4));
  g.instanceCount = count;
  const material = new THREE.ShaderMaterial({
    uniforms: sea,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute vec4 seat; uniform float uTime; varying vec2 vAt; varying float vPower;
      void main() {
        vAt = uv;
        // They stay where they are, and the ones left behind come back in front
        vec3 at = vec3(seat.x, 0.0, seat.z);
        at.x = mod(at.x - cameraPosition.x + 95.0, 190.0) - 95.0 + cameraPosition.x;
        at.z = mod(at.z - cameraPosition.z + 110.0, 220.0) - 110.0 + cameraPosition.z;
        vec2 to = normalize(at.xz - cameraPosition.xz);
        float down = 0.5 - position.y;
        vec3 p = at + vec3(-to.y, 0.0, to.x) * position.x * seat.y * (1.0 + down * 0.7) + vec3(-0.24, -0.93, -0.28) * down * 78.0;
        float far = distance(at.xz, cameraPosition.xz);
        vPower = smoothstep(30.0, 60.0, far) * (1.0 - smoothstep(80.0, 108.0, far)) * (0.55 + 0.45 * sin(uTime * 0.35 + seat.w));
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vAt; varying float vPower; uniform vec3 uUp; uniform float uSun;
      void main() {
        float side = 1.0 - abs(vAt.x - 0.5) * 2.0;
        gl_FragColor = vec4(uUp * side * side * pow(vAt.y, 1.5) * vPower * uSun * 0.34, 1.0);
      }`,
  });
  const mesh = new THREE.Mesh(g, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  return mesh;
}

/** Tiny specks that float everywhere. `glow` lets them shine by themselves, for the darkest part of the trip. */
export function specks(count: number) {
  const at = new Float32Array(count * 4);
  for (let i = 0; i < at.length; i++) at[i] = Math.random();
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3)).setAttribute('seat', new THREE.BufferAttribute(at, 4));
  const glow = { value: 0 };
  const scale = { value: 600 };
  const material = new THREE.ShaderMaterial({
    uniforms: { ...sea, uGlow: glow, uScale: scale },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec4 seat; uniform float uTime, uGlow, uScale; uniform vec3 uBoat, uUp; varying vec3 vTint;
      void main() {
        vec3 box = vec3(96.0, 64.0, 96.0);
        vec3 p = seat.xyz * box + vec3(sin(uTime * 0.21 + seat.w * 40.0) * 1.4, -uTime * (0.25 + seat.w * 0.3), cos(uTime * 0.17 + seat.w * 60.0) * 1.4);
        p = mod(p - cameraPosition, box) - box * 0.5 + cameraPosition;
        vec4 v = viewMatrix * vec4(p, 1.0);
        float far = -v.z;
        gl_Position = projectionMatrix * v;
        // The passing submarine makes the sea light up around it
        vec3 off = (p - uBoat) / vec3(1.0, 1.0, 2.4);
        float woken = exp(-pow(length(off) / 15.0, 2.0)) * 1.8 + 0.3;
        float twinkle = pow(0.5 + 0.5 * sin(uTime * (1.2 + seat.w * 2.0) + seat.w * 90.0), 3.0);
        float lit = uGlow * woken * (0.2 + 0.8 * twinkle);
        gl_PointSize = clamp((0.075 + 0.07 * seat.w + 0.42 * lit) * uScale / max(far, 1.0), 1.0, 22.0);
        vTint = (uUp * 0.4 + 0.05) * 0.55 * (1.0 - uGlow * 0.8) * smoothstep(48.0, 16.0, far) + mix(vec3(0.1, 0.75, 1.0), vec3(0.25, 1.0, 0.7), seat.w) * lit * 1.5;
        vTint *= smoothstep(1.0, 5.0, far);
      }`,
    fragmentShader: 'varying vec3 vTint; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vTint * max(0.0, 1.0 - d) * 1.4, 1.0); }',
  });
  const points = new THREE.Points(g, material);
  points.frustumCulled = false;
  points.renderOrder = 6;
  return { points, glow, scale };
}

/** Bubbles that rise from a moving point and stay behind it. */
export function bubbles(count: number) {
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3)).setAttribute('seat', new THREE.BufferAttribute(new Float32Array(Array.from({ length: count * 4 }, () => Math.random())), 4));
  const uniforms = { ...sea, uFrom: { value: new THREE.Vector3() }, uBack: { value: new THREE.Vector3() }, uPower: { value: 1 }, uScale: { value: 600 } };
  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true, depthWrite: false,
    vertexShader: /* glsl */ `
      attribute vec4 seat; uniform float uTime, uPower, uScale; uniform vec3 uFrom, uBack, uUp; varying float vSee; varying vec3 vTint;
      void main() {
        float age = fract(uTime * (0.16 + 0.08 * seat.x) + seat.y);
        vec3 p = uFrom + uBack * age * 5.0 + vec3((seat.z - 0.5) * (2.6 + age * 5.0), age * age * 9.0 + (seat.w - 0.5) * 2.6, (seat.x - 0.5) * 3.0);
        p.x += sin(age * 17.0 + seat.w * 30.0) * 0.25;
        vec4 v = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * v;
        gl_PointSize = clamp((0.14 + seat.w * 0.3) * uScale / max(-v.z, 1.0), 1.0, 40.0);
        vSee = uPower * smoothstep(0.0, 0.05, age) * (1.0 - age) * smoothstep(110.0, 30.0, -v.z) * smoothstep(2.0, 8.0, -v.z);
        vTint = mix(vec3(0.8, 1.0, 1.0), uUp, 0.35);
      }`,
    fragmentShader: /* glsl */ `
      varying float vSee; varying vec3 vTint;
      void main() {
        vec2 p = gl_PointCoord * 2.0 - 1.0;
        float d = length(p);
        float ring = smoothstep(1.0, 0.86, d) * smoothstep(0.45, 0.95, d);
        float spot = smoothstep(0.34, 0.0, length(p - vec2(-0.35, -0.4)));
        gl_FragColor = vec4(vTint, (ring * 0.7 + spot + 0.12 * step(d, 0.95)) * vSee);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const points = new THREE.Points(g, material);
  points.frustumCulled = false;
  points.renderOrder = 7;
  return { points, uniforms };
}
