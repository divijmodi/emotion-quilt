// Builds docs/index.html from data/emotions.json. Run: node map/build.js
const fs=require('fs'),p=require('path'),r=p.join(__dirname,'..'),rd=f=>fs.readFileSync(p.join(r,f),'utf8');
const json=JSON.stringify(JSON.parse(rd('data/emotions.json'))).replace(/[<>&\u2028\u2029]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'));
fs.writeFileSync(p.join(r,'docs/index.html'),rd('map/template.html').replace('/*DATA*/',()=>json).replace('/*APP*/',()=>rd('map/app.js').replace('/*SPACE*/',()=>rd('map/space.js'))));console.log('built docs/index.html');
