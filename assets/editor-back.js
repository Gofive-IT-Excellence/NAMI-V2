(function(){
  'use strict';
  const back=document.getElementById('editorBackBtn');
  const key='nami-navigation-v1',entries=new Map();
  let current=null,restoring=false,restoreSequence=0;
  const url=()=>location.pathname+location.search+location.hash;
  const rows=()=>[...document.querySelectorAll('.template-card-row,.template-filters')];
  const newId=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);
  function capture(address=url()){
    return {url:address,x:scrollX,y:scrollY,
      rows:rows().map(el=>el.scrollLeft),
      category:document.querySelector('.template-filters .is-active')?.textContent.trim()||'All',
      cards:[...document.querySelectorAll('.template-preview-card')].map(el=>el.hidden),
      nav:document.querySelector('.nav-links .is-nav-active')?.dataset.i18n||'',
      step:typeof currentEditorStep!=='undefined'?currentEditorStep:'1',
      mode:!!window.NAMI_TEMPLATE_MODE?.active,
      template:document.getElementById('editableTemplateSelect')?.value||'',
      editor:typeof snapshotEditorState==='function'?snapshotEditorState():null,
      inputs:[...document.querySelectorAll('#studio input,#studio select,#studio textarea')].filter(el=>el.id&&!['file','password'].includes(el.type)).map(el=>({id:el.id,value:el.value,checked:el.checked}))};
  }
  function persist(){
    try{sessionStorage.setItem(key,JSON.stringify([...entries].map(([id,state])=>[id,{...state,editor:null}]).slice(-40)));}catch{}}
  function save(){if(!current||restoring)return;const old=entries.get(current);entries.set(current,{...capture(old?.url||url()),parent:old?.parent});persist();}
  function stamp(id){window.history.replaceState({...window.history.state,namiNavigation:id},'',url());}
  try{for(const [id,state] of JSON.parse(sessionStorage.getItem(key)||'[]'))entries.set(id,state);}catch{}
  current=window.history.state?.namiNavigation||newId();
  if(!entries.has(current))entries.set(current,capture());stamp(current);
  let scrollTimer;
  addEventListener('scroll',()=>{if(restoring)return;clearTimeout(scrollTimer);scrollTimer=setTimeout(save,100);},{passive:true});
  document.addEventListener('scroll',event=>{if(!restoring&&event.target.matches?.('.template-card-row,.template-filters'))save();},true);
  async function restore(state){
    const sequence=++restoreSequence;restoring=true;clearTimeout(scrollTimer);document.activeElement?.blur();
    if(!state.mode&&window.NAMI_TEMPLATE_MODE?.active)window.NAMI_TEMPLATE_MODE.exit();
    if(state.mode&&!window.NAMI_TEMPLATE_MODE?.active&&state.template)await window.NAMI_TEMPLATE_MODE.choose(state.template,'front');
    if(sequence!==restoreSequence)return;
    if(typeof setEditorStep==='function'&&['1','2','3','4'].includes(String(state.step)))setEditorStep(state.step);
    if(state.editor&&typeof restoreEditorSnapshotSafely==='function'){
      restoreEditorSnapshotSafely(copy(state.editor));rememberEditorSnapshot(snapshotEditorState());
      window.NAMI_TEMPLATE_MODE?.syncFromCanvas();
    }
    document.querySelectorAll('.template-filters button').forEach(el=>el.classList.toggle('is-active',el.textContent.trim()===state.category));
    document.querySelectorAll('.template-preview-card').forEach((el,i)=>{el.hidden=state.cards?.[i]||false;});
    for(const input of state.inputs||[]){const el=document.getElementById(input.id);if(el&&el.type!=='file'){el.value=input.value;if(['checkbox','radio'].includes(el.type))el.checked=input.checked;}}
    document.querySelectorAll('.nav-links a').forEach(el=>el.classList.toggle('is-nav-active',el.dataset.i18n===state.nav));
    const position=()=>{if(sequence!==restoreSequence)return;rows().forEach((el,i)=>{el.scrollLeft=state.rows?.[i]||0;});window.scrollTo({left:state.x||0,top:state.y||0,behavior:'instant'});};
    position();requestAnimationFrame(position);setTimeout(position,100);setTimeout(position,400);
    setTimeout(()=>{if(sequence!==restoreSequence)return;position();restoring=false;back.hidden=!state.parent;},650);
  }
  // Window capture runs before the Template handler, which stops document click propagation.
  window.addEventListener('click',event=>{
    if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    const target=event.target.closest?.('.template-preview-card,#startBtn,#loginBtn,.nav-links a,a[href="#studio"],a[href="#templates"],a[href="#top"]');
    if(!target||target===back)return;
    if(restoring){restoreSequence++;restoring=false;}
    save();const parent=current;const destination=target.matches('.template-preview-card')?'#studio':target.getAttribute('href')||'#studio';
    const next=location.pathname+location.search+destination;
    current=newId();const nextId=current;entries.set(current,{...capture(next),parent});
    window.history.pushState({namiNavigation:current},'',next);
    if(target.tagName==='A')event.preventDefault();
    back.hidden=false;
    const container=target.matches('.template-preview-card')?document.querySelector('#studioEditor'):document.querySelector('#studio .editor-app-shell');
    container?.appendChild(back);
    setTimeout(()=>{
      if(current!==nextId)return;
      if(target.tagName==='A'&&!target.matches('[data-i18n="navHome"]'))document.querySelector(destination)?.scrollIntoView({block:'start',behavior:'smooth'});
      stamp(current);const state=capture(next);state.parent=parent;entries.set(current,state);persist();
    },0);
  },true);
  back.addEventListener('click',()=>{if(entries.get(current)?.parent)window.history.back();});
  addEventListener('popstate',event=>{
    save();current=event.state?.namiNavigation;
    const state=entries.get(current);if(state)void restore(state);
  });
  addEventListener('pagehide',save);
  addEventListener('pageshow',event=>{if(event.persisted&&entries.has(current))void restore(entries.get(current));});
  back.hidden=!entries.get(current)?.parent;
  window.NAMI_NAVIGATION={save};
})();
