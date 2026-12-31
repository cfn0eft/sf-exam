'use strict';
const fs=require('fs'),path=require('path'),cp=require('child_process'),assert=require('assert/strict');
const root=path.resolve(__dirname,'..'),ref='rollback/apple-ui-before-20261227';
const files=['index.html',...fs.readdirSync(path.join(root,'certifications')).filter(slug=>fs.existsSync(path.join(root,'certifications',slug,'index.html'))).map(slug=>'certifications/'+slug+'/index.html')];
let actions=0,ids=0;
for(const file of files){
 const before=cp.execFileSync('git',['show',ref+':'+file],{cwd:root,encoding:'utf8'}),after=fs.readFileSync(path.join(root,file),'utf8');
 const collect=(source,regex)=>[...source.matchAll(regex)].map(m=>m[1]);
 const oldIds=collect(before,/\bid="([^"]+)"/g),oldActions=collect(before,/\bon(?:click|input|change)="([^"]+)"/g);
 if(file==='index.html'){const removed=oldActions.lastIndexOf('if(window.SFQ_PROG)SFQ_PROG.openInfo()');assert(removed>=0);oldActions.splice(removed,1);}
 assert.deepEqual(collect(after,/\bid="([^"]+)"/g),oldIds,file+' IDs');assert.deepEqual(collect(after,/\bon(?:click|input|change)="([^"]+)"/g),oldActions,file+' actions');
 assert.equal((after.match(/href="(?:\.\.\/)*apple-ui.css(?:\?v=\d+)?"/g)||[]).length,1);assert.equal((after.match(/src="(?:\.\.\/)*apple-ui.js(?:\?v=\d+)?"/g)||[]).length,1);actions+=oldActions.length;ids+=oldIds.length;
}
for(const file of ['firebase-config.js','flight.js','flight-core.js','question-catalog.json']){
 const before=cp.execFileSync('git',['show',ref+':'+file],{cwd:root});
 let after=fs.readFileSync(path.join(root,file)).toString('utf8').replace(/\r\n/g,'\n');
 // Presentation assets are the only allowed flight adapter difference.
 if(file==='flight.js')after=after.replace("'apple-ui.js', 'apple-ui.css', 'ui-dialogs.js', 'progress-metrics.js', 'cert-loader.js', ",'').replace("'icons/sf-exam-glass-ribbon.png', ",'');
 assert.deepEqual(after,before.toString('utf8').replace(/\r\n/g,'\n'),file+' logic unchanged');
}
const ui=fs.readFileSync(path.join(root,'apple-ui.js'),'utf8');assert(!/fetch\(|XMLHttpRequest|firebase\.|SFQ_BANK\.|\.hist\s*=|resetAll\(/.test(ui));
require('./test-presentation-boundary');
console.log(JSON.stringify({passed:true,pages:files.length,idsPreserved:ids,actionsPreserved:actions,coreFilesUnchanged:3,flightLogicUnchanged:true,presentationBoundary:true}));
