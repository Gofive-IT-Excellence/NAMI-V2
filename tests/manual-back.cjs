const assert=require('node:assert/strict');const {isLegacyAutoBack}=require('../assets/manual-back.js');
const front=[{type:'image',role:'logo',href:'customer-logo'}];const legacy=[{type:'rect',role:'card-bg',fill:'#17263e'},{type:'image',role:'logo',href:'customer-logo',x:357,y:150,w:336,h:300}];
assert(isLegacyAutoBack(legacy,1050,600,front));
assert(!isLegacyAutoBack(legacy.map(e=>({...e,manualBackEdited:true})),1050,600,front));
assert(!isLegacyAutoBack([legacy[0],{...legacy[1],x:400}],1050,600,front));
assert(!isLegacyAutoBack([...legacy,{type:'text',text:'Custom work'}],1050,600,front));
assert(!isLegacyAutoBack(legacy,1050,600,[{...front[0],href:'different-logo'}]));
assert(!isLegacyAutoBack([{...legacy[0],fill:'#ffffff'},legacy[1]],1050,600,front));
console.log('PASS: recognize the old automatic back, preserve moved/custom/restored layouts');
