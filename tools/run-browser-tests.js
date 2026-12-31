'use strict';
const cp=require('node:child_process');
if(process.env.FIRESTORE_EMULATOR_HOST!=='127.0.0.1:8189'||process.env.FIREBASE_AUTH_EMULATOR_HOST!=='127.0.0.1:9199')throw Error('Only the named local emulators may run these tests');
const server=require('./e2e-server');
server.on('error',error=>{console.error(error);process.exit(1);});
server.on('listening',()=>{
 const child=cp.spawn(process.execPath,[require.resolve('@playwright/test/cli'),'test'],{stdio:'inherit',env:process.env});
 const timer=setTimeout(()=>{console.error('Browser suite exceeded 180 seconds');child.kill();},180000);
 function finish(code){clearTimeout(timer);server.closeAllConnections();server.close(()=>process.exit(code));}
 child.on('error',error=>{console.error(error);finish(1);});
 child.on('exit',code=>finish(code??1));
});
