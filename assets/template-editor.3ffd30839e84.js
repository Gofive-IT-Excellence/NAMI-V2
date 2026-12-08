(function(){
  'use strict';
  const api=window.NAMI_EDITABLE_TEMPLATES,section=document.getElementById('studio'),editor=document.getElementById('studioEditor');
  if(!api||!section||!editor)return;
  let active=false,templateId='sky',data={...api.defaults},logoHref=api.defaultLogo,restoring=false,uploadSequence=0,chooseSequence=0;
  let templateSnapshot=null,manualSnapshot=null;
  const canvasWrap=editor.querySelector('.canvas-wrap');
  const panel=document.getElementById('templateWorkspace'),host=document.getElementById('templateCanvasHost'),select=document.getElementById('editableTemplateSelect'),form=document.getElementById('templateFields');
  const help=document.getElementById('templateModeHelp');
  // Templates use the same canvas, properties, uploads and AI steps as any design.
  const settings=panel.querySelector('.tm-settings');
  const details=document.createElement('details');details.className='tm-unified-fields';
  const summary=document.createElement('summary');summary.textContent='ข้อมูลและโลโก้ของ Template';
  details.appendChild(summary);
  const picker=settings.querySelector('label.tm-field');
  const heading=settings.querySelector('h3');heading.textContent='Template';
  settings.querySelector(':scope > p').textContent='เลือกแบบและแก้ไขบนการ์ด แล้วกด Generate เพื่อสร้างภาพตาม Template';
  [...settings.children].filter(el=>el!==heading&&el!==picker&&el.tagName!=='P').forEach(el=>details.appendChild(el));
  details.appendChild(settings.querySelector('.tm-note'));
  settings.appendChild(details);settings.classList.add('tm-unified-settings');
  const manualButton=document.createElement('button');manualButton.type='button';manualButton.className='tm-return-manual';manualButton.textContent='← กลับไปออกแบบเอง';manualButton.addEventListener('click',exit);settings.insertBefore(manualButton,heading);
  editor.querySelector('.left-settings').insertBefore(settings,editor.querySelector('.left-settings').children[1]);
  const emptyOption=document.createElement('option');emptyOption.value='';emptyOption.textContent='เลือก Template';select.appendChild(emptyOption);select.value='';
  const labels={name:'ชื่อ–นามสกุล',title:'ตำแหน่ง',company:'ชื่อบริษัท / แบรนด์',tagline:'คำอธิบายแบรนด์',phone:'เบอร์โทรศัพท์',email:'อีเมล',website:'เว็บไซต์',address:'ที่อยู่'};
  const iconPaths={phone:'M24 10L10 24Q15 68 76 90L90 76L68 56L56 68Q40 60 32 44L44 32Z',mail:'M10 23H90V78H10ZM10 25L50 56L90 25',pin:'M50 92S20 62 20 38A30 30 0 1 1 80 38C80 62 50 92 50 92ZM50 28A11 11 0 1 0 50 50A11 11 0 1 0 50 28',web:'M10 50A40 40 0 1 0 90 50A40 40 0 1 0 10 50ZM10 50H90M50 10C25 30 25 70 50 90C75 70 75 30 50 10ZM20 27H80M20 73H80'};
  Object.entries(iconPaths).forEach(([k,v])=>{icons['tm-'+k]=v;});
  for(const d of api.definitions){const option=document.createElement('option');option.value=d.id;option.textContent=d.name;select.appendChild(option);}
  const gallery=document.querySelector('.template-previews')||document.querySelector('.template-preview-card')?.parentElement;
  if(gallery){
    const sample=gallery.querySelector('.template-preview-card');
    while(gallery.querySelectorAll('.template-preview-card').length<api.definitions.length*2)gallery.appendChild(sample.cloneNode(true));
    gallery.querySelectorAll('.template-preview-card').forEach((button,i)=>{
      const def=api.definitions[Math.floor(i/2)],side=i%2?'front':'back',img=button.querySelector('img');
      button.setAttribute('aria-label',`Use ${def.name} ${side} template`);
      button.dataset.templateId=def.id;button.dataset.templateSide=side;
      const artboard=def.referenceCards[side==='back'?0:1];
      button.dataset.referenceCard=String(artboard);
      if(img){
        // Render the same editable layers as the editor, including text and logo.
        const template=api.build(def.id);
        const thumbnail=svgEl('svg',{viewBox:`0 0 ${template.width} ${template.height}`,role:'img','aria-label':`${def.name} — ${side}`});
        thumbnail.classList.add('tm-gallery-preview');
        thumbnail.style.setProperty('aspect-ratio',`${template.width}/${template.height}`,'important');
        template[side].forEach(layer=>renderElement(layer,thumbnail));
        img.replaceWith(thumbnail);
      }
    });
  }
  const inputs={};
  for(const [key,label] of Object.entries(labels)){
    const wrap=document.createElement('label');wrap.className='tm-field';wrap.textContent=label;
    const input=document.createElement('input');input.id='tm-'+key;input.name=key;input.type=key==='email'?'email':key==='phone'?'tel':'text';input.maxLength=key==='address'?160:100;input.value=data[key];input.autocomplete='off';
    input.addEventListener('focus',()=>{if(active&&activeSide==='back'&&!['company','tagline'].includes(key))switchSide('front');});
    input.addEventListener('input',()=>{data[key]=input.value;applyField(key,input.value);});
    wrap.appendChild(input);form.appendChild(wrap);inputs[key]=input;
  }
  function fit(layer,value){
    layer.text=String(value);const base=layer.templateFontSize||layer.fontSize||28;
    const context=document.createElement('canvas').getContext('2d');context.font=(layer.weight||400)+' '+base+'px Prompt, sans-serif';
    const measured=context.measureText(layer.text).width;
    layer.fontSize=measured>layer.w?Math.max(10,base*layer.w/measured):base;
    layer.h=Math.max(28,layer.fontSize*1.5);
  }
  function syncInputs(){for(const [k,input]of Object.entries(inputs))if(input.value!==String(data[k]||''))input.value=data[k]||'';}
  function finishChange(){
    elements=copy(sideStates[activeSide]);selectOnly(null);render();saveActiveSide({allowEmpty:true});
    rememberEditorSnapshot(snapshotEditorState());
  }
  function applyField(key,value){
    if(!active)return;
    pushHistory();saveActiveSide({allowEmpty:true});
    for(const side of ['front','back'])for(const layer of sideStates[side]||[]){if(layer.templateField===key)fit(layer,value);if(layer.templateContactFor===key)layer.opacity=value?1:0;}
    finishChange();
  }
  function updateMode(){
    section.dataset.workflowMode=active?'template':'ai';panel.hidden=true;details.hidden=!active;settings.hidden=!active;
    const step=document.querySelector('[data-editor-step="3"]');
    step.querySelector('span').innerHTML=active?'Template<small>Preview</small>':'AI<small>Design</small>';
    step.setAttribute('aria-label',active?'3. Template Preview':'3. AI Design');
    document.getElementById('templateQrField').hidden=templateId!=='sky'&&api.definitions.find(d=>d.id===templateId)?.layout!=='reference';select.value=active?templateId:'';
    const selected=api.definitions.find(d=>d.id===templateId);
    help.textContent=`คู่ ${String(selected.pairNumber).padStart(2,'0')} · ภาพ ${selected.referenceCards.join('–')} · แก้ข้อความ โลโก้ และสลับด้านได้`;
    document.getElementById('templateModeTitle').textContent=api.definitions.find(d=>d.id===templateId)?.name||'Template';
  }
  function enter(){
    if(active)return;
    manualSnapshot=snapshotEditorState();
    setEditorStep('1');active=true;
    if(templateSnapshot){restoreEditorSnapshotSafely(copy(templateSnapshot));}else choose(templateId,'front');
    updateMode();syncInputs();requestAnimationFrame(()=>{updateCardDisplaySize();render();});
  }
  function exit(){
    if(!active)return;
    saveActiveSide({allowEmpty:true});templateSnapshot=snapshotEditorState();active=false;
    updateMode();
    if(manualSnapshot)restoreEditorSnapshotSafely(copy(manualSnapshot));
    setEditorStep('1');rememberEditorSnapshot(snapshotEditorState());requestAnimationFrame(updateCardDisplaySize);
  }
  async function choose(id,side='front'){
    if(!active){templateId=id;enter();return choose(id,side);}
    setEditorStep('1');
    const selection=++chooseSequence;
    try{await api.prepare(id);}catch(error){showToast(error.message||'โหลดพื้นหลังไม่สำเร็จ');return;}
    if(selection!==chooseSequence||!active)return;
    const template=api.build(id,data,logoHref,uid);templateId=template.id;
    restoring=true;currentCardWidth=template.width;currentCardHeight=template.height;card.setAttribute('viewBox',`0 0 ${template.width} ${template.height}`);clipRect.setAttribute('width',template.width);clipRect.setAttribute('height',template.height);
    sideStates.front=template.front;sideStates.back=template.back;activeSide=side;elements=copy(sideStates[side]);history=[];future=[];selectOnly(null);editorSnapshotBeforeAi=null;editorStateSnapshotLocked=false;
    document.getElementById('frontSideBtn').classList.toggle('active',side==='front');document.getElementById('backSideBtn').classList.toggle('active',side==='back');
    restoring=false;updateMode();syncInputs();render();saveActiveSide({allowEmpty:true});rememberEditorSnapshot(snapshotEditorState());
    document.querySelectorAll('.template-preview-card').forEach((b,i)=>b.classList.toggle('tm-selected',api.definitions[Math.floor(i/2)]?.id===id));
    requestAnimationFrame(updateCardDisplaySize);
  }
  function syncFromCanvas(){
    if(!active||restoring)return;
    for(const layer of elements){const key=layer.templateField;if(key&&data[key]!==layer.text){data[key]=layer.text;for(const side of ['front','back'])if(side!==activeSide)for(const peer of sideStates[side]||[])if(peer.templateField===key)fit(peer,layer.text);}}
    syncInputs();
  }
  async function readImage(file){
    if(!file||!/^image\/(png|jpeg|webp|svg\+xml)$/i.test(file.type))throw new Error('กรุณาใช้ไฟล์ PNG, JPG, WebP หรือ SVG');
    if(file.size>5*1024*1024)throw new Error('กรุณาใช้ไฟล์ภาพขนาดไม่เกิน 5 MB');
    const url=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(new Error('อ่านไฟล์ไม่สำเร็จ'));reader.readAsDataURL(file);});
    const img=await new Promise((resolve,reject)=>{const image=new Image();image.onload=()=>resolve(image);image.onerror=()=>reject(new Error('เปิดภาพไม่สำเร็จ'));image.src=url;});
    const scale=Math.min(1,1200/Math.max(img.naturalWidth,img.naturalHeight)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);return canvas.toDataURL('image/png');
  }
  function setLogo(src){
    logoHref=src;
    if(!active)return;
    pushHistory();saveActiveSide({allowEmpty:true});
    if(src&&src!==api.defaultLogo){if(data.company==='NAMI')data.company='';if(data.tagline===api.defaults.tagline)data.tagline='';}
    for(const side of ['front','back'])for(const layer of sideStates[side]||[]){
      if(layer.templateLogo){layer.href=api.logoForSide(templateId,side,src)||api.defaultLogo;layer.originalHref=layer.href;layer.opacity=src?1:0;}
      if(layer.templateField==='company'||layer.templateField==='tagline')fit(layer,data[layer.templateField]);
    }
    window.__NAMI_SOURCE_ASSETS=window.__NAMI_SOURCE_ASSETS||{};window.__NAMI_SOURCE_ASSETS.logoSrc=src||'';
    syncInputs();finishChange();showToast(src?'เปลี่ยนโลโก้ทั้งสองด้านแล้ว':'ซ่อนโลโก้แล้ว');
  }
  document.getElementById('templateLogoUpload').addEventListener('change',async e=>{
    const op=++uploadSequence,file=e.target.files[0];if(!file)return;
    try{const src=await readImage(file);if(op===uploadSequence)setLogo(src);}catch(error){showToast(error.message);}finally{e.target.value='';}
  });
  document.getElementById('templateRemoveLogo').addEventListener('click',()=>{uploadSequence++;setLogo('');});
  document.getElementById('templateDefaultLogo').addEventListener('click',()=>{uploadSequence++;data.company=api.defaults.company;data.tagline=api.defaults.tagline;setLogo(api.defaultLogo);});
  function setQr(src){
    data.qrHref=src;if(!active)return;pushHistory();saveActiveSide({allowEmpty:true});
    sideStates.front=sideStates.front.filter(x=>!x.templateQr);
    const reference=api.definitions.find(d=>d.id===templateId)?.layout==='reference';
    if(src)sideStates.front.push({id:uid(),type:'image',role:'qr',templateQr:true,x:reference?790:835,y:reference?345:385,w:reference?190:160,h:reference?190:160,href:src,originalHref:src,opacity:1,fit:'contain'});
    finishChange();
  }
  document.getElementById('templateQrUpload').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{setQr(await readImage(file));}catch(error){showToast(error.message);}finally{e.target.value='';}});
  document.getElementById('templateRemoveQr').addEventListener('click',()=>setQr(''));
  select.addEventListener('change',()=>{if(select.value)choose(select.value,'front');});
  document.addEventListener('click',e=>{
    const button=e.target.closest('.template-preview-card');
    if(button){const list=[...document.querySelectorAll('.template-preview-card')],index=list.indexOf(button),def=api.definitions[Math.floor(index/2)];if(!def)return;e.preventDefault();e.stopImmediatePropagation();choose(def.id,index%2?'front':'back');section.scrollIntoView({behavior:'smooth',block:'start'});showToast('เปิด '+def.name+' แบบแก้ไขข้อความและโลโก้ได้');return;}
    if(active&&e.target.closest('#startBtn,[data-i18n="navServices"],[data-i18n="exploreMore"]'))exit();
  },true);
  document.getElementById('templateSave').addEventListener('click',()=>{
    try{saveActiveSide({allowEmpty:true});localStorage.setItem('nami-editable-template-draft-v1',JSON.stringify({version:1,templateId,data,logoHref,snapshot:snapshotEditorState()}));document.getElementById('templateLoad').disabled=false;showToast('บันทึกงาน Template ล่าสุดในเครื่องนี้แล้ว');}catch(error){showToast('บันทึกไม่สำเร็จ พื้นที่ในเครื่องอาจเต็ม');}
  });
  document.getElementById('templateLoad').addEventListener('click',()=>{
    try{const saved=JSON.parse(localStorage.getItem('nami-editable-template-draft-v1')||'null');if(saved?.version!==1||!api.definitions.some(d=>d.id===saved.templateId)||!saved.snapshot?.sideStates?.front?.length||!saved.snapshot?.sideStates?.back?.length)throw new Error('ยังไม่มีงาน Template ที่บันทึก');
      enter();restoring=true;templateId=saved.templateId;data={...api.defaults,...saved.data};logoHref=saved.logoHref;restoreEditorSnapshotSafely(saved.snapshot);restoring=false;updateMode();syncInputs();render();showToast('เปิดงาน Template ที่บันทึกแล้ว');
    }catch(error){restoring=false;showToast(error.message||'เปิดงานที่บันทึกไม่สำเร็จ');}
  });
  try{document.getElementById('templateLoad').disabled=!localStorage.getItem('nami-editable-template-draft-v1');}catch(error){document.getElementById('templateLoad').disabled=true;}
  document.querySelectorAll('.template-filters button').forEach(b=>b.addEventListener('click',()=>{
    const category=b.textContent.trim();document.querySelectorAll('.template-filters button').forEach(x=>x.classList.toggle('is-active',x===b));document.querySelectorAll('.template-preview-card').forEach((card,i)=>{card.hidden=category!=='All'&&api.definitions[Math.floor(i/2)]?.category!==category;});
  }));
    let previewBusy=false;
  const preview=document.createElement('dialog');preview.id='templateExactPreview';
  preview.innerHTML='<form method="dialog"><h3>ภาพนามบัตรตาม Template</h3><button aria-label="ปิดตัวอย่าง Template">×</button></form><p>แสดงตามที่คุณจัดวางไว้ทั้งสองด้าน</p><div class="tm-exact-sides"></div><section class="tm-mockup"><div class="tm-mockup-heading"><h3>AI Mockup</h3><button type="button" class="tm-generate-mockup">✦ AI สร้าง Mockup</button></div><p class="tm-mockup-status" role="status"></p><div class="tm-mockup-output"></div></section><button type="button" class="tm-return-edit">กลับไปแก้ไข Template</button>';
  document.body.appendChild(preview);
  preview.querySelector('.tm-return-edit').addEventListener('click',()=>preview.close());
  let mockupSequence=0,mockupCache=null,mockupOutput=null;
  const mockupButton=preview.querySelector('.tm-generate-mockup');
  mockupButton.addEventListener('click',()=>{if(mockupOutput)void generateMockup(mockupOutput);});
  async function generateMockup(output){
    const sequence=++mockupSequence;
    const status=preview.querySelector('.tm-mockup-status'),container=preview.querySelector('.tm-mockup-output');
    mockupButton.disabled=true;mockupButton.textContent='✦ AI กำลังสร้าง Mockup...';
    container.replaceChildren();status.textContent='กำลังส่ง Template ให้ AI สร้างภาพ Mockup กรุณารอสักครู่';
    const front=output.find(x=>x.side==='front').src,back=output.find(x=>x.side==='back').src;
    function show(src){
      if(sequence!==mockupSequence)return;
      mockupButton.disabled=false;mockupButton.textContent='✦ ดู Mockup ที่สร้างแล้ว';
      status.textContent='สร้าง Mockup สำเร็จแล้ว ดาวน์โหลดภาพได้ด้านล่าง';
      const img=document.createElement('img'),link=document.createElement('a');img.src=src;img.alt='AI Mockup ของ Template';
      link.href=src;link.download=templateId+'-mockup.png';link.textContent='ดาวน์โหลด Mockup';container.replaceChildren(img,link);
    }
    if(mockupCache?.front===front&&mockupCache?.back===back){show(mockupCache.src);return;}
    const base=(['localhost','127.0.0.1'].includes(location.hostname)?'https://n8n.tks.co.th/webhook/':'/api/nami/')+'business-card-template-mockup-v1';
    const jobId='template-'+Date.now()+'-'+Math.random().toString(36).slice(2,10);
    try{
      try{
        const res=await fetch(base,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jobId,clientJobId:jobId,frontPreviewImage:front,backPreviewImage:back,source:'NAMI Template',operation:'mockup-only'}),signal:AbortSignal.timeout(30000)});
        if(!res.ok)throw new Error('เริ่มสร้าง Mockup ไม่สำเร็จ ('+res.status+')');
      }catch(error){if(!['TimeoutError','AbortError','TypeError'].includes(error.name))throw error;}
      const started=Date.now();
      while(Date.now()-started<12*60*1000){
        await new Promise(resolve=>setTimeout(resolve,4000));
        if(sequence!==mockupSequence)return;
        status.textContent='AI กำลังสร้าง Mockup · ผ่านไป '+Math.floor((Date.now()-started)/1000)+' วินาที (ภาพ Template หน้า–หลังยังคงเดิม)';
        let result;
        try{const res=await fetch(base+'-result?jobId='+encodeURIComponent(jobId)+'&_='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(20000)});if(!res.ok)continue;result=await res.json();}catch(error){continue;}
        if(result.status==='error'||result.success===false)throw new Error(result.error||'สร้าง Mockup ไม่สำเร็จ');
        if(result.status==='done'){
          const src=result.designs?.[0]?.mockupImage;if(!src?.startsWith('data:image/'))throw new Error('ไม่ได้รับภาพ Mockup');
          mockupCache={front,back,src};show(src);return;
        }
      }
      throw new Error('สร้าง Mockup ใช้เวลานานกว่ากำหนด กรุณาลองใหม่');
    }catch(error){
      if(sequence!==mockupSequence)return;
      mockupButton.disabled=false;mockupButton.textContent='✦ AI สร้าง Mockup อีกครั้ง';
      status.textContent=error.message;const retry=document.createElement('button');retry.type='button';retry.textContent='ลองสร้าง Mockup อีกครั้ง';retry.addEventListener('click',()=>generateMockup(output));container.replaceChildren(retry);
    }
  }
  async function generateExact(){
    if(!active||previewBusy)return;
    previewBusy=true;
    const button=document.getElementById('generateImageBtn'),oldText=button.textContent;
    button.disabled=true;button.textContent='กำลังสร้างภาพ...';
    saveActiveSide({allowEmpty:true});
    const snapshot=snapshotEditorState();
    const W=currentCardWidth,H=currentCardHeight;
    try{
      await document.fonts.ready;
      const output=[];
      for(const side of ['front','back']){
        elements=copy(snapshot.sideStates[side]||[]);activeSide=side;selectedId=null;selectedIds=new Set();render();
        const svg=card.cloneNode(true);svg.querySelector('#ui')?.replaceChildren();
        svg.setAttribute('xmlns','http://www.w3.org/2000/svg');svg.setAttribute('width',W);svg.setAttribute('height',H);
        const image=new Image();
        await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=()=>reject(new Error('สร้างภาพ Template ไม่สำเร็จ'));image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));});
        const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;canvas.getContext('2d').drawImage(image,0,0,W,H);
        output.push({side,src:canvas.toDataURL('image/png')});
      }
      const sides=preview.querySelector('.tm-exact-sides');sides.replaceChildren();
      for(const {side,src} of output){
        const figure=document.createElement('figure'),label=document.createElement('figcaption'),img=document.createElement('img'),link=document.createElement('a');
        label.textContent=side==='front'?'ด้านหน้า':'ด้านหลัง';img.src=src;img.alt=label.textContent+'ตาม Template';
        link.href=src;link.download=templateId+'-'+side+'.png';link.textContent='ดาวน์โหลด PNG '+label.textContent;
        figure.append(label,img,link);sides.appendChild(figure);
      }
      preview.showModal();
      const sameArtwork=mockupOutput&&output.every((item,i)=>item.src===mockupOutput[i]?.src);
      if(!sameArtwork){
        mockupSequence++;mockupOutput=output;
        preview.querySelector('.tm-mockup-output').replaceChildren();
        void generateMockup(output);
      }
    }catch(error){showToast(error.message||'สร้างภาพ Template ไม่สำเร็จ');}
    finally{restoreEditorSnapshotSafely(snapshot);rememberEditorSnapshot(snapshotEditorState());previewBusy=false;button.disabled=false;button.textContent=oldText;}
  }
  function release(){active=false;templateSnapshot=null;updateMode();}
  updateMode();
  window.NAMI_TEMPLATE_MODE={get active(){return active;},enter,exit,choose,syncFromCanvas,release,generateExact};
})();
