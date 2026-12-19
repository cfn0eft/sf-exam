'use strict';
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),{webcrypto,createHash}=require('node:crypto'),{IDBFactory}=require('fake-indexeddb');
const C=require('../flight-core');let checks=0;
function test(name,run){return Promise.resolve().then(run).then(()=>{checks++;console.log('PASS '+name);});}
function setup(initial={},options={},environment={}){
 const values=new Map(Object.entries(initial));
 const ls={get length(){return values.size;},key:i=>Array.from(values.keys())[i]||null,getItem:k=>values.get(k)||null,setItem:(k,v)=>values.set(k,String(v)),removeItem:k=>values.delete(k)};
 const win={SFQ_FLIGHT_CORE:C,addEventListener(){},dispatchEvent(){},...options};
 const ctx={window:win,document:{currentScript:{src:'https://example.test/sf-exam/flight.js?v=223'},readyState:'complete',getElementById:()=>null,querySelector:()=>null},localStorage:ls,URL,crypto:webcrypto,TextEncoder,Uint8Array,setTimeout,clearTimeout,setInterval,clearInterval,console,navigator:{},...environment};
 vm.runInNewContext(fs.readFileSync('flight.js','utf8'),ctx);return {api:win.SFQ_FLIGHT,values,ls,win};
}
function database(data){return{data:C.copy(data),commits:0,after:null,failAfterCommit:false,allowAdmin:true,collection(name){if(name==='questionBanks')return{doc:()=>({collection:()=>({doc:()=>({get:async options=>{assert.equal(options.source,'server');if(!this.allowAdmin)throw Error('permission-denied');return{exists:false}}})})})};return{doc:uid=>({uid})}},async runTransaction(work){
 let pending;const value=await work({get:async()=>({exists:true,data:()=>C.copy(this.data)}),update:(ref,fields)=>{pending={ref,fields}},set:()=>{throw Error('Unexpected create')}});
 if(pending){for(const[key,value]of Object.entries(pending.fields)){if(key.startsWith('stores.')){this.data.stores=this.data.stores||{};this.data.stores[key.slice(7)]=C.copy(value);}else this.data[key]=value;}this.commits++;}
 if(this.after)await this.after();if(this.failAfterCommit){this.failAfterCommit=false;throw Error('Connection lost after commit');}return value;
}};}
const journal=(receipt,base,current)=>({uid:'u',slug:'sales-cloud',receipt,base,current,createdAt:1});
async function main(){
 const q={id:1,question:'問題',choices:['正','誤'],answers:['正'],tags:['JPN79']},lease={schema:2,adminUid:'u',uid:'u',slug:'sales-cloud',createdAt:100,expiresAt:100+72*3600000,count:1,rows:[q]};
 await test('保存した本人と72時間の範囲だけを許可',()=>{assert(C.validLease(lease,'u',101));assert(!C.validLease(lease,'other',101));assert(!C.validLease(lease,'u',lease.expiresAt));assert(!C.validLease(lease,'u',99));assert(!C.validLease({...lease,expiresAt:lease.expiresAt+1},'u',101));});
 await test('空・重複・別資格・別資料の保存を拒否',()=>{assert(!C.validLease({...lease,count:0,rows:[]},'u',101));assert(!C.validLease({...lease,count:2,rows:[q,q]},'u',101));assert(!C.validLease({...lease,slug:'developer'},'u',101));assert(!C.validLease({...lease,rows:[{...q,tags:[]}]},'u',101));});
 await test('旧版・admin確認なし・別adminの保存を拒否',()=>{for(const p of[{...lease,schema:1},{...lease,adminUid:undefined},{...lease,adminUid:'other'},{...lease,uid:'',adminUid:''}])assert(!C.validLease(p,p.uid,101));});
 await test('全問題の保存はタグなしや別出典も許可し、既存JPN79保存も期限内は維持',()=>{const mixed=[q,{...q,id:2,tags:[],source:'gen'},{...q,id:3,tags:undefined,source:'tyson'}],all={...lease,scope:'all',count:mixed.length,rows:mixed};assert(C.validLease(all,'u',101));assert(C.validLease(lease,'u',101));assert(!C.validLease({...all,scope:undefined},'u',101));assert(!C.validLease({...all,scope:'unknown'},'u',101));assert(!C.validLease(all,'other',101));});
 await test('未ログイン・一般・専門許可だけでは保存を開始しない',async()=>{let loads=0;for(const role of[{},{SFQ_PROGRESS_READY:true,SFQ_IS_ADMIN:false,SFQ_SPECIALIST_ACCESS:true},{SFQ_PROGRESS_READY:false,SFQ_IS_ADMIN:true}]){const s=setup({}, {...role,SFQ_BANK:{identity:()=>({uid:'u'}),load:()=>{loads++;throw Error('Unexpected load')}},SFQ_PROG:{stateOf:()=> 'open'}});await s.api.prepare();assert.equal(s.values.size,0);}assert.equal(loads,0);});
 await test('保存確認の待機中にadmin認証が復元されても既存の保存を誤削除しない',async()=>{
  const factory=new IDBFactory(),p={...lease,scope:'all',createdAt:Date.now()-100,expiresAt:Date.now()+3600000};
  await new Promise((resolve,reject)=>{const r=factory.open('sfq-flight-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('saved');r.onerror=()=>reject(r.error);r.onsuccess=()=>{const db=r.result,tx=db.transaction('saved','readwrite');tx.objectStore('saved').put(p,'pack');tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>reject(tx.error)}});
  let resume;const delayed={open(...args){const r=factory.open(...args),outer={};r.onsuccess=()=>{outer.result=r.result;resume=()=>outer.onsuccess();};return outer;}};
  const nodes=Object.fromEntries(['pg-mypage','flight-status','flight-save','flight-open','flight-remove'].map(k=>[k,{hidden:true,textContent:'',setAttribute(){},appendChild(){}}]));
  const document={currentScript:{src:'https://example.test/sf-exam/flight.js?v=223'},readyState:'complete',getElementById:k=>nodes[k]||null,createElement:()=>({setAttribute(){}})};
  const s=setup({'sfq-flight-uid':'u'},{CERT_CONFIG:{slug:'sales-cloud'},SFQ_PROGRESS_READY:false,SFQ_IS_ADMIN:false},{document,indexedDB:delayed});
  async function until(check){for(let i=0;i<100&&!check();i++)await new Promise(r=>setTimeout(r,5));assert(check(),'Asynchronous saved-state check did not finish');}
  await until(()=>!!resume);s.win.SFQ_PROGRESS_READY=true;s.win.SFQ_IS_ADMIN=true;resume();
  await until(()=>nodes['flight-status'].textContent.includes('保存済み'));assert.equal(s.ls.getItem('sfq-flight-uid'),'u');assert.equal(nodes['flight-open'].hidden,false);
 });
 await test('機内の再開情報は有効な本人用保存と画面があるadminだけに返す',async()=>{
  for(const mode of ['valid','expired','corrupt','foreign','missing-assets','logout','switch','nonadmin']){
   const factory=new IDBFactory(),p={...lease,scope:'all',createdAt:Date.now()-100,expiresAt:Date.now()+3600000,cacheName:'sfq-flight-assets-test',sha256:createHash('sha256').update(JSON.stringify(lease.rows)).digest('hex')};
   if(mode==='expired')p.expiresAt=Date.now()-1;if(mode==='corrupt')p.sha256='broken';if(mode==='foreign')p.uid=p.adminUid='other';
   await new Promise((resolve,reject)=>{const r=factory.open('sfq-flight-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('saved');r.onsuccess=()=>{const db=r.result,tx=db.transaction('saved','readwrite');tx.objectStore('saved').put(p,'pack');tx.oncomplete=()=>{db.close();resolve()};tx.onerror=()=>reject(tx.error)};r.onerror=()=>reject(r.error)});
   let app,account='u';const cache={keys:async()=>mode==='missing-assets'?[]:[p.cacheName],open:async()=>({match:async()=>{if(mode==='logout')app.win.SFQ_IS_ADMIN=false;if(mode==='switch')account='other';return{shell:true}}})};
   app=setup({'sfq-flight-uid':'u'},{SFQ_PROGRESS_READY:true,SFQ_IS_ADMIN:mode!=='nonadmin',caches:cache,SFQ_BANK:{identity:()=>({uid:account,key:account+':approved:true'}),generation:()=>1}},{indexedDB:factory,caches:cache});
   const info=await app.api.cachedInfo();if(mode==='valid')assert.equal(JSON.stringify(info),JSON.stringify({slug:'sales-cloud',count:1}));else assert.equal(info,null,mode);
  }
 });
 const base={hist:{1:{c:2,w:1}},daily:{today:3},time:{tot:30,dom:{app:{sec:30,n:3}}},xp:23,bm:[1],notes:{a:'元'},exams:[{ts:1,ok:1}]};
 const local={...C.copy(base),hist:{1:{c:4,w:2,last:'c'}},daily:{today:6},time:{tot:70,dom:{app:{sec:70,n:6}}},xp:46,bm:[2],notes:{a:'機内'},exams:[{ts:1,ok:1},{ts:3,ok:60}]};
 const remote={...C.copy(base),hist:{1:{c:5,w:2},2:{c:8,w:0}},daily:{today:10},time:{tot:200,dom:{app:{sec:200,n:10}}},xp:100,bm:[1,3],notes:{a:'元',b:'別端末'},exams:[{ts:1,ok:1},{ts:2,ok:55}]};
 await test('他端末の回答を保持して機内の正誤数だけ加算',()=>{const r=C.merge(remote,base,local);assert.equal(r.hist[1].c,7);assert.equal(r.hist[1].w,3);assert.equal(r.hist[2].c,8);});
 await test('日別件数・分野時間・XPを増分で加算',()=>{const r=C.merge(remote,base,local);assert.equal(r.daily.today,13);assert.equal(r.time.tot,240);assert.equal(r.time.dom.app.sec,240);assert.equal(r.time.dom.app.n,13);assert.equal(r.xp,123);});
 await test('ブックマークの編集と別端末のメモを両立',()=>{const r=C.merge(remote,base,local);assert.deepEqual(r.bm.sort(),[2,3]);assert.deepEqual(r.notes,{a:'機内',b:'別端末'});});
 await test('模試を重複させず別端末の結果も保持',()=>{const r=C.merge(remote,base,local);assert.deepEqual(r.exams.map(e=>e.ts),[1,2,3]);});
 await test('未変更の目標・既存フィールドを上書きしない',()=>{const r=C.merge({...remote,goal:25,custom:'保持'},{...base,goal:10},{...local,goal:10});assert.equal(r.goal,25);assert.equal(r.custom,'保持');});
 await test('カウンターのリセットでサーバー履歴を減らさない',()=>{assert.equal(C.merge(remote,base,{...local,hist:{1:{c:0,w:0}},time:{tot:0}}).hist[1].c,5);});
 await test('同期成功後にだけ端末のジャーナルを削除',async()=>{const key=C.prefix+'one',s=setup({[key]:JSON.stringify(journal('one',base,local))}),db=database({access:'approved',specialistAccess:true,stores:{'sales-cloud':remote}});await s.api.sync(db,'u',true);assert.equal(db.data.stores['sales-cloud'].hist[1].c,7);assert.equal(s.ls.getItem(key),null);assert(db.data.stores._sfqFlightSync.receipts.one);});
 await test('コミット後の応答喪失でも再送で二重加算しない',async()=>{const key=C.prefix+'lost',s=setup({[key]:JSON.stringify(journal('lost',base,local))}),db=database({access:'approved',specialistAccess:true,stores:{'sales-cloud':remote}});db.failAfterCommit=true;await assert.rejects(s.api.sync(db,'u',true));assert(s.ls.getItem(key));await s.api.sync(db,'u',true);assert.equal(db.commits,1);assert.equal(db.data.stores['sales-cloud'].hist[1].c,7);assert.equal(s.ls.getItem(key),null);});
 await test('一般・専門許可ありでもadmin以外は同期せず履歴を保持',async()=>{for(const data of[{access:'pending',specialistAccess:true},{access:'approved',specialistAccess:false},{access:'approved',specialistAccess:true}]){const key=C.prefix+'denied',s=setup({[key]:JSON.stringify(journal('denied',base,local))}),db=database(data);await assert.rejects(s.api.sync(db,'u',false));assert(s.ls.getItem(key));assert.equal(db.commits,0);}});
 await test('adminフラグだけではサーバーの拒否を越えて同期しない',async()=>{const key=C.prefix+'forged',s=setup({[key]:JSON.stringify(journal('forged',base,local))}),db=database({access:'approved',specialistAccess:true});db.allowAdmin=false;await assert.rejects(s.api.sync(db,'u',true));assert(s.ls.getItem(key));assert.equal(db.commits,0);});
 await test('別アカウントの未同期履歴は読まずに残す',async()=>{const key=C.prefix+'other',s=setup({[key]:JSON.stringify(journal('other',base,local))}),db=database({});await s.api.sync(db,'different-user',true);assert(s.ls.getItem(key));assert.equal(db.commits,0);});
  await test('退会時の削除対象は本人のジャーナルだけ',()=>{const own=C.prefix+'own',other=C.prefix+'other',s=setup({[own]:JSON.stringify(journal('own',base,local)),[other]:JSON.stringify({...journal('other',base,local),uid:'other'})});assert.deepEqual(Array.from(s.api.localKeys('u')),[own]);assert.deepEqual(Array.from(s.api.localKeys('other')),[other]);});
 await test('複数の機内セッションを順に反映',async()=>{const s=setup({[C.prefix+'a']:JSON.stringify(journal('a',base,local)),[C.prefix+'b']:JSON.stringify(journal('b',base,local))}),db=database({access:'approved',specialistAccess:true,stores:{'sales-cloud':remote}});await s.api.sync(db,'u',true);assert.equal(db.data.stores['sales-cloud'].hist[1].c,9);assert.equal(s.values.size,0);});
 await test('同期中に追加された回答を次の増分として残す',async()=>{const key=C.prefix+'racing',s=setup({[key]:JSON.stringify(journal('racing',base,local))}),db=database({access:'approved',specialistAccess:true,stores:{'sales-cloud':remote}});db.after=()=>{db.after=null;const r=JSON.parse(s.ls.getItem(key));r.current.hist[1].c++;s.ls.setItem(key,JSON.stringify(r));};await s.api.sync(db,'u',true);assert(s.ls.getItem(key));await s.api.sync(db,'u',true);assert.equal(db.data.stores['sales-cloud'].hist[1].c,8);assert.equal(s.ls.getItem(key),null);});
 await test('処理済みレシートは直近100件に制限',async()=>{const receipts=Object.fromEntries(Array.from({length:100},(_,i)=>['old'+i,i+1])),s=setup({[C.prefix+'new']:JSON.stringify(journal('new',base,local))}),db=database({access:'approved',specialistAccess:true,stores:{'sales-cloud':remote,_sfqFlightSync:{receipts}}});await s.api.sync(db,'u',true);assert.equal(Object.keys(db.data.stores._sfqFlightSync.receipts).length,100);});
 const handlers={},cache={match:async request=>String(request.url||request).includes('offline.html')?{shell:true}:{asset:true}},w={location:{href:'https://example.test/sf-exam/flight-worker.js'},addEventListener:(n,f)=>handlers[n]=f};
 const wc={self:w,URL,Response,fetch:async()=>{throw Error('offline')},caches:{keys:async()=>['sfq-flight-assets-test'],open:async()=>cache},console};vm.runInNewContext(fs.readFileSync('flight-worker.js','utf8'),wc);
 function dispatch(url,mode='cors',method='GET'){let response;handlers.fetch({request:{url,mode,method},respondWith:p=>{response=p}});return response;}
 await test('Firebase・外部API・POSTをService Workerが横取りしない',()=>{assert.equal(dispatch('https://firestore.googleapis.com/x'),undefined);assert.equal(dispatch('https://example.test/sf-exam/quiz-engine.js','cors','POST'),undefined);});
 await test('問題JSON・内部ファイルはキャッシュから配信しない',()=>{for(const file of['certifications/sales-cloud/data/questions.json','question-catalog.json','tools/test.js','cloud-sync.js'])assert.equal(dispatch('https://example.test/sf-exam/'+file),undefined);});
 await test('保存済み公開アセットだけを通信失敗時に返す',async()=>{assert.deepEqual(await dispatch('https://example.test/sf-exam/quiz-engine.js?v=221'),{asset:true});});
 await test('オフラインの通常起動を機内画面へ誘導',async()=>{const r=await dispatch('https://example.test/sf-exam/index.html','navigate');assert.equal(r.status,302);assert.equal(r.headers.get('Location'),'https://example.test/sf-exam/certifications/sales-cloud/offline.html');});
 console.log('Flight study: '+checks+'/'+checks+' passed');
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1});module.exports=main;
