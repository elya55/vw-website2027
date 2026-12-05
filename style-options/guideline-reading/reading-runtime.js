/* === INDEPENDENT SLIDE: 1280 × 720 DESIGN, UNIFORM SCALE ONLY === */
(() => {
  'use strict';
  const W=1280,H=720,wrap=document.getElementById('slide-canvas'),slide=document.querySelector('.slide');
  const meta=JSON.parse(document.getElementById('slide-meta').textContent),embedded=parent!==window;
  const viewer=location.pathname.includes('option-1-')?'option-1-deck.html':'option-2-deck.html';let active=!embedded;
  function fit(){const s=Math.min(innerWidth/W,innerHeight/H);wrap.style.transform=`scale(${s})`;wrap.style.left=`${(innerWidth-W*s)/2}px`;wrap.style.top=`${(innerHeight-H*s)/2}px`;}
  function send(data){if(embedded)parent.postMessage(data,'*')}
  function setActive(on){if(on===active&&slide.classList.contains('visible'))return;active=on;slide.classList.remove('visible');if(on)requestAnimationFrame(()=>slide.classList.add('visible'));}
  function step(n){if(embedded)send({type:'deck-step',step:n});else{const target=Math.max(1,Math.min(meta.total,meta.number+n));if(target!==meta.number)location.href=viewer+'?slide='+target;}}
  function localNotes(){let panel=document.getElementById('local-notes');if(panel){panel.remove();return}panel=document.createElement('aside');panel.id='local-notes';panel.setAttribute('aria-label','讲者提示');const h=document.createElement('h2');h.textContent=meta.title;panel.appendChild(h);meta.notes.forEach(t=>{const p=document.createElement('p');p.textContent=t;panel.appendChild(p)});document.body.appendChild(panel);}
  addEventListener('resize',fit);fit();
  new IntersectionObserver(es=>{if(active&&es.some(e=>e.isIntersecting))slide.classList.add('visible')},{threshold:.1}).observe(slide);
  addEventListener('message',e=>{if(e.source===parent&&e.data?.type==='deck-active')setActive(!!e.data.active)});
  document.fonts.ready.then(()=>{send({type:'deck-ready',meta});if(active)setActive(true)});
  /* === EVENTS CROSS THE IFRAME BOUNDARY; NATIVE BUTTON CLICKS STAY LOCAL === */
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,[contenteditable=true]'))return;
    if(e.key===' '&&e.target.closest('button,a'))return;
    const keys=['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' ','Escape','o','n','f','t','O','N','F','T'];if(!keys.includes(e.key))return;e.preventDefault();
    if(embedded)send({type:'deck-key',key:e.key,shift:e.shiftKey});
    else if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key))step(1);else if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key))step(-1);
    else if(e.key.toLowerCase()==='n')localNotes();else if(e.key==='Escape')document.getElementById('local-notes')?.remove();
    else if(e.key.toLowerCase()==='o')location.href='index.html';
    else if(e.key.toLowerCase()==='f'){if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});else document.documentElement.requestFullscreen?.().catch(()=>{})}
    else if(e.key==='Home')location.href=viewer+'?slide=1';else if(e.key==='End')location.href=viewer+'?slide='+meta.total;
  });
  let wheelLock=false;addEventListener('wheel',e=>{if(e.target.closest('#local-notes'))return;e.preventDefault();if(embedded)send({type:'deck-wheel',dx:e.deltaX,dy:e.deltaY});else{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(Math.abs(d)<22||wheelLock)return;wheelLock=true;step(d>0?1:-1);setTimeout(()=>wheelLock=false,680)}},{passive:false});
  let touchX=null;addEventListener('touchstart',e=>{if(e.target.closest('button,a,#local-notes'))return;touchX=e.touches[0].clientX},{passive:true});addEventListener('touchend',e=>{if(touchX===null)return;const dx=e.changedTouches[0].clientX-touchX;touchX=null;if(Math.abs(dx)>48)step(dx<0?1:-1)},{passive:true});
  document.addEventListener('click',e=>{send({type:'deck-pointer'});const b=e.target.closest('[data-jump]');if(!b)return;if(embedded)send({type:'deck-navigate',id:b.dataset.jump});else location.href='../index.html#'+encodeURIComponent(b.dataset.jump)});
  /* === LOCAL CONCEPT INTERACTIONS; NO PRODUCTION ENDPOINTS === */
  const detail={scene:['让每一次出发<br>都更从容','从日常场景解释产品价值，<br>让卖点形成连贯的阅读体验。'],tech:['技术价值，<br>从使用场景说起','先回答用户关心的问题，<br>再说明功能如何提供帮助。'],config:['配置有序，<br>差异更清楚','按照配置类别核对信息，<br>让比较入口与已选车型保持连续。']};
  document.querySelectorAll('[data-detail]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-detail]').forEach(t=>{t.classList.toggle('active',t===b);t.setAttribute('aria-pressed',String(t===b))});const [h,p]=detail[b.dataset.detail];document.getElementById('detail-heading').innerHTML=h;document.getElementById('detail-body').innerHTML=p});
  document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-filter]').forEach(t=>{t.classList.toggle('active',t===b);t.setAttribute('aria-pressed',String(t===b))});let n=0;document.querySelectorAll('.model-card').forEach(c=>{c.hidden=b.dataset.filter!=='all'&&c.dataset.type!==b.dataset.filter;if(!c.hidden)n++});document.getElementById('model-count').textContent=`当前展示 ${n} 款参考车型`});
  const compared=new Set();document.querySelectorAll('[data-compare]').forEach(b=>b.onclick=()=>{const name=b.dataset.compare;if(compared.has(name))compared.delete(name);else compared.add(name);const on=compared.has(name);b.textContent=on?'已选对比':'加入对比';b.setAttribute('aria-pressed',String(on));document.getElementById('compare-state').value=compared.size?'已选：'+[...compared].join('、'):'尚未选择对比车型'});
  const modules=document.getElementById('cms-modules');if(modules){const initial=[...modules.children];let version=1;const state=document.getElementById('cms-state'),reset=document.getElementById('cms-reset');
    document.getElementById('cms-swap').onclick=()=>{modules.prepend(modules.lastElementChild);state.value='草稿已调整';reset.disabled=false};
    document.getElementById('cms-preview').onclick=()=>{state.value='预览版本 v'+(++version);reset.disabled=false};
    reset.onclick=()=>{initial.forEach(e=>modules.appendChild(e));version=1;state.value='已回滚至 v1';reset.disabled=true};
  }
})();
