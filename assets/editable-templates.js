(function(){
  'use strict';
  const W=1050,H=630;
  const originals=typeof module!=="undefined"&&module.exports?require("./template-backgrounds.js"):window.NAMI_TEMPLATE_BACKGROUNDS;
  const additions=typeof module!=="undefined"&&module.exports?require('./additional-templates.js'):window.NAMI_ADDITIONAL_TEMPLATES;
  const definitions=[
    {id:'sky',name:'Sky Lines / Neon Edge',category:'Modern',light:true,front:'sky',back:'neon'},
    {id:'glass',name:'Crystal / Orbit Waves',category:'Minimal',light:true,front:'glass',back:'orbit'},
    {id:'electric',name:'Blue Geometry / Electric Flow',category:'Tech',light:true,front:'geometry',back:'electric'},
    {id:'metal',name:'Midnight Metal',category:'Luxury',light:false,front:'metal-front',back:'metal-back'},
    {id:'violet',name:'Violet Corporate',category:'Corporate',light:false,front:'violet',back:'violet-wave'},
    {id:'ocean',name:'Ocean Wave',category:'Creative',light:false,front:'ocean-front',back:'ocean-back'},
    {id:'soft',name:'Soft Glass / Teal Lines',category:'Minimal',light:true,front:'soft',back:'teal'},
    {id:'blank',name:'Clean White',category:'Minimal',light:true,backLight:true,front:'blank',back:'blank'}
  ];
  definitions.push(...additions);
  for(const def of additions)originals[def.id]=def.backgroundUrl;
  const defaults={name:'Your Name',title:'Your Position',company:'NAMI',tagline:'AI BUSINESS CARD DESIGNER',phone:'+66 81 234 5678',email:'hello@company.com',website:'www.company.com',address:'Bangkok, Thailand'};
  // Exact supplied PNG bytes, also embedded in exported SVG/PNG cards.
  const defaultLogo=originals['card-13'];
  const backgroundFiles={neon:'card-01',sky:'card-02',orbit:'card-03',glass:'card-04',electric:'card-05',geometry:'card-06','metal-back':'card-07','metal-front':'card-08','violet-wave':'card-09',violet:'card-10','ocean-back':'card-11','ocean-front':'card-12',soft:'card-15',teal:'card-16',blank:'card-17'};
  for(const def of additions)backgroundFiles[def.id]=def.id;
  function background(style){return originals[backgroundFiles[style]];}
  const backgrounds=new Map();
  const preparing=new Map();
  async function prepare(id){
    const def=definitions.find(t=>t.id===id)||definitions[0];
    await Promise.all([...new Set([def.front,def.back])].map(style=>{
      if(background(style).startsWith('data:'))return;
      if(!preparing.has(style))preparing.set(style,(async()=>{
        const response=await fetch(background(style));if(!response.ok)throw new Error('โหลดพื้นหลังไม่สำเร็จ กรุณาลองใหม่');
        const blob=await response.blob(),data=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob);});
        originals[backgroundFiles[style]]=data;backgrounds.delete(style);
      })().catch(error=>{preparing.delete(style);throw error;}));
      return preparing.get(style);
    }));
  }
  function build(id,values={},logoHref=defaultLogo,makeId){
    const def=definitions.find(t=>t.id===id)||definitions[0],data={...defaults,...values};let serial=0;makeId=makeId||(()=>id+'-'+(++serial));
    const H=def.height||630;
    const textColor=def.light?'#102536':'#f4f8ff',secondary=def.light?'#35576b':'#c9deef';
    function bg(style){if(!backgrounds.has(style))backgrounds.set(style,background(style));return [{id:makeId(),type:'rect',role:'card-bg',x:0,y:0,w:W,h:H,fill:def.light?'#ffffff':'#121a38',opacity:1,locked:true},{id:makeId(),type:'image',role:'card-bg-image',x:0,y:0,w:W,h:H,href:backgrounds.get(style),originalHref:backgrounds.get(style),opacity:1,locked:true}];}
    function field(list,key,x,y,w,size,color=textColor,align='left',weight=400){list.push({id:makeId(),type:'text',role:'template-text',templateField:key,templateFontSize:size,x,y,w,h:size*1.4,text:String(data[key]??''),fontSize:size,fontFamily:'Prompt, sans-serif',weight,align,fill:color,opacity:1});}
    function logo(list,x,y,w,h,side){list.push({id:makeId(),type:'image',role:'logo',templateLogo:true,logoSide:side,x,y,w,h,href:logoHref||defaultLogo,originalHref:logoHref||defaultLogo,opacity:logoHref?1:0,fit:'contain'});}
    function contact(list,key,x,y,w,icon,color=textColor,size=25){list.push({id:makeId(),type:'icon',role:'template-contact-icon',templateContactFor:key,icon:'tm-'+icon,outline:true,x,y:y-25,w:29,h:29,fill:color,opacity:data[key]?1:0});field(list,key,x+48,y,w-48,size,color);}
    const front=bg(def.front),back=bg(def.back),dark=def.backLight?'#102536':def.id==='sky'?'#fff':'#f0f9ff';
    logo(back,365,145,320,175,'back');field(back,'company',525,385,800,82,dark,'center',500);field(back,'tagline',525,435,820,22,'#70dfe0','center',400);
    if(def.layout==='supplied'){
      logo(front,800,75,160,100,'front');field(front,'company',880,205,260,25,textColor,'center',500);
      field(front,'name',100,210,660,45,textColor,'left',600);field(front,'title',102,255,640,25,secondary);
      ['phone','email','website','address'].forEach((k,i)=>contact(front,k,100,340+i*48,830,['phone','mail','web','pin'][i],textColor,22));
    }else if(def.id==='sky'){
      field(front,'name',100,150,590,48,textColor,'left',600);field(front,'title',102,200,580,27,textColor,'left',500);
      front.push({id:makeId(),type:'line',x:100,y:235,w:370,h:0,stroke:3,fill:textColor,opacity:1});
      logo(front,780,65,210,115,'front');field(front,'company',885,235,290,43,textColor,'center',500);field(front,'tagline',885,267,300,13,textColor,'center');
      ['address','phone','email','website'].forEach((k,i)=>contact(front,k,100,365+i*58,635,['pin','phone','mail','web'][i],textColor,25));
      if(values.qrHref)front.push({id:makeId(),type:'image',role:'qr',x:835,y:385,w:160,h:160,href:values.qrHref,originalHref:values.qrHref,opacity:1,fit:'contain',templateQr:true});
    }else if(def.id==='glass'||def.id==='ocean'){
      logo(front,72,70,170,110,'front');field(front,'company',157,216,250,32,textColor,'center',500);field(front,'tagline',157,240,260,11,secondary,'center');
      field(front,'name',970,145,600,43,textColor,'right',500);field(front,'title',970,185,600,23,secondary,'right');
      contact(front,'phone',80,475,430,'phone');contact(front,'email',80,535,430,'mail');contact(front,'address',590,475,425,'pin');contact(front,'website',590,535,425,'web');
    }else if(def.id==='electric'){
      logo(front,755,70,205,120,'front');field(front,'company',860,230,270,35,textColor,'center',500);
      field(front,'name',470,300,410,46,'#2a4c7e','right',500);field(front,'title',470,350,410,24,'#2a4c7e','right');
      front.push({id:makeId(),type:'line',x:510,y:235,w:0,h:185,stroke:1,fill:'#587ca5',opacity:1});
      contact(front,'phone',565,280,445,'phone','#39679b',22);contact(front,'website',565,335,445,'web','#39679b',22);contact(front,'email',565,390,445,'mail','#39679b',22);contact(front,'address',310,510,650,'pin','#39679b',22);
    }else{
      const metal=def.id==='metal';
      logo(front,75,55,140,80,'front');field(front,'company',145,172,250,23,textColor,'center',500);
      field(front,'name',105,320,420,46,textColor,'left',500);field(front,'title',107,365,410,23,metal?'#61bce7':'#64d7e4','left');
      if(!metal)front.push({id:makeId(),type:'line',x:540,y:230,w:0,h:195,stroke:1,fill:'#5c65ae',opacity:.7});
      ['address','email','website','phone'].forEach((k,i)=>contact(front,k,625,260+i*53,375,['pin','mail','web','phone'][i],textColor,19));
    }
    return {id:def.id,name:def.name,width:W,height:H,front,back};
  }
  const api={definitions,defaults,defaultLogo,build,prepare,width:W,height:H,background,backgroundFiles};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else window.NAMI_EDITABLE_TEMPLATES=api;
})();
