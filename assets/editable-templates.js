(function(){
  'use strict';
  const W=1050,H=600;
  const definitions=[
    {id:'sky',name:'Sky Lines / Neon Edge',category:'Modern',light:true,front:'sky',back:'neon'},
    {id:'glass',name:'Crystal / Orbit Waves',category:'Minimal',light:true,front:'glass',back:'orbit'},
    {id:'electric',name:'Blue Geometry / Electric Flow',category:'Tech',light:true,front:'geometry',back:'electric'},
    {id:'metal',name:'Midnight Metal',category:'Luxury',light:false,front:'metal',back:'metal'},
    {id:'violet',name:'Violet Corporate',category:'Corporate',light:false,front:'violet',back:'violet-wave'},
    {id:'ocean',name:'Ocean Wave',category:'Creative',light:false,front:'ocean',back:'ocean'}
  ];
  const defaults={name:'Your Name',title:'Your Position',company:'NAMI',tagline:'AI BUSINESS CARD DESIGNER',phone:'+66 81 234 5678',email:'hello@company.com',website:'www.company.com',address:'Bangkok, Thailand'};
  const uri=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
  const defaultLogo=uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 140"><defs><linearGradient id="g"><stop stop-color="#5bd7d0"/><stop offset="1" stop-color="#00beb2"/></linearGradient></defs><path d="M83 111H45Q23 111 23 89V43Q23 15 46 28L177 113Q205 129 205 103V47Q205 27 185 27H139M77 38L170 101M163 57H184M163 77H184" fill="none" stroke="url(#g)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M220 0L225 16L240 21L225 26L220 43L215 26L200 21L215 16Z" fill="#00bfb3"/></svg>');
  function waves(count,path,color,opacity=.3){return Array.from({length:count},(_,i)=>'<path d="'+path(i)+'" fill="none" stroke="'+color+'" stroke-width="1.1" opacity="'+opacity+'"/>').join('');}
  function background(style){
    const defs='<defs><linearGradient id="sky" x2=".15" y2="1"><stop stop-color="#d3e5ee"/><stop offset=".5" stop-color="#b5e0f2"/><stop offset="1" stop-color="#43b8f6"/></linearGradient><linearGradient id="navy" x2=".3" y2="1"><stop stop-color="#101527"/><stop offset="1" stop-color="#203b65"/></linearGradient><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#111720"/><stop offset=".49" stop-color="#27303c"/><stop offset="1" stop-color="#03070c"/></linearGradient><linearGradient id="band" x2="0" y2="1"><stop stop-color="#3d4652"/><stop offset=".22" stop-color="#272e38"/><stop offset=".8" stop-color="#252d38"/><stop offset="1" stop-color="#111924"/></linearGradient><linearGradient id="blue" x2="1" y2="1"><stop stop-color="#2570b5"/><stop offset=".65" stop-color="#73caed"/><stop offset="1" stop-color="#e6f5ff"/></linearGradient><radialGradient id="glow"><stop stop-color="#03d8ff" stop-opacity=".9"/><stop offset=".4" stop-color="#007cff" stop-opacity=".5"/><stop offset="1" stop-color="#003bff" stop-opacity="0"/></radialGradient><filter id="blur"><feGaussianBlur stdDeviation="14"/></filter></defs>';
    let body='';
    if(style==='sky')body='<rect width="1050" height="600" fill="url(#sky)"/>'+waves(29,i=>`M-160 ${i*24-20}C460 ${i*20-20} 1050 ${i*23+70} 1160 ${i*26+340}`,'#fff',.24)+'<ellipse cx="880" cy="420" rx="210" ry="45" fill="#b5ffff" opacity=".38" filter="url(#blur)"/>';
    if(style==='neon')body='<rect width="1050" height="600" fill="#00131f"/>'+waves(33,i=>`M${i*9-400} 0L${i*9+240} 600`,'#045578',.33)+waves(26,i=>`M${650+i*9} 0L${1110+i*9} 600`,'#075879',.32)+'<g stroke="#00cfff" stroke-width="10" opacity=".6" filter="url(#blur)"><path d="M-40 390L310-40M730 640L1085 180"/></g><path d="M-40 390L310-40M730 640L1085 180" fill="none" stroke="#60eaff" stroke-width="2"/><path d="M-20 440L360-20M670 620L1080 120" fill="none" stroke="#116d91" stroke-width="1"/>';
    if(style==='orbit')body='<rect width="1050" height="600" fill="url(#navy)"/>'+waves(40,i=>`M${-300+i*28} -80C${120+i*20} ${400-i*3} ${350+i*21} ${-130+i*7} 1150 ${-90+i*6}`,'#1bb8e8',.42);
    if(style==='glass')body='<rect width="1050" height="600" fill="#fafcfe"/><path d="M230 0H1050V600H900Z" fill="#e9f2f7"/><path d="M440 0H1050V310L800 600Z" fill="#d7e7ef" opacity=".5"/><path d="M0 0L900 600H1050L220 0Z" fill="#fff" opacity=".65"/>'+waves(46,i=>`M${650+i*8} -60L${100+i*12} 650`,'#a3c4d5',.25)+'<path d="M450 600L1050 10" stroke="#7ca9bf" stroke-width="2"/>';
    if(style==='geometry')body='<rect width="1050" height="600" fill="#fff"/><path d="M0 0H410L0 360Z" fill="url(#blue)"/><path d="M0 0H300L0 270Z" fill="#4e9ed5"/><path d="M0 0H230L0 205Z" fill="#6dc2e8"/><path d="M0 180H48L255 0" fill="none" stroke="#fff" stroke-width="5"/><path d="M1050 600H810L1050 370Z" fill="url(#blue)"/><path d="M1050 600H900L1050 450Z" fill="#4d89c5"/><path d="M1050 585H935L1050 475" stroke="#fff" fill="none" stroke-width="4"/>';
    if(style==='electric')body='<rect width="1050" height="600" fill="#03093e"/><ellipse cx="570" cy="510" rx="630" ry="200" fill="url(#glow)"/><path d="M-100 330Q450 780 1180 180" fill="none" stroke="#00bbff" stroke-width="20" filter="url(#blur)"/><path d="M-100 330Q450 780 1180 180" fill="none" stroke="#42e3ff" stroke-width="2"/>'+waves(32,i=>`M-80 ${200+i*19}C480 ${220+i*5} ${850-i*4} ${100+i*17} 1180 ${350+i*18}`,'#2189ee',.25);
    if(style==='metal')body='<rect width="1050" height="600" fill="url(#metal)"/><path d="M0 170H325L370 205H680L725 170H1050V410H725L680 440H370L325 410H0Z" fill="url(#band)"/><ellipse cx="525" cy="201" rx="230" ry="13" fill="url(#glow)"/><ellipse cx="525" cy="438" rx="230" ry="12" fill="url(#glow)"/><path d="M0 171H325L370 206H680L725 171H1050" stroke="#5c6775" fill="none" opacity=".4"/>';
    if(style==='violet'||style==='violet-wave')body='<rect width="1050" height="600" fill="#121a48"/><path d="M0 0H590L0 600Z" fill="#171977" opacity=".65"/>'+waves(24,i=>`M${-180+i*22} -20L${-40+i*24} 165M${700+i*18} 450L${530+i*22} 680`,'#7b2d9b',.2)+(style==='violet-wave'?waves(42,i=>`M${210+i*14} 690C${-20+i*15} ${-200+i*15} ${820-i*7} ${820-i*8} 1100 ${-50+i*7}`,'#5135b1',.28):'');
    if(style==='ocean')body='<rect width="1050" height="600" fill="url(#navy)"/>'+waves(38,i=>`M-100 ${170+i*5}C${230+i*2} ${390-i*8} ${270+i*8} ${30+i*8} 1150 ${380-i*3}`,'#0b80d8',.65);
    return uri('<svg xmlns="http://www.w3.org/2000/svg" width="1050" height="600" viewBox="0 0 1050 600">'+defs+body+'</svg>');
  }
  const backgrounds=new Map();
  function build(id,values={},logoHref=defaultLogo,makeId){
    const def=definitions.find(t=>t.id===id)||definitions[0],data={...defaults,...values};let serial=0;makeId=makeId||(()=>id+'-'+(++serial));
    const textColor=def.light?'#102536':'#f4f8ff',secondary=def.light?'#35576b':'#c9deef';
    function bg(style){if(!backgrounds.has(style))backgrounds.set(style,background(style));return [{id:makeId(),type:'rect',role:'card-bg',x:0,y:0,w:W,h:H,fill:def.light?'#ffffff':'#121a38',opacity:1,locked:true},{id:makeId(),type:'image',role:'card-bg-image',x:0,y:0,w:W,h:H,href:backgrounds.get(style),originalHref:backgrounds.get(style),opacity:1,locked:true}];}
    function field(list,key,x,y,w,size,color=textColor,align='left',weight=400){list.push({id:makeId(),type:'text',role:'template-text',templateField:key,templateFontSize:size,x,y,w,h:size*1.4,text:String(data[key]??''),fontSize:size,fontFamily:'Prompt, sans-serif',weight,align,fill:color,opacity:1});}
    function logo(list,x,y,w,h,side){list.push({id:makeId(),type:'image',role:'logo',templateLogo:true,logoSide:side,x,y,w,h,href:logoHref||defaultLogo,originalHref:logoHref||defaultLogo,opacity:logoHref?1:0,fit:'contain'});}
    function contact(list,key,x,y,w,icon,color=textColor,size=25){list.push({id:makeId(),type:'icon',role:'template-contact-icon',templateContactFor:key,icon:'tm-'+icon,outline:true,x,y:y-25,w:29,h:29,fill:color,opacity:data[key]?1:0});field(list,key,x+48,y,w-48,size,color);}
    const front=bg(def.front),back=bg(def.back),dark=def.id==='sky'?'#fff':'#f0f9ff';
    logo(back,365,145,320,175,'back');field(back,'company',525,385,800,82,dark,'center',500);field(back,'tagline',525,435,820,22,'#70dfe0','center',400);
    if(def.id==='sky'){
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
    return {id:def.id,name:def.name,front,back};
  }
  const api={definitions,defaults,defaultLogo,build};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else window.NAMI_EDITABLE_TEMPLATES=api;
})();
