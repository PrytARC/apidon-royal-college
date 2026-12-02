
(function(){
  // Base de réponses préécrites. Pas d'IA, pas de clé API, gratuit.
  // Pour ajouter ou modifier une réponse : ajoute un objet avec des mots-clés et un texte.
  var FAQ = [
    {
      keywords: ["apidon", "arc", "presentation", "presente", "c'est quoi l'ecole", "c'est quoi arc", "vision", "mission", "objectif"],
      reply: "Apidon Royal College (ARC) est un prytanée civil bilingue avec internat, situé à Loumbila près de Ouagadougou. Sa vocation est de former des jeunes solides sur trois piliers, toujours dans cet ordre : Discipline, Rigueur, Humilité. L'objectif n'est pas seulement de faire réussir des examens, mais de construire des citoyens capables d'écrire le changement, de construire le futur et de bâtir la nation."
    },
    {
      keywords: ["pmk", "prytanee militaire", "militaire de kadiogo", "arc et pmk", "difference pmk"],
      reply: "Apidon Royal College n'est pas le PMK. ARC est un prytanée civil, pas un établissement militaire : c'est une école privée bilingue avec internat, gérée par une administration civile. Le vocabulaire militaire que vous pouvez croiser (tenue d'exercice, discipline, rangers) fait partie de la formation civique et patriotique des PrytARC, mais ARC reste un établissement scolaire civil, avec un projet pédagogique propre. Pour toute question de distinction avec d'autres établissements, contactez directement l'école."
    },
    {
      keywords: ["test d'admission", "test admission", "vif", "scpei", "evaluation", "test psychologique", "test de niveau", "tri", "selection", "selectionner"],
      reply: "À ARC, le test d'admission ne sert pas à trier les candidats mais à mieux connaître le futur PrytARC pour l'accompagner. Il comporte trois volets : un test de niveau scolaire (pour adapter l'accompagnement pédagogique), un test psychologique VIF (intelligence et aptitudes cognitives) et un test psychologique SCPEI (profil émotionnel, social et comportemental). Chaque évaluation est le point de départ d'un parcours de transformation, pas un couperet."
    },
    {
      keywords: ["rentree", "reprise des cours", "debut d'annee", "quand commence"],
      reply: "Les dates de rentrée sont annoncées sur la page Actualités du site. Pour une confirmation précise, le plus sûr est de contacter directement l'école."
    },
    {
      keywords: ["admission", "inscription", "inscrire", "condition", "candidat", "postuler", "dossier d'inscription"],
      reply: "Les admissions se font en plusieurs étapes : dépôt du dossier, test d'admission (niveau scolaire, VIF, SCPEI), puis décision. Vous trouverez la composition exacte du dossier et les documents à télécharger sur la page Centre de ressources, ou en détail sur la page Admissions."
    },
    {
      keywords: ["prytarc", "statut"],
      reply: "Les élèves d'Apidon Royal College sont appelés PrytARC. Ce statut reflète l'appartenance au prytanée civil et l'engagement dans les trois piliers de l'école."
    },
    {
      keywords: ["pilier", "discipline", "rigueur", "humilite", "valeur"],
      reply: "Apidon Royal College repose sur trois piliers, toujours dans cet ordre : Discipline, Rigueur, Humilité. Ils structurent la vie académique et la vie quotidienne des élèves."
    },
    {
      keywords: ["internat", "hebergement", "loger", "dortoir", "vie a l'internat"],
      reply: "Apidon Royal College est un prytanée civil avec internat. Les élèves y vivent un cadre structuré qui les prépare à l'autonomie et à la vie en collectivité."
    },
    {
      keywords: ["ghana", "immersion", "gva", "voyage", "sortie internationale"],
      reply: "Une immersion annuelle a lieu au Ghana, au GVA. C'est un temps fort du parcours PrytARC, hors du campus habituel."
    },
    {
      keywords: ["ludin", "emploi du temps", "rythme", "programme journalier"],
      reply: "La vie scolaire à Apidon Royal College suit un rythme appelé LUDIN. Pour le détail heure par heure, consultez la page Vie scolaire du site."
    },
    {
      keywords: ["contact", "telephone", "email", "mail", "adresse", "joindre", "appeler", "whatsapp"],
      reply: "Vous pouvez joindre Apidon Royal College par WhatsApp au +226 65 58 52 09 ou par email à apidonroyalcp@gmail.com. Toutes les coordonnées sont aussi sur la page Contact du site."
    },
    {
      keywords: ["frais", "prix", "cout", "tarif", "scolarite", "payer", "combien"],
      reply: "Les frais de scolarité sont de 200 000 FCFA pour tous les niveaux, de la 6ème à la Terminale, en versement unique. Les frais d'internat et de formation militaire, civique et patriotique sont de 800 000 FCFA (6ème, 5ème, 4ème, 2nde, 1ère) ou 900 000 FCFA (3ème, Tle), payables en plusieurs versements. Le détail complet des modalités de paiement est disponible en téléchargement sur la page Centre de ressources."
    },
    {
      keywords: ["fondateur", "fonde", "president", "nacro", "directeur"],
      reply: "Apidon Royal College a été fondé par le Dr Gambetta Aboubakar Nacro. Vous pouvez lire son message complet sur la page Le mot du Président."
    },
    {
      keywords: ["situe", "localisation", "campus", "loumbila", "adresse du campus"],
      reply: "Apidon Royal College se trouve à Loumbila, près de Ouagadougou, au Burkina Faso."
    },
    {
      keywords: ["bilingue", "langue", "anglais", "francais"],
      reply: "Apidon Royal College est un établissement bilingue, l'enseignement se fait en français et en anglais."
    },
    {
      keywords: ["reinscription", "reinscri", "renouveler", "annee prochaine"],
      reply: "Les informations pour poursuivre l'année suivante à Apidon Royal College sont détaillées sur la page Réinscriptions du site."
    },
    {
      keywords: ["atelier", "mecanique", "soudure", "menuiserie", "technique", "manuel"],
      reply: "Les élèves participent à des ateliers techniques (mécanique, soudure, menuiserie). Vous trouverez des photos et le détail de ces activités sur les pages Vie scolaire et Galerie du site."
    },
    {
      keywords: ["galerie", "photo", "image"],
      reply: "La galerie photos du site montre le campus, les ateliers et la vie des élèves au quotidien. Retrouvez la page Galerie dans le menu du site."
    },
    {
      keywords: ["actualite", "actu", "nouvelle", "news"],
      reply: "Les dernières nouvelles d'Apidon Royal College sont publiées sur la page Actualités du site."
    },
    {
      keywords: ["document", "brochure", "telecharger", "fourniture", "liste", "trousseau", "tenue scolaire"],
      reply: "La liste des fournitures et tenues, le trousseau du prytane, le dossier d'inscription et les frais détaillés sont disponibles en téléchargement sur la page Centre de ressources. Un email ou un numéro WhatsApp vous sera demandé pour recevoir le document."
    },
    {
      keywords: ["temoignage", "avis", "parent", "ancien"],
      reply: "Les témoignages d'élèves, d'anciens élèves et de partenaires sont réunis sur la page Témoignages du site."
    },
    {
      keywords: ["parcours du combattant", "sport", "activite physique"],
      reply: "La vie scolaire inclut des activités comme le parcours du combattant et diverses activités physiques. Retrouvez le détail sur la page Vie scolaire."
    },
    {
      keywords: ["uniforme", "tenue", "beret"],
      reply: "Les PrytARC portent un uniforme avec béret, symbole de leur appartenance à Apidon Royal College. Le détail des tenues et le trousseau complet sont sur la page Centre de ressources."
    },
    {
      keywords: ["niveau", "classe", "age", "cycle"],
      reply: "Apidon Royal College accueille les élèves de la 6ème à la Terminale. Pour le détail par niveau, consultez la page Admissions ou contactez directement l'école."
    },
    {
      keywords: ["visite", "visiter", "portes ouvertes", "rendez vous"],
      reply: "Pour organiser une visite du campus, le plus simple est de contacter directement l'école via la page Contact."
    },
    {
      keywords: ["repas", "restauration", "mange", "nourriture", "cantine", "alimentation"],
      reply: "En internat, la restauration des élèves est assurée sur place par l'école. Pour le détail des repas et des régimes particuliers, contactez directement l'équipe d'Apidon Royal College."
    },
    {
      keywords: ["sante", "infirmerie", "medical", "malade", "urgence medicale"],
      reply: "L'école assure un suivi de la santé des élèves en internat. Pour les questions médicales précises (protocole, allergies, contacts d'urgence), merci de contacter directement l'école via la page Contact."
    },
    {
      keywords: ["partenaire", "partenariat", "great victory academy", "collaboration"],
      reply: "Apidon Royal College entretient des partenariats, notamment avec Great Victory Academy. Pour le détail de ces collaborations, consultez la page Actualités ou contactez l'école."
    },
    {
      keywords: ["discipline", "sanction", "reglement", "regle", "puni"],
      reply: "La discipline est l'un des trois piliers de l'école (avec Rigueur et Humilité). Pour le règlement intérieur détaillé, contactez directement l'équipe d'Apidon Royal College."
    },
    {
      keywords: ["reseaux sociaux", "instagram", "facebook", "tiktok", "linkedin", "suivre"],
      reply: "Apidon Royal College est présent sur Instagram, Facebook, TikTok et LinkedIn. Les liens sont généralement accessibles depuis le pied de page du site."
    }
  ];

  var FALLBACK = "Je n'ai pas de réponse préécrite pour cette question. Merci de consulter la page Contact du site pour joindre directement l'équipe d'Apidon Royal College, elle pourra vous répondre précisément.";

  var GREETING_REPLY = "Bonjour. Choisissez une question ci-dessous ou décrivez ce que vous cherchez (admissions, internat, contact, etc.).";
  var THANKS_REPLY = "Avec plaisir. N'hésitez pas si vous avez d'autres questions.";

  // Retire les accents et met en minuscules, pour que "école" et "ecole" soient traités pareil.
  function normalize(str){
    return str
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  var STOPWORDS = ["de","du","des","la","le","les","un","une","et","a","au","aux",
    "en","dans","pour","sur","qui","que","quoi","koi","c","est","vous","etes","moi","je",
    "tu","il","elle","on","nous","ils","se","ce","cette","ces","mon","ma","mes","votre",
    "vos","son","sa","ses","avec","sans"];

  // Distance de Levenshtein simplifiée, pour tolérer une petite faute de frappe
  // sur les mots un peu longs (ex : "admision" reconnu comme "admission").
  function closeEnough(word, keyword){
    if(word === keyword) return true;
    if(word.length < 4 || keyword.length < 5) return false; // trop courts, risque de faux positif
    if(word.indexOf(keyword) === 0 || keyword.indexOf(word) === 0) return true;
    if(Math.abs(word.length - keyword.length) > 2) return false;

    var a = word, b = keyword;
    var m = a.length, n = b.length;
    var dp = [];
    for(var i = 0; i <= m; i++){ dp.push([i]); }
    for(var j = 0; j <= n; j++){ dp[0][j] = j; }
    for(i = 1; i <= m; i++){
      for(j = 1; j <= n; j++){
        if(a[i-1] === b[j-1]){
          dp[i][j] = dp[i-1][j-1];
        } else {
          dp[i][j] = 1 + Math.min(dp[i-1][j-1], dp[i-1][j], dp[i][j-1]);
        }
      }
    }
    return dp[m][n] <= 1;
  }

  var GREETING_WORDS = ["bonjour", "bonsoir", "salut", "hello", "coucou"];
  var THANKS_WORDS = ["merci", "thanks", "top", "parfait"];

  function findReply(text){
    var normalized = normalize(text);
    var words = normalized.split(' ').filter(function(w){
      return w.length > 0 && STOPWORDS.indexOf(w) === -1;
    });

    if(words.length <= 2){
      for(var g = 0; g < GREETING_WORDS.length; g++){
        if(words.indexOf(GREETING_WORDS[g]) !== -1) return GREETING_REPLY;
      }
      for(var t = 0; t < THANKS_WORDS.length; t++){
        if(words.indexOf(THANKS_WORDS[t]) !== -1) return THANKS_REPLY;
      }
    }

    var bestScore = 0;
    var bestReply = null;

    for(var i = 0; i < FAQ.length; i++){
      var entry = FAQ[i];
      var score = 0;
      for(var k = 0; k < entry.keywords.length; k++){
        var keyword = normalize(entry.keywords[k]);
        // mot-clé composé de plusieurs mots (ex: "emploi du temps") : on cherche la phrase entière
        if(keyword.indexOf(' ') !== -1){
          if(normalized.indexOf(keyword) !== -1) score += 2;
          continue;
        }
        for(var w = 0; w < words.length; w++){
          if(closeEnough(words[w], keyword)){
            score += 1;
            break;
          }
        }
      }
      if(score > bestScore){
        bestScore = score;
        bestReply = entry.reply;
      }
    }

    return bestReply || FALLBACK;
  }

  var messagesEl = document.getElementById('arc-chat-messages');
  var inputEl = document.getElementById('arc-chat-input');
  var sendBtn = document.getElementById('arc-chat-send');
  var quickEl = document.getElementById('arc-chat-quick');
  var launcher = document.getElementById('arc-chat-launcher');
  var widgetEl = document.getElementById('arc-chat-widget');

  function addMessage(text, sender){
    var div = document.createElement('div');
    div.className = 'arc-chat-msg ' + sender;
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return div;
  }

  function sendMessage(text){
    if(!text.trim()) return;
    addMessage(text, 'arc-chat-user');
    inputEl.value = '';
    var reply = findReply(text);
    setTimeout(function(){
      addMessage(reply, 'arc-chat-bot');
    }, 300);
  }

  sendBtn.addEventListener('click', function(){ sendMessage(inputEl.value); });
  inputEl.addEventListener('keydown', function(e){ if(e.key === 'Enter') sendMessage(inputEl.value); });
  quickEl.addEventListener('click', function(e){
    if(e.target.tagName === 'BUTTON'){
      var key = e.target.getAttribute('data-q');
      var label = e.target.textContent;
      addMessage(label, 'arc-chat-user');
      var reply = findReply(key);
      setTimeout(function(){ addMessage(reply, 'arc-chat-bot'); }, 300);
    }
  });
  launcher.addEventListener('click', function(){
    var isOpen = widgetEl.classList.toggle('arc-chat-open');
    launcher.classList.toggle('arc-chat-open', isOpen);
    if(isOpen) inputEl.focus();
  });
})();
