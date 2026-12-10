/* Model-authored geometry only. Text and image sources are always bound locally. */
(function(root){
  const W=1050,H=600,FONTS=['Prompt','Georgia','Tahoma'];
  const hex=(v,f)=>/^#[0-9a-f]{6}$/i.test(v||'')?v:f;
  const finite=(v)=>typeof v==='number'&&Number.isFinite(v);
  function compile(plan,source,measure){
    if(!plan||typeof plan!=='object')throw Error('AI_LAYOUT_INVALID');
    const values={name:source.name,role:source.role,company:source.company,contacts:source.contacts,logo:source.logoSrc,profile:source.profileSrc};
    const sides={};let id=0;
    for(const side of ['front','back']){
      const face=plan[side];if(!face||!Array.isArray(face.layers)||face.layers.length>14)throw Error('AI_LAYOUT_INVALID_'+side);
      const used=new Set(),content=[];
      const layers=[{id:'plan-'+id++,type:'rect',role:'card-bg',x:0,y:0,w:W,h:H,fill:hex(face.background,'#f7fafc'),opacity:1,locked:false}];
      // Shapes precede customer content regardless of model ordering.
      for(const raw of [...face.layers.filter(e=>!e.binding),...face.layers.filter(e=>e.binding)]){
        if(!['text','image','rect','circle'].includes(raw.type))throw Error('AI_LAYOUT_TYPE');
        if(![raw.x,raw.y,raw.w,raw.h].every(finite)||raw.w<=0||raw.h<=0||raw.x<0||raw.y<0||raw.x+raw.w>W||raw.y+raw.h>H)throw Error('AI_LAYOUT_BOUNDS');
        const e={id:'plan-'+id++,type:raw.type,x:raw.x,y:raw.y,w:raw.w,h:raw.h,fill:hex(raw.fill,'#17263e'),opacity:1,locked:false};
        if(raw.type==='text'||raw.type==='image'){
          if(!Object.hasOwn(values,raw.binding))throw Error('AI_LAYOUT_UNKNOWN_BINDING');
          const value=values[raw.binding];if(!value)continue;
          if(used.has(raw.binding))throw Error('AI_LAYOUT_DUPLICATE_'+raw.binding);
          used.add(raw.binding);
          if(e.x<45||e.y<45||e.x+e.w>W-45||e.y+e.h>H-45)throw Error('AI_LAYOUT_SAFE_MARGIN');
          for(const prev of content){if(!(e.x+e.w<=prev.x||prev.x+prev.w<=e.x||e.y+e.h<=prev.y||prev.y+prev.h<=e.y))throw Error('AI_LAYOUT_OVERLAP');}
          content.push({...e});
          if(raw.type==='image'){
            if(!['logo','profile'].includes(raw.binding))throw Error('AI_LAYOUT_ASSET_BINDING');
            e.role=raw.binding;e.href=value;e.originalHref=value;e.roleFit='contain';
          }else{
            if(['logo','profile'].includes(raw.binding))throw Error('AI_LAYOUT_TEXT_BINDING');
            e.text=String(value);e.role=raw.binding;e.fontFamily=FONTS.includes(raw.fontFamily)?raw.fontFamily:'Prompt';
            e.weight=[400,500,600,700].includes(raw.weight)?raw.weight:400;
            e.fontSize=Math.max(18,Math.min(64,Number(raw.fontSize)||24));
            e.align=['left','center','right'].includes(raw.align)?raw.align:'left';
            const lines=e.text.split('\n');
            while(e.fontSize>18&&((measure&&lines.some(s=>measure(s,e)>e.w))||lines.length*e.fontSize*1.25>e.h))e.fontSize--;
            if(lines.length*e.fontSize*1.25>e.h||(measure&&lines.some(s=>measure(s,e)>e.w)))throw Error('AI_LAYOUT_TEXT_OVERFLOW');
            e.y+=e.fontSize; // Existing editor uses baseline coordinates.
          }
        }else if(raw.binding)throw Error('AI_LAYOUT_SHAPE_BINDING');
        layers.push(e);
      }
      if(side==='front'&&source.name&&!used.has('name'))throw Error('AI_LAYOUT_MISSING_NAME');
      if(side==='front'&&source.contacts&&!used.has('contacts'))throw Error('AI_LAYOUT_MISSING_CONTACTS');
      if(source.logoSrc&&!used.has('logo'))throw Error('AI_LAYOUT_MISSING_LOGO');
      if(side==='front'&&source.profileSrc&&!used.has('profile'))throw Error('AI_LAYOUT_MISSING_PROFILE');
      sides[side]=layers;
    }
    return {concept:String(plan.concept||'').slice(0,300),layers:sides};
  }
  const api={compile};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.NAMI_LAYOUT_PLAN=api;
})(typeof window==='undefined'?{}:window);
