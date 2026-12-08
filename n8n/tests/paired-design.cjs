const fs=require('node:fs'),assert=require('node:assert/strict');
const workflow=JSON.parse(fs.readFileSync('n8n/single-design-prompt.json'));
const code=workflow.nodes.find(n=>n.name==='Prepare Step2 Raster V14').parameters.jsCode;
const image=x=>'data:image/png;base64,'+x;
function run(prompt){return new Function('$json',code)({body:{frontPreviewImage:image('F'),backPreviewImage:image('B'),frontDesignReferenceImage:image('F'),backDesignReferenceImage:image('B'),frontForegroundOverlayImage:image('F'),backForegroundOverlayImage:image('B'),logoReferenceImage:image('LOGO'),profileReferenceImage:image('PERSON'),fields:{name:'Pasakorn',contacts:'real@brand.co.th'},textContent:['Pasakorn'],userPrompt:prompt}})[0].json;}
for(const prompt of ['', 'ขอDesign ให้สวยกว่านี้','จัดวางใหม่ให้ดูมืออาชีพ','redesign this card']){
 const r=run(prompt);assert.equal(r.designIntent,'paired-redesign');
 assert.deepEqual(r.frontEditRequest.reference_images,['F','LOGO','PERSON']);
 assert.deepEqual(r.backEditRequest.reference_images,['F','LOGO','PERSON']);
 for(const side of ['front','back']){const p=r[side+'EditRequest'].prompt;assert(p.includes('SHARED ART DIRECTION'));assert(p.includes('real@brand.co.th'));assert(p.includes('These are NOT customer content: remove them'));assert(p.includes('at most 32%'));assert(p.includes('SAME actual customer logo'));assert(!p.includes('This is an image EDIT'));}
}
assert.equal(run('ลบพื้นหลังรูปให้สวย').designIntent,'remove-portrait-background');
assert.deepEqual(run('เปลี่ยนสีเขียว').frontEditRequest.reference_images,['F']);
const bg=new Function('$json',code)({body:{frontPreviewImage:image('F'),backPreviewImage:image('B'),frontDesignReferenceImage:image('F'),backDesignReferenceImage:image('B'),frontForegroundOverlayImage:image('F'),backForegroundOverlayImage:image('B'),compositionMode:'exact-content-v1'}})[0].json;assert(bg.frontEditRequest.prompt.includes('BACKGROUND TEXTURE ONLY'));assert(bg.backEditRequest.prompt.includes('Absolutely NO text'));
console.log('PASS: aesthetic requests redesign a coherent pair with real content and asset references; localized edits stay isolated');
