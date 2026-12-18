/* ==========================================================================
   THE DAILY DEV — Données bilingues (FR / EN) centralisées
   ========================================================================== */

let currentLang = "fr";

const I18N = {
  fr: {
    locale: "fr-FR",
    mastheadKicker: "Curriculum Vitae",
    subtitle: "Master Stratégie & Management International · Conseil IT, IA & Transformation Digitale · Édition 2026",
    printBtn: "Imprimer / PDF",
    tickerBadge: "DERNIÈRES NOUVELLES",
    pause: "Pause",
    play: "Lire",
    nav: {
      nav_une: "Une",
      nav_projets: "Projets",
      nav_competences: "Compétences",
      nav_parcours: "Parcours",
      nav_contact: "Contact",
      nav_mentions: "Mentions"
    },
    kicker: "ÉDITION SPÉCIALE · STAGE 6 MOIS DÈS LE 15 FÉVRIER 2027",
    headline: "Marine Cadio : stratégie métier, transformation IT, IA & pilotage international",
    chapeau:
      "Étudiante en Master Stratégie & Management International (Université Paris-Saclay), orientée conseil IT & IA, analyse de flux ERP, suivi de KPI et relation client internationale.",
    editorial: [
      "Étudiante en Master Stratégie & Management International à l'Université Paris-Saclay, je prépare un stage en conseil en transformation IT et IA à partir du 15 février 2027. J'ai conçu un MVP d'IA anti-rupture de stock sur données ERP, de l'analyse métier au prototypage itératif, et mené des missions conseil pour la start-up CURE51 ainsi que pour le Conseil régional d'Île-de-France.",
      "Mon parcours combine rigueur analytique et terrain international : gestion de projet import/export chez Delta International JSC (Hanoï, Vietnam), marketing et prospection B2B chez Vins Nadal (Îles Baléares, Espagne), et relation client exigeante (COS, Citadium, Groupe Printemps, Zara / Inditex). Mobile depuis Paris en France comme à l'international."
    ],
    ctaProjects: "Lire mes projets",
    ctaContact: "Me contacter",
    counterLabel: "Projets & missions livrés en 2026 :",
    portraitCaption: "Marine Cadio, Paris — Mobile (France & International), 2026",
    briefTitle: "En bref",
    enBref: [
      { label: "Localisation", value: "Paris — Mobile (France & International)" },
      { label: "Disponibilité", value: "Stage 6 mois dès le 15 février 2027" },
      { label: "Formation", value: "Master Stratégie & Management Int. (Paris-Saclay)" },
      { label: "Langues", value: "Français (natif) · Anglais (professionnel)" }
    ],
    thisMonthTitle: "Ce mois-ci",
    ceMoisCi: [
      "MVP : itérations sur mon prototype d'IA anti-rupture de stock sur données ERP",
      "VS Code & GitHub : prise en main, gestion de versions et déploiement de ce CV en ligne"
    ],
    sec2Kicker: "Rubrique 02 · Dossier spécial",
    sec2Title: "Dossier 2026",
    sec3Kicker: "Rubrique 03",
    sec3Title: "Compétences",
    sec3Note: "Savoir-faire clés & outils",
    sec4Kicker: "Rubrique 04 · Expériences & Formation",
    sec4Title: "Parcours",
    sec4Note: "Frise chronologique",
    expTitle: "Expériences",
    eduTitle: "Formation",
    sec5Kicker: "Rubrique 05 · Annonces classées",
    sec5Title: "Petites annonces",
    classifiedsHeading: "À pourvoir au plus vite",
    labelRecherche: "RECHERCHE",
    recherche: "Stage de 6 mois en conseil en transformation IT & IA (disponible dès le 15 février 2027, Paris — Mobile).",
    labelPropose: "COMPÉTENCES CLÉS",
    propose: "Conseil en stratégie, analyse de données, LLM, automatisation et logiciels (Make, VS Code, GitHub, Excel / ERP).",
    labelContact: "CONTACT",
    formHeading: "Envoyer un télégramme",
    labelName: "Nom complet *",
    labelEmail: "Adresse e-mail *",
    labelMessage: "Votre message *",
    submitBtn: "Transmettre une proposition",
    sec6Kicker: "Informations réglementaires",
    sec6Title: "Mentions légales",
    legal1Title: "Éditeur du site",
    legal1Body: "<strong>Marine Cadio</strong> — Localisation : Paris — Mobile (France &amp; International).",
    legal2Title: "Hébergement & données",
    legal2Body: "Site statique hébergé sur GitHub Pages. Aucune adresse postale personnelle ni numéro de téléphone ne sont publiés.",
    backToTop: "Retour en haut ↑",
    colophon: "Imprimé à Paris — Mobile · Typographie Playfair Display & Source Serif 4 · © 2026 Marine Cadio",
    readMore: "Lire l'article",
    sourceCode: "Code source",
    citation: "Comprendre le métier avant de choisir la technologie, puis itérer vite pour créer un impact mesurable.",
    citationAuthor: "Marine Cadio — Édition 2026",
    filterAll: "Tous",
    ticker: [
      { date: "FÉV 2027", texte: "Disponible pour un stage Conseil IT, IA & Transformation Digitale", lien: "contact" },
      { date: "2026", texte: "MVP d'IA anti-rupture de stock sur données ERP", lien: "projet-erp" },
      { date: "2026", texte: "Mission conseil stratégique — CURE51", lien: "projet-cure51" },
      { date: "2026", texte: "Mission conseil — Conseil régional d'Île-de-France", lien: "projet-idf" },
      { date: "03/2026", texte: "Stage Management de projet import/export — Delta International JSC (Vietnam)", lien: "projet-vietnam" },
      { date: "04/2025", texte: "Stage Marketing & Import/export — Vins Nadal (Espagne)", lien: "projet-espagne" }
    ],
    projets: [
      {
        id: "projet-erp",
        featured: true,
        categorie: "Data",
        titre: "MVP d'IA anti-rupture de stock sur données ERP",
        date: "2026",
        resume: "Conception d'un prototype itératif pour prévenir les ruptures de stock à partir de données ERP, de l'analyse métier jusqu'à l'aide à la décision.",
        descriptionLongue: "Projet académique et appliqué : cadrage des besoins métiers, structuration des données ERP, identification des signaux faibles et prototypage itératif d'un MVP orienté réduction des ruptures et fiabilisation des approvisionnements.",
        stack: ["ERP", "Analyse métier", "LLM / IA", "KPI"],
        image: "./photo.jpg",
        demoUrl: "#contact",
        repoUrl: "https://github.com/Marinecadio/moncv"
      },
      {
        id: "projet-cure51",
        featured: false,
        categorie: "Autre",
        titre: "Mission conseil stratégique — CURE51",
        date: "2026",
        resume: "Diagnostic, benchmark et recommandations structurées pour une start-up innovante.",
        descriptionLongue: "Mission de conseil en équipe : analyse du positionnement, structuration des enjeux et restitution de recommandations opérationnelles.",
        stack: ["Stratégie", "Benchmark", "Restitution"],
        image: "./photo.jpg",
        demoUrl: "#contact",
        repoUrl: "https://github.com/Marinecadio/moncv"
      },
      {
        id: "projet-idf",
        featured: false,
        categorie: "Autre",
        titre: "Immersion & conseil — Conseil régional d'Île-de-France",
        date: "2026",
        resume: "Analyse d'enjeux institutionnels et synthèse de livrables en environnement public.",
        descriptionLongue: "Structuration d'une analyse de contexte, suivi d'indicateurs et élaboration de recommandations adaptées aux parties prenantes.",
        stack: ["Secteur public", "Synthèse", "Gouvernance"],
        image: "./photo.jpg",
        demoUrl: "#contact",
        repoUrl: "https://github.com/Marinecadio/moncv"
      },
      {
        id: "projet-vietnam",
        featured: false,
        categorie: "Web",
        titre: "Management de projet import/export — Delta International JSC",
        date: "03/2026",
        resume: "Analyse et pilotage de flux import/export à Hanoï (Vietnam), suivi de KPI et coordination en anglais.",
        descriptionLongue: "Suivi des données de flux, identification des points de blocage, pistes d'optimisation des processus et coordination multi-acteurs en anglais.",
        stack: ["Flux", "KPI", "Anglais", "Conformité"],
        image: "./photo.jpg",
        demoUrl: "#contact",
        repoUrl: "https://github.com/Marinecadio/moncv"
      },
      {
        id: "projet-espagne",
        featured: false,
        categorie: "Web",
        titre: "Marketing & Import/export — Vins Nadal",
        date: "04/2025",
        resume: "Prospection B2B internationale aux Îles Baléares (Espagne), suivi KPI, SEO et supports print/digitaux.",
        descriptionLongue: "Identification et relance de prospects B2B, appui commercial, suivi des indicateurs de performance et référencement (SEO).",
        stack: ["B2B", "KPI", "SEO", "International"],
        image: "./photo.jpg",
        demoUrl: "#contact",
        repoUrl: "https://github.com/Marinecadio/moncv"
      }
    ],
    competences: [
      {
        groupe: "Stratégie, ERP & Conseil",
        items: [
          { nom: "Conseil en stratégie & analyse métier", niveau: 90, label: "Avancé" },
          { nom: "Analyse de données & KPI", niveau: 92, label: "Avancé" },
          { nom: "Structuration de recommandations", niveau: 86, label: "Solide" }
        ]
      },
      {
        groupe: "IA & Logiciels",
        items: [
          { nom: "LLM & prototypage MVP IA", niveau: 84, label: "Solide" },
          { nom: "Make (automatisation)", niveau: 76, label: "Opérationnel" },
          { nom: "VS Code & GitHub", niveau: 72, label: "En progression" }
        ]
      },
      {
        groupe: "Soft skills",
        items: [
          { nom: "Esprit analytique & synthèse", niveau: 94, label: "Fort" },
          { nom: "Orientation résultats & adaptabilité", niveau: 92, label: "Fort" },
          { nom: "Relation client & négociation", niveau: 90, label: "Fort" }
        ]
      },
      {
        groupe: "Langues",
        items: [
          { nom: "Français", niveau: 100, label: "Natif" },
          { nom: "Anglais", niveau: 88, label: "Professionnel" }
        ]
      }
    ],
    parcours: {
      experiences: [
        {
          dates: "03/2026",
          titre: "Stage Management de projet import/export",
          org: "Delta International JSC (siège)",
          lieu: "Hanoï, Vietnam",
          description: "Analyse et pilotage de flux import/export, suivi des données, identification de points de blocage et coordination en anglais."
        },
        {
          dates: "2026",
          titre: "Missions conseil stratégique & secteur public",
          org: "CURE51 & Conseil régional d'Île-de-France",
          lieu: "Paris / Île-de-France",
          description: "Diagnostic stratégique, benchmark, analyse d'enjeux et production de recommandations opérationnelles."
        },
        {
          dates: "04/2025",
          titre: "Stage Assistante Marketing et Import/export",
          org: "Vins Nadal",
          lieu: "Îles Baléares, Espagne",
          description: "Prospection B2B internationale, suivi des KPI et du SEO, appui commercial et création de contenus print/digitaux."
        },
        {
          dates: "2023 – 2025",
          titre: "Vente et relation client",
          org: "COS (CDI temps partiel, 11/2024–03/2025), Citadium, Groupe Printemps, Zara / Inditex",
          lieu: "France",
          description: "Accueil, écoute des besoins, conseil et fidélisation client à chaque étape du parcours ; suivi des objectifs."
        }
      ],
      formations: [
        {
          dates: "En cours · 2026",
          titre: "Master Stratégie & Management International",
          org: "Université Paris-Saclay",
          lieu: "Paris-Saclay, France",
          description: "Spécialisation en stratégie d'entreprise, management international et transformation IT / IA."
        }
      ]
    }
  },
  en: {
    locale: "en-GB",
    mastheadKicker: "Curriculum Vitae",
    subtitle: "Master in Strategy & International Management · IT, AI & Digital Transformation Consulting · 2026 Edition",
    printBtn: "Print / PDF",
    tickerBadge: "LATEST NEWS",
    pause: "Pause",
    play: "Play",
    nav: {
      nav_une: "Front Page",
      nav_projets: "Projects",
      nav_competences: "Skills",
      nav_parcours: "Background",
      nav_contact: "Contact",
      nav_mentions: "Legal"
    },
    kicker: "SPECIAL EDITION · 6-MONTH INTERNSHIP FROM FEBRUARY 15, 2027",
    headline: "Marine Cadio: business strategy, IT transformation, AI & international operations",
    chapeau:
      "Master's student in Strategy & International Management (Paris-Saclay University), focused on IT & AI consulting, ERP data analysis, KPI tracking and international stakeholder management.",
    editorial: [
      "Currently pursuing a Master's in Strategy & International Management at Paris-Saclay University, I am seeking a 6-month internship in IT transformation and AI consulting starting February 15, 2027. I designed an AI MVP to prevent stockouts using ERP data, from business analysis to iterative prototyping, and delivered consulting engagements for start-up CURE51 and the Île-de-France Regional Council.",
      "My background combines analytical rigor with international field experience: import/export project management at Delta International JSC (Hanoi, Vietnam), B2B marketing at Vins Nadal (Balearic Islands, Spain), and high-standard retail (COS, Citadium, Groupe Printemps, Zara / Inditex). Based in Paris and mobile nationwide and internationally."
    ],
    ctaProjects: "Read projects",
    ctaContact: "Contact me",
    counterLabel: "Projects & engagements delivered in 2026:",
    portraitCaption: "Marine Cadio, Paris — Mobile (France & International), 2026",
    briefTitle: "At a glance",
    enBref: [
      { label: "Location", value: "Paris — Mobile (France & International)" },
      { label: "Availability", value: "6-month internship from Feb 15, 2027" },
      { label: "Education", value: "Master Strategy & Int. Mgmt (Paris-Saclay)" },
      { label: "Languages", value: "French (native) · English (professional)" }
    ],
    thisMonthTitle: "This month",
    ceMoisCi: [
      "MVP: iterating on my AI stockout-prevention prototype using ERP data",
      "VS Code & GitHub: getting started, version control and deploying this online CV"
    ],
    sec2Kicker: "Section 02 · Special Report",
    sec2Title: "2026 Portfolio",
    sec3Kicker: "Section 03",
    sec3Title: "Skills",
    sec3Note: "Core capabilities & tools",
    sec4Kicker: "Section 04 · Experience & Education",
    sec4Title: "Background",
    sec4Note: "Timeline",
    expTitle: "Experience",
    eduTitle: "Education",
    sec5Kicker: "Section 05 · Classifieds",
    sec5Title: "Classifieds",
    classifiedsHeading: "Available ASAP",
    labelRecherche: "SEEKING",
    recherche: "6-month internship in IT & AI transformation consulting (available from February 15, 2027, Paris — Mobile).",
    labelPropose: "KEY SKILLS",
    propose: "Strategy consulting, data analysis, LLMs, automation and tools (Make, VS Code, GitHub, Excel / ERP).",
    labelContact: "CONTACT",
    formHeading: "Send a message",
    labelName: "Full name *",
    labelEmail: "Email address *",
    labelMessage: "Your message *",
    submitBtn: "Send a proposal",
    sec6Kicker: "Regulatory information",
    sec6Title: "Legal notice",
    legal1Title: "Site publisher",
    legal1Body: "<strong>Marine Cadio</strong> — Location: Paris — Mobile (France &amp; International).",
    legal2Title: "Hosting & privacy",
    legal2Body: "Static website hosted on GitHub Pages. No personal postal address or phone number is published.",
    backToTop: "Back to top ↑",
    colophon: "Printed in Paris — Mobile · Playfair Display & Source Serif 4 · © 2026 Marine Cadio",
    readMore: "Read article",
    sourceCode: "Source code",
    citation: "Understand the business before picking the technology, then iterate fast for measurable impact.",
    citationAuthor: "Marine Cadio — 2026 Edition",
    filterAll: "All",
    ticker: [
      { date: "FEB 2027", texte: "Available for an IT, AI & Digital Transformation Consulting internship", lien: "contact" },
      { date: "2026", texte: "AI stockout-prevention MVP built on ERP data", lien: "projet-erp" },
      { date: "2026", texte: "Strategy consulting engagement — CURE51", lien: "projet-cure51" },
      { date: "2026", texte: "Public-sector immersion — Île-de-France Regional Council", lien: "projet-idf" },
      { date: "03/2026", texte: "Import/Export Project Management — Delta International JSC (Vietnam)", lien: "projet-vietnam" },
      { date: "04/2025", texte: "Marketing & Import/Export — Vins Nadal (Spain)", lien: "projet-espagne" }
    ],
    projets: [
      {
        id: "projet-erp",
        featured: true,
        categorie: "Data",
        titre: "AI stockout-prevention MVP on ERP data",
        date: "2026",
        resume: "Iterative prototype designed to prevent stockouts using ERP data, from business analysis to decision support.",
        descriptionLongue: "Applied project covering business scoping, ERP data structuring, weak-signal detection and iterative MVP prototyping focused on reducing stockouts.",
        stack: ["ERP", "Business analysis", "LLM / AI", "KPI"],
        image: "./photo.jpg",
        demoUrl: "#contact",
        repoUrl: "https://github.com/Marinecadio/moncv"
      },
      {
        id: "projet-cure51",
        featured: false,
        categorie: "Autre",
        titre: "Strategy consulting engagement — CURE51",
        date: "2026",
        resume: "Strategic diagnosis, benchmark and structured recommendations for an innovative start-up.",
        descriptionLongue: "Team consulting engagement: positioning analysis, issue framing and actionable recommendation delivery.",
        stack: ["Strategy", "Benchmark", "Delivery"],
        image: "./photo.jpg",
        demoUrl: "#contact",
        repoUrl: "https://github.com/Marinecadio/moncv"
      },
      {
        id: "projet-idf",
        featured: false,
        categorie: "Autre",
        titre: "Immersion & consulting — Île-de-France Regional Council",
        date: "2026",
        resume: "Institutional context analysis and decision-making deliverables in the public sector.",
        descriptionLongue: "Context structuring, indicator tracking and recommendations tailored to public stakeholders.",
        stack: ["Public sector", "Synthesis", "Governance"],
        image: "./photo.jpg",
        demoUrl: "#contact",
        repoUrl: "https://github.com/Marinecadio/moncv"
      },
      {
        id: "projet-vietnam",
        featured: false,
        categorie: "Web",
        titre: "Import/Export Project Management — Delta International JSC",
        date: "03/2026",
        resume: "Flow analysis and KPI tracking in Hanoi (Vietnam), multi-stakeholder coordination in English.",
        descriptionLongue: "Data tracking, bottleneck identification, process improvement ideas and cross-border coordination in English.",
        stack: ["Operations", "KPI", "English", "Compliance"],
        image: "./photo.jpg",
        demoUrl: "#contact",
        repoUrl: "https://github.com/Marinecadio/moncv"
      },
      {
        id: "projet-espagne",
        featured: false,
        categorie: "Web",
        titre: "Marketing & Import/Export — Vins Nadal",
        date: "04/2025",
        resume: "International B2B prospecting in the Balearic Islands (Spain), KPI tracking, SEO and print/digital assets.",
        descriptionLongue: "Lead sourcing, sales support, KPI and SEO monitoring.",
        stack: ["B2B", "KPI", "SEO", "International"],
        image: "./photo.jpg",
        demoUrl: "#contact",
        repoUrl: "https://github.com/Marinecadio/moncv"
      }
    ],
    competences: [
      {
        groupe: "Strategy, ERP & Consulting",
        items: [
          { nom: "Strategy consulting & business analysis", niveau: 90, label: "Advanced" },
          { nom: "Data analysis & KPI tracking", niveau: 92, label: "Advanced" },
          { nom: "Structured recommendations", niveau: 86, label: "Strong" }
        ]
      },
      {
        groupe: "AI & Software",
        items: [
          { nom: "LLMs & AI MVP prototyping", niveau: 84, label: "Strong" },
          { nom: "Make (automation)", niveau: 76, label: "Operational" },
          { nom: "VS Code & GitHub", niveau: 72, label: "Growing" }
        ]
      },
      {
        groupe: "Soft skills",
        items: [
          { nom: "Analytical mindset & synthesis", niveau: 94, label: "Strong" },
          { nom: "Results-driven & adaptable", niveau: 92, label: "Strong" },
          { nom: "Client relations & negotiation", niveau: 90, label: "Strong" }
        ]
      },
      {
        groupe: "Languages",
        items: [
          { nom: "French", niveau: 100, label: "Native" },
          { nom: "English", niveau: 88, label: "Professional" }
        ]
      }
    ],
    parcours: {
      experiences: [
        {
          dates: "03/2026",
          titre: "Import/Export Project Management Intern",
          org: "Delta International JSC (HQ)",
          lieu: "Hanoi, Vietnam",
          description: "Analyzed import/export flows, tracked data, identified bottlenecks and coordinated stakeholders in English."
        },
        {
          dates: "2026",
          titre: "Strategy & Public-Sector Consulting Engagements",
          org: "CURE51 & Île-de-France Regional Council",
          lieu: "Paris / Île-de-France",
          description: "Strategic diagnosis, benchmarking, issue analysis and actionable recommendations."
        },
        {
          dates: "04/2025",
          titre: "Marketing & Import/Export Assistant Intern",
          org: "Vins Nadal",
          lieu: "Balearic Islands, Spain",
          description: "International B2B prospecting, KPI and SEO tracking, sales support and print/digital content."
        },
        {
          dates: "2023 – 2025",
          titre: "Sales & Customer Relations",
          org: "COS (part-time, 11/2024–03/2025), Citadium, Groupe Printemps, Zara / Inditex",
          lieu: "France",
          description: "Welcoming clients, advising, loyalty building and meeting sales targets."
        }
      ],
      formations: [
        {
          dates: "In progress · 2026",
          titre: "Master in Strategy & International Management",
          org: "Paris-Saclay University",
          lieu: "Paris-Saclay, France",
          description: "Focus on corporate strategy, international management and IT / AI transformation."
        }
      ]
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  renderAll();
  initNavigation();
  initLanguageSwitch();
  initPrintButton();
  initReadingProgress();
  initRevealObserver();
  initContactForm();
  initEasterEgg();
});

function renderAll() {
  const t = I18N[currentLang];
  document.documentElement.lang = currentLang;

  const formatted = new Intl.DateTimeFormat(t.locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date());
  document.getElementById("today-date").textContent = formatted.charAt(0).toUpperCase() + formatted.slice(1);
  document.getElementById("print-cv-btn").textContent = t.printBtn;
  document.getElementById("masthead-kicker").textContent = t.mastheadKicker;
  document.getElementById("masthead-subtitle").textContent = t.subtitle;
  document.getElementById("ticker-badge").textContent = t.tickerBadge;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (t.nav[key]) el.textContent = t.nav[key];
  });

  // Ticker
  const track = document.getElementById("ticker-track");
  const itemsHtml = t.ticker
    .map((item) => `<a href="#${item.lien}" class="ticker-item"><strong>${item.date}</strong> · ${item.texte}</a><span class="ticker-sep" aria-hidden="true">◆</span>`)
    .join("");
  track.innerHTML = itemsHtml + itemsHtml;
  const toggleBtn = document.getElementById("ticker-toggle");
  toggleBtn.textContent = track.classList.contains("is-paused") ? t.play : t.pause;

  // Hero
  document.getElementById("hero-kicker").textContent = t.kicker;
  document.getElementById("hero-headline").textContent = t.headline;
  document.getElementById("hero-chapeau").textContent = t.chapeau;
  document.getElementById("hero-editorial").innerHTML = t.editorial.map((p) => `<p>${p}</p>`).join("");
  document.getElementById("cta-projects").textContent = t.ctaProjects;
  document.getElementById("cta-contact").textContent = t.ctaContact;
  document.getElementById("counter-label").textContent = t.counterLabel;
  document.getElementById("project-counter").textContent = String(t.projets.length);

  const portraitImg = document.getElementById("hero-portrait");
  portraitImg.onerror = () => {
    portraitImg.remove();
    const fallback = document.createElement("span");
    fallback.className = "press-photo__fallback";
    fallback.textContent = "MC";
    document.getElementById("portrait-frame").appendChild(fallback);
  };
  document.getElementById("hero-caption").textContent = t.portraitCaption;
  document.getElementById("brief-title").textContent = t.briefTitle;
  document.getElementById("brief-list").innerHTML = t.enBref.map((b) => `<dt>${b.label}</dt><dd>${b.value}</dd>`).join("");
  document.getElementById("this-month-title").textContent = t.thisMonthTitle;
  document.getElementById("this-month-list").innerHTML = t.ceMoisCi.map((i) => `<li>${i}</li>`).join("");

  // Sections headers
  document.getElementById("sec2-kicker").textContent = t.sec2Kicker;
  document.getElementById("sec2-title").textContent = t.sec2Title;
  document.getElementById("sec3-kicker").textContent = t.sec3Kicker;
  document.getElementById("sec3-title").textContent = t.sec3Title;
  document.getElementById("sec3-note").textContent = t.sec3Note;
  document.getElementById("sec4-kicker").textContent = t.sec4Kicker;
  document.getElementById("sec4-title").textContent = t.sec4Title;
  document.getElementById("sec4-note").textContent = t.sec4Note;
  document.getElementById("sec5-kicker").textContent = t.sec5Kicker;
  document.getElementById("sec5-title").textContent = t.sec5Title;
  document.getElementById("sec6-kicker").textContent = t.sec6Kicker;
  document.getElementById("sec6-title").textContent = t.sec6Title;

  renderFilters();
  renderProjects("Tous");
  renderSkills();
  renderParcours();

  // Contact
  document.getElementById("classifieds-heading").textContent = t.classifiedsHeading;
  document.getElementById("classifieds-info").innerHTML = `
    <div><dt>${t.labelRecherche}</dt><dd>${t.recherche}</dd></div>
    <div><dt>${t.labelPropose}</dt><dd>${t.propose}</dd></div>
    <div>
      <dt>${t.labelContact}</dt>
      <dd>
        <a href="mailto:marine.cadio3@gmail.com">marine.cadio3@gmail.com</a> ·
        <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">LinkedIn</a> ·
        <a href="https://github.com/Marinecadio/moncv" target="_blank" rel="noopener noreferrer">GitHub</a>
      </dd>
    </div>`;
  document.getElementById("form-heading").textContent = t.formHeading;
  document.getElementById("label-name").textContent = t.labelName;
  document.getElementById("label-email").textContent = t.labelEmail;
  document.getElementById("label-message").textContent = t.labelMessage;
  document.getElementById("submit-btn").textContent = t.submitBtn;

  // Legal & Colophon
  document.getElementById("legal1-title").textContent = t.legal1Title;
  document.getElementById("legal1-body").innerHTML = t.legal1Body;
  document.getElementById("legal2-title").textContent = t.legal2Title;
  document.getElementById("legal2-body").textContent = t.legal2Body;
  document.getElementById("colophon-text").textContent = t.colophon;
  document.getElementById("back-to-top").textContent = t.backToTop;
}

function renderFilters() {
  const t = I18N[currentLang];
  const categories = ["Tous", "Web", "Data", "Autre"];
  const wrap = document.getElementById("project-filters");
  wrap.innerHTML = categories
    .map((cat) => `<button type="button" class="filter-btn ${cat === "Tous" ? "is-active" : ""}" data-cat="${cat}">${cat === "Tous" ? t.filterAll : cat}</button>`)
    .join("");

  wrap.onclick = (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    wrap.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderProjects(btn.dataset.cat);
  };
}

function renderProjects(filterCat) {
  const t = I18N[currentLang];
  const grid = document.getElementById("projects-grid");
  const list = filterCat === "Tous" ? t.projets : t.projets.filter((p) => p.categorie === filterCat);

  grid.innerHTML = list
    .map(
      (p) => `
      <article id="${p.id}" class="project-card ${p.featured && filterCat === "Tous" ? "project-card--featured" : ""}" tabindex="0" data-id="${p.id}">
        <div class="project-card__img-wrap">
          <img src="${p.image}" alt="${p.titre}" loading="lazy" onerror="this.style.display='none'" />
        </div>
        <div class="project-card__content">
          <p class="kicker">${p.categorie} · ${p.date}</p>
          <h3 class="project-card__title">${p.titre}</h3>
          <p class="project-card__summary">${p.resume}</p>
          <p class="meta-label">${p.stack.join(" · ")}</p>
          <div class="project-card__links">
            <a href="${p.demoUrl}">${t.readMore}</a>
            <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">${t.sourceCode}</a>
          </div>
        </div>
      </article>`
    )
    .join("");

  grid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      openProjectModal(card.dataset.id);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(card.dataset.id);
      }
    });
  });
}

function openProjectModal(id) {
  const p = I18N[currentLang].projets.find((item) => item.id === id);
  if (!p) return;
  const modal = document.getElementById("project-modal");
  document.getElementById("modal-category").textContent = p.categorie;
  document.getElementById("modal-title").textContent = p.titre;
  document.getElementById("modal-date").textContent = p.date;
  const img = document.getElementById("modal-image");
  img.src = p.image;
  img.alt = p.titre;
  document.getElementById("modal-body").textContent = p.descriptionLongue;
  document.getElementById("modal-stack").textContent = p.stack.join(" · ");
  document.getElementById("modal-repo").href = p.repoUrl;
  modal.showModal();
}

document.getElementById("modal-close").addEventListener("click", () => document.getElementById("project-modal").close());
document.getElementById("modal-demo").addEventListener("click", () => document.getElementById("project-modal").close());

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  grid.innerHTML = I18N[currentLang].competences
    .map(
      (group) => `
      <div class="skill-group">
        <h3 class="skill-group__title">${group.groupe}</h3>
        <ul class="skill-list">
          ${group.items
            .map(
              (item) => `
            <li class="skill-row">
              <div class="skill-row__head">
                <span class="skill-name">${item.nom}</span>
                <span class="skill-level-label">${item.label}</span>
              </div>
              <div class="skill-bar"><span class="skill-bar__fill" data-level="${item.niveau}" style="width:${item.niveau}%"></span></div>
            </li>`
            )
            .join("")}
        </ul>
      </div>`
    )
    .join("");
}

function renderParcours() {
  const t = I18N[currentLang];
  const grid = document.getElementById("parcours-grid");
  const exps = t.parcours.experiences
    .map(
      (e) => `
      <article class="timeline-card">
        <div class="timeline-card__meta">
          <span class="timeline-card__date">${e.dates}</span>
          <span class="timeline-card__place">${e.lieu}</span>
        </div>
        <h4 class="timeline-card__title">${e.titre}</h4>
        <p class="timeline-card__org">${e.org}</p>
        <p class="timeline-card__desc">${e.description}</p>
      </article>`
    )
    .join("");

  const edus = t.parcours.formations
    .map(
      (f) => `
      <article class="edu-card">
        <span class="edu-card__date">${f.dates}</span>
        <h4 class="edu-card__title">${f.titre}</h4>
        <p class="edu-card__school">${f.org} — ${f.lieu}</p>
        <p class="edu-card__desc">${f.description}</p>
      </article>`
    )
    .join("");

  grid.innerHTML = `
    <div>
      <div class="parcours-col__header">
        <h3 class="parcours-col__title">${t.expTitle}</h3>
        <span class="parcours-col__count">${t.parcours.experiences.length}</span>
      </div>
      <div class="timeline">${exps}</div>
    </div>
    <div>
      <div class="parcours-col__header">
        <h3 class="parcours-col__title">${t.eduTitle}</h3>
        <span class="parcours-col__count">${t.parcours.formations.length}</span>
      </div>
      ${edus}
    </div>`;

  document.getElementById("pull-quote-text").textContent = `« ${t.citation} »`;
  document.getElementById("pull-quote-author").textContent = t.citationAuthor;
}

function initLanguageSwitch() {
  const btnFr = document.getElementById("lang-fr");
  const btnEn = document.getElementById("lang-en");

  const setLang = (lang) => {
    currentLang = lang;
    btnFr.classList.toggle("is-active", lang === "fr");
    btnEn.classList.toggle("is-active", lang === "en");
    btnFr.setAttribute("aria-pressed", String(lang === "fr"));
    btnEn.setAttribute("aria-pressed", String(lang === "en"));
    renderAll();
  };

  btnFr.addEventListener("click", () => setLang("fr"));
  btnEn.addEventListener("click", () => setLang("en"));
}

function initNavigation() {
  const burger = document.getElementById("burger-btn");
  const list = document.getElementById("nav-list");
  burger.addEventListener("click", () => {
    const open = list.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
  });
  list.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      list.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  document.getElementById("ticker-toggle").addEventListener("click", () => {
    const track = document.getElementById("ticker-track");
    const paused = track.classList.toggle("is-paused");
    const t = I18N[currentLang];
    const toggleBtn = document.getElementById("ticker-toggle");
    toggleBtn.setAttribute("aria-pressed", String(paused));
    toggleBtn.textContent = paused ? t.play : t.pause;
  });
}

function initPrintButton() {
  document.getElementById("print-cv-btn").addEventListener("click", () => window.print());
}

function initReadingProgress() {
  const bar = document.getElementById("reading-progress");
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0}%`;
  });
}

function initRevealObserver() {
  const sections = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    sections.forEach((s) => s.classList.add("is-visible"));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  sections.forEach((s) => obs.observe(s));
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("c-name").value.trim();
    const email = document.getElementById("c-email").value.trim();
    const message = document.getElementById("c-message").value.trim();

    let valid = true;
    document.getElementById("err-name").textContent = name ? "" : (currentLang === "fr" ? "Veuillez indiquer votre nom." : "Please enter your name.");
    if (!name) valid = false;

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    document.getElementById("err-email").textContent = emailOk ? "" : (currentLang === "fr" ? "Veuillez saisir une adresse e-mail valide." : "Please enter a valid email address.");
    if (!emailOk) valid = false;

    document.getElementById("err-message").textContent = message ? "" : (currentLang === "fr" ? "Veuillez écrire un message." : "Please write a message.");
    if (!message) valid = false;

    if (!valid) {
      status.textContent = "";
      return;
    }

    status.textContent = currentLang === "fr"
      ? `Merci ${name} ! Votre proposition a bien été préparée.`
      : `Thank you ${name}! Your proposal has been prepared.`;
    form.reset();
  });
}

function initEasterEgg() {
  const modal = document.getElementById("easter-modal");
  const closeBtn = document.getElementById("easter-close");
  let buffer = "";

  window.addEventListener("keydown", (e) => {
    if (["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
    buffer = (buffer + e.key.toLowerCase()).slice(-4);
    if (buffer === "news") {
      modal.showModal();
      buffer = "";
    }
  });

  closeBtn.addEventListener("click", () => modal.close());
}