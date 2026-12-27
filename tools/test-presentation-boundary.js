'use strict';
const fs=require('fs'),path=require('path'),cp=require('child_process'),assert=require('assert/strict');
const acorn=require(process.env.SFQ_UI_TEST_MODULES?path.join(process.env.SFQ_UI_TEST_MODULES,'acorn'):'acorn');
const root=path.resolve(__dirname,'..'),ref='rollback/before-unified-ux-20261227';
function normalize(source){
 const ast=acorn.parse(source,{ecmaVersion:'latest'});
 function awaitedAdapter(node){
  if(!node||typeof node!=='object')return false;
  if(/Function/.test(node.type||''))return false;
  if(node.type==='ConditionalExpression'&&node.test.type==='MemberExpression'&&node.test.object.name==='window'&&node.test.property.name==='SFQ_UI'&&node.consequent.type==='AwaitExpression')return true;
  return Object.values(node).some(value=>Array.isArray(value)?value.some(awaitedAdapter):value&&typeof value==='object'&&awaitedAdapter(value));
 }
 function clean(node){
  if(!node||typeof node!=='object')return node;
  if(Array.isArray(node))return node.filter(n=>!(n?.type==='FunctionDeclaration'&&['confirmPresentation','promptPresentation','quizConfirmPresentation'].includes(n.id?.name))).map(clean);
  // The alternative is the exact original native call, including message arguments.
  if(node.type==='ConditionalExpression'&&node.test.type==='MemberExpression'&&node.test.object.name==='window'&&node.test.property.name==='SFQ_UI')return clean(node.alternate);
  const out={};for(const [key,value]of Object.entries(node)){if(['start','end','loc','raw'].includes(key))continue;if(key==='async'){out.async=awaitedAdapter(node.body)?false:value;continue;}out[key]=clean(value);}return out;
 }
 return clean(ast);
}
for(const file of ['quiz-engine.js','cloud-sync.js']){
 const before=cp.execFileSync('git',['show',ref+':'+file],{cwd:root,encoding:'utf8'});
 assert.deepEqual(normalize(fs.readFileSync(path.join(root,file),'utf8')),normalize(before),file+': data/auth/grading/operation AST must stay unchanged');
}
console.log('Presentation boundary: engine/cloud logic and all original confirmation arguments preserved.');
