(function(){
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';
  function io(els, cb, th){
    if(!('IntersectionObserver' in window)){ els.forEach(function(e){cb(e);}); return; }
    var o = new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ cb(en.target); o.unobserve(en.target); } }); },{threshold:th||0.25});
    els.forEach(function(e){o.observe(e);});
  }
  function svgEl(host, html){
    var s = document.createElementNS(NS,'svg'); s.setAttribute('class','draw-svg'); s.setAttribute('viewBox','0 0 100 100'); s.setAttribute('preserveAspectRatio','none'); s.setAttribute('aria-hidden','true'); s.innerHTML = html; host.appendChild(s); return s;
  }

  /* ---------- 1. LINE DRAW ---------- */
  function lineDraw(){
    var items = [];
    document.querySelectorAll('.pillar').forEach(function(e){ svgEl(e,'<path pathLength="1" d="M0 0 H100 V100 H0 Z"/>'); items.push(e); });
    document.querySelectorAll('.steps').forEach(function(e){ items.push(e); });
    document.querySelectorAll('.timeline').forEach(function(e){
      svgEl(e,'<path pathLength="1" d="M0 0 V100" style="transform:translateX(0)"/>'); items.push(e);
    });
    document.querySelectorAll('main h2, section h2').forEach(function(h){
      if(h.closest('.hero,.page-hero,.closing,.flash')) return;
      if(h.dataset.noDraw!==undefined || h.children.length || !h.firstChild || h.firstChild.nodeType!==3) return;
      var m = h.textContent.replace(/\s+$/,'').match(/^([\s\S]*\s)([^\s.]+)(\.?)$/); if(!m) return;
      var w = document.createElement('span'); w.className='title-draw'; w.textContent=m[2];
      var s = document.createElementNS(NS,'svg'); s.setAttribute('viewBox','0 0 200 12'); s.setAttribute('preserveAspectRatio','none'); s.setAttribute('aria-hidden','true');
      s.innerHTML='<path pathLength="1" d="M2 8 C40 2 80 12 120 6 S180 4 198 7"/>'; w.appendChild(s);
      h.textContent=m[1]; h.appendChild(w); if(m[3]) h.appendChild(document.createTextNode(m[3])); items.push(w);
    });
    if(reduce){ items.forEach(function(e){e.classList.add('draw-on');}); return; }
    io(items,function(e){ e.classList.add('draw-on'); },0.3);
  }

  /* ---------- 2. AVANT / APRES ---------- */
  function beforeAfter(){
    document.querySelectorAll('.ba').forEach(function(ba){
      var h = ba.querySelector('.ba-handle');
      function set(p){ p=Math.max(0,Math.min(100,p)); ba.style.setProperty('--pos',p+'%'); h.setAttribute('aria-valuenow',Math.round(p)); }
      var drag=false;
      function fromEvent(ev){ var r=ba.getBoundingClientRect(); set((ev.clientX-r.left)/r.width*100); }
      ba.addEventListener('pointerdown',function(ev){ drag=true; ba.classList.remove('intro'); try{ba.setPointerCapture(ev.pointerId);}catch(e){} fromEvent(ev); });
      ba.addEventListener('pointermove',function(ev){ if(drag) fromEvent(ev); });
      ['pointerup','pointercancel'].forEach(function(t){ ba.addEventListener(t,function(){drag=false;}); });
      h.addEventListener('keydown',function(ev){
        var v=parseFloat(getComputedStyle(ba).getPropertyValue('--pos'))||50;
        if(ev.key==='ArrowLeft'){ba.classList.remove('intro');set(v-5);ev.preventDefault();}
        if(ev.key==='ArrowRight'){ba.classList.remove('intro');set(v+5);ev.preventDefault();}
        if(ev.key==='Home'){set(0);ev.preventDefault();} if(ev.key==='End'){set(100);ev.preventDefault();}
      });
      if(!reduce){ set(100); ba.classList.add('intro'); io([ba],function(){ setTimeout(function(){ set(50); },200); },0.5); } else set(50);
    });
  }

  /* ---------- 3. EXPLODED LAYERS ---------- */
  function exploded(){
    document.querySelectorAll('.xl').forEach(function(xl){
      var plates = [].slice.call(xl.querySelectorAll('.xl-plate'));
      var stack = xl.querySelector('.xl-stack');
      var lis = [].slice.call(xl.querySelectorAll('.xl-list li'));
      var n = plates.length;
      var dx=0, dy=0, cur=0;
      var scene = xl.querySelector('.xl-scene');
      var drag=null;
      scene.addEventListener('pointerdown',function(e){ drag={x:e.clientX,y:e.clientY,dx:dx,dy:dy}; try{scene.setPointerCapture(e.pointerId);}catch(_){} });
      scene.addEventListener('pointermove',function(e){ if(!drag) return; dx=Math.max(-40,Math.min(40,drag.dx+(e.clientX-drag.x)*.15)); dy=Math.max(-25,Math.min(25,drag.dy+(e.clientY-drag.y)*.15)); apply(cur); });
      ['pointerup','pointercancel'].forEach(function(t){ scene.addEventListener(t,function(){drag=null;}); });
      function apply(p){
        cur=p;
        var small = innerWidth<860;
        var gap = (small?70:110)*p;
        stack.style.setProperty('--rx', 62*p+dy);
        stack.style.setProperty('--rz', -28*p+dx);
        plates.forEach(function(pl,i){ pl.style.setProperty('--z',(i-(n-1)/2)*gap); });
        var act = Math.min(n-1, Math.floor(p*n*0.999));
        lis.forEach(function(li,i){ li.classList.toggle('on', p>0.08 ? i<=act : i===0); });
      }
      if(reduce){ xl.classList.add('static'); apply(1); lis.forEach(function(l){l.classList.add('on');}); return; }
      var tick=false;
      function onScroll(){
        if(tick) return; tick=true;
        requestAnimationFrame(function(){
          tick=false; var r=xl.getBoundingClientRect(); var total=r.height-innerHeight;
          var p=Math.max(0,Math.min(1,-r.top/total)); var e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2; apply(Math.min(1,e*1.15));
        });
      }
      addEventListener('scroll',onScroll,{passive:true}); addEventListener('resize',onScroll); onScroll();
    });
  }

  /* ---------- 4. WALL TO HERO ---------- */
  function wallToHero(){
    var hero = document.querySelector('.hero-fullbleed');
    if(!hero || reduce) return;
    try{ if(sessionStorage.getItem('arcWall')) return; sessionStorage.setItem('arcWall','1'); }catch(e){}
    var imgs = ['rentree-officielle','ceremonie-cloture-defile','classe-ecriture','atelier-soudure-groupe','fanfare-equipe','bibliotheque-1','salle-informatique','mecanique-moteur-groupe','defile-drapeau-arc','cinema-plein-air','menuiserie-caisse-bois','campus-terrain-basket','semaine-gratitude-cloture','ghana-defile','rassemblement-cour','parcours-combattant-mur-rouge','salon-documentation','troupe-chevaliers-leader'];
    var small = innerWidth<700; var cols = small?3:6; var rows = small?5:3; var total = cols*rows;
    var wall = document.createElement('div'); wall.className='wall'; wall.setAttribute('aria-hidden','true'); wall.style.setProperty('--c',cols);
    var loaded=0, started=false, cx=(cols-1)/2, cy=(rows-1)/2;
    for(var i=0;i<total;i++){
      var t=document.createElement('i'); var im=new Image(); im.alt=''; im.decoding='async'; im.src='images/'+imgs[i%imgs.length]+'.webp';
      var col=i%cols,row=Math.floor(i/cols);
      var vx=col-cx, vy=row-cy;
      t.style.setProperty('--dx',(vx*60+(Math.random()*40-20))+'vw'.replace('vw','px'));
      t.style.setProperty('--dx',(vx*innerWidth*0.35)+'px'); t.style.setProperty('--dy',(vy*innerHeight*0.45)+'px');
      t.style.setProperty('--s',1.4+Math.random()*.6);
      t.style.transitionDelay=(Math.hypot(vx,vy)*0.06)+'s';
      t.appendChild(im); wall.appendChild(t);
      im.onload=im.onerror=function(){ loaded++; if(loaded>=total) start(); };
    }
    document.body.appendChild(wall);
    document.documentElement.style.overflow='hidden';
    function start(){ if(started) return; started=true;
      setTimeout(function(){ wall.classList.add('go'); },650);
      setTimeout(done,2200);
    }
    function done(){ if(wall.parentNode) wall.parentNode.removeChild(wall); document.documentElement.style.overflow=''; }
    setTimeout(start,1500); wall.addEventListener('click',done);
  }

  function init(){ lineDraw(); beforeAfter(); exploded(); wallToHero(); }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
