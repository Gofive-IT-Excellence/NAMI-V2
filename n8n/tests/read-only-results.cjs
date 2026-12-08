const fs=require('node:fs'),assert=require('node:assert/strict');
for(const path of ['n8n/single-design-prompt.json','n8n/template-mockup.json']){
 const workflow=JSON.parse(fs.readFileSync(path));const code=workflow.nodes.find(n=>n.name==='Read AI Result V67').parameters.jsCode;
 for(const hasResult of [false,true]){
  const data=hasResult?{namiAiResultsV55:{test:{status:'done',result:{success:true,designs:[{artBackground:'front',artBackgroundBack:'back'}]}}}}:{};
  const store=new Proxy(data,{set(){throw new Error('Polling attempted a write')}});
  const out=new Function('$input','$getWorkflowStaticData','Buffer',code)({first:()=>({json:{query:{jobId:'test'}}})},()=>store,Buffer)[0].json;
  assert.equal(out.status,hasResult?'done':'pending');if(hasResult)assert.equal(out.designs[0].artBackground,'front');
 }
}
console.log('PASS: result polls return pending/done without mutating the shared result store');
