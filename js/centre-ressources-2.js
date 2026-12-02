
(function(){
  // Demande de document : ouvre une petite fenêtre, collecte nom + email ou whatsapp,
  // envoie la demande à l'école (email ou whatsapp pré-rempli), puis ouvre le PDF.
  // Pas de serveur, pas de coût : la boîte mail ou le WhatsApp de l'école sert de base de contacts.
  var overlay = document.getElementById('doc-modal-overlay');
  var closeBtn = document.getElementById('doc-modal-close');
  var form = document.getElementById('doc-modal-form');
  var docNameEl = document.getElementById('doc-modal-doc-name');
  var contactLabel = document.getElementById('doc-modal-contact-label');
  var contactInput = document.getElementById('doc-modal-contact');
  var currentDoc = '';
  var currentFile = '';

  var SCHOOL_EMAIL = 'apidonroyalcp@gmail.com';
  var SCHOOL_WHATSAPP = '22665585209';

  document.querySelectorAll('.doc-card-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      currentDoc = btn.getAttribute('data-doc');
      currentFile = btn.getAttribute('data-file');
      docNameEl.textContent = currentDoc;
      form.reset();
      contactLabel.textContent = 'Adresse email';
      contactInput.type = 'email';
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
    });
  });

  function closeModal(){
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
  }
  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', function(e){ if (e.target === overlay) closeModal(); });

  form.querySelectorAll('input[name="doc-modal-channel"]').forEach(function(radio){
    radio.addEventListener('change', function(){
      if (radio.value === 'whatsapp' && radio.checked){
        contactLabel.textContent = 'Numéro WhatsApp';
        contactInput.type = 'tel';
        contactInput.placeholder = 'Ex : 70 12 34 56';
      } else if (radio.checked){
        contactLabel.textContent = 'Adresse email';
        contactInput.type = 'email';
        contactInput.placeholder = '';
      }
    });
  });

  form.addEventListener('submit', function(e){
    e.preventDefault();
    var name = document.getElementById('doc-modal-name').value.trim();
    var contact = contactInput.value.trim();
    var channel = form.querySelector('input[name="doc-modal-channel"]:checked').value;
    var msg = 'Nouvelle demande de document sur le site ARC.\nDocument : ' + currentDoc +
      '\nNom : ' + name + '\nContact (' + channel + ') : ' + contact;

    if (channel === 'whatsapp'){
      window.open('https://wa.me/' + SCHOOL_WHATSAPP + '?text=' + encodeURIComponent(msg), '_blank');
    } else {
      window.open('mailto:' + SCHOOL_EMAIL + '?subject=' + encodeURIComponent('Demande de document : ' + currentDoc) + '&body=' + encodeURIComponent(msg), '_blank');
    }

    window.open(currentFile, '_blank');
    closeModal();
  });
})();
