import './style.css'
import 'aos/dist/aos.css'
import AOS from 'aos'
import gsap from 'gsap'

const SVG_NS = 'http://www.w3.org/2000/svg'

/**
 * Lit et parse les donnees JSON embarquees dans #cv-data.
 * @returns {object}
 */
function loadCvData() {
  const dataEl = document.getElementById('cv-data')
  if (!dataEl) {
    throw new Error('Missing #cv-data JSON script element.')
  }
  return JSON.parse(dataEl.textContent)
}

/**
 * Valide une URL de lien autorisee pour eviter les schemas dangereux (javascript:, data:, etc.).
 * @param {string} rawHref
 * @returns {string | null}
 */
function sanitizeHref(rawHref) {
  if (typeof rawHref !== 'string') return null
  const trimmed = rawHref.trim()
  if (!trimmed) return null
  if (
    trimmed.startsWith('#') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('/') ||
    /^https?:\/\//i.test(trimmed) ||
    /^mailto:/i.test(trimmed) ||
    /^tel:/i.test(trimmed)
  ) {
    return trimmed
  }
  return null
}

/**
 * Verifie qu'une image embarquee est une Data URL image sure.
 * @param {string} src
 * @returns {boolean}
 */
function isSafeImageDataUrl(src) {
  return (
    typeof src === 'string' &&
    /^data:image\/(jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(src.trim())
  )
}

/**
 * Cree un element DOM avec classes CSS et texte optionnels.
 * @param {string} tag
 * @param {string} [className]
 * @param {string} [text]
 * @returns {HTMLElement}
 */
function el(tag, className = '', text = '') {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text) node.textContent = text
  return node
}

/**
 * Cree une icone SVG decorative accessible (aria-hidden="true").
 * @param {string} type
 * @param {string} [className]
 * @returns {SVGElement}
 */
function createIcon(type, className = 'h-4 w-4 shrink-0') {
  const svg = document.createElementNS(SVG_NS, 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('fill', 'none')
  svg.setAttribute('stroke', 'currentColor')
  svg.setAttribute('stroke-width', '1.8')
  svg.setAttribute('stroke-linecap', 'round')
  svg.setAttribute('stroke-linejoin', 'round')
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('class', className)

  const paths = {
    print: [
      'M6 9V2h12v7',
      'M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2',
      'M6 14h12v8H6z',
    ],
    menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
    close: ['M6 6l12 12', 'M18 6L6 18'],
    email: ['M4 4h16v16H4z', 'M4 6l8 6 8-6'],
    phone: [
      'M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z',
    ],
    linkedin: [
      'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z',
      'M2 9h4v12H2z',
      'M4 4a2 2 0 1 0 0 .01',
    ],
    github: [
      'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22',
    ],
    location: [
      'M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z',
      'M12 11a2 2 0 1 0 0-.01',
    ],
    external: ['M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6', 'M15 3h6v6', 'M10 14L21 3'],
  }

  for (const d of paths[type] || paths.external) {
    const path = document.createElementNS(SVG_NS, 'path')
    path.setAttribute('d', d)
    svg.appendChild(path)
  }

  return svg
}

/**
 * Met a jour les balises meta et le titre du document a partir des donnees JSON.
 * @param {object} meta
 */
function applyDocumentMeta(meta) {
  if (meta?.pageTitle) {
    document.title = meta.pageTitle
  }
  if (meta?.description) {
    let metaDesc = document.querySelector('meta[name="description"]')
    if (!metaDesc) {
      metaDesc = document.createElement('meta')
      metaDesc.setAttribute('name', 'description')
      document.head.appendChild(metaDesc)
    }
    metaDesc.setAttribute('content', meta.description)
  }
}

/**
 * Construit le lien d'evitement clavier vers le contenu principal.
 * @param {object} ui
 * @returns {HTMLAnchorElement}
 */
function buildSkipLink(ui) {
  const link = el(
    'a',
    'sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-indigo-600 print:hidden',
    ui.skipToContent
  )
  link.href = '#contenu-principal'
  return link
}

/**
 * Construit la barre de navigation fixe responsive avec bouton Imprimer / PDF.
 * @param {object} data
 * @returns {{ nav: HTMLElement, closeMobileMenu: (restoreFocus?: boolean) => void, navLinks: HTMLAnchorElement[] }}
 */
function buildNavbar(data) {
  const { navigation, header, ui } = data
  const navLinks = []

  const nav = el(
    'nav',
    'fixed top-0 inset-x-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm print:hidden'
  )
  nav.setAttribute('aria-label', ui.navAriaLabel)

  const container = el('div', 'mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8')

  const brandLink = el(
    'a',
    'inline-flex shrink-0 items-center gap-2 rounded-md px-1.5 py-1 text-sm font-semibold text-slate-900 transition-colors hover:text-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700'
  )
  brandLink.href = `#${header.id}`
  brandLink.setAttribute('aria-label', ui.topLinkAriaLabel)

  const monogram = el(
    'span',
    'inline-flex h-7 w-7 items-center justify-center rounded-md bg-slate-900 text-xs font-bold tracking-wider text-white',
    header.initials
  )
  monogram.setAttribute('aria-hidden', 'true')
  const brandName = el('span', 'whitespace-nowrap', header.name)
  brandLink.append(monogram, brandName)

  const desktopList = el('ul', 'hidden lg:flex lg:items-center lg:gap-0.5')
  for (const item of navigation) {
    const li = el('li')
    const link = el(
      'a',
      'whitespace-nowrap rounded-md px-2 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 xl:px-2.5 xl:text-sm',
      item.label
    )
    link.href = `#${item.id}`
    link.dataset.sectionTarget = item.id
    navLinks.push(link)
    li.appendChild(link)
    desktopList.appendChild(li)
  }

  const actions = el('div', 'flex shrink-0 items-center gap-2')

  const printBtn = el(
    'button',
    'inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 sm:text-sm'
  )
  printBtn.type = 'button'
  printBtn.setAttribute('aria-label', ui.printButtonAriaLabel)
  printBtn.append(createIcon('print', 'h-4 w-4 shrink-0'), el('span', '', ui.printButtonLabel))
  printBtn.addEventListener('click', () => {
    window.print()
  })

  const menuBtn = el(
    'button',
    'inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 lg:hidden'
  )
  menuBtn.type = 'button'
  menuBtn.setAttribute('aria-expanded', 'false')
  menuBtn.setAttribute('aria-controls', 'mobile-menu')
  menuBtn.setAttribute('aria-label', ui.menuToggleLabel)

  const iconOpen = createIcon('menu', 'h-5 w-5')
  const iconClose = createIcon('close', 'hidden h-5 w-5')
  menuBtn.append(iconOpen, iconClose)

  actions.append(printBtn, menuBtn)
  container.append(brandLink, desktopList, actions)

  const mobilePanel = el('div', 'hidden border-t border-slate-200 bg-white px-4 py-3 shadow-sm lg:hidden')
  mobilePanel.id = 'mobile-menu'
  const mobileList = el('ul', 'flex flex-col gap-1')

  const closeMobileMenu = (restoreFocus = false) => {
    mobilePanel.classList.add('hidden')
    menuBtn.setAttribute('aria-expanded', 'false')
    iconOpen.classList.remove('hidden')
    iconClose.classList.add('hidden')
    if (restoreFocus) {
      menuBtn.focus()
    }
  }

  for (const item of navigation) {
    const li = el('li')
    const link = el(
      'a',
      'block rounded-md px-3 py-2.5 text-base font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700',
      item.label
    )
    link.href = `#${item.id}`
    link.dataset.sectionTarget = item.id
    link.addEventListener('click', () => closeMobileMenu(false))
    navLinks.push(link)
    li.appendChild(link)
    mobileList.appendChild(li)
  }

  mobilePanel.appendChild(mobileList)

  menuBtn.addEventListener('click', () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true'
    if (isExpanded) {
      closeMobileMenu(false)
    } else {
      mobilePanel.classList.remove('hidden')
      menuBtn.setAttribute('aria-expanded', 'true')
      iconOpen.classList.add('hidden')
      iconClose.classList.remove('hidden')
    }
  })

  nav.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
      closeMobileMenu(true)
    }
  })

  nav.append(container, mobilePanel)
  return { nav, closeMobileMenu, navLinks }
}

/**
 * Construit un titre de section harmonise.
 * @param {string} title
 * @param {string} headingId
 * @returns {HTMLHeadingElement}
 */
function buildSectionTitle(title, headingId) {
  const heading = el(
    'h2',
    'mb-5 flex items-center gap-3 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl print:mb-3 print:text-lg',
    title
  )
  heading.id = headingId
  const bar = el('span', 'h-5 w-1 rounded-full bg-indigo-700 print:bg-slate-900')
  bar.setAttribute('aria-hidden', 'true')
  heading.prepend(bar)
  return heading
}

/**
 * Cree un conteneur <section> avec attributs d'accessibilite et AOS.
 * @param {string} id
 * @param {string} title
 * @returns {HTMLElement}
 */
function createSection(id, title) {
  const section = el(
    'section',
    'mt-8 scroll-mt-20 border-t border-slate-200 pt-8 print:mt-5 print:border-slate-300 print:pt-4'
  )
  section.id = id
  const headingId = `${id}-titre`
  section.setAttribute('aria-labelledby', headingId)
  section.setAttribute('data-aos', 'fade-up')
  section.setAttribute('data-aos-duration', '500')
  section.setAttribute('data-aos-once', 'true')
  section.appendChild(buildSectionTitle(title, headingId))
  return section
}

/**
 * Construit l'en-tete du CV (nom, titre vise, disponibilite, localisation, liens).
 * @param {object} header
 * @param {object} ui
 * @returns {HTMLElement}
 */
function buildHeader(header, ui) {
  const headerEl = el(
    'header',
    'scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 print:rounded-none print:border-0 print:border-b print:border-slate-300 print:p-0 print:pb-4 print:shadow-none'
  )
  headerEl.id = header.id

  const identityBlock = el('div', 'flex items-start gap-4 sm:gap-5')
  let avatar
  if (isSafeImageDataUrl(header.photo)) {
    avatar = el(
      'img',
      'h-16 w-16 shrink-0 rounded-xl border border-slate-200 object-cover sm:h-20 sm:w-20 print:h-14 print:w-14'
    )
    avatar.src = header.photo.trim()
    avatar.alt = header.avatarAlt || header.name
  } else {
    avatar = el(
      'div',
      'flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-lg font-bold tracking-wider text-white sm:h-16 sm:w-16 sm:text-xl print:h-12 print:w-12 print:text-base',
      header.initials
    )
    avatar.setAttribute('role', 'img')
    avatar.setAttribute('aria-label', header.avatarAlt || header.name)
  }
  avatar.setAttribute('data-hero-animate', 'true')

  const titleGroup = el('div', 'min-w-0 flex-1')
  const metaRow = el('div', 'mb-2 flex flex-wrap items-center gap-2.5')
  metaRow.setAttribute('data-hero-animate', 'true')

  if (header.availabilityBadge) {
    const badge = el(
      'span',
      'inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3 py-0.5 text-xs font-semibold text-indigo-800 print:border-slate-300 print:bg-slate-100 print:text-slate-800',
      header.availabilityBadge
    )
    metaRow.appendChild(badge)
  }

  if (header.location) {
    const locationSpan = el(
      'span',
      'inline-flex items-center gap-1 text-xs font-medium text-slate-600',
      header.location
    )
    locationSpan.prepend(createIcon('location', 'h-3.5 w-3.5 text-slate-500'))
    metaRow.appendChild(locationSpan)
  }

  const h1 = el('h1', 'text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl print:text-2xl', header.name)
  h1.setAttribute('data-hero-animate', 'true')

  const targetTitle = el(
    'p',
    'mt-2 text-base font-semibold leading-snug text-indigo-800 sm:text-lg print:text-sm print:text-slate-800',
    header.targetTitle
  )
  targetTitle.setAttribute('data-hero-animate', 'true')

  titleGroup.append(metaRow, h1, targetTitle)
  identityBlock.append(avatar, titleGroup)
  headerEl.appendChild(identityBlock)

  if (header.tagline) {
    const tagline = el(
      'p',
      'mt-5 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base print:mt-3 print:text-xs',
      header.tagline
    )
    tagline.setAttribute('data-hero-animate', 'true')
    headerEl.appendChild(tagline)
  }

  if (header.links?.length) {
    const linksList = el('ul', 'mt-5 flex flex-wrap gap-2.5 print:mt-3 print:gap-2')
    linksList.setAttribute('aria-label', ui.headerLinksAriaLabel)
    linksList.setAttribute('data-hero-animate', 'true')

    for (const linkItem of header.links) {
      const safeHref = sanitizeHref(linkItem.href)
      if (!safeHref) continue
      const li = el('li')
      const a = el(
        'a',
        'inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 sm:text-sm print:border-slate-300 print:bg-white print:px-2.5 print:py-1 print:text-xs'
      )
      a.href = safeHref
      if (linkItem.external) {
        a.target = '_blank'
        a.rel = 'noopener noreferrer'
      }
      if (linkItem.ariaLabel) {
        a.setAttribute('aria-label', linkItem.ariaLabel)
      }
      a.append(createIcon(linkItem.type, 'h-4 w-4 text-slate-600'), el('span', '', linkItem.label))
      li.appendChild(a)
      linksList.appendChild(li)
    }

    headerEl.appendChild(linksList)
  }

  return headerEl
}

/**
 * Construit la section Profil.
 * @param {object} profile
 * @returns {HTMLElement}
 */
function buildProfileSection(profile) {
  const section = createSection(profile.id, profile.title)
  const card = el(
    'div',
    'rounded-xl border border-slate-200 bg-white p-5 shadow-2xs print:rounded-lg print:p-3.5 print:shadow-none'
  )
  const summary = el('p', 'text-sm leading-relaxed text-slate-700 sm:text-base print:text-xs', profile.summary)
  card.appendChild(summary)
  section.appendChild(card)
  return section
}

/**
 * Construit la section Experiences professionnelles.
 * @param {object} experiences
 * @returns {HTMLElement}
 */
function buildExperiencesSection(experiences) {
  const section = createSection(experiences.id, experiences.title)
  const list = el('div', 'space-y-4 print:space-y-2.5')

  for (const item of experiences.items) {
    const article = el(
      'article',
      'rounded-xl border border-slate-200 bg-white p-5 shadow-2xs print:rounded-lg print:p-3.5 print:shadow-none'
    )
    const headerRow = el('div', 'flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between')
    const left = el('div')
    const role = el('h3', 'text-base font-semibold text-slate-900 sm:text-lg print:text-sm', item.role)
    const orgText = item.location ? `${item.organization} — ${item.location}` : item.organization
    const org = el('p', 'mt-0.5 text-sm font-medium text-indigo-800 print:text-xs print:text-slate-700', orgText)
    left.append(role, org)
    headerRow.appendChild(left)

    if (item.period) {
      const period = el(
        'span',
        'inline-flex w-fit shrink-0 items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 print:border print:border-slate-300 print:bg-white',
        item.period
      )
      headerRow.appendChild(period)
    }

    article.appendChild(headerRow)

    if (item.description) {
      article.appendChild(el('p', 'mt-3 text-sm leading-relaxed text-slate-700 print:mt-1.5 print:text-xs', item.description))
    }

    if (item.achievements?.length) {
      const ul = el('ul', 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700 print:mt-1.5 print:space-y-0.5 print:text-xs')
      for (const point of item.achievements) {
        ul.appendChild(el('li', '', point))
      }
      article.appendChild(ul)
    }

    list.appendChild(article)
  }

  section.appendChild(list)
  return section
}

/**
 * Construit la section Projets d'etude.
 * @param {object} projects
 * @returns {HTMLElement}
 */
function buildProjectsSection(projects) {
  const section = createSection(projects.id, projects.title)
  const grid = el('div', 'grid grid-cols-1 gap-4 md:grid-cols-2 print:grid-cols-2 print:gap-2.5')

  for (const project of projects.items) {
    const article = el(
      'article',
      'flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-2xs print:rounded-lg print:p-3.5 print:shadow-none'
    )
    const top = el('div')
    const meta = el('div', 'flex items-center justify-between gap-2 text-xs font-medium text-indigo-800 print:text-slate-700')
    meta.appendChild(el('span', '', project.context))
    if (project.period) {
      meta.appendChild(el('span', 'shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-700', project.period))
    }

    const title = el('h3', 'mt-1.5 text-base font-semibold text-slate-900 print:text-sm', project.title)
    top.append(meta, title)

    if (project.description) {
      top.appendChild(el('p', 'mt-2 text-sm leading-relaxed text-slate-700 print:text-xs', project.description))
    }

    article.appendChild(top)
    grid.appendChild(article)
  }

  section.appendChild(grid)
  return section
}

/**
 * Construit la section Engagements.
 * @param {object} engagements
 * @returns {HTMLElement}
 */
function buildEngagementsSection(engagements) {
  const section = createSection(engagements.id, engagements.title)
  const grid = el('div', 'grid grid-cols-1 gap-4 sm:grid-cols-2 print:grid-cols-2 print:gap-2.5')

  for (const item of engagements.items) {
    const article = el(
      'article',
      'rounded-xl border border-slate-200 bg-white p-5 shadow-2xs print:rounded-lg print:p-3.5 print:shadow-none'
    )
    const headerRow = el('div', 'flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between')
    const left = el('div')
    const title = el('h3', 'text-base font-semibold text-slate-900 print:text-sm', item.title)
    left.appendChild(title)

    if (item.organization) {
      left.appendChild(el('p', 'mt-0.5 text-sm font-medium text-indigo-800 print:text-xs print:text-slate-700', item.organization))
    }

    headerRow.appendChild(left)

    if (item.period) {
      headerRow.appendChild(
        el(
          'span',
          'inline-flex w-fit shrink-0 items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 print:border print:border-slate-300 print:bg-white',
          item.period
        )
      )
    }

    article.appendChild(headerRow)

    if (item.description) {
      article.appendChild(el('p', 'mt-2.5 text-sm leading-relaxed text-slate-700 print:mt-1.5 print:text-xs', item.description))
    }

    grid.appendChild(article)
  }

  section.appendChild(grid)
  return section
}

/**
 * Construit la section Formation.
 * @param {object} education
 * @returns {HTMLElement}
 */
function buildEducationSection(education) {
  const section = createSection(education.id, education.title)
  const list = el('div', 'space-y-4 print:space-y-2.5')

  for (const item of education.items) {
    const article = el(
      'article',
      'rounded-xl border border-slate-200 bg-white p-5 shadow-2xs print:rounded-lg print:p-3.5 print:shadow-none'
    )
    const headerRow = el('div', 'flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between')
    const left = el('div')
    const degree = el('h3', 'text-base font-semibold text-slate-900 sm:text-lg print:text-sm', item.degree)
    const instText = item.location ? `${item.institution} — ${item.location}` : item.institution
    const inst = el('p', 'mt-0.5 text-sm font-medium text-indigo-800 print:text-xs print:text-slate-700', instText)
    left.append(degree, inst)
    headerRow.appendChild(left)

    if (item.period) {
      const period = el(
        'span',
        'inline-flex w-fit shrink-0 items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 print:border print:border-slate-300 print:bg-white',
        item.period
      )
      headerRow.appendChild(period)
    }

    article.appendChild(headerRow)

    if (item.details) {
      article.appendChild(el('p', 'mt-3 text-sm leading-relaxed text-slate-700 print:mt-1.5 print:text-xs', item.details))
    }

    list.appendChild(article)
  }

  section.appendChild(list)
  return section
}

/**
 * Construit la section Competences par domaines.
 * @param {object} skills
 * @returns {HTMLElement}
 */
function buildSkillsSection(skills) {
  const section = createSection(skills.id, skills.title)
  const grid = el('div', 'grid grid-cols-1 gap-4 md:grid-cols-3 print:grid-cols-3 print:gap-2.5')

  for (const group of skills.groups) {
    const card = el(
      'article',
      'rounded-xl border border-slate-200 bg-white p-5 shadow-2xs print:rounded-lg print:p-3 print:shadow-none'
    )
    const heading = el('h3', 'text-base font-semibold text-slate-900 print:text-sm', group.category)
    const list = el('ul', 'mt-3 flex flex-wrap gap-2 print:mt-2 print:gap-1.5')

    for (const skillName of group.items) {
      list.appendChild(
        el(
          'li',
          'rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 print:bg-white',
          skillName
        )
      )
    }

    card.append(heading, list)
    grid.appendChild(card)
  }

  section.appendChild(grid)
  return section
}

/**
 * Construit la section Langues.
 * @param {object} languages
 * @returns {HTMLElement}
 */
function buildLanguagesSection(languages) {
  const section = createSection(languages.id, languages.title)
  const grid = el('div', 'grid grid-cols-1 gap-4 sm:grid-cols-3 print:grid-cols-3 print:gap-2.5')

  for (const lang of languages.items) {
    const card = el(
      'article',
      'flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-2xs print:rounded-lg print:p-3 print:shadow-none'
    )
    const name = el('h3', 'text-base font-semibold text-slate-900 print:text-sm', lang.name)
    const level = el(
      'span',
      'rounded-full border border-indigo-200 bg-indigo-50 px-3 py-0.5 text-xs font-semibold text-indigo-800 print:border-slate-300 print:bg-white print:text-slate-800',
      lang.level
    )
    card.append(name, level)
    grid.appendChild(card)
  }

  section.appendChild(grid)
  return section
}

/**
 * Construit la section Contact.
 * @param {object} contact
 * @returns {HTMLElement}
 */
function buildContactSection(contact) {
  const section = createSection(contact.id, contact.title)

  if (contact.intro) {
    section.appendChild(el('p', 'mb-4 text-sm leading-relaxed text-slate-700 sm:text-base print:mb-2 print:text-xs', contact.intro))
  }

  const grid = el('dl', 'grid grid-cols-1 gap-3 sm:grid-cols-2 print:grid-cols-2 print:gap-2')

  for (const method of contact.methods) {
    const item = el('div', 'rounded-xl border border-slate-200 bg-white p-4 shadow-2xs print:rounded-lg print:p-2.5 print:shadow-none')
    const dt = el('dt', 'text-xs font-medium uppercase tracking-wide text-slate-600', method.label)
    const dd = el('dd', 'mt-1 text-sm font-semibold text-slate-900 print:text-xs')

    const safeHref = sanitizeHref(method.href)
    if (safeHref) {
      const link = el(
        'a',
        'inline-flex items-center gap-1.5 text-indigo-800 underline decoration-indigo-300 underline-offset-4 transition-colors hover:text-indigo-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 print:text-slate-900 print:no-underline',
        method.value
      )
      link.href = safeHref
      if (method.external) {
        link.target = '_blank'
        link.rel = 'noopener noreferrer'
      }
      if (method.ariaLabel) {
        link.setAttribute('aria-label', method.ariaLabel)
      }
      dd.appendChild(link)
    } else {
      dd.textContent = method.value
    }

    item.append(dt, dd)
    grid.appendChild(item)
  }

  section.appendChild(grid)
  return section
}

/**
 * Active la mise en surbrillance de la section visible dans le menu de navigation.
 * @param {HTMLAnchorElement[]} navLinks
 */
function setupActiveSectionObserver(navLinks) {
  const sections = document.querySelectorAll('main section[id]')
  if (!('IntersectionObserver' in window) || sections.length === 0) return

  const setActive = (activeId) => {
    for (const link of navLinks) {
      const isMatch = link.dataset.sectionTarget === activeId
      if (isMatch) {
        link.setAttribute('aria-current', 'location')
        link.classList.add('bg-slate-100', 'text-slate-950')
      } else {
        link.removeAttribute('aria-current')
        link.classList.remove('bg-slate-100', 'text-slate-950')
      }
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActive(entry.target.id)
        }
      }
    },
    { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
  )

  sections.forEach((section) => observer.observe(section))
}

/**
 * Initialise AOS et les animations GSAP legeres en respectant prefers-reduced-motion.
 */
function setupAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  AOS.init({
    duration: 500,
    easing: 'ease-out-cubic',
    once: true,
    offset: 36,
    disable: () => prefersReducedMotion,
  })

  if (prefersReducedMotion) return

  gsap.from('[data-hero-animate]', {
    y: 12,
    opacity: 0,
    duration: 0.45,
    stagger: 0.06,
    ease: 'power2.out',
    clearProps: 'transform,opacity',
  })
}

/**
 * Point d'entree : assemble la page complete a partir de #cv-data.
 */
function initCvApp() {
  const data = loadCvData()
  applyDocumentMeta(data.meta)

  const app = document.getElementById('app')
  if (!app) return

  const { nav, closeMobileMenu, navLinks } = buildNavbar(data)

  const main = el(
    'main',
    'mx-auto max-w-4xl px-4 pt-20 pb-12 sm:px-6 sm:pt-24 lg:px-8 print:max-w-none print:px-0 print:pt-0 print:pb-0'
  )
  main.id = 'contenu-principal'
  main.tabIndex = -1

  main.append(
    buildHeader(data.header, data.ui),
    buildProfileSection(data.sections.profile),
    buildExperiencesSection(data.sections.experiences),
    buildProjectsSection(data.sections.projects),
    buildEngagementsSection(data.sections.engagements),
    buildEducationSection(data.sections.education),
    buildSkillsSection(data.sections.skills),
    buildLanguagesSection(data.sections.languages),
    buildContactSection(data.sections.contact)
  )

  const footer = el(
    'footer',
    'mx-auto flex max-w-4xl flex-col items-center justify-between gap-2 border-t border-slate-200 px-4 py-6 text-center text-xs text-slate-600 sm:flex-row sm:px-6 lg:px-8 print:hidden'
  )
  footer.appendChild(el('span', '', data.ui.footerNote))
  const safeLegalHref = sanitizeHref(data.ui.footerLegalHref)
  if (data.ui.footerLegalLabel && safeLegalHref) {
    const legalLink = el(
      'a',
      'font-medium text-indigo-800 underline decoration-indigo-300 underline-offset-4 transition-colors hover:text-indigo-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700',
      data.ui.footerLegalLabel
    )
    legalLink.href = safeLegalHref
    footer.appendChild(legalLink)
  }

  app.replaceChildren(buildSkipLink(data.ui), nav, main, footer)

  window.addEventListener('beforeprint', () => closeMobileMenu(false))
  setupActiveSectionObserver(navLinks)
  setupAnimations()
}

initCvApp()
