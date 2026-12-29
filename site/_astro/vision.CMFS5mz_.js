import{$ as e,Hr as t,Ir as n,Pt as r,Qt as i,ar as a,b as o,jt as s,m as c,or as l}from"./BufferGeometryUtils.7ogv_7B4.js";import{t as u}from"./massing.K0G0pT3_.js";var d=`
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
  }`,f=`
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
  }`,p=e=>[+(e===`night`),+(e===`heat`)],m=class{renderer;target;scene=new a;camera=new c;heat;uniforms={map:{value:null},warmth:{value:null},size:{value:new n(1,1)},seconds:{value:0},block:{value:1},from:{value:new n},to:{value:new n},wipe:{value:1},grain:{value:.012},still:{value:0}};now=`day`;before=`day`;get mode(){return this.now}set mode(e){e!==this.now&&(this.before=this.now,this.now=e,this.uniforms.from.value.set(...p(this.before)),this.uniforms.to.value.set(...p(e)),this.wiped=+!!this.uniforms.still.value)}wiped=1;block=1;constructor(n,a){this.renderer=n,this.target=new t(1,1,{type:e,samples:u?2:4,stencilBuffer:!0}),this.heat=new t(1,1,{type:e}),this.uniforms.map.value=this.target.texture,this.uniforms.warmth.value=this.heat.texture,this.uniforms.still.value=+!!a;let o=new r(new i(2,2),new l({vertexShader:d,fragmentShader:f,uniforms:this.uniforms,depthTest:!1,depthWrite:!1}));o.frustumCulled=!1,this.scene.add(o)}draw(e,t,n,r){let i=this.uniforms;if(this.wiped=Math.min(1,this.wiped+r/.9),i.wipe.value=this.wiped>=1?1:s.smootherstep(this.wiped,0,1),this.block<=1&&this.now===`day`&&this.wiped>=1)return this.renderer.render(e,t);let{renderer:a}=this,o=a.getDrawingBufferSize(i.size.value);(this.target.width!==o.x||this.target.height!==o.y)&&(this.target.setSize(o.x,o.y),this.heat.setSize(Math.ceil(o.x/2),Math.ceil(o.y/2))),i.seconds.value=n%1e3,i.block.value=Math.max(1,this.block*a.getPixelRatio()),a.setRenderTarget(this.target),a.render(e,t),this.warm&&this.feel(e,t),a.setRenderTarget(null),a.render(this.scene,this.camera)}feel(e,t){let{renderer:n}=this,{background:r}=e,[i,a]=[t.layers.mask,n.getClearAlpha()];n.getClearColor(this.clean),e.background=null,n.setClearColor(0,1),t.layers.set(5),n.setRenderTarget(this.heat),n.render(e,t),t.layers.mask=i,n.setClearColor(this.clean,a),e.background=r}clean=new o;get warm(){return this.now===`heat`||this.wiped<1&&this.before===`heat`}clear(){this.target.dispose(),this.heat.dispose()}};export{m as t};