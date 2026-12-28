import{c as e,i as t,l as n,n as r,o as i,r as a,s as o}from"./words.Bn2bAaZz.js";async function s(e,t,n){try{let r=n instanceof Blob,i=await fetch(`/api/desk/${t}`,{method:e,...n?{headers:r?{}:{"Content-Type":`application/json`},body:r?n:JSON.stringify(n)}:{},signal:AbortSignal.timeout(r?9e4:25e3)}),a=await i.json();return i.ok?{ok:!0,status:i.status,data:a}:{ok:!1,status:i.status,error:a.error??`broken`,data:a}}catch{return{ok:!1,status:0,error:`offline`,data:{}}}}var ee={code:()=>s(`POST`,`code`),enter:e=>s(`POST`,`enter`,{code:e}),leave:e=>s(`POST`,`leave`,{everywhere:e}),list:()=>s(`GET`,`articles`),open:e=>s(`GET`,`articles/${e}`),save:(e,t,n)=>s(`PUT`,`articles/${e}`,{rev:t,...n}),publish:(e,t,n)=>s(`POST`,`articles/${e}/publish`,{rev:t,...n}),takeBack:(e,t)=>s(`POST`,`articles/${e}/take-back`,{rev:t}),bin:e=>s(`DELETE`,`articles/${e}`),picture:e=>s(`POST`,`pictures`,e),at:e=>`/daily/pictures/${e}`};async function c(e,t,n){let r=`"Libre Franklin Variable", "Franklin Gothic Medium", sans-serif`,i=`"Source Serif 4 Variable", Georgia, serif`;await Promise.all([document.fonts.load(`700 90px UnifrakturCook`),document.fonts.load(`700 90px ${r}`),document.fonts.load(`700 90px ${i}`)]).catch(()=>null);let a=e.getContext(`2d`),[s,ee]=[1200,630];a.fillStyle=`#f2f3ef`,a.fillRect(0,0,s,ee),a.fillStyle=`#14181a`,a.textAlign=`center`,a.textBaseline=`alphabetic`,a.font=`700 84px UnifrakturCook, serif`,a.fillText(`The Daily Sahan`,s/2,92),a.fillRect(48,118,s-96,5),a.fillRect(48,127,s-96,1.5);let c=s-96;if(n){let e=new Image;if(e.src=n,await e.decode().then(()=>!0,()=>!1)){let[t,n]=[500,430],r=Math.max(t/e.naturalWidth,n/e.naturalHeight),[i,o]=[t/r,n/r];a.drawImage(e,(e.naturalWidth-i)/2,(e.naturalHeight-o)*.25,i,o,s-48-t,152,t,n),c-=t+36}}a.textAlign=`left`,a.fillStyle=`#b3192a`,a.font=`700 30px ${r}`,a.fillText(o(t.section),48,184),a.fillStyle=`#14181a`;let l=[],u=104;for(;u>34;u-=4){a.font=`700 ${u}px ${i}`,l=[``];for(let e of t.title.trim().split(/\s+/)){let t=`${l.at(-1)} ${e}`.trim();a.measureText(t).width<=c?l[l.length-1]=t:l.push(e)}if(l.length*u*1.04<=330&&l.every(e=>a.measureText(e).width<=c))break}l.forEach((e,t)=>a.fillText(e,48,200+u*.9+t*u*1.04,c)),a.fillStyle=`#4d5557`,a.font=`500 26px ${r}`,a.fillText(`By Sahan Pramuditha`,48,578)}var l={news:`## What happened



## What it means for you



## What to do

1. 
2. 
3. 

## Where I read it

- [The name of the page](https://)
`,learned:`## What I wanted to know



## What I found out



## An example



## Where I’ll use it

`,built:`## What it does



## Why I made it



## The hard part



## What I would do differently

`,fixed:`## What went wrong



## What I tried first



## What solved it

\`\`\`

\`\`\`

## How to avoid it

`,"cyber-security":`## What can happen



## How it works



## How to protect yourself

1. 
2. 
3. 
`},u=e=>document.getElementById(e),[d,f,p,m]=[u(`title`),u(`line`),u(`words`),u(`alt`)],te=[`sign-in`,`list`,`editor`],ne=[`title`,`line`,`section`,`cover`,`alt`,`words`],h=ee,g={articles:[],readers:0,waiting:0},_=e=>te.forEach(t=>u(t).hidden=t!==e),v=e=>new Intl.DateTimeFormat(`en-GB`,{timeZone:`Asia/Colombo`,day:`numeric`,month:`short`,year:`numeric`}).format(e),y={get:e=>{try{return JSON.parse(localStorage.getItem(e)??`null`)}catch{return null}},set:(e,t)=>{try{return t===null?localStorage.removeItem(e):localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}},re={offline:`You seem to be offline.`,wait:`Please wait a minute and try again.`,not_configured:`Email is not set up on this copy of the site.`,not_sent:`The code couldn’t be sent. Please try again.`,wrong:`That code doesn’t match.`,expired:`That code has run out. Ask for a new one.`,too_large:`That picture is too large.`,not_a_picture:`That file is not a picture I can use.`},b=e=>re[e]??`That didn’t work. Please try again.`;function x(e=``){_(`sign-in`),u(`code-ask`).hidden=!1,u(`code-enter`).hidden=!0,u(`sign-says`).textContent=e}async function S(){let e=u(`code-ask`).querySelector(`button`);e.disabled=!0,u(`sign-says`).textContent=`Sending…`;let t=await h.code();e.disabled=!1,u(`sign-says`).textContent=t.ok?`Sent. It works for ten minutes.`:b(t.error),t.ok&&(u(`code-ask`).hidden=!0,u(`code-enter`).hidden=!1,u(`code`).value=``,u(`code`).focus())}u(`code-ask`).addEventListener(`submit`,e=>(e.preventDefault(),void S())),u(`code-again`).addEventListener(`click`,()=>void S()),u(`code-enter`).addEventListener(`submit`,async e=>{e.preventDefault();let t=u(`code`).value.replace(/\D/g,``);if(t.length!==8)return void(u(`sign-says`).textContent=`The code has eight numbers.`);u(`sign-says`).textContent=`Opening…`;let n=await h.enter(t);if(!n.ok)return void(u(`sign-says`).textContent=b(n.error));u(`sign-says`).textContent=``,await et()});for(let[e,t]of[[`sign-out`,!1],[`sign-out-all`,!0]])u(e).addEventListener(`click`,async()=>{let e=await h.leave(t);e.ok?x(t?`Signed out on every device.`:`Signed out.`):u(`list-says`).textContent=b(e.error)});async function C(e=``){location.hash.startsWith(`#write-`)&&history.replaceState(null,``,location.pathname);let t=await h.list();if(!t.ok&&t.status===401)return x();t.ok&&(g=t.data),_(`list`),document.title=`Writing desk | The Daily Sahan`,u(`list-says`).textContent=t.ok?e:b(t.error);let n=u(`articles`);n.replaceChildren();let r=(e,t,r)=>{let i=document.createElement(`section`);i.className=`pile`,i.innerHTML=`<h2>${e}</h2>${t.length?``:`<p>${r}</p>`}<ul></ul>`;for(let e of t)i.querySelector(`ul`).append(ie(e));n.append(i)};r(`Drafts`,g.articles.filter(e=>!e.out),`Nothing waiting. A new article starts here as a draft, and nobody sees it until you publish.`),r(`Published`,g.articles.filter(e=>e.out).sort((e,t)=>t.published-e.published),`Nothing is out yet.`),u(`readers`).textContent=`${g.readers===1?`One person gets`:`${g.readers||`No`} people get`} the paper by email${g.readers?``:` yet`}.${g.waiting?` ${g.waiting} ${g.waiting===1?`email is`:`emails are`} still on the way.`:``}`}function ie(e){let t=document.createElement(`li`);return t.innerHTML=`<button type="button" class="item"><b>${i(e.title||`Without a headline`)}</b><span>${i(e.line||e.gist||`Still empty`)}</span><small>${[e.section&&o(e.section),e.out?`Out since ${v(e.published)}`:`Changed ${v(e.changed)}`,e.newer?`Has changes that are not out yet`:``].filter(Boolean).join(`. `)}</small></button><div class="item-do">${e.out?`<a href="${$.article(e.slug)}">Read</a><button type="button" class="plain" data-do="back">Take back</button>`:`<button type="button" class="plain" data-do="bin">Delete</button>`}</div>`,t.querySelector(`.item`).addEventListener(`click`,()=>void I(e.id)),t.querySelector(`[data-do]`).addEventListener(`click`,async()=>{let t=e.title||`this draft`;if(!await ae(e.out?`Take back “${t}”?`:`Delete “${t}”?`,e.out?`It leaves the site and becomes a draft again. Its link stops working until you publish it again.`:`It’s gone for good.`,e.out?`Take it back`:`Delete it`))return;let n=await(e.out?h.takeBack(e.id,e.rev):h.bin(e.id));n.ok&&!e.out&&y.set(`desk-${e.id}`,null),await C(n.ok?e.out?`It’s a draft again.`:`Deleted.`:b(n.error))}),t}function ae(e,t,n){let r=u(`sure`);return u(`sure-title`).textContent=e,u(`sure-words`).textContent=t,u(`sure-yes`).textContent=n,r.returnValue=``,r.showModal(),new Promise(e=>r.addEventListener(`close`,()=>e(r.returnValue===`yes`),{once:!0}))}u(`new`).addEventListener(`click`,()=>void se());var w=null,T=``,E=0,D=null,O=null,oe=()=>document.querySelector(`[name="section"]:checked`)?.value??``,k=()=>({title:d.value.replace(/\s*\n\s*/g,` `),line:f.value.replace(/\s*\n\s*/g,` `),section:oe(),cover:T,alt:m.value,words:p.value}),A=(e,t)=>ne.every(n=>e[n]===t[n]),j=e=>{let t=scrollY;e.style.height=`auto`,e.style.height=`${e.scrollHeight+2}px`,scrollTo({top:t,behavior:`instant`})};function M(e){[d.value,f.value,p.value,m.value]=[e.title,e.line,e.words,e.alt],document.querySelectorAll(`[name="section"]`).forEach(t=>t.checked=t.value===e.section),N(e.cover),[d,f,p].forEach(j),P()}function N(e){T=e;let t=u(`cover-picture`);t.hidden=u(`cover-remove`).hidden=u(`cover-alt`).hidden=!e,e&&(t.src=h.at(e)),u(`cover-add`).textContent=e?`Choose another`:`Add a cover picture`}function P(){let e=r(p.value);u(`counted`).textContent=e?`${e} ${e===1?`word`:`words`}, ${a(p.value)} min`:``,u(`start`).hidden=!!p.value.trim()}var F=e=>u(`saved`).textContent=e;async function se(){L({id:[...crypto.getRandomValues(new Uint8Array(8))].map(e=>e.toString(16).padStart(2,`0`)).join(``),slug:null,rev:0,title:``,line:``,section:``,cover:``,alt:``,words:``,changed:Date.now(),out:!1,published:null,mailed:null,newer:!1}),d.focus()}async function I(e){let t=await h.open(e),n=y.get(`desk-${e}`);if(!t.ok)return t.status===401?x():t.error===`gone`&&n?.rev===0?function(e,t){L({id:e,slug:null,rev:0,...t,changed:Date.now(),out:!1,published:null,mailed:null,newer:!1}),B(!0)}(e,n.draft):C(t.error===`gone`?`That article is gone.`:b(t.error));if(L(t.data.article),!n||A(n.draft,t.data.article))return void y.set(`desk-${e}`,null);if(M(n.draft),n.rev===t.data.article.rev)return void B();w={...t.data.article,rev:n.rev},V(t.data.article)}function L(e){w=e,O=null,u(`conflict`).hidden=!0,_(`editor`),X(!1),M(e),R(),F(e.rev?`Saved`:``),history.replaceState(null,``,`#write-${e.id}`),document.title=`${e.title||`New article`} | Writing desk`,scrollTo(0,0)}var R=()=>u(`to-publish`).textContent=w?.out?`Update`:`Publish`;function z(){if(!w)return;P();let e=k();y.set(`desk-${w.id}`,{rev:w.rev,draft:e}),O||(F(`Not saved yet`),clearTimeout(E),E=window.setTimeout(()=>void B(),1500))}async function B(e=!1){if(clearTimeout(E),D)return await D,B(e);let t=w;if(!t||O)return!1;let n=k();if(!e&&(A(n,t)||!t.rev&&!n.title.trim()&&!n.words.trim()))return y.set(`desk-${t.id}`,null),F(t.rev?`Saved`:``),!0;F(`Saving…`),D=(async()=>{let e=await h.save(t.id,t.rev,n);return w?.id===t.id?e.ok?(w=e.data.article,A(k(),n)?(y.set(`desk-${t.id}`,null),F(`Saved`)):z(),!0):(e.error===`conflict`?V(e.data.article):e.status===401?F(`Signed out. Your words are kept on this device. Sign in on this page again to save them.`):(F(`Kept on this device. Trying again soon`),E=window.setTimeout(()=>void B(),12e3)),!1):e.ok})();let r=await D;return D=null,r}function V(e){O=e,u(`conflict`).hidden=!1,F(`Not saved`)}u(`take-theirs`).addEventListener(`click`,()=>{y.set(`desk-${O.id}`,null),L(O)}),u(`keep-mine`).addEventListener(`click`,()=>{w={...O},O=null,u(`conflict`).hidden=!0,R(),B(!0)}),[d,f,p].forEach(e=>e.addEventListener(`input`,()=>(j(e),z()))),[d,f].forEach((e,t)=>e.addEventListener(`keydown`,e=>{e.key!==`Enter`||e.isComposing||(e.preventDefault(),[f,p][t].focus())})),m.addEventListener(`input`,z),document.querySelectorAll(`[name="section"]`).forEach(e=>e.addEventListener(`change`,z)),u(`write`).addEventListener(`submit`,e=>e.preventDefault()),addEventListener(`resize`,()=>[d,f,p].forEach(j)),addEventListener(`online`,()=>void B()),document.addEventListener(`visibilitychange`,()=>document.hidden&&void B()),u(`back`).addEventListener(`click`,async()=>{await B(),w=null,await C()});function H(e,t=p.selectionStart,n=p.selectionEnd){p.focus(),p.setSelectionRange(t,n),document.execCommand(`insertText`,!1,e)||(p.setRangeText(e,t,n,`end`),p.dispatchEvent(new Event(`input`)))}function U(e,t){let[n,r]=[p.selectionStart,p.selectionEnd],i=p.value.slice(n,r)||t;H(`${e}${i}${e}`),p.setSelectionRange(n+e.length,n+e.length+i.length)}function W(e){let t=p.value.lastIndexOf(`
`,p.selectionStart-1)+1,n=p.value.indexOf(`
`,p.selectionEnd),r=n<0?p.value.length:n,i=p.value.slice(t,r).split(`
`),a=i.every(t=>t.startsWith(e));H(i.map(t=>a?t.slice(e.length):e+t).join(`
`),t,r)}function G(e){let t=p.value.slice(0,p.selectionStart),n=p.value.slice(p.selectionEnd);H(`${t?t.endsWith(`

`)?``:t.endsWith(`
`)?`
`:`

`:``}${e}${n.startsWith(`

`)?``:n.startsWith(`
`)?`
`:`

`}`)}var K={heading:()=>W(`## `),bold:()=>U(`**`,`bold words`),italic:()=>U(`*`,`words`),list:()=>W(`- `),quote:()=>W(`> `),code(){let e=p.value.slice(p.selectionStart,p.selectionEnd);if(e&&!e.includes(`
`))return U("`",``);let t=p.selectionStart;G(`\`\`\`
${e||`your code`}
\`\`\``);let n=p.value.indexOf("```\n",Math.max(0,t-1))+4;p.setSelectionRange(n,n+(e||`your code`).length)},link(){let[e,t]=[p.selectionStart,p.selectionEnd],n=p.value.slice(e,t),r=/^https?:\/\/\S+$/.test(n),[i,a]=r?[`words`,n]:[n||`words`,`https://`];H(`[${i}](${a})`),r?p.setSelectionRange(e+1,e+1+i.length):p.setSelectionRange(e+i.length+3,e+i.length+3+a.length)},picture:()=>ce(`words`)};document.querySelectorAll(`[data-tool]`).forEach(e=>{e.addEventListener(`pointerdown`,e=>e.preventDefault()),e.addEventListener(`click`,()=>K[e.dataset.tool]())}),p.addEventListener(`keydown`,e=>{if(!(e.ctrlKey||e.metaKey)||e.altKey||e.shiftKey)return;let t={b:`bold`,i:`italic`,k:`link`}[e.key.toLowerCase()];t&&(e.preventDefault(),K[t]())}),addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`s`&&w&&(e.preventDefault(),B())}),u(`questions`).addEventListener(`click`,()=>{H(l[oe()||`learned`],0,0);let e=p.value.indexOf(`

`)+2;p.setSelectionRange(e,e)});var q=`words`,J=u(`file`);function ce(e){q=e,J.value=``,J.click()}async function le(e){let t=URL.createObjectURL(e);try{let e=new Image;e.src=t,await e.decode();let n=document.createElement(`canvas`);for(let t of[1800,1400,1e3]){let r=Math.min(1,t/Math.max(e.naturalWidth,e.naturalHeight));n.width=Math.max(1,Math.round(e.naturalWidth*r)),n.height=Math.max(1,Math.round(e.naturalHeight*r));let i=n.getContext(`2d`);i.fillStyle=`#ffffff`,i.fillRect(0,0,n.width,n.height),i.drawImage(e,0,0,n.width,n.height);let a=await ue(n,.86);if(a&&a.size<12e5)return a}}catch{}finally{URL.revokeObjectURL(t)}return null}var ue=(e,t)=>new Promise(n=>e.toBlob(n,`image/jpeg`,t));async function Y(e,t=q){let n=w?.id;F(`Adding the picture…`);let r=await le(e),i=r?await h.picture(r):{ok:!1,status:0,error:`not_a_picture`,data:{}};if(w?.id===n){if(!i.ok)return F(b(i.error));if(t===`cover`)N(i.data.name),m.value=``,m.focus(),z();else{let e=p.selectionStart;G(`![What the picture shows](/daily/pictures/${i.data.name})`);let t=p.value.indexOf(`![What the picture shows]`,Math.max(0,e-2))+2;p.setSelectionRange(t,t+22)}}}J.addEventListener(`change`,()=>J.files?.[0]&&void Y(J.files[0])),u(`cover-add`).addEventListener(`click`,()=>ce(`cover`)),u(`cover-remove`).addEventListener(`click`,()=>(N(``),m.value=``,z())),p.addEventListener(`paste`,e=>{let t=[...e.clipboardData?.files??[]].find(e=>e.type.startsWith(`image/`));t&&(e.preventDefault(),Y(t,`words`))}),p.addEventListener(`dragover`,e=>e.dataTransfer?.types.includes(`Files`)&&e.preventDefault()),p.addEventListener(`drop`,e=>{let t=[...e.dataTransfer?.files??[]].find(e=>e.type.startsWith(`image/`));t&&(e.preventDefault(),Y(t,`words`))});var de=e=>e.replace(/\/daily\/pictures\/([\w-]+\.\w+)/g,(e,t)=>h.at(t));function X(e){if(u(`look`).hidden=!e,u(`write`).hidden=e,u(`view-write`).setAttribute(`aria-pressed`,String(!e)),u(`view-look`).setAttribute(`aria-pressed`,String(e)),!e)return[d,f,p].forEach(j);let t=k();u(`look`).innerHTML=`<article class="article"><header class="article-head"><p class="story-of">${i(o(t.section)||`No section yet`)}</p><h1>${i(t.title||`No headline yet`)}</h1><p class="article-line">${i(t.line)}</p></header>${t.cover?`<img class="article-cover" src="${i(h.at(t.cover))}" alt="${i(t.alt)}">`:``}<div class="text">${de(n(t.words))}</div></article>`,scrollTo(0,0)}u(`view-write`).addEventListener(`click`,()=>X(!1)),u(`view-look`).addEventListener(`click`,()=>X(!0));var Z=u(`publish`),Q=u(`publish-go`);u(`to-publish`).addEventListener(`click`,async()=>{let n=k(),r=t(n);if(r)return X(!1),F(r),(r.includes(`headline`)?d:r.includes(`section`)?document.querySelector(`[name="section"]`):p).focus();if(!await B()||!w)return;let i=await h.list();i.ok&&(g=i.data),u(`publish-form`).hidden=!1,u(`published`).hidden=!0,u(`publish-title`).textContent=w.out?`Print the changes?`:`Ready to print?`,u(`publish-address`).textContent=`Its address: ${location.host||`sahanpramuditha.com`}/daily/${w.slug??e(n.title)}/`,u(`publish-says`).textContent=``,Q.textContent=w.out?`Update`:`Publish`;let a=g.readers>0&&!w.mailed;u(`mail-line`).hidden=!a,u(`mail`).checked=a&&!w.out,u(`mail-words`).textContent=`Email it to ${g.readers===1?`the one reader`:`the ${g.readers} readers`} who asked for the paper`,Z.showModal(),await c(u(`card`),n,T?h.at(T):null)}),u(`publish-form`).addEventListener(`submit`,async e=>{if(e.preventDefault(),Q.disabled||!w)return;Q.disabled=!0,u(`publish-says`).textContent=`Printing…`;let t=!w.out,n=await ue(u(`card`),.88),r=n?await h.picture(n):null,i=await h.publish(w.id,w.rev,{share:r?.ok?r.data.name:``,mail:!u(`mail-line`).hidden&&u(`mail`).checked});if(Q.disabled=!1,!i.ok){u(`publish-says`).textContent=i.data.says??(i.error===`conflict`?`It was changed on another device. Close this and look at both versions.`:b(i.error)),i.error===`conflict`&&V(i.data.article);return}w=i.data.article,R(),F(`Saved`);let{mails:a,days:o}=i.data,s=`${location.origin}/daily/${w.slug}/`;u(`publish-form`).hidden=!0,u(`published`).hidden=!1,u(`published-title`).textContent=t?`It’s out`:`The changes are out`,u(`published-words`).textContent=a?`${a===1?`One email is`:`${a} emails are`} on the way${o>1?`, spread over ${o} days`:``}.`:t?`The press in your city is ready to roll.`:``,u(`read-it`).href=$.article(w.slug),u(`watch`).href=$.print,u(`linkedin`).href=`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(s)}`,u(`copy-link`).textContent=`Copy the link`,u(`copy-link`).onclick=()=>navigator.clipboard.writeText(s).then(()=>u(`copy-link`).textContent=`Copied`,()=>u(`copy-link`).textContent=s),u(`published-title`).focus()}),u(`publish-no`).addEventListener(`click`,()=>Z.close()),u(`publish-done`).addEventListener(`click`,async()=>{Z.close(),w=null,await C()});var $={article:e=>`/daily/${e}/`,print:`/newspaper/#print`};async function et(){let e=location.hash.match(/^#write-([a-z0-9]{16})$/)?.[1];if(!e)return C();let t=await h.list();if(!t.ok&&t.status===401)return x();t.ok&&(g=t.data),await I(e)}et();