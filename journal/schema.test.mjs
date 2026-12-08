import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createFoundation,validateFoundation,exportFoundation,importFoundation} from './schema.mjs';
test('valid inactive model',()=>assert.equal(validateFoundation(createFoundation()),true));
test('unknown balances remain null',()=>{const x=createFoundation();assert.equal(x.balanceMinor,null);assert.equal(x.equityMinor,null)});
test('round trip',()=>assert.deepEqual(importFoundation(exportFoundation(createFoundation())),createFoundation()));
for(const [key,value] of Object.entries({mode:'DEMO',status:'ACTIVE',newEntries:'ALLOWED',newsLock:'READY',demoVerified:true,balanceMinor:0,equityMinor:2000000,plannedRiskBps:50,schemaVersion:2,events:[{id:'1'}]})){
 test('reject '+key,()=>assert.throws(()=>importFoundation(JSON.stringify({...createFoundation(),[key]:value}))));
}
test('reject missing field',()=>{const x=createFoundation();delete x.equityMinor;assert.equal(validateFoundation(x),false)});
test('reject extra field',()=>assert.equal(validateFoundation({...createFoundation(),secret:'x'}),false));
test('reject malformed JSON',()=>assert.throws(()=>importFoundation('{')));
test('reject oversized input',()=>assert.throws(()=>importFoundation(' '.repeat(10001))));
test('fresh instances independent',()=>{const x=createFoundation();x.events.push(1);assert.deepEqual(createFoundation().events,[])});
