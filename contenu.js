/* =====================================================================
   CONTENU DU SITE : c'est le seul fichier à modifier pour mettre à jour
   le site. Les textes existent en trois langues : fr (français),
   en (anglais), nl (néerlandais).

   - Un texte entre guillemets "..." se remplace directement.
   - Pour ajouter un élément à une liste [ ... ], copie une ligne { ... }
     (n'oublie pas la virgule entre deux éléments).
   - Une liste vide [] cache automatiquement la section correspondante.
   - Les traductions anglaise et néerlandaise sont à relire par toi.
   ===================================================================== */

window.SITE = {

  /* ---------- Réglages généraux ---------- */
  config: {
    langueParDefaut: "fr",
    email: "weijers.jules@icloud.com",
    liens: {
      LinkedIn:  "https://www.linkedin.com/in/jules-weijers/",
      Instagram: "https://www.instagram.com/jules.weijers/",
      YouTube:   "https://www.youtube.com/@jawprod",
      GitHub:    "https://github.com/julesweijers"
    },
    cv: {   // un CV par langue (fichiers du dossier assets/cv)
      fr: "assets/cv/CV Jules Weijers.pdf",
      en: "assets/cv/CV Jules Weijers english.pdf",
      nl: "assets/cv/CV Jules Weijers english.pdf"
    },
    twitchChaine: "",        // ex. "jawprod" : affiche ta chaîne en direct
    youtubeIdChaine: ""      // ex. "UCxxxxxxxxxxxxxxxxxxxxxx" : affiche toutes tes vidéos
  },

  /* ---------- Projets (le plus récent en premier) ----------
     lien_video : lien YouTube, Vimeo ou Twitch (la vidéo s'affiche dans la page)
     fichier    : vidéo hébergée sur le site (si tu n'as pas de lien)
     lien_site  : bouton « Voir le site »                                      */
  projets: [
    {
      titre: { fr: "Court métrage « Pépite »", en: "Short film “Pépite”", nl: "Korte film “Pépite”" },
      type: { fr: "Vidéo", en: "Video", nl: "Video" },
      description: {
        fr: "Écriture, réalisation et montage. Un court métrage pour raconter une histoire en images.",
        en: "Writing, directing and editing. A short film that tells a story through images.",
        nl: "Scenario, regie en montage. Een korte film die een verhaal in beelden vertelt."
      },
      lien_video: "",
      fichier: "assets/video/court métrage 1.mov"
    },
    {
      titre: { fr: "Site Securi-Vie", en: "Securi-Vie website", nl: "Website Securi-Vie" },
      type: { fr: "Site internet", en: "Website", nl: "Website" },
      description: {
        fr: "Conception et développement du site d'une entreprise.",
        en: "Design and development of a company website.",
        nl: "Ontwerp en ontwikkeling van de website van een bedrijf."
      },
      lien_site: "https://www.securi-vie.fr/"
    }
  ],

  /* ---------- Textes par langue ---------- */
  textes: {

    fr: {
      meta_titre: "Jules Weijers · Vidéo, web et commerce international",
      meta_desc: "Jules Weijers, vidéaste et développeur web en Centre-Val de Loire. Vidéos, sites internet et contenus pour les entreprises, avec une orientation commerce international.",

      nav_services: "Ce que je fais", nav_projets: "Projets", nav_intl: "International",
      nav_scolaire: "Projets scolaires", nav_apropos: "À propos", nav_contact: "Me contacter",

      hero_eyebrow: "Blois · Centre-Val de Loire",
      hero_l1: "Je filme.", hero_l2: "Je monte.", hero_l3: "Je code.",
      hero_lead: "Vidéos, sites internet et contenus pour les entreprises. Je me destine aussi au commerce international, avec un regard sur l'image de marque et la relation client.",
      hero_cta1: "Demander un devis", hero_cta2: "Voir mes projets", hero_cta3: "Télécharger mon CV",
      portrait_alt: "Portrait de Jules Weijers",
      preuves: [
        ["Vidéo + web", "je fais les deux"],
        ["Freelance", "réponse rapide, pas d'intermédiaire"],
        ["Sur place ou à distance", "Blois, Tours, Orléans et partout ailleurs en ligne"]
      ],

      services_eyebrow: "Ce que je fais",
      services_titre: "Quatre façons de travailler ensemble",
      services_intro: "Commerçants, artisans, associations, petites entreprises : on adapte le projet à votre taille et à votre budget.",
      services: [
        { ic: "🎬", t: "Vidéo", d: "Présentation d'entreprise, pub, reportage d'événement, formats courts pour les réseaux. Tournage et montage." },
        { ic: "💻", t: "Site internet", d: "Un site vitrine clair, rapide, qui s'affiche bien sur téléphone. Design, développement, mise en ligne." },
        { ic: "📱", t: "Réseaux sociaux", d: "Des contenus réguliers pour Instagram, TikTok, YouTube ou LinkedIn, avec une ligne éditoriale simple à suivre." },
        { ic: "🎨", t: "Identité visuelle", d: "Logo, couleurs, polices, supports. Une image cohérente entre votre site, vos vidéos et vos publications." }
      ],

      projets_eyebrow: "Projets", projets_titre: "Ce que j'ai déjà fait",
      projets_vide: "De nouveaux projets arrivent bientôt.",
      bouton_site: "Voir le site ↗", bouton_video: "Voir la vidéo ↗",
      photo1_alt: "Photographie de bord de mer",
      photo2_alt: "Photographie, jeu de perspective",
      photo3_alt: "Photographie d'une ruelle étroite à Blois",

      live_eyebrow: "En direct", live_titre: "Retrouvez-moi sur Twitch",
      chaine_eyebrow: "Dernières vidéos", chaine_titre: "Ma chaîne YouTube",

      intl_eyebrow: "Commerce international",
      intl_titre: "Un profil orienté export",
      intl_intro: "Je m'oriente vers le commerce international. Ma pratique de la création digitale m'aide à comprendre comment une marque se présente et se fait comprendre, y compris à l'étranger.",
      intl_points: [
        { t: "Image et communication", d: "Adapter un message et une image de marque à un public étranger : vidéo, site, réseaux sociaux." },
        { t: "Relation client", d: "Écouter, répondre vite, suivre un dossier de bout en bout." },
        { t: "Outils digitaux", d: "Site vitrine, vidéos et présentations : des supports clairs pour prospecter à l'international." }
      ],
      langues_titre: "Langues",
      /* Ajoute tes langues et ton niveau, par exemple : { nom: "Anglais", niveau: "B2" } */
      langues: [],
      parcours_titre: "Parcours",
      /* Ajoute ton parcours, par exemple : { date: "2025", titre: "Intitulé", lieu: "Établissement ou entreprise" } */
      parcours: [],

      scolaire_titre: "Mes projets scolaires passés",
      scolaire_desc: "Benchmark, stratégie, film, développement : les travaux que j'ai réalisés pendant ma formation.",
      scolaire_bouton: "Voir mes projets scolaires ↗",

      methode_eyebrow: "Comment ça se passe", methode_titre: "Simple et sans surprise",
      methode: [
        { t: "On discute", d: "Vous m'expliquez votre activité et ce que vous voulez. Je vous dis honnêtement ce qui est faisable." },
        { t: "Devis clair", d: "Un prix, un délai, ce qui est inclus. Rien de caché." },
        { t: "Je réalise, vous validez", d: "Vous voyez l'avancée à chaque étape. Livraison en fichiers prêts à publier ou site en ligne." }
      ],

      apropos_eyebrow: "À propos", apropos_titre: "Salut, moi c'est Jules",
      apropos_p1: "Je vis près de Blois et je travaille en indépendant sur la vidéo, le web et les contenus. J'ai appris le multimédia, le design et le code, et c'est ce mélange qui fait que je peux gérer un projet de bout en bout.",
      apropos_p2: "Je préfère un projet bien fait et bien expliqué à un jargon qui n'aide personne. Si vous avez une idée, même floue, écrivez-moi.",
      outils: ["Montage vidéo", "Design UI/UX", "Développement web", "Identité visuelle", "Réseaux sociaux"],

      contact_eyebrow: "Contact", contact_titre: "Un projet en tête ?",
      contact_intro: "Quelques lignes suffisent. Je réponds vite avec une première idée et un ordre de prix.",
      f_nom: "Votre nom ou entreprise", f_email: "Votre email",
      f_sujet: "Type de projet (vidéo, site web…)", f_message: "Votre projet en quelques lignes",
      f_envoyer: "Envoyer", f_sujet_defaut: "Demande de contact",
      lien_cv: "CV",
      pied_scolaire: "Mes projets scolaires passés"
    },

    en: {
      meta_titre: "Jules Weijers · Video, web and international trade",
      meta_desc: "Jules Weijers, videographer and web developer based in Centre-Val de Loire, France. Videos, websites and content for businesses, with a focus on international trade.",

      nav_services: "What I do", nav_projets: "Projects", nav_intl: "International",
      nav_scolaire: "School projects", nav_apropos: "About", nav_contact: "Contact me",

      hero_eyebrow: "Blois · Centre-Val de Loire, France",
      hero_l1: "I film.", hero_l2: "I edit.", hero_l3: "I code.",
      hero_lead: "Videos, websites and content for businesses. I'm also heading into international trade, with an eye on brand image and customer relations.",
      hero_cta1: "Get a quote", hero_cta2: "See my projects", hero_cta3: "Download my CV",
      portrait_alt: "Portrait of Jules Weijers",
      preuves: [
        ["Video + web", "I do both"],
        ["Freelance", "quick replies, no middleman"],
        ["On site or remote", "Blois, Tours, Orléans and anywhere else online"]
      ],

      services_eyebrow: "What I do",
      services_titre: "Four ways to work together",
      services_intro: "Shops, craftspeople, associations, small businesses: each project is adapted to your size and budget.",
      services: [
        { ic: "🎬", t: "Video", d: "Company presentations, ads, event coverage, short formats for social media. Shooting and editing." },
        { ic: "💻", t: "Website", d: "A clear, fast showcase site that looks good on a phone. Design, development, launch." },
        { ic: "📱", t: "Social media", d: "Regular content for Instagram, TikTok, YouTube or LinkedIn, with an editorial line that's easy to follow." },
        { ic: "🎨", t: "Visual identity", d: "Logo, colours, fonts, materials. A consistent image across your site, videos and posts." }
      ],

      projets_eyebrow: "Projects", projets_titre: "What I've already done",
      projets_vide: "New projects coming soon.",
      bouton_site: "Visit the site ↗", bouton_video: "Watch the video ↗",
      photo1_alt: "Photograph of the seaside",
      photo2_alt: "Photograph playing with perspective",
      photo3_alt: "Photograph of a narrow alley in Blois",

      live_eyebrow: "Live", live_titre: "Find me on Twitch",
      chaine_eyebrow: "Latest videos", chaine_titre: "My YouTube channel",

      intl_eyebrow: "International trade",
      intl_titre: "An export-oriented profile",
      intl_intro: "I'm moving towards international trade. Working in digital creation helps me understand how a brand presents itself and gets understood, including abroad.",
      intl_points: [
        { t: "Image and communication", d: "Adapting a message and a brand image for a foreign audience: video, website, social media." },
        { t: "Customer relations", d: "Listening, replying quickly, following a file from start to finish." },
        { t: "Digital tools", d: "Showcase site, videos and presentations: clear materials for prospecting abroad." }
      ],
      langues_titre: "Languages",
      langues: [],
      parcours_titre: "Background",
      parcours: [],

      scolaire_titre: "My past school projects",
      scolaire_desc: "Benchmark, strategy, film, development: the work I did during my studies.",
      scolaire_bouton: "See my school projects ↗",

      methode_eyebrow: "How it works", methode_titre: "Simple, no surprises",
      methode: [
        { t: "We talk", d: "You tell me about your business and what you want. I tell you honestly what's doable." },
        { t: "Clear quote", d: "A price, a deadline, what's included. Nothing hidden." },
        { t: "I build, you approve", d: "You see progress at every step. Delivered as ready-to-publish files or a live website." }
      ],

      apropos_eyebrow: "About", apropos_titre: "Hi, I'm Jules",
      apropos_p1: "I live near Blois and work independently on video, web and content. I learned multimedia, design and code, and that mix is what lets me handle a project from start to finish.",
      apropos_p2: "I'd rather deliver something well made and well explained than hide behind jargon. If you have an idea, even a vague one, write to me.",
      outils: ["Video editing", "UI/UX design", "Web development", "Visual identity", "Social media"],

      contact_eyebrow: "Contact", contact_titre: "Got a project in mind?",
      contact_intro: "A few lines are enough. I reply quickly with a first idea and a price range.",
      f_nom: "Your name or company", f_email: "Your email",
      f_sujet: "Type of project (video, website…)", f_message: "Your project in a few lines",
      f_envoyer: "Send", f_sujet_defaut: "Contact request",
      lien_cv: "CV",
      pied_scolaire: "My past school projects"
    },

    nl: {
      meta_titre: "Jules Weijers · Video, web en internationale handel",
      meta_desc: "Jules Weijers, videomaker en webontwikkelaar in Centre-Val de Loire (Frankrijk). Video's, websites en content voor bedrijven, met een focus op internationale handel.",

      nav_services: "Wat ik doe", nav_projets: "Projecten", nav_intl: "Internationaal",
      nav_scolaire: "Schoolprojecten", nav_apropos: "Over mij", nav_contact: "Contact",

      hero_eyebrow: "Blois · Centre-Val de Loire, Frankrijk",
      hero_l1: "Ik film.", hero_l2: "Ik monteer.", hero_l3: "Ik code.",
      hero_lead: "Video's, websites en content voor bedrijven. Ik richt me ook op internationale handel, met oog voor merkbeeld en klantrelaties.",
      hero_cta1: "Offerte aanvragen", hero_cta2: "Mijn projecten", hero_cta3: "Mijn cv downloaden",
      portrait_alt: "Portret van Jules Weijers",
      preuves: [
        ["Video + web", "ik doe beide"],
        ["Freelance", "snel antwoord, geen tussenpersoon"],
        ["Ter plaatse of op afstand", "Blois, Tours, Orléans en overal online"]
      ],

      services_eyebrow: "Wat ik doe",
      services_titre: "Vier manieren om samen te werken",
      services_intro: "Winkeliers, ambachtslui, verenigingen, kleine bedrijven: het project wordt afgestemd op jullie grootte en budget.",
      services: [
        { ic: "🎬", t: "Video", d: "Bedrijfspresentaties, reclame, evenementverslagen, korte formats voor sociale media. Opnames en montage." },
        { ic: "💻", t: "Website", d: "Een duidelijke, snelle etalagesite die goed oogt op een telefoon. Ontwerp, ontwikkeling, livegang." },
        { ic: "📱", t: "Sociale media", d: "Regelmatige content voor Instagram, TikTok, YouTube of LinkedIn, met een eenvoudige redactionele lijn." },
        { ic: "🎨", t: "Visuele identiteit", d: "Logo, kleuren, lettertypes, materialen. Een consistent beeld over je site, video's en posts." }
      ],

      projets_eyebrow: "Projecten", projets_titre: "Wat ik al gedaan heb",
      projets_vide: "Nieuwe projecten komen binnenkort.",
      bouton_site: "Bekijk de site ↗", bouton_video: "Bekijk de video ↗",
      photo1_alt: "Foto van de zee",
      photo2_alt: "Foto met een spel van perspectief",
      photo3_alt: "Foto van een smal steegje in Blois",

      live_eyebrow: "Live", live_titre: "Vind me op Twitch",
      chaine_eyebrow: "Laatste video's", chaine_titre: "Mijn YouTube-kanaal",

      intl_eyebrow: "Internationale handel",
      intl_titre: "Een exportgericht profiel",
      intl_intro: "Ik richt me op internationale handel. Mijn ervaring met digitale creatie helpt me begrijpen hoe een merk zich presenteert en begrepen wordt, ook in het buitenland.",
      intl_points: [
        { t: "Beeld en communicatie", d: "Een boodschap en merkbeeld aanpassen aan een buitenlands publiek: video, website, sociale media." },
        { t: "Klantrelaties", d: "Luisteren, snel antwoorden, een dossier van begin tot eind opvolgen." },
        { t: "Digitale tools", d: "Etalagesite, video's en presentaties: duidelijke materialen om internationaal te prospecteren." }
      ],
      langues_titre: "Talen",
      langues: [],
      parcours_titre: "Loopbaan",
      parcours: [],

      scolaire_titre: "Mijn schoolprojecten van vroeger",
      scolaire_desc: "Benchmark, strategie, film, ontwikkeling: het werk dat ik tijdens mijn opleiding deed.",
      scolaire_bouton: "Mijn schoolprojecten bekijken ↗",

      methode_eyebrow: "Hoe het werkt", methode_titre: "Eenvoudig en zonder verrassingen",
      methode: [
        { t: "We praten", d: "Je vertelt over je activiteit en wat je wilt. Ik zeg eerlijk wat haalbaar is." },
        { t: "Duidelijke offerte", d: "Een prijs, een termijn, wat inbegrepen is. Niets verborgen." },
        { t: "Ik maak, jij keurt goed", d: "Je ziet de vooruitgang bij elke stap. Oplevering als publicatieklare bestanden of een live website." }
      ],

      apropos_eyebrow: "Over mij", apropos_titre: "Hoi, ik ben Jules",
      apropos_p1: "Ik woon bij Blois en werk zelfstandig aan video, web en content. Ik leerde multimedia, design en code, en die mix laat me een project van begin tot eind aanpakken.",
      apropos_p2: "Ik lever liever iets goeds en duidelijk uitgelegds af dan dat ik me achter jargon verberg. Heb je een idee, ook een vaag, schrijf me.",
      outils: ["Videomontage", "UI/UX-design", "Webontwikkeling", "Visuele identiteit", "Sociale media"],

      contact_eyebrow: "Contact", contact_titre: "Een project in gedachten?",
      contact_intro: "Een paar regels volstaan. Ik antwoord snel met een eerste idee en een prijsindicatie.",
      f_nom: "Je naam of bedrijf", f_email: "Je e-mail",
      f_sujet: "Soort project (video, website…)", f_message: "Je project in een paar regels",
      f_envoyer: "Versturen", f_sujet_defaut: "Contactaanvraag",
      lien_cv: "Cv",
      pied_scolaire: "Mijn schoolprojecten van vroeger"
    }
  }
};
