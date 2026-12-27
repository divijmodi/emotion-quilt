// Builds docs/index.html from data/emotions.json. Run: node map/build.js
const fs=require('fs'),p=require('path'),r=p.join(__dirname,'..'),rd=f=>fs.readFileSync(p.join(r,f),'utf8');
const json=JSON.stringify(JSON.parse(rd('data/emotions.json'))).replace(/[<>&\u2028\u2029]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'));
const csv=x=>{const R=[];let r=[],f='',q=0;for(let i=0;i<x.length;i++){const c=x[i];if(q){if(c==='"'){if(x[i+1]==='"'){f+='"';i++}else q=0}else f+=c}else if(c==='"')q=1;else if(c===','){r.push(f);f=''}else if(c==='\n'){r.push(f.replace(/\r$/,''));R.push(r);r=[];f=''}else f+=c}if(f||r.length){r.push(f);R.push(r)}const h=R.shift().map(k=>k.replace(/^\ufeff/,''));return R.filter(r=>r.length===h.length).map(r=>Object.fromEntries(h.map((k,i)=>[k,r[i]])))};
const claims=JSON.stringify(csv(rd('data/claims.csv'))).replace(/</g,'\\u003c');
fs.writeFileSync(p.join(r,'docs/index.html'),rd('map/template.html').replace('/*DATA*/',()=>json).replace('/*CLAIMS*/',()=>claims).replace('/*APP*/',()=>rd('map/app.js').replace('/*SPACE*/',()=>rd('map/space.js'))));console.log('built docs/index.html');
