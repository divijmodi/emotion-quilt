// Builds the files an AI reads, from ../data. Run: node ai/build.js
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(R,f),'utf8').replace(/\r/g,'');
const write=(f,t)=>{const p=path.join(R,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,t.trim()+'\n');console.log(f,Buffer.byteLength(t))};
function csv(t){const O=[];let r=[],f='',q=false;t=t.replace(/^\uFEFF/,'');for(let i=0;i<t.length;i++){const c=t[i];
  if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
  else if(c==='"')q=true;else if(c===','){r.push(f);f=''}else if(c==='\n'){r.push(f);O.push(r);r=[];f=''}else f+=c}
  if(f||r.length){r.push(f);O.push(r)}const h=O.shift();return O.filter(x=>x.length===h.length).map(x=>Object.fromEntries(h.map((k,i)=>[k,x[i]])))}
const {emotions:E,links:L}=JSON.parse(read('data/emotions.json')),C=csv(read('data/claims.csv')),core=read('ai/core.md').trim();
const REPO='https://github.com/divijmodi/emotion-quilt',dot=s=>/[.?!]$/.test(s)?s:s+'.';

const common=e=>/^Cross-cultural or English/i.test(e.culture_or_language||'Cross-cultural or English');
const feelings=(src,list=E)=>{const by={};list.forEach(e=>(by[e.family]=by[e.family]||[]).push(e));
  return Object.keys(by).sort().map(f=>`### ${f}\n\n`+by[f].map(e=>{
    const tag=[e.pleasantness,e.energy].filter(Boolean).join(', ');
    let s=`- **${e.name}** (${tag}): ${common(e)?'':`Language or culture: ${dot(e.culture_or_language)} Not reviewed by a native speaker. Meaning: `}${dot(e.meaning)}`;
    if(e.typical_trigger)s+=` Often follows: ${dot(e.typical_trigger)}`;
    if(e.typical_urge)s+=` Urge: ${dot(e.typical_urge)}`;
    if(e.similar_to)s+=` Compare with: ${e.similar_to.replace(/; /g,', ')}.`;
    if(src)s+=` Source (${e.source_quality}): ${e.source}`;
    return s}).join('\n')).join('\n\n')};
const words=s=>s.replace(/_/g,' '),plut=l=>/^plutchik dyad/i.test(l.how);
const links=note=>L.filter(l=>!plut(l)).map(l=>`- **${l.from}** ${words(l.relation)} **${l.to}**${l.blend?` = **${l.blend}**`:''} [${l.evidence}]: ${dot(l.how)} ${note&&l.evidence_note?`Evidence: ${dot(l.evidence_note.replace(/^\[[^\]]*\]\s*/,''))} `:''}Source: ${l.source}`).join('\n')+`\n\nBlends proposed in Plutchik's theory, not tested findings [theoretical]: `+L.filter(plut).map(l=>`${l.from} + ${l.to} = ${l.blend}`).join('; ')+`. Source: ${[...new Set(L.filter(plut).map(l=>l.source))].join(' ; ')}`;
const claims=()=>{const by={};C.forEach(c=>(by[c.topic]=by[c.topic]||[]).push(c));
  return Object.keys(by).map(t=>`### ${t}\n\n`+by[t].map(c=>`- **${c.claim}** ${dot(c.verdict)} Source: ${c.source}`).join('\n')).join('\n\n')};
const fNote='Pleasantness and energy are broad bands judged by an AI from the definitions, not measurements.';
const lNote='The label in square brackets is a rough judgement of the evidence: [strong], [moderate] (reasonable support, with limits), [weak] (thin or indirect), [theoretical] (proposed, not tested) or [folk claim] (popular belief). Treat the last three as possibilities, not findings. "Can turn into" and "triggers" describe what tends to follow, never proof of cause. Two feelings may have several entries, so check them all, in both directions, before saying how sure you are. "Not established" means the reason for the link is unknown. Many studies were read only as summaries.';

write('docs/ai.txt',`${core.replace('\n\n## When',`\n\nThis is one long file. If you cannot see its last line, which starts "End of file", you received only part of it: say so if asked about something you cannot find.\n\n## When`)}

## Claims

${claims()}

## Feelings: words from particular cultures

${fNote} The source for each feeling is in ${REPO}/blob/main/data/emotions.csv

${feelings(false,E.filter(e=>!common(e)))}

## Links

${lNote}

${links()}

## Feelings: general

${feelings(false,E.filter(common))}

---
Emotion Quilt by Divij P. Modi, CC BY 4.0. ${REPO}
End of file: ${E.length} feelings, ${L.length} links, ${C.length} claims.`);

const S='skills/emotion-quilt/';
write(S+'SKILL.md',`---
name: emotion-quilt
description: Sourced reference on human emotion. Use when someone asks whether a popular claim about feelings or relationships is true (grief stages, venting, love languages), confuses two similar feelings (envy or jealousy, shame or guilt), asks how one feeling leads to another, or uses a feeling-word from another language or culture (abhiman, viraha, saudade). Not needed for ordinary comfort or writing tasks.
---

${core}

## Where to look

Search these files for the word you need instead of reading them whole.

- \`references/claims.md\`: ${C.length} popular claims, each with a verdict and source
- \`references/links.md\`: ${L.length} links between feelings, each with evidence strength and source
- \`references/feelings.md\`: ${E.length} feelings, with meaning, trigger, urge, feelings to compare with and source`);
write(S+'references/claims.md','# Popular claims, checked\n\n'+claims());
write(S+'references/links.md',`# How feelings connect\n\n${lNote}\n\n${links(true)}`);
write(S+'references/feelings.md',`# Feelings\n\n${fNote}\n\n${feelings(true)}`);
