const fs=require('fs'),assert=require('assert/strict');const w=JSON.parse(fs.readFileSync('n8n/single-design-prompt.json'));
for(const name of ['Download AI BG V59 1','Download AI BG V59 2','Download Final Mockup']){
 const n=w.nodes.find(n=>n.name===name),code=n.parameters.url.slice(3,-2);const evaluate=results=>new Function('$','return ('+code+')')(()=>({all:()=>results.map(data=>({json:{data}}))}));
 assert.equal(evaluate([{status:'IN_PROGRESS',generated:[]},{status:'COMPLETED',generated:['https://example.com/image.png']}]),'https://example.com/image.png');
 for(const data of [{status:'IN_PROGRESS',generated:[]},{status:'FAILED',generated:[]},{status:'COMPLETED',generated:[null]}])assert.throws(()=>evaluate([data]),/AI .*NO_RESULT|AI .*IN_PROGRESS|AI .*FAILED|AI .*COMPLETED/);
 assert(n.executeOnce);
}
for(const name of ['Magnific Result Front 1 - Template Refined','Magnific Result Back 1 - Template Refined','Mockup V14 Result 1']){
 const n=w.nodes.find(n=>n.name===name),p=n.parameters.options.pagination.pagination;const done=new Function('$pageCount','$response','return ('+p.completeExpression.slice(3,-2)+')');
 assert(p.completeExpression.startsWith('={{'), 'n8n pagination slices the expression prefix literally');
 const next=new Function('$response','return ('+p.nextURL.slice(3,-2)+')');
 assert.equal(next({body:{data:{task_id:'test-task'}}}),'https://api.magnific.com/v1/ai/text-to-image/seedream-v4-5-edit/test-task');
 assert(!done(0,{body:{data:{status:'IN_PROGRESS',generated:[]}}}));assert(done(0,{body:{data:{status:'COMPLETED',generated:['https://example.com/image.png']}}}));assert(done(29,{body:{data:{status:'IN_PROGRESS'}}}));assert(done(0,{body:{data:{status:'FAILED'}}}));assert.equal(p.requestInterval,10000);
}
console.log('Passed: pending/completed/failed/missing URL, bounded polling, and single download per image');
