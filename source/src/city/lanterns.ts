import * as THREE from 'three';

/** Paper lanterns that people let go all over the island. Where each one is follows from the seconds since midnight. */
export function buildLanterns(places: { position: readonly [number, number] }[], from: number, to: number) {
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const at: number[] = [];
  const own: number[] = [];
  for (let i = 0; i < 190; i++) {
    const [x, z] = places[i % places.length]!.position;
    const turn = random() * Math.PI * 2;
    const out = 4 + random() * 8;
    at.push(x + Math.cos(turn) * out, 0.6, z + Math.sin(turn) * out);
    // When it leaves, how fast it climbs, how large it is
    own.push(from + (to - from) * random() ** 1.3, 1.9 + random() * 1.5, 0.85 + random() * 0.5);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('own', new THREE.Float32BufferAttribute(own, 3));
  const u = { uT: { value: -100 }, uHeight: { value: 1 }, uFade: { value: 1 } };
  const points = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: u,
    vertexShader: /* glsl */ `
      attribute vec3 own; uniform float uT, uHeight; varying float vShine, vOwn;
      void main() {
        float t = max(0.0, uT - own.x);
        vOwn = fract(position.x * 0.37 + position.z * 0.71);
        // Slow off the hand, then steady, on a breeze from the sea
        float up = own.y * (t - 1.6 * (1.0 - exp(-t / 1.6)));
        vec3 p = position + vec3(up * 0.13 + sin(t * 0.5 + vOwn * 40.0) * 0.9, up, sin(t * 0.37 + vOwn * 70.0) * 0.7);
        vec4 eye = viewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * eye;
        gl_PointSize = clamp(own.z * 3.4 * projectionMatrix[1][1] * uHeight * 0.5 / max(-eye.z, 1.0), 2.0, 90.0);
        vShine = smoothstep(0.0, 1.2, t) * (0.86 + 0.14 * sin(uT * 7.0 + vOwn * 90.0));
        if (t <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uFade; varying float vShine, vOwn;
      void main() {
        vec2 q = (gl_PointCoord - 0.5) * 2.0;
        // A paper bag, narrower at the bottom, with the flame low inside
        float side = 0.3 - 0.07 * q.y;
        vec2 d = abs(q) - vec2(side, 0.38);
        float paper = 1.0 - smoothstep(-0.03, 0.05, max(d.x, d.y));
        float flame = exp(-dot(q - vec2(0.0, 0.26), q - vec2(0.0, 0.26)) * 7.0);
        vec3 warm = mix(vec3(1.0, 0.42, 0.1), vec3(1.0, 0.6, 0.24), vOwn);
        vec3 bag = mix(warm * 0.75, vec3(1.0, 0.86, 0.5), flame);
        float halo = exp(-dot(q, q) * 4.5) * 0.3;
        float a = (paper * 0.95 + halo * (1.0 - paper)) * vShine * uFade;
        gl_FragColor = vec4(mix(warm, bag, paper), a);
      }`,
    transparent: true, depthWrite: false,
  }));
  points.frustumCulled = false;
  points.renderOrder = 9;
  const view = new THREE.Vector2();
  points.onBeforeRender = (renderer) => (u.uHeight.value = renderer.getDrawingBufferSize(view).y);
  return { points, set: (t: number, fade: number) => ((u.uT.value = t), (u.uFade.value = fade)) };
}

/** The sky over the sea on the first morning of the year, with the sun coming out of it. It stands far behind the island. */
export function buildSunrise() {
  const u = { uRise: { value: 0 }, uShow: { value: 0 } };
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(900, 330).translate(0, 165, 0), new THREE.ShaderMaterial({
    uniforms: u,
    vertexShader: /* glsl */ `varying vec3 vAt; void main() { vAt = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uRise, uShow; varying vec3 vAt;
      void main() {
        float h = vAt.y / (70.0 + 70.0 * uRise);
        vec2 sun = vec2(62.0, -14.0 + 52.0 * uRise);
        float d = distance(vAt.xy, sun);
        vec3 c = mix(vec3(1.0, 0.62, 0.26), vec3(0.93, 0.42, 0.4), smoothstep(0.0, 0.45, h));
        c = mix(c, vec3(0.42, 0.33, 0.55), smoothstep(0.35, 1.0, h));
        c = mix(c, vec3(0.16, 0.26, 0.46), smoothstep(0.85, 1.9, h));
        c += vec3(1.0, 0.6, 0.25) * exp(-d / 34.0) * 0.6;
        c = mix(c, vec3(1.0, 0.95, 0.78), smoothstep(11.5, 10.3, d));
        gl_FragColor = vec4(c, uShow);
      }`,
    transparent: true, depthWrite: false,
  }));
  sky.position.set(0, -1, -300);
  sky.renderOrder = -1;
  sky.frustumCulled = false;
  return { sky, set: (rise: number, show: number) => ((u.uRise.value = rise), (u.uShow.value = show), (sky.visible = show > 0.001)) };
}
