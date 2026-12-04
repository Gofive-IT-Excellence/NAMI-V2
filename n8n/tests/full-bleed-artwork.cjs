const fs=require('node:fs'),assert=require('node:assert/strict');
const workflow=JSON.parse(fs.readFileSync('n8n/single-design-prompt.json'));
const code=workflow.nodes.find(n=>n.name==='Prepare Step2 Raster V14').parameters.jsCode;
const front='data:image/png;base64,FRONT_ONLY',back='data:image/png;base64,BACK_ONLY';
for(const userPrompt of ['', 'ช่วยลบพื้นหลังรูปออกให้หน่อย','เปลี่ยนสีพื้นหลัง']){
 const body={frontPreviewImage:front,backPreviewImage:back,frontDesignReferenceImage:front,backDesignReferenceImage:back,frontForegroundOverlayImage:front,backForegroundOverlayImage:back,userPrompt};
 const out=new Function('$json',code)({body})[0].json;
 assert.deepEqual(out.frontEditRequest.reference_images,['FRONT_ONLY']);assert.deepEqual(out.backEditRequest.reference_images,['BACK_ONLY']);
 for(const side of ['front','back']){const p=out[side+'EditRequest'].prompt;assert(p.includes('ENTIRE output image IS the single business-card surface'));assert(p.includes('all four image edges'));assert(p.includes('split screen'));assert(p.includes('separate downstream mockup request'));}
 assert.equal(out.promptPolicyVersion,'v88-single-side-full-bleed');
}
console.log('PASS: generation and prompt edits isolate each side and require single full-bleed artwork, separate from mockup');
