(function(){
  /* Bouton retour */
  document.querySelectorAll('[data-back]').forEach(function(b){
    b.addEventListener('click',function(){ if(history.length>1) history.back(); else location.href='index.html'; });
  });

  /* Consentement : Microsoft Clarity ne se charge qu'après accord */
  var KEY='arcConsent', CLARITY_ID='xkuoo5byr2';
  function loadClarity(){
    if(window.clarity||document.getElementById('clarity-tag')) return;
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.id='clarity-tag';t.src='https://www.clarity.ms/tag/'+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window,document,'clarity','script',CLARITY_ID);
  }
  function get(){ try{return localStorage.getItem(KEY);}catch(e){return null;} }
  function set(v){ try{localStorage.setItem(KEY,v);}catch(e){} }
  function closeBanner(){ var b=document.getElementById('consent-banner'); if(b) b.remove(); }
  function showBanner(){
    if(document.getElementById('consent-banner')) return;
    var d=document.createElement('div');
    d.id='consent-banner'; d.setAttribute('role','dialog'); d.setAttribute('aria-label','Mesure d’audience');
    d.innerHTML='<p>Nous mesurons l’audience du site de façon anonyme pour l’améliorer. Vous choisissez.</p>'+
      '<div class="consent-actions"><button type="button" data-c="no">Refuser</button><button type="button" data-c="yes">Accepter</button></div>'+
      '<a href="mentions-legales.html#donnees">En savoir plus</a>';
    d.addEventListener('click',function(e){
      var v=e.target.getAttribute&&e.target.getAttribute('data-c'); if(!v) return;
      set(v); closeBanner(); if(v==='yes') loadClarity();
    });
    document.body.appendChild(d);
  }
  var c=get();
  if(c==='yes') loadClarity(); else if(c!=='no') showBanner();
  document.querySelectorAll('[data-cookie-prefs]').forEach(function(a){
    a.addEventListener('click',function(e){ e.preventDefault(); set(''); showBanner(); });
  });
})();
