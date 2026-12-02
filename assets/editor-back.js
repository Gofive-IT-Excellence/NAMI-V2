(function(){
  'use strict';
  const back=document.getElementById('editorBackBtn');
  let previous=null,restoreId=0,editorBeforeTemplate=null;
  const rows=()=>[...document.querySelectorAll('.template-card-row,.template-filters')];
  document.addEventListener('click',event=>{
    const target=event.target.closest('.template-preview-card,#startBtn,a[href="#studio"]');
    if(!target)return;
    restoreId++;
    if(target.matches('.template-preview-card') && !window.NAMI_TEMPLATE_MODE?.active){
      editorBeforeTemplate={snapshot:snapshotEditorState(),step:currentEditorStep};
    }
    // Record the source before the template/editor handlers scroll the document.
    previous={x:window.scrollX,y:window.scrollY,url:location.pathname+location.search+location.hash,
      rows:rows().map(el=>({el,left:el.scrollLeft})),
      category:document.querySelector('.template-filters .is-active'),
      cards:[...document.querySelectorAll('.template-preview-card')].map(el=>({el,hidden:el.hidden}))};
    const destination=target.matches('.template-preview-card')
      ? document.querySelector('.tm-canvas-area')
      : document.querySelector('#studio .editor-app-shell');
    destination?.appendChild(back);
    back.hidden=false;
  },true);
  back.addEventListener('click',()=>{
    if(!previous)return;
    const state=previous,id=++restoreId;
    document.activeElement?.blur();
    if(window.NAMI_TEMPLATE_MODE?.active && editorBeforeTemplate){
      window.NAMI_TEMPLATE_MODE.exit();
      restoreEditorSnapshotSafely(copy(editorBeforeTemplate.snapshot));
      rememberEditorSnapshot(snapshotEditorState());
      setEditorStep(editorBeforeTemplate.step||'1');
      window.history.replaceState(null,'',location.pathname+location.search+'#studio');
      document.querySelectorAll('.nav-links a').forEach(el=>el.classList.toggle('is-nav-active',el.dataset.i18n==='navServices'));
      const restoreEditor=()=>{if(id!==restoreId)return;document.getElementById('studio').scrollIntoView({block:'start',behavior:'instant'});};
      restoreEditor();requestAnimationFrame(restoreEditor);setTimeout(restoreEditor,350);
      back.hidden=true;
      return;
    }
    document.querySelectorAll('.template-filters button').forEach(el=>el.classList.toggle('is-active',el===state.category));
    state.cards.forEach(({el,hidden})=>{el.hidden=hidden;});
    window.history.replaceState(null,'',state.url);
    document.querySelectorAll('.nav-links a').forEach(el=>el.classList.toggle('is-nav-active',el.getAttribute('href')===(new URL(state.url,location.origin).hash||'#top')));
    const restore=()=>{if(id!==restoreId)return;state.rows.forEach(({el,left})=>{el.scrollLeft=left;});window.scrollTo({left:state.x,top:state.y,behavior:'instant'});};
    restore();requestAnimationFrame(restore);setTimeout(restore,350);
    back.hidden=true;
  });
  document.addEventListener('click',event=>{if(event.target.closest('[data-i18n="navHome"]'))restoreId++;},true);
})();
