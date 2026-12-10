/* Magnific paints the visual foundation; original editor content remains editable. */
(function(root){
  function layers(snapshot,source,backgrounds){
    const W=1050,H=600,sx=W/(snapshot.currentCardWidth||W),sy=H/(snapshot.currentCardHeight||H);
    let id=0;const fresh=e=>({...e,id:'magnific-editable-'+id++});
    const result={};
    for(const side of ['front','back']){
      if(!/^data:image\//.test(backgrounds[side]||''))throw new Error('ไม่ได้รับภาพพื้นหลังจาก Magnific ครบสองด้าน');
      const original=snapshot.sideStates?.[side]||(side==='front'?snapshot.elements:[])||[];
      const content=original.filter(e=>e.type==='text'||e.type==='icon'||(e.type==='image'&&['logo','profile'].includes(e.role)));
      if(side==='front'&&!content.some(e=>e.type==='text'&&String(e.text||'').trim()))throw new Error('กรุณาใช้ข้อความแยกชิ้นใน Editor ก่อนสร้างแบบใหม่');
      const used=new Set();const foreground=content.filter(e=>{
        if(e.type!=='image')return true;
        if(used.has(e.role))return false;used.add(e.role);return true;
      }).map(e=>{
        const out=fresh({...e,locked:false,x:e.x*sx,y:e.y*sy,w:(e.w||0)*sx,h:(e.h||0)*sy});
        if(e.type==='text'){out.fontSize=(e.fontSize||24)*Math.min(sx,sy);out.fill=side==='back'?'#ffffff':'#17263e';}
        if(e.type==='image'){out.href=e.role==='logo'?source.logoSrc:source.profileSrc;out.originalHref=out.href;}
        return out;
      }).filter(e=>e.type!=='image'||e.href);
      if(side==='back'&&source.logoSrc&&!foreground.some(e=>e.role==='logo'))foreground.push(fresh({type:'image',role:'logo',href:source.logoSrc,originalHref:source.logoSrc,x:315,y:175,w:420,h:250,opacity:1,locked:false}));
      result[side]=[
        fresh({type:'rect',role:'card-bg',x:0,y:0,w:W,h:H,fill:side==='back'?'#17263e':'#f7fafc',opacity:1,locked:true}),
        fresh({type:'image',role:'card-bg-image',href:backgrounds[side],originalHref:backgrounds[side],x:0,y:0,w:W,h:H,radius:0,opacity:1,locked:true}),
        ...foreground
      ];
    }
    return result;
  }
  async function navySurface(src){
    const image=new Image();await new Promise((ok,no)=>{image.onload=ok;image.onerror=()=>no(new Error('โหลดพื้นหลังกรมท่าไม่สำเร็จ'));image.src=src;});
    const canvas=document.createElement('canvas');canvas.width=1050;canvas.height=600;
    const cx=canvas.getContext('2d');cx.fillStyle='#17263e';cx.fillRect(0,0,1050,600);
    // Multiply maps white margins to navy ink while retaining the generated motif.
    cx.globalCompositeOperation='multiply';cx.drawImage(image,0,0,1050,600);
    cx.globalCompositeOperation='source-over';cx.globalAlpha=.82;cx.fillStyle='#17263e';cx.fillRect(0,0,1050,600);
    return canvas.toDataURL('image/png');
  }
  const api={layers,navySurface};if(typeof module==='object'&&module.exports)module.exports=api;else root.NAMI_MAGNIFIC_EDITABLE=api;
})(typeof window==='object'?window:globalThis);
