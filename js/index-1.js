

  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }, {passive:true});

  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, {threshold:0.15});
  revealEls.forEach(el => io.observe(el));

  /* Hero slideshow */
  const slides = document.querySelectorAll('.slide');
  const caption = document.getElementById('slideshowCaption');
  const captions = [
    'Cérémonie de clôture. Le défilé.',
    'Immersion au Ghana',
    'Atelier soudure',
    'Le Président en revue'
  ];
  let slideIndex = 0;
  let slideTimer = null;
  const scPlay = document.getElementById('scPlay');
  const icPause = scPlay ? scPlay.querySelector('.ic-pause') : null;
  const icPlay = scPlay ? scPlay.querySelector('.ic-play') : null;
  let isPlaying = true;

  function showSlide(i) {
    slides.forEach(s => s.classList.remove('active'));
    slides[i].classList.add('active');
    if (caption) caption.textContent = captions[i];
  }
  function nextSlide() { slideIndex = (slideIndex + 1) % slides.length; showSlide(slideIndex); }
  function prevSlide() { slideIndex = (slideIndex - 1 + slides.length) % slides.length; showSlide(slideIndex); }
  function startAutoplay() { slideTimer = setInterval(nextSlide, 4500); }
  function stopAutoplay() { clearInterval(slideTimer); }

  if (slides.length) {
    startAutoplay();
    const scNextBtn = document.getElementById('scNext');
    const scPrevBtn = document.getElementById('scPrev');
    if (scNextBtn) scNextBtn.addEventListener('click', () => { nextSlide(); stopAutoplay(); if(isPlaying) startAutoplay(); });
    if (scPrevBtn) scPrevBtn.addEventListener('click', () => { prevSlide(); stopAutoplay(); if(isPlaying) startAutoplay(); });
    if (scPlay) scPlay.addEventListener('click', () => {
      isPlaying = !isPlaying;
      if (isPlaying) { startAutoplay(); icPause.style.display='block'; icPlay.style.display='none'; scPlay.setAttribute('aria-label','Mettre en pause'); }
      else { stopAutoplay(); icPause.style.display='none'; icPlay.style.display='block'; scPlay.setAttribute('aria-label','Lancer le diaporama'); }
    });
  }


  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const html = document.documentElement;
      const isDark = html.getAttribute('data-theme') === 'dark';
      html.setAttribute('data-theme', isDark ? 'light' : 'dark');
    });
  }

  /* Slow zoom on the full-bleed hero photo as the page scrolls */
  const heroBgImg = document.querySelector('#heroBg img');
  const heroSection = document.querySelector('.hero');
  if (heroBgImg && heroSection && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    requestAnimationFrame(() => { heroBgImg.style.transform = 'scale(1)'; });
    window.addEventListener('scroll', () => {
      const rect = heroSection.getBoundingClientRect();
      const progress = Math.min(Math.max(1 - (rect.bottom / (rect.height + window.innerHeight)), 0), 1);
      heroBgImg.style.transform = `scale(${(1 + progress * 0.12).toFixed(3)})`;
    }, {passive:true});
  }

  const burger = document.querySelector('.burger');
  const siteHeader = document.getElementById('siteHeader');
  if (burger && siteHeader) {
    burger.setAttribute('aria-label', 'Ouvrir le menu');
    burger.setAttribute('aria-expanded', 'false');
    burger.addEventListener('click', () => {
      const isOpen = siteHeader.classList.toggle('menu-open');
      burger.classList.toggle('is-open', isOpen);
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    document.querySelectorAll('.nav-links a, .mobile-only-cta').forEach(link => {
      link.addEventListener('click', () => {
        siteHeader.classList.remove('menu-open');
        burger.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }



  /* Word-by-word title reveal */
  function splitWords(el){
    if (el.dataset.split) return;
    el.dataset.split = "1";
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w,i) => `<span class="w" style="transition-delay:${i*70}ms">${w}</span>`).join(' ');
    el.classList.add('word-split');
  }
  const titleTargets = document.querySelectorAll('h1, .page-hero h1, main section h2');
  titleTargets.forEach(splitWords);
  const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); titleObserver.unobserve(e.target); } });
  }, {threshold:0.3});
  titleTargets.forEach(el => titleObserver.observe(el));
