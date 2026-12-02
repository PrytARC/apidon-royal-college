

  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 20), {passive:true});
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.15});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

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

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const confirmEl = document.getElementById('formConfirm');
    const errorEl = document.getElementById('formError');
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (contactForm.querySelector('[name="_gotcha"]').value) return;
      confirmEl.classList.remove('show'); errorEl.classList.remove('show');
      submitBtn.disabled = true; submitBtn.textContent = 'Envoi en cours';
      const data = {
        nom: document.getElementById('nom').value,
        telephone: document.getElementById('tel').value,
        email: document.getElementById('email').value,
        sujet: document.getElementById('sujet').value,
        message: document.getElementById('msg').value,
        _subject: 'Site ARC : ' + document.getElementById('sujet').value,
        _replyto: document.getElementById('email').value
      };
      try {
        const r = await fetch('https://formspree.io/f/xpqgnqzo', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(data)
        });
        if (!r.ok) throw new Error('http ' + r.status);
        contactForm.reset();
        confirmEl.classList.add('show');
        confirmEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } catch (err) {
        errorEl.classList.add('show');
        errorEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } finally {
        submitBtn.disabled = false; submitBtn.textContent = 'Envoyer le message';
      }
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
