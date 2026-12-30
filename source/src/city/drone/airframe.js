// @ts-nocheck
/*
 * The drone itself, exactly as Sahan built it for their own page (reaper-drone.html), kept in their own shape so that it
 * can be compared with that page. Changed for the city: it is handed the reflections (ENV) and its name, and the marks
 * of a real air force are left out. model.ts joins the many parts so that it is quick to draw.
 */
import * as T from 'three';

const V=T.Vector3,PI=Math.PI,TAU=PI*2;
const rn=(a,b)=>a+Math.random()*(b-a),sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};

export function airframe(ENV,name){
const TAIL_DIHEDRAL=-.70;   // radians. Negative = inverted V (tips down, per the Phase 1 spec). Positive = upright V.
const ac=new T.Group();ac.name='Drone';
const grp=(n,p)=>{const g=new T.Group();g.name=n;(p||ac).add(g);return g};
const std=(c,r,m)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m,side:T.DoubleSide});
const mat=(c,r,m,o)=>{const k=std(c,r,m);if(o)Object.assign(k,o);if(ENV){k.envMap=ENV;k.envMapIntensity=.8}return k};
const mkT=(vl,ul)=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);
 for(let i=0;i<700;i++){x.fillStyle='rgba(0,0,0,'+rn(0,.05)+')';x.fillRect(rn(0,256),rn(0,256),rn(1,7),rn(1,3))}
 x.strokeStyle='rgba(40,48,56,.34)';x.lineWidth=1.2;vl.forEach(v=>{x.beginPath();x.moveTo(0,v*256);x.lineTo(256,v*256);x.stroke()});ul.forEach(u=>{x.beginPath();x.moveTo(u*256,0);x.lineTo(u*256,256);x.stroke()});
 x.fillStyle='rgba(40,48,56,.4)';vl.forEach(v=>{for(let i=3;i<256;i+=9)x.fillRect(i,v*256+3,2,2)});
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
const RT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');for(let i=0;i<900;i++){const g=Math.round(rn(170,255));x.fillStyle='rgb('+g+','+g+','+g+')';x.fillRect(rn(0,128),rn(0,128),rn(2,12),rn(2,12))}const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;return t})();
const HX=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#0d1c26';x.fillRect(0,0,128,128);x.strokeStyle='rgba(140,200,220,.55)';x.lineWidth=2;
 for(let r=0;r<9;r++)for(let q=0;q<8;q++){const cx=q*20+(r%2?10:0),cy=r*17;x.beginPath();for(let k=0;k<6;k++){const a=PI/3*k;x.lineTo(cx+Math.cos(a)*11,cy+Math.sin(a)*11)}x.closePath();x.stroke()}return new T.CanvasTexture(c)})();
const PA=mat(0xb4bcc5,.55,.25,{map:mkT([.08,.22,.36,.52,.64,.8],[.28,.5,.72]),roughnessMap:RT,vertexColors:true}),PW=mat(0xb4bcc5,.55,.25,{map:mkT([.1,.6,.64,.96],[.12,.3,.7,.88]),roughnessMap:RT}),PD=mat(0x939ba4,.5,.3);
const MT={sk:PW,dk:std(0x272c31,.6,.35),bk:std(0x0b0c0d,.9,.1),mt:mat(0xcdd3d8,.25,.85),ol:mat(0x4a5038,.6,.2),yl:std(0xc9b43c,.6,.2),gl:mat(0x0d1c26,.1,.9),bl:mat(0x4b7d8a,.5,.3)};
const add=(g,m,x,y,z,p,n)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;if(n)o.name=n;(p||ac).add(o);return o};
const GC={},G=(k,f)=>GC[k]||(GC[k]=f());
function loft(R,cols){const n=R[0].length,P=[],U=[],I=[],w=new V();
 R.forEach((r,i)=>r.forEach((p,j)=>{P.push(p.x,p.y,p.z);U.push(j/(n-1),i/(R.length-1))}));
 for(let i=0;i<R.length-1;i++)for(let j=0;j<n-1;j++){const a=i*n+j,b=a+1,c=a+n,d=c+1;I.push(a,c,b,b,c,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));
 if(cols)g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.setIndex(I);g.computeVertexNormals();
 const nn=g.attributes.normal;for(let i=0;i<R.length;i++){const a=i*n,b=a+n-1;w.set(nn.getX(a)+nn.getX(b),nn.getY(a)+nn.getY(b),nn.getZ(a)+nn.getZ(b)).normalize();nn.setXYZ(a,w.x,w.y,w.z);nn.setXYZ(b,w.x,w.y,w.z)}return g}
const cap=r=>{const c=new V();r.forEach(p=>c.add(p));c.multiplyScalar(1/r.length);return r.map(()=>c.clone())};
function foil(x,le,c,t,y,n){n=n||14;const r=[],f=u=>5*t*c*(.2969*Math.sqrt(u)-.126*u-.3516*u*u+.2843*u*u*u-.1036*u*u*u*u);
 for(let i=0;i<=2*n;i++){const k=i<=n?1-i/n:(i-n)/n,u=1-Math.cos(k*PI/2);r.push(new V(x,y+(i<=n?1:-1)*f(u),le-c*u))}return r}
function panel(x0,x1,c0,c1,th){const s=new T.Shape();s.moveTo(x0,0);s.lineTo(x1,0);s.lineTo(x1,c1);s.lineTo(x0,c0);return new T.ExtrudeGeometry(s,{depth:th,bevelEnabled:false}).rotateX(-PI/2).translate(0,-th/2,0)}
const decal=(w,h,draw)=>{const c=document.createElement('canvas');c.width=256;c.height=Math.round(256*h/w);draw(c.getContext('2d'),c.width,c.height);return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:new T.CanvasTexture(c),transparent:true,polygonOffset:true,polygonOffsetFactor:-3,side:T.DoubleSide}))};
// Fuselage
const FS=[[5.6,.06,.12,-.14],[5.45,.32,.36,-.3],[5.15,.52,.58,-.44],[4.6,.66,.74,-.52],[3.9,.72,.8,-.56],[3,.7,.76,-.56],[2.2,.6,.6,-.54],[1.2,.52,.48,-.5],[0,.5,.46,-.48],[-1.2,.52,.5,-.44],[-2.2,.6,.62,-.36],[-3.2,.66,.7,-.26],[-4.2,.62,.68,-.14],[-5,.46,.52,-.02],[-5.45,.34,.4,.04]];
const cA=new T.CatmullRomCurve3(FS.map(s=>new V(s[0],s[1],s[2])),false,'catmullrom',.5),cB=new T.CatmullRomCurve3(FS.map(s=>new V(s[0],s[3],0)),false,'catmullrom',.5);
const FUS=grp('Fuselage');
{const N=100,M=32,R=[],C=[],dk=new T.Color(0x3a3f45),lt=new T.Color(0xffffff),k=new T.Color();
 for(let i=0;i<=N;i++){const a=cA.getPoint(i/N),b=cB.getPoint(i/N),z=a.x,w=a.y,yt=a.z,yb=b.y,mid=(yt+yb)/2,hh=Math.max(.001,(yt-yb)/2),ring=[];
  for(let j=0;j<=M;j++){const th=j/M*TAU,sx=Math.sin(th),sy=-Math.cos(th),px=w*Math.sign(sx)*Math.pow(Math.abs(sx),.75),py=mid+hh*Math.sign(sy)*Math.pow(Math.abs(sy),.75);
   ring.push(new V(px,py,z));k.copy(dk).lerp(lt,sm(.2,.34,(py-yb)/(2*hh)));C.push(k.r,k.g,k.b)}R.push(ring)}
 add(loft(R,C),PA,0,0,0,FUS,'FuselageSkin')}
// Wings: separate left/right halves, tapered, low dihedral
const WS=s=>{const a=Math.abs(s)/10;return{le:.6-.55*a,c:1.95-1.15*a,t:.12-.04*a,y:-.22+.025*Math.abs(s)}};
const LW=grp('LeftWing'),RW=grp('RightWing');
[[1,LW],[-1,RW]].forEach(q=>{const sd=q[0],P=q[1],R=[];for(let i=0;i<=17;i++){const s=sd*10*i/17,w=WS(s);R.push(foil(s,w.le,w.c,w.t,w.y))}R.push(cap(R[R.length-1]));add(loft(R),PW,0,0,0,P,'WingSkin');
 add(new T.SphereGeometry(1,16,12),PW,sd*.5,-.22,-.4,P,'WingRootFairing').scale.set(.55,.16,1.25);   // blends the wing root into the fuselage side
 add(new T.SphereGeometry(1,8,6),MT.dk,sd*.95,-.12,.55,P,'RootAntenna').scale.set(.04,.04,.14);
 for(let s=1.5;s<=9.2;s+=1.5){const w=WS(s*sd);const m=new T.Mesh(new T.SphereGeometry(.03,6,5),new T.MeshBasicMaterial({color:0xff2a2a}));m.position.set(s*sd,w.y+.48*w.t*w.c+.012,w.le-.4*w.c);P.add(m)}});
function ctrl(sd,s0,s1,fr,P,name){const m=WS((s0+s1)/2),zh=m.le-fr*m.c,g=grp(name+'Mount',P),p=grp(name,g),e0=WS(s0),e1=WS(s1);g.position.y=-.22;g.rotation.z=sd*.025;p.position.z=zh;
 add(panel(sd*s0,sd*s1,zh-(e0.le-e0.c)+.015,zh-(e1.le-e1.c)+.015,.05),PD,0,0,0,p,name+'Panel');
 add(panel(sd*s0,sd*s1,.02,.02,.075),MT.dk,0,0,zh,g,name+'HingeLine');   // dark hinge seam
 [s0,s1].forEach(s=>{const w=WS(s);add(new T.SphereGeometry(1,10,8),MT.dk,sd*s,w.y-.07,zh-.05,P,name+'Fairing').scale.set(.06,.06,.3)});return p}
const ail=[ctrl(-1,6.4,9.6,.76,RW,'RightAileron'),ctrl(1,6.4,9.6,.76,LW,'LeftAileron')],flp=[ctrl(-1,1,6,.74,RW,'RightFlap'),ctrl(1,1,6,.74,LW,'LeftFlap')];
// Tail assembly: two surfaces (inverted V by default) with ruddervators
const TAIL=grp('TailAssembly'),vt=[],TL=1.9;let vtg0;
[-1,1].forEach(sd=>{const g=grp(sd>0?'LeftTailSurface':'RightTailSurface',TAIL);g.position.set(sd*.28,.28,-4);g.rotation.z=sd*TAIL_DIHEDRAL;if(!vtg0)vtg0=g;
 const R=[];for(let i=0;i<=8;i++){const u=i/8*TL,q=u/TL;R.push(foil(sd*u,-.55*q,1.45-.8*q,.075,0,10))}R.unshift(cap(R[0]));R.push(cap(R[R.length-1]));add(loft(R),PW,0,0,0,g,'TailSkin');
 const p=grp('Ruddervator',g);p.position.z=-.96;add(panel(sd*.25,sd*(TL-.12),.475,.265,.05),PD,0,0,0,p,'RuddervatorPanel');vt.push({p,s:sd});
});
// The name on both sides
[-1,1].forEach(sd=>{const m=decal(1.7,.26,(c,w,h)=>{c.fillStyle='#2a2f35';c.font='700 '+Math.round(h*.86)+'px "Barlow Condensed",sans-serif';c.textAlign='center';c.textBaseline='middle';c.letterSpacing='5px';c.fillText(name,w/2,h*.54)});m.name='Name';m.position.set(sd*.56,.12,-1.3);m.rotation.y=sd*PI/2;FUS.add(m)});
// Propulsion: engine pod details + pusher propeller
const PROP=grp('Propulsion'),ENG=grp('Engine',PROP);
const intake=grp('AirScoop',ENG);intake.position.set(0,.78,-2.8);
add(new T.SphereGeometry(1,24,16),PW,0,0,-.15,intake,'ScoopHump').scale.set(.38,.3,.75);
add(new T.CylinderGeometry(.17,.17,.2,18).rotateX(PI/2),MT.bk,0,0,.52,intake,'ScoopInlet').scale.y=.8;add(new T.TorusGeometry(.17,.03,8,20),PW,0,0,.62,intake,'ScoopLip').scale.y=.8;
[-1,1].forEach(sd=>{const e=add(new T.CylinderGeometry(.07,.09,.28,12,1,true).rotateX(PI/2),MT.dk,sd*.3,.05,-4.75,ENG,'ExhaustNozzle');e.rotation.y=-sd*.25});
const prop=grp('PropellerPivot',PROP);prop.position.set(0,.22,-5.55);
add(new T.LatheGeometry([[0,-.8],[.1,-.73],[.22,-.56],[.31,-.3],[.34,0],[.34,.03]].map(p=>new T.Vector2(p[0],p[1])),28).rotateX(PI/2),mat(0xe4e8eb,.12,.95),0,0,0,prop,'PropellerHub');
const BLD=grp('BladeComponents',prop);BLD.position.z=-.2;
{const s=new T.Shape();[[-.1,0],[.1,0],[.07,.5],[.05,1.05],[0,1.16],[-.05,1.05],[-.07,.5]].forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));
 const bg=new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:false}).translate(0,.2,-.015),tipG=new T.BoxGeometry(.13,.14,.034),tipM=std(0xf2b705,.5,.1);
 for(let i=0;i<4;i++){const a=grp('Blade'+(i+1),BLD);a.rotation.z=i*PI/2;const b=grp('Pitch',a);b.rotation.y=.45;add(bg,MT.bk,0,0,0,b);add(tipG,tipM,0,1.08,0,b)}}
const disc=add(new T.CircleGeometry(1.2,32),new T.MeshBasicMaterial({color:0x222222,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false}),0,0,0,BLD,'BladeDisc');disc.castShadow=false;
// Sensor assembly
const SEN=grp('SensorAssembly'),turP=grp('TurretPivot',SEN);turP.position.set(0,-.72,3.7);const turT=grp('TurretHousing',turP);
add(new T.CylinderGeometry(.22,.26,.22,16),PD,0,.2,0,turP,'TurretMount');add(new T.SphereGeometry(.32,24,16),mat(0x5b6168,.4,.5),0,-.02,0,turT,'TurretShell');
add(new T.CircleGeometry(.15,6),mat(0xffffff,.15,.5,{map:HX}),0,-.02,.33,turT,'OpticalAperture');add(new T.TorusGeometry(.155,.02,8,22),MT.mt,0,-.02,.325,turT,'ApertureRing');
[[.15,.15],[-.12,.17],[.0,-.2]].forEach(q=>add(new T.CylinderGeometry(.05,.05,.06,12).rotateX(PI/2),MT.gl,q[0],q[1],.27,turT,'SecondaryWindow'));
// Nose/spine fittings
const satc=grp('SatcomDome');satc.position.set(0,.8,4);
add(new T.SphereGeometry(.1,12,8),PW,0,.5,2.1,FUS,'BallAntenna').scale.y=.8;add(new T.BoxGeometry(.03,.4,.4),PW,0,.68,1.4,FUS,'BladeAntenna').rotation.x=.35;add(new T.BoxGeometry(.03,.035,.7),PW,0,.87,1.35,FUS,'AntennaBar');
add(new T.CylinderGeometry(.012,.012,1,6).rotateX(PI/2),MT.mt,-.08,-.1,6.05,FUS,'PitotBoom');
for(let z=1.4;z>-1.6;z-=.4)[-.15,.15].forEach(x=>{const m=new T.Mesh(new T.SphereGeometry(.025,6,5),new T.MeshBasicMaterial({color:0xffffff}));m.position.set(x,.5,z);FUS.add(m)});
// Landing gear
const LG=grp('LandingGear');
const leg=(x,z,dx,r,w,P,name)=>{const g=grp(name,P);g.position.set(x,-.48,z);const dy=-(.99-r),L=Math.hypot(dx,dy);
 add(new T.CylinderGeometry(.05,.04,L,10),MT.mt,dx/2,dy/2,0,g,'Strut').rotation.z=Math.atan2(-dx/L,dy/L);add(new T.CylinderGeometry(.075,.075,.3,10),MT.dk,dx*.15,dy*.15,0,g,'Shock');
 const wh=grp('Wheel',g);wh.position.set(dx,dy,0);add(G('tire'+r,()=>new T.CylinderGeometry(r,r,w,20).rotateZ(PI/2)),MT.bk,0,0,0,wh,'Tire');add(G('hub'+r,()=>new T.CylinderGeometry(r*.5,r*.5,w+.02,12).rotateZ(PI/2)),MT.mt,0,0,0,wh,'Hub');return g};
const nose=leg(0,3,0,.23,.1,LG,'NoseGear'),mains=[leg(-.4,-.5,-.75,.26,.14,LG,'RightMainGear'),leg(.4,-.5,.75,.26,.14,LG,'LeftMainGear')];
// Stores (loadout parts attached to the station anchors below)
function store(t){const g=new T.Group();
 if(t==='M'){const r=.09;g.name='Missile';add(G('mB',()=>new T.CylinderGeometry(r,r,1.35,14).rotateX(PI/2)),MT.ol,0,0,0,g);add(G('mD',()=>new T.SphereGeometry(r*.97,14,10)),mat(0x1b2330,.15,.7),0,0,.68,g).scale.z=.9;
  add(G('mN',()=>new T.CylinderGeometry(r*.85,r*.7,.3,12).rotateX(PI/2)),MT.dk,0,0,-.78,g);add(G('mY',()=>new T.CylinderGeometry(r*1.03,r*1.03,.06,14).rotateX(PI/2)),MT.yl,0,0,.15,g);add(G('mR',()=>new T.BoxGeometry(.14,.1,1.5)),MT.dk,0,r+.06,0,g);
  for(let i=0;i<4;i++){const f=new T.Group();f.rotation.z=i*PI/2+PI/4;g.add(f);add(G('mF1',()=>new T.BoxGeometry(.012,.2,.3)),MT.dk,0,r+.06,-.62,f);add(G('mF2',()=>new T.BoxGeometry(.012,.14,.22)),MT.dk,0,r+.03,.3,f)}}
 else if(t==='B'){g.name='GuidedBomb';add(G('bB',()=>new T.LatheGeometry([[0,-1.25],[.07,-1.22],[.13,-1.05],[.135,.5],[.125,.8],[.085,1.05],[.04,1.2],[0,1.24]].map(p=>new T.Vector2(p[0],p[1])),18).rotateX(PI/2)),MT.bl,0,0,0,g);
  add(G('bY',()=>new T.CylinderGeometry(.138,.138,.1,18).rotateX(PI/2)),MT.yl,0,0,.1,g);add(G('bK',()=>new T.CylinderGeometry(.1,.14,.3,16).rotateX(PI/2)),MT.dk,0,0,.72,g);
  for(let i=0;i<4;i++){const f=new T.Group();f.rotation.z=i*PI/2+PI/4;g.add(f);add(G('bF1',()=>new T.BoxGeometry(.015,.36,.5)),PW,0,.2,-.95,f);add(G('bF2',()=>new T.BoxGeometry(.012,.22,.22)),PW,0,.16,.85,f)}}
 else{g.name='FuelTank';add(G('tk',()=>new T.SphereGeometry(1,24,16)),PW,0,0,0,g).scale.set(.32,.3,1.05)}
 return g}
// Weapon stations: empty named anchors (Station_L1..L4 / Station_R1..R4, inboard to outboard) + pylons, then the loadout
const WST=grp('WeaponStations'),LST=grp('LeftStations',WST),RST=grp('RightStations',WST),LOAD=['T','B','M','M'],XS=[2.1,3.5,4.9,6.4],hp=[];
[[1,LST,'L'],[-1,RST,'R']].forEach(q=>XS.forEach((ax,i)=>{const sd=q[0],x=sd*ax,t=LOAD[i],w=WS(x),lz=w.le-.4*w.c,h=t==='T'?.42:.3;
 add(new T.BoxGeometry(.07,h,1.15),PD,x,w.y-h/2+.04,lz,q[1],'Pylon_'+q[2]+(i+1));
 const a=grp('Station_'+q[2]+(i+1),q[1]);a.position.set(x,w.y-h+.04,lz);const o=store(t),off=t==='B'?.115:t==='T'?.28:.07;o.position.set(0,-off,0);a.add(o);
 hp.push({o,t,on:true,p:o.position.clone(),a})}));
// Navigation lights
const LGT=grp('Lights'),bl=(c,x,y,z,s)=>{const m=new T.Mesh(new T.SphereGeometry(s||.06,8,6),new T.MeshBasicMaterial({color:c}));m.position.set(x,y,z);LGT.add(m);return m};
const wt=WS(10),navs=[bl(0x22ff55,-9.95,wt.y,wt.le-.3*wt.c),bl(0xff2a2a,9.95,wt.y,wt.le-.3*wt.c),bl(0xffffff,0,.3,-5.4)],bcn=bl(0xff3030,0,.52,-.8,.08);
return{ac,ail,flp,vt,prop,BLD,disc,turP,turT,LG,WST,hp,store,navs,bcn,ENV:ENV};
}
