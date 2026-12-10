const assert=require('node:assert/strict'),{compile}=require('../assets/layout-plan.js');
const source={name:'Exact Name',contacts:'real@brand.co.th',logoSrc:'original-logo'};
const base={front:{background:'#ffffff',layers:[{type:'text',binding:'name',x:60,y:70,w:600,h:70,fontSize:40},{type:'text',binding:'contacts',x:60,y:200,w:600,h:70,fontSize:24},{type:'image',binding:'logo',x:740,y:65,w:200,h:110}]},back:{background:'#17263e',layers:[{type:'image',binding:'logo',x:325,y:190,w:400,h:200}]}};
const result=compile(base,source);assert.equal(result.layers.front.find(e=>e.role==='name').text,'Exact Name');assert.equal(result.layers.back.find(e=>e.role==='logo').href,'original-logo');
const alt=structuredClone(base);alt.front.layers[0].x=100;assert.notEqual(compile(alt,source).layers.front[1].x,result.layers.front[1].x,'uses model geometry, not fixed coordinates');
for(const mutate of [p=>p.front.layers.push({...p.front.layers[2]}),p=>p.front.layers[0].w=2000,p=>p.front.layers[0].binding='invented',p=>p.front.layers[1].y=80,p=>p.front.layers[0].h=10]){const p=structuredClone(base);mutate(p);assert.throws(()=>compile(p,source));}
console.log('PASS: model geometry drives exact bound assets/text; duplicate logos, missing bindings, overflow and overlaps rejected');
