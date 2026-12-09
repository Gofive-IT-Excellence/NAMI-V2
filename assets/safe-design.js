/* AI supplies abstract background art; customer content stays in exact editable layers. */
(function(){
  const W=1050,H=600,load=src=>new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=src;});
  const metadata=s=>/^\s*#[0-9a-f]{3,8}\s*$/i.test(s)||/^(?:your |designed by|\[studio\])/i.test(s);
  async function build(source,backgrounds,accent='#00bfb3'){
    await document.fonts.ready;
    const imageCache=new Map();for(const src of [source.logoSrc,source.profileSrc,...Object.values(backgrounds)].filter(Boolean))if(!imageCache.has(src))imageCache.set(src,await load(src));
    let serial=0;const layer=(type,props)=>({id:'safe-'+Date.now()+'-'+serial++,type,opacity:1,locked:false,...props});
    const rect=(x,y,w,h,fill,role)=>layer('rect',{x,y,w,h,fill,role});
    const text=(value,x,y,w,size,fill,weight=400)=>layer('text',{text:String(value||''),x,y,w,h:size*1.4,fontSize:size,fontFamily:'Prompt',fill,weight,align:'left'});
    const im=(src,x,y,w,h,role)=>{const img=imageCache.get(src),s=Math.min(w/img.width,h/img.height);return layer('image',{href:src,originalHref:src,x:x+(w-img.width*s)/2,y:y+(h-img.height*s)/2,w:img.width*s,h:img.height*s,role});};
    // Blur AI motifs so accidental generated glyphs can never become legible customer content.
    function motif(src){const c=document.createElement('canvas');c.width=W;c.height=H;const cx=c.getContext('2d');cx.filter='blur(32px)';cx.drawImage(imageCache.get(src),-40,-40,W+80,H+80);return c.toDataURL('image/png');}
    const front=[rect(0,0,W,H,'#f7fafc','card-bg')],back=[rect(0,0,W,H,'#17263e','card-bg')];
    for(const [side,layers] of [['front',front],['back',back]]){if(backgrounds[side])layers.push(layer('image',{href:motif(backgrounds[side]),x:0,y:0,w:W,h:H,role:'ai-background',locked:true}));}
    // Opaque reading surface keeps every exact text and logo clear over AI decoration.
    front.push(rect(42,42,966,516,'#ffffff','content-surface'));
    const max=source.profileSrc?590:880;
    function fitted(value,x,y,w,size,color,weight){const c=document.createElement('canvas').getContext('2d');while(size>14){c.font=`${weight||400} ${size}px Prompt`;if(c.measureText(value).width<=w)break;size--;}return text(value,x,y,w,size,color,weight);}
    if(source.name&&!metadata(source.name))front.push(fitted(source.name,76,185,max,44,'#17263e',600));
    if(source.role&&!metadata(source.role))front.push(fitted(source.role,78,237,max,25,'#506577',400));
    front.push(rect(78,274,112,4,accent));
    const lines=[...String(source.contacts||'').split('\n'),...(source.extras||[])].flatMap(s=>String(s).split('\n')).map(s=>s.trim()).filter(s=>s&&!metadata(s)&&s!==source.name&&s!==source.role);
    [...new Set(lines)].forEach((s,i)=>front.push(fitted(s,78,333+i*Math.min(34,174/Math.max(lines.length,1)),max,23,'#17263e',400)));
    if(source.profileSrc)front.push(im(source.profileSrc,738,176,230,338,'profile'));
    if(source.logoSrc)front.push(im(source.logoSrc,785,65,184,88,'logo'));
    back.push(rect(66,66,918,468,'#17263e','content-surface'));
    if(source.logoSrc)back.push(im(source.logoSrc,315,175,420,250,'logo'));else if(source.name&&!metadata(source.name))back.push(fitted(source.name,115,320,820,48,'#ffffff',600));
    back.push(rect(478,480,94,4,accent));
    async function raster(layers){const c=document.createElement('canvas');c.width=W;c.height=H;const cx=c.getContext('2d');for(const e of layers){if(e.type==='rect'){cx.fillStyle=e.fill;cx.fillRect(e.x,e.y,e.w,e.h);}else if(e.type==='text'){cx.fillStyle=e.fill;cx.font=`${e.weight} ${e.fontSize}px Prompt`;cx.fillText(e.text,e.x,e.y,e.w);}else{cx.drawImage(imageCache.get(e.href)||await load(e.href),e.x,e.y,e.w,e.h);}}return c.toDataURL('image/png');}
    const pair={front:await raster(front),back:await raster(back)};
    const c=document.createElement('canvas');c.width=1600;c.height=1200;const cx=c.getContext('2d'),g=cx.createLinearGradient(0,0,1600,1200);g.addColorStop(0,'#f1ece3');g.addColorStop(1,'#cbbca4');cx.fillStyle=g;cx.fillRect(0,0,1600,1200);
    for(const [src,x,y,angle] of [[pair.back,590,580,.10],[pair.front,160,140,-.10]]){cx.save();cx.translate(x,y);cx.rotate(angle);cx.shadowColor='rgba(25,28,32,.28)';cx.shadowBlur=28;cx.shadowOffsetY=20;cx.fillStyle='#fff';cx.fillRect(-4,-4,908,523);cx.shadowColor='transparent';cx.drawImage(await load(src),0,0,900,900/1.75);cx.restore();}
    return {...pair,mockup:c.toDataURL('image/png'),layers:{front,back}};
  }
  window.NAMI_SAFE_DESIGN={build};
})();
