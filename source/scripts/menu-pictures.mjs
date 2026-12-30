// Takes the pictures for the Places menu from the running site (npm run preview): node scripts/menu-pictures.mjs night <folder> [places]
// Needs playwright-core and Chrome. Save the results as src/menu/<place>.webp, 640 wide.
import { chromium } from 'playwright-core'; import fs from 'node:fs';
const [,,mode,dir,only,base='http://localhost:4321']=process.argv; fs.mkdirSync(dir,{recursive:true});
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await (await b.newContext({viewport:{width:640,height:400}})).newPage(); p.setDefaultTimeout(60000); p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{sessionStorage.setItem('city-anyway','yes');const D=Date,off=D.UTC(2027,6,14,14)-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+off)}static now(){return D.now()+off}};});
await p.goto(base+'/#x'); await p.waitForFunction(()=>window.__city); await p.evaluate(()=>document.getElementById('skip')?.click()); await p.waitForTimeout(6000);
await p.addStyleTag({content:'body>*:not(.stage){visibility:hidden!important}.stage *:not(canvas){visibility:hidden!important}canvas{visibility:visible!important}.whole-city{display:none!important}.shade{display:none!important}'});
await p.evaluate(m=>{__city.setTime(m)},mode); await p.waitForTimeout(3500);
const ids=await p.evaluate(()=>[...__city.buildings.keys()]);
for(const id of ids.filter(i=>!only||only.split(',').includes(i))){
 await p.evaluate(id=>new Promise(r=>{const c=__city,b=c.buildings.get(id);c.flight=null;const v=c.view(b);const T={station:[.7,-.18],'coffee-shop':[.62,-1],museum:[.62,1.1],lab:[.55,-.75],'clock-tower':[.62,.25],harbour:[.75,.2],'signal-tower':[.6,.2],airport:[.72,0],offices:[.6,.2],home:[.66,0],'night-market':[.5,0],'basketball-court':[.7,.2],'banyan-park':[.6,.2],school:[.85,0],university:[.75,.1],cinema:[.72,.1]}[id]||[.7,0];const o=v.position.clone().sub(v.target);o.applyAxisAngle({x:0,y:1,z:0},T[1]).multiplyScalar(T[0]);o.y*=.8;v.position.copy(v.target).add(o);c.controls.minDistance=1;c.controls.maxDistance=900;if(id==='clock-tower'){const T=b.group.position.clone();T.y=12.6;v.target.copy(T);v.position.copy(T).add(T.clone().set(9,4.5,19).applyAxisAngle({x:0,y:1,z:0},b.group.rotation.y))}if(id==='station'){v.target.y+=1.1;v.position.y+=.4}const go=n=>{c.flight=null;c.camera.fov=c.lens;c.camera.position.copy(v.position);c.controls.target.copy(v.target);n?requestAnimationFrame(()=>go(n-1)):r()};go(4)}),id);
 await p.screenshot({path:`${dir}/${id}.png`});
}
console.log(mode,ids.length); await b.close();
