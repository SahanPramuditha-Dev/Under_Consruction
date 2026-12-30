import * as THREE from 'three';
import { LIGHT } from '../massing';

/*
 * What the satellite's camera sees: as it is, with night vision, or as heat. The city is drawn into a picture first,
 * and that picture is then coloured. Warm things get a second, smaller picture that says how hot every dot is.
 */

export type Vision = 'day' | 'night' | 'heat';
/** Warm things are on a layer of their own, so nothing of the city can be taken for heat. */
export const WARM = 5;

const vertex = /* glsl */ `
  uniform sampler2D map; varying vec2 vUv; varying float vSeen;
  void main() {
    vUv = uv;
    // How bright the whole picture is, so that snow by day and streets by night are both easy to read
    float all = 0.0;
    for (int i = 0; i < 80; i++) {
      vec2 at = vec2(float(i % 10) + 0.5, float(i / 10) + 0.5) / vec2(10.0, 8.0);
      all += min(dot(texture2D(map, at).rgb, vec3(0.25, 0.6, 0.15)), 1.2);
    }
    vSeen = clamp(all / 80.0, 0.03, 1.0);
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }`;
const fragment = /* glsl */ `
  uniform sampler2D map; uniform sampler2D warmth; uniform vec2 size; uniform float seconds; uniform float block; uniform vec2 from; uniform vec2 to; uniform float wipe; uniform float grain; uniform float still;
  varying vec2 vUv; varying float vSeen;
  float h(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  vec3 look(vec2 uv) { return texture2D(map, uv).rgb; }
  float lum(vec3 c) { return dot(c, vec3(0.25, 0.6, 0.15)); }
  float light(vec2 uv) { return lum(min(look(uv), vec3(6.0))) / vSeen; }
  vec3 warm(float t) {
    vec3 c = mix(vec3(0.006, 0.008, 0.03), vec3(0.035, 0.05, 0.22), smoothstep(0.0, 0.16, t));
    c = mix(c, vec3(0.2, 0.04, 0.36), smoothstep(0.14, 0.3, t));
    c = mix(c, vec3(0.72, 0.07, 0.2), smoothstep(0.28, 0.46, t));
    c = mix(c, vec3(1.0, 0.3, 0.03), smoothstep(0.44, 0.64, t));
    c = mix(c, vec3(1.0, 0.8, 0.16), smoothstep(0.62, 0.84, t));
    return mix(c, vec3(1.25, 1.2, 1.05), smoothstep(0.84, 1.0, t));
  }
  void main() {
    vec2 uv = vUv;
    // While it enhances, the picture is made of large blocks that get smaller
    if (block > 1.0) uv = (floor(uv * size / block) + 0.5) * block / size;
    vec3 c = look(uv);
    float unit = max(1.0, size.y / 720.0);
    vec2 px = unit / size;
    float t = still > 0.5 ? 0.0 : floor(seconds * 24.0);
    float dust = h(floor(vUv * size / unit) + fract(t * 0.137) * 91.0) - 0.5;
    vec2 view = vUv.x < wipe ? to : from;
    if (view.x > 0.5) {
      float l = light(uv);
      float near = 0.0;
      float halo = 0.0;
      for (int i = 0; i < 16; i++) {
        float a = float(i) * 2.39996;
        float far = 1.4 + float(i) * 1.5;
        float o = light(uv + vec2(cos(a), sin(a)) * px * far);
        if (i < 4) near += o * 0.25;
        halo += max(0.0, o - 2.6) / 16.0;
      }
      // Edges a little sharper, lamps with a glow around them, and deep shadows
      l = max(0.0, l + (l - near) * 0.7);
      float g = 1.0 - exp(-l * 0.5);
      g = g * g * (3.0 - 2.0 * g) * 0.86 + (1.0 - exp(-halo * 0.5)) * 0.5;
      g += dust * (0.05 + 0.07 * (1.0 - g));
      g *= 0.96 + 0.04 * sin(vUv.y * size.y / unit * 1.6);
      vec2 out2 = (vUv - 0.5) * vec2(min(1.0, size.x / size.y), min(1.0, size.y / size.x) * 1.5);
      g *= 1.0 - 0.6 * smoothstep(0.36, 0.86, length(out2));
      c = mix(vec3(0.0, 0.012, 0.005), vec3(0.03, 0.42, 0.12), smoothstep(0.0, 0.6, g));
      c = mix(c, vec3(0.62, 1.0, 0.6), smoothstep(0.5, 1.05, g));
    }
    if (view.y > 0.5) {
      float l = light(uv);
      float side = abs(light(uv + vec2(px.x, 0.0)) - light(uv - vec2(px.x, 0.0))) + abs(light(uv + vec2(0.0, px.y)) - light(uv - vec2(0.0, px.y)));
      float shape = 1.0 - exp(-l * 0.7);
      float hot = texture2D(warmth, uv).r;
      // Warm air around it
      float air = 0.0;
      for (int i = 0; i < 24; i++) {
        float a = float(i) * 2.39996;
        air += texture2D(warmth, uv + vec2(cos(a), sin(a)) * px * (1.5 + float(i) * 1.1)).r / 24.0;
      }
      hot = mix(hot, air, 0.35);
      // The ground is cold. Only its shapes can be seen
      float cold = 0.02 + shape * 0.13 + min(side, 1.6) * 0.045;
      float k = cold * (1.0 - min(hot, 0.7)) + hot * (0.86 + 0.24 * shape) + min(side, 1.5) * 0.05 * step(0.12, hot) + dust * 0.022;
      c = warm(clamp(k, 0.0, 1.0));
    }
    if (view.x + view.y < 0.5) c += dust * grain;
    // The line that brings the new view
    if (wipe < 1.0) {
      float d = (vUv.x - wipe) * size.x / unit;
      c += vec3(0.35, 0.8, 1.0) * (exp(-abs(d) * 0.55) * 1.4 + (d < 0.0 ? exp(d * 0.02) * 0.16 : 0.0));
    }
    gl_FragColor = vec4(max(c, 0.0), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;
const flags = (v: Vision) => [v === 'night' ? 1 : 0, v === 'heat' ? 1 : 0] as const;

export class VisionPass {
  private target: THREE.WebGLRenderTarget;
  private scene = new THREE.Scene();
  private camera = new THREE.Camera();
  private heat: THREE.WebGLRenderTarget;
  private uniforms = { map: { value: null as THREE.Texture | null }, warmth: { value: null as THREE.Texture | null }, size: { value: new THREE.Vector2(1, 1) }, seconds: { value: 0 }, block: { value: 1 }, from: { value: new THREE.Vector2() }, to: { value: new THREE.Vector2() }, wipe: { value: 1 }, grain: { value: 0.012 }, still: { value: 0 } };
  private now: Vision = 'day';
  private before: Vision = 'day';
  get mode() {
    return this.now;
  }
  /** A line crosses the picture and leaves the new view behind it. */
  set mode(mode: Vision) {
    if (mode === this.now) return;
    this.before = this.now;
    this.now = mode;
    this.uniforms.from.value.set(...flags(this.before));
    this.uniforms.to.value.set(...flags(mode));
    this.wiped = this.uniforms.still.value ? 1 : 0;
  }
  private wiped = 1;
  /** The size of the blocks while it enhances, in CSS pixels. */
  block = 1;

  constructor(private renderer: THREE.WebGLRenderer, still: boolean) {
    this.target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: LIGHT ? 2 : 4, stencilBuffer: true });
    this.heat = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType });
    this.uniforms.map.value = this.target.texture;
    this.uniforms.warmth.value = this.heat.texture;
    this.uniforms.still.value = still ? 1 : 0;
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms: this.uniforms, depthTest: false, depthWrite: false }));
    sheet.frustumCulled = false;
    this.scene.add(sheet);
  }

  draw(scene: THREE.Scene, camera: THREE.Camera, seconds: number, step: number) {
    const u = this.uniforms;
    this.wiped = Math.min(1, this.wiped + step / 0.9);
    u.wipe.value = this.wiped >= 1 ? 1 : THREE.MathUtils.smootherstep(this.wiped, 0, 1);
    // Nothing to change: drawn straight to the screen, which is quicker
    if (this.block <= 1 && this.now === 'day' && this.wiped >= 1) return this.renderer.render(scene, camera);
    const { renderer } = this;
    const size = renderer.getDrawingBufferSize(u.size.value);
    if (this.target.width !== size.x || this.target.height !== size.y) {
      this.target.setSize(size.x, size.y);
      this.heat.setSize(Math.ceil(size.x / 2), Math.ceil(size.y / 2));
    }
    u.seconds.value = seconds % 1000;
    u.block.value = Math.max(1, this.block * renderer.getPixelRatio());
    renderer.setRenderTarget(this.target);
    renderer.render(scene, camera);
    if (this.warm) this.feel(scene, camera);
    renderer.setRenderTarget(null);
    renderer.render(this.scene, this.camera);
  }
  /** Only the warm things, on black. */
  private feel(scene: THREE.Scene, camera: THREE.Camera) {
    const { renderer } = this;
    const { background } = scene;
    const [layers, alpha] = [camera.layers.mask, renderer.getClearAlpha()];
    renderer.getClearColor(this.clean);
    scene.background = null;
    renderer.setClearColor(0, 1);
    camera.layers.set(WARM);
    renderer.setRenderTarget(this.heat);
    renderer.render(scene, camera);
    camera.layers.mask = layers;
    renderer.setClearColor(this.clean, alpha);
    scene.background = background;
  }
  private readonly clean = new THREE.Color();
  /** Whether warm things should be drawn. */
  get warm() {
    return this.now === 'heat' || (this.wiped < 1 && this.before === 'heat');
  }
  clear() {
    this.target.dispose();
    this.heat.dispose();
  }
}
