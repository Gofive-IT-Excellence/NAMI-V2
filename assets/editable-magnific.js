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
    const hasPortrait=!!source.profileSrc;
    const prompt=String(options.prompt||'');
    let variant=Number.isInteger(options.variant)?((options.variant%3)+3)%3:0;
    if(/รูปซ้าย|ภาพซ้าย|portrait left|photo left|ขวาบน|top right/i.test(prompt))variant=0;
    if(/ล่างซ้าย|bottom left|ชื่อ.*ล่าง/i.test(prompt))variant=1;
    if(/บนซ้าย|top left|รูปขวา|ภาพขวา/i.test(prompt))variant=2;
    // Each composition has distinct corner anchors, not just a different background.
    const layouts=[
      {tx:410,tw:570,ny:174,cy:400,lx:410,ly:45,lw:180,px:65,py:170,pw:255,ph:370},
      {tx:70,tw:610,ny:445,cy:155,lx:790,ly:42,lw:190,px:735,py:195,pw:245,ph:355},
      {tx:70,tw:600,ny:155,cy:410,lx:800,ly:40,lw:180,px:745,py:190,pw:235,ph:355}
    ];
    const c=layouts[variant],tx=c.tx,tw=hasPortrait?c.tw:Math.min(900,980-tx);
    let size=44;while(size>30&&measure(name,size)>tw*1.85)size--;
    const names=[];let line='';for(const char of Array.from(name)){if(line&&measure(line+char,size)>tw){names.push(line.trim());line=char;}else line+=char;}if(line)names.push(line.trim());
    if(names.length>2)throw new Error('ชื่อยาวเกินพื้นที่ออกแบบ กรุณาย่อชื่อก่อนสร้างแบบ');
    const nameY=c.ny,roleY=nameY+(names.length-1)*size*1.2+43;
    const contactLines=[...cleanLines(source.contacts),...(source.extras||[]).flatMap(cleanLines)].filter(s=>s!==name&&s!==role&&s!==source.company);
    const unique=[...new Set(contactLines)];
    if(unique.length>6)throw new Error('ข้อมูลติดต่อมีมากกว่า 6 บรรทัด กรุณารวมข้อมูลให้กระชับก่อนสร้างแบบ');
    const front=[rect(0,0,W,H,'#ffffff','card-bg')];
    if(hasPortrait){
      // Artwork is clipped by the content plate to the portrait column.
      front.push(image(backgrounds.front,variant===0?-700:0,0,W,H,'card-bg-image',true));
      front.push(rect(variant===0?350:0,0,variant===0?700:710,H,'#ffffff','content-plate'));
      front.push(rect(variant===0?50:1010,45,4,510,accent,'brand-edge'));
      front.push(rect(variant===0?70:755,525,230,30,accent,'portrait-plinth'));
      front.push(image(source.profileSrc,c.px,c.py,c.pw,c.ph,'profile'));
    }
    if(source.logoSrc)front.push(image(source.logoSrc,c.lx,c.ly,c.lw,88,'logo'));
    names.forEach((value,i)=>front.push(text(value,tx,nameY+i*size*1.2,tw,size,'#17263e',600)));
    if(role)front.push(text(role,tx,roleY,tw,23,'#56616d',400));
    front.push(rect(tx,variant===1?345:roleY+32,52,4,accent,'brand-rule'));
    const contactY=c.cy,step=27;
    unique.forEach((value,i)=>{let f=21;while(f>16&&measure(value,f)>tw)f--;front.push(text(value,tx,contactY+i*step,tw,f,'#344356'));});
    const back=[rect(0,0,W,H,'#17263e','card-bg'),{...image(backgrounds.back,0,0,W,H,'card-bg-image',true),opacity:.35}];
    if(source.logoSrc){
      const bx=variant===0?70:variant===1?620:80,bw=variant===1?360:480;
      back.push(rect(bx,variant===1?70:185,bw,variant===1?460:230,'#ffffff','logo-contrast-field'));
      back.push(image(source.logoSrc,bx+30,variant===1?185:215,bw-60,170,'logo'));
      back.push(rect(variant===1?70:750,variant===1?475:75,160,5,accent,'brand-rule'));
      back.push(rect(variant===1?70:750,variant===1?490:90,55,5,accent,'brand-rule'));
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
