// Checks the generated AI files against ../data. Run: node ai/check.js
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),g=f=>fs.readFileSync(path.join(R,f),'utf8');
const {emotions:E,links:L}=JSON.parse(g('data/emotions.json')),S='skills/emotion-quilt/';let bad=0;
const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)bad++};
const ai=g('docs/ai.txt'),sk=g(S+'SKILL.md'),rf=['claims','links','feelings'].map(x=>g(S+`references/${x}.md`)),all=[ai,sk,...rf].join('\n');
for(const [n,t] of [['ai.txt',ai],['skill',rf.join('\n')]]){
  ok(n+': every feeling',E.every(e=>t.includes(`- **${e.name}** (`)));
  ok(n+': every link',L.every(l=>t.includes(`**${l.to}**`)&&t.includes(`- **${l.from}** ${l.relation.replace(/_/g,' ')} **${l.to}**`)||t.includes(`${l.from} + ${l.to} = ${l.blend}`)));
  const cl=(n==='skill'?rf[0]:t.split('\n## Claims\n')[1].split('\n## ')[0]).split('\n').filter(x=>/^- \*\*.* Source: http|^- \*\*.* Source: \S/.test(x));
  ok(n+': 39 claims ('+cl.length+')',cl.length===39)}
ok('no blanks',!/undefined|\[object|\bnull\b/.test(all));
ok('no emoji',!/\p{Extended_Pictographic}/u.test(all));
ok('no old ratings',!/warriner|\bvalence\b|\barousal\b[^.]{0,12}\d/i.test(all));
ok('skill description under 1024',sk.match(/description: (.*)/)[1].length<1024);
process.exit(bad?1:0);
