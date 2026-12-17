/* GIF encoder ported from Post Flat (Jeff): median-cut global palette + LZW. Reports progress through window.gifMsg(text). */
async function gif(fr,w,h){const msg=t=>window.gifMsg&&window.gifMsg(t),prog=()=>{};msg("building palette…");const S_=[];const N=w*h;const st=Math.max(1,Math.floor(fr.length*N/50000));
 for(const f of fr)for(let p=(S_.length*7)%st;p<N;p+=st)S_.push([f.d[p*4],f.d[p*4+1],f.d[p*4+2]]);
 let boxes=[S_];while(boxes.length<256){let bi=-1,bs=1,bc=0;boxes.forEach((b,i)=>{if(b.length<2)return;for(let c=0;c<3;c++){let lo=255,hi=0;for(const p of b){if(p[c]<lo)lo=p[c];if(p[c]>hi)hi=p[c]}if(hi-lo>bs*0&&(hi-lo)*Math.cbrt(b.length)>bs){bs=(hi-lo)*Math.cbrt(b.length);bi=i;bc=c}}});if(bi<0)break;
  const b=boxes[bi].sort((p,q)=>p[bc]-q[bc]),m=b.length>>1;boxes.splice(bi,1,b.slice(0,m),b.slice(m))}
 const pal=boxes.map(b=>{let r=0,g=0,bl=0;for(const p of b){r+=p[0];g+=p[1];bl+=p[2]}const n=b.length||1;return[r/n|0,g/n|0,bl/n|0]});while(pal.length<256)pal.push([0,0,0]);
 const lut=new Int16Array(32768).fill(-1),near=k=>{const r=(k>>10&31)*8+4,g=(k>>5&31)*8+4,b=(k&31)*8+4;let best=0,bd=1e9;for(let i=0;i<256;i++){const p=pal[i],d=(p[0]-r)**2*1.2+(p[1]-g)**2*1.4+(p[2]-b)**2;if(d<bd){bd=d;best=i}}return best};
 const o=[];const u16=v=>o.push(v&255,v>>8&255);[..."GIF89a"].forEach(ch=>o.push(ch.charCodeAt(0)));u16(w);u16(h);o.push(0xF7,0,0);pal.forEach(p=>o.push(...p));
 o.push(0x21,0xFF,11,..."NETSCAPE2.0".split("").map(c=>c.charCodeAt(0)),3,1,0,0,0);
 const HS=8209,keys=new Int32Array(HS),vals=new Int32Array(HS),idx=new Uint8Array(N);
 for(let f=0;f<fr.length;f++){const d=fr[f].d;for(let p=0;p<N;p++){const k=(d[p*4]>>3)<<10|(d[p*4+1]>>3)<<5|d[p*4+2]>>3;let v=lut[k];if(v<0)v=lut[k]=near(k);idx[p]=v}
  o.push(0x21,0xF9,4,0,0,0,0,0);const cs=Math.max(2,Math.round(fr[f].ms/10));o[o.length-4]=cs&255;o[o.length-3]=cs>>8;o.push(0x2C);u16(0);u16(0);u16(w);u16(h);o.push(0,8);
  const out=[];let bits=0,nb=0,sz=9,next=258;keys.fill(-1);
  const emit=c=>{bits|=c<<nb;nb+=sz;while(nb>=8){out.push(bits&255);bits>>>=8;nb-=8}};
  emit(256);let cur=idx[0];
  for(let p=1;p<N;p++){const k=idx[p],key=cur<<8|k;let hh=(Math.imul(key,2654435761)>>>0)%HS;while(keys[hh]!==-1&&keys[hh]!==key)hh=(hh+1)%HS;
   if(keys[hh]===key){cur=vals[hh];continue}
   emit(cur);if(next===4096){emit(256);next=258;sz=9;keys.fill(-1)}else{if(next>=(1<<sz))sz++;keys[hh]=key;vals[hh]=next++}cur=k}
  emit(cur);emit(257);if(nb>0)out.push(bits&255);
  for(let p=0;p<out.length;p+=255){const n=Math.min(255,out.length-p);o.push(n);for(let q=0;q<n;q++)o.push(out[p+q])}o.push(0);
  prog(.3+.7*(f+1)/fr.length);msg(`encoding ${f+1}/${fr.length}`);await new Promise(r=>setTimeout(r))}
 o.push(0x3B);return new Blob([new Uint8Array(o)],{type:"image/gif"})}
