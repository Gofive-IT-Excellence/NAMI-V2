/* Exact customer typography/assets are composed locally; AI supplies decorative textures. */
(function(){
  const W=1050,H=600;
  const aesthetic=/สวย|ดูดี|มืออาชีพ|ออกแบบใหม่|จัดใหม่|จัดวางใหม่|redesign|beautiful|polish|professional|better design|improve.*design/i;
  function shouldCompose(prompt){const p=String(prompt||'').trim();return !p||(aesthetic.test(p)&&!/(?:ลบ|เอา|remove|erase).{0,50}(?:พื้นหลัง|background|รูป|photo)/i.test(p));}
  function load(src){return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(new Error('โหลดภาพประกอบไม่สำเร็จ'));im.src=src;});}
  function fit(ctx,text,x,y,max,size,weight=400,color='#12283a'){
    text=String(text||'').trim();if(!text)return;
    ctx.fillStyle=color;do{ctx.font=`${weight} ${size}px Prompt, Tahoma, sans-serif`;if(ctx.measureText(text).width<=max)break;size--;}while(size>12);
    ctx.fillText(text,x,y,max);
  }
  function contain(ctx,im,x,y,w,h){const scale=Math.min(w/im.width,h/im.height);const dw=im.width*scale,dh=im.height*scale;ctx.drawImage(im,x+(w-dw)/2,y+(h-dh)/2,dw,dh);}
  function content(source){
    const placeholder=/^(?:your (?:name|position|company|logo)|your position \/ company|designed by|\[studio\])/i;
    const name=placeholder.test(source.name||'')?'':String(source.name||'').trim();
    const role=placeholder.test(source.role||'')?'':String(source.role||'').trim();
    const contacts=String(source.contacts||'').split(/\n/).map(s=>s.trim()).filter(Boolean);
    const extras=(source.extras||[]).filter(s=>s&&s!==name&&s!==role&&!placeholder.test(s));
    return {name,role,contacts,extras};
  }
  async function compose(source,textures,color){
    await document.fonts.ready;
    const data=content(source),accent=/^#[0-9a-f]{6}$/i.test(color)?color:'#00bfb3';
    const optional=async src=>src?load(src):null;
    const [logo,portrait]=await Promise.all([optional(source.logoSrc),optional(source.profileSrc)]);
    const output=[];
    for(const side of ['front','back']){
      const c=document.createElement('canvas');c.width=W;c.height=H;const ctx=c.getContext('2d');ctx.fillStyle='#f7fafc';ctx.fillRect(0,0,W,H);
      // Restrict AI texture to a decorative edge so its pixels cannot alter customer content.
      if(textures?.[side]){try{const bg=await load(textures[side]);ctx.save();ctx.beginPath();ctx.rect(0,H-48,W,48);ctx.clip();ctx.globalAlpha=.22;ctx.drawImage(bg,0,0,W,H);ctx.restore();}catch{}}
      ctx.save();ctx.globalAlpha=.08;ctx.fillStyle=accent;ctx.beginPath();ctx.moveTo(W-240,0);ctx.lineTo(W,0);ctx.lineTo(W,240);ctx.closePath();ctx.fill();ctx.restore();
      ctx.fillStyle='#12283a';ctx.fillRect(0,H-22,W,22);ctx.fillStyle=accent;ctx.fillRect(0,H-22,W*.24,22);
      if(side==='front'){
        ctx.fillStyle=accent;ctx.fillRect(64,62,44,5);
        const textWidth=portrait?600:W-128;
        fit(ctx,data.name,64,187,textWidth,48,600);
        fit(ctx,data.role,66,234,textWidth,23,400,'#506577');
        ctx.fillStyle=accent;ctx.fillRect(66,276,120,3);
        const lines=[...data.contacts,...data.extras].flatMap(x=>String(x).split('\n')).filter(Boolean);
        const lineHeight=Math.min(38,240/Math.max(lines.length,1));
        lines.forEach((line,i)=>fit(ctx,line,66,333+i*lineHeight,textWidth,Math.min(23,lineHeight*.7),400));
        if(portrait){ctx.save();ctx.beginPath();ctx.roundRect(730,163,254,350,12);ctx.clip();ctx.fillStyle='#edf2f5';ctx.fillRect(730,163,254,350);contain(ctx,portrait,730,163,254,350);ctx.restore();}
        if(logo)contain(ctx,logo,790,45,194,92);
      }else{
        ctx.fillStyle=accent;ctx.fillRect(W/2-28,98,56,4);
        if(logo)contain(ctx,logo,340,178,370,245);
        else {ctx.textAlign='center';fit(ctx,data.name,W/2,330,900,52,600);ctx.textAlign='left';}
        if(source.company&&source.company!==data.name){ctx.textAlign='center';fit(ctx,source.company,W/2,474,850,24,400,'#506577');ctx.textAlign='left';}
      }
      output.push(c.toDataURL('image/png'));
    }
    return {front:output[0],back:output[1]};
  }
  async function mockup(pair,status){
    const base=(['localhost','127.0.0.1'].includes(location.hostname)?'https://n8n.tks.co.th/webhook/':'/api/nami/')+'business-card-template-mockup-v1',id='ai-layout-'+Date.now()+'-'+Math.random().toString(36).slice(2,9);
    status?.('กำลังสร้าง Mockup จากการ์ดที่จัดวางข้อมูลจริงแล้ว');
    try{const res=await fetch(base,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jobId:id,clientJobId:id,frontPreviewImage:pair.front,backPreviewImage:pair.back,source:'NAMI AI Design',operation:'mockup-only'}),signal:AbortSignal.timeout(30000)});if(!res.ok)throw new Error('ส่งภาพ Mockup ไม่สำเร็จ');}catch(e){if(!['TimeoutError','AbortError','TypeError'].includes(e.name))throw e;}
    const start=Date.now();while(Date.now()-start<240000){await new Promise(r=>setTimeout(r,4000));status?.('AI กำลังสร้าง Mockup · '+Math.floor((Date.now()-start)/1000)+' วินาที · การ์ดพร้อมใช้งานแล้ว');let result;try{const res=await fetch(base+'-result?jobId='+encodeURIComponent(id)+'&_='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(20000)});if(!res.ok)continue;result=await res.json();}catch{continue;}
      if(result.status==='error'||result.success===false)throw new Error(result.error||'สร้าง Mockup ไม่สำเร็จ');
      if(result.status==='done'){const src=result.designs?.[0]?.mockupImage;if(!src?.startsWith('data:image/'))throw new Error('ไม่ได้รับ Mockup');return src;}
    }throw new Error('สร้าง Mockup ใช้เวลานานเกินกำหนด');
  }
  window.NAMI_AI_LAYOUT={shouldCompose,compose,mockup,content};
})();
