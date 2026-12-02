

  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 20), {passive:true});

  const tabBtns = document.querySelectorAll('.tab-btn');
  const panels = { actu: document.getElementById('panel-actu'), events: document.getElementById('panel-events'), likembe: document.getElementById('panel-likembe') };
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      Object.values(panels).forEach(p => p.classList.remove('active'));
      panels[btn.dataset.tab].classList.add('active');
    });
  });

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


  /* Theme toggle (in-memory only, resets on reload) */
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const html = document.documentElement;
      const isDark = html.getAttribute('data-theme') === 'dark';
      html.setAttribute('data-theme', isDark ? 'light' : 'dark');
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
