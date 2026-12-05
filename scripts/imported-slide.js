/* === VW-BRAND IMPORT: ORIGINAL PAGE RUNTIME + HOST NAVIGATION / MEDIA LIFECYCLE === */
(() => {
  'use strict';
  const meta=JSON.parse(document.getElementById('slide-meta').textContent),embedded=parent!==window;
  const surface=document.querySelector('.slide')||document.querySelector('.slides-wrapper');
  let active=!embedded,loaded=document.readyState==='complete';
  const send=data=>{if(embedded)parent.postMessage(data,'*')};
  function sync(){
    surface?.classList.toggle('visible',active);
    if(window.gsap)gsap.globalTimeline.paused(!active);
    document.getAnimations().forEach(a=>{try{active?a.play():a.pause()}catch{}});
    document.querySelectorAll('svg').forEach(s=>{try{active?s.unpauseAnimations():s.pauseAnimations()}catch{}});
    document.querySelectorAll('video,audio').forEach(v=>{if(!active)v.pause();else if(v.hasAttribute('autoplay'))v.play().catch(()=>{})});
  }
  addEventListener('load',()=>{loaded=true;sync()});
  addEventListener('message',e=>{if(e.source!==parent||e.data?.type!=='deck-active')return;active=!!e.data.active;if(loaded)sync();else surface?.classList.toggle('visible',active)});
  document.fonts.ready.then(()=>{send({type:'deck-ready',meta});if(loaded)sync()});
  if(!embedded)surface?.classList.add('visible');
  addEventListener('visibilitychange',()=>{if(document.hidden)document.querySelectorAll('video,audio').forEach(v=>v.pause());else if(active)sync()});
  function step(delta){if(embedded)send({type:'deck-step',step:delta});else{const n=Math.max(1,Math.min(meta.total,meta.number+delta));if(n!==meta.number)location.href=`slide-${String(n).padStart(2,'0')}.html`}}
  function notes(){let a=document.getElementById('import-notes');if(a){a.remove();return}a=document.createElement('aside');a.id='import-notes';a.style.cssText='position:fixed;right:16px;bottom:16px;width:min(440px,90vw);padding:24px;background:white;color:#16324f;font:14px/1.8 sans-serif;z-index:999;box-shadow:0 10px 60px #0006';meta.notes.forEach(t=>{const p=document.createElement('p');p.textContent=t;a.append(p)});document.body.append(a)}
  document.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,[contenteditable=true],video,audio'))return;
    if(e.key===' '&&e.target.closest('button,a'))return;
    if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','PageDown','PageUp','Home','End',' ','Escape','o','O','n','N','f','F','t','T'].includes(e.key))return;
    e.preventDefault();if(embedded){send({type:'deck-key',key:e.key,shift:e.shiftKey});return}
    if(['ArrowRight','ArrowDown','PageDown',' '].includes(e.key))step(1);else if(['ArrowLeft','ArrowUp','PageUp'].includes(e.key))step(-1);
    else if(e.key==='Home')location.href='slide-01.html';else if(e.key==='End')location.href=`slide-${String(meta.total).padStart(2,'0')}.html`;
    else if(e.key.toLowerCase()==='o')location.href=`../index.html?slide=${meta.number}`;
    else if(e.key.toLowerCase()==='n')notes();else if(e.key==='Escape')document.getElementById('import-notes')?.remove();
    else if(e.key.toLowerCase()==='f'){if(document.fullscreenElement)document.exitFullscreen?.().catch(()=>{});else document.documentElement.requestFullscreen?.().catch(()=>{})}
  });
  let wheelLock=false;addEventListener('wheel',e=>{if(e.target.closest('video,audio,#import-notes'))return;e.preventDefault();if(embedded)send({type:'deck-wheel',dx:e.deltaX,dy:e.deltaY});else{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(Math.abs(d)<22||wheelLock)return;wheelLock=true;step(d>0?1:-1);setTimeout(()=>wheelLock=false,680)}},{passive:false});
  let touchX=null;addEventListener('touchstart',e=>{if(e.target.closest('button,a,video,audio,#import-notes'))return;touchX=e.touches[0].clientX},{passive:true});addEventListener('touchend',e=>{if(touchX===null)return;const d=e.changedTouches[0].clientX-touchX;touchX=null;if(Math.abs(d)>48)step(d<0?1:-1)},{passive:true});
  document.addEventListener('pointerdown',()=>send({type:'deck-pointer'}),{passive:true});
})();
