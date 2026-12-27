// ---- 3D view: every family is a cluster. Built from families and bands only, so distances measure nothing.
const S3=(()=>{
let tags=[];const cv=$('space'),c=cv.getContext('2d'),FT='Candara,Optima,"Gill Sans","Gill Sans MT","Noto Sans",sans-serif';
const TH=['#f3bd42','#8fd6b4','#ff9184','#ffffff','#d3b5ff'];
const lv={unpleasant:-1,mixed:0,pleasant:1,calm:-1,medium:0,'stirred up':1};
const code=e=>PL.find(p=>p[0]===e.pleasantness)[1]+EN.find(p=>p[0]===e.energy)[1];
// family centres: start from the average band, then push apart until no two clusters touch
const F=FAM.map((f,i)=>{const m=E.filter(e=>e.family===f),av=k=>m.reduce((s,e)=>s+lv[e[k]],0)/m.length,a=i*2.399963;return {f,m,r:26*Math.cbrt(m.length)+12,x:av('pleasantness')*330,y:av('energy')*190,z:Math.sin(a)*190}});
for(let k=0;k<500;k++)for(let i=0;i<F.length;i++)for(let j=0;j<i;j++){const a=F[i],b=F[j],dx=a.x-b.x,dy=a.y-b.y,dz=a.z-b.z,d=Math.hypot(dx,dy,dz)||1,g=a.r+b.r+58-d;if(g>0){const s=g/d*.25;a.x+=dx*s;b.x-=dx*s;a.y+=dy*s*.7;b.y-=dy*s*.7;a.z+=dz*s;b.z-=dz*s}}
{const M=k=>(Math.max(...F.map(f=>f[k]+f.r))+Math.min(...F.map(f=>f[k]-f.r)))/2,x=M('x'),y=M('y'),z=M('z');for(const f of F){f.x-=x;f.y-=y;f.z-=z}}
const N=new Map();for(const f of F){const m=[...f.m].sort((a,b)=>lv[b.energy]-lv[a.energy]);m.forEach((e,i)=>{const n=m.length,v=1-2*(i+.5)/n,a=i*2.399963,q=Math.sqrt(1-v*v),R=n<3?18:f.r*.86;N.set(e.name,{e,f,x:f.x+Math.cos(a)*q*R,y:f.y+v*R,z:f.z+Math.sin(a)*q*R,col:COL[code(e)]})})}
const home={yaw:.5,pit:.24,zoom:1,x:0,y:0,z:0,px:0,py:0};let cam={...home},to=null,W=0,H=0,hov=null,spin=false,raf=0,on=true,last=0,shown=[];
const still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,ask=()=>{if(on&&!raf){if(!to&&!spin)last=performance.now();raf=requestAnimationFrame(frame)}};
const fly=t=>{if(still()){Object.assign(cam,t);to=null}else{if(!to)last=performance.now();to=t}ask()};
function frame(t){raf=0;const dt=Math.min(400,Math.max(1,t-last));last=t;if(to){let far=0;for(const k in to){const d=to[k]-cam[k];cam[k]+=d*(1-Math.exp(-dt/130));far=Math.max(far,Math.abs(d)/('xyzpxpy'.includes(k)?100:1))}if(far<.002){Object.assign(cam,to);to=null}else ask()}if(spin){cam.yaw+=Math.min(60,dt)*.00022;ask()}paint3()}
let cyw,syw,cp,sp,mx,my,fo;
function pr(p){const x=p.x-cam.x,y=p.y-cam.y,z=p.z-cam.z,a=x*cyw-z*syw,b=x*syw+z*cyw,v=y*cp-b*sp,d=y*sp+b*cp,k=fo/Math.max(60,1100+d);return {x:mx+a*k,y:my-v*k,k,d}}
function shape(n,x,y,r){c.beginPath();if(n.e.type==='culture-specific'){c.moveTo(x,y-r*1.25);c.lineTo(x+r*1.25,y);c.lineTo(x,y+r*1.25);c.lineTo(x-r*1.25,y);c.closePath()}else c.arc(x,y,r,0,7)}
function paint3(){if(!on||!W)return;const P=$('panel'),cr=cv.getBoundingClientRect(),visH=sel&&small()?Math.max(150,Math.min(H,P.getBoundingClientRect().top-cr.top)):H;
 cyw=Math.cos(cam.yaw);syw=Math.sin(cam.yaw);cp=Math.cos(cam.pit);sp=Math.sin(cam.pit);mx=(document.body.classList.contains('big')&&sel&&!small()?W-380:W)/2+cam.px;my=visH*(sel?.48:.53)+cam.py;fo=Math.min(W/980,H/850)*1100*cam.zoom;
 c.clearRect(0,0,W,H);const pts=new Map();for(const [n,o] of N)pts.set(n,pr(o));
 const near=new Set(sel?[sel]:[]);if(sel)for(const l of L)if(ok(l)&&(l.from===sel||l.to===sel)){near.add(l.from);near.add(l.to)}
 const fam=kin&&sel?by.get(sel).family:null,fade=d=>Math.max(.28,Math.min(1,1-(d+60)/900));
 const live=F.filter(f=>f.m.some(e=>vis(e.name)));for(const f of [...live].sort((a,b)=>pr(b).d-pr(a).d)){const p=pr(f),R=(f.r+13)*p.k;if(p.d<-1000)continue;const m=f.m.map(e=>N.get(e.name).col),col=m.sort((a,b)=>m.filter(x=>x===b).length-m.filter(x=>x===a).length)[0],g=c.createRadialGradient(p.x,p.y,R*.1,p.x,p.y,R);g.addColorStop(0,col+'3d');g.addColorStop(1,col+'0f');c.globalAlpha=sel&&f.f!==by.get(sel).family?.45:fade(p.d);c.fillStyle=g;c.beginPath();c.arc(p.x,p.y,R,0,7);c.fill()}
 const dup=new Map(),lines=[];for(const l of L){if(!ok(l))continue;const mine=l.from===sel||l.to===sel;if(!mine&&!all3)continue;const k=[l.from,l.to].sort().join('|'),i=dup.get(k)||0;dup.set(k,i+1);lines.push({l,mine,i})}
 lines.sort((a,b)=>a.mine-b.mine);
 for(const {l,mine,i} of lines){const a=N.get(l.from),b=N.get(l.to),A=pts.get(l.from),B=pts.get(l.to),lift=1.12+i*.09,C=pr({x:(a.x+b.x)/2*lift,y:(a.y+b.y)/2*lift+14+i*10,z:(a.z+b.z)/2*lift}),firmL=l.evidence==='strong'||l.evidence==='moderate',r=REL[l.relation];
  c.beginPath();c.moveTo(A.x,A.y);c.quadraticCurveTo(C.x,C.y,B.x,B.y);c.lineCap='round';c.strokeStyle=TH[r];c.globalAlpha=mine?1:sel?.07:firmL?.26:.13;c.lineWidth=l.evidence==='strong'?4:mine?2.6:1.3;c.setLineDash(firmL?[]:l.evidence==='weak'?[8,7]:[.1,7]);c.stroke();c.setLineDash([]);
  if(mine&&(r===2||r===4)){const t=Math.atan2(B.y-C.y,B.x-C.x),q=7*B.k*1.2+4;c.save();c.translate(B.x-Math.cos(t)*q,B.y-Math.sin(t)*q);c.rotate(t);c.beginPath();c.moveTo(0,0);c.lineTo(-13,-5.5);c.lineTo(-13,5.5);c.closePath();c.fillStyle=TH[r];c.fill();c.restore()}}
 shown=[...N.keys()].filter(vis).map(n=>({n,o:N.get(n),p:pts.get(n)})).filter(s=>s.p.d>-1000).sort((a,b)=>b.p.d-a.p.d);
 for(const s of shown){const {n,o,p}=s,r=s.r=Math.max(2.6,6.4*p.k)*(n===sel?1.5:1);const lit=!sel||near.has(n)||o.f.f===fam;c.globalAlpha=lit?fade(p.d):.2;shape(o,p.x,p.y,r);
  if(o.e.band_confidence==='unsure'){c.fillStyle='#141c33';c.fill();c.strokeStyle=n===sel?TH[0]:o.col;c.lineWidth=Math.max(1.3,r*.32);c.stroke()}else{c.fillStyle=n===sel?TH[0]:o.col;c.fill();if(r>4){c.globalAlpha*=.5;c.beginPath();c.arc(p.x-r*.3,p.y-r*.35,r*.24,0,7);c.fillStyle='#fff';c.fill()}}
  if(n===hov||n===sel){c.globalAlpha=1;shape(o,p.x,p.y,r+4);c.strokeStyle='#fff';c.lineWidth=1.6;c.stroke()}}
 // names: most important first, skipping any that would collide
 const box=[],free=(x,y,w,h)=>x>2&&y>2&&x+w<W-2&&y+h<H-2&&!box.some(b=>x<b[0]+b[2]&&x+w>b[0]&&y<b[1]+b[3]&&y+h>b[1]);tags=[];
 const word=(s,size,bold,col,al,bg)=>{c.font=`${bold?700:400} ${size}px ${FT}`;const w=c.measureText(s.n).width,h=size*1.25,{x,y}=s.p,r=s.r+5;for(const [X,Y] of [[x+r,y-h/2],[x-r-w,y-h/2],[x-w/2,y+r],[x-w/2,y-r-h]])if(free(X-3,Y,w+6,h)){box.push([X-3,Y,w+6,h]);c.globalAlpha=bg?.92:al;if(bg){c.fillStyle=bg;c.fillRect(X-4,Y-1,w+8,h+2);c.globalAlpha=1}else{c.strokeStyle='#141c33';c.lineWidth=3.5;c.lineJoin='round';c.strokeText(s.n,X,Y+size)}c.fillStyle=col;c.fillText(s.n,X,Y+size);return}};
 const pri=shown.filter(s=>s.n===sel||s.n===hov||near.has(s.n)).sort((a,b)=>(b.n===sel)-(a.n===sel)||(b.n===hov)-(a.n===hov)||a.p.d-b.p.d);for(const s of pri)word(s,s.n===sel?18:15,s.n===sel,'#1b2333',1,s.n===sel?TH[0]:'#f3f5f7');
 for(const f of [...live].sort((a,b)=>pr(a).d-pr(b).d)){const p=pr(f),up=pr({x:f.x,y:f.y,z:f.z}),R=f.r*p.k;c.font=`700 ${W<520?15:17}px ${FT}`;const w=c.measureText(f.f).width,X=up.x-w/2;let Y=up.y-R-24;const Yb=up.y+R+4;if(p.d>-1000&&!free(X-4,Y,w+8,22)&&free(X-4,Yb,w+8,22))Y=Yb;if(p.d<-1000||!free(X-4,Y,w+8,22))continue;box.push([X-4,Y,w+8,22]);tags.push({f,x:X-4,y:Y,w:w+8,h:22});c.globalAlpha=sel?.45:Math.max(.6,fade(p.d));c.strokeStyle='#141c33';c.lineWidth=4;c.strokeText(f.f,X,Y+17);c.fillStyle='#fff';c.fillText(f.f,X,Y+17)}
 if(!sel||kin)for(const s of [...shown].reverse())if((fam?s.o.f.f===fam:s.p.k>.98))word(s,14,false,'#dbe2f2',fade(s.p.d));
 c.globalAlpha=1}
const hit=(x,y,pad)=>{let b=null,m=1e9;for(const s of shown){const d=Math.hypot(s.p.x-x,s.p.y-y);if(d<s.r+pad&&d<m){m=d;b=s.n}}return b||null},tagAt=(x,y)=>tags.find(t=>x>=t.x&&x<=t.x+t.w&&y>=t.y&&y<=t.y+t.h);
const zoom=f=>{const z=Math.max(.6,Math.min(5,(to&&to.zoom||cam.zoom)*f));fly({...(to||{}),zoom:z})},loc=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
const pt=new Map();let moved=0;
cv.addEventListener('pointerdown',e=>{if(!pt.size)moved=0;pt.set(e.pointerId,loc(e));cv.setPointerCapture(e.pointerId);to=null});
cv.addEventListener('pointermove',e=>{const n=loc(e),o=pt.get(e.pointerId);if(!o){const h=hit(...n,5);cv.style.cursor=h||tagAt(...n)?'pointer':'grab';if(h!==hov){hov=h;ask()}h&&e.pointerType==='mouse'?tip(h,e.clientX,e.clientY):hideTip();return}
 const dx=n[0]-o[0],dy=n[1]-o[1];moved+=Math.hypot(dx,dy);if(pt.size===1){hideTip();if(e.shiftKey){cam.px+=dx;cam.py+=dy}else if(moved>5){cam.yaw-=dx*.007;cam.pit=Math.max(-1.3,Math.min(1.3,cam.pit+dy*.007))}}else{cam.px+=dx/2;cam.py+=dy/2;const q=[...pt].find(z=>z[0]!==e.pointerId)[1],d0=Math.hypot(o[0]-q[0],o[1]-q[1]),d1=Math.hypot(n[0]-q[0],n[1]-q[1]);if(d0>5)cam.zoom=Math.max(.6,Math.min(5,cam.zoom*d1/d0))}pt.set(e.pointerId,n);ask()});
const up=e=>{if(!pt.delete(e.pointerId)||pt.size||moved>5||e.type==='pointercancel')return;const p=loc(e),h=hit(...p,e.pointerType==='mouse'?5:16),t=!h&&tagAt(...p);if(h)open(h);else if(t)fly({x:t.f.x,y:t.f.y,z:t.f.z,zoom:2.5,px:0,py:0});else if(sel)close()};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>{hideTip();if(hov){hov=null;ask()}});
cv.addEventListener('wheel',e=>{e.preventDefault();to=null;cam.zoom=Math.max(.6,Math.min(5,cam.zoom*Math.exp(-e.deltaY*(e.deltaMode?.05:.0014))));ask()},{passive:false});
cv.addEventListener('keydown',e=>{const k=e.key,m={ArrowLeft:['yaw',.18],ArrowRight:['yaw',-.18],ArrowUp:['pit',.14],ArrowDown:['pit',-.14]}[k];if(m){const v=cam[m[0]]+m[1];to=null;cam[m[0]]=m[0]==='pit'?Math.max(-1.3,Math.min(1.3,v)):v;ask()}else if(k==='+'||k==='=')zoom(1.3);else if(k==='-')zoom(1/1.3);else if(k==='0')reset();else return;e.preventDefault()});
const reset=()=>{const turn=Math.PI*2;cam.yaw=((cam.yaw%turn)+turn)%turn;setSpin(false);fly({...home})},setSpin=v=>{spin=v;$('spin').setAttribute('aria-pressed',v);ask()};
$('zin').onclick=()=>zoom(1.4);$('zout').onclick=()=>zoom(1/1.4);$('spin').onclick=()=>setSpin(!spin);$('home').onclick=reset;const face=(yaw,pit)=>{setSpin(false);fly({yaw,pit})};$('cfront').onclick=()=>face(0,0);$('cside').onclick=()=>face(Math.PI/2,0);$('ctop').onclick=()=>face(0,1.5);
const big=v=>{if(document.body.classList.contains('big')===v)return;document.body.classList.toggle('big',v);$('big').setAttribute('aria-pressed',v);$('big').textContent=v?'Exit full screen':'Full screen';size()};$('big').onclick=()=>big(!document.body.classList.contains('big'));
const size=()=>{const r=cv.getBoundingClientRect();if(!r.width)return;const d=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*d);cv.height=Math.round(H*d);c.setTransform(d,0,0,d,0,0);paint3()};new ResizeObserver(size).observe(cv);
return {big,N,F,ask,size,zoom,cam:()=>cam,shown:()=>shown,tags:()=>tags,go(n){const p=N.get(n);fly({x:p.x*.75,y:p.y*.75,z:p.z*.75,zoom:Math.max(cam.zoom,1.25),px:0,py:0})},show(v){on=v;if(v){size();ask()}}};
})();
