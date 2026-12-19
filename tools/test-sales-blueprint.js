'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const catalog=JSON.parse(fs.readFileSync(path.join(root,'question-catalog.json'),'utf8'))['sales-cloud'];
const defs=JSON.parse(fs.readFileSync(path.join(root,'certifications/sales-cloud/data/domains.json'),'utf8')).domains;
// Contract verified against the official Japanese exam guide on 2026-12-19.
const official={strat:25,app:24,life:20,data:18,ai:13};
assert.deepEqual(Object.fromEntries(defs.map(d=>[d.code,d.weight])),official);
assert.equal(catalog.count,500);assert.equal(catalog.items.length,500);
const stock={};catalog.items.forEach(q=>stock[q.domain]=(stock[q.domain]||0)+1);
for(const [code,weight]of Object.entries(official))assert.equal(stock[code],500*weight/100,code);
const engine=fs.readFileSync(path.join(root,'quiz-engine.js'),'utf8');
const start=engine.indexOf('function examQuota('),end=engine.indexOf('function startTimer(',start);assert(start>=0&&end>start);
function shuffled(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const context={DOMAIN_DEFS:defs,scopedQ:()=>catalog.items,domainOf:id=>catalog.items.find(q=>q.id===id).domain,freshFirst:shuffled,shuffle:shuffled};
vm.createContext(context);vm.runInContext(engine.slice(start,end),context);
const json=x=>JSON.parse(JSON.stringify(x));
assert.deepEqual(json(context.examQuota(defs,60,stock)),{strat:15,app:14,life:12,data:11,ai:8});
assert.deepEqual(json(context.examQuota(defs,100,stock)),official);
const seen=new Set();for(let run=0;run<1000;run++){
 const exam=context.pickWeightedExam(60),counts={strat:0,app:0,life:0,data:0,ai:0};
 assert.equal(exam.length,60);assert.equal(new Set(exam.map(q=>q.id)).size,60);
 exam.forEach(q=>{counts[q.domain]++;seen.add(q.id);});
 assert.deepEqual(counts,{strat:15,app:14,life:12,data:11,ai:8});
}
assert.equal(seen.size,500,'Every item must remain eligible across repeated draws');
const full=context.pickWeightedExam(500);assert.equal(new Set(full.map(q=>q.id)).size,500);
assert.equal(catalog.items.filter(q=>(q.tags||[]).includes('JPN79')).length,79);
assert.equal(catalog.items.filter(q=>q.source==='gen').length,240);
console.log('Sales blueprint: exact 500-question bank, 1000 weighted 60-question draws, all 500 eligible, JPN79 79 and generated 240 preserved');
