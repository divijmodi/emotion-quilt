'use strict';
const $=i=>document.getElementById(i),NS='http://www.w3.org/2000/svg';
const {emotions:E,links:L}=JSON.parse($('data').textContent),by=new Map(E.map(e=>[e.name,e]));
const el=(t,a,...k)=>put(document.createElement(t),a,k),sv=(t,a,...k)=>put(document.createElementNS(NS,t),a,k);
function put(n,a,k){for(const x in a||{}){const v=a[x];if(v==null||v===false)continue;x.startsWith('on')?n.addEventListener(x.slice(2),v):n.setAttribute(x,v===true?'':v)}for(const c of k.flat(5))if(c!=null)n.append(c);return n}
const REL={'commonly_co-occurs':0,blends_with:1,can_turn_into:2,contrasts_with:3,'triggers_as_meta-emotion':4};
const RKEY=['Often felt together','Can blend','Can lead to','Contrasts with','A feeling about a feeling'];
const EV={strong:'Strong evidence',moderate:'Moderate evidence',weak:'Weak evidence',theoretical:'Theory only','folk claim':'Popular belief, not tested'};
const EC=e=>e==='strong'||e==='moderate'||e==='weak'?'s-'+e:'s-dots',ORDER=['strong','moderate','weak','theoretical','folk claim'];
const say=l=>{const f=l.from===sel,face=/ face$/.test(l.blend);switch(l.relation){case 'commonly_co-occurs':return 'Often felt around the same time';case 'blends_with':return face?'Combine in posed faces':'Can blend'+(l.blend?' into '+l.blend:'');case 'can_turn_into':return f?'Can come next':'Can come before';case 'contrasts_with':return 'Contrasts with it';default:return f?'Can be a feeling about this one':'Can be what this feeling is about'}};
let view=3,all3=true,sel=null,all=false,firm=false,kin=false;
const ok=l=>!firm||l.evidence==='strong'||l.evidence==='moderate';

// ---- patches
const PL=[['unpleasant','u'],['mixed','m'],['pleasant','p']],EN=[['stirred up','s'],['medium','m'],['calm','c']];
const MOTIF={s:'M0 12 6 0 12 12 18 0 24 12',m:'M0 8Q6 0 12 8T24 8',c:'M5 6h2M17 6h2M11 0h2M11 12h2'};
const Q=$('quilt'),btn=new Map();
const mark=e=>e.type==='culture-specific'?sv('svg',{viewBox:'0 0 10 10','aria-hidden':'true'},sv('path',{d:'M1.5 1.5 8.5 8.5M8.5 1.5 1.5 8.5'})):sv('svg',{viewBox:'0 0 10 10','aria-hidden':'true'},sv('circle',{cx:5,cy:5,r:3,class:e.band_confidence==='unsure'?null:'f'}));
Q.append(el('div',{class:'heads','aria-hidden':'true'},...PL.map(p=>el('b',{},p[0][0].toUpperCase()+p[0].slice(1)))));
const FAM=[...new Set(E.map(e=>e.family))];
for(const [en,ec] of EN)for(const [pl,pc] of PL){
 const m=E.filter(e=>e.pleasantness===pl&&e.energy===en).sort((a,b)=>FAM.indexOf(a.family)-FAM.indexOf(b.family)),id='pt'+pc+ec;
 const words=el('div',{class:'words'});for(const e of m){const b=el('button',{class:'w',type:'button',tabindex:-1,'data-n':e.name},mark(e),e.name);btn.set(e.name,b);words.append(b)}
 Q.append(el('section',{class:`patch p-${pc} e-${ec}`},sv('svg',{'aria-hidden':'true'},sv('defs',{},sv('pattern',{id,width:24,height:18,patternUnits:'userSpaceOnUse'},sv('path',{d:MOTIF[ec],stroke:'#fff','stroke-width':1.6,fill:'none'}))),sv('rect',{width:'100%',height:'100%',fill:`url(#${id})`})),el('h2',{},`${pl[0].toUpperCase()+pl.slice(1)}, ${en}`),words))}
const list=[...Q.querySelectorAll('.w')];list[0].tabIndex=0;
Q.addEventListener('click',ev=>{const b=ev.target.closest('.w');if(b)open(b.dataset.n,ev.detail===0);else if(sel)close()});
Q.addEventListener('keydown',ev=>{const b=ev.target.closest('.w');if(!b)return;const i=list.indexOf(b);let t;
 if(ev.key==='ArrowRight')t=list[i+1];else if(ev.key==='ArrowLeft')t=list[i-1];else if(ev.key==='Home')t=list[0];else if(ev.key==='End')t=list[list.length-1];
 else if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){const d=ev.key==='ArrowDown'?1:-1,r=b.getBoundingClientRect(),x=r.left+r.width/2;let m=1e9;for(const o of list){const q=o.getBoundingClientRect(),dy=(q.top-r.top)*d;if(dy<8)continue;const s=dy*3+Math.abs(q.left+q.width/2-x);if(s<m){m=s;t=o}}}else return;
 ev.preventDefault();if(t){focusable(t);t.focus()}});
const focusable=b=>{for(const o of list)o.tabIndex=-1;b.tabIndex=0};

// ---- threads
function draw(){if(view===3)return;const g=$('threads'),o=Q.getBoundingClientRect();g.replaceChildren();const R=n=>{const r=btn.get(n).getBoundingClientRect();return {x:r.left-o.left+r.width/2,y:r.top-o.top+r.height/2,w:r.width/2+2,h:r.height/2+1}};
 const edge=(c,x,y)=>{const dx=x-c.x,dy=y-c.y,t=Math.min(1,dx?c.w/Math.abs(dx):9,dy?c.h/Math.abs(dy):9);return [c.x+dx*t,c.y+dy*t]};
 const bg=sv('g',{class:'bg'}),fg=sv('g',{class:'fg'}),n=new Map();
 for(const l of [...L].sort((a,b)=>ORDER.indexOf(b.evidence)-ORDER.indexOf(a.evidence))){if(!ok(l))continue;const mine=l.from===sel||l.to===sel;if(!mine&&!all)continue;
  const A=R(l.from),B=R(l.to),k=[l.from,l.to].sort().join('|'),i=n.get(k)||0;n.set(k,i+1);const D=Math.hypot(B.x-A.x,B.y-A.y)||1,f=l.from<l.to?1:-1,bend=(Math.min(60,D*.16)+i*13)*(i%2?-1:1)*f,cx=(A.x+B.x)/2-(B.y-A.y)/D*bend,cy=(A.y+B.y)/2+(B.x-A.x)/D*bend+Math.min(18,D*.05);
  const [x1,y1]=edge(A,cx,cy),[x2,y2]=edge(B,cx,cy),d=`M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,r=REL[l.relation],firmLine=l.evidence==='strong'||l.evidence==='moderate',G=sv('g',{class:'r'+r});
  if(mine)G.append(sv('path',{class:'under',d,'stroke-width':firmLine?7:5}));G.append(sv('path',{class:'th '+EC(l.evidence),d,pathLength:mine&&firmLine?1:null}));
  if(mine&&(r===2||r===4)){const t=Math.atan2(y2-cy,x2-cx)*180/Math.PI;G.append(sv('path',{class:'needle',d:'M0 0-15-6-11 0-15 6Z',transform:`translate(${x2} ${y2}) rotate(${t})`}))}
  (mine?fg:bg).append(G)}
 g.append(bg,fg)}
let raf=0;const redraw=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})};new ResizeObserver(redraw).observe(Q);if(document.fonts)document.fonts.ready.then(redraw);

// ---- panel
const go=(n,t)=>el('button',{class:'go',type:'button',onclick:()=>open(n,true)},t||n);
const text=s=>{const out=[];let i=0;for(const m of s.matchAll(/https?:\/\/[^\s|;"\]]+/g)){let u=m[0];while(/[.,]$/.test(u)||(u.endsWith(')')&&u.split('(').length<u.split(')').length))u=u.slice(0,-1);out.push(s.slice(i,m.index),el('a',{href:u,target:'_blank',rel:'noopener'},u.replace(/^https?:\/\/(www\.|doi\.org\/)?/,'').slice(0,46)));i=m.index+u.length}out.push(s.slice(i));return out};
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s,tidy=s=>cap(s.replace(/^\[([^\]]+)\]\s*/,'$1: ').replace(/\[(UNVERIFIED|CAUTION)(:?\s*)/gi,(_,k)=>k.toUpperCase()==='UNVERIFIED'?'[not verified ':'[take care: '));
const SQ={direct:'Points to a direct source','second-hand':'Known through a second-hand source','single or limited':'Rests on limited sources','dictionary only':'Rests mainly on a dictionary',weak:'Weakly sourced'};
function render(){const e=by.get(sel),P=$('panel'),ls=L.filter(l=>l.from===sel||l.to===sel),vis=ls.filter(ok).sort((a,b)=>ORDER.indexOf(a.evidence)-ORDER.indexOf(b.evidence)),cult=e.type==='culture-specific';
 const h=el('h2',{tabindex:-1,id:'ph'},e.name);
 P.replaceChildren();put(P,{},[h,el('button',{id:'x',type:'button','aria-label':'Close',onclick:()=>close(true)},sv('svg',{viewBox:'0 0 18 18','aria-hidden':'true'},sv('path',{d:'M2 2 16 16M16 2 2 16',stroke:'currentColor','stroke-width':2.4}))),
  el('p',{class:'where'},`${cap(e.pleasantness)}, ${e.energy}${e.band_confidence==='unsure'?' (a close call)':''}. `,el('button',{class:'go',type:'button','aria-pressed':String(kin),onclick:ev=>{kin=!kin;paint();ev.target.setAttribute('aria-pressed',kin)}},`${e.family} family`),cult?el('span',{},el('br'),e.culture_or_language):null),
  el('p',{class:'mean'},cap(e.meaning)),
  el('dl',{},el('dt',{},'What can bring it on'),el('dd',{},cap(e.typical_trigger)),el('dt',{},'What it makes you want to do'),el('dd',{},cap(e.typical_urge))),
  cult?el('p',{class:'small'},'No native speaker has reviewed this entry. The English meaning is approximate.'):null,
  e.status!=='widely accepted'?el('p',{class:'small'},e.status==='contested'?'Researchers disagree about this one as a distinct emotion.':'This sits on the edge of what counts as an emotion.'):null,
  el('h3',{},vis.length===1?'1 thread':`${vis.length||'No'} threads`),
  ls.length>vis.length?el('p',{class:'small'},`${ls.length-vis.length} with weaker evidence hidden.`):null,
  !ls.length?el('p',{class:'small'},'No sourced link was found. That does not mean there is none.'):null,
  vis.map(l=>{const o=l.from===sel?l.to:l.from;return el('div',{class:'row'},el('p',{},go(o)),sv('svg',{class:'r'+REL[l.relation],viewBox:'0 0 300 12',preserveAspectRatio:'none','aria-hidden':'true'},sv('path',{class:'th '+EC(l.evidence),d:'M8 6H292'})),el('p',{},say(l)+'. ',EV[l.evidence]+'.'),el('details',{},el('summary',{},'What this rests on'),l.how?el('p',{},cap(l.how)+'.'):null,el('p',{},tidy(l.evidence_note)),el('p',{},text(l.source))))}),
  e.similar_to?[el('h3',{},'Compare it with'),el('div',{class:'near'},e.similar_to.split('; ').map(n=>go(n)))]:null,
  el('h3',{},'Source'),el('p',{class:'small'},SQ[e.source_quality]+'.'),el('details',{},el('summary',{},'Show source'),el('p',{},text(e.source)))]);
 P.scrollTop=0}
function paint(){const lk=new Set(L.filter(l=>ok(l)&&(l.from===sel||l.to===sel)).flatMap(l=>[l.from,l.to])),f=sel&&by.get(sel).family;Q.classList.toggle('has',!!sel);Q.classList.toggle('all',all);Q.classList.toggle('kin',kin&&!!sel);
 for(const [n,b] of btn){b.classList.toggle('me',n===sel);b.classList.toggle('on',n!==sel&&lk.has(n));b.classList.toggle('fam',by.get(n).family===f);n===sel?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')}
 draw();S3.ask()}
const small=()=>matchMedia('(max-width:820px)').matches;
function open(n,focus,quiet){sel=n;$('panel').hidden=false;document.body.classList.toggle('open',true);render();paint();focusable(btn.get(n));if(!quiet)history.replaceState(null,'','#'+encodeURIComponent(n));
 if(focus)$('ph').focus({preventScroll:true});if(view===3){S3.go(n);if(!quiet&&small()){const y=$('stage').getBoundingClientRect().top;if(y<0||y>60)scrollTo({top:scrollY+y-4})}return}if(quiet)return;const r=btn.get(n).getBoundingClientRect(),bot=small()?innerHeight*.44:innerHeight-20;if(r.top<20||r.bottom>bot)scrollTo({top:scrollY+r.top-bot*.4})}
function close(back){const b=btn.get(sel);sel=null;kin=false;$('panel').hidden=true;document.body.classList.remove('open');paint();history.replaceState(null,'','#');if(back&&b)(view===3?$('space'):b).focus({preventScroll:true})}
addEventListener('keydown',ev=>{if(ev.key==='Escape'&&sel&&!(document.activeElement===$('q')&&!$('hits').hidden))close(true)});
addEventListener('hashchange',()=>{const n=hash();if(n&&n!==sel)open(n)});const hash=()=>{try{const n=decodeURIComponent(location.hash.slice(1));return by.has(n)?n:null}catch{return null}};
const tog=(id,f)=>$(id).addEventListener('click',()=>{const v=f();$(id).setAttribute('aria-pressed',v);if(sel&&id==='firm')render();paint()});tog('all',()=>view===3?all3=!all3:all=!all);tog('firm',()=>firm=!firm);

// ---- search
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();let hi=0,H=[];
function find(){const q=fold($('q').value.trim());H=!q?[]:E.map(e=>{const n=fold(e.name),i=n.indexOf(q);return {e,s:n===q?0:i===0?1:i>0?2:fold(e.meaning+' '+e.culture_or_language).includes(q)?3:9}}).filter(x=>x.s<9).sort((a,b)=>a.s-b.s).slice(0,7).map(x=>x.e);hi=0;hits(!!q)}
function hits(show){const u=$('hits');u.hidden=!show;$('q').setAttribute('aria-expanded',show);u.replaceChildren(...(H.length?H.map((e,i)=>el('li',{role:'option',id:'h'+i,'aria-selected':String(i===hi),onmousedown:ev=>{ev.preventDefault();pick(e)}},e.name,el('small',{},cap(e.meaning)))):[el('li',{role:'option','aria-disabled':'true'},'No match. Try a simpler word.')]));show&&H.length?$('q').setAttribute('aria-activedescendant','h'+hi):$('q').removeAttribute('aria-activedescendant')}
const pick=e=>{$('q').value='';H=[];hits(false);open(e.name,true)};
$('q').addEventListener('input',find);$('q').addEventListener('blur',()=>hits(false));$('q').addEventListener('keydown',ev=>{if(ev.key==='Enter'&&H[hi])pick(H[hi]);else if(ev.key==='Escape')hits(false);else if(H.length&&(ev.key==='ArrowDown'||ev.key==='ArrowUp')){ev.preventDefault();hi=(hi+(ev.key==='ArrowDown'?1:H.length-1))%H.length;hits(true)}});

// ---- words around the quilt
function setView(v){view=v;$('stage').hidden=v!==3;Q.hidden=v===3;$('v3').setAttribute('aria-pressed',v===3);$('v2').setAttribute('aria-pressed',v===2);$('all').setAttribute('aria-pressed',v===3?all3:all);$('lede').textContent=E.length+(v===3?' human feelings, gathered into 18 families. Turn the map, then choose a feeling to see the threads that tie it to others.':' human feelings, sewn where they sit between pleasant and unpleasant, calm and stirred up. Choose one to see the threads that tie it to others.');S3.show(v===3);paint();if(sel)open(sel,false,true)}
$('v3').onclick=()=>setView(3);$('v2').onclick=()=>setView(2);
const line=(c,r)=>sv('svg',{width:74,height:20,viewBox:'0 0 74 20',class:'r'+r,'aria-hidden':'true'},sv('path',{class:'th '+c,d:'M8 10H66'})),knot=e=>{const s=mark(e);s.setAttribute('width',20);s.setAttribute('height',20);for(const p of s.children){p.setAttribute('stroke','#fff');p.setAttribute('stroke-width',1.6);p.setAttribute('fill',p.getAttribute('class')==='f'?'#fff':'none')}return s};
const no=new Set(L.flatMap(l=>[l.from,l.to]));
$('key').append(el('div',{},el('h2',{},'Thread colours'),el('ul',{},RKEY.map((t,i)=>el('li',{},line('s-moderate',i),t)))),
 el('div',{},el('h2',{},'Stitches'),el('ul',{},[['s-strong','Strong evidence'],['s-moderate','Moderate evidence'],['s-weak','Weak evidence'],['s-dots','Theory or popular belief']].map(([c,t])=>el('li',{},line(c,3),t))),el('ul',{},[[{},'A feeling'],[{band_confidence:'unsure'},'A feeling whose colour and patch were a close call'],[{type:'culture-specific'},'A word from a particular culture or language']].map(([e,t])=>el('li',{},knot(e),t)))),
 el('div',{},el('h2',{},'Read with care'),el('p',{},'In 3D, feelings are grouped by family. The distance between them does not measure anything.'),el('p',{},'Colour, and the patch in the 2D quilt, show how pleasant and how stirred up a feeling is. An AI judged this from each definition. It is not a measurement.'),el('p',{},'A thread is a tendency found in studies or proposed in theory. It does not prove that one feeling causes another.'),el('p',{},`${E.filter(e=>!no.has(e.name)).length} feelings have no thread because no sourced link was found. No expert has reviewed this map, and it is not medical advice.`)));
const deg=n=>L.filter(l=>l.from===n||l.to===n).length;
$('idle').append(el('h2',{},'Most threads'),el('div',{class:'near'},E.map(e=>[e.name,deg(e.name)]).sort((x,y)=>y[1]-x[1]).slice(0,8).map(([n,c])=>go(n,n+', '+c))),el('p',{class:'small'},'Some feelings have been studied far more than others, so more threads does not mean a more important feeling.'));
/*SPACE*/
setView(3);const first=hash();if(first)open(first,false,true);
