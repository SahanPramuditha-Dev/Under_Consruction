import * as THREE from 'three';

/**
 * Windows that look like windows by day: they mirror the sky at a flat angle, and straight on they show a room behind.
 * The room is worked out in the picture itself (a ray against walls every few units), so it costs no shapes.
 */
export function panes<T extends THREE.MeshStandardMaterial>(material: T, night: { value: number }, rooms = true): T {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uPaneNight = night;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vPane; varying vec3 vInto;')
      .replace('#include <project_vertex>', /* glsl */ `#include <project_vertex>
        vPane = transformed;
        vInto = transformed - (inverse(modelViewMatrix) * vec4(0.0, 0.0, 0.0, 1.0)).xyz;`);
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', /* glsl */ `#include <common>
        varying vec3 vPane; varying vec3 vInto; uniform float uPaneNight;
        float paneHash(vec3 p) { return fract(sin(dot(p, vec3(12.7, 78.2, 37.7))) * 43758.5); }
        vec3 paneRoom(vec3 p, vec3 d) {
          vec3 size = vec3(3.4, 2.3, 3.4);
          d = normalize(d);
          p += d * 0.06;
          vec3 cell = floor(p / size);
          vec3 far = ((cell + step(vec3(0.0), d)) * size - p) / (d + sign(d) * 1e-4 + 1e-5);
          float t = min(far.x, min(far.y, far.z));
          vec3 hit = (p + d * t) / size - cell;
          float own = paneHash(cell);
          vec3 wall = mix(vec3(0.72, 0.62, 0.48), vec3(0.42, 0.56, 0.57), step(0.5, own));
          if (far.y <= t) return d.y > 0.0 ? mix(vec3(0.52, 0.48, 0.42), vec3(1.5, 1.35, 1.05), step(abs(hit.x - 0.5), 0.11) * step(abs(hit.z - 0.5), 0.36)) : vec3(0.44, 0.38, 0.31);
          float along = far.x <= t ? hit.z : hit.x;
          vec3 c = wall * (0.55 + 0.45 * hit.y);
          // A long desk, a screen over it, and someone standing there
          float who = 0.24 + 0.5 * paneHash(cell + 3.0);
          c = mix(c, vec3(0.16, 0.42, 0.62) + 0.2 * step(0.5, fract(along * 13.0)), step(abs(along - 0.5), 0.3) * step(abs(hit.y - 0.72), 0.09));
          vec3 shirt = mix(vec3(0.62, 0.16, 0.16), vec3(0.86, 0.72, 0.4), paneHash(cell + 9.0));
          c = mix(c, shirt, step(abs(along - who), 0.045) * step(hit.y, 0.55));
          c = mix(c, vec3(0.3, 0.18, 0.12), step(length(vec2(along - who, (hit.y - 0.6) * 0.72)), 0.035));
          return mix(c, vec3(0.34, 0.2, 0.11), step(hit.y, 0.33) * step(abs(along - 0.5), 0.42));
        }`)
      .replace('#include <opaque_fragment>', /* glsl */ `
        {
          vec3 eye = normalize(vViewPosition);
          float flat_ = pow(1.0 - clamp(dot(eye, normal), 0.0, 1.0), 3.0);
          vec3 up = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);
          float high = dot(reflect(-eye, normal), up);
          vec3 sky = mix(vec3(0.83, 0.88, 0.88), vec3(0.34, 0.6, 0.82), smoothstep(-0.05, 0.75, high));
          sky = mix(vec3(0.36, 0.4, 0.36), sky, smoothstep(-0.12, 0.02, high));
          vec3 behind = ${rooms ? 'paneRoom(vPane, vInto)' : 'vec3(0.1, 0.13, 0.16)'};
          float day = 1.0 - uPaneNight;
          vec3 byDay = mix(behind * 0.5, sky, 0.24 + 0.62 * flat_);
          vec3 lit = totalEmissiveRadiance * ${rooms ? '(0.25 + 1.15 * behind)' : '1.0'};
          outgoingLight = mix(byDay + (outgoingLight - totalEmissiveRadiance) * 0.12, (outgoingLight - totalEmissiveRadiance) * 0.5 + lit, smoothstep(0.0, 0.7, uPaneNight));
        }
        #include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => `panes-${rooms}`;
  return material;
}
