const assert=require('node:assert/strict');
const workflow=require('../single-design-prompt.json');
const code=workflow.nodes.find(n=>n.name==='Prepare Step2 Raster V14').parameters.jsCode;
const image='data:image/png;base64,TEST';
for(const request of ['', 'ออกแบบใหม่'+'ก'.repeat(2000),'ลบพื้นหลังรูป'+'ก'.repeat(2000)]){
 const result=new Function('$json',code)({body:{frontPreviewImage:image,backPreviewImage:image,frontDesignReferenceImage:image,backDesignReferenceImage:image,frontForegroundOverlayImage:image,backForegroundOverlayImage:image,userPrompt:request,textContent:['ก'.repeat(2000)]}})[0].json;
 for(const side of ['front','back']){
  const prompt=result[side+'EditRequest'].prompt;
  assert(prompt.length<=4096,`${side}: ${prompt.length}`);
  assert(prompt.includes('At most ONE complete supplied logo'));
  assert(prompt.includes('NEVER printed text'));
 }
}
console.log('PASS: front/back prompts stay under API limit with maximum-length Thai requests and long source text; logo rules preserved');
