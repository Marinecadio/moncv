/* ==========================================================================
   THE DAILY DEV — Données centralisées (modifiable sans toucher au HTML)
   Remplace simplement les textes, images et liens ci-dessous.
   ========================================================================== */

const DATA = {
  // Identité & méta
  nom: "Marine Cadio",
  metier: "Master Stratégie & Management International · Conseil IT & IA",
  annee: 2026,
  ville: "Paris",
  meteo: "Ciel dégagé pour les recrutements",
  cvPdfUrl: "#contact", // Remplace par "docs/CV-Marine-Cadio.pdf" quand prêt
  portrait: "./photo.jpg", // Reprend ta photo existante
  portraitLegende: "Marine Cadio, photographiée à Paris, 2026",

  // La Une
  kicker: "ÉDITION SPÉCIALE · STAGE DÈS LE 15 FÉVRIER 2027",
  headline: "Marine Cadio relie stratégie métier, ERP et IA opérationnelle",
  chapeau:
    "Étudiante en Master Stratégie & Management International à l'Université Paris-Saclay, je vise le conseil en transformation IT et IA avec une approche analytique et orientée résultats.",
  editorial: [
    "Étudiante en Master Stratégie & Management International (Université Paris-Saclay), je vise le conseil en transformation IT et IA. J'ai conçu un MVP d'IA anti-rupture de stock sur données ERP, de l'analyse métier au prototype itératif. Mon parcours inclut une mission conseil pour la start-up CURE51 et une au Conseil régional d'Île-de-France.",
    "À l'international (Vietnam, Espagne), j'ai analysé des flux, suivi des KPI et échangé avec différents interlocuteurs en anglais. Analytique et orientée résultats, j'apprends vite sur les enjeux technologiques et je suis mobile en France comme à l'international pour transformer des besoins métiers complexes en solutions concrètes."
  ],

  // Encart "En bref"
  enBref: [
    { label: "Localisation", value: "Paris — Mobile (France & International)" },
    { label: "Disponibilité", value: "Stage 6 mois dès le 15 février 2027" },
    { label: "Langues", value: "Français (natif) · Anglais (professionnel)" },
    { label: "Objectif", value: "Conseil en transformation IT & IA" }
  ],

  // Encart "Ce mois-ci"
  ceMoisCi: [
    "Apprend : Gouvernance de l'IA & architectures ERP",
    "Lit : Les enjeux de l'IA générative dans le conseil",
    "Construit : Ce portfolio éditorial « The Daily Dev »"
  ],

  // Bandeau d'actualités (ticker) — 6 entrées liées aux projets
  ticker: [
    { date: "DEC 2026", texte: "Lancement du CV éditorial The Daily Dev", lien: "dossier" },
    { date: "NOV 2026", texte: "Prototype MVP d'IA anti-rupture de stock sur données ERP", lien: "projet-erp" },
    { date: "OCT 2026", texte: "Mission conseil stratégique pour la start-up CURE51", lien: "projet-cure51" },
    { date: "SEPT 2026", texte: "Mission conseil au Conseil régional d'Île-de-France", lien: "projet-idf" },
    { date: "JUIN 2026", texte: "Analyse de flux et suivi de KPI à l'international (Vietnam)", lien: "projet-vietnam" },
    { date: "MARS 2026", texte: "Échanges multiculturels & pilotage KPI en Espagne", lien: "archives" }
  ],

  // Rubrique "Dossier 2026" (Projets)
  projets: [
    {
      id: "projet-erp",
      featured: true,
      categorie: "Data",
      titre: "MVP d'IA anti-rupture de stock sur données ERP",
      date: "2026",
      resume:
        "Conception complète d'un prototype itératif visant à anticiper les ruptures de stock à partir de données ERP réelles.",
      descriptionLongue:
        "De l'analyse des besoins métiers à la modélisation des flux ERP, ce projet m'a permis de structurer un MVP d'IA anti-rupture de stock. L'objectif : réduire l'incertitude sur les approvisionnements, fiabiliser la prise de décision et livrer un prototype actionnable.",
      stack: ["ERP", "Analyse métier", "IA appliquée", "KPI"],
      image: "./photo.jpg",
      demoUrl: "#contact",
      repoUrl: "https://github.com/Marinecadio/moncv"
    },
    {
      id: "projet-cure51",
      featured: false,
      categorie: "Autre",
      titre: "Mission conseil pour la start-up CURE51",
      date: "2026",
      resume:
        "Accompagnement stratégique et structuration de recommandations concrètes pour une start-up innovante en santé / biotech.",
      descriptionLongue:
        "Mission réalisée dans le cadre de mon parcours académique : diagnostic, synthèse des enjeux, benchmark et présentation de recommandations structurées orientées impact.",
      stack: ["Stratégie", "Diagnostic", "Benchmark", "Restitution"],
      image: "./photo.jpg",
      demoUrl: "#contact",
      repoUrl: "https://github.com/Marinecadio/moncv"
    },
    {
      id: "projet-idf",
      featured: false,
      categorie: "Autre",
      titre: "Mission au Conseil régional d'Île-de-France",
      date: "2026",
      resume:
        "Intervention conseil en environnement institutionnel avec analyse d'enjeux et structuration de livrables décisionnels.",
      descriptionLongue:
        "Analyse de contexte, synthèse de données publiques et préparation de recommandations adaptées aux contraintes d'une grande collectivité territoriale.",
      stack: ["Secteur public", "Analyse", "Synthèse", "Gouvernance"],
      image: "./photo.jpg",
      demoUrl: "#contact",
      repoUrl: "https://github.com/Marinecadio/moncv"
    },
    {
      id: "projet-vietnam",
      featured: false,
      categorie: "Web",
      titre: "Pilotage de flux & KPI (Vietnam & Espagne)",
      date: "2025–2026",
      resume:
        "Expériences internationales centrées sur l'analyse de flux, le suivi de KPI et la collaboration en anglais.",
      descriptionLongue:
        "Dans un environnement multiculturel (Vietnam, Espagne), j'ai assuré le suivi quotidien des indicateurs clés de performance, l'analyse des flux et les échanges avec différents interlocuteurs en anglais.",
      stack: ["KPI", "Reporting", "Anglais", "International"],
      image: "./photo.jpg",
      demoUrl: "#contact",
      repoUrl: "https://github.com/Marinecadio/moncv"
    }
  ],

  // Rubrique "Cote des compétences"
  competences: [
    {
      groupe: "Stratégie & Conseil",
      items: [
        { nom: "Analyse métier & ERP", niveau: 88, delta: "+18 ↑" },
        { nom: "Pilotage & suivi de KPI", niveau: 90, delta: "+15 ↑" },
        { nom: "Structuration de recommandations", niveau: 85, delta: "+12 ↑" }
      ]
    },
    {
      groupe: "Outils & Tech",
      items: [
        { nom: "IA appliquée & prototypage MVP", niveau: 80, delta: "+25 ↑" },
        { nom: "Excel / Analyse de données", niveau: 88, delta: "+10 ↑" },
        { nom: "HTML / CSS / Git / GitHub Pages", niveau: 72, delta: "+22 ↑" }
      ]
    },
    {
      groupe: "Soft skills",
      items: [
        { nom: "Esprit analytique", niveau: 94, delta: "+8 ↑" },
        { nom: "Orientation résultats", niveau: 90, delta: "+11 ↑" },
        { nom: "Apprentissage rapide (tech)", niveau: 92, delta: "+14 ↑" }
      ]
    },
    {
      groupe: "Langues",
      items: [
        { nom: "Français (langue maternelle)", niveau: 100, delta: "stable" },
        { nom: "Anglais (professionnel)", niveau: 86, delta: "+9 ↑" }
      ]
    }
  ],

  // Rubrique "Archives" (Parcours)
  parcours: {
    experiences: [
      {
        dates: "2026",
        intitule: "Mission conseil — CURE51",
        lieu: "Paris, France",
        description: "Diagnostic stratégique, structuration de recommandations et restitution orientée impact."
      },
      {
        dates: "2026",
        intitule: "Mission conseil — Conseil régional d'Île-de-France",
        lieu: "Île-de-France",
        description: "Analyse d'enjeux institutionnels et production de livrables d'aide à la décision."
      },
      {
        dates: "2025 – 2026",
        intitule: "Expériences internationales (Vietnam, Espagne)",
        lieu: "Vietnam & Espagne",
        description: "Analyse de flux, suivi de KPI et collaboration en anglais avec des interlocuteurs variés."
      }
    ],
    formations: [
      {
        dates: "En cours · 2026",
        intitule: "Master Stratégie & Management International",
        lieu: "Université Paris-Saclay",
        description: "Spécialisation en stratégie, gestion de projet international et transformation des organisations."
      }
    ]
  },

  citation: {
    texte: "Comprendre le métier avant de choisir la technologie, puis itérer vite pour créer un impact mesurable.",
    auteur: "Marine Cadio — Édition 2026"
  },

  // Rubrique "Petites annonces" (Contact)
  contact: {
    recherche: "Stage de 6 mois en Conseil Transformation IT, IA & Stratégie Digitale à partir du 15 février 2027.",
    propose: "Rigueur analytique, expériences conseil (CURE51, Région Île-de-France), conception de MVP IA sur données ERP et aisance en anglais.",
    email: "marine.cadio3@gmail.com",
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/Marinecadio/moncv"
  }
};

/* ==========================================================================
   INITIALISATION & GÉNÉRATION DU DOM
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  renderMeta();
  renderTicker();
  renderHero();
  renderProjects("Tous");
  renderFilters();
  renderSkills();
  renderArchives();
  renderContact();
  renderColophon();

  initNavigation();
  initThemeToggle();
  initReadingProgress();
  initRevealObserver();
  initCounterAnimation();
  initContactForm();
  initEasterEgg();
});

function renderMeta() {
  const dateEl = document.getElementById("today-date");
  const now = new Date();
  const formatted = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(now);
  dateEl.textContent = formatted.charAt(0).toUpperCase() + formatted.slice(1);

  document.getElementById("issue-number").textContent = `N° ${DATA.annee}`;
  document.getElementById("meta-city").textContent = DATA.ville;
  document.getElementById("meta-weather").textContent = `Météo : ${DATA.meteo}`;
  document.getElementById("cv-pdf-link").href = DATA.cvPdfUrl;
  document.getElementById("masthead-subtitle").textContent =
    `${DATA.metier} · Édition ${DATA.annee} · Le journal d'un profil à suivre`;
}

function renderTicker() {
  const track = document.getElementById("ticker-track");
  const itemsHtml = DATA.ticker
    .map(
      (item) => `
      <a href="#${item.lien}" class="ticker-item">
        <strong>${item.date}</strong> · ${item.texte}
      </a>
      <span class="ticker-sep" aria-hidden="true">◆</span>`
    )
    .join("");
  track.innerHTML = itemsHtml + itemsHtml;

  const toggleBtn = document.getElementById("ticker-toggle");
  toggleBtn.addEventListener("click", () => {
    const paused = track.classList.toggle("is-paused");
    toggleBtn.setAttribute("aria-pressed", String(paused));
    toggleBtn.textContent = paused ? "Lire" : "Pause";
  });
}

function renderHero() {
  document.getElementById("hero-kicker").textContent = DATA.kicker;
  document.getElementById("hero-headline").textContent = DATA.headline;
  document.getElementById("hero-chapeau").textContent = DATA.chapeau;
  document.getElementById("hero-editorial").innerHTML = DATA.editorial
    .map((p) => `<p>${p}</p>`)
    .join("");

  const portraitImg = document.getElementById("hero-portrait");
  portraitImg.src = DATA.portrait;
  portraitImg.alt = `Portrait de ${DATA.nom}`;
  portraitImg.onerror = () => {
    portraitImg.remove();
    const fallback = document.createElement("span");
    fallback.className = "press-photo__fallback";
    fallback.textContent = DATA.nom
      .split(" ")
      .map((n) => n[0])
      .join("");
    document.getElementById("portrait-frame").appendChild(fallback);
  };
  document.getElementById("hero-caption").textContent = DATA.portraitLegende;

  document.getElementById("brief-list").innerHTML = DATA.enBref
    .map((b) => `<dt>${b.label}</dt><dd>${b.value}</dd>`)
    .join("");

  document.getElementById("this-month-list").innerHTML = DATA.ceMoisCi
    .map((item) => `<li>${item}</li>`)
    .join("");

  document.getElementById("project-counter").dataset.target = String(DATA.projets.length);
}

function renderFilters() {
  const categories = ["Tous", "Web", "Data", "Mobile", "Autre"];
  const wrap = document.getElementById("project-filters");
  wrap.innerHTML = categories
    .map(
      (cat) =>
        `<button type="button" class="filter-btn ${cat === "Tous" ? "is-active" : ""}" data-cat="${cat}">${cat}</button>`
    )
    .join("");

  wrap.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    wrap.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    renderProjects(btn.dataset.cat);
  });
}

function renderProjects(filterCat) {
  const grid = document.getElementById("projects-grid");
  const list =
    filterCat === "Tous"
      ? DATA.projets
      : DATA.projets.filter((p) => p.categorie === filterCat);

  if (!list.length) {
    grid.innerHTML = `<p class="meta-label">Aucun article dans cette catégorie pour le moment.</p>`;
    return;
  }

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
            <a href="${p.demoUrl}" target="_blank" rel="noopener noreferrer">Lire l'article</a>
            <a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">Code source</a>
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
  const p = DATA.projets.find((item) => item.id === id);
  if (!p) return;
  const modal = document.getElementById("project-modal");
  document.getElementById("modal-category").textContent = p.categorie;
  document.getElementById("modal-title").textContent = p.titre;
  document.getElementById("modal-date").textContent = `Publié en ${p.date}`;
  const img = document.getElementById("modal-image");
  img.src = p.image;
  img.alt = p.titre;
  document.getElementById("modal-body").textContent = p.descriptionLongue;
  document.getElementById("modal-stack").textContent = `Stack / Domaines : ${p.stack.join(" · ")}`;
  document.getElementById("modal-demo").href = p.demoUrl;
  document.getElementById("modal-repo").href = p.repoUrl;
  modal.showModal();
}

document.getElementById("modal-close").addEventListener("click", () => {
  document.getElementById("project-modal").close();
});

function renderSkills() {
  const grid = document.getElementById("skills-grid");
  grid.innerHTML = DATA.competences
    .map(
      (group) => `
      <div class="skill-group">
        <h3 class="skill-group__title">${group.groupe}</h3>
        <table class="skill-table">
          <tbody>
            ${group.items
              .map(
                (item) => `
              <tr>
                <td class="skill-name">${item.nom}</td>
                <td class="skill-bar-cell">
                  <div class="skill-bar">
                    <span class="skill-bar__fill" data-level="${item.niveau}"></span>
                  </div>
                </td>
                <td class="skill-delta">${item.delta}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`
    )
    .join("");
}

function renderArchives() {
  const grid = document.getElementById("archives-grid");
  const buildList = (title, items) => `
    <div>
      <h3 class="archive-col__title">${title}</h3>
      ${items
        .map(
          (i) => `
        <article class="archive-item">
          <span class="archive-item__date">${i.dates}</span>
          <h4 class="archive-item__title">${i.intitule}</h4>
          <p class="archive-item__place">${i.lieu}</p>
          <p class="archive-item__desc">${i.description}</p>
        </article>`
        )
        .join("")}
    </div>`;

  grid.innerHTML =
    buildList("Expériences", DATA.parcours.experiences) +
    buildList("Formations", DATA.parcours.formations);

  document.getElementById("pull-quote-text").textContent = `« ${DATA.citation.texte} »`;
  document.getElementById("pull-quote-author").textContent = DATA.citation.auteur;
}

function renderContact() {
  const c = DATA.contact;
  document.getElementById("classifieds-info").innerHTML = `
    <div><dt>RECHERCHE</dt><dd>${c.recherche}</dd></div>
    <div><dt>PROPOSE</dt><dd>${c.propose}</dd></div>
    <div>
      <dt>CONTACT</dt>
      <dd>
        <a href="mailto:${c.email}">${c.email}</a> ·
        <a href="${c.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a> ·
        <a href="${c.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
      </dd>
    </div>`;
}

function renderColophon() {
  document.getElementById("colophon-text").textContent =
    `Imprimé à ${DATA.ville} · Typographie Playfair Display & Source Serif 4 · © ${DATA.annee} ${DATA.nom}`;
}

/* ==========================================================================
   INTERACTIONS
   ========================================================================== */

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
}

function initThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  const label = btn.querySelector(".theme-label");
  try {
    if (localStorage.getItem("tdd-theme") === "night") {
      document.documentElement.classList.add("night");
      btn.setAttribute("aria-pressed", "true");
      label.textContent = "Édition de jour";
    }
  } catch { /* ignore */ }

  btn.addEventListener("click", () => {
    const isNight = document.documentElement.classList.toggle("night");
    btn.setAttribute("aria-pressed", String(isNight));
    label.textContent = isNight ? "Édition de jour" : "Édition de nuit";
    try {
      localStorage.setItem("tdd-theme", isNight ? "night" : "day");
    } catch { /* ignore */ }
  });
}

function initReadingProgress() {
  const bar = document.getElementById("reading-progress");
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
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
          entry.target.querySelectorAll(".skill-bar__fill").forEach((bar) => {
            bar.style.width = `${bar.dataset.level}%`;
          });
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  sections.forEach((s) => obs.observe(s));
}

function initCounterAnimation() {
  const el = document.getElementById("project-counter");
  const target = parseInt(el.dataset.target || "0", 10);
  let current = 0;
  const step = () => {
    if (current < target) {
      current += 1;
      el.textContent = String(current);
      setTimeout(step, 140);
    }
  };
  setTimeout(step, 350);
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
    document.getElementById("err-name").textContent = name ? "" : "Veuillez indiquer votre nom.";
    if (!name) valid = false;

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    document.getElementById("err-email").textContent = emailOk ? "" : "Veuillez saisir une adresse e-mail valide.";
    if (!emailOk) valid = false;

    document.getElementById("err-message").textContent = message ? "" : "Veuillez écrire un message.";
    if (!message) valid = false;

    if (!valid) {
      status.textContent = "";
      return;
    }

    status.textContent = `Merci ${name} ! Votre message a bien été préparé. (Pour l'envoi réel, connectez l'attribut action du formulaire à Formspree.)`;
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