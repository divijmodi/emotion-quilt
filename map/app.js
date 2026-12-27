'use strict';
const CL=JSON.parse(document.getElementById('cdata').textContent);
const $=i=>document.getElementById(i),NS='http://www.w3.org/2000/svg';
const {emotions:E,links:L}=JSON.parse($('data').textContent),by=new Map(E.map(e=>[e.name,e]));
const el=(t,a,...k)=>put(document.createElement(t),a,k),sv=(t,a,...k)=>put(document.createElementNS(NS,t),a,k);
function put(n,a,k){for(const x in a||{}){const v=a[x];if(v==null||v===false)continue;x.startsWith('on')?n.addEventListener(x.slice(2),v):n.setAttribute(x,v===true?'':v)}for(const c of k.flat(5))if(c!=null)n.append(c);return n}
const REL={'commonly_co-occurs':0,blends_with:1,can_turn_into:2,contrasts_with:3,'triggers_as_meta-emotion':4};
const RKEY=['Often felt together','Can blend','Can lead to','Contrasts with','A feeling about a feeling'];
const EV={strong:'Strong evidence',moderate:'Moderate evidence',weak:'Weak evidence',theoretical:'Theory only','folk claim':'Popular belief, not tested'};
const EC=e=>e==='strong'||e==='moderate'||e==='weak'?'s-'+e:'s-dots',ORDER=['strong','moderate','weak','theoretical','folk claim'];
const say=l=>{const f=l.from===sel,face=/ face$/.test(l.blend);switch(l.relation){case 'commonly_co-occurs':return 'Often felt around the same time';case 'blends_with':return face?'Combine in posed faces':'Can blend'+(l.blend?' into '+l.blend:'');case 'can_turn_into':return f?'Can come next':'Can come before';case 'contrasts_with':return 'Contrasts with it';default:return f?'Can be a feeling about this one':'Can be what this feeling is about'}};
let view=3,all3=true,sel=null,all=false,kin=false,past=[];
const F={family:new Set(),type:new Set(),status:new Set(),relation:new Set(),evidence:new Set()};let cult='all';
const has=(k,v)=>!F[k].size||F[k].has(v),pass=e=>has('family',e.family)&&has('type',e.type)&&has('status',e.status)&&(cult==='all'||(cult==='only')===(e.type==='culture-specific'));
const vis=n=>n===sel||pass(by.get(n)),ok=l=>has('relation',l.relation)&&has('evidence',l.evidence)&&vis(l.from)&&vis(l.to);

// ---- patches
const PL=[['unpleasant','u'],['mixed','m'],['pleasant','p']],EN=[['stirred up','s'],['medium','m'],['calm','c']];
const MOTIF={s:'M0 12 6 0 12 12 18 0 24 12',m:'M0 8Q6 0 12 8T24 8',c:'M5 6h2M17 6h2M11 0h2M11 12h2'};
const COL={us:'#ff6f82',um:'#e87aa0',uc:'#c08ab8',ms:'#b394ff',mm:'#9b9cf2',mc:'#92a6e0',ps:'#3fd0c4',pm:'#58b8ec',pc:'#7fb2de'};
const Q=$('quilt'),btn=new Map();
const mark=e=>e.type==='culture-specific'?sv('svg',{viewBox:'0 0 10 10','aria-hidden':'true'},sv('path',{d:'M1.5 1.5 8.5 8.5M8.5 1.5 1.5 8.5'})):sv('svg',{viewBox:'0 0 10 10','aria-hidden':'true'},sv('circle',{cx:5,cy:5,r:3,class:e.band_confidence==='unsure'?null:'f'}));
Q.append(el('div',{class:'heads','aria-hidden':'true'},...PL.map(p=>el('b',{},p[0][0].toUpperCase()+p[0].slice(1)))));
const FAM=[...new Set(E.map(e=>e.family))];
for(const [en,ec] of EN)for(const [pl,pc] of PL){
 const m=E.filter(e=>e.pleasantness===pl&&e.energy===en).sort((a,b)=>FAM.indexOf(a.family)-FAM.indexOf(b.family)),id='pt'+pc+ec;
 const words=el('div',{class:'words'});for(const e of m){const b=el('button',{class:'w',type:'button',tabindex:-1,'data-n':e.name},mark(e),e.name);btn.set(e.name,b);words.append(b)}
 Q.append(el('section',{class:`patch p-${pc} e-${ec}`},sv('svg',{'aria-hidden':'true'},sv('defs',{},sv('pattern',{id,width:24,height:18,patternUnits:'userSpaceOnUse'},sv('path',{d:MOTIF[ec],stroke:'#fff','stroke-width':1.6,fill:'none'}))),sv('rect',{width:'100%',height:'100%',fill:`url(#${id})`})),el('h2',{},`${pl[0].toUpperCase()+pl.slice(1)}, ${en}`),words))}
const FB=$('fams'),fbtn=new Map();for(const f of FAM){const m=E.filter(e=>e.family===f),w=el('div',{class:'words'});for(const e of m){const k=PL.find(p=>p[0]===e.pleasantness)[1]+EN.find(p=>p[0]===e.energy)[1],g=mark(e);g.style.color=COL[k];const b=el('button',{class:'w',type:'button',tabindex:-1,'data-n':e.name},g,e.name);fbtn.set(e.name,b);w.append(b)}FB.append(el('section',{class:'fc'},el('h2',{},f+' ',el('small',{},m.length)),w))}
const list=[...Q.querySelectorAll('.w')];for(const [root,all_] of [[Q,list],[FB,[...FB.querySelectorAll('.w')]]]){all_[0].tabIndex=0;
root.addEventListener('click',ev=>{const b=ev.target.closest('.w');if(b)open(b.dataset.n,ev.detail===0);else if(sel)close()});
root.addEventListener('keydown',ev=>{const b=ev.target.closest('.w');if(!b)return;const list=all_.filter(x=>!x.hidden),i=list.indexOf(b);let t;
 if(ev.key==='ArrowRight')t=list[i+1];else if(ev.key==='ArrowLeft')t=list[i-1];else if(ev.key==='Home')t=list[0];else if(ev.key==='End')t=list[list.length-1];
 else if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){const d=ev.key==='ArrowDown'?1:-1,r=b.getBoundingClientRect(),x=r.left+r.width/2;let m=1e9;for(const o of list){const q=o.getBoundingClientRect(),dy=(q.top-r.top)*d;if(dy<8)continue;const s=dy*3+Math.abs(q.left+q.width/2-x);if(s<m){m=s;t=o}}}else return;
 ev.preventDefault();if(t){focusable(t);t.focus()}})}
function focusable(b){for(const o of b.closest('#quilt')?btn.values():fbtn.values())o.tabIndex=-1;b.tabIndex=0}
const host=()=>view===2?Q:view==='fam'?FB:null,cur=()=>view==='fam'?fbtn:btn;

// ---- threads
function draw(){const h=host();if(!h)return;const g=h.querySelector('.threads'),btn=cur(),o=h.getBoundingClientRect();g.replaceChildren();const R=n=>{const r=btn.get(n).getBoundingClientRect();return {x:r.left-o.left+r.width/2,y:r.top-o.top+r.height/2,w:r.width/2+2,h:r.height/2+1}};
 const edge=(c,x,y)=>{const dx=x-c.x,dy=y-c.y,t=Math.min(1,dx?c.w/Math.abs(dx):9,dy?c.h/Math.abs(dy):9);return [c.x+dx*t,c.y+dy*t]};
 const bg=sv('g',{class:'bg'}),fg=sv('g',{class:'fg'}),n=new Map();
 for(const l of [...L].sort((a,b)=>ORDER.indexOf(b.evidence)-ORDER.indexOf(a.evidence))){if(!ok(l))continue;const mine=l.from===sel||l.to===sel;if(!mine&&!all)continue;
  const A=R(l.from),B=R(l.to),k=[l.from,l.to].sort().join('|'),i=n.get(k)||0;n.set(k,i+1);const D=Math.hypot(B.x-A.x,B.y-A.y)||1,f=l.from<l.to?1:-1,bend=(Math.min(60,D*.16)+i*13)*(i%2?-1:1)*f,cx=(A.x+B.x)/2-(B.y-A.y)/D*bend,cy=(A.y+B.y)/2+(B.x-A.x)/D*bend+Math.min(18,D*.05);
  const [x1,y1]=edge(A,cx,cy),[x2,y2]=edge(B,cx,cy),d=`M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,r=REL[l.relation],firmLine=l.evidence==='strong'||l.evidence==='moderate',G=sv('g',{class:'r'+r});
  if(mine)G.append(sv('path',{class:'under',d,'stroke-width':firmLine?7:5}));G.append(sv('path',{class:'th '+EC(l.evidence),d,pathLength:mine&&firmLine?1:null}));
  if(mine&&(r===2||r===4)){const t=Math.atan2(y2-cy,x2-cx)*180/Math.PI;G.append(sv('path',{class:'needle',d:'M0 0-15-6-11 0-15 6Z',transform:`translate(${x2} ${y2}) rotate(${t})`}))}
  (mine?fg:bg).append(G)}
 g.append(bg,fg)}
let raf=0;const redraw=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})};for(const h of [Q,FB])new ResizeObserver(redraw).observe(h);if(document.fonts)document.fonts.ready.then(redraw);

// ---- panel
const go=(n,t)=>el('button',{class:'go lk',type:'button',onclick:()=>open(n,true)},t||n);
const text=s=>{const out=[];let i=0;for(const m of s.matchAll(/https?:\/\/[^\s|;"\]]+/g)){let u=m[0];while(/[.,]$/.test(u)||(u.endsWith(')')&&u.split('(').length<u.split(')').length))u=u.slice(0,-1);out.push(s.slice(i,m.index),el('a',{href:u,target:'_blank',rel:'noopener'},u.replace(/^https?:\/\/(www\.|doi\.org\/)?/,'').slice(0,46)));i=m.index+u.length}out.push(s.slice(i));return out};
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s,tidy=s=>cap(s.replace(/^\[([^\]]+)\]\s*/,'$1: ').replace(/\[(UNVERIFIED|CAUTION)(:?\s*)/gi,(_,k)=>k.toUpperCase()==='UNVERIFIED'?'[not verified ':'[take care: '));
const TY={'basic-candidate':'Candidate basic emotion',complex:'Complex emotion','social-self-conscious':'Social or self-conscious',epistemic:'About knowing',aesthetic:'Aesthetic','culture-specific':'Culture-specific','mood-or-borderline':'Mood or borderline'};
const SQ={direct:'Points to a direct source','second-hand':'Known through a second-hand source','single or limited':'Rests on limited sources','dictionary only':'Rests mainly on a dictionary',weak:'Weakly sourced'};
function render(){const e=by.get(sel),P=$('panel'),ls=L.filter(l=>l.from===sel||l.to===sel),shownL=ls.filter(ok).sort((a,b)=>ORDER.indexOf(a.evidence)-ORDER.indexOf(b.evidence)),cult_=e.type==='culture-specific',kids=E.filter(x=>x.parent===sel),made=L.filter(l=>l.blend===sel);
 const h=el('h2',{tabindex:-1,id:'ph'},e.name);
 P.replaceChildren();put(P,{},[past.length?el('button',{id:'back',type:'button',onclick:()=>{const n=past.pop();open(n,true,false,true)}},'Back to '+past[past.length-1]):null,h,el('button',{id:'x',type:'button','aria-label':'Close',onclick:()=>close(true)},sv('svg',{viewBox:'0 0 18 18','aria-hidden':'true'},sv('path',{d:'M2 2 16 16M16 2 2 16',stroke:'currentColor','stroke-width':2.4}))),
  el('p',{class:'where'},`${cap(e.pleasantness)}, ${e.energy}${e.band_confidence==='unsure'?' (a close call)':''}. `,el('button',{class:'go',type:'button','aria-pressed':String(kin),onclick:ev=>{kin=!kin;paint();ev.target.setAttribute('aria-pressed',kin)}},`${e.family} family`),cult_?el('span',{},el('br'),e.culture_or_language):null),
  el('p',{class:'mean'},cap(e.meaning)),
  el('dl',{},el('dt',{},'What can bring it on'),el('dd',{},cap(e.typical_trigger)),el('dt',{},'What it makes you want to do'),el('dd',{},cap(e.typical_urge))),
  cult_?el('p',{class:'small'},'No native speaker has reviewed this entry. The English meaning is approximate.'):null,
  e.status!=='widely accepted'?el('p',{class:'small'},e.status==='contested'?'Researchers disagree about this one as a distinct emotion.':'This sits on the edge of what counts as an emotion.'):null,
  el('h3',{},shownL.length===1?'1 thread':`${shownL.length||'No'} threads`),
  ls.length>shownL.length?el('p',{class:'small'},`${ls.length-shownL.length} hidden by your filters.`):null,
  !ls.length?el('p',{class:'small'},'No sourced link was found. That does not mean there is none.'):null,
  shownL.map(l=>{const o=l.from===sel?l.to:l.from;return el('div',{class:'row'},el('p',{},go(o)),sv('svg',{class:'r'+REL[l.relation],viewBox:'0 0 300 12',preserveAspectRatio:'none','aria-hidden':'true'},sv('path',{class:'th '+EC(l.evidence),d:'M8 6H292'})),el('p',{},say(l)+'. ',EV[l.evidence]+'.',l.relation==='blends_with'&&by.has(l.blend)?[' See ',go(l.blend),'.']:null),el('details',{},el('summary',{},'What this rests on'),l.how?el('p',{},cap(l.how)+'.'):null,el('p',{},tidy(l.evidence_note)),el('p',{},text(l.source))))}),
  made.length?[el('h3',{},'Described as a blend of'),made.map(l=>el('p',{class:'small'},go(l.from),' and ',go(l.to),'. '+EV[l.evidence]+'.'))]:null,
  e.similar_to?[el('h3',{},'Compare it with'),el('div',{class:'near'},e.similar_to.split('; ').map(n=>go(n)))]:null,
  el('h3',{},'More about it'),el('dl',{},e.parent&&by.has(e.parent)?[el('dt',{},'Grouped under'),el('dd',{},go(e.parent))]:null,kids.length?[el('dt',{},'Includes'),el('dd',{},el('div',{class:'near'},kids.map(k=>go(k.name))))]:null,!cult_&&e.culture_or_language?[el('dt',{},'Culture or language'),el('dd',{},cap(e.culture_or_language))]:null,e.appears_in&&!/^none/.test(e.appears_in)?[el('dt',{},'Lists that include it'),el('dd',{},e.appears_in.split(/;\s*/).join('; '))]:null,el('dt',{},'Sorted as'),el('dd',{},TY[e.type]+', '+e.status)),
  el('h3',{},'Source'),el('p',{class:'small'},SQ[e.source_quality]+'.'),el('details',{},el('summary',{},'Show source'),el('p',{},text(e.source)))]);
 P.scrollTop=0}
function paint(){const lk=new Set(L.filter(l=>ok(l)&&(l.from===sel||l.to===sel)).flatMap(l=>[l.from,l.to])),f=sel&&by.get(sel).family;for(const h of [Q,FB]){h.classList.toggle('has',!!sel);h.classList.toggle('all',all);h.classList.toggle('kin',kin&&!!sel)}
 for(const [n,b] of [...btn,...fbtn]){b.hidden=!vis(n);b.classList.toggle('me',n===sel);b.classList.toggle('on',n!==sel&&lk.has(n));b.classList.toggle('fam',by.get(n).family===f);n===sel?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')}
 for(const c of FB.querySelectorAll('.fc'))c.hidden=!c.querySelector('.w:not([hidden])');draw();S3.ask();tell()}
const small=()=>matchMedia('(max-width:820px)').matches;
function open(n,focus,quiet,back){if(sel&&sel!==n&&!back)past.push(sel);sel=n;hideTip();$('panel').hidden=false;document.body.classList.toggle('open',true);render();paint();focusable(btn.get(n));focusable(fbtn.get(n));if(!quiet)history.replaceState(null,'','#'+encodeURIComponent(n));
 if(focus)$('ph').focus({preventScroll:true});if(view===3){S3.go(n);if(!quiet&&small()){const y=$('stage').getBoundingClientRect().top;if(y<0||y>60)scrollTo({top:scrollY+y-4})}return}if(quiet||!host())return;const r=cur().get(n).getBoundingClientRect(),bot=small()?innerHeight*.44:innerHeight-20;if(r.top<20||r.bottom>bot)scrollTo({top:scrollY+r.top-bot*.4})}
function close(back){const b=view===3?$('space'):host()?cur().get(sel):document.querySelector('.views [aria-pressed=true]');sel=null;past=[];kin=false;$('panel').hidden=true;document.body.classList.remove('open');paint();history.replaceState(null,'','#');if(back&&b)b.focus({preventScroll:true})}
addEventListener('keydown',ev=>{if(ev.key!=='Escape')return;if(!$('filters').hidden)return filt(false,true);if(!sel&&document.body.classList.contains('big'))return S3.big(false);if(sel&&!(document.activeElement===$('q')&&!$('hits').hidden))close(true)});
addEventListener('hashchange',()=>{const n=hash();if(n&&n!==sel)open(n)});const hash=()=>{try{const n=decodeURIComponent(location.hash.slice(1));return by.has(n)?n:null}catch{return null}};
$('all').onclick=()=>{const v=view===3?all3=!all3:all=!all;$('all').setAttribute('aria-pressed',v);paint()};
// ---- filters
const EVN={strong:'Strong',moderate:'Moderate',weak:'Weak',theoretical:'Theory only','folk claim':'Popular belief'},STN={'widely accepted':'Widely accepted',contested:'Contested',borderline:'Borderline'};
function filt(o,back){$('filters').hidden=!o;$('bfil').setAttribute('aria-expanded',o);if(back)$('bfil').focus()}
function applied(){const n=Object.values(F).reduce((s,x)=>s+x.size,0)+(cult!=='all');$('bfil').textContent=n?'Filters ('+n+')':'Filters';if(sel){const y=$('panel').scrollTop;render();$('panel').scrollTop=y}paint();if(view==='table')table()}
function buildF(){const cnt=(a,k,v)=>a.filter(x=>x[k]===v).length,g=(t,k,vals,arr,two)=>el('fieldset',{},el('legend',{},t),el('div',{class:two?'two':null},vals.map(([v,n])=>el('label',{},el('input',{type:'checkbox',onchange:e=>{e.target.checked?F[k].add(v):F[k].delete(v);applied()}}),n,el('small',{},cnt(arr,k,v))))));
 $('filters').replaceChildren(g('Family','family',FAM.map(f=>[f,f]),E,true),g('Kind of feeling','type',Object.entries(TY),E),
  el('div',{},g('Do researchers accept it?','status',Object.entries(STN),E),el('fieldset',{},el('legend',{},'Culture-specific words'),[['all','Show with the rest'],['only','Show only these'],['hide','Hide these']].map(([v,n])=>el('label',{},el('input',{type:'radio',name:'cu',checked:v==='all',onchange:()=>{cult=v;applied()}}),n)))),
  g('Threads: how they connect','relation',Object.keys(REL).map(k=>[k,RKEY[REL[k]]]),L),g('Threads: evidence','evidence',Object.entries(EVN),L),
  el('div',{class:'end'},el('button',{class:'t',type:'button',onclick:()=>{for(const k in F)F[k].clear();cult='all';buildF();applied()}},'Clear filters'),el('button',{class:'t',type:'button',onclick:()=>filt(false,true)},'Done'),el('span',{class:'small'},'Nothing ticked in a group means everything in it is shown.')))}
buildF();$('bfil').onclick=()=>filt($('filters').hidden);
function tell(){const n=E.filter(pass).length,m=L.filter(ok).length;$('status').textContent=view==='claims'?CL.length+' popular claims, each checked against a source.':(n===E.length?'All '+n+' feelings shown':n?n+' of '+E.length+' feelings match your filters':'No feelings match. Try clearing a filter')+(view===3&&all3||view!==3&&all||view==='table'?', with '+m+' thread'+(m===1?'':'s')+'.':'.')}
// ---- table
let so={f:[0,1],l:[0,1]};const PO=['unpleasant','mixed','pleasant'],EO=['calm','medium','stirred up'];
function table(){const FC=[['Feeling',e=>e.name],['Family',e=>e.family],['Meaning',e=>e.meaning,1],['Kind',e=>TY[e.type]],['Pleasantness',e=>e.pleasantness,0,e=>PO.indexOf(e.pleasantness)],['Energy',e=>e.energy,0,e=>EO.indexOf(e.energy)],['Accepted?',e=>STN[e.status]],['Culture or language',e=>e.culture_or_language],['Sourcing',e=>e.source_quality]],
  LC=[['From',l=>l.from],['To',l=>l.to],['Connection',l=>RKEY[REL[l.relation]]],['Blend named',l=>l.blend],['Evidence',l=>EVN[l.evidence],0,l=>ORDER.indexOf(l.evidence)],['Suggested explanation',l=>l.how,1],['What it rests on',l=>tidy(l.evidence_note),1],['Source',l=>l.source,1]];
 const mk=(key,title,C,rows,links,file)=>{const [ci,d]=so[key],k=C[ci][3]||(x=>fold(C[ci][1](x)||''));rows=[...rows].sort((x,y)=>{const p=k(x),q=k(y);return (p<q?-1:p>q?1:0)*d});
  const csv=()=>{const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"',b=new Blob(['\ufeff'+[C.map(c=>q(c[0])).join(),...rows.map(r=>C.map(c=>q(c[1](r))).join())].join('\r\n')],{type:'text/csv'}),u=URL.createObjectURL(b);el('a',{href:u,download:file}).click();setTimeout(()=>URL.revokeObjectURL(u),2e3)};
  const order=i=>i!==ci?'':', '+(C[i][3]?(d>0?'low to high':'high to low'):(d>0?'A to Z':'Z to A')),sortBy=i=>{so[key]=[i,i===ci?-d:1];table();document.querySelector('[data-s="'+key+i+'"]').focus({preventScroll:true})};
  const hd=C.map((c,i)=>el('th',{scope:'col','aria-sort':i===ci?(d>0?'ascending':'descending'):null},el('button',{type:'button','data-s':key+i,onclick:()=>sortBy(i)},c[0]+order(i))));
  const cell=(r,c,i)=>el('td',{class:c[2]?'wide':null},i<links?go(c[1](r)):c[0]==='Source'?text(c[1](r)):cap(c[1](r)||''));
  return [el('div',{class:'tb'},el('h2',{},title+' ('+rows.length+')'),el('button',{class:'lk',type:'button',onclick:csv},'Download these rows')),
   el('div',{class:'tw',tabindex:0,role:'region','aria-label':title},el('table',{},el('thead',{},el('tr',{},hd)),el('tbody',{},rows.map(r=>el('tr',{},C.map((c,i)=>cell(r,c,i)))))))]};
 $('table').replaceChildren(...mk('f','Feelings',FC,E.filter(pass),1,'emotion-quilt-feelings.csv'),...mk('l','Threads',LC,L.filter(ok),2,'emotion-quilt-threads.csv'))}
// ---- popular claims
$('claims').append(...[...new Set(CL.map(c=>c.topic))].flatMap(t=>[el('h2',{},t),...CL.filter(c=>c.topic===t).map(c=>el('div',{class:'cl'},el('h3',{},c.claim),el('div',{},el('p',{},c.verdict),el('p',{class:'small'},text(c.source)))))]));
// ---- hover notes
function tip(n,x,y){const e=by.get(n),b=$('tipbox');b.replaceChildren(el('b',{},n),el('br'),cap(e.meaning),el('br'),el('small',{},e.family+' family'));b.hidden=false;b.style.left=Math.max(6,Math.min(innerWidth-b.offsetWidth-8,x+16))+'px';b.style.top=(y+18+b.offsetHeight>innerHeight?y-b.offsetHeight-12:y+18)+'px'}
function hideTip(){$('tipbox').hidden=true}
for(const h of [Q,FB]){h.addEventListener('pointermove',e=>{const b=e.target.closest('.w');b&&e.pointerType==='mouse'?tip(b.dataset.n,e.clientX,e.clientY):hideTip()});h.addEventListener('pointerleave',hideTip)}
$('how').onclick=()=>{$('key').scrollIntoView();$('key').focus({preventScroll:true})};
const dark=v=>{document.documentElement.dataset.theme=v?'dark':'light';$('theme').setAttribute('aria-pressed',v)};{let v=null;try{v=localStorage.getItem('eq-dark')}catch{}dark(v===null?matchMedia('(prefers-color-scheme:dark)').matches:v==='1')}
$('theme').onclick=()=>{const v=document.documentElement.dataset.theme!=='dark';dark(v);try{localStorage.setItem('eq-dark',v?'1':'0')}catch{}};

// ---- search
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();let hi=0,H=[];
function find(){const q=fold($('q').value.trim());H=!q?[]:E.map(e=>{const n=fold(e.name),i=n.indexOf(q);return {e,s:n===q?0:i===0?1:i>0?2:fold(e.meaning+' '+e.culture_or_language).includes(q)?3:9}}).filter(x=>x.s<9).sort((a,b)=>a.s-b.s).slice(0,7).map(x=>x.e);hi=0;hits(!!q)}
function hits(show){const u=$('hits');u.hidden=!show;$('q').setAttribute('aria-expanded',show);u.replaceChildren(...(H.length?H.map((e,i)=>el('li',{role:'option',id:'h'+i,'aria-selected':String(i===hi),onmousedown:ev=>{ev.preventDefault();pick(e)}},e.name,el('small',{},cap(e.meaning)))):[el('li',{role:'option','aria-disabled':'true'},'No match. Try a simpler word.')]));show&&H.length?$('q').setAttribute('aria-activedescendant','h'+hi):$('q').removeAttribute('aria-activedescendant')}
const pick=e=>{$('q').value='';H=[];hits(false);if(view==='claims')setView(3);if(!pass(e)){for(const k in F)F[k].clear();cult='all';buildF();applied()}open(e.name,true)};
$('q').addEventListener('input',find);$('q').addEventListener('blur',()=>hits(false));$('q').addEventListener('keydown',ev=>{if(ev.key==='Enter'&&H[hi])pick(H[hi]);else if(ev.key==='Escape')hits(false);else if(H.length&&(ev.key==='ArrowDown'||ev.key==='ArrowUp')){ev.preventDefault();hi=(hi+(ev.key==='ArrowDown'?1:H.length-1))%H.length;hits(true)}});

// ---- words around the quilt
const LEDE={3:' human feelings, gathered into 18 families. Turn the map, then choose a feeling to see the threads that tie it to others.',2:' human feelings, sewn where they sit between pleasant and unpleasant, calm and stirred up. Choose one to see its threads.',fam:' human feelings, sorted by family. Choose one to see its threads.',table:' human feelings and every thread between them. Choose a column heading to sort.'};
function setView(v){view=v;if(v!==3)S3.big(false);hideTip();for(const [k,id] of [[3,'stage'],[2,'quilt'],['fam','fams'],['table','table'],['claims','claims']])$(id).hidden=k!==v;for(const b of document.querySelectorAll('.views button'))b.setAttribute('aria-pressed',b.dataset.v===String(v));
 const map=v===3||!!host();$('all').hidden=!map;$('bfil').hidden=v==='claims';if(v==='claims')filt(false);$('all').setAttribute('aria-pressed',v===3?all3:all);document.body.classList.toggle('wide',v!==3&&v!==2);
 $('lede').textContent=v==='claims'?'Things people often say about emotions, and what the research supports. Some are partly true.':E.length+LEDE[v];S3.show(v===3);if(v==='claims'&&sel)close();if(v==='table')table();paint();if(sel)open(sel,false,true)}
for(const b of document.querySelectorAll('.views button'))b.onclick=()=>setView(+b.dataset.v||b.dataset.v);
const line=(c,r)=>sv('svg',{width:74,height:20,viewBox:'0 0 74 20',class:'r'+r,'aria-hidden':'true'},sv('path',{class:'th '+c,d:'M8 10H66'})),knot=e=>{const s=mark(e);s.setAttribute('width',20);s.setAttribute('height',20);for(const p of s.children){p.setAttribute('stroke','#fff');p.setAttribute('stroke-width',1.6);p.setAttribute('fill',p.getAttribute('class')==='f'?'#fff':'none')}return s};
const no=new Set(L.flatMap(l=>[l.from,l.to]));
$('key').append(el('div',{},el('h2',{},'Thread colours'),el('ul',{},RKEY.map((t,i)=>el('li',{},line('s-moderate',i),t)))),
 el('div',{},el('h2',{},'Stitches'),el('ul',{},[['s-strong','Strong evidence'],['s-moderate','Moderate evidence'],['s-weak','Weak evidence'],['s-dots','Theory or popular belief']].map(([c,t])=>el('li',{},line(c,3),t))),el('ul',{},[[{},'A feeling'],[{band_confidence:'unsure'},'A feeling whose colour and patch were a close call'],[{type:'culture-specific'},'A word from a particular culture or language']].map(([e,t])=>el('li',{},knot(e),t)))),
 el('div',{},el('h2',{},'Read with care'),el('p',{},'In 3D, feelings are grouped by family. The distance between them does not measure anything. Drag to turn, scroll or pinch to zoom, hold Shift while dragging to move, and choose a family name to fly to it.'),el('p',{},'Colour, and the patch in the 2D quilt, show how pleasant and how stirred up a feeling is. An AI judged this from each definition. It is not a measurement.'),el('p',{},'A thread is a tendency found in studies or proposed in theory. It does not prove that one feeling causes another.'),el('p',{},`${E.filter(e=>!no.has(e.name)).length} feelings have no thread because no sourced link was found. No expert has reviewed this map, and it is not medical advice.`)));
const deg=n=>L.filter(l=>l.from===n||l.to===n).length;
$('idle').append(el('h2',{},'Most threads'),el('div',{class:'near'},E.map(e=>[e.name,deg(e.name)]).sort((x,y)=>y[1]-x[1]).slice(0,8).map(([n,c])=>go(n,n+', '+c))),el('p',{class:'small'},'Some feelings have been studied far more than others, so more threads does not mean a more important feeling.'));
/*SPACE*/
setView(3);const first=hash();if(first)open(first,false,true);
