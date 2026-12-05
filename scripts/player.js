/* === SLIDE PLAYER: REFERENCE QUICK DIRECTORY + INSTANT PAGE SWITCH === */
(() => {
  'use strict';
  const slides=window.SLIDES, total=slides.length, W=1280, H=720;
  const viewport=document.getElementById('viewport'),stage=document.getElementById('stage'),rail=document.getElementById('rail');
  const prev=document.getElementById('prev'),next=document.getElementById('next'),quick=document.getElementById('quick-jump'),toggle=document.getElementById('jump-toggle'),menu=document.getElementById('jump-menu');
  const notesPanel=document.getElementById('notes-panel'),notesButton=document.getElementById('notes-toggle'),openSlide=document.getElementById('open-slide');
  let index=-1,wheelLock=false,elapsed=0,started=0,running=false;
  const pages=[],frames=[],items=[],metadata=new Map();
  const escape=t=>String(t||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let lastChapter='';
  slides.forEach((s,i)=>{
    const page=document.createElement('section');page.className='page';page.setAttribute('aria-label',`第 ${i+1} 页：${s.title}`);
    const frame=document.createElement('iframe');frame.title=`${String(i+1).padStart(2,'0')} · ${s.title}`;frame.dataset.src=s.file;frame.setAttribute('allow','fullscreen');
    frame.addEventListener('load',()=>post(i,{type:'deck-active',active:i===index}));page.appendChild(frame);rail.appendChild(page);pages.push(page);frames.push(frame);
    if(s.chapter!==lastChapter){const group=document.createElement('div');group.className='jump-chapter';group.textContent=s.chapter;menu.appendChild(group);lastChapter=s.chapter;}
    const item=document.createElement('button');item.type='button';item.setAttribute('role','menuitem');item.dataset.index=i;item.title=s.file;
    item.innerHTML=`<span class="jump-num">${String(i+1).padStart(2,'0')}</span><span class="jump-title">${escape(s.title)}</span>`;
    item.onclick=()=>{go(i);setJumpOpen(false);toggle.focus()};menu.appendChild(item);items.push(item);
  });
  function fit(){const scale=Math.min(viewport.clientWidth/W,viewport.clientHeight/H);stage.style.transform=`scale(${scale})`;stage.style.left=`${(viewport.clientWidth-W*scale)/2}px`;stage.style.top=`${(viewport.clientHeight-H*scale)/2}px`;}
  function post(i,data){frames[i]?.contentWindow?.postMessage(data,'*')}
  function ensureLoaded(i){if(i<0||i>=total)return;const f=frames[i];if(!f.hasAttribute('src'))f.src=f.dataset.src;}
  function initialIndex(){const params=new URLSearchParams(location.search);const n=Number(params.get('slide'));if(Number.isFinite(n)&&n>=1)return n-1;const hash=decodeURIComponent(location.hash.slice(1));const byId=slides.findIndex(s=>s.id===hash);if(byId>=0)return byId;if(/^\d+$/.test(hash))return Number(hash)-1;return 0;}
  function go(n,updateURL=true){
    const target=Math.max(0,Math.min(total-1,Number(n)||0));
    if(target!==index){if(index>=0){post(index,{type:'deck-active',active:false});frames[index].blur()}index=target;}
    [index,index-1,index+1].forEach(ensureLoaded);
    // Imported portfolios contain large media; keep only neighboring imported pages mounted.
    frames.forEach((f,i)=>{if(slides[i].sourcePage&&Math.abs(i-index)>1&&f.hasAttribute('src'))f.removeAttribute('src')});
    pages.forEach((p,i)=>{p.classList.toggle('active',i===index);p.inert=i!==index;p.setAttribute('aria-hidden',String(i!==index))});
    items.forEach((b,i)=>{b.classList.toggle('active',i===index);if(i===index)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
    toggle.textContent=`${String(index+1).padStart(2,'0')} / ${total}`;prev.disabled=index===0;next.disabled=index===total-1;openSlide.href=slides[index].file;
    document.title=`${String(index+1).padStart(2,'0')} ${slides[index].title} / TOPX × Volkswagen`;
    document.getElementById('status').textContent=`第 ${index+1} 页，共 ${total} 页。${slides[index].title}`;
    post(index,{type:'deck-active',active:true});renderNotes();
    if(updateURL){const url=new URL(location.href);url.searchParams.set('slide',String(index+1));url.hash='';try{history.replaceState(null,'',url)}catch{}}
  }
  function setJumpOpen(open){quick.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));if(open){items[index]?.scrollIntoView({block:'nearest'});items[index]?.focus({preventScroll:true})}}
  function toggleNotes(force){notesPanel.hidden=force===undefined?!notesPanel.hidden:!force;notesButton.setAttribute('aria-pressed',String(!notesPanel.hidden));if(!notesPanel.hidden)setJumpOpen(false);renderNotes()}
  function renderNotes(){const s=metadata.get(index);if(!s){notesPanel.innerHTML='<p>正在载入本页讲者提示…</p>';return}const before=slides.slice(0,index).reduce((n,p)=>n+(p.time||0),0);notesPanel.innerHTML=`<h2>${escape(s.title)}</h2><p class="timing">本页约 ${s.time} 秒 / 建议开始 ${Math.floor(before/60)}:${String(before%60).padStart(2,'0')}</p>${s.notes.map(n=>`<p>${escape(n)}</p>`).join('')}<p class="note-source">${escape(s.source)}</p>`;}
  function fullscreen(){if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});else document.documentElement.requestFullscreen?.().catch(()=>{})}
  function timerTick(){const sec=Math.floor((elapsed+(running?performance.now()-started:0))/1000);const b=document.getElementById('timer');b.textContent=`${String(Math.floor(sec/60)).padStart(2,'0')}:${String(sec%60).padStart(2,'0')}`;b.style.color=sec>=1500?'#ffb36b':'';b.setAttribute('aria-label',running?'暂停计时':'开始计时')}
  function timerToggle(){if(running){elapsed+=performance.now()-started;running=false}else{started=performance.now();running=true}timerTick()}
  function keyAction(key,shift=false){
    if(key==='Escape'){setJumpOpen(false);toggleNotes(false);return}
    if(quick.classList.contains('open')&&['ArrowUp','ArrowDown','Home','End'].includes(key)){let focused=items.indexOf(document.activeElement);if(focused<0)focused=index;const target=key==='Home'?0:key==='End'?total-1:Math.max(0,Math.min(total-1,focused+(key==='ArrowDown'?1:-1)));items[target].focus();return}
    if(['ArrowRight','ArrowDown','PageDown',' '].includes(key)){go(index+1);setJumpOpen(false)}
    else if(['ArrowLeft','ArrowUp','PageUp'].includes(key)){go(index-1);setJumpOpen(false)}
    else if(key==='Home')go(0);else if(key==='End')go(total-1);
    else if(key.toLowerCase()==='o'){setJumpOpen(!quick.classList.contains('open'));if(quick.classList.contains('open'))toggleNotes(false)}
    else if(key.toLowerCase()==='n')toggleNotes();else if(key.toLowerCase()==='f')fullscreen();
    else if(key.toLowerCase()==='t'){if(shift){elapsed=0;running=false;timerTick()}else timerToggle()}
  }
  function wheel(dx,dy){const d=Math.abs(dx)>Math.abs(dy)?dx:dy;if(Math.abs(d)<22||wheelLock)return;wheelLock=true;go(index+(d>0?1:-1));setTimeout(()=>wheelLock=false,680)}
  toggle.onclick=()=>{const open=!quick.classList.contains('open');if(open)toggleNotes(false);setJumpOpen(open)};
  prev.onclick=()=>go(index-1);next.onclick=()=>go(index+1);notesButton.onclick=()=>toggleNotes();document.getElementById('fullscreen').onclick=fullscreen;document.getElementById('timer').onclick=timerToggle;
  document.addEventListener('click',e=>{if(!quick.contains(e.target))setJumpOpen(false)});
  addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,[contenteditable=true]'))return;if(e.key===' '&&e.target.closest('button,a'))return;const keys=['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' ','Escape','o','n','f','t','O','N','F','T'];if(keys.includes(e.key)){e.preventDefault();keyAction(e.key,e.shiftKey)}});
  addEventListener('wheel',e=>{if(e.target.closest('#jump-menu,#notes-panel'))return;e.preventDefault();wheel(e.deltaX,e.deltaY)},{passive:false});
  let touchX=null;addEventListener('touchstart',e=>{if(e.target.closest('#controls,#notes-panel'))return;touchX=e.touches[0].clientX},{passive:true});addEventListener('touchend',e=>{if(touchX===null)return;const dx=e.changedTouches[0].clientX-touchX;touchX=null;if(Math.abs(dx)>48)go(index+(dx<0?1:-1))},{passive:true});
  /* File URLs have opaque origins. Validate the sending iframe by Window identity. */
  addEventListener('message',e=>{const sender=frames.findIndex(f=>f.contentWindow===e.source);if(sender<0||!e.data||typeof e.data!=='object')return;const d=e.data;
    if(d.type==='deck-ready'){const s=d.meta;if(s&&s.id===slides[sender].id){metadata.set(sender,s);items[sender].querySelector('.jump-title').textContent=s.title;if(sender===index)renderNotes()}post(sender,{type:'deck-active',active:sender===index});return}
    if(sender!==index)return;
    if(d.type==='deck-pointer')setJumpOpen(false);
    else if(d.type==='deck-key')keyAction(d.key,d.shift);else if(d.type==='deck-wheel')wheel(d.dx,d.dy);else if(d.type==='deck-step')go(index+d.step);
    else if(d.type==='deck-navigate'){const n=slides.findIndex(s=>s.id===d.id);if(n>=0)go(n)}
  });
  addEventListener('resize',fit);addEventListener('hashchange',()=>go(initialIndex()));addEventListener('popstate',()=>go(initialIndex(),false));setInterval(timerTick,250);
  fit();go(initialIndex());
  window.deck={go,get index(){return index},get slides(){return slides},get frames(){return frames},setJumpOpen};
})();
