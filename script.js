(function () {
  const SUPPORTED_LANGS = ["de", "en", "fr", "it"];
  const DEFAULT_LANG = "de";

  const translations = {
    de: {
      "manual.eyebrow": "DynoGrip Anleitung",
      "manual.hero.title": "Bedienungsanleitung für DynoGrip.",
      "manual.hero.lead": "Wähle die Sprache oben rechts aus. Danach wird hier automatisch die passende Anleitung angezeigt.",
      "manual.cta.read": "Anleitung lesen",
      "manual.cta.app": "Zur App",
      "manual.cta.download": "Manual als PDF herunterladen",
      "manual.highlight.load.label": "Belastung",
      "manual.highlight.load.value": "100 kg dauerhaft",
      "manual.highlight.battery.label": "Akku",
      "manual.highlight.battery.value": "Nutzungsabhängig",
      "manual.highlight.connection.label": "Verbindung",
      "manual.highlight.connection.value": "Bluetooth Low Energy",
      "manual.toc.aria": "Inhaltsnavigation",
      "manual.toc.title": "Inhalt",
      "manual.toc.specs": "Spezifikationen",
      "manual.toc.start": "Start & Verbindung",
      "manual.toc.use": "Nutzung",
      "manual.toc.care": "Pflege & Sicherheit",
      "manual.toc.support": "Support",
      "nav.products": "Produkte",
      "nav.app": "App",
      "plan.area": "Mein Bereich",
      "plan.calendar": "Kalender",
      "plan.history": "Trainingsverlauf",
      "plan.week": "Plane einzelne Workouts oder ganze Ordner. In der Wochenansicht siehst du, was ansteht und wie viel dir zum Wochenziel fehlt.",
      "plan.past": "Sieh dir deine absolvierten Trainings an. Auch spontane Einheiten findest du hier.",
      "plan.build": "Erstelle Workouts aus Übungen und Pausen. Bearbeite sie später oder ordne sie in Ordnern.",
      "plan.open": "Kalender öffnen ↗",
      "plan.workouts": "Meine Workouts öffnen ↗",
      "plan.example": "Beispielwoche mit geplanten Workouts und Wochenziel",
      "plan.lead": "Erstelle deine Workouts, plane sie im Kalender und verfolge im Analyse Studio, wie sich deine Kraft und Ausdauer entwickeln.",
      "log.label": "Kalender und Verlauf",
      "nav.planner": "Meine Workouts",
      "web.discover": "Web App entdecken",
      "web.open": "Web App öffnen ↗",
      "log.0": "Deine Trainingswoche.",
      "log.1": "Im Kalender der App siehst du deine geplanten Trainings. Unter «Verlauf» findest du alle absolvierten Einheiten und Spiele.",
      "log.2": "Analyse Studio",
      "log.3": "Stell dein Dashboard selbst zusammen und verfolge zum Beispiel, wie sich die Griffkraft deiner linken und rechten Hand entwickelt.",
      "log.4": "Beispiel-Dashboard ansehen →",
      "planner.link": "«Meine Workouts» entdecken →",
      "planner.title": "Am PC planen. In der App trainieren.",
      "planner.intro": "Kombiniere Griffkraftmessungen mit Klimmzügen, Halteübungen und Pausen. Im Blockeditor legst du den Ablauf fest – mit DynoGrip, ohne Gerät oder beides in einem Training.",
      "planner.home": "Stell dein Training am Computer zusammen und starte es in der App.",

      "nav.about": "Über mich",
      "nav.contact": "Kontakt",
      "nav.shop": "Shop",
      "footer.note": "Präzise Kraftmessung mit intelligenter Software für alle, die Training nachvollziehbar, strukturiert und messbar machen wollen.",
      "footer.platform": "Plattform",
      "footer.downloads": "CAD & Downloads",
      "footer.wiki": "Wiki & Ressourcen",
      "footer.navigation": "Navigation",
      "footer.home": "Home",
      "product.downloads.dynogrip.copy": "CAD-Dateien, STL-Downloads und technische Hinweise zu Attachments findest du in der 3D-Bibliothek.",
      "product.downloads.dynogrip.link": "Zur 3D-Bibliothek",
      "product.downloads.dynopull.copy": "CAD-Dateien, STL-Downloads und technische Hinweise zu Griffen und Attachments findest du in der 3D-Bibliothek.",
      "product.downloads.dynopull.link": "Zur 3D-Bibliothek",
      "lang.label": "Sprache",
      "contact.form.name": "Name",
      "contact.form.email": "E-Mail",
      "contact.form.message": "Nachricht",
      "contact.form.submit": "Nachricht per E-Mail senden",
      "contact.form.subject": "Betreff",
      "contact.hero.title": "Fragen, Interesse oder Zusammenarbeit?",
      "contact.hero.lead": "Du möchtest mehr über DynoGrip, DynoPull oder die App erfahren, ein Modul ausprobieren oder über eine Zusammenarbeit sprechen? Dann melde dich direkt.",
      "contact.direct.title": "Direkter Kontakt",
      "contact.direct.copy": "Für Produktinteresse, Rückfragen, Projektanfragen oder Zusammenarbeit kannst du direkt Kontakt aufnehmen.",
      "contact.label.email": "E-Mail",
      "contact.label.website": "Website",
      "contact.label.availableFor": "Möglich für",
      "contact.availableFor.items": "Produktanfragen, App-Fragen, Verfügbarkeit und Zusammenarbeit",
      "contact.form.title": "Kontaktformular",
      "contact.form.intro": "Noch nicht bereit",
      "contact.form.name.placeholder": "Dein Name",
      "contact.form.email.placeholder": "deine@email.ch",
      "contact.form.subject.placeholder": "Worum geht es?",
      "contact.form.message.placeholder": "Beschreibe dein Anliegen kurz",
      "contact.form.note": "Die Funktion zum Senden des Formulars ist momentan nicht implementiert.",
      "contact.integration.title": "Der offene DynoForce Ansatz: Vom Gerät zur gesamten Plattform.",
      "contact.integration.copy": "Wir sehen DynoForce nicht nur als Produkt, sondern als wissenschaftliches Ökosystem. Für Experten – Forscher, Therapeuten und Forschungskliniken – entwickeln wir die Technologie für Ihre Bedürfnisse.",
      "contact.integration.dev.eyebrow": "🛠️ Skalierbare Entwicklung",
      "contact.integration.dev.title": "Unsere API: Ihr Schlüssel zur Individualisierung.",
      "contact.integration.dev.copy": "Unser System ist modular und über eine offene API zugänglich. Entwickeln Sie eigene Programme, Protokolle oder Schnittstellen zu bestehenden Managementsystemen (PMS). Wir stellen die Daten, Sie definieren die Anwendung.",
      "contact.integration.research.eyebrow": "💻 Für Entwickler und Forschung",
      "contact.integration.research.title": "Python & die Entwicklungsumgebung.",
      "contact.integration.research.copy": "Profitieren Sie von unserer umfassenden Python-Library. Alle Ressourcen und die API-Schnittstelle finden Sie in unserem offenen Repository.",
      "contact.integration.cta.repo": "Direkt ins Entwickler-Repository",
      "contact.integration.cta.partner": "Partnerschaft anfragen"
    },
    en: {
      "manual.eyebrow": "DynoGrip manual",
      "manual.hero.title": "User manual for DynoGrip.",
      "manual.hero.lead": "Select the language in the top right. The matching manual is shown here automatically.",
      "manual.cta.read": "Read manual",
      "manual.cta.app": "Open app page",
      "manual.cta.download": "Download manual as PDF",
      "manual.highlight.load.label": "Load",
      "manual.highlight.load.value": "100 kg continuous",
      "manual.highlight.battery.label": "Battery",
      "manual.highlight.battery.value": "Usage-dependent",
      "manual.highlight.connection.label": "Connection",
      "manual.highlight.connection.value": "Bluetooth Low Energy",
      "manual.toc.aria": "Table of contents",
      "manual.toc.title": "Contents",
      "manual.toc.specs": "Specifications",
      "manual.toc.start": "Start & connection",
      "manual.toc.use": "Use",
      "manual.toc.care": "Care & safety",
      "manual.toc.support": "Support",
      "nav.products": "Products",
      "nav.app": "App",
      "plan.area": "My Profile",
      "plan.calendar": "Calendar",
      "plan.history": "Training History",
      "plan.week": "Schedule a workout or an entire folder. See what’s coming up this week and how close you are to your weekly goal.",
      "plan.past": "Review completed workouts, including sessions you didn’t schedule.",
      "plan.build": "Build workouts with exercises and rests. Edit them later or organise them into folders.",
      "plan.open": "Open calendar ↗",
      "plan.workouts": "Open My Workouts ↗",
      "plan.example": "Sample week with scheduled workouts and weekly goal",
      "plan.lead": "Create workouts, schedule them in your calendar and track your strength and endurance in Analytics Studio.",
      "log.label": "Calendar and history",
      "nav.planner": "My Workouts",
      "web.discover": "Explore the Web App",
      "web.open": "Open Web App ↗",
      "log.0": "Your training week.",
      "log.1": "The app calendar shows your scheduled workouts. Open History to find all your completed sessions and games.",
      "log.2": "Analytics Studio",
      "log.3": "Customise your dashboard to track how grip strength changes in your left and right hands.",
      "log.4": "View sample dashboard →",
      "planner.link": "Explore My Workouts →",
      "planner.title": "Plan on your computer. Train in the app.",
      "planner.intro": "Combine grip strength tests with pull-ups, holds and rest periods. Use the block editor to plan a workout with DynoGrip, without a device or a mix of both.",
      "planner.home": "Plan your workout on your computer and start it in the app.",

      "nav.about": "About",
      "nav.contact": "Contact",
      "nav.shop": "Shop",
      "footer.note": "Precise strength measurement with smart software for anyone who wants training to be clear, structured, and measurable.",
      "footer.platform": "Platform",
      "footer.downloads": "CAD & Downloads",
      "footer.wiki": "Wiki & Resources",
      "footer.navigation": "Navigation",
      "footer.home": "Home",
      "product.downloads.dynogrip.copy": "CAD files, STL downloads and technical notes for attachments are available in the 3D library.",
      "product.downloads.dynogrip.link": "Open 3D library",
      "product.downloads.dynopull.copy": "CAD files, STL downloads and technical notes for grips and attachments are available in the 3D library.",
      "product.downloads.dynopull.link": "Open 3D library",
      "lang.label": "Language",
      "contact.form.name": "Name",
      "contact.form.email": "Email",
      "contact.form.message": "Message",
      "contact.form.submit": "Send message via email",
      "contact.form.subject": "Subject",
      "contact.hero.title": "Questions, interest, or collaboration?",
      "contact.hero.lead": "Would you like to learn more about DynoGrip, DynoPull, or the app, test a module, or talk about a collaboration? Get in touch directly.",
      "contact.direct.title": "Direct contact",
      "contact.direct.copy": "You can contact us directly for product interest, questions, project requests, or collaboration.",
      "contact.label.email": "Email",
      "contact.label.website": "Website",
      "contact.label.availableFor": "Available for",
      "contact.availableFor.items": "Product inquiries, app questions, availability, and collaboration",
      "contact.form.title": "Contact form",
      "contact.form.intro": "Not ready yet",
      "contact.form.name.placeholder": "Your name",
      "contact.form.email.placeholder": "your@email.com",
      "contact.form.subject.placeholder": "What is this about?",
      "contact.form.message.placeholder": "Briefly describe your request",
      "contact.form.note": "The form submission feature is currently not implemented.",
      "contact.integration.title": "The open DynoForce approach: from device to full platform.",
      "contact.integration.copy": "We see DynoForce not just as a product, but as a scientific ecosystem. For experts—researchers, therapists, and research clinics—we develop technology tailored to your needs.",
      "contact.integration.dev.eyebrow": "🛠️ Scalable development",
      "contact.integration.dev.title": "Our API: your key to customization.",
      "contact.integration.dev.copy": "Our system is modular and accessible via an open API. Build your own programs, protocols, or interfaces to existing management systems (PMS). We provide the data, you define the application.",
      "contact.integration.research.eyebrow": "💻 For developers and research",
      "contact.integration.research.title": "Python & development environment.",
      "contact.integration.research.copy": "Benefit from our comprehensive Python library. You can find all resources and the API interface in our open repository.",
      "contact.integration.cta.repo": "Go to developer repository",
      "contact.integration.cta.partner": "Request partnership"
    },
    fr: {
      "manual.eyebrow": "Manuel DynoGrip",
      "manual.hero.title": "Mode d’emploi pour DynoGrip.",
      "manual.hero.lead": "Choisis la langue en haut à droite. Le manuel correspondant s’affiche automatiquement ici.",
      "manual.cta.read": "Lire le manuel",
      "manual.cta.app": "Voir l’app",
      "manual.cta.download": "Télécharger le manuel en PDF",
      "manual.highlight.load.label": "Charge",
      "manual.highlight.load.value": "100 kg en continu",
      "manual.highlight.battery.label": "Batterie",
      "manual.highlight.battery.value": "Selon l’usage",
      "manual.highlight.connection.label": "Connexion",
      "manual.highlight.connection.value": "Bluetooth Low Energy",
      "manual.toc.aria": "Sommaire",
      "manual.toc.title": "Sommaire",
      "manual.toc.specs": "Spécifications",
      "manual.toc.start": "Démarrage & connexion",
      "manual.toc.use": "Utilisation",
      "manual.toc.care": "Entretien & sécurité",
      "manual.toc.support": "Support",
      "nav.products": "Produits",
      "nav.app": "App",
      "plan.area": "Mon Espace",
      "plan.calendar": "Calendrier",
      "plan.history": "Historique d’entraînement",
      "plan.week": "Programme une séance ou un dossier entier. Consulte ta semaine et suis ta progression vers ton objectif hebdomadaire.",
      "plan.past": "Retrouve tes séances terminées, même celles que tu n’avais pas programmées.",
      "plan.build": "Crée des séances avec des exercices et des pauses. Modifie-les et classe-les dans des dossiers.",
      "plan.open": "Ouvrir le calendrier ↗",
      "plan.workouts": "Ouvrir mes entraînements ↗",
      "plan.example": "Exemple de semaine avec séances prévues et objectif hebdomadaire",
      "plan.lead": "Crée tes séances, programme-les dans le calendrier et suis ta force et ton endurance dans le studio d’analyse.",
      "log.label": "Calendrier et historique",
      "nav.planner": "Mes entraînements",
      "web.discover": "Découvrir la Web App",
      "web.open": "Ouvrir la Web App ↗",
      "log.0": "Ta semaine d’entraînement.",
      "log.1": "Le calendrier de l’application affiche tes séances prévues. Retrouve tes séances terminées et tes jeux dans l’historique.",
      "log.2": "Studio d’analyse",
      "log.3": "Personnalise ton tableau de bord pour suivre l’évolution de la force de préhension de chaque main.",
      "log.4": "Voir un exemple de tableau de bord →",
      "planner.link": "Découvrir « Mes entraînements » →",
      "planner.title": "Planifie sur ordinateur. Entraîne-toi dans l’appli.",
      "planner.intro": "Combine des mesures de force de préhension, des tractions, des maintiens et des pauses. Organise tes blocs avec ou sans DynoGrip, ou combine les deux.",
      "planner.home": "Planifie ta séance sur ordinateur et lance-la dans l’appli.",

      "nav.about": "À propos",
      "nav.contact": "Contact",
      "nav.shop": "Boutique",
      "footer.note": "Mesure précise de la force avec un logiciel intelligent pour rendre l'entraînement clair, structuré et mesurable.",
      "footer.platform": "Plateforme",
      "footer.downloads": "CAD et téléchargements",
      "footer.wiki": "Wiki & Ressources",
      "footer.navigation": "Navigation",
      "footer.home": "Accueil",
      "product.downloads.dynogrip.copy": "Les fichiers CAD, les téléchargements STL et les notes techniques sur les accessoires sont disponibles dans la bibliothèque 3D.",
      "product.downloads.dynogrip.link": "Ouvrir la bibliothèque 3D",
      "product.downloads.dynopull.copy": "Les fichiers CAD, les téléchargements STL et les notes techniques sur les poignées et accessoires sont disponibles dans la bibliothèque 3D.",
      "product.downloads.dynopull.link": "Ouvrir la bibliothèque 3D",
      "lang.label": "Langue",
      "contact.form.name": "Nom",
      "contact.form.email": "E-mail",
      "contact.form.message": "Message",
      "contact.form.submit": "Envoyer le message par e-mail",
      "contact.form.subject": "Objet",
      "contact.hero.title": "Questions, intérêt ou collaboration ?",
      "contact.hero.lead": "Vous souhaitez en savoir plus sur DynoGrip, DynoPull ou l’application, tester un module ou discuter d’une collaboration ? Contactez-nous directement.",
      "contact.direct.title": "Contact direct",
      "contact.direct.copy": "Pour un intérêt produit, des questions, des demandes de projet ou une collaboration, vous pouvez nous contacter directement.",
      "contact.label.email": "E-mail",
      "contact.label.website": "Site web",
      "contact.label.availableFor": "Disponible pour",
      "contact.availableFor.items": "Demandes produits, questions sur l’application, disponibilité et collaboration",
      "contact.form.title": "Formulaire de contact",
      "contact.form.intro": "Pas encore prêt",
      "contact.form.name.placeholder": "Votre nom",
      "contact.form.email.placeholder": "votre@email.com",
      "contact.form.subject.placeholder": "De quoi s'agit-il ?",
      "contact.form.message.placeholder": "Décrivez brièvement votre demande",
      "contact.form.note": "La fonction d’envoi du formulaire n’est actuellement pas implémentée.",
      "contact.integration.title": "L’approche ouverte de DynoForce : de l’appareil à la plateforme complète.",
      "contact.integration.copy": "Nous voyons DynoForce non seulement comme un produit, mais comme un écosystème scientifique. Pour les experts — chercheurs, thérapeutes et cliniques de recherche — nous développons une technologie adaptée à vos besoins.",
      "contact.integration.dev.eyebrow": "🛠️ Développement évolutif",
      "contact.integration.dev.title": "Notre API : votre clé pour la personnalisation.",
      "contact.integration.dev.copy": "Notre système est modulaire et accessible via une API ouverte. Développez vos propres programmes, protocoles ou interfaces vers des systèmes de gestion existants (PMS). Nous fournissons les données, vous définissez l’application.",
      "contact.integration.research.eyebrow": "💻 Pour les développeurs et la recherche",
      "contact.integration.research.title": "Python et l’environnement de développement.",
      "contact.integration.research.copy": "Profitez de notre bibliothèque Python complète. Vous trouverez toutes les ressources et l’interface API dans notre dépôt ouvert.",
      "contact.integration.cta.repo": "Accéder au dépôt développeur",
      "contact.integration.cta.partner": "Demander un partenariat"
    },
    it: {
      "manual.eyebrow": "Manuale DynoGrip",
      "manual.hero.title": "Manuale utente per DynoGrip.",
      "manual.hero.lead": "Seleziona la lingua in alto a destra. Il manuale corrispondente viene mostrato automaticamente qui.",
      "manual.cta.read": "Leggi il manuale",
      "manual.cta.app": "Vai all’app",
      "manual.cta.download": "Scarica il manuale in PDF",
      "manual.highlight.load.label": "Carico",
      "manual.highlight.load.value": "100 kg continuo",
      "manual.highlight.battery.label": "Batteria",
      "manual.highlight.battery.value": "Dipende dall’uso",
      "manual.highlight.connection.label": "Connessione",
      "manual.highlight.connection.value": "Bluetooth Low Energy",
      "manual.toc.aria": "Indice",
      "manual.toc.title": "Indice",
      "manual.toc.specs": "Specifiche",
      "manual.toc.start": "Avvio & connessione",
      "manual.toc.use": "Utilizzo",
      "manual.toc.care": "Cura & sicurezza",
      "manual.toc.support": "Supporto",
      "nav.products": "Prodotti",
      "nav.app": "App",
      "plan.area": "Il Mio Spazio",
      "plan.calendar": "Calendario",
      "plan.history": "Storico allenamenti",
      "plan.week": "Programma un allenamento o una cartella intera. Controlla gli impegni della settimana e i progressi verso il tuo obiettivo settimanale.",
      "plan.past": "Rivedi gli allenamenti completati, anche quelli che non avevi programmato.",
      "plan.build": "Crea allenamenti con esercizi e pause. Modificali e organizzali in cartelle.",
      "plan.open": "Apri calendario ↗",
      "plan.workouts": "Apri i miei allenamenti ↗",
      "plan.example": "Settimana di esempio con allenamenti e obiettivo settimanale",
      "plan.lead": "Crea i tuoi allenamenti, programmali nel calendario e segui i progressi di forza e resistenza nello studio di analisi.",
      "log.label": "Calendario e cronologia",
      "nav.planner": "I miei allenamenti",
      "web.discover": "Scopri la Web App",
      "web.open": "Apri la Web App ↗",
      "log.0": "La tua settimana di allenamento.",
      "log.1": "Il calendario dell’app mostra gli allenamenti programmati. Nella cronologia trovi le sessioni completate e le partite.",
      "log.2": "Studio di analisi",
      "log.3": "Personalizza la dashboard per seguire i progressi della forza di presa di ciascuna mano.",
      "log.4": "Vedi un esempio di dashboard →",
      "planner.link": "Scopri «I miei allenamenti» →",
      "planner.title": "Pianifica al computer. Allenati con l’app.",
      "planner.intro": "Combina misurazioni della forza di presa, trazioni, tenute e pause. Organizza i blocchi con o senza DynoGrip o combina entrambi.",
      "planner.home": "Crea il tuo allenamento al computer e avvialo nell’app.",

      "nav.about": "Chi siamo",
      "nav.contact": "Contatti",
      "nav.shop": "Shop",
      "footer.note": "Misurazione precisa della forza con software intelligente per un allenamento chiaro, strutturato e misurabile.",
      "footer.platform": "Piattaforma",
      "footer.downloads": "CAD e download",
      "footer.wiki": "Wiki e risorse",
      "footer.navigation": "Navigazione",
      "footer.home": "Home",
      "product.downloads.dynogrip.copy": "File CAD, download STL e note tecniche sugli attachment sono disponibili nella libreria 3D.",
      "product.downloads.dynogrip.link": "Apri libreria 3D",
      "product.downloads.dynopull.copy": "File CAD, download STL e note tecniche su impugnature e attachment sono disponibili nella libreria 3D.",
      "product.downloads.dynopull.link": "Apri libreria 3D",
      "lang.label": "Lingua",
      "contact.form.name": "Nome",
      "contact.form.email": "E-mail",
      "contact.form.message": "Messaggio",
      "contact.form.submit": "Invia messaggio via e-mail",
      "contact.form.subject": "Oggetto",
      "contact.hero.title": "Domande, interesse o collaborazione?",
      "contact.hero.lead": "Vuoi saperne di più su DynoGrip, DynoPull o sull’app, provare un modulo o parlare di una collaborazione? Contattaci direttamente.",
      "contact.direct.title": "Contatto diretto",
      "contact.direct.copy": "Per interesse verso il prodotto, domande, richieste di progetto o collaborazioni, puoi contattarci direttamente.",
      "contact.label.email": "E-mail",
      "contact.label.website": "Sito web",
      "contact.label.availableFor": "Disponibile per",
      "contact.availableFor.items": "Richieste prodotto, domande sull’app, disponibilità e collaborazione",
      "contact.form.title": "Modulo di contatto",
      "contact.form.intro": "Non ancora pronto",
      "contact.form.name.placeholder": "Il tuo nome",
      "contact.form.email.placeholder": "tuo@email.com",
      "contact.form.subject.placeholder": "Di cosa si tratta?",
      "contact.form.message.placeholder": "Descrivi brevemente la tua richiesta",
      "contact.form.note": "La funzione di invio del modulo al momento non è implementata.",
      "contact.integration.title": "L’approccio aperto DynoForce: dal dispositivo all’intera piattaforma.",
      "contact.integration.copy": "Vediamo DynoForce non solo come un prodotto, ma come un ecosistema scientifico. Per esperti — ricercatori, terapisti e cliniche di ricerca — sviluppiamo tecnologie su misura per le vostre esigenze.",
      "contact.integration.dev.eyebrow": "🛠️ Sviluppo scalabile",
      "contact.integration.dev.title": "La nostra API: la tua chiave per la personalizzazione.",
      "contact.integration.dev.copy": "Il nostro sistema è modulare e accessibile tramite API aperta. Sviluppa programmi, protocolli o interfacce verso sistemi di gestione esistenti (PMS). Noi forniamo i dati, tu definisci l’applicazione.",
      "contact.integration.research.eyebrow": "💻 Per sviluppatori e ricerca",
      "contact.integration.research.title": "Python e ambiente di sviluppo.",
      "contact.integration.research.copy": "Approfitta della nostra libreria Python completa. Tutte le risorse e l’interfaccia API sono disponibili nel nostro repository aperto.",
      "contact.integration.cta.repo": "Vai al repository sviluppatori",
      "contact.integration.cta.partner": "Richiedi partnership"
    }
  };

  function detectLanguage() {
    const saved = localStorage.getItem("dynoforce-lang");
    if (saved && SUPPORTED_LANGS.includes(saved)) {
      return saved;
    }
    const browserLang = (navigator.language || DEFAULT_LANG).slice(0, 2).toLowerCase();
    return SUPPORTED_LANGS.includes(browserLang) ? browserLang : DEFAULT_LANG;
  }

  function t(lang, key) {
    return translations[lang]?.[key] ?? translations[DEFAULT_LANG]?.[key] ?? "";
  }

  function applyTranslations(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      const value = t(lang, key);
      if (value) {
        node.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      const key = node.getAttribute("data-i18n-placeholder");
      const value = t(lang, key);
      if (value) {
        node.setAttribute("placeholder", value);
      }
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((node) => {
      const attrMapping = node.getAttribute("data-i18n-attr");
      if (!attrMapping) return;

      attrMapping.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":").map((item) => item?.trim());
        if (!attr || !key) return;
        const value = t(lang, key);
        if (value) {
          node.setAttribute(attr, value);
        }
      });
    });
  }

  const TRANSLATABLE_ATTRS = ["alt", "title", "aria-label", "placeholder"];
  const CACHE_STORAGE_KEY = "dynoforce-translation-cache-v2";
  const MAX_CONCURRENT_TRANSLATIONS = 8;
  const translationCache = new Map();
  let activeTranslationRun = 0;

  function loadTranslationCache() {
    try {
      const raw = localStorage.getItem(CACHE_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return;
      Object.entries(parsed).forEach(([key, value]) => {
        if (typeof value === "string") {
          translationCache.set(key, value);
        }
      });
    } catch (_) {
      // ignore invalid cache payloads
    }
  }

  function persistTranslationCache() {
    try {
      const payload = Object.fromEntries(translationCache.entries());
      localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {
      // storage can fail in private mode, continue without persistence
    }
  }

  function getCacheKey(lang, text) {
    return `${lang}::${text}`;
  }

  async function translateText(text, lang) {
    const normalized = text.trim();
    if (!normalized || lang === DEFAULT_LANG) return normalized;

    const cacheKey = getCacheKey(lang, normalized);
    if (translationCache.has(cacheKey)) {
      return translationCache.get(cacheKey);
    }

    const endpoint = "https://translate.googleapis.com/translate_a/single";
    const params = new URLSearchParams({
      client: "gtx",
      sl: "auto",
      tl: lang,
      dt: "t",
      q: normalized
    });

    try {
      const response = await fetch(`${endpoint}?${params.toString()}`);
      if (!response.ok) throw new Error("translation failed");
      const data = await response.json();
      const translated = Array.isArray(data?.[0])
        ? data[0].map((part) => part?.[0] || "").join("")
        : normalized;
      const finalValue = translated || normalized;
      translationCache.set(cacheKey, finalValue);
      return finalValue;
    } catch (_) {
      return normalized;
    }
  }

  async function warmTranslationCache(texts, lang) {
    const queue = [...new Set(texts.filter(Boolean))].filter((text) => {
      const normalized = text.trim();
      return normalized && !translationCache.has(getCacheKey(lang, normalized));
    });

    if (!queue.length) return;

    const workers = Array.from({
      length: Math.min(MAX_CONCURRENT_TRANSLATIONS, queue.length)
    }, async () => {
      while (queue.length) {
        const currentText = queue.shift();
        if (!currentText) continue;
        await translateText(currentText, lang);
      }
    });

    await Promise.all(workers);
    persistTranslationCache();
  }

  function collectTranslatableTextNodes() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node?.nodeValue) return NodeFilter.FILTER_REJECT;
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) {
          return NodeFilter.FILTER_REJECT;
        }
        if (parent.closest("[data-no-auto-translate], [data-i18n], [data-i18n-placeholder], [data-i18n-attr], .lang-switcher")) {
          return NodeFilter.FILTER_REJECT;
        }
        const text = node.nodeValue.trim();
        if (!text) return NodeFilter.FILTER_REJECT;
        if (!/[A-Za-zÄÖÜäöüß]/.test(text) && !parent.closest(".readings strong span")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const nodes = [];
    let current;
    while ((current = walker.nextNode())) {
      if (!current.__originalText) current.__originalText = current.nodeValue;
      nodes.push(current);
    }
    return nodes;
  }

  function collectTranslatableAttributes() {
    const items = [];
    document.querySelectorAll("*").forEach((node) => {
      if (node.closest("[data-no-auto-translate], [data-i18n-attr], .lang-switcher")) return;

      TRANSLATABLE_ATTRS.forEach((attr) => {
        const value = node.getAttribute?.(attr);
        if (!value || !/[A-Za-zÄÖÜäöüß]/.test(value)) return;
        if (!node.__originalAttrs) node.__originalAttrs = {};
        if (!node.__originalAttrs[attr]) node.__originalAttrs[attr] = value;
        items.push({ node, attr, text: node.__originalAttrs[attr] });
      });
    });

    const metaDescription = document.querySelector('meta[name="description"]:not([data-i18n-attr])');
    if (metaDescription) {
      const value = metaDescription.getAttribute("content");
      if (value && /[A-Za-zÄÖÜäöüß]/.test(value)) {
        if (!metaDescription.__originalAttrs) metaDescription.__originalAttrs = {};
        if (!metaDescription.__originalAttrs.content) metaDescription.__originalAttrs.content = value;
        items.push({ node: metaDescription, attr: "content", text: metaDescription.__originalAttrs.content });
      }
    }

    return items;
  }

  const englishCopy = {
    "DynoForce Startseite": "DynoForce home",
    "Hauptnavigation": "Main navigation",
    "Erstelle Workouts, plane deine Woche im Kalender und verfolge deine Fortschritte im Trainingsverlauf und im Analyse Studio.": "Build workouts, schedule your week in Calendar and track your progress in Training History and Analytics Studio.",
    "DynoForce Web App | Workouts, Kalender und Analyse Studio": "DynoForce Web App | Workouts, Calendar and Analytics Studio",
    "Präzise Kraftmessung für fokussiertes Training": "Precision force measurement for focused training",
    "Trainiere Kraft nicht nach Gefühl. Sondern mit Klarheit.": "Know how much force you’re applying.",
    "DynoForce ist ein modulares Kraftmess-System für Finger-, Zug- und Krafttraining. Entwickelt für Athleten, systematisches Training und Rehabilitation – für objektive Daten statt subjektivem Gefühl. Die Plattform ist für iPhone, Android und als Web App verfügbar.": "DynoForce measures finger strength and pulling and pushing forces. Use live readings to guide strength training, performance tests and rehabilitation. Available for iPhone, Android and the web.",
    "Devices entdecken": "Explore devices",
    "App ansehen": "Explore the app",
    "Ein System. Zwei spezialisierte Werkzeuge.": "One system. Two specialised tools.",
    "DynoForce kombiniert spezialisierte Hardware mit einer zentralen App. So entsteht ein flexibles System für präzises Training, Tests und kontrollierte Belastungssteuerung.": "Both devices work with the same app. Measure force, repeat tests and adjust the load as you train.",
    "Ein kompaktes, modulares Kraftmess- und Trainingsgerät für Finger-, Zug- und Krafttraining. Vollständig in die DynoForce App integriert.": "A compact, modular device for measuring and training finger strength, pulling and pushing force. Fully integrated with the DynoForce app.",
    "Fingerkraft": "Finger strength",
    "Zug + Druck": "Pull and push",
    "Mehr zu DynoGrip →": "Explore DynoGrip →",
    "Der DynoPull erfasst Zugkräfte bis 150KG – für Fingerboard, Kletterwand oder Kraftraum mit präziser Messung und klarer Auswertung.": "DynoPull measures pulling forces up to 150 kg on a hangboard, on a climbing wall or in the gym.",
    "0-150KG": "0–150 kg",
    "Kontakt zu DynoForce für Fragen zu DynoGrip, DynoPull, App, Verfügbarkeit und Zusammenarbeit.": "Contact DynoForce about DynoGrip, DynoPull, the app, availability or partnerships.",
    "80h Laufzeit": "80 hours of battery life",
    "Mehr zu DynoPull →": "Explore DynoPull →",
    "Was die App sichtbar macht.": "See your training in action.",
    "Die App zeigt nicht nur Zahlen, sondern macht Training direkt verständlich: Live-Werte, Trainingsmodi, Spiele wie SkyBounce, Bridge Run, Feather Fury und Hungry Chameleon sowie langfristige Auswertung greifen ineinander.": "Watch your force change in real time, follow a workout or play SkyBounce, Bridge Run, Feather Fury and Hungry Chameleon. Review your progress over time.",
    "Die Plattform": "The platform",
    "App, Web und Devices greifen ineinander.": "Your devices, app and web dashboard.",
    "Neben der mobilen App zeigt auch die Web-Oberfläche, wie stark das System über längere Zeiträume wirkt: Trainingsverläufe, persönliche Statistiken, Ranglisten und Fortschritt werden sichtbar und emotional nachvollziehbar.": "Use the mobile app while you train. On the web, review your training history, explore personal statistics and check the leaderboards.",
    "Persönlicher Bereich": "My area",
    "Maximalkraft, Arbeit, Frequenz, Streak und Consistency in einer einzigen Übersicht.": "See peak force, work, training frequency, streaks and consistency together.",
    "Community und Ranglisten": "Community and leaderboards",
    "Optionale Online-Funktionen wie Leaderboards und Community-Statistiken machen Fortschritt sozial erlebbar.": "Compare your results with others through optional leaderboards and community statistics.",
    "Ein System statt Einzelteile": "From measurement to progress",
    "Die Stärke liegt in der Verbindung aus Device, App und langfristiger Auswertung.": "Connect your device to the app and follow your results over time.",
    "Zur App-Seite →": "Explore the app →",
    "Häufige Fragen zu DynoForce.": "Frequently asked questions.",
    "Hier findest du ausführliche Antworten zu den Devices, zur App, zum Training und zur technischen Nutzung. Die Fragen sind nach Themen gegliedert, damit du schnell zur passenden Antwort kommst.": "Find answers about devices, the app, training and technical setup.",
    "System & Devices": "System and devices",
    "Was ist DynoForce?": "What is DynoForce?",
    "DynoForce ist ein modulares System zur digitalen Kraftmessung und Trainingsauswertung. Die Devices erfassen deine Kraft, die DynoForce App zeigt die Messung live an und ermöglicht strukturierte Tests, Trainings und Games. Optionale Online-Funktionen ergänzen das System um längerfristige Statistiken, Backups und Ranglisten.": "DynoForce is a modular force measurement and training system. The app shows live readings from your device and guides you through tests, workouts and games. Optional online features include long-term statistics, backups and leaderboards.",
    "Für wen ist DynoForce gedacht?": "Who is DynoForce for?",
    "DynoForce richtet sich an alle, die Kraft nicht nur nach Gefühl trainieren, sondern objektiv messen möchten. Typische Anwendungen sind Bouldern und Klettern, Fingerkrafttraining, Calisthenics, allgemeines Krafttraining, Leistungstests und kontrollierter Belastungsaufbau. Das System kann dabei sehr unterschiedlich eingesetzt werden, vom kurzen Maximalkrafttest bis zum regelmässigen Training mit Verlaufskontrolle.": "Anyone who wants to measure strength can use DynoForce. Common uses include bouldering, climbing, finger training, calisthenics, strength training, performance testing and gradual load progression. Run a quick peak force test or track regular workouts over time.",
    "Was ist der Unterschied zwischen DynoGrip und DynoPull?": "How do DynoGrip and DynoPull differ?",
    "ist das vielseitige Handheld-Device. Es besitzt integrierte Griffmöglichkeiten und eignet sich für Fingerkraft sowie Zug- und Druckanwendungen bis 100 kg.": "is a versatile handheld device. Its built-in grips let you train finger strength and measure pushing and pulling forces up to 100 kg.",
    "ist ein kompaktes Zugmessgerät bis 150 kg und eignet sich besonders für externe Griffe, Fingerboards, Kletterwände und andere Zug-Setups. Beide Devices arbeiten mit der DynoForce Plattform.": "is a compact device for measuring pulling forces up to 150 kg. Use it with external grips, hangboards, climbing walls and other pulling setups. Both devices work with the DynoForce platform.",
    "Welches Device passt besser zu mir?": "Which device should I choose?",
    "Wenn du ein direkt einsatzbereites Gerät für Fingerkraft, Griffkraft sowie Zug und Druck suchst, ist": "For a ready-to-use device that measures finger strength, grip strength and both push and pull forces,",
    "die vielseitigere Wahl. Wenn du hauptsächlich Zugkraft messen und dafür eigene Griffe, Slings, Fingerboards oder andere externe Setups verwenden möchtest, passt": "is the more versatile option. If you mainly measure pulling force with your own grips, slings, hangboards or other external equipment,",
    "besser. Die Produktseiten zeigen die beiden Konzepte im Detail.": "is a better fit. See the product pages for details.",
    "Was kann ich mit DynoGrip messen?": "What can I measure with DynoGrip?",
    "DynoGrip misst Kräfte von 0 bis 100 kg und ist für kontrollierte Handheld-Anwendungen ausgelegt. Durch die integrierten Griffbereiche kann es für Finger- und Griffkraft eingesetzt werden. Zusätzlich sind Zug- und Druckanwendungen mit einer oder zwei Händen möglich, solange das Gerät bestimmungsgemäss als Handheld verwendet wird.": "DynoGrip measures forces from 0 to 100 kg during controlled handheld use. Use the integrated grips to measure finger and grip strength. You can also push or pull with one or both hands while holding the device as intended.",
    "Was kann ich mit DynoPull messen?": "What can I measure with DynoPull?",
    "DynoPull ist auf Zugmessungen von 0 bis 150 kg spezialisiert. Es eignet sich beispielsweise für Fingerboards, Kletterwand-Setups, externe Griffe oder Kraftübungen im Trainingsraum. Durch das kompakte Format lässt sich das Messmodul flexibel in unterschiedliche Zugaufbauten integrieren.": "DynoPull measures pulling forces from 0 to 150 kg. The compact module fits a range of setups, including hangboards, climbing walls, external grips and gym equipment.",
    "Kann ich eigene Griffe oder Attachments verwenden?": "Can I use my own grips or attachments?",
    "Ja. Die Plattform ist bewusst modular aufgebaut. Je nach Device und Anwendung kannst du verschiedene Griffe und Attachments verwenden oder eigene Lösungen entwickeln. In der": "Yes. Depending on the device and exercise, you can use compatible grips and attachments. Visit the",
    "3D-Bibliothek": "3D library",
    "findest du CAD-Dateien, STL-Downloads und technische Informationen. Wichtig ist, dass Belastungsrichtung, Messbereich und Sicherheitshinweise des jeweiligen Devices eingehalten werden.": "for CAD files, STL downloads and technical details. Always follow the device’s instructions for load direction, measurement range and safety.",
    "Kann DynoGrip fest montiert, eingehängt oder festgebunden werden?": "Can I mount, suspend or tie down DynoGrip?",
    "Nein. DynoGrip ist als reines Handheld-Gerät vorgesehen und soll während der Messung frei in der Hand gehalten werden. Es darf nicht festgebunden, eingehängt, eingeklemmt oder als Befestigungs- beziehungsweise Sicherungspunkt verwendet werden. Für Zugmessungen mit festem Aufbau oder externen Griffen ist DynoPull das passendere Konzept.": "No. Hold DynoGrip freely in your hands during measurements. Never tie it down, suspend it, clamp it in place or use it as an anchor or safety attachment. For fixed setups or external grips, consider DynoPull.",
    "App & Training": "App and training",
    "Brauche ich einen Account?": "Do I need an account?",
    "Nein. Für die grundlegende Nutzung der DynoForce App und die direkte Messung ist kein Account erforderlich. Ein Account wird erst dann relevant, wenn du optionale Online-Funktionen wie Backups, Web-Dashboard oder Ranglisten nutzen möchtest.": "No. Basic app functions and live measurements work without an account. Sign in to use optional online features such as backups, the web dashboard and leaderboards.",
    "Brauche ich während des Trainings eine Internetverbindung?": "Do I need internet access while training?",
    "Nein. Die wesentlichen Mess- und Trainingsfunktionen der App funktionieren offline. Dadurch kannst du DynoForce auch dort verwenden, wo kein WLAN oder Mobilfunk verfügbar ist. Eine Internetverbindung wird nur für Funktionen benötigt, die Daten mit Online-Diensten synchronisieren oder Web-Inhalte verwenden.": "No. Core measurement and training features work offline. You need an internet connection for online features and synchronisation.",
    "Auf welchen Geräten läuft die DynoForce App?": "Which phones support the DynoForce app?",
    "Die DynoForce App ist für iPhone und Android verfügbar und kann über den Apple App Store beziehungsweise Google Play installiert werden. Zusätzlich gibt es Web-Funktionen für Statistiken, Auswertungen und Ranglisten. Die mobile App bleibt dabei die zentrale Oberfläche für die Verbindung mit den DynoForce Devices.": "The app is available for iPhone and Android through the Apple App Store and Google Play.",
    "Wie verbinde ich ein DynoForce Device mit der App?": "How do I connect my device to the app?",
    "Die Verbindung erfolgt drahtlos über Bluetooth Low Energy (BLE). Schalte das Device ein, aktiviere Bluetooth am Smartphone und öffne in der DynoForce App die Geräteverbindung. Dort kannst du das verfügbare DynoGrip oder DynoPull auswählen. Je nach Betriebssystem müssen die erforderlichen Bluetooth-Berechtigungen für die App freigegeben sein.": "Turn on your device, enable Bluetooth on your phone and connect from the DynoForce app using Bluetooth Low Energy (BLE). Grant the requested Bluetooth permissions.",
    "Kann ich dasselbe Device mit mehreren Smartphones verwenden?": "Can I use one device with several phones?",
    "Ja, aber nicht gleichzeitig. Ein Device kann jeweils mit einem Smartphone verbunden sein. Wenn du zu einem anderen Smartphone wechseln möchtest, trenne zuerst die bestehende Verbindung beziehungsweise warte, bis das Device nicht mehr verbunden ist, und verbinde es danach mit dem anderen Smartphone.": "Yes, one phone at a time. Disconnect the first phone before connecting another.",
    "Welche Trainingsarten bietet die App?": "What training modes does the app offer?",
    "Die App enthält verschiedene Trainings- und Testmodi für unterschiedliche Ziele. Dazu gehören unter anderem Ausdauer, Intervall, Integral, Wiederholungen und Max-Test. So kannst du sowohl einzelne Leistungstests als auch wiederholbare Trainingsabläufe durchführen und deine Belastung systematischer steuern.": "Modes include endurance, intervals, force integral, repetitions and peak force tests. Run individual tests or repeat a workout with consistent targets.",
    "Sehe ich meine Kraft während der Messung live?": "Can I see my force readings live?",
    "Ja. In der Live-Ansicht zeigt die App den aktuellen Kraftwert und den zeitlichen Verlauf der Messung an. Dadurch siehst du direkt, wie schnell du Kraft aufbaust, wie stabil du eine Belastung halten kannst und wie sich die Kraft während eines Versuchs verändert.": "Yes. The live view shows your current force and a graph of how it changes during the measurement.",
    "Gibt es auch Games?": "Are there games?",
    "Ja. DynoForce verbindet Kraftmessung auch mit spielerischen Anwendungen. In der App stehen Games wie SkyBounce, Bridge Run, Feather Fury und Hungry Chameleon zur Verfügung. Dabei wird deine reale Kraft zum Eingabewert für das Spiel und Training erhält dadurch einen zusätzlichen motivierenden Faktor.": "Yes. Control games with the force you apply to your device.",
    "Kann ich meine Trainingshistorie und Fortschritte verfolgen?": "Can I track my training history and progress?",
    "Im Kalender planst du deine Woche und siehst, welche Termine du bereits abgeschlossen hast. Im Verlauf findest du auch spontane Trainings und Spiele. Im Analyse Studio kannst du deine Ergebnisse über längere Zeiträume vergleichen.": "Plan your week and see which workouts you’ve completed in Calendar. History also includes unscheduled workouts and games. Compare results over time in Analytics Studio.",
    "Was bietet das Web-Dashboard?": "What does the web dashboard offer?",
    "Das Web-Dashboard erweitert die mobile App um eine längerfristige Sicht auf deine Daten. Dort können Trainingsverläufe, persönliche Statistiken und Kennzahlen übersichtlich dargestellt werden. Die Web-Funktionen sind eine Ergänzung zur App und besonders interessant, wenn du Fortschritte über längere Zeit beobachten möchtest.": "Review training history, personal statistics and trends on a larger screen. Choose the metrics you want to follow in Analytics Studio.",
    "Gibt es Ranglisten oder Community-Funktionen?": "Are there leaderboards or community features?",
    "Ja. DynoForce bietet optionale Ranglisten- und Community-Funktionen. Dadurch können Resultate nicht nur persönlich ausgewertet, sondern je nach Funktion auch mit anderen verglichen werden. Wer DynoForce ausschliesslich für das eigene Training verwenden möchte, muss diese Online-Funktionen nicht nutzen.": "Yes. Optional leaderboards and community features let you compare your results with others.",
    "Messung & Technik": "Measurement and technical details",
    "Muss ich das Device vor der Verwendung nullen oder kalibrieren?": "Do I need to zero or calibrate the device before use?",
    "Nein.": "No.",
    "Die DynoForce Devices werden vor der Auslieferung kalibriert und genullt. Für die normale Verwendung musst du deshalb vor dem Training weder eine Kalibrierung noch ein manuelles Nullstellen oder Tarieren durchführen. Device einschalten, mit der App verbinden und du kannst mit der Messung starten.": "DynoForce devices are calibrated and zeroed before shipping. For normal use, simply turn on your device and connect it to the app. You don’t need to calibrate or tare it before training.",
    "Welche Messbereiche haben DynoGrip und DynoPull?": "What are the measurement ranges?",
    "DynoGrip ist für einen Messbereich von 0 bis 100 kg ausgelegt. DynoPull misst Zugkräfte von 0 bis 150 kg. Diese Bereiche gehören zum vorgesehenen Einsatz der Devices und dürfen nicht überschritten werden.": "DynoGrip measures from 0 to 100 kg. DynoPull measures pulling forces from 0 to 150 kg.",
    "Wie werden Firmware-Updates installiert?": "How do I install firmware updates?",
    "DynoGrip und DynoPull unterstützen OTA-Updates. OTA steht für „Over-the-Air“ und bedeutet, dass die Firmware drahtlos über die App und Bluetooth aktualisiert werden kann. Das Device muss dafür nicht geöffnet oder für das Update per Datenkabel mit einem Computer verbunden werden.": "Both devices support over-the-air (OTA) updates. Follow the instructions in the app to install firmware wirelessly.",
    "Wie werden die Devices geladen?": "How do I charge my device?",
    "Die DynoForce Devices besitzen wiederaufladbare Akkus. DynoGrip verfügt über einen USB-C-Ladeanschluss. Hinweise zum sicheren Laden, zur Pflege des Akkus und zum empfohlenen Umgang findest du in der jeweiligen Bedienungsanleitung beziehungsweise im DynoForce Wiki.": "DynoForce devices use rechargeable batteries. DynoGrip charges via USB-C. See the relevant manual or the DynoForce Wiki for safe charging and battery care instructions.",
    "Wie lange hält der Akku?": "How long does the battery last?",
    "Die Laufzeit hängt vom Device und von der tatsächlichen Nutzung ab. DynoPull ist auf eine lange Laufzeit ausgelegt und wird auf der Produktseite mit 80 Stunden Laufzeit angegeben. Bei DynoGrip hängt die tatsächliche Laufzeit unter anderem von Nutzung, Umgebung und App-Verbindung ab, weshalb dafür keine feste Stundenangabe versprochen wird.": "Battery life depends on the device and how you use it. DynoPull is rated for 80 hours. DynoGrip battery life varies with usage, environmental conditions and the app connection, so there is no fixed runtime.",
    "Was kann ich tun, wenn mein Device nicht in der App erscheint?": "What if my device doesn’t appear in the app?",
    "Prüfe zuerst, ob das Device eingeschaltet und Bluetooth am Smartphone aktiv ist. Stelle sicher, dass die erforderlichen Bluetooth-Berechtigungen für die App freigegeben sind und dass das Device nicht bereits mit einem anderen Smartphone verbunden ist. Falls es weiterhin nicht erscheint, starte Device und App neu und versuche die Verbindung nochmals in geringer Distanz.": "Check that the device is on, Bluetooth is enabled and the app has Bluetooth permissions. Disconnect any other phone using the device. If necessary, restart the device and app and try again with your phone nearby.",
    "Ist DynoForce wasserfest?": "Are DynoForce devices waterproof?",
    "Die Devices sind nicht für den Einsatz im Wasser vorgesehen. Sie sollten trocken gehalten und vor Spritzwasser geschützt werden. Reinige das Gehäuse nur mit einem weichen, leicht feuchten Tuch und lade ein Device niemals mit feuchten Anschlüssen.": "Keep devices dry and protected from splashes. Do not use them in water. Clean the housing with a soft, slightly damp cloth. Never charge a device with damp connectors.",
    "Einsatz, Kauf & Support": "Use, purchases and support",
    "Ist DynoForce ein Medizinprodukt?": "Is DynoForce a medical device?",
    "Nein. DynoForce ist ein Performance- und Trainingssystem und kein Medizinprodukt. Die Messwerte können dir helfen, Belastungen objektiv zu beobachten und Training nachvollziehbarer zu gestalten, ersetzen aber keine medizinische Diagnose, Behandlung oder professionelle medizinische Beurteilung.": "No. DynoForce is a training and performance system. Measurements help you track load and progress. They cannot replace medical diagnosis, treatment or professional assessment.",
    "Kann DynoForce für Rehabilitation oder kontrollierten Belastungsaufbau verwendet werden?": "Can I use DynoForce for rehabilitation or gradual load progression?",
    "DynoForce kann genutzt werden, um Kraft und Belastung beim kontrollierten Trainingsaufbau messbar zu machen. Gerade bei niedrigen und schrittweise steigenden Belastungen kann objektives Feedback hilfreich sein. Da DynoForce jedoch kein Medizinprodukt ist, sollte eine medizinische Rehabilitation immer nach den Vorgaben der behandelnden Fachperson erfolgen.": "DynoForce lets you measure force as you gradually increase the load. Feedback can be useful at low loads and as you progress. DynoForce is not a medical device. Always follow your treating professional’s instructions for rehabilitation.",
    "Kann ich DynoForce als Sicherungs-, Hebe- oder Lastmessgerät verwenden?": "Can I use DynoForce for fall protection, lifting or safety-critical load measurement?",
    "Nein. Die DynoForce Devices sind für Sport, Training und Leistungsmessung vorgesehen. Sie sind keine persönliche Schutzausrüstung, kein Hebezeug und keine Sicherheitskomponente. Verwende sie deshalb niemals für Absturzsicherung, Rettung, sicherheitskritische Lasten oder andere Anwendungen, bei denen ein Messfehler Personen oder Material gefährden könnte.": "No. DynoForce devices are for sport, training and performance measurement. They are not personal protective equipment, lifting gear or safety components. Never use them for fall protection, rescue, safety-critical loads or applications where a measurement error could endanger people or property.",
    "Wo kann ich DynoForce kaufen?": "Where can I buy DynoForce products?",
    "DynoForce Produkte und verfügbares Zubehör findest du im offiziellen": "Find devices and available accessories in the official",
    "DynoForce Shop": "DynoForce shop",
    ". Dort siehst du die aktuell verfügbaren Devices, Varianten und Zubehörteile.": ". Check the shop for current models, variants and accessories.",
    "Wo finde ich CAD-Dateien, STL-Dateien und weitere Downloads?": "Where can I find CAD files, STL files and other downloads?",
    "Technische Downloads zu Griffen und Attachments findest du unter": "For technical downloads for grips and attachments, visit",
    ". Dort stellen wir CAD-Dateien, STL-Dateien und weitere Informationen für kompatible beziehungsweise selbst entwickelte Lösungen bereit.": ". You’ll find CAD files, STL files and information about compatible attachments.",
    "Wo finde ich Bedienungsanleitungen und technische Informationen?": "Where can I find manuals and technical information?",
    "Ausführliche Informationen zur Einrichtung, Bedienung, Sicherheit und Fehlerbehebung findest du im": "For setup, operation, safety and troubleshooting, see the",
    "und in den produktspezifischen Anleitungen. Die FAQ auf dieser Seite beantwortet bewusst die häufigsten Fragen; für technische Details ist das Wiki die zentrale Anlaufstelle.": "and the product manuals. This FAQ covers common questions.",
    "Was mache ich, wenn meine Frage hier nicht beantwortet wird?": "What if my question isn’t answered here?",
    "Wenn du im FAQ, Wiki oder in der Bedienungsanleitung keine passende Antwort findest, kannst du uns direkt kontaktieren. Beschreibe am besten kurz, welches Device du verwendest und worum es geht, damit wir deine Frage möglichst gezielt beantworten können.": "If the FAQ, Wiki and manual don’t cover your question, contact us directly.",
    "Deine Frage ist nicht dabei?": "Still have a question?",
    "Im Wiki findest du die technischen Details. Bei einer individuellen Frage helfen wir dir direkt weiter.": "Visit the Wiki for technical details or contact us for help with your setup.",
    "Wiki öffnen": "Open Wiki",
    "Kontakt": "Contact",
    "Bereit für messbares Training?": "Ready to measure your progress?",
    "Entdecke das DynoForce System und finde die passende Lösung für Finger-, Zug- und Krafttraining – klar, fokussiert und ohne unnötige Ablenkung.": "Explore DynoForce and choose a device for finger strength, pulling or pushing exercises.",
    "Kontakt aufnehmen": "Get in touch",
    "Mehr über DynoForce": "About DynoForce",
    "Abstrakte DynoForce Hero-Grafik mit Hand und steigenden Balken": "DynoForce illustration of a hand and rising bars",
    "Zur DynoGrip Produktseite": "View DynoGrip",
    "DynoGrip Griffmodul aus faserverstaerktem technischem Kunststoff": "DynoGrip grip module made of fibre-reinforced engineering plastic",
    "Zur DynoPull Produktseite": "View DynoPull",
    "DynoPull Messmodul in Schwarz": "Black DynoPull measurement module",
    "DynoForce App Live-Ansicht mit Kraftwert und Graph": "DynoForce live force reading and graph",
    "Trainingsübersicht mit verschiedenen Trainingsmodi": "Training overview with different modes",
    "Spieleübersicht in der DynoForce App": "Games in the DynoForce app",
    "Wochenansicht der DynoForce App mit Terminen und Wochenziel": "Weekly schedule and goal in the DynoForce app",
    "DynoForce Web-Dashboard mit Kennzahlen, Streak und Trainingstrend": "Web dashboard showing key metrics, streak and training trends",
    "DynoForce verbindet DynoGrip und DynoPull mit App und Web: Live-Kraftmessung, Trainingsmodi, Spiele und langfristige Auswertung.": "DynoForce connects DynoGrip and DynoPull to the mobile and web apps for live force readings, training, games and long-term analysis.",
    "DynoForce — Präzise Kraftmessung für fokussiertes Training": "DynoForce | Precision force measurement for focused training",
    "Zwei Haupt-Devices. Ein gemeinsames System.": "Two devices. One system.",
    "DynoGrip und DynoPull decken unterschiedliche Trainings- und Messanwendungen ab, arbeiten aber innerhalb derselben DynoForce Plattform. So findest du genau das Device, das zu deinem Einsatz passt.": "DynoGrip and DynoPull support different types of training and force measurement. Both work with the same app.",
    "Das direkt nutzbare All-in-one-Device.": "An all-in-one device, ready to use.",
    "DynoGrip ist für alle gedacht, die ohne zusätzliches Zubehör trainieren und messen möchten. Mehrere Griffmulden mit unterschiedlichen Grifftiefen ermöglichen gezieltes Fingertraining. Gleichzeitig kann das Device auch für Druck- und Zuganwendungen mit einer oder zwei Händen verwendet werden.": "Train straight away with DynoGrip. Built-in grips let you vary finger load and measure pulling and pushing forces without extra equipment.",
    "Direkt einsatzbereit ohne zusätzliches Gear": "Ready to use without extra gear",
    "Mehrere Griffmulden für unterschiedliche Fingerbelastungen": "Multiple grip positions for different finger loads",
    "Misst Zug und Druck in einem Device": "Measure push and pull forces with one device",
    "Geeignet für Fingerkraft, Griffkraft und allgemeines Krafttraining": "For finger strength, grip strength and general strength training",
    "Zu DynoGrip": "View DynoGrip",
    "Das modulare Device für präzise Zugkraft.": "A modular device for precise pull measurements.",
    "DynoPull ist die flexible Lösung für Zugkrafttraining mit Griffen, Ringen, Seilen und weiteren Attachments. Das Device wird in ein Setup integriert und eignet sich für stationäre sowie mobile Anwendungen. Mit Schlaufe, Karabiner oder Fixpunkt entstehen vielseitige Trainings- und Messmöglichkeiten auch unterwegs.": "Use DynoPull for pulling exercises with grips, rings, ropes and other attachments. Its compact design makes it easy to take with you.",
    "Nutzbar mit Griffen, Ringen, Seilen und weiteren Attachments": "Compatible with grips, rings, ropes and other attachments",
    "Extrem leicht, platzsparend und einfach transportierbar": "Lightweight, compact and easy to carry",
    "Präzise Zugkraftmessung für Training, Tests und Fortschrittskontrolle": "Measure pulling force during training and tests, and track progress",
    "Basis für ein flexibles und erweiterbares Trainingssystem": "Build a training setup you can expand over time",
    "Zu DynoPull": "View DynoPull",
    "Welches Device passt zu dir?": "Which device is right for you?",
    "DynoGrip ist die direkt nutzbare All-in-one-Lösung für Finger-, Griffkraft-, Zug- und Drucktraining. DynoPull ist das flexible Zugkraft-System für Attachments, Fixpunkte und mobile Setups. Beide Geräte verbinden präzise Kraftmessung mit intelligenter Software und klarer Trainingsauswertung.": "Choose DynoGrip for an all-in-one device for finger, grip, push and pull training. Choose DynoPull for pulling exercises with your own attachments.",
    "DynoPull Messmodul in schwarzer Ausführung": "Black DynoPull measurement module",
    "Übersicht der DynoForce Haupt-Devices: DynoGrip und DynoPull mit Key Features und direktem Einstieg.": "Compare DynoGrip and DynoPull, explore key features and choose a device.",
    "Produkte — DynoForce": "Products | DynoForce",
    "Die DynoForce App": "The DynoForce app",
    "Live-Feedback, Training und Auswertung in einer App.": "Live feedback, training and analysis in one app.",
    "Die DynoForce App verbindet direkte Rückmeldung, strukturierte Trainingsabläufe, motivierende Games und langfristige Auswertung in einer Plattform. Sie funktioniert offline ohne Account und kann optional mit Online-Funktionen wie Backups, Web-Dashboard und Ranglisten erweitert werden.": "Get live feedback, follow structured workouts, play games and track your progress. Train offline without an account or sign in for backups, the web dashboard and leaderboards.",
    "Erlebe DynoGrip und die App in Aktion.": "See DynoGrip and the app in action.",
    "Dein Browser unterstützt die Videowiedergabe nicht.": "Your browser does not support video playback.",
    "Video herunterladen": "Download video",
    "Direkte Rückmeldung und strukturierte Trainingssteuerung.": "Live feedback and guided workouts.",
    "Die App trennt bewusst zwischen Live-Ansicht für direkte Rückmeldung, strukturierten Trainingsbereichen für wiederholbare Abläufe und geführten Einheiten mit klaren Zielvorgaben.": "Check your force in real time or follow a repeatable workout with clear targets.",
    "Umfassende Auswertung": "Session summary",
    "Nach dem Training werden alle Key Points (bestes Ergebnis, Durchschnitt, Max RFD etc.) zentral auf einem Status-Screen dargestellt, um den Fortschritt präzise zu analysieren und zu verfolgen.": "See your best result, average and peak rate of force development (RFD) together after each session.",
    "Live-Feedback in Echtzeit": "Live feedback",
    "Aktuelle Kraft, Peak pro Versuch und Kraftverlauf werden direkt sichtbar. Die Live-Ansicht dient vor allem der unmittelbaren Rückmeldung bei Nutzung, Tests und einzelnen Versuchen.": "See your current force, the peak for each attempt and a live graph as you train.",
    "Trainingsbereich": "Training modes",
    "Ausdauer, Intervall, Integral, Wiederholungen und Max-Test helfen dabei, Training gezielt und strukturiert aufzubauen. Für das eigentliche Training steht ein eigener Bereich mit wiederholbaren Abläufen bereit.": "Choose endurance, intervals, force integral, repetitions or a peak force test. Repeat a workout to compare results.",
    "Geführte Einheiten": "Guided sessions",
    "Klare Zielvorgaben, Countdown, Sets und Zielkraft machen auch längere Einheiten gut steuerbar und nachvollziehbar.": "Follow the countdown, sets and force targets throughout your session.",
    "Gamification mit echtem Trainingsbezug.": "Play with grip strength.",
    "Die Spiele sorgen nicht nur für Abwechslung, sondern bleiben direkt an reale Kraftsteuerung gekoppelt. So entstehen spielerische Anwendungen, die Motivation und Training sinnvoll verbinden.": "Control the action by changing how much force you apply.",
    "Spieleübersicht": "Choose a game",
    "Der Games-Bereich ist ein fester Bestandteil der App und erweitert die Plattform um motivierende, interaktive Trainingsformen.": "Explore games that turn force control into a challenge.",
    "Direkte Kraftsteuerung": "Force controls",
    "Im Spiel bleibt die reale Kraftsteuerung spürbar. Kraft, Zeit und Rang werden sichtbar und machen den Zusammenhang zwischen Spiel und echter Leistung direkt erlebbar.": "Adjust your force as you play and keep an eye on your time and rank.",
    "Kalenderansicht": "Calendar view",
    "Wechsle zwischen Woche und Monat. Ein Häkchen zeigt dir, welche Termine du schon abgeschlossen hast.": "Switch between week and month. A checkmark shows which sessions you’ve completed.",
    "Direkt aus dem Ordner starten": "Start a workout from a folder",
    "Öffne den heutigen Termin und tippe auf das Workout, mit dem du beginnen möchtest. Du bestimmst die Reihenfolge.": "Open today’s appointment and tap the workout you want to start with. You choose the order.",
    "Persönliches Dashboard": "Personal dashboard",
    "Das Dashboard zeigt Kennzahlen, Fortschritt und Trainingsverlauf in einer langfristigen Perspektive.": "Track your key metrics, achievements and training history over time.",
    "Analyse Studio entdecken →": "Explore Analytics Studio →",
    "Optionale Online-Funktionen": "Optional online features",
    "Wer möchte, kann die Plattform um Web-Auswertung, Ranglisten und weitere Online-Funktionen ergänzen.": "Use the web app to analyse your results, check leaderboards and explore other online tools.",
    "Weitere Web-Funktionen →": "More web features →",
    "Download und App-Zugänge": "Downloads and app access",
    "DynoForce im Apple App Store öffnen": "Open DynoForce in the Apple App Store",
    "DynoForce bei Google Play öffnen": "Open DynoForce on Google Play",
    "Live-Ansicht der DynoForce App mit aktueller Kraft und Verlauf": "Live force reading and history in the DynoForce app",
    "Trainingsbereich der DynoForce App mit verschiedenen Trainingsmodi": "Training modes in the DynoForce app",
    "Games-Bereich mit SkyBounce, Bridge Run, Feather Fury und Hungry Chameleon": "Games including SkyBounce, Bridge Run, Feather Fury and Hungry Chameleon",
    "Geplante Workouts und Wochenziel im Kalender": "Scheduled workouts and weekly goal in Calendar",
    "Blockeditor": "Block editor",
    "DynoGrip – Level up: Video mit Spielton": "DynoGrip – Level up. Video with game audio",
    "Status Screen nach dem Training, der Key Points wie Bestes Ergebnis, Durchschnitt und Max RFD darstellt": "Session summary showing best result, average and peak rate of force development",
    "Live-Ansicht mit aktueller Kraft, Peak und Kraftgraph": "Live view with current force, peak force and graph",
    "Trainingsbereich mit Auswahl von Trainingsmodi wie Ausdauer, Intervall, Integral und Max Test": "Training modes including endurance, intervals, force integral and peak force tests",
    "Intervallscreen mit Countdown, Sets und Zielkraft": "Interval countdown, sets and target force",
    "Spieleübersicht der DynoForce App mit SkyBounce, Bridge Run, Feather Fury und Hungry Chameleon": "DynoForce games including SkyBounce, Bridge Run, Feather Fury and Hungry Chameleon",
    "Spielansicht mit direkter Kraftsteuerung und eingeblendeten Leistungswerten": "Game controlled by force with live performance data",
    "Geöffneter Trainingsordner mit fünf einzeln startbaren Workouts": "A folder with five workouts you can start individually",
    "Persönliches Dashboard mit Kennzahlen, Erfolgen und Trainingsverlauf": "Personal dashboard with metrics, achievements and training history",
    "Web-Dashboard mit Ranglisten und Vergleichsansichten": "Web dashboard with leaderboards and comparisons",
    "Die DynoForce App für iOS, Android und Web verbindet Live-Feedback, strukturierte Trainingsabläufe, Games und langfristige Auswertung in einer Plattform.": "The DynoForce app for iOS, Android and the web combines live feedback, structured training, games and long-term analysis.",
    "DynoForce App — Live-Feedback, Training, Games und Auswertung": "DynoForce app | Live feedback, training, games and analysis",
    "Das direkt nutzbare Kraftmessgerät für Finger-, Zug- und Drucktraining.": "Measure finger strength, pulling force and pushing force right out of the box.",
    "DynoGrip ist das kompakte All-in-one-Device für messbares Fingertraining, Griffkraft, Zug- und Druckanwendungen. Es ist vollständig in die DynoForce App integriert und so gedacht, dass es spontan, regelmässig und ohne zusätzliches Setup genutzt werden kann.": "DynoGrip is a compact, all-in-one device for finger training, grip strength, pushing and pulling. It works with the DynoForce app and needs no extra setup, so you can train whenever you have a few minutes.",
    "Interesse an DynoGrip": "Enquire about DynoGrip",
    "Mit der App ansehen": "Explore the app",
    "Manual ansehen": "Read the manual",
    "DynoGrip im Video.": "Watch DynoGrip in action.",
    "Fertigung & Material": "Manufacturing and materials",
    "Lokal gefertigt": "Made locally",
    "Lokal gefertigt im professionellen 3D-Druck aus faserverstärktem technischem Kunststoff. Das Verfahren ermöglicht robuste Bauteile, kurze Produktionswege und die laufende Weiterentwicklung des modularen Systems.": "We 3D print DynoGrip locally using fibre-reinforced engineering plastic. This gives us durable parts, short supply routes and the flexibility to keep improving the modular design.",
    "9 Farben. Ein DynoGrip.": "Nine colours. One DynoGrip.",
    "Dein Training. Deine Farbe.": "Your training. Your colour.",
    "Wähle den DynoGrip, der zu dir passt. Technik und Präzision bleiben gleich — nur der Charakter wechselt.": "Choose the DynoGrip that suits you. Every colour offers the same technology and precision.",
    "Aktuelle Farbe": "Current colour",
    "Farbe anklicken und DynoGrip entdecken.": "Select a colour to see it on DynoGrip.",
    "DynoGrip im Shop ansehen": "View DynoGrip in the shop",
    "Ein Device, viele Einsatzmöglichkeiten.": "One device, many ways to train.",
    "DynoGrip ist nicht nur ein einzelner Griff, sondern eine vielseitige Trainings- und Messplattform. Mehrere Griffmulden mit unterschiedlichen Grifftiefen, die Möglichkeit für Zug- und Druckmessung sowie die direkte App-Anbindung machen DynoGrip zu einer kompakten Lösung für unterschiedlichste Trainingsformen.": "DynoGrip combines several grip depths with push and pull measurements and a direct connection to the app. You can use the same compact device for a wide range of exercises and tests.",
    "Direkt nutzbar": "Ready to use",
    "Kein zusätzliches Zubehör nötig. DynoGrip kann spontan eingesetzt werden und ist sofort bereit für Training, Tests und kurze Sessions.": "Pick up DynoGrip and start a workout, test or quick session without any extra accessories.",
    "Zug- und Druckmessung": "Pull and push measurements",
    "DynoGrip misst nicht nur Zugkräfte, sondern auch Druckkräfte. Dadurch werden deutlich mehr Übungen und Einsatzszenarien möglich.": "DynoGrip measures force in both directions, giving you a wider choice of exercises.",
    "Direkte Rückmeldung": "Instant feedback",
    "In Verbindung mit der App werden aktuelle Kraft, Peak und Verlauf sofort sichtbar. Das macht Belastung nachvollziehbar statt nur gefühlt.": "The app shows your current force, peak force and force curve so you can see how your effort changes.",
    "Push & Pull mit DynoGrip": "Push and pull with DynoGrip",
    "Eine Plattform für Zug- und Druckkraft im selben Setup.": "Measure both directions with the same setup.",
    "Mit DynoGrip kannst du je nach Übung sowohl Pull- als auch Push-Bewegungen messen und trainieren. Das macht den Wechsel zwischen Fingerzug, klassischen Zugmustern und druckorientierten Anwendungen einfach und schnell. In Kombination mit der App bekommst du bei beiden Bewegungsrichtungen direkt vergleichbare Werte für Kraft, Peak und Verlauf.": "Switch between pulling and pushing exercises with DynoGrip and compare the force you generate in each direction.",
    "Push- und Pull-Training mit einem Device": "Train pushing and pulling with one device",
    "Direkt vergleichbare Messwerte pro Bewegungsrichtung": "Compare readings for each direction",
    "Schneller Wechsel zwischen Übungen ohne Umbau": "Switch exercises without changing your setup",
    "Ideal für Reha, Prävention und Performance": "Designed for rehabilitation, prevention and performance training",
    "Live-Ansicht und Training": "Live view and training",
    "Direkte Rückmeldung und strukturierte Trainingsabläufe.": "Instant feedback and structured workouts.",
    "Die Live-Ansicht ist nicht in erster Linie für das eigentliche Training gedacht, sondern für direkte Rückmeldung während der Nutzung. Sie zeigt aktuelle Kraft in Echtzeit, Peak-Werte und den Kraftverlauf. Dadurch werden einzelne Versuche, spontane Tests und die unmittelbare Belastung sichtbar und nachvollziehbar. Für das effektive Training gibt es zusätzlich einen eigenen Trainingsbereich in der App, in dem Übungen und komplette Abläufe mit einem Blockeditor individuell zusammengestellt werden können.": "Live view shows your current force, peak values and force curve in real time. Use it to check a single attempt or run a quick test. For guided training, open the training section and use the block editor to build individual exercises or entire workouts.",
    "Aktuelle Kraft in Echtzeit": "Current force in real time",
    "Peak pro Versuch": "Peak force per attempt",
    "Kraftverlauf als Zeitdiagramm": "Force plotted over time",
    "Eigener Trainingsbereich mit Blockeditor": "Dedicated training section with a block editor",
    "Attachment-System": "Attachment system",
    "Mehr als nur eine feste Form.": "Change your grip.",
    "Über ein intelligentes Attachment-System lassen sich verschiedene Aufsätze direkt am Gerät befestigen. Dadurch können nicht nur unterschiedliche Griffgeometrien verwendet werden, sondern auch externe Komponenten wie Seile, Schlaufen, eine Öse oder Spezialadapter angeschlossen werden. So lässt sich DynoGrip je nach Anwendung für unterschiedliche Trainingsformen erweitern — von direkter Nutzung in der Hand bis zu Zuganwendungen mit Fixpunkt oder anderen Setups.": "Fit different attachments directly to DynoGrip to adapt it to your exercises.",
    "Unterschiedliche Griffgeometrien": "Different grip shapes",
    "Seile, Schlaufen und Öse": "Ropes, straps and an eyelet",
    "Adapter für externe Trainingsgeräte": "Adapters for other training equipment",
    "Individuelle oder selbst entwickelte Attachments": "Custom attachments, including your own designs",
    "Training und Anwendung": "Training and use",
    "Direkt nutzbar und vielseitig erweiterbar.": "Ready to use and easy to expand.",
    "DynoGrip kann direkt in die Hand genommen und ohne grossen Aufbau verwendet werden. Gleichzeitig lässt sich das Device über Attachments an unterschiedliche Anwendungen anpassen. In Verbindung mit der App und dem separaten Trainingsbereich entstehen so sowohl spontane Messungen als auch strukturierte Trainingsabläufe für Finger-, Zug- und Drucktraining.": "Pick up DynoGrip and get started with minimal setup. Add attachments as your training needs change.",
    "Fingerkrafttraining mit direkter Kraftmessung": "Measure force as you train your fingers",
    "Zug- und Druckanwendungen in einem Device": "Push and pull exercises with one device",
    "Spontane Tests und kurze Sessions ohne grosses Setup": "Quick tests and short sessions with minimal setup",
    "Strukturierte Trainingsabläufe mit App-Unterstützung": "Structured workouts guided by the app",
    "Flexibel erweiterbar je nach Einsatzbereich": "Choose attachments to suit your training",
    "Reha, Prävention und Performance": "Rehabilitation, prevention and performance",
    "Breite Einsatzmöglichkeiten.": "Ways to use DynoGrip.",
    "Reha nach Verletzungen": "Rehabilitation after injury",
    "Langsamer, kontrollierter Belastungsaufbau": "Gradual, controlled increases in load",
    "Korrektur von Kraftasymmetrien": "Work on strength imbalances",
    "Präventives Training zur Verletzungsvermeidung": "Preventive training to reduce injury risk",
    "Messbares Performance-Training": "Track performance with measurable results",
    "DynoGrip ist kein Medizinprodukt, sondern ein Performance-Tool mit sehr breiter Einsatzspanne.": "DynoGrip is a performance training tool. It is not a medical device.",
    "Technische Basis": "Technical specifications",
    "Hardware und Systemgedanke.": "Hardware and connectivity.",
    "24Bit ADC für hohe Auflösung": "High-resolution 24-bit ADC",
    "Messbereich 0–100 kg für kontrollierte Handheld-Anwendung": "Measurement range of 0–100 kg for controlled handheld use",
    "USB-C Ladeanschluss": "USB-C charging port",
    "Piezo-Speaker": "Piezo speaker",
    "OTA Firmware-Update und Webportal mit Statistiken": "Over-the-air firmware updates and a web portal with statistics",
    "Herstellungsverfahren: Professioneller FDM-3D-Druck": "Professional FDM 3D printing",
    "Material: Faserverstärkter technischer Kunststoff": "Fibre-reinforced engineering plastic",
    "DynoGrip Griffmodul mit mehreren Griffmulden aus faserverstärktem technischem Kunststoff": "DynoGrip module with multiple grip depths in fibre-reinforced engineering plastic",
    "DynoGrip Produktvideo": "DynoGrip product video",
    "DynoGrip Farbe wählen": "Choose a DynoGrip colour",
    "Crux Black auswählen": "Select Crux Black",
    "Chalk White auswählen": "Select Chalk White",
    "Granite Grey auswählen": "Select Granite Grey",
    "Alpine Blue auswählen": "Select Alpine Blue",
    "Basecamp Green auswählen": "Select Basecamp Green",
    "Highball Orange auswählen": "Select Highball Orange",
    "Flash Red auswählen": "Select Flash Red",
    "Send Lime auswählen": "Select Send Lime",
    "Glacier Teal auswählen": "Select Glacier Teal",
    "DynoGrip Push- und Pull-Anwendung mit zwei Trainingsrichtungen": "DynoGrip used for push and pull exercises",
    "Live-Ansicht der DynoForce App mit aktueller Kraft, Peak und Kraftgraph": "DynoForce live view showing current force, peak force and the force curve",
    "DynoGrip ist das DynoForce Device für Finger-, Zug- und Drucktraining mit direkter Rückmeldung, Attachments, Blockeditor und App-Anbindung.": "DynoGrip measures finger strength and push and pull forces. Explore live feedback, attachments and the DynoForce workout editor.",
    "DynoGrip — Kraftmessgerät für Finger-, Zug- und Drucktraining": "DynoGrip | Finger strength, push and pull force measurement",
    "Präzise Zugkraft in einem leichten und portablen Format.": "Precise pull measurements in a lightweight, portable device.",
    "DynoPull ist das leichte und platzsparende DynoForce Device für präzise Zugkraftmessung in flexiblen Setups. Es lässt sich mit Griffen, Seilen, Ringen und weiteren Attachments kombinieren und eignet sich sowohl für Fixpunkte als auch für mobile Anwendungen unterwegs.": "DynoPull measures pulling force in a range of training setups. Its compact design makes it easy to carry and combine with different attachments.",
    "Interesse an DynoPull": "Enquire about DynoPull",
    "Klare Aufgabe, flexibles System.": "One purpose, many setups.",
    "DynoPull ist für Situationen gedacht, in denen Zugkraft präzise gemessen, direkt sichtbar gemacht und über Zeit sinnvoll ausgewertet werden soll. Gleichzeitig bleibt das Device leicht, portabel und flexibel genug für unterschiedlichste Anwendungen.": "Measure pulling force precisely, see your results instantly and track changes over time.",
    "Extrem leicht und portabel": "Lightweight and portable",
    "DynoPull ist kompakt, platzsparend und einfach transportierbar. Dadurch eignet es sich auch für mobile Trainings- und Testsetups.": "DynoPull takes up little space, making it easy to take your training and testing setup on the road.",
    "Präzise Zugkraftmessung": "Precise pull measurements",
    "In Verbindung mit der App werden reale Zugwerte direkt sichtbar. So wird aus einer Belastung eine nachvollziehbare Messung.": "The app displays pulling force as you train so you can see exactly how much force you apply.",
    "Modular erweiterbar": "Modular design",
    "DynoPull kann mit Griffen, Seilen, Ringen und weiteren Attachments kombiniert werden und passt sich so unterschiedlichen Anwendungen an.": "Combine DynoPull with handles, ropes, rings and other attachments to suit your training.",
    "Outdoor und unterwegs": "Outdoors and on the go",
    "DynoPull ist leicht, mobil und schnell einsatzbereit.": "Lightweight and quick to set up.",
    "Mit dem kompakten Format lässt sich DynoPull unkompliziert in mobile Setups integrieren — draussen am Fels, im Park oder unterwegs im Training. In Kombination mit der App bleiben Messungen auch ausserhalb klassischer Trainingsräume strukturiert, vergleichbar und direkt auswertbar.": "Take DynoPull to the crag, the park or wherever you train. Its compact size makes it easy to fit into a portable setup.",
    "Mobiles Setup für Outdoor und unterwegs": "Train outdoors and on the go",
    "Kompaktes, leichtes Format mit schneller Befestigung": "Compact, lightweight and quick to attach",
    "Direkt messbare Zugkraft auch ausserhalb vom Gym": "Measure pulling force outside the gym",
    "Auswertung in der App mit Peak, Verlauf und Vergleich": "Review peak force, trends and comparisons in the app",
    "Vergleich und Einordnung": "Comparing results",
    "Zugmessung endet nicht beim Zahlenwert.": "What changes from one session to the next?",
    "DynoPull ist nicht nur für den einzelnen Messwert gedacht. In der DynoForce Plattform werden Zugwerte über Sessions, Vergleiche und längere Zeiträume auswertbar. So entsteht aus einzelnen Versuchen ein nachvollziehbarer Verlauf mit echtem Bezug zur eigenen Entwicklung.": "DynoForce lets you compare your DynoPull readings across sessions and track your progress over time.",
    "Vergleichbare Zugwerte über Sessions hinweg": "Compare pulling force across sessions",
    "Einordnung von Leistung und Verlauf": "See how your performance changes",
    "Session- und Leistungsvergleich": "Compare sessions and results",
    "Web-basierte Auswertung über längere Zeiträume": "Review long-term trends on the web",
    "Anwendungen": "Applications",
    "Flexibel einsetzbar in unterschiedlichen Setups.": "Adapt DynoPull to your setup.",
    "Nutzung mit Griffen, Ringen, Seilen und Attachments": "Use handles, rings, ropes and other attachments",
    "Einsatz am Fixpunkt oder in mobilen Setups": "Use a fixed anchor or a portable setup",
    "Zugtests, Training und strukturierte Vergleiche": "Run pull tests, train and compare results",
    "Kompakte Lösung für unterwegs, zuhause oder im Training": "Train at home, at the gym or on the go",
    "Technische Eckdaten": "Technical specifications",
    "Alltagstauglich und systemfähig.": "Built for everyday use with DynoForce.",
    "Messbereich: 0 bis 150 kg": "Measurement range of 0 to 150 kg",
    "Wiederaufladbarer Akku": "Rechargeable battery",
    "OTA Firmware-Updates": "Over-the-air firmware updates",
    "Kompaktes und leichtes Format": "Compact and lightweight",
    "DynoPull Outdoor-Setup für mobile Zugkraftmessung": "Outdoor DynoPull setup for measuring pulling force on the go",
    "Web-Auswertung mit Vergleich, Verlauf und Leistungsübersicht": "Web dashboard showing comparisons, trends and performance",
    "DynoPull ist das leichte, platzsparende und modulare DynoForce Device für präzise Zugkraftmessung mit Griffen, Seilen, Ringen und flexiblen Setups.": "DynoPull is a lightweight, modular DynoForce device for measuring pulling force with handles, ropes and other attachments.",
    "DynoPull — Leichtes, modulares Device für präzise Zugkraftmessung": "DynoPull | Lightweight, modular pull force measurement",
    "Über mich": "About me",
    "Technik, Training und die Motivation, Dinge besser zu machen.": "Engineering, training and the drive to improve.",
    "Seit 2006 arbeite ich in der Sensorikbranche und bin seit über einem Jahrzehnt in der Forschung und Entwicklung tätig. Die Kombination aus Technik, Problemlösung und der Entwicklung neuer Ideen fasziniert mich bis heute.": "I’ve worked in the sensor industry since 2006 and spent more than a decade in research and development. I still love the mix of engineering, problem-solving and trying out new ideas.",
    "Dynoforce entstand nicht aus einem Businessplan, sondern aus einem persönlichen Bedürfnis. Im Alltag fehlte mir eine einfache Möglichkeit, regelmässig und ohne grossen Aufwand zu trainieren. Die Idee entstand aus dem Wunsch, Training einfacher und spontaner in den Alltag integrieren zu können — unabhängig davon, ob gerade ein Hangboard verfügbar ist oder nicht.": "DynoForce started with a problem I had in my own training. I wanted a simple way to train regularly, whenever I had a spare moment, whether or not there was a hangboard nearby.",
    "So entstand der DynoGrip — ein kompaktes Trainingsgerät, das jederzeit am Arbeitsplatz oder zu Hause genutzt werden kann, ohne Vorbereitung oder zusätzliches Equipment. Ziel war es, Training einfacher zugänglich zu machen und besser in den Alltag zu integrieren.": "That’s how DynoGrip came about. I wanted a compact device I could pick up at work or at home, with no preparation or extra equipment. That made it much easier to fit training into my day.",
    "Mit dem DynoPull entstand später eine mobile Lösung für unterwegs. Leicht, kompakt und flexibel einsetzbar eignet er sich ideal zum Aufwärmen vor dem Bouldern oder Klettern, aber auch für strukturiertes Krafttraining mit nachvollziehbarem Fortschritt und individuell erstellbaren Trainingsprogrammen.": "Later, I developed DynoPull for training on the go. It’s light and compact enough to take along for a warm-up before bouldering or climbing. You can also build your own strength workouts and track your progress.",
    "Durch meine Erfahrung in den Bereichen Sensorik, Mechanik und Embedded Systems lege ich grossen Wert auf präzise Messung, robuste Hardware und intuitive Nutzung. Für mich ist Dynoforce nicht einfach nur ein Produkt, sondern die Verbindung aus persönlicher Leidenschaft, technischer Entwicklung und dem Anspruch, sinnvolle Lösungen zu schaffen, die im echten Alltag funktionieren.": "My background in sensing technology, mechanics and embedded systems has taught me to value accurate measurements, robust hardware and intuitive controls. DynoForce brings together my love of training and engineering so I can build tools that work in everyday life.",
    "Technik, Training und die Motivation, Dinge besser zu machen – die persönliche Geschichte hinter DynoForce, DynoGrip und DynoPull.": "The story behind DynoForce, DynoGrip and DynoPull, from everyday training to engineering.",
    "Über mich | DynoForce": "About me | DynoForce",
    "Kontakt — DynoForce": "Contact | DynoForce",
    "DynoGrip Bedienungsanleitung mit Spezifikationen, Bedienung, Pflege, Sicherheit und Support.": "DynoGrip user manual with specifications, instructions, care, safety and support.",
    "DynoGrip Bedienungsanleitung": "DynoGrip user manual"
  };

  async function applyAutoPageTranslation(lang) {
    const runId = ++activeTranslationRun;
    const textNodes = collectTranslatableTextNodes();
    const attributes = collectTranslatableAttributes();
    const titleElement = document.querySelector("title:not([data-i18n])");
    const originalTitle = titleElement ? titleElement.textContent?.trim() : "";
    if (titleElement && originalTitle && !titleElement.__originalText) {
      titleElement.__originalText = originalTitle;
    }

    if (lang === DEFAULT_LANG) {
      textNodes.forEach((node) => {
        if (node.__originalText) node.nodeValue = node.__originalText;
      });
      attributes.forEach(({ node, attr }) => {
        const original = node.__originalAttrs?.[attr];
        if (original) node.setAttribute(attr, original);
      });
      if (titleElement?.__originalText) {
        titleElement.textContent = titleElement.__originalText;
      }
      return;
    }

    if (lang === "en") {
      const english = text => {
        const key = text.trim().replace(/\s+/g, " ");
        return window.plannerEnglish?.[key] ?? englishCopy[key] ?? text;
      };
      for (const node of textNodes) {
        const original = node.__originalText;
        node.nodeValue = original.replace(original.trim(), () => english(original.trim()));
      }
      for (const { node, attr, text } of attributes) node.setAttribute(attr, english(text));
      if (titleElement?.__originalText) titleElement.textContent = english(titleElement.__originalText);
      return;
    }
    await warmTranslationCache([
      ...textNodes.map((node) => node.__originalText),
      ...attributes.map((item) => item.text),
      titleElement?.__originalText || ""
    ], lang);

    if (runId !== activeTranslationRun) return;

    for (const node of textNodes) {
      const translated = await translateText(node.__originalText, lang);
      if (runId !== activeTranslationRun) return;
      const current = node.nodeValue;
      const leading = current.match(/^\s*/)?.[0] || "";
      const trailing = current.match(/\s*$/)?.[0] || "";
      node.nodeValue = `${leading}${translated}${trailing}`;
    }

    for (const { node, attr, text } of attributes) {
      const translated = await translateText(text, lang);
      if (runId !== activeTranslationRun) return;
      node.setAttribute(attr, translated);
    }

    if (titleElement?.__originalText) {
      const translatedTitle = await translateText(titleElement.__originalText, lang);
      if (runId !== activeTranslationRun) return;
      titleElement.textContent = translatedTitle;
    }
  }

  function buildManualToc(activeSection) {
    const tocLinks = document.querySelector(".manual-toc-links");
    if (!tocLinks || !activeSection) return;

    tocLinks.innerHTML = "";
    activeSection.querySelectorAll("h3").forEach((heading, index) => {
      if (!heading.id) {
        const sectionLang = activeSection.getAttribute("data-manual-lang") || DEFAULT_LANG;
        heading.id = `manual-${sectionLang}-section-${index + 1}`;
      }

      const link = document.createElement("a");
      link.href = `#${heading.id}`;
      link.textContent = heading.textContent.trim();
      link.addEventListener("click", (event) => {
        event.preventDefault();
        heading.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", `#${heading.id}`);
      });
      tocLinks.appendChild(link);
    });
  }

  function applyManualLanguage(lang) {
    const manualSections = document.querySelectorAll("[data-manual-lang]");
    if (!manualSections.length) return;

    let activeSection = null;
    manualSections.forEach((section) => {
      const isActive = section.getAttribute("data-manual-lang") === lang;
      section.hidden = !isActive;
      section.setAttribute("aria-hidden", String(!isActive));
      if (isActive) activeSection = section;
    });

    buildManualToc(activeSection);
  }

  function createLanguageSelector(activeLang) {
    const nav = document.querySelector(".nav");
    if (!nav) return;

    const navActions = document.createElement("div");
    navActions.className = "nav-actions";

    const shopLink = document.createElement("a");
    shopLink.className = "shop-link";
    shopLink.href = "https://shop.dynoforce.ch/shop/";
    shopLink.target = "_blank";
    shopLink.rel = "noopener noreferrer";
    shopLink.setAttribute("data-i18n", "nav.shop");
    shopLink.textContent = "Shop";

    const wrapper = document.createElement("div");
    wrapper.className = "lang-switcher";

    const label = document.createElement("label");
    label.className = "lang-label";
    label.setAttribute("for", "language-select");
    label.setAttribute("data-i18n", "lang.label");

    const select = document.createElement("select");
    select.id = "language-select";
    select.className = "lang-select";

    const options = [
      { code: "de", label: "Deutsch" },
      { code: "en", label: "English" },
      { code: "fr", label: "Français" },
      { code: "it", label: "Italiano" }
    ];

    options.forEach(({ code, label: text }) => {
      const option = document.createElement("option");
      option.value = code;
      option.textContent = text;
      if (code === activeLang) option.selected = true;
      select.appendChild(option);
    });

    select.addEventListener("change", (event) => {
      const lang = event.target.value;
      localStorage.setItem("dynoforce-lang", lang);
      applyTranslations(lang);
      applyManualLanguage(lang);
      applyAutoPageTranslation(lang);
    });

    wrapper.appendChild(label);
    wrapper.appendChild(select);
    navActions.appendChild(shopLink);
    navActions.appendChild(wrapper);
    nav.appendChild(navActions);
  }


  function getActiveManualLanguage() {
    const activeManual = document.querySelector("[data-manual-lang]:not([hidden])");
    if (activeManual) return activeManual.getAttribute("data-manual-lang") || DEFAULT_LANG;

    const storedLang = localStorage.getItem("dynoforce-lang");
    if (SUPPORTED_LANGS.includes(storedLang)) return storedLang;

    return detectLanguage();
  }

  function pdfEscape(text) {
    return String(text)
      .replace(/\\/g, "\\\\")
      .replace(/\(/g, "\\(")
      .replace(/\)/g, "\\)");
  }

  function normalizePdfText(text) {
    return String(text)
      .replace(/\s+/g, " ")
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\u2026/g, "...")
      .trim();
  }

  function wrapPdfText(text, maxChars) {
    const words = normalizePdfText(text).split(" ").filter(Boolean);
    const lines = [];
    let current = "";

    words.forEach((word) => {
      if (!current) {
        current = word;
        return;
      }
      if (`${current} ${word}`.length > maxChars) {
        lines.push(current);
        current = word;
      } else {
        current = `${current} ${word}`;
      }
    });

    if (current) lines.push(current);
    return lines;
  }

  function collectManualPdfBlocks(article) {
    const blocks = [];
    const languageLabel = article.querySelector(".manual-lang-label")?.textContent || "";
    if (languageLabel) blocks.push({ type: "meta", text: languageLabel });

    article.querySelectorAll("h2, h3, p, li, tr").forEach((node) => {
      if (node.matches("tr")) {
        const cells = Array.from(node.children).map((cell) => normalizePdfText(cell.textContent));
        if (cells.length) blocks.push({ type: "row", text: cells.join(": ") });
        return;
      }

      if (node.closest("tr")) return;

      const text = normalizePdfText(node.textContent);
      if (!text) return;
      const type = node.tagName.toLowerCase();
      blocks.push({ type, text });
    });

    return blocks;
  }

  function createManualPdfBytes(article, lang) {
    const pageWidth = 595.28;
    const pageHeight = 841.89;
    const marginX = 54;
    const topY = 790;
    const bottomY = 56;
    const maxChars = 92;
    const blocks = collectManualPdfBlocks(article);
    const pages = [];
    let commands = [];
    let y = topY;

    function addPage() {
      if (commands.length) {
        commands.push("ET");
        pages.push(commands.join("\n"));
      }
      commands = ["BT", "/F1 10 Tf", "0 g"];
      y = topY;
    }

    function ensureSpace(height) {
      if (y - height < bottomY) addPage();
    }

    function addLine(text, x, size, leading) {
      ensureSpace(leading);
      commands.push(`/F1 ${size} Tf`);
      commands.push(`1 0 0 1 ${x} ${y.toFixed(2)} Tm (${pdfEscape(text)}) Tj`);
      y -= leading;
    }

    addPage();
    addLine("DynoGrip Manual", marginX, 20, 28);
    addLine(`${new Date().toISOString().slice(0, 10)} - ${lang.toUpperCase()}`, marginX, 9, 22);

    blocks.forEach((block) => {
      const isTitle = block.type === "h2";
      const isHeading = block.type === "h3";
      const isList = block.type === "li";
      const isMeta = block.type === "meta";
      const isRow = block.type === "row";
      const fontSize = isTitle ? 16 : isHeading ? 13 : isMeta ? 10 : 9.5;
      const leading = isTitle ? 22 : isHeading ? 18 : 13;
      const indent = isList ? 14 : isRow ? 10 : 0;
      const prefix = isList ? "- " : isRow ? "- " : "";

      if (isTitle || isHeading) y -= 6;
      wrapPdfText(`${prefix}${block.text}`, maxChars - Math.round(indent / 3)).forEach((line, index) => {
        addLine(index > 0 && prefix ? `  ${line}` : line, marginX + indent, fontSize, leading);
      });
      if (!isList && !isRow) y -= 4;
    });

    commands.push("ET");
    pages.push(commands.join("\n"));

    const objects = [];
    objects.push("<< /Type /Catalog /Pages 2 0 R >>");
    objects.push(`<< /Type /Pages /Kids [${pages.map((_, index) => `${index + 4} 0 R`).join(" ")}] /Count ${pages.length} >>`);
    objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");

    pages.forEach((content, index) => {
      const contentObjectNumber = pages.length + 4 + index;
      objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentObjectNumber} 0 R >>`);
    });

    pages.forEach((content) => {
      objects.push(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
    });

    let pdf = "%PDF-1.4\n";
    const offsets = [0];
    objects.forEach((object, index) => {
      offsets.push(pdf.length);
      pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
    });
    const xrefOffset = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    offsets.slice(1).forEach((offset) => {
      pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
    });
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

    return new Uint8Array(Array.from(pdf, (char) => char.charCodeAt(0) & 0xff));
  }

  function downloadManualPdf(lang) {
    applyManualLanguage(lang);
    const article = document.querySelector(`[data-manual-lang="${lang}"]`);
    if (!article) return false;

    const bytes = createManualPdfBytes(article, lang);
    const blob = new Blob([bytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `DynoGrip-Manual-${lang}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    return true;
  }

  function setupManualPdfDownload() {
    document.querySelectorAll("[data-manual-print]").forEach((button) => {
      button.addEventListener("click", () => {
        const lang = getActiveManualLanguage();
        if (!downloadManualPdf(lang)) window.print();
      });
    });
  }

  function setupDynoGripColorPicker() {
    document.querySelectorAll("[data-color-picker]").forEach((picker) => {
      const image = picker.querySelector("[data-color-image]");
      const name = picker.querySelector("[data-color-name]");
      const stage = picker.querySelector("[data-color-stage]");
      const swatches = Array.from(picker.querySelectorAll(".color-swatch"));

      if (!image || !name || !stage || !swatches.length) return;

      swatches.forEach((swatch) => {
        const nextImage = new Image();
        nextImage.src = swatch.dataset.image;

        swatch.addEventListener("click", () => {
          if (swatch.classList.contains("is-active")) return;

          swatches.forEach((button) => {
            const isSelected = button === swatch;
            button.classList.toggle("is-active", isSelected);
            button.setAttribute("aria-pressed", String(isSelected));
          });

          const selectedName = swatch.dataset.name;
          const selectedImage = swatch.dataset.image;
          stage.style.setProperty("--selected-color", swatch.dataset.color);
          name.textContent = selectedName;
          image.classList.add("is-changing");

          window.setTimeout(() => {
            image.src = selectedImage;
            image.alt = `DynoGrip in ${selectedName}`;
            image.onload = () => image.classList.remove("is-changing");
            if (image.complete) image.classList.remove("is-changing");
          }, 140);
        });
      });
    });
  }

  const lang = detectLanguage();
  loadTranslationCache();
  createLanguageSelector(lang);
  setupManualPdfDownload();
  setupDynoGripColorPicker();
  applyTranslations(lang);
  applyManualLanguage(lang);
  applyAutoPageTranslation(lang);

})();
