/* ==========================================================================
   THE DAILY DEV — Données centralisées (tout le CV de Marine Cadio)
   ========================================================================== */

const DATA = {
  nom: "Marine Cadio",
  metier: "Master Stratégie & Management International · Conseil IT, IA & Transformation Digitale",
  annee: 2026,
  ville: "Paris — Mobile",
  meteo: "Ciel dégagé pour les recrutements",
  portrait: "./photo.jpg",
  portraitLegende: "Marine Cadio, Paris — Mobile (France & International), 2026",

  kicker: "ÉDITION SPÉCIALE · STAGE 6 MOIS DÈS LE 15 FÉVRIER 2027",
  headline: "Marine Cadio : stratégie métier, transformation IT, IA & pilotage international",
  chapeau:
    "Étudiante en Master Stratégie & Management International (Université Paris-Saclay), orientée conseil IT & IA, analyse de flux ERP, suivi de KPI et relation client internationale.",
  editorial: [
    "Étudiante en Master Stratégie & Management International à l'Université Paris-Saclay, je prépare un stage en conseil en transformation IT et IA à partir du 15 février 2027. J'ai conçu un MVP d'IA anti-rupture de stock sur données ERP, de l'analyse métier au prototypage itératif, et mené des missions conseil pour la start-up CURE51 ainsi que pour le Conseil régional d'Île-de-France.",
    "Mon parcours combine rigueur analytique et terrain international : gestion de projet import/export chez Delta International JSC (Hanoï, Vietnam), marketing et prospection B2B chez Vins Nadal (Îles Baléares, Espagne), et relation client exigeante (COS, Citadium, Groupe Printemps, Zara / Inditex). Mobile depuis Paris en France comme à l'international."
  ],

  enBref: [
    { label: "Localisation", value: "Paris — Mobile (France & International)" },
    { label: "Disponibilité", value: "Stage 6 mois dès le 15 février 2027" },
    { label: "Formation", value: "Master Stratégie & Management Int. (Paris-Saclay)" },
    { label: "Langues", value: "Français (natif) · Anglais (professionnel)" }
  ],

  ceMoisCi: [
    "Apprend : Gouvernance IA & architectures ERP",
    "Lit : Transformation digitale en cabinet de conseil",
    "Construit : MVP anti-rupture de stock & CV The Daily Dev"
  ],

  ticker: [
    { date: "FÉV 2027", texte: "Disponible pour un stage Conseil IT, IA & Transformation Digitale", lien: "contact" },
    { date: "2026", texte: "MVP d'IA anti-rupture de stock sur données ERP", lien: "projet-erp" },
    { date: "2026", texte: "Mission conseil stratégique — CURE51", lien: "projet-cure51" },
    { date: "2026", texte: "Mission conseil — Conseil régional d'Île-de-France", lien: "projet-idf" },
    { date: "03/2026", texte: "Stage Management de projet import/export — Delta International JSC (Vietnam)", lien: "projet-vietnam" },
    { date: "04/2025", texte: "Stage Marketing & Import/export — Vins Nadal (Espagne)", lien: "projet-espagne" },
    { date: "2023–2025", texte: "Vente & relation client — COS, Citadium, Groupe Printemps, Zara / Inditex", lien: "archives" }
  ],

  projets: [
    {
      id: "projet-erp",
      featured: true,
      categorie: "Data",
      titre: "MVP d'IA anti-rupture de stock sur données ERP",
      date: "2026",
      resume:
        "Conception d'un prototype itératif pour prévenir les ruptures de stock à partir de données ERP, de l'analyse métier jusqu'à l'aide à la décision.",
      descriptionLongue:
        "Projet académique et appliqué : cadrage des besoins métiers, structuration des données ERP, identification des signaux faibles et prototypage itératif d'un MVP orienté réduction des ruptures et fiabilisation des approvisionnements.",
      stack: ["ERP", "Analyse métier", "IA appliquée", "KPI"],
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
      resume:
        "Diagnostic, benchmark et recommandations structurées pour une start-up innovante.",
      descriptionLongue:
        "Mission de conseil en équipe : analyse du positionnement, structuration des enjeux et restitution de recommandations opérationnelles.",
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
      resume:
        "Analyse d'enjeux institutionnels et synthèse de livrables en environnement public.",
      descriptionLongue:
        "Structuration d'une analyse de contexte, suivi d'indicateurs et élaboration de recommandations adaptées aux parties prenantes.",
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
      resume:
        "Analyse et pilotage de flux import/export à Hanoï (Vietnam), suivi de KPI et coordination en anglais.",
      descriptionLongue:
        "Suivi des données de flux, identification des points de blocage, pistes d'optimisation des processus et coordination multi-acteurs en anglais dans le respect des délais et de la conformité.",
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
      resume:
        "Prospection B2B internationale aux Îles Baléares (Espagne), suivi KPI, SEO et supports print/digitaux.",
      descriptionLongue:
        "Identification et relance de prospects B2B, appui commercial, suivi des indicateurs de performance et référencement (SEO).",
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
        { nom: "Analyse métier & données ERP", niveau: 90, delta: "+18 ↑" },
        { nom: "Pilotage KPI & reporting", niveau: 92, delta: "+15 ↑" },
        { nom: "Structuration de recommandations", niveau: 86, delta: "+12 ↑" }
      ]
    },
    {
      groupe: "Outils & Tech",
      items: [
        { nom: "Prototypage MVP IA", niveau: 82, delta: "+25 ↑" },
        { nom: "Excel / Analyse de flux", niveau: 90, delta: "+10 ↑" },
        { nom: "HTML / CSS / Git / GitHub Pages", niveau: 74, delta: "+22 ↑" }
      ]
    },
    {
      groupe: "Soft skills",
      items: [
        { nom: "Esprit analytique & synthèse", niveau: 94, delta: "+8 ↑" },
        { nom: "Orientation résultats & adaptabilité", niveau: 92, delta: "+11 ↑" },
        { nom: "Relation client & négociation", niveau: 90, delta: "+9 ↑" }
      ]
    },
    {
      groupe: "Langues",
      items: [
        { nom: "Français (natif)", niveau: 100, delta: "stable" },
        { nom: "Anglais (professionnel)", niveau: 88, delta: "+9 ↑" }
      ]
    }
  ],

  parcours: {
    experiences: [
      {
        dates: "03/2026",
        intitule: "Stage Management de projet import/export — Delta International JSC",
        lieu: "Hanoï, Vietnam",
        description: "Analyse et pilotage de flux import/export, suivi des données, optimisation des processus et coordination en anglais."
      },
      {
        dates: "2026",
        intitule: "Missions conseil — CURE51 & Conseil régional d'Île-de-France",
        lieu: "Paris / Île-de-France",
        description: "Diagnostic stratégique, synthèse d'enjeux et livrables d'aide à la décision."
      },
      {
        dates: "04/2025",
        intitule: "Stage Assistante Marketing et Import/export — Vins Nadal",
        lieu: "Îles Baléares, Espagne",
        description: "Prospection B2B internationale, suivi KPI, SEO et création de contenus print et digitaux."
      },
      {
        dates: "2023 – 2025",
        intitule: "Vente & relation client — COS, Citadium, Groupe Printemps, Zara / Inditex",
        lieu: "France",
        description: "Accueil, conseil, fidélisation client et suivi des objectifs (dont CDI temps partiel COS 11/2024–03/2025)."
      }
    ],
    formations: [
      {
        dates: "En cours · 2026",
        intitule: "Master Stratégie & Management International",
        lieu: "Université Paris-Saclay",
        description: "Stratégie d'entreprise, management international et transformation IT / IA."
      }
    ]
  },

  citation: {
    texte: "Comprendre le métier avant de choisir la technologie, puis itérer vite pour créer un impact mesurable.",
    auteur: "Marine Cadio — Édition 2026"
  },

  contact: {
    recherche: "Stage de 6 mois en Conseil Transformation IT, IA & Stratégie Digitale à partir du 15 février 2027 (Paris — Mobile).",
    propose: "Analyse métier & ERP, MVP IA, missions conseil (CURE51, Région Île-de-France), expérience internationale (Vietnam, Espagne) et relation client.",
    email: "marine.cadio3@gmail.com",
    linkedin: "https://www.linkedin.com/",
    github: "https://github.com/Marinecadio/moncv"
  }
};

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
  initPrintButton();
  initReadingProgress();
  initRevealObserver();
  initCounterAnimation();
  initContactForm();
  initEasterEgg();
});

function renderMeta() {
  const dateEl = document.getElementById("today-date");
  const formatted = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date());
  dateEl.textContent = formatted.charAt(0).toUpperCase() + formatted.slice(1);

  document.getElementById("issue-number").textContent = `N° ${DATA.annee}`;
  document.getElementById("meta-city").textContent = DATA.ville;
  document.getElementById("meta-weather").textContent = `Météo : ${DATA.meteo}`;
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
  document.getElementById("hero-editorial").innerHTML = DATA.editorial.map((p) => `<p>${p}</p>`).join("");

  const portraitImg = document.getElementById("hero-portrait");
  portraitImg.src = DATA.portrait;
  portraitImg.alt = `Portrait de ${DATA.nom}`;
  portraitImg.onerror = () => {
    portraitImg.remove();
    const fallback = document.createElement("span");
    fallback.className = "press-photo__fallback";
    fallback.textContent = "MC";
    document.getElementById("portrait-frame").appendChild(fallback);
  };
  document.getElementById("hero-caption").textContent = DATA.portraitLegende;

  document.getElementById("brief-list").innerHTML = DATA.enBref.map((b) => `<dt>${b.label}</dt><dd>${b.value}</dd>`).join("");
  document.getElementById("this-month-list").innerHTML = DATA.ceMoisCi.map((i) => `<li>${i}</li>`).join("");
  document.getElementById("project-counter").dataset.target = String(DATA.projets.length);
}

function renderFilters() {
  const categories = ["Tous", "Web", "Data", "Mobile", "Autre"];
  const wrap = document.getElementById("project-filters");
  wrap.innerHTML = categories
    .map((cat) => `<button type="button" class="filter-btn ${cat === "Tous" ? "is-active" : ""}" data-cat="${cat}">${cat}</button>`)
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
  const list = filterCat === "Tous" ? DATA.projets : DATA.projets.filter((p) => p.categorie === filterCat);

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
            <a href="${p.demoUrl}">Lire l'article</a>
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
  document.getElementById("modal-repo").href = p.repoUrl;
  modal.showModal();
}

document.getElementById("modal-close").addEventListener("click", () => document.getElementById("project-modal").close());
document.getElementById("modal-demo").addEventListener("click", () => document.getElementById("project-modal").close());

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
                  <div class="skill-bar"><span class="skill-bar__fill" data-level="${item.niveau}"></span></div>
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

  grid.innerHTML = buildList("Expériences", DATA.parcours.experiences) + buildList("Formations", DATA.parcours.formations);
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
  } catch {}

  btn.addEventListener("click", () => {
    const isNight = document.documentElement.classList.toggle("night");
    btn.setAttribute("aria-pressed", String(isNight));
    label.textContent = isNight ? "Édition de jour" : "Édition de nuit";
    try { localStorage.setItem("tdd-theme", isNight ? "night" : "day"); } catch {}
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
