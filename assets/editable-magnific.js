/* Magnific paints the visual foundation; original editor content remains editable. */
(function(root){
  const isPlaceholder=value=>/^\s*(?:your\s+(?:name|position|company|tagline|logo|website)|designed by|\[studio\])/i.test(value)||/\b(?:yourbrand|yourwebsite|example)\.(?:com|co\.th)\b/i.test(value)||/^\s*#[0-9a-f]{3,8}\s*$/i.test(value);
  function cleanLines(value){return String(value||'').split('\n').map(s=>s.trim()).filter(s=>s&&!isPlaceholder(s));}
  function layers(snapshot,source,backgrounds,options={}){
    const W=1050,H=600,accent=/^#[0-9a-f]{6}$/i.test(options.accent||'')?options.accent:'#b72d3b';
    const name=cleanLines(source.name).join(' '),role=cleanLines(source.role).join(' ');
    if(!name)throw new Error('กรุณาใส่ชื่อจริงใน Editor ก่อนสร้างแบบ');
    for(const side of ['front','back'])if(!/^data:image\//.test(backgrounds[side]||''))throw new Error('ไม่ได้รับภาพพื้นหลังจาก Magnific ครบสองด้าน');
    let serial=0;const layer=(type,p)=>({id:'brand-layout-'+serial++,type,opacity:1,locked:false,...p});
    const rect=(x,y,w,h,fill,role)=>layer('rect',{x,y,w,h,fill,role});
    const image=(href,x,y,w,h,role,locked=false)=>layer('image',{href,originalHref:href,x,y,w,h,role,locked});
    const text=(value,x,y,w,size,fill,weight=400,align='left')=>layer('text',{text:value,x,y,w,h:size*1.35,fontSize:size,fontFamily:'Prompt',fill,weight,align,lineHeight:1.2});
    const measure=options.measure||((value,size)=>Array.from(value).length*size*.58);
    const hasPortrait=!!source.profileSrc,leftPortrait=hasPortrait&&/รูปซ้าย|ภาพซ้าย|portrait left|photo left/i.test(options.prompt||'');
    const tx=leftPortrait?370:80,tw=hasPortrait?590:870;
    let size=44;while(size>30&&measure(name,size)>tw*1.85)size--;
    const names=[];let line='';for(const char of Array.from(name)){if(line&&measure(line+char,size)>tw){names.push(line.trim());line=char;}else line+=char;}if(line)names.push(line.trim());
    if(names.length>2)throw new Error('ชื่อยาวเกินพื้นที่ออกแบบ กรุณาย่อชื่อก่อนสร้างแบบ');
    const nameY=hasPortrait?224:240,roleY=nameY+(names.length-1)*size*1.2+48;
    const contactLines=[...cleanLines(source.contacts),...(source.extras||[]).flatMap(cleanLines)].filter(s=>s!==name&&s!==role&&s!==source.company);
    const unique=[...new Set(contactLines)];
    if(unique.length>6)throw new Error('ข้อมูลติดต่อมีมากกว่า 6 บรรทัด กรุณารวมข้อมูลให้กระชับก่อนสร้างแบบ');
    const front=[rect(0,0,W,H,'#ffffff','card-bg')];
    if(hasPortrait){
      front.push(image(backgrounds.front,0,0,W,H,'card-bg-image',true));
      front.push(rect(leftPortrait?340:0,0,leftPortrait?710:700,H,'#ffffff','content-plate'));
      front.push(rect(leftPortrait?330:700,0,10,H,accent,'brand-rule'));
      front.push(rect(leftPortrait?0:1034,0,16,H,accent,'brand-edge'));
    }else front.push(rect(0,0,14,H,accent,'brand-edge'));
    if(source.logoSrc)front.push(image(source.logoSrc,tx,48,210,100,'logo'));
    names.forEach((value,i)=>front.push(text(value,tx,nameY+i*size*1.2,tw,size,'#17263e',600)));
    if(role)front.push(text(role,tx,roleY,tw,24,'#56616d',400));
    const ruleY=roleY+(role?32:0);front.push(rect(tx,ruleY,64,4,accent,'brand-rule'));
    const contactY=Math.max(380,ruleY+52),step=Math.min(30,(548-contactY)/Math.max(unique.length-1,1));
    unique.forEach((value,i)=>{let f=22;while(f>16&&measure(value,f)>tw)f--;front.push(text(value,tx,contactY+i*step,tw,f,'#344356'));});
    if(hasPortrait)front.push(image(source.profileSrc,leftPortrait?70:755,185,225,350,'profile'));
    const back=[rect(0,0,W,H,'#17263e','card-bg'),{...image(backgrounds.back,0,0,W,H,'card-bg-image',true),opacity:.35},rect(80,70,64,5,accent,'brand-rule')];
    if(source.logoSrc){
      // Keep original dark lettering on a deliberate white brand field.
      back.push(rect(270,155,510,290,'#ffffff','logo-contrast-field'),rect(270,155,510,6,accent,'brand-rule'),image(source.logoSrc,315,190,420,220,'logo'));
    }else back.push(text(name,525,310,880,44,'#ffffff',600,'center'));
    const backTexts=(snapshot.sideStates?.back||[]).filter(e=>e.type==='text').flatMap(e=>cleanLines(e.text));
    const website=backTexts.find(s=>/^(?:https?:\/\/|www\.)|\.[a-z]{2,}(?:\/|$)/i.test(s));
    if(website)back.push(text(website,525,505,850,21,'#ffffff',400,'center'));
    return {front,back};
  }
  async function brand(source){
    if(!source.logoSrc)return {accent:'#00a99d',name:'teal'};
    const image=new Image();await new Promise((ok,no)=>{image.onload=ok;image.onerror=no;image.src=source.logoSrc;});
    const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;const cx=canvas.getContext('2d');cx.drawImage(image,0,0,128,128);
    const pixels=cx.getImageData(0,0,128,128).data,bins=new Map();
    for(let i=0;i<pixels.length;i+=4){const rgb=[pixels[i],pixels[i+1],pixels[i+2]],hi=Math.max(...rgb),lo=Math.min(...rgb);if(pixels[i+3]<180||hi-lo<60||hi<80||lo>190)continue;const key=rgb.map(v=>Math.round(v/32)*32).join(',');bins.set(key,(bins.get(key)||0)+1);}
    const chosen=[...bins.entries()].sort((a,b)=>b[1]-a[1])[0];if(!chosen)return {accent:'#17263e',name:'navy'};
    const rgb=chosen[0].split(',').map(v=>Math.min(255,+v)),[r,g,b]=rgb;
    const name=r>g*1.3&&r>b*1.25?'red':g>r*1.25&&g>b*1.1?'green':b>r*1.2&&b>g*1.1?'blue':r>b*1.5&&g>b*1.2?'gold':b>g*1.2&&r>g*1.1?'purple':'teal';
    return {accent:'#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join(''),name};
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
  const api={layers,navySurface,brand,isPlaceholder};if(typeof module==='object'&&module.exports)module.exports=api;else root.NAMI_MAGNIFIC_EDITABLE=api;
})(typeof window==='object'?window:globalThis);
