const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const source=html.slice(html.indexOf('  async function startAiJob('),html.indexOf('  async function generate(resumeJobId'));
async function run(fetch){const ctx={fetch,AbortSignal,TypeError,console:{warn(){}},WEBHOOK_URL:'https://example.test/start'};vm.createContext(ctx);vm.runInContext(source,ctx);return ctx.startAiJob({jobId:'existing-job'});}
(async()=>{
 let posts=0;assert.equal(await run(async()=>{posts++;throw new DOMException('signal timed out','TimeoutError')}),'');assert.equal(posts,1,'must keep existing job instead of submitting twice');
 assert.equal(await run(async()=>{throw new TypeError('Failed to fetch')}),'');
 assert.equal(await run(async()=>({ok:true,text:async()=>'{"jobId":"existing-job"}'})), '{"jobId":"existing-job"}');
 await assert.rejects(run(async()=>({ok:false,status:413})),/AI_START_HTTP_413/);
 assert(html.indexOf('const rawStart=await startAiJob(requestBody)')<html.indexOf('const result=await waitForAiResult(jobId)'));
 console.log('PASS: delayed/lost acknowledgement continues polling the same job; explicit HTTP errors remain failures');
})();
