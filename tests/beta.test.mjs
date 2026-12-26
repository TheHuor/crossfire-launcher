import test from 'node:test';import assert from 'node:assert/strict';import {readFile,readdir} from 'node:fs/promises';
import {normalizeBetaCode,sha256Hex,isBetaCodeValid} from '../assets/js/beta.mjs';
const load=l=>readFile(new URL('../content/'+l+'.json',import.meta.url),'utf8').then(JSON.parse);
test('beta codes are compared as trimmed upper-case SHA-256 digests',async()=>{
 assert.equal(normalizeBetaCode('  cf18-abcde \n'),'CF18-ABCDE');
 assert.equal(await sha256Hex('abc'),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
 const hash=await sha256Hex('CF18-TEST1-TEST2');
 assert.equal(await isBetaCodeValid(' cf18-test1-test2 ',hash),true);
 assert.equal(await isBetaCodeValid('CF18-TEST1-TEST3',hash),false);
 assert.equal(await isBetaCodeValid('',hash),false);
 assert.equal(await isBetaCodeValid('CF18-TEST1-TEST2','not-a-hash'),false);
});
test('both languages share one beta link and code digest, never the code itself',async()=>{
 const [de,en]=await Promise.all([load('de'),load('en')]);
 assert.equal(de.links.beta,en.links.beta);
 assert.equal(de.links.betaCodeSha256,en.links.betaCodeSha256);
 assert.match(de.links.betaCodeSha256,/^[0-9a-f]{64}$/);
 for(const c of [de,en])for(const key of ['betaCodeLabel','betaCodeButton','betaCodeHint','betaCodeOk','betaCodeWrong','betaCodeUnavailable','betaCodeNoScript'])assert.ok(c.ui[key],key);
 const files=['de','en'].flatMap(l=>['history','guide','features/updates'].map(p=>new URL(`../${l}/${p}/index.html`,import.meta.url)));
 for(const file of files){
  const html=await readFile(file,'utf8');
  assert.ok(html.includes('data-beta-gate'),String(file));
  assert.doesNotMatch(html,/CF18-[A-Z2-9]{5}-/);
 }
});
