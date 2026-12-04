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
    {id:'ocean',name:'Ocean Wave',category:'Creative',light:false,front:'ocean-front',back:'ocean-back'}
  ];
  // Keep the supplied assets intact; each template pairs a brand side with an information side.
  const pairs=[
    ['neon-orbit','reference-pastel',true,false,'#839fe0',false],
    ['cyan-edge','blue-ribbon',true,false,'#51b8e6',false],
    ['lime-wave','reference-lime',true,false,'#40b95c',false],
    ['tech-portal','navy-panels',false,false,'#f4af2e',true],
    ['fresh-geometry','teal-gradient',true,true,'#58ad2a',true],
    ['vibrant-ribbon','magenta-glass',true,false,'#8b24cb',true],
    ['color-pop','reference-color',true,true,'#078af1',true],
    ['aurora-wave','pastel-flow',true,false,'#67a9dd',false],
    ['navy-gold','gold-corporate',true,false,'#d5a126',true]
  ];
  for(const [id,front,light,backLight,accent,accentLine] of pairs){
    const source=additions.find(d=>d.id===id);
    definitions.push({...source,front,back:id,light,backLight,accent,accentLine,height:630,layout:'reference'});
  }
  for(const def of additions)originals[def.id]=def.backgroundUrl;
  // Artboard numbers come directly from the user's paired reference sheet.
  const referencePairs=[[1,2],[3,4],[5,6],[7,8],[9,10],[11,12],[22,23],[24,25],[26,27],[28,29],[30,31],[32,33],[34,35],[36,37],[38,39]];
  definitions.forEach((def,i)=>{def.referenceCards=referencePairs[i];def.pairNumber=i+1;});
  const svgBackground=content=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1050" height="630" viewBox="0 0 1050 630">'+content+'</svg>');
  const cleanReferenceBackgrounds={
    'reference-lime':svgBackground('<defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#faffff"/><stop offset="1" stop-color="#e0f5f5"/></linearGradient><linearGradient id="l"><stop stop-color="#b8f879"/><stop offset="1" stop-color="#e0ff40"/></linearGradient></defs><path fill="url(#g)" d="M0 0H1050V630H0Z"/><path fill="url(#l)" d="M0 0H280L0 180ZM720 630L1050 430V630Z"/><path fill="#a9f16a" opacity=".7" d="M0 0H180L0 115ZM860 630L1050 510V630Z"/><path fill="#fff" opacity=".5" d="M0 45L200 0H250L0 140ZM810 630L1050 455V490L880 630Z"/>'),
    'reference-color':svgBackground('<path fill="#fff" d="M0 0H1050V630H0Z"/><path fill="#ff456f" d="M800 0H970Q940 100 800 120Q785 65 800 0Z"/><path fill="#078af1" d="M910 0H1050V165Z"/><path fill="#ffcf00" d="M900 630L1050 440V630Z"/>'+Array.from({length:12},(_,i)=>'<circle cx="'+(725+(i%4)*25)+'" cy="'+(500+Math.floor(i/4)*25)+'" r="4" fill="#078af1"/>').join('')),
    'reference-pastel':svgBackground('<defs><linearGradient id="p" x2="1" y2="1"><stop stop-color="#f9edf9"/><stop offset=".55" stop-color="#e8f5ff"/><stop offset="1" stop-color="#c4b1f6"/></linearGradient><linearGradient id="b"><stop stop-color="#bd9af9"/><stop offset=".55" stop-color="#7ce9f4"/><stop offset="1" stop-color="#aba2f6"/></linearGradient></defs><path fill="url(#p)" d="M0 0H1050V630H0Z"/><path fill="#b7e6fa" opacity=".65" d="M500 0H805Q690 210 500 0Z"/><path fill="url(#b)" d="M0 630Q220 530 430 600T1050 525V630Z"/><path fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" d="M0 628Q220 530 430 600T1050 525"/>')
  };
  Object.assign(originals,cleanReferenceBackgrounds);

  const defaultQr='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUoAAAFKAQAAAABTUiuoAAACDUlEQVR4nO1bQWrDQAwcyYYebegD/BTnZ6U/s5+SBxS8x0CMirTrmKZQtpdExJqDE2/mIDSWVlo5JKjEzLVMIKgczkI8LtXgoCKcVQ0OKhRU0IKoB+iUiPLFcApnuXpcRlEsgMi5BdCJyITGVsWZrTXg16amWwh1FwKSSpaDrnVnawX4GFTSTIjZ0uFTDPgDjKNT218r6U2A1JMgPcIADir+7azONirdwZaV7NZiS0Su4VdvT9ZstZ8mQaAROuV9a80loTNbcfRMKPvCPGiV0V1IfizDga0cVCgs61mDZbFlxXvptfZ6g8NZcFJlpPcr5uHalnBKfQ4sAtZtjZ9tKx+eitL/3trhUmoAMnXWGJcWWaZwFjtRa1wawWj1n2qUjzb01nQLtVypJTdlTDK7tSgroRax5UktmEZTZxpplGXdth8itvxV8DSe9Rij+9IKXuuN1Gsj1sSprr9MKCqUxpFtVIvVFrFvuVQL9s2SoBaBOQkWRE3oTa0d26Rrk6xUh1HBu1DrfnaM2S52YrgNuR5gQBUYR6fiLqJKTbit7RSJ7hjuZsf0YROT7Vw+b2OPMKACXEM6FFU+B5GcDu1WljXeonGrFjTKyjmhhtU8lFMNeLT1aNS2fHaa73S0P0o+edf5luXEeIvG7+yYqDeNSudlzXLMt7yoRfGvBTxZAg4qwlnV4KAinFWNF3XWN6pkT53wkfmpAAAAAElFTkSuQmCC';
  const defaults={qrHref:defaultQr,name:'Your Name',title:'Your Position',company:'NAMI',tagline:'AI BUSINESS CARD DESIGNER',phone:'+66 81 234 5678',email:'hello@company.com',website:'www.company.com',address:'Bangkok, Thailand'};
  // Exact supplied PNG bytes, also embedded in exported SVG/PNG cards.
  const defaultLogo=originals['card-13'];
  const backgroundFiles={neon:'card-01',sky:'card-02',orbit:'card-03',glass:'card-04',electric:'card-05',geometry:'card-06','metal-back':'card-07','metal-front':'card-08','violet-wave':'card-09',violet:'card-10','ocean-back':'card-11','ocean-front':'card-12',soft:'card-15',teal:'card-16',blank:'card-17'};
  for(const def of additions)backgroundFiles[def.id]=def.id;
  for(const style of Object.keys(cleanReferenceBackgrounds))backgroundFiles[style]=style;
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
    if(def.layout==='reference'){
      logo(front,755,35,235,130,'front');
      field(front,'company',872,211,290,46,textColor,'center',500);
      field(front,'tagline',872,242,300,13,secondary,'center');
      field(front,'name',85,145,625,54,textColor,'left',600);
      field(front,'title',88,199,620,30,secondary,'left',500);
      if(def.accentLine){
        front.push({id:makeId(),type:'line',x:88,y:235,w:405,h:0,stroke:4,fill:def.accent,opacity:1});
        front.push({id:makeId(),type:'rect',x:88,y:229,w:125,h:12,fill:def.accent,opacity:1});
      }else front.push({id:makeId(),type:'line',x:710,y:315,w:0,h:235,stroke:2,fill:def.accent,opacity:.7});
      const keys=def.accentLine?['address','phone','email','website']:['phone','email','website','address'];
      const glyph={address:'pin',phone:'phone',email:'mail',website:'web'};
      keys.forEach((key,i)=>contact(front,key,88,345+i*69,605,glyph[key],textColor,29));
      if(data.qrHref)front.push({id:makeId(),type:'image',role:'qr',templateQr:true,x:790,y:345,w:190,h:190,href:data.qrHref,originalHref:data.qrHref,opacity:1,fit:'contain'});
    }else if(def.id==='sky'){
      field(front,'name',100,150,590,48,textColor,'left',600);field(front,'title',102,200,580,27,textColor,'left',500);
      front.push({id:makeId(),type:'line',x:100,y:235,w:370,h:0,stroke:3,fill:textColor,opacity:1});
      logo(front,780,65,210,115,'front');field(front,'company',885,235,290,43,textColor,'center',500);field(front,'tagline',885,267,300,13,textColor,'center');
      ['address','phone','email','website'].forEach((k,i)=>contact(front,k,100,365+i*58,635,['pin','phone','mail','web'][i],textColor,25));
      if(data.qrHref)front.push({id:makeId(),type:'image',role:'qr',x:835,y:385,w:160,h:160,href:data.qrHref,originalHref:data.qrHref,opacity:1,fit:'contain',templateQr:true});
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
