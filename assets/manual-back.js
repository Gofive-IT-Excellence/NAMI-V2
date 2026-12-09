(function(root){
  function isLegacyAutoBack(layers,width,height,front){
    if(!Array.isArray(layers)||layers.length!==2||layers.some(el=>el.manualBackEdited))return false;
    const bg=layers.find(el=>el.type==='rect'&&el.role==='card-bg');
    const logo=layers.find(el=>el.type==='image'&&el.role==='logo');
    if(!bg||!logo||String(bg.fill).toLowerCase()!=='#17263e')return false;
    const source=(front||[]).find(el=>el.type==='image'&&el.role==='logo');
    if(!source||source.href!==logo.href)return false;
    return [[logo.x,width*.34],[logo.y,height*.25],[logo.w,width*.32],[logo.h,height*.5]].every(([a,b])=>Math.abs(a-b)<.1);
  }
  const api={isLegacyAutoBack};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.NAMI_MANUAL_BACK=api;
})(typeof window==='undefined'?{}:window);
