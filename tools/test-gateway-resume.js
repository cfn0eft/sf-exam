'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const source=Array.from(fs.readFileSync('index.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g)).map(m=>m[1]).find(s=>s.includes('const CERTS ='));
assert(source);let passed=0;
const tick=()=>new Promise(r=>setImmediate(r));
async function settle(){await tick();await tick();}
function setup(bank=()=>null,flight=()=>null,admin=true){
 const nodes=new Map(),listeners={},role={admin};let calls=0;
 const node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',setAttribute(){},classList:{add(){}}});return nodes.get(id)};
 const P={ORDER:['sf-admin','app-builder','developer'],isAdmin:()=>role.admin,canUseSpecialist:()=>role.admin,acquiredOf:()=>false,stateOf:s=>s==='sf-admin'||role.admin?'open':'locked',canChoose:()=>false,lockReason:()=>''};
 const window={SFQ_PROG:P,SFQ_BANK:{cachedInfo:()=>{calls++;return bank()}},SFQ_FLIGHT:{cachedInfo:()=>{calls++;return flight()}},addEventListener:(name,fn)=>listeners[name]=fn};
 const document={getElementById:node,querySelectorAll:()=>[],documentElement:{setAttribute(){}},body:{classList:{add(){}}}};
 vm.runInNewContext(source,{window,document,console});return{window,role,listeners,html:()=>node('lp-focus').innerHTML,calls:()=>calls};
}
async function test(name,run){await run();passed++;console.log('PASS '+name);}
(async()=>{
 await test('adminはキャッシュにある前回のSales Cloudへ進む',async()=>{const t=setup(()=>({slug:'sales-cloud',count:269}));await settle();assert(t.html().includes('certifications/sales-cloud/index.html'));assert(t.html().includes('前回の学習を続ける'));assert(t.html().includes('269問'));assert(!t.html().includes('最初の資格'));});
 await test('複数の保存があれば直近の通常キャッシュを優先する',async()=>{const t=setup(()=>({slug:'developer',count:120}),()=>({slug:'sales-cloud',count:269}));await settle();assert(t.html().includes('certifications/developer/index.html'));assert(!t.html().includes('offline.html'));});
 await test('通常キャッシュがなく有効な機内保存だけある場合は機内へ進む',async()=>{const t=setup(()=>null,()=>({slug:'sales-cloud',count:269}));await settle();assert(t.html().includes('certifications/sales-cloud/offline.html'));assert(t.html().includes('機内学習を続ける'));});
 await test('保存がなければ16資格から選び最初の資格へ固定しない',async()=>{const t=setup();await settle();assert(t.html().includes('全16資格'));assert(t.html().includes('href="#core-title"'));assert(!t.html().includes('certifications/sf-admin/index.html'));});
 await test('保存を読めなくても資格選択を妨げない',async()=>{const t=setup(()=>Promise.reject(Error('Storage denied')),()=>Promise.reject(Error('Storage denied')));await settle();assert(t.html().includes('資格を選ぶ'));});
 await test('未知の資格・外部URL・不正な件数は再開先にしない',async()=>{for(const info of[{slug:'unknown',count:10},{slug:'javascript:alert(1)',count:1},{slug:'developer',count:-1},{slug:'developer',count:'120'}]){const t=setup(()=>info);await settle();assert(t.html().includes('資格を選ぶ'));assert(!t.html().includes('javascript:'));}});
 await test('一般アカウントの順路は変えずキャッシュの再開情報も読まない',async()=>{const t=setup(()=>({slug:'sales-cloud',count:269}),()=>null,false);await settle();assert(t.html().includes('certifications/sf-admin/index.html'));assert(t.html().includes('学習を続ける'));assert.equal(t.calls(),0);});
 await test('確認中のログアウトでは遅い再開先を表示しない',async()=>{let resolve;const t=setup(()=>new Promise(r=>resolve=r));await tick();t.role.admin=false;t.listeners['sfq-progress']();resolve({slug:'sales-cloud',count:269});await settle();assert(!t.html().includes('sales-cloud/index.html'));assert(!t.html().includes(' · admin'));});
 await test('別タブの保存変更通知で新しい再開先を表示する',async()=>{let slug='sales-cloud';const t=setup(()=>({slug,count:269}));await settle();slug='developer';t.listeners['sfq-bank-access']();await settle();assert(t.html().includes('certifications/developer/index.html'));});
 await test('古い非同期確認が新しい再開先を上書きしない',async()=>{let resolve,calls=0;const t=setup(()=>++calls===1?new Promise(r=>resolve=r):{slug:'developer',count:120});await tick();t.listeners['sfq-progress']();await settle();resolve({slug:'sales-cloud',count:269});await settle();assert(t.html().includes('certifications/developer/index.html'));});
 console.log('Gateway resume: '+passed+'/'+passed+' passed');
})().catch(e=>{console.error(e);process.exitCode=1});
