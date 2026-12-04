const assert=require('node:assert/strict'),{regions}=require('../assets/artwork-normalizer.js');
function canvas(w,h,color){const p=new Uint8ClampedArray(w*h*4);for(let i=0;i<w*h;i++)p.set([...color,255],i*4);return {p,w,h};}
function rect(c,x,y,w,h,color){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)c.p.set([...color,255],(j*c.w+i)*4);}
let c=canvas(384,216,[15,30,50]);rect(c,70,38,244,140,[255,255,255]);assert.equal(regions(c.p,c.w,c.h).length,1);
c=canvas(384,216,[255,255,255]);rect(c,25,60,155,95,[5,40,70]);rect(c,202,60,155,95,[5,40,70]);assert.equal(regions(c.p,c.w,c.h).length,2);
for(const color of [[255,255,255],[5,40,70]]){c=canvas(384,216,color);assert.deepEqual(regions(c.p,c.w,c.h),[]);}
c=canvas(384,216,[255,255,255]);rect(c,260,35,75,145,[40,50,60]);assert.deepEqual(regions(c.p,c.w,c.h),[],'a portrait panel is not a landscape card');
console.log('PASS: enclosed card, paired tiles, full-bleed preservation, and portrait rejection');
