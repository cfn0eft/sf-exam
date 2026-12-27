'use strict';
const fs=require('fs');
const {initializeTestEnvironment,assertSucceeds,assertFails}=require('@firebase/rules-unit-testing');
const {doc,setDoc,getDoc,getDocs,collection,updateDoc,deleteDoc}=require('firebase/firestore');
const assert=require('node:assert/strict');
(async()=>{
 const env=await initializeTestEnvironment({projectId:'demo-sfq-bank',firestore:{host:'127.0.0.1',port:8189,rules:fs.readFileSync('firestore.rules','utf8')}});
 let checks=0;
 const banks=Object.keys(JSON.parse(fs.readFileSync('question-catalog.json','utf8')));
 const users={approved:{access:'approved'},legacyFalse:{access:'approved',specialistAccess:false},legacyTrue:{access:'approved',specialistAccess:true},legacyString:{access:'approved',specialistAccess:'true'},pending:{access:'pending',specialistAccess:true},blocked:{access:'blocked',specialistAccess:true},missing:{specialistAccess:true}};
 try{
  await env.withSecurityRulesDisabled(async ctx=>{
   const db=ctx.firestore();
   for(const [uid,data] of Object.entries(users))await setDoc(doc(db,'progress',uid),data);
   for(const slug of [...banks,'unknown-bank']){
    await setDoc(doc(db,'questionBanks',slug),{activeVersion:'v-test'});
    for(const version of ['v-test','v-old'])await setDoc(doc(db,`questionBanks/${slug}/versions/${version}/chunks/part-000`),{json:'[]'});
   }
  });
  const dbFor=uid=>uid?env.authenticatedContext(uid,{email:uid+'@sfquiz.local'}).firestore():env.unauthenticatedContext().firestore();
  for(const uid of [null,'pending','blocked','missing','absent'])for(const slug of banks){
   const db=dbFor(uid);await assertFails(getDoc(doc(db,'questionBanks',slug)));checks++;
   await assertFails(getDoc(doc(db,`questionBanks/${slug}/versions/v-test/chunks/part-000`)));checks++;
  }
  for(const uid of ['approved','legacyFalse','legacyTrue','legacyString'])for(const slug of banks){
   const db=dbFor(uid);
   await assertSucceeds(getDoc(doc(db,'questionBanks',slug)));checks++;
   await assertSucceeds(getDoc(doc(db,`questionBanks/${slug}/versions/v-test/chunks/part-000`)));checks++;
   await assertFails(getDoc(doc(db,`questionBanks/${slug}/versions/v-old/chunks/part-000`)));checks++;
   await assertFails(getDoc(doc(db,`questionBanks/${slug}/versions/v-test`)));checks++;
  }
  for(const uid of [null,'approved','pending','blocked']){
   const db=dbFor(uid);
   await assertFails(getDocs(collection(db,'progress')));checks++;
   await assertFails(getDoc(doc(db,'progress','legacyTrue')));checks++;
  }
  for(const uid of ['approved','pending','blocked']){
   const db=dbFor(uid);
   await assertFails(updateDoc(doc(db,'progress',uid),{specialistAccess:users[uid].specialistAccess!==true}));checks++;
   await assertFails(updateDoc(doc(db,'progress',uid),{isAdmin:true}));checks++;
   await assertFails(setDoc(doc(db,'questionBanks','sf-admin'),{activeVersion:'evil'}));checks++;
   await assertFails(setDoc(doc(db,'questionBanks/sf-admin/versions/v-test/chunks/part-000'),{json:'evil'}));checks++;
   await assertFails(deleteDoc(doc(db,'questionBanks','sf-admin')));checks++;
   await assertFails(getDoc(doc(db,'questionBanks','unknown-bank')));checks++;
  }
  await assertFails(updateDoc(doc(dbFor('pending'),'progress','pending'),{access:'approved'}));checks++;
  await assertFails(updateDoc(doc(dbFor('blocked'),'progress','blocked'),{access:'pending'}));checks++;
  await assertFails(setDoc(doc(dbFor('newUser'),'progress','newUser'),{access:'approved'}));checks++;
  await assertSucceeds(setDoc(doc(dbFor('newUser'),'progress','newUser'),{access:'pending'}));checks++;
  const admin=dbFor('zX5ZYus58QMrig8aD08t3uGsi4t2');
  for(const slug of banks){await assertSucceeds(getDoc(doc(admin,'questionBanks',slug)));checks++;}
  for(const uid of [null,'approved','legacyFalse','legacyTrue','pending','blocked']){
   await assertFails(getDoc(doc(dbFor(uid),'questionBanks/sales-cloud/versions/flight-access')));checks++;
  }
  await assertSucceeds(getDoc(doc(admin,'questionBanks/sales-cloud/versions/flight-access')));checks++;
  await assertSucceeds(updateDoc(doc(dbFor('approved'),'progress','approved'),{'stores._sfqFlightSync':{receipts:{localFlight:1}}}));checks++;
  await assertFails(updateDoc(doc(dbFor('approved'),'progress','pending'),{'stores._sfqFlightSync':{receipts:{otherFlight:1}}}));checks++;
  await assertSucceeds(updateDoc(doc(admin,'progress','legacyTrue'),{specialistAccess:false}));checks++;
  await assertSucceeds(getDoc(doc(dbFor('legacyTrue'),'questionBanks/agentforce/versions/v-test/chunks/part-000')));checks++;
  await assertSucceeds(updateDoc(doc(admin,'progress','approved'),{access:'blocked'}));checks++;
  for(const slug of banks){await assertFails(getDoc(doc(dbFor('approved'),`questionBanks/${slug}/versions/v-test/chunks/part-000`)));checks++;}
  await assertSucceeds(updateDoc(doc(admin,'questionBanks','sf-admin'),{activeVersion:'v-old'}));checks++;
  await assertSucceeds(getDoc(doc(admin,'questionBanks/sf-admin/versions/v-old/chunks/part-000')));checks++;
  assert.equal(banks.length,16);assert.ok(checks>400);console.log(`Firestore rules: ${checks} permission checks passed across all ${banks.length} banks`);
 }finally{await env.cleanup();}
})().catch(e=>{console.error(e);process.exitCode=1;});
