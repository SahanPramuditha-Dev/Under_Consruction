import * as THREE from 'three';

/** Lamps only light what faces them: without this, the lamps in a room would glint on the tiles of the roof above it. */
const LAMPS = THREE.ShaderChunk.lights_fragment_begin.replace(
  'getPointLightInfo( pointLight, geometryPosition, directLight );',
  '$& directLight.color *= smoothstep( 0.0, 0.08, dot( directLight.direction, nonPerturbedNormal ) );',
);

/** What something is made of. The pattern is worked out on the graphics card, so there are no image files to load. */
export const SURFACES = ['paint', 'wood', 'fabric', 'plaster', 'tiles', 'stone', 'grass', 'leaf', 'gloss', 'metal'] as const;
export type Surface = (typeof SURFACES)[number];

/** How a finished design is drawn: how round its edges are, and what each colour is usually made of. */
export interface Finish {
  bevel: number;
  /** Boxes thinner than this keep sharp edges, which is much less to draw. */
  plain?: number;
  colours: Record<string, Surface>;
}

const NOISE = /* glsl */ `
  varying vec3 vSurface;
  varying vec3 vSpot;
  varying vec3 vFace;
  varying vec3 vInRoom;
  varying vec3 vRoomFace;
  uniform float uCorners;
  float hash3(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
  float noise3(vec3 p) {
    vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(hash3(i), hash3(i + vec3(1,0,0)), f.x), mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x), mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y), f.z);
  }
  // Fades fine patterns out in the distance, where they would only shimmer
  float finely(float size) { return 1.0 - smoothstep(0.25, 0.9, size * length(fwidth(vSpot))); }
  bool is(float kind) { return abs(vSurface.x - kind) < 0.5; }
  // x is how light the surface is here, y is how high it stands, z is how rough it is
  vec3 surfaceAt(vec3 p, vec3 face) {
    float seed = vSurface.z;
    // Walls and ground are drawn in several pieces, so their pattern runs on from one to the next
    float soft = noise3(p * 1.7 + (is(3.0) || is(5.0) || is(6.0) ? 0.0 : seed));
    if (is(1.0)) {
      vec3 q = (vSurface.y < 0.5 ? p.yzx : vSurface.y < 1.5 ? p.xzy : p.xyz) + seed * 0.37;
      float streak = noise3(vec3(q.xy * 7.0, q.z * 0.8));
      float grain = noise3(vec3(q.xy * 46.0, q.z * 2.4));
      float ring = sin((q.x + q.y * 0.7) * 17.0 + streak * 8.0 + q.z * 0.7);
      float near = finely(20.0);
      return vec3(0.8 + 0.24 * streak + (0.22 * (grain - 0.5) + 0.05 * ring) * near + 0.12 * (fract(seed * 0.173) - 0.5), grain * 0.004 * near, 0.5 + 0.2 * grain);
    }
    if (is(2.0)) {
      vec3 w = abs(face);
      vec2 t = w.y > w.x && w.y > w.z ? p.xz : w.x > w.z ? p.zy : p.xy;
      float weave = sin(t.x * 95.0) * sin(t.y * 95.0);
      float near = finely(110.0);
      return vec3(0.93 + 0.12 * soft + 0.09 * weave * near + 0.08 * (noise3(p * 19.0) - 0.5), weave * 0.003 * near + 0.008 * noise3(p * 3.0), 0.96);
    }
    if (is(3.0)) return vec3(0.95 + 0.07 * soft + 0.035 * (noise3(p * 9.0) - 0.5), 0.0012 * noise3(p * 16.0) * finely(10.0), 0.93);
    if (is(4.0)) {
      if (abs(face.x) > 0.8 || face.y < -0.2) return vec3(0.9, 0.0, 0.9);
      // The rows run along the ridge, whichever way the roof was turned
      if (abs(face.x) > abs(face.z)) p.xz = vec2(p.z, p.x - 1.6);
      float row = abs(p.z + 1.6) / 0.34;
      float column = p.x / 0.3 + 0.5 * mod(floor(row), 2.0);
      float round_ = sin(fract(column) * 3.14159);
      float lip = fract(row);
      float near = finely(2.2);
      return vec3(mix(0.88, (0.62 + 0.36 * pow(round_, 0.5)) * (0.72 + 0.28 * smoothstep(0.0, 0.22, 1.0 - lip)), near) + 0.22 * (hash3(vec3(floor(column), floor(row), 3.0)) - 0.5) * near + 0.12 * (soft - 0.5), round_ * 0.026 * smoothstep(0.0, 0.14, lip) * (1.0 - smoothstep(0.86, 1.0, lip)) * near, 0.82);
    }
    if (is(5.0)) return vec3(0.86 + 0.2 * soft + 0.22 * (noise3(p * 26.0) - 0.5) * finely(14.0), 0.005 * noise3(p * 12.0) * finely(8.0), 0.95);
    if (is(6.0)) return vec3(0.72 + 0.32 * noise3(p * 2.3) + 0.36 * (noise3(p * vec3(30.0, 6.0, 30.0)) - 0.3) * finely(16.0), 0.0, 1.0);
    if (is(7.0)) return vec3(0.86 + 0.28 * noise3(p * 5.0 + seed), 0.0, 0.62);
    if (is(8.0)) return vec3(0.98 + 0.04 * soft, 0.0, 0.22);
    if (is(9.0)) return vec3(0.95 + 0.1 * noise3(p * vec3(4.0, 60.0, 4.0)) * finely(30.0), 0.0, 0.32);
    return vec3(0.96 + 0.07 * soft, 0.0, 0.62);
  }
`;

/** Room corners and the foot of the furniture get less light, as in a real room. */
const CORNERS = /* glsl */ `
  if (uCorners > 0.5) {
    vec3 open = 1.0 - abs(normalize(vRoomFace));
    vec3 edge = vec3(4.0 - abs(vInRoom.x), min(vInRoom.y, 4.5 - vInRoom.y), vInRoom.z + 4.0);
    vec3 dim = 1.0 - 0.42 * open * exp(-max(edge, 0.0) * 2.1);
    diffuseColor.rgb *= dim.x * dim.y * dim.z;
  }
`;

/** Gives a material the patterns above. `inRoom` places it in its room, so the corners fall in the right spot. */
export function finished<T extends THREE.MeshStandardMaterial>(material: T, inRoom?: THREE.Matrix4): T {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uInRoom = { value: inRoom ?? new THREE.Matrix4() };
    shader.uniforms.uCorners = { value: inRoom ? 1 : 0 };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 surface;\nuniform mat4 uInRoom;\nvarying vec3 vSurface;\nvarying vec3 vSpot;\nvarying vec3 vFace;\nvarying vec3 vInRoom;\nvarying vec3 vRoomFace;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSurface = surface;\nvSpot = position;\nvFace = normal;\nvInRoom = (uInRoom * vec4(position, 1.0)).xyz;\nvRoomFace = mat3(uInRoom) * normal;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${NOISE}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\nvec3 made = surfaceAt(vSpot, normalize(vFace));\ndiffuseColor.rgb *= made.x;\n${CORNERS}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = made.z;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = is(9.0) ? 0.55 : 0.0;')
      .replace('#include <lights_fragment_begin>', LAMPS)
      .replace('#include <normal_fragment_maps>', /* glsl */ `#include <normal_fragment_maps>
        {
          vec3 dx = dFdx(-vViewPosition); vec3 dy = dFdy(-vViewPosition);
          vec3 r1 = cross(dy, normal); vec3 r2 = cross(normal, dx);
          float det = dot(dx, r1);
          // A step between two tiles is no steeper than this, or single dots would sparkle
          vec2 rise = clamp(vec2(dFdx(made.y), dFdy(made.y)), vec2(-0.7 * length(dx), -0.7 * length(dy)), vec2(0.7 * length(dx), 0.7 * length(dy)));
          vec3 slope = sign(det) * (rise.x * r1 + rise.y * r2);
          normal = normalize(max(abs(det), 1e-9) * normal - slope);
        }`);
  };
  material.customProgramCacheKey = () => 'finished';
  return material;
}
