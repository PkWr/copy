/* Copy: engine and page. Needs settings.js (window.FS). */
(function(){"use strict";
const {S,DEF,DISPLAY}=FS;const BAR_OFF=["off","0","none","hide","false"].includes((FS.params.get("bar")||"").toLowerCase());
/* ---------- helpers ---------- */
const $=id=>document.getElementById(id),cv=$("cv"),cx=cv.getContext("2d");
const rngS=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const mk=(w,h)=>{const c=document.createElement("canvas");c.width=Math.max(1,w);c.height=Math.max(1,h);return c};
const HASF="filter" in CanvasRenderingContext2D.prototype;
const PAL=`Adriatic #3b7a9b
Amethyst #7b5a9a
Azure Blue #3a86c8
Bagdad Brown #6b4b36
Bark #5a4636
Bitter Chocolate #3c2a22
Bright Red #d3202f
Candy Pink #f2b5c9
Citrine #e0c320
Claret #6a1f2f
Cobalt #1f4fa3
Cool Blue #8fb5d6
Cool Grey #9a9fa3
Dark Grey #55585a
Ebony #1f1f1f
Emerald #0f7a4a
Factory Yellow #f5d000
Forest #2d4a34
Fuchsia Pink #d1387f
Harvest #d99a2b
Imperial Blue #1d3f8a
Lavender #b8a7d4
Lockwood Green #5b7a45
Mandarin #ee7a1c
Marrs Green #00875a
Mid Green #5ba35b
Mist #cbc3b3
New Blue #2c6fb5
Nubuck Brown #8a6a4d
Pale Grey #cfd0cf
Park Green #4a7c4b
Pistachio #b5c98a
Powder Green #b9d3c0
Purple #5b2a7a
Racing Green #1f4a3a
Royal Blue #274a9d
Sapphire #1c3f7a
Scarlet #c8281e
Slate #4b5560`.split("\n").map(l=>(l.match(/#([0-9a-f]{6})/i)||[])[0]).filter(Boolean);
const lum=h=>.2126*parseInt(h.slice(1,3),16)+.7152*parseInt(h.slice(3,5),16)+.0722*parseInt(h.slice(5,7),16);
/* ---------- stage ---------- */
const PROF={window:{},phone:{w:1080,h:1920,seams:1},igloo:{w:11520,h:1038,seams:6}};
let W=1920,H=1080,SEAMS=1;
function stageSize(){
 if(S.stage==="window"){const d=window.devicePixelRatio||1;let w=Math.round(innerWidth*d),h=Math.round(innerHeight*d);if(w>2560){h=Math.round(h*2560/w);w=2560}return{w,h,seams:1}}
 if(S.stage==="custom")return{w:Math.max(64,S.cw|0),h:Math.max(64,S.ch|0),seams:1};
 const p=PROF[S.stage];return{w:p.w,h:p.h,seams:p.seams}}
/* ---------- images ---------- */
let items=[];const act=()=>items.filter(x=>x.on);
const MAXPX=5000;
let db=null;
const idb=()=>db?Promise.resolve(db):new Promise((res,rej)=>{const r=indexedDB.open("copy",1);r.onupgradeneeded=()=>r.result.createObjectStore("imgs",{keyPath:"id",autoIncrement:true});r.onsuccess=()=>res(db=r.result);r.onerror=()=>rej(r.error)});
const dbDo=(mode,f)=>idb().then(d=>new Promise((res,rej)=>{const t=d.transaction("imgs",mode),s=t.objectStore("imgs"),r=f(s);t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)}));
async function makeItem(blob,name,on,id){
 const bm=await createImageBitmap(blob);let src=bm;
 const L=Math.max(bm.width,bm.height);let out=blob;
 if(L>MAXPX&&!id){const k=MAXPX/L,c=mk(Math.round(bm.width*k),Math.round(bm.height*k)),g=c.getContext("2d");g.imageSmoothingQuality="high";g.drawImage(bm,0,0,c.width,c.height);out=await new Promise(r=>c.toBlob(r,"image/jpeg",.92));src=await createImageBitmap(out);bm.close&&bm.close()}
 const tk=96/Math.max(src.width,src.height),t=mk(Math.round(src.width*tk),Math.round(src.height*tk));t.getContext("2d").drawImage(src,0,0,t.width,t.height);
 return{id,name,on,im:src,thumb:t.toDataURL("image/jpeg",.7),blob:out}}
async function addFiles(files){
 if(items.some(x=>x.demo)){items=items.filter(x=>!x.demo);demoTried=false}
 const fl=[...files].filter(f=>/^image\//.test(f.type)||/\.(jpe?g|png|webp|gif|avif|bmp)$/i.test(f.name));
 for(const f of fl){try{const it=await makeItem(f,f.name,true);it.id=await dbDo("readwrite",s=>s.add({name:it.name,blob:it.blob,on:true}));delete it.blob;items.push(it);renderList();changed()}catch(e){}}
}
async function loadAll(){
 let rows=[];try{rows=await dbDo("readonly",s=>s.getAll())}catch(e){}
 for(const r of rows||[]){try{const it=await makeItem(r.blob,r.name,r.on,r.id);delete it.blob;items.push(it)}catch(e){}}
 renderList();changed();if(!items.length)await Promise.race([loadDemo(),new Promise(r=>setTimeout(r,6000))])}
/* Spot's demo images are the fallback until you add your own (loaded from spot.pkwr.co, never stored here) */
const DEMO_BASE="https://spot.pkwr.co/assets/demo/demo-",DEMO_MAX=24;let demoTried=false;
async function loadDemo(){if(demoTried)return;demoTried=true;
 const one=async i=>{try{const r=await fetch(DEMO_BASE+String(i).padStart(2,"0")+".jpg",{mode:"cors"});if(!r.ok)return null;const it=await makeItem(await r.blob(),"demo-"+i,true);it.demo=true;delete it.blob;return it}catch(e){return null}};
 for(let i=1;i<=DEMO_MAX;i+=6){const got=(await Promise.all([...Array(6)].map((_,j)=>one(i+j)))).filter(Boolean);
  if(items.some(x=>!x.demo))return;if(!got.length)break;items.push(...got);renderList();changed()}}
async function toggleItem(it){it.on=!it.on;const row=await dbDo("readonly",s=>s.get(it.id));if(row)dbDo("readwrite",s=>s.put({...row,on:it.on}));renderList();changed()}
function removeItem(it){items=items.filter(x=>x!==it);dbDo("readwrite",s=>s.delete(it.id));renderList();changed();if(!items.length){demoTried=false;loadDemo()}}
function clearItems(){items=[];dbDo("readwrite",s=>s.clear());renderList();changed();demoTried=false;loadDemo()}
/* drag and drop incl. folders */
async function walk(entry,out){if(entry.isFile)await new Promise(r=>entry.file(f=>{out.push(f);r()},r));else if(entry.isDirectory){const rd=entry.createReader();let all=[];for(;;){const b=await new Promise(r=>rd.readEntries(r,()=>r([])));if(!b.length)break;all=all.concat(b)}for(const e of all)await walk(e,out)}}
addEventListener("dragover",e=>{e.preventDefault();document.body.classList.add("drop")});
addEventListener("dragleave",e=>{if(!e.relatedTarget)document.body.classList.remove("drop")});
addEventListener("drop",async e=>{e.preventDefault();document.body.classList.remove("drop");const out=[],its=[...e.dataTransfer.items||[]].map(i=>i.webkitGetAsEntry&&i.webkitGetAsEntry());if(its.length&&its[0]){for(const en of its)if(en)await walk(en,out)}else out.push(...e.dataTransfer.files);addFiles(out)});
/* ---------- bands ---------- */
const permMemo=new Map();
function permAt(L,n){const key=L+"|"+n+"|"+S.seed+"|"+S.shuffle;let p=permMemo.get(key);if(p)return p;
 p=[...Array(n).keys()];
 if(S.shuffle){const R=rngS(S.seed*7919+L*131+n);for(let i=n-1;i>0;i--){const j=Math.floor(R()*(i+1));[p[i],p[j]]=[p[j],p[i]]}if(L>0&&n>1&&p[0]===permAt(L-1,n)[0])p.push(p.shift())}
 else p=p.map(i=>(i+L)%n);
 if(permMemo.size>200)permMemo.clear();permMemo.set(key,p);return p}
const DIR=()=>S.paste===false?"off":S.dir;
const wallOff=()=>SEAMS>1&&DIR()!=="h"&&S.lay==="walldiff"?1:0;
const perWall=()=>SEAMS>1&&DIR()!=="h"&&S.lay!=="single";
function imgFor(k,w,n){const A=act(),L=Math.floor(k/n),j=k%n,pos=j+1,off=wallOff()*w;
 return pos>=n?A[permAt(L+1,n)[off%n]]:A[permAt(L,n)[(pos+off)%n]]}
/* acetate: a second picture on a clear sheet, laid over the strip. Another image from the pool, plus a palette colour if the sheet is coloured. */
function aceOf(R,im){const A=act(),r=R(),c=PAL[Math.floor(R()*PAL.length)];if(!A.length)return null;let j=Math.floor(r*A.length);if(A.length>1&&A[j]===im)j=(j+1)%A.length;return{im:A[j],col:c}}
function mkBand(R,horiz,p0,p1,wall,im){
 const w=perWall()?wall:0,fr=perWall()?[wall*W/SEAMS,0,W/SEAMS,H]:[0,0,W,H];
 const r1=R(),r2=R(),ci=Math.floor(R()*1e6),pr=R(),si=Math.floor(R()*1e6),n2=PAL.length;let ch=PAL[ci%n2],cs=PAL[(ci%n2+1+si%(n2-1))%n2];if(lum(cs)>lum(ch))[ch,cs]=[cs,ch];
 const dc=S.duo||pr*100<S.duoR,rn=R();
 const ht=S.ht||r1*100<S.hp,sz=(S.ht?S.htSize:S.hpSize)*(1+S.hv/100*(2*r2-1));
 const cm=S.cam?{d:R(),gx:R(),gy:R()}:null,ac=S.aceP>0&&R()*100<S.aceP?aceOf(R,im):null;
 return{horiz,p0,p1,wall,im,fr,cm,ac,col:dc?ch:null,sh:dc&&S.duoSh?cs:null,neg:rn*100<S.neg,ht,sz:Math.max(1,sz),at:0}}
function stepBands(k,n){
 const last=k%n===n-1,R=rngS(S.seed*104729+k*977+13),horiz=DIR()==="h",secs=(!horiz&&SEAMS>1)?SEAMS:1,len=horiz?H:W,sl=len/secs,all=[];
 for(let w=0;w<secs;w++){
  const N=DIR()==="off"?1:(S.randN?3+Math.floor(R()*Math.max(1,S.strips-2)):S.strips),wt=[];let sum=0;
  for(let q=0;q<N;q++){const v=Math.max(.05,1+S.vari/100*(R()*2-1));wt.push(v);sum+=v}
  const ed=[Math.round(w*sl)];let acc=0;for(let q=0;q<N;q++){acc+=wt[q];ed.push(Math.round(w*sl+acc/sum*sl))}
  const ord=[...Array(N).keys()];for(let q=N-1;q>0;q--){const z=Math.floor(R()*(q+1));[ord[q],ord[z]]=[ord[z],ord[q]]}
  const K=last||DIR()==="off"?N:Math.max(1,Math.round(N*S.keep/100)),im=imgFor(k,w,n);
  for(let o=0;o<K;o++){const q=ord[o];all.push(mkBand(R,horiz,ed[q],ed[q+1],w,im))}
 }
 for(let q=all.length-1;q>0;q--){const z=Math.floor(R()*(q+1));[all[q],all[z]]=[all[z],all[q]]}
 all.forEach((b,i)=>b.at=i/all.length);return all}
function baseBands(L,n){
 const A=act(),R=rngS(S.seed*31+L*7+5),horiz=DIR()==="h",secs=perWall()?SEAMS:1,out=[],p=permAt(L,n),sl=(horiz?H:W)/(horiz?1:secs);
 if(horiz||secs===1){out.push(mkBand(R,false,0,W,0,A[p[0]]));out[0].fr=[0,0,W,H];return out}
 for(let w=0;w<secs;w++)out.push(mkBand(R,false,Math.round(w*W/secs),Math.round((w+1)*W/secs),w,A[p[(wallOff()*w)%n]]));return out}
/* ---------- render ---------- */
const FILT=()=>`brightness(${S.bright}) contrast(${S.contrast}) saturate(${S.sat})${S.grey?" grayscale(1)":""}`;
function pxFilter(c,fg,inv){const g=c.getContext("2d"),d=g.getImageData(0,0,c.width,c.height),a=d.data;for(let i=0;i<a.length;i+=4){let r=a[i]*S.bright,gg=a[i+1]*S.bright,b=a[i+2]*S.bright;r=(r-128)*S.contrast+128;gg=(gg-128)*S.contrast+128;b=(b-128)*S.contrast+128;const l=.299*r+.587*gg+.114*b,k=S.grey||fg?0:S.sat;r=l+(r-l)*k;gg=l+(gg-l)*k;b=l+(b-l)*k;if(inv){r=255-Math.max(0,Math.min(255,r));gg=255-Math.max(0,Math.min(255,gg));b=255-Math.max(0,Math.min(255,b))}a[i]=r;a[i+1]=gg;a[i+2]=b}g.putImageData(d,0,0)}
function drawCover(g,im,fx,fy,fw,fh){const iw=im.width,ih=im.height,s=(S.fit==="cover"?Math.max:Math.min)(fw/iw,fh/ih),dw=iw*s,dh=ih*s;g.drawImage(im,fx+(fw-dw)/2,fy+(fh-dh)/2,dw,dh)}
function htBand(src,bw,bh,ox,oy,p,gain){
 const out=mk(bw,bh),c=out.getContext("2d");c.fillStyle="#000";c.fillRect(0,0,bw,bh);
 const a=Math.PI/4,ca=Math.cos(a),sa=Math.sin(a);let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;
 for(const[X,Y]of[[ox,oy],[ox+bw,oy],[ox,oy+bh],[ox+bw,oy+bh]]){const dx=X-W/2,dy=Y-H/2,u=(dx*ca+dy*sa)/p,v=(-dx*sa+dy*ca)/p;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}
 u0=Math.floor(u0)-1;v0=Math.floor(v0)-1;const nu=Math.ceil(u1)-u0+2,nv=Math.ceil(v1)-v0+2,sm=mk(nu,nv),k=sm.getContext("2d");
 k.imageSmoothingQuality="high";k.translate(-u0,-v0);k.scale(1/p,1/p);k.rotate(-a);k.translate(-W/2,-H/2);k.drawImage(src,ox,oy);
 const d=k.getImageData(0,0,nu,nv).data;c.save();c.beginPath();c.rect(0,0,bw,bh);c.clip();
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const o=(j*nu+i)*4,r=d[o],g=d[o+1],b=d[o+2],l=Math.min(1,(.299*r+.587*g+.114*b)/255*gain);if(l<.02)continue;
  const u=u0+i+.5,v=v0+j+.5,x=W/2+(u*ca-v*sa)*p-ox,y=H/2+(u*sa+v*ca)*p-oy;if(x<-p||x>bw+p||y<-p||y>bh+p)continue;
  const m=Math.max(r,g,b)||1,s=Math.min(255/m,1.6);c.fillStyle=`rgb(${Math.min(255,r*s)|0},${Math.min(255,g*s)|0},${Math.min(255,b*s)|0})`;c.beginPath();c.arc(x,y,Math.sqrt(l)*.72*p,0,6.2832);c.fill()}
 c.restore();return out}
function duoApply(c,g,b,bw,bh,DUF){
 if(b.col){g.globalCompositeOperation="multiply";g.fillStyle=b.col;g.fillRect(0,0,bw,bh);
  if(b.sh){const t=mk(bw,bh),tc=t.getContext("2d");tc.fillStyle="#000";tc.fillRect(0,0,bw,bh);tc.filter=FILT()+" grayscale(1)"+DUF+" invert(1)";drawCover(tc,b.im.im,b.fr[0]-(b.horiz?0:b.p0),b.fr[1]-(b.horiz?b.p0:0),b.fr[2],b.fr[3]);tc.filter="none";if(!HASF)pxFilter(t,true,true);tc.globalCompositeOperation="multiply";tc.fillStyle=b.sh;tc.fillRect(0,0,bw,bh);g.globalCompositeOperation="lighter";g.drawImage(t,0,0)}
  g.globalCompositeOperation="source-over"}
 else if(b.sh){g.globalCompositeOperation="lighten";g.fillStyle=b.sh;g.fillRect(0,0,bw,bh);g.globalCompositeOperation="source-over"}}
/* copy camera: per-strip depth sets blur and bulb light; contrast and grain make it a copy */
let GRN=null;
function camOf(b,bw,bh){const d=b.cm.d,B=S.camBlur/100,bl=Math.abs(d-S.camFocus/100)*B*Math.min(W,H)*.045,
 lit=1+S.camBulb/100*(.4-.8*d),con=1+S.camCon/100*1.8;
 return{bl,lit:Math.max(.45,lit),pad:bl>=1?Math.ceil(bl*2.2):0,f:(bl>=.5?` blur(${bl.toFixed(1)}px)`:"")+` brightness(${Math.max(.45,lit).toFixed(3)}) contrast(${con.toFixed(2)})`}}
function camLight(g,b,bw,bh,cm){
 if(S.camBulb>0){const r=Math.max(bw,bh)*.75,x=b.cm.gx*bw,y=b.cm.gy*bh,gr=g.createRadialGradient(x,y,0,x,y,r),a=S.camBulb/100*(.75-.5*b.cm.d);
  gr.addColorStop(0,`rgba(255,255,255,${a.toFixed(3)})`);gr.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=gr;g.globalCompositeOperation="lighter";g.fillRect(0,0,bw,bh);g.globalCompositeOperation="source-over"}
 if(S.camGrain>0){if(!GRN){GRN=mk(192,192);const q=GRN.getContext("2d"),im=q.createImageData(192,192);for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255|0;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}q.putImageData(im,0,0)}
  g.globalAlpha=S.camGrain/100*.55;g.globalCompositeOperation="overlay";g.fillStyle=g.createPattern(GRN,"repeat");g.fillRect(0,0,bw,bh);g.globalAlpha=1;g.globalCompositeOperation="source-over"}}
/* photocopier: dry toner copy. Contrast and blur grow with each copy of a copy; speckle, drum streaks and lid shadow are marks of the machine */
function pcOf(){const G=S.pcG,s=Math.min(W,H)/1080,bl=G*.6*s;
 return{pad:bl>=1?Math.ceil(bl*2.2):0,f:(bl>=.4?` blur(${bl.toFixed(1)}px)`:"")+` brightness(${(1.35-.7*S.pcT/100).toFixed(3)}) contrast(${(1.8*(1+.4*G)).toFixed(2)})`}}
let SPK=null,STK=null;
function pcTiles(){const s=Math.max(1,Math.min(W,H)/540);if(SPK&&SPK.s===s)return;const R=rngS(77),mkT=col=>{const c=mk(256,256),q=c.getContext("2d");q.fillStyle=col;for(let i=0;i<150;i++){q.globalAlpha=.4+R()*.6;q.beginPath();q.arc(R()*256,R()*256,(.4+R()*R()*1.8)*s,0,7);q.fill()}return c};SPK={s,b:mkT("#000"),w:mkT("#fff")}}
function pcStreaks(){if(STK&&STK.k===S.seed+"|"+W)return STK.l;const R=rngS(S.seed*7919+5),l=[];for(let i=0;i<14;i++)l.push({x:R()*W,w:(.5+R()*2.5)*Math.max(1,W/1920),a:.25+R()*.55,d:R()<.8});STK={k:S.seed+"|"+W,l};STK.l=l;return l}
function pcMark(g,bw,bh,ox,oy){
 if(S.pcS>0){pcTiles();for(const k of["b","w"]){const pt=g.createPattern(SPK[k],"repeat");pt.setTransform(new DOMMatrix().translate((ox*7+(k==="w"?91:0))%256,(oy*5+(k==="w"?53:0))%256));g.globalAlpha=S.pcS/100*(k==="w"?.8:1);g.fillStyle=pt;g.fillRect(0,0,bw,bh)}g.globalAlpha=1}
 if(S.pcD>0){for(const t of pcStreaks()){if(t.x<ox-4||t.x>ox+bw)continue;g.fillStyle=(t.d?"rgba(0,0,0,":"rgba(255,255,255,")+(t.a*S.pcD/100).toFixed(3)+")";g.fillRect(t.x-ox,0,t.w,bh)}}
 if(S.pcL>0){const lg=g.createLinearGradient(-ox,0,-ox+W*.16,0);lg.addColorStop(0,`rgba(0,0,0,${(S.pcL/100*.85).toFixed(3)})`);lg.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=lg;g.fillRect(0,0,bw,bh)}}
/* hand-cut angles: each strip edge is tilted a little, the same way every repaint (own rng, so looks keep their layouts) */
function wobCut(b,bw,bh){
 if(!S.wob||S.wobAmt<=0||!b.im)return null;
 let h=(S.seed|0)^Math.imul(b.p0+1,2654435761)^Math.imul(b.p1+7,40503)^(b.horiz?0x9e3779b9:0)^(b.wall*977);const nm=String(b.im.name||b.im.id||"");for(let i=0;i<nm.length;i++)h=Math.imul(h^nm.charCodeAt(i),16777619);
 const R=rngS(h),A=Math.tan(S.wobAmt*Math.PI/180),a1=(R()+R()-1)*A,a2=a1+(R()-.5)*A*.6;
 const th=b.horiz?bh:bw,span=b.horiz?W:H,mx=.3*th/(span/2),t1=Math.max(-mx,Math.min(mx,a1)),t2=Math.max(-mx,Math.min(mx,a2));
 const m=Math.ceil(span/2*Math.max(Math.abs(t1),Math.abs(t2)))+2;
 if(b.horiz){const f=(p,t,x)=>p+(x-W/2)*t;return{m,poly:[[0,f(b.p0,t1,0)],[W,f(b.p0,t1,W)],[W,f(b.p1,t2,W)],[0,f(b.p1,t2,0)]]}}
 const f=(p,t,y)=>p+(y-H/2)*t;return{m,poly:[[f(b.p0,t1,0),0],[f(b.p1,t2,0),0],[f(b.p1,t2,H),H],[f(b.p0,t1,H),H]]}}
function paintBand(b){
 let bw=b.horiz?W:b.p1-b.p0,bh=b.horiz?b.p1-b.p0:H,ox=b.horiz?0:b.p0,oy=b.horiz?b.p0:0;if(bw<1||bh<1||!b.im)return;
 const cut=wobCut(b,bw,bh);if(cut){const m=cut.m;if(b.horiz){const y0=Math.max(0,oy-m),y1=Math.min(H,oy+bh+m);oy=y0;bh=y1-y0}else{const x0=Math.max(0,ox-m),x1=Math.min(W,ox+bw+m);ox=x0;bw=x1-x0}}
 const c=mk(bw,bh),g=c.getContext("2d");g.fillStyle=S.stock;g.fillRect(0,0,bw,bh);const DU=(1-.3*S.duoD/100).toFixed(3),DC=(1-.45*S.duoD/100).toFixed(3),DUF=` brightness(${DU}) contrast(${DC})`;
 const cm=S.cam&&b.cm?camOf(b,bw,bh):null,pc=S.pcp?pcOf():null,pad=Math.max(cm?cm.pad:0,pc?pc.pad:0);
 if(HASF)g.filter=FILT()+(b.col||pc||cm&&S.camMono?" grayscale(1)"+(b.col?DUF:""):"")+(cm?cm.f:"")+(pc?pc.f:"");
 if(S.stock.toLowerCase()!=="#000000")g.globalCompositeOperation="multiply";
 if(pad>0){const p=pad,pc=mk(bw+2*p,bh+2*p),pg=pc.getContext("2d");if(HASF)pg.filter=g.filter;drawCover(pg,b.im.im,b.fr[0]-ox+p,b.fr[1]-oy+p,b.fr[2],b.fr[3]);pg.filter="none";g.drawImage(pc,p,p,bw,bh,0,0,bw,bh)}
 else drawCover(g,b.im.im,b.fr[0]-ox,b.fr[1]-oy,b.fr[2],b.fr[3]);g.filter="none";g.globalCompositeOperation="source-over";if(!HASF)pxFilter(c,!!(b.col||pc||cm&&S.camMono));
 if(cm)camLight(g,b,bw,bh,cm);
 if(pc)pcMark(g,bw,bh,ox,oy);
 if(b.ac&&b.ac.im&&b.ac.im.im){const o=mk(bw,bh),og=o.getContext("2d");og.fillStyle="#fff";og.fillRect(0,0,bw,bh);if(HASF)og.filter="grayscale(1) brightness(1.25) contrast(1.6)";
  drawCover(og,b.ac.im.im,b.fr[0]-ox,b.fr[1]-oy,b.fr[2],b.fr[3]);og.filter="none";if(!HASF)pxFilter(o,true);
  if(S.aceTint){og.globalCompositeOperation="multiply";og.fillStyle=b.ac.col;og.fillRect(0,0,bw,bh)}
  g.globalCompositeOperation="multiply";g.globalAlpha=S.aceD/100;g.drawImage(o,0,0);g.globalAlpha=1;g.globalCompositeOperation="source-over"}
 if(b.col||b.sh)duoApply(c,g,b,bw,bh,DUF);
 if(b.neg){g.globalCompositeOperation="difference";g.fillStyle="#fff";g.fillRect(0,0,bw,bh);g.globalCompositeOperation="source-over"}
 if(cut){cx.save();cx.beginPath();cut.poly.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.clip()}
 cx.drawImage(b.ht?htBand(c,bw,bh,ox,oy,Math.max(2,Math.min(W,H)*b.sz/1000),S.htBoost):c,ox,oy);if(cut)cx.restore()}
/* ---------- timeline ---------- */
let T=0,paused=false,cur=null,dirty=true,ready=false;
const tmg=()=>DIR()==="off"?{H:0,Tm:1,cyc:Math.max(300,S.hold)}:{H:S.hold,Tm:S.build,cyc:S.hold+S.build};
function resetTo(s){
 const A=act(),n=A.length;cx.setTransform(1,0,0,1,0,0);cx.fillStyle=S.stock;cx.fillRect(0,0,W,H);cur=null;dirty=false;
 if(!n){cur={k:s,bands:[],i:0,single:true};return}
 const L=Math.floor(s/n);baseBands(L,n).forEach(paintBand);
 if(n<2){cur={k:s,bands:[],i:0,single:true};return}
 for(let k=Math.max(L*n,s-4);k<s;k++)stepBands(k,n).forEach(paintBand);
 cur={k:s,bands:stepBands(s,n),i:0}}
function popTo(lp){if(!cur||cur.single)return;const bs=cur.bands;while(cur.i<bs.length&&(lp>=1||bs[cur.i].at*.9<=lp))paintBand(bs[cur.i++])}
let last=performance.now();
function frame(now){requestAnimationFrame(frame);const dt=Math.min(250,now-last);last=now;
 if(!ready)return;if(!paused)T+=dt*(S.speed||1);
 const n=act().length,{H:h0,Tm,cyc}=tmg(),s=Math.floor(T/cyc);
 if(dirty||!cur||(n>1&&Math.abs(s-cur.k)>n)||(cur&&s<cur.k))resetTo(Math.max(0,s));
 else if(n>1)while(cur.k<s){popTo(2);const k=cur.k+1;cur={k,bands:stepBands(k,n),i:0}}
 if(n>1)popTo((T-s*cyc-h0)/Tm)}
requestAnimationFrame(frame);
const changed=()=>{permMemo.clear();dirty=true};
/* ---------- display / canvas ---------- */
function setStage(){
 const z=stageSize();W=z.w;H=z.h;SEAMS=z.seams;cv.width=W;cv.height=H;
 const pn=!!S.preview&&W/H>innerWidth/innerHeight*1.2;document.body.classList.toggle("preview-pan",pn);document.body.style.setProperty("--stage-aspect",W/H);changed()}
let panT=0;const stg=$("stage");
(function pan(){requestAnimationFrame(pan);if(!document.body.classList.contains("preview-pan")){stg.style.transform="";return}
 const span=Math.max(0,stg.clientWidth-innerWidth);panT+=1/60;const f=.5-.5*Math.cos(panT/Math.max(8,span/160)*Math.PI);stg.style.transform=`translateX(${-span*f}px)`})();
let rz;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{if(S.stage==="window"||S.preview)setStage()},200)});
/* ---------- panel, bars, about, saves (Spot's structure) ---------- */
const root=$("controls"),iconSvg=FS.iconSvg;
const looks=()=>{try{return JSON.parse(localStorage.getItem("copy_looks")||"{}")}catch(e){return{}}};
const setLooks=L=>{try{localStorage.setItem("copy_looks",JSON.stringify(L))}catch(e){}};
let panel;
function renderList(){const l=$("fsList"),c=$("fsCount");if(!l)return;l.innerHTML="";
 const mine=items.filter(x=>!x.demo);
 mine.forEach(it=>{const d=document.createElement("div");d.className="th"+(it.on?"":" off");d.title=it.name;const im=new Image();im.src=it.thumb;im.alt="";const x=document.createElement("button");x.type="button";x.textContent="×";x.setAttribute("aria-label","Remove");x.onclick=e=>{e.stopPropagation();removeItem(it)};d.append(im,x);d.onclick=()=>toggleItem(it);l.append(d)});
 const demo=items.filter(x=>x.demo).length;
 c.textContent=mine.length?`${act().length} of ${mine.length} on. Click a picture to switch it off or on.`:demo?`Showing ${demo} of Spot's demo images until you add your own.`:"No images yet. Drop some on the page."}
let curLook="";
function renderLooks(){const el=$("fsLooks");if(!el)return;el.innerHTML="";const L=looks(),names=Object.keys(L);
 const ib=(t,p,fn)=>{const b=document.createElement("button");b.type="button";b.className="fs-ib";b.title=t;b.setAttribute("aria-label",t);b.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';b.onclick=fn;return b};
 const wrap=document.createElement("div");wrap.className="fs-scenes";
 names.forEach(nm=>{const r=document.createElement("div");r.className="fs-scene";
  const g=document.createElement("button");g.type="button";g.className="fs-go";g.title="Load this look";g.setAttribute("aria-pressed",nm===curLook);const sp=document.createElement("span");sp.textContent=nm;g.append(sp);
  g.onclick=()=>{curLook=nm;Object.assign(S,DEF,L[nm],Object.fromEntries(DISPLAY.map(k=>[k,S[k]])));FS.save();panel.sync();changed();renderLooks()};
  const rp=ib("Replace with the current look",'<path d="M20 11a8 8 0 0 0-14.5-4M4 4v4h4M4 13a8 8 0 0 0 14.5 4M20 20v-4h-4"/>',()=>{const q=looks();q[nm]=FS.lookOf();setLooks(q);curLook=nm;renderLooks()});
  const rn=ib("Rename look",'<path d="M4 20h4L19 9l-4-4L4 16z"/>',()=>{const n=prompt("Rename look",nm);if(!n||!n.trim()||n.trim()===nm)return;const q=looks(),k=n.trim().slice(0,40);const o={};Object.keys(q).forEach(x=>{o[x===nm?k:x]=q[x]});setLooks(o);if(curLook===nm)curLook=k;renderLooks()});
  const d=ib("Delete look",'<path d="M6 6l12 12M18 6L6 18"/>',()=>{const q=looks();delete q[nm];setLooks(q);if(curLook===nm)curLook="";renderLooks()});
  r.append(g,rp,rn,d);wrap.append(r)});
 el.append(wrap);
 if(!names.length){const p=document.createElement("p");p.className="cp-note";p.textContent="No saved looks yet.";el.append(p)}}
panel=FS.buildPanel(root,{changed:k=>{if(k==="stage"||k==="preview")setStage();else if(k==="demo")demoSet(S.demo);else if(k==="demoSec"){if(S.demo)demoSet(true)}else if(k==="speed"){if(S.demo&&dTimer)dArm()}else if(k!=="hold"&&k!=="build")changed();updateBar()}});
const fs=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()};
const nextStep=d=>{const{cyc}=tmg();T=Math.max(0,(Math.floor(T/cyc)+d)*cyc)};
const setPaused=p=>{paused=p;$("cpPause").innerHTML=iconSvg(p?"play_arrow":"pause",20);updateBar()};
const showControls=(on,tab)=>{root.classList.toggle("hidden",on===undefined?!root.classList.contains("hidden")?true:false:!on);if(tab&&on)panel.setTab(tab);updateBar()};
$("cpClose").onclick=()=>showControls(false);$("cpGrab").onclick=()=>showControls(false);
$("cpNext").onclick=()=>nextStep(1);$("cpPause").onclick=()=>setPaused(!paused);
$("fsAdd").onclick=()=>$("fi").click();$("fsFolder").onclick=()=>$("fd").click();$("fsClear").onclick=()=>{if(items.some(x=>!x.demo)&&confirm("Remove all your images?"))clearItems()};
$("fsReroll").onclick=()=>{S.seed++;FS.save();changed()};$("fsFull").onclick=fs;
$("fsLink").onclick=()=>{const b=$("fsLink"),u=new URL(location.href);u.search="";u.hash="";u.searchParams.set("stage",S.stage==="custom"?S.cw+"x"+S.ch:S.stage);if(S.preview)u.searchParams.set("preview","1");u.searchParams.set("bar","off");const s=u.toString()+"#look="+FS.b64e(FS.lookOf());
 (navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>{b.textContent="Copied";setTimeout(()=>b.textContent="Copy display link",1500)},()=>prompt("Copy this link",s))};
const dLink=(id,key,label)=>{$(id).onclick=()=>{const b=$(id),u=new URL(location.href);u.search="";u.hash="";u.searchParams.set(key,key==="build"?3:S.demoSec);u.searchParams.set("stage",S.stage==="custom"?S.cw+"x"+S.ch:S.stage);if(S.preview)u.searchParams.set("preview","1");u.searchParams.set("bar","off");const t=u.toString();(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{b.textContent="Copied";setTimeout(()=>b.textContent=label,1500)},()=>prompt("Copy this link",t))}};
dLink("fsDemoLink","demo","Copy demo link");dLink("fsBuildLink","build","Copy build link");
$("fsSave").onclick=()=>{const n=$("fsName"),nm=n.value.trim();if(!nm)return n.focus();const L=looks();L[nm]=FS.lookOf();setLooks(L);curLook=nm;n.value="";renderLooks()};
$("fsExport").onclick=()=>{const bl=new Blob([JSON.stringify({copy:1,looks:looks()},null,1)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download="copy-looks.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
$("fsImport").onclick=()=>$("fj").click();
const saveBlob=(bl,fn)=>{const a=document.createElement("a");a.href=URL.createObjectURL(bl);a.download=fn;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
let exBusy=0,exStop=0,exBtn=null,exWas="";
window.gifMsg=t=>{if(exBtn)exBtn.textContent=t};
const exSize=()=>{const p=EXP[S.exPre]||EXP["4k"];return p[0]?[p[0],p[1],p[2]]:[W,H,p[2]]};
function exEnter(w,h){W=w;H=h;SEAMS=1;cv.width=w;cv.height=h;document.body.style.setProperty("--stage-aspect",w/h);changed()}
async function exRecord(btn,w,h,secs,onTick){
 if(!ready)return;if(exBusy){exStop=1;return}
 exBusy=1;exStop=0;exBtn=btn;exWas=btn.textContent;exEnter(w,h);
 try{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const s=performance.now();
  await onTick(s,secs*1000)}
 finally{exBusy=0;exBtn=null;setStage();btn.textContent=exWas}}
function exVideo(btn){const[w,h,name]=exSize();return exRecord(btn,w,h,S.exLen,async(s,T)=>{
 const L=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm"],mt=L.find(q=>window.MediaRecorder&&MediaRecorder.isTypeSupported(q));
 if(!mt){btn.textContent="Video isn't supported in this browser";await new Promise(r=>setTimeout(r,2500));return}
 const rec=new MediaRecorder(cv.captureStream(30),{mimeType:mt,videoBitsPerSecond:Math.min(40e6,w*h*6)}),ch=[];rec.ondataavailable=e=>e.data.size&&ch.push(e.data);
 const done=new Promise(r=>rec.onstop=r);rec.start();
 await new Promise(r=>{const f=n=>{const e=n-s;btn.textContent=`Recording ${(e/1000).toFixed(0)} / ${T/1000} s · click to stop`;e<T&&!exStop?requestAnimationFrame(f):r()};requestAnimationFrame(f)});
 rec.stop();await done;const ext=mt.includes("mp4")?"mp4":"webm";saveBlob(new Blob(ch,{type:mt}),`copy-${name}-${w}x${h}.${ext}`)})}
function exGif(btn){const[w0,h0,name]=exSize(),k=+S.exGs||.25,w=Math.max(2,Math.round(w0*k/2)*2),h=Math.max(2,Math.round(h0*k/2)*2),fps=S.exFps,iv=1000/fps;
 let fr=[];return exRecord(btn,w,h,S.exGl,async(s,T)=>{
  const g=document.createElement("canvas").getContext("2d");g.canvas.width=w;g.canvas.height=h;let lastT=performance.now();
  await new Promise(r=>{const f=()=>{const n=performance.now(),e=n-s;g.drawImage(cv,0,0);fr.push({d:g.getImageData(0,0,w,h).data,ms:Math.max(20,n-lastT)});lastT=n;btn.textContent=`Recording ${(e/1000).toFixed(0)} / ${T/1000} s · click to stop`;e<T&&!exStop?setTimeout(f,iv):r()};f()})
 }).then(async()=>{if(fr.length<2){return}exBusy=1;exBtn=btn;try{const bl=await gif(fr,w,h);saveBlob(bl,`copy-${name}-${w}x${h}.gif`)}finally{exBusy=0;exBtn=null;fr=[];btn.textContent=exWas}})}
function exportStill(sz,name){if(!ready)return;let w=W,h=H;if(sz!=="cur")[w,h]=sz.split("x").map(Number);
 const o=[W,H,SEAMS];let c;W=w;H=h;if(sz!=="cur")SEAMS=1;cv.width=w;cv.height=h;
 try{const s=Math.floor(T/tmg().cyc);resetTo(Math.max(0,s));popTo(1);c=mk(w,h);c.getContext("2d").drawImage(cv,0,0)}finally{[W,H,SEAMS]=o;setStage()}
 const jpg=S.exFmt==="jpg";c.toBlob(bl=>saveBlob(bl,`copy-${name}-${w}x${h}.${jpg?"jpg":"png"}`),jpg?"image/jpeg":"image/png",.92)}
const EXP={"4k":[2160,3840,"4k-display"],insta:[1080,1350,"post"],story:[1080,1920,"story"],square:[1080,1080,"square"],hd:[1920,1080,"hd-16x9"],screen:[0,0,"screen"]};
$("fsExp").onclick=()=>{const p=EXP[S.exPre]||EXP["4k"];exportStill(p[0]?p[0]+"x"+p[1]:"cur",p[2])};
$("fsExpV").onclick=e=>exVideo(e.currentTarget);$("fsExpG").onclick=e=>exGif(e.currentTarget);
let rst=0;$("fsReset").onclick=()=>{const b=$("fsReset");if(!rst){b.textContent="Sure?";rst=setTimeout(()=>{rst=0;b.textContent="Reset"},4000);return}clearTimeout(rst);rst=0;b.textContent="Reset";if(S.demo)demoSet(false);for(const k in DEF)if(!DISPLAY.includes(k))S[k]=DEF[k];curLook="";FS.save();panel.sync();changed();updateBar();renderLooks()};
$("fj").onchange=async e=>{try{const o=JSON.parse(await e.target.files[0].text()),L=looks();Object.assign(L,o.looks||{});setLooks(L);renderLooks()}catch(x){alert("Not a Copy looks file")}e.target.value=""};
$("fi").onchange=e=>{addFiles(e.target.files);e.target.value=""};$("fd").onchange=e=>{addFiles(e.target.files);e.target.value=""};
/* bottom bar, as on Spot (hidden with bar=off and on the Igloo wall) */
const BAR_UI=!BAR_OFF&&S.stage!=="igloo";let barT=null,bar=null;
function buildBar(){if(!BAR_UI||bar)return;bar=document.createElement("div");bar.id="touchBar";bar.setAttribute("role","toolbar");bar.setAttribute("aria-label","Display controls");
 const mk=(id,label,icon,f)=>{const b=document.createElement("button");b.type="button";b.id=id;b.title=label;b.setAttribute("aria-label",label);b.innerHTML=`${iconSvg(icon,22)}<span>${label}</span>`;b.addEventListener("click",e=>{e.stopPropagation();f();showBar()});bar.append(b)};
 mk("tbImages","Images","photo_library",()=>showControls(true,"source"));mk("tbDemo","Demo","play_arrow",()=>demoSet(!S.demo));
 {const w=document.createElement("div");w.id="tbSpeed";const ST=[.25,.5,.75,1,1.5,2,3,4];
  const bt=(id,label,icon,dir)=>{const b=document.createElement("button");b.type="button";b.id=id;b.title=label;b.setAttribute("aria-label",label);b.innerHTML=iconSvg(icon,22);
   b.addEventListener("click",e=>{e.stopPropagation();const v=S.speed||1,n=dir>0?ST.find(x=>x>v+.001):[...ST].reverse().find(x=>x<v-.001);if(n!=null){S.speed=n;if(S.demo&&dTimer)dArm();FS.save();panel.sync();updateBar()}showBar()});return b};
  const v=document.createElement("span");v.id="tbSpeedV";w.append(bt("tbSlow","Slower","fast_rewind",-1),v,bt("tbFast","Faster","fast_forward",1));bar.append(w)}
 mk("tbControls","Controls","tune",()=>showControls());mk("tbAbout","About","spot",()=>setAbout(true));
 document.body.append(bar);updateBar();showBar()}
function updateBar(){document.body.classList.toggle("panel-open",!root.classList.contains("hidden"));if(!bar)return;const c=$("tbControls");if(c)c.setAttribute("aria-pressed",String(!root.classList.contains("hidden")));const sv=$("tbSpeedV");if(sv)sv.textContent=(+(S.speed||1)).toFixed(2).replace(/\.?0+$/,"")+"×";const m=$("tbDemo");if(m)m.setAttribute("aria-pressed",String(!!S.demo))}
function showBar(){if(!bar)return;bar.style.opacity="1";bar.style.pointerEvents="auto";clearTimeout(barT);barT=setTimeout(()=>{if(root.classList.contains("hidden")){bar.style.opacity="0";bar.style.pointerEvents="none"}},3000)}
addEventListener("mousemove",showBar);addEventListener("pointerdown",showBar);
/* About inside the app: the start screen's drawer */
let aboutEl=null;
function setAbout(on){if(!aboutEl){const w=document.createElement("div");w.id="appAbout";
 w.innerHTML=`<div class="start-drawer"><button type="button" class="start-strip" aria-label="Close About"><span class="strip-label">Copy · About</span><span class="strip-icon" aria-hidden="true">+</span></button><aside class="start-panel" aria-label="About Copy"><div class="sa-content"><p><a href="about.html" target="_blank" rel="noopener">About Copy</a></p></div><footer class="sp-foot"><span>© 2026 pkwr</span><a href="about.html" target="_blank" rel="noopener">Open as a page</a></footer></aside></div>`;
 document.body.append(w);const d=w.querySelector(".start-drawer");w.querySelector(".start-strip").onclick=()=>setAbout(false);w.addEventListener("pointerdown",e=>{if(!d.contains(e.target))setAbout(false)});
 fetch("about.html").then(r=>r.text()).then(h=>{const m=new DOMParser().parseFromString(h,"text/html").querySelector("main");if(!m)return;m.querySelectorAll("footer, .eyebrow, a[href='index.html']").forEach(n=>n.remove());w.querySelector(".sa-content").innerHTML=m.innerHTML}).catch(()=>{});
 void w.offsetWidth;aboutEl=w}
 aboutEl.classList.toggle("is-on",on);aboutEl.querySelector(".start-drawer").classList.toggle("is-open",on)}
/* keys */
/* demo: each effect on its own, one at a time, then they start to combine, then loop. Settings are put back when it stops. */
const DBASE={paste:true,dir:"h",strips:8,wob:false,wobAmt:1.2,randN:false,vari:60,keep:35,ht:false,hp:0,hpSize:20,hv:0,duo:false,duoR:0,neg:0,duoSh:false,duoD:0,cam:false,pcp:false,aceP:0,stock:"#000000",fit:"cover",bright:1,contrast:1,sat:1,grey:true,shuffle:true,hold:900,build:1400};
const DM=[["Paste-up",[{strips:3},{strips:8},{strips:20,wob:true,wobAmt:1.5}]],
["Screen",[{hp:15,hpSize:40,hv:100},{hp:35,hpSize:30,hv:100},{hp:70,hpSize:20,hv:100}]],
["Colour",[{stock:"#f4f2ee",duoR:20,duoSh:true},{stock:"#ffe100",duoR:45,duoSh:true,neg:10},{stock:"#d7261e",duoR:80,duoSh:true,neg:30}]],
["Acetate",[{aceP:20,aceD:40},{aceP:45,aceD:60},{aceP:80,aceD:85,aceTint:true}]],
["Photostat",[{cam:true,camBlur:25,camBulb:30,camCon:30,camGrain:15},{cam:true,camBlur:50,camBulb:50,camCon:60,camGrain:30},{cam:true,camBlur:80,camBulb:70,camCon:90,camGrain:50}]],
["Photocopier",[{pcp:true,pcG:1,pcS:20,pcD:15,pcL:15},{pcp:true,pcG:2,pcS:40,pcD:30,pcL:30},{pcp:true,pcG:4,pcS:70,pcD:55,pcL:50}]],
["Motion",[{strips:12,randN:true,vari:100,hold:600,build:800},{strips:20,randN:true,vari:100,hold:250,build:250},{strips:30,randN:true,vari:100,hold:80,build:80}]]];
const DT={"Paste-up":["You make three wide cuts and paste the strips down, one over another.","You cut again, from other copies, and paste them down in layers.","You keep cutting and pasting until the strips are thin and every copy is buried."],
"Screen":["You put a screen over a few strips and the tone breaks into halftone dots.","You screen more of them, finer, until the grey is all dots.","You screen nearly every strip and pack the dots tight."],
"Colour":["You copy the paste-up onto coloured stock, a few strips reversed to two colours.","You copy it again onto a different stock and print the odd strip as a negative.","You copy onto another colour of stock with most strips reversed, so black prints as colour."],
"Acetate":["You lay a second copy on acetate over a few strips.","You lay on more sheets so the copies underneath show through.","You stack heavy, tinted acetates until the copies print through each other."],
"Photostat":["You shoot it on the copy camera, soft at the edges with a little grain.","You open the lens and bring the bulbs up, so depth falls away and contrast hardens.","You overexpose it until the highlights burn out and the grain takes over."],
"Photocopier":["You lay it on the platen and take one pass, leaving a little toner speckle.","You copy the copy, and drum streaks and lid shadow creep in.","You copy the copies four generations deep, until the toner breaks up."],
"Motion":["You put the copies on screen and let the paste-up rebuild, slowly.","You speed it up and add strips on each pass.","You push it until it rebuilds faster than you can read it."]};
DT.Default=["You settle on the copy you will keep."];
const DC={"Screen":"You screen the paste-up into dots.","Colour":"You copy it onto coloured stock, some strips reversed.","Acetate":"You lay acetate over the copies.","Photostat":"You shoot the lot on the copy camera.","Photocopier":"You pass it through the photocopier.","Motion":"You put the copies in motion."};
const DSTEPS=[];
DM.forEach(m=>m[1].forEach((p,k)=>DSTEPS.push([m[0]+" · "+(k+1)+"/3",[p],DT[m[0]][k]])));
for(let n=2;n<=DM.length;n++){const nm=DM.slice(0,n).map(x=>x[0]).join(" + ");const st=n<DM.length?[1]:[0,1,2];st.forEach(k=>DSTEPS.push([nm+(n<DM.length?"":" · "+(k+1)+"/3"),DM.slice(0,n).map(m=>m[1][k]),n<DM.length?DC[DM[n-1][0]]:["You make another generation.","You copy the copy again, pushing every setting up.","You push every process until the copies break down."][k]]))}
DSTEPS.push(["Default",[],DT.Default[0],true]);
let dTimer=0,dStep=0,dSnap=null,dBeg=0,dFirst=FS.params.has("build")?DM.length*3:0;
function demoApply(){const st=DSTEPS[dStep%DSTEPS.length];Object.assign(S,DBASE);st[1].forEach(p=>Object.assign(S,p));if(st[3])for(const k in DEF)if(!DISPLAY.includes(k)&&k!=="seed")S[k]=DEF[k];if(dStep===dBeg)S.seed=1+Math.floor(Math.random()*1e6);S.demo=true;FS.demoLabel=st[0];demoCap(st,dStep===dBeg);changed();panel.sync();updateBar()}
let capT=[];
function demoCap(st,first){capT.forEach(clearTimeout);capT=[];let c=$("demoCap");if(!st){if(c)c.remove();return}if(!c){c=document.createElement("p");c.id="demoCap";document.body.append(c)}if(first)c.innerHTML="";[...c.children].forEach(x=>x.classList.add("old"));while(c.children.length>=4)c.firstChild.remove();const sn=document.createElement("span");sn.className="s";c.append(sn);
 st[2].split(" ").forEach((t,k)=>{const w=document.createElement("span");w.className="w";w.textContent=t+" ";sn.append(w);capT.push(setTimeout(()=>w.classList.add("on"),60+k*80))})}
function demoEnd(){clearInterval(dTimer);dTimer=0;dSnap=null;S.demo=false;FS.demoLabel="";demoCap(null);FS.save();changed();panel.sync();updateBar()}
const dArm=()=>{clearInterval(dTimer);dTimer=setInterval(()=>{dStep++;if(dStep>=DSTEPS.length)demoEnd();else demoApply()},Math.max(1,S.demoSec)/(S.speed||1)*1000)};
function demoSet(on){clearInterval(dTimer);dTimer=0;
 if(on){if(!dSnap)dSnap=JSON.stringify(S);S.demo=true;dStep=dBeg=dFirst;dFirst=0;demoApply();dArm()}
 else if(dSnap){const o=JSON.parse(dSnap);dSnap=null;Object.assign(S,o);S.demo=false;FS.demoLabel="";demoCap(null);FS.save();changed();panel.sync();updateBar()}
 else S.demo=false}
if(S.demo)demoSet(true);
addEventListener("keydown",e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)&&e.key!=="Escape")return;if(e.metaKey||e.ctrlKey||e.altKey)return;
 const k=e.key.toLowerCase();
 if(k==="c")showControls();else if(k==="f")fs();else if(k==="p"||k===" "){e.preventDefault();setPaused(!paused)}
 else if(k==="d"){demoSet(!S.demo)}else if(k==="n"||e.key==="ArrowRight")nextStep(1);else if(e.key==="ArrowLeft")nextStep(-1);else if(e.key==="Escape"){setAbout(false);showControls(false)}});
/* go */
document.body.classList.toggle("bar-off",BAR_OFF);
root.classList.add("hidden");panel.sync();setStage();renderList();renderLooks();buildBar();
if(!BAR_OFF&&!location.search&&!location.hash)setTimeout(()=>{},0);
loadAll().catch(()=>{}).finally(()=>{ready=true});
window.__fs={S,get items(){return items},get state(){return{W,H,SEAMS,cur:cur&&{k:cur.k,i:cur.i,n:cur.bands&&cur.bands.length},T}},setT:v=>{T=v},addFiles,changed};

})();
