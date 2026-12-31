'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),out=path.join(root,'_site');
const source={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'firebase-config.js'),'utf8'),source);
assert.ok(source.window.SFQ_FIREBASE_CONFIG?.apiKey && source.window.SFQ_FIREBASE_CONFIG?.projectId,'Firebase connection config must not be empty');
let configured=0;
function walk(dir){
  for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
    const file=path.join(dir,entry.name);
    if(entry.isDirectory()){walk(file);continue;}
    assert.notEqual(entry.name,'questions.json','Private question originals must not be published');
    if(!file.endsWith('.html'))continue;
    const html=fs.readFileSync(file,'utf8');
    if(html.includes('quiz-engine.js'))for(const asset of ['progress-metrics.js','cert-loader.js'])assert(html.includes(asset),'Missing shared study dependency: '+asset);
    if(html.includes('cloud-sync.js'))for(const asset of ['progress-sync.js','progress-firestore.js'])assert(html.includes(asset),'Missing durable progress dependency: '+asset);
    assert.ok(!/<script\b[^>]*\bsrc=["'][^"']*firebase-config\.js/i.test(html),'Config must not need a separate request: '+file);
    if(path.relative(out,file).replaceAll('\\','/')==='certifications/sales-cloud/offline.html'){
      assert.ok(html.includes('SFQ_FLIGHT_PAGE=true'),'Offline adapter must be explicit');
      assert.ok(!/firebase(?:-app|-auth|-firestore|-config)|cloud-sync\.js|analytics\.js|maintenance\.js|question-bank\.js/.test(html),'Offline shell must not need authentication or network scripts');
      continue;
    }
    const original=fs.readFileSync(path.join(root,path.relative(out,file)),'utf8');
    if(!original.includes('firebase-config.js'))continue;
    const match=html.match(/<script data-sfq-config>([\s\S]*?)<\/script>/);
    assert.ok(match,'Missing inline config: '+file);
    const actual={window:{}};vm.runInNewContext(match[1],actual);
    assert.equal(JSON.stringify(actual.window),JSON.stringify(source.window),'Config changed during build: '+file);
    assert.ok(html.indexOf('data-sfq-config')<html.indexOf('cloud-sync.js') || !html.includes('cloud-sync.js'),'Config must precede authentication');
    configured++;
  }
}
walk(out);assert.ok(configured>=9,'Gateway and all eight certifications must receive config');
console.log('Built site: inline config verified on '+configured+' pages; no private question originals');
