const assert=require('node:assert/strict');
const w=require('../single-design-prompt.json');const code=w.nodes.find(n=>n.name==='Prepare Step2 Raster V14').parameters.jsCode;
const im='data:image/png;base64,BLANK';const r=new Function('$json',code)({body:{compositionMode:'safe-background-v1',frontPreviewImage:im,backPreviewImage:im,frontDesignReferenceImage:im,backDesignReferenceImage:im,frontForegroundOverlayImage:im,backForegroundOverlayImage:im,primaryColor:'#00BFB3',userPrompt:'teal curves #00BFB3',fields:{name:'PRIVATE CUSTOMER TEXT'},textContent:['PRIVATE CUSTOMER TEXT']}})[0].json;
assert(r.frontEditRequest.prompt.includes('Warm ivory white dominates'));
assert(r.backEditRequest.prompt.includes('Solid deep ink navy dominates'));
assert(!r.frontEditRequest.prompt.includes('Solid deep ink navy dominates'));
for(const request of [r.frontEditRequest,r.backEditRequest]){assert(!request.prompt.includes('#00BFB3'));assert(!request.prompt.includes('PRIVATE CUSTOMER TEXT'));assert.deepEqual(request.reference_images,['BLANK']);assert(request.prompt.includes('wallpaper filling every pixel'));assert(request.prompt.length<4096);}
console.log('PASS: separate light/navy surfaces; no customer facts or hex labels sent to background model');
