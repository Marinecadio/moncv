import './style.css'
import 'aos/dist/aos.css'
import AOS from 'aos'
import gsap from 'gsap'

const SVG_NS = 'http://www.w3.org/2000/svg'
const LANG_STORAGE_KEY = 'moncv_lang'

let activeObserver = null
let aosInitialized = false
let currentCloseMenu = null

/**
 * Lit et parse les donnees JSON embarquees dans #cv-data.
 * @returns {object}
 */
function loadRawCvData() {
  const dataEl = document.getElementById('cv-data')
  if (!dataEl) {
    throw new Error('Missing #cv-data JSON script element.')
  }
  return JSON.parse(dataEl.textContent)
}

/**
 * Resout les donnees pour la langue demandee tout en restant compatible avec un JSON monolingue.
 * @param {object} rawData
 * @param {string} lang
 * @returns {{ lang: string, availableLangs: string[], locale: object, shared: object }}
 */
function resolveLocaleData(rawData, lang) {
  if (rawData?.locales && typeof rawData.locales === 'object') {
    const availableLangs = Object.keys(rawData.locales)
    const fallbackLang = rawData.defaultLang && rawData.locales[rawData.defaultLang]
      ? rawData.defaultLang
      : availableLangs[0]
    const resolvedLang = rawData.locales[lang] ? lang : fallbackLang
    return {
      lang: resolvedLang,
      availableLangs,
      locale: rawData.locales[resolvedLang],
      shared: rawData.shared || {},
    }
  }
  return {
    lang: 'fr',
    availableLangs: ['fr'],
    locale: rawData,
    shared: {},
  }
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
 * Verifie qu'une source d'image est une Data URL image sure ou un chemin relatif image local.
 * @param {string} src
 * @returns {string | null}
 */
function sanitizeImageSource(src) {
  if (typeof src !== 'string') return null
  const trimmed = src.trim()
  if (!trimmed) return null
  if (/^data:image\/(jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
    return trimmed
  }
  if (/^(\.\/|\/)[^\s"'<>]+\.(png|jpe?g|webp|gif|avif|svg)$/i.test(trimmed)) {
    return trimmed
  }
  return null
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
 * Cree une icone SVG decorative accessible (aria-hidden="true") avec style homogene.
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
    profile: ['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'],
    experiences: [
      'M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z',
      'M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16',
    ],
    projects: [
      'M12 2L2 7l10 5 10-5-10-5z',
      'M2 17l10 5 10-5',
      'M2 12l10 5 10-5',
    ],
    engagements: [
      'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12z',
      'M8.21 13.89L7 23l5-3 5 3-1.21-9.12',
    ],
    education: [
      'M22 10l-10-5-10 5 10 5 10-5z',
      'M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5',
    ],
    skills: [
      'M4 21v-7',
      'M4 10V3',
      'M12 21v-9',
      'M12 8V3',
      'M20 21v-5',
      'M20 12V3',
      'M2 14h4',
      'M10 8h4',
      'M18 16h4',
    ],
    languages: [
      'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z',
      'M2 12h20',
      'M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z',
    ],
    contact: ['M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M22 6l-10 7L2 6'],
  }

  for (const d of paths[type] || paths.external) {
    const path = document.createElementNS(SVG_NS, 'path')
    path.setAttribute('d', d)
    svg.appendChild(path)
  }

  return svg
}

/**
 * Met a jour la langue du document, le titre et la description meta.
 * @param {string} lang
 * @param {object} meta
 */
function applyDocumentMeta(lang, meta) {
  document.documentElement.lang = lang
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
 * Construit le selecteur de langue FR / EN dans la barre de navigation.
 * @param {string} currentLang
 * @param {string[]} availableLangs
 * @param {object} ui
 * @param {(nextLang: string) => void} onSelectLang
 * @returns {HTMLElement | null}
 */
function buildLanguageSwitcher(currentLang, availableLangs, ui, onSelectLang) {
  if (availableLangs.length < 2) return null

  const group = el(
    'div',
    'inline-flex items-center rounded-lg border border-slate-300 bg-slate-50 p-0.5'
  )
  group.setAttribute('role', 'group')
  group.setAttribute('aria-label', ui.langSwitchAriaLabel)

  for (const langCode of availableLangs) {
    const isActive = langCode === currentLang
    const btn = el(
      'button',
      isActive
        ? 'cursor-pointer rounded-md bg-slate-900 px-2 py-1 text-xs font-bold uppercase tracking-wide text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700'
        : 'cursor-pointer rounded-md px-2 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700 transition-colors hover:bg-slate-200/70 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700',
      langCode.toUpperCase()
    )
    btn.type = 'button'
    btn.setAttribute('aria-pressed', String(isActive))
    btn.addEventListener('click', () => {
      if (!isActive) onSelectLang(langCode)
    })
    group.appendChild(btn)
  }

  return group
}

/**
 * Construit la barre de navigation fixe responsive avec bascule FR/EN et bouton Imprimer / PDF.
 * @param {object} locale
 * @param {string} currentLang
 * @param {string[]} availableLangs
 * @param {(nextLang: string) => void} onSelectLang
 * @returns {{ nav: HTMLElement, closeMobileMenu: (restoreFocus?: boolean) => void, navLinks: HTMLAnchorElement[] }}
 */
function buildNavbar(locale, currentLang, availableLangs, onSelectLang) {
  const { navigation, header, ui } = locale
  const navLinks = []

  const nav = el(
    'nav',
    'fixed top-0 inset-x-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm print:hidden'
  )
  nav.setAttribute('aria-label', ui.navAriaLabel)

  const container = el('div', 'mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8')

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
  const brandName = el('span', 'hidden whitespace-nowrap sm:inline', header.name)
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

  const langSwitcher = buildLanguageSwitcher(currentLang, availableLangs, ui, onSelectLang)
  if (langSwitcher) {
    actions.appendChild(langSwitcher)
  }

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
    'inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 lg:hidden'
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
 * Construit un titre de section harmonise avec barre d'accent et icone SVG sobre.
 * @param {string} title
 * @param {string} headingId
 * @param {string} [iconType]
 * @returns {HTMLHeadingElement}
 */
function buildSectionTitle(title, headingId, iconType) {
  const heading = el(
    'h2',
    'mb-5 flex items-center gap-2.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl print:mb-3 print:text-lg'
  )
  heading.id = headingId

  const bar = el('span', 'h-5 w-1 shrink-0 rounded-full bg-indigo-700 print:bg-slate-900')
  bar.setAttribute('aria-hidden', 'true')
  heading.appendChild(bar)

  if (iconType) {
    const iconBadge = el(
      'span',
      'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-200/80 bg-indigo-50 text-indigo-800 print:h-6 print:w-6 print:border-slate-300 print:bg-slate-100 print:text-slate-900'
    )
    iconBadge.setAttribute('aria-hidden', 'true')
    iconBadge.appendChild(createIcon(iconType, 'h-4 w-4 print:h-3.5 print:w-3.5'))
    heading.appendChild(iconBadge)
  }

  heading.appendChild(el('span', '', title))
  return heading
}

/**
 * Cree un conteneur <section> avec attributs d'accessibilite, icone et AOS.
 * @param {string} id
 * @param {string} title
 * @param {string} [iconType]
 * @returns {HTMLElement}
 */
function createSection(id, title, iconType) {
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
  section.appendChild(buildSectionTitle(title, headingId, iconType))
  return section
}

/**
 * Construit le monogramme de repli dans l'en-tete.
 * @param {object} header
 * @returns {HTMLDivElement}
 */
function buildMonogramAvatar(header) {
  const avatar = el(
    'div',
    'flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-900 text-xl font-bold tracking-wider text-white shadow-xs sm:h-24 sm:w-24 sm:text-2xl print:h-16 print:w-16 print:text-base print:shadow-none',
    header.initials
  )
  avatar.setAttribute('role', 'img')
  avatar.setAttribute('aria-label', header.monogramAlt || header.avatarAlt || header.name)
  return avatar
}

/**
 * Construit l'en-tete du CV (photo avec repli monogramme, nom, titre, disponibilite, liens).
 * @param {object} header
 * @param {object} ui
 * @param {object} shared
 * @returns {HTMLElement}
 */
function buildHeader(header, ui, shared) {
  const headerEl = el(
    'header',
    'scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 print:rounded-none print:border-0 print:border-b print:border-slate-300 print:p-0 print:pb-4 print:shadow-none'
  )
  headerEl.id = header.id

  const identityBlock = el('div', 'flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6 print:flex-row print:items-center')
  const safePhoto = sanitizeImageSource(header.photo || shared?.photo)

  let avatarNode
  if (safePhoto) {
    const img = el(
      'img',
      'h-20 w-20 shrink-0 rounded-full border-2 border-slate-200 bg-slate-100 object-cover shadow-xs sm:h-24 sm:w-24 print:h-16 print:w-16 print:shadow-none'
    )
    img.src = safePhoto
    img.alt = header.avatarAlt || header.name
    img.addEventListener('error', () => {
      const fallback = buildMonogramAvatar(header)
      img.replaceWith(fallback)
    })
    avatarNode = img
  } else {
    avatarNode = buildMonogramAvatar(header)
  }
  avatarNode.setAttribute('data-hero-animate', 'true')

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
  identityBlock.append(avatarNode, titleGroup)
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

    if (linksList.childElementCount > 0) {
      headerEl.appendChild(linksList)
    }
  }

  return headerEl
}

/**
 * Construit la section Profil.
 * @param {object} profile
 * @returns {HTMLElement}
 */
function buildProfileSection(profile) {
  const section = createSection(profile.id, profile.title, profile.icon || 'profile')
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
  const section = createSection(experiences.id, experiences.title, experiences.icon || 'experiences')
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
  const section = createSection(projects.id, projects.title, projects.icon || 'projects')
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
  const section = createSection(engagements.id, engagements.title, engagements.icon || 'engagements')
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
  const section = createSection(education.id, education.title, education.icon || 'education')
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
  const section = createSection(skills.id, skills.title, skills.icon || 'skills')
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
  const section = createSection(languages.id, languages.title, languages.icon || 'languages')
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
  const section = createSection(contact.id, contact.title, contact.icon || 'contact')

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
  if (activeObserver) {
    activeObserver.disconnect()
    activeObserver = null
  }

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

  activeObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActive(entry.target.id)
        }
      }
    },
    { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
  )

  sections.forEach((section) => activeObserver.observe(section))
}

/**
 * Initialise ou rafraichit AOS et les animations GSAP legeres en respectant prefers-reduced-motion.
 * @param {boolean} animateHero
 */
function setupAnimations(animateHero) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!aosInitialized) {
    AOS.init({
      duration: 500,
      easing: 'ease-out-cubic',
      once: true,
      offset: 36,
      disable: () => prefersReducedMotion,
    })
    aosInitialized = true
  } else {
    AOS.refreshHard()
  }

  if (prefersReducedMotion || !animateHero) return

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
 * Affiche le CV dans la langue selectionnee.
 * @param {object} rawData
 * @param {string} requestedLang
 * @param {boolean} isInitialRender
 */
function renderCv(rawData, requestedLang, isInitialRender) {
  const { lang, availableLangs, locale, shared } = resolveLocaleData(rawData, requestedLang)
  applyDocumentMeta(lang, locale.meta)

  const app = document.getElementById('app')
  if (!app) return

  const onSelectLang = (nextLang) => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, nextLang)
    } catch {
      // Stockage local indisponible : on bascule tout de meme en memoire
    }
    renderCv(rawData, nextLang, false)
  }

  const { nav, closeMobileMenu, navLinks } = buildNavbar(locale, lang, availableLangs, onSelectLang)
  currentCloseMenu = closeMobileMenu

  const main = el(
    'main',
    'mx-auto max-w-4xl px-4 pt-20 pb-12 sm:px-6 sm:pt-24 lg:px-8 print:max-w-none print:px-0 print:pt-0 print:pb-0'
  )
  main.id = 'contenu-principal'
  main.tabIndex = -1

  main.append(
    buildHeader(locale.header, locale.ui, shared),
    buildProfileSection(locale.sections.profile),
    buildExperiencesSection(locale.sections.experiences),
    buildProjectsSection(locale.sections.projects),
    buildEngagementsSection(locale.sections.engagements),
    buildEducationSection(locale.sections.education),
    buildSkillsSection(locale.sections.skills),
    buildLanguagesSection(locale.sections.languages),
    buildContactSection(locale.sections.contact)
  )

  const footer = el(
    'footer',
    'mx-auto flex max-w-4xl flex-col items-center justify-between gap-2 border-t border-slate-200 px-4 py-6 text-center text-xs text-slate-600 sm:flex-row sm:px-6 lg:px-8 print:hidden'
  )
  footer.appendChild(el('span', '', locale.ui.footerNote))
  const safeLegalHref = sanitizeHref(locale.ui.footerLegalHref)
  if (locale.ui.footerLegalLabel && safeLegalHref) {
    const legalLink = el(
      'a',
      'font-medium text-indigo-800 underline decoration-indigo-300 underline-offset-4 transition-colors hover:text-indigo-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700',
      locale.ui.footerLegalLabel
    )
    legalLink.href = safeLegalHref
    footer.appendChild(legalLink)
  }

  app.replaceChildren(buildSkipLink(locale.ui), nav, main, footer)

  setupActiveSectionObserver(navLinks)
  setupAnimations(isInitialRender)
}

/**
 * Point d'entree : lit #cv-data et lance le rendu initial.
 */
function initCvApp() {
  const rawData = loadRawCvData()
  let initialLang = rawData.defaultLang || 'fr'
  try {
    const savedLang = localStorage.getItem(LANG_STORAGE_KEY)
    if (savedLang) initialLang = savedLang
  } catch {
    // Ignorer si localStorage est bloque
  }

  window.addEventListener('beforeprint', () => {
    if (currentCloseMenu) currentCloseMenu(false)
  })

  renderCv(rawData, initialLang, true)
}

initCvApp()
function buildSlotMailto({ email, recruiter, slot1, slot2, slot3, lang }) {
  const subject = encodeURIComponent(
    lang === "en"
      ? "Interview slot request — Marine Cadio"
      : "Proposition de créneaux d'entretien — Marine Cadio"
  );
  const body = encodeURIComponent(
    lang === "en"
      ? `Hello Marine,\n\nHere are 3 slots for an interview${recruiter ? ` (${recruiter})` : ""}:\n1. ${slot1}\n2. ${slot2}\n3. ${slot3}\n\nBest regards,`
      : `Bonjour Marine,\n\nVoici 3 propositions de créneaux pour un échange${recruiter ? ` (${recruiter})` : ""} :\n1. ${slot1}\n2. ${slot2}\n3. ${slot3}\n\nCordialement,`
  );
  return `mailto:${email}?subject=${subject}&body=${body}`;
}
const CONTACT_EMAIL = "marine.cadio3@gmail.com";

function formatSlotValue(raw) {
  if (!raw) return "";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return raw;
  const lang = document.documentElement.lang === "en" ? "en-GB" : "fr-FR";
  return d.toLocaleString(lang, {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getSlotPayload() {
  const recruiter = document.getElementById("slot-recruiter")?.value.trim() || "";
  const slot1 = formatSlotValue(document.getElementById("slot-1")?.value || "");
  const slot2 = formatSlotValue(document.getElementById("slot-2")?.value || "");
  const slot3 = formatSlotValue(document.getElementById("slot-3")?.value || "");
  const isEn = document.documentElement.lang === "en";

  const subject = isEn
    ? "Interview slot request — Marine Cadio"
    : "Proposition de créneaux d'entretien — Marine Cadio";

  const body = isEn
    ? [
        "Hello Marine,",
        "",
        `Here are 3 slots for an interview${recruiter ? ` (${recruiter})` : ""}:`,
        `1. ${slot1 || "-"}`,
        `2. ${slot2 || "-"}`,
        `3. ${slot3 || "-"}`,
        "",
        "I will confirm the selected slot by email.",
        "Best regards,",
      ].join("\n")
    : [
        "Bonjour Marine,",
        "",
        `Voici 3 propositions de créneaux pour un échange${recruiter ? ` (${recruiter})` : ""} :`,
        `1. ${slot1 || "-"}`,
        `2. ${slot2 || "-"}`,
        `3. ${slot3 || "-"}`,
        "",
        "Je vous remercie et reviendrai vers vous avec le créneau choisi.",
        "Cordialement,",
      ].join("\n");

  return { subject, body };
}

const slotModal = document.getElementById("slot-modal");
document.getElementById("open-slot-modal")?.addEventListener("click", () => {
  slotModal?.showModal();
});
document.getElementById("close-slot-modal")?.addEventListener("click", () => {
  slotModal?.close();
});

document.getElementById("slot-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const { subject, body } = getSlotPayload();
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
});

document.getElementById("copy-slot-message")?.addEventListener("click", async () => {
  const { subject, body } = getSlotPayload();
  const text = `À : ${CONTACT_EMAIL}\nObjet : ${subject}\n\n${body}`;
  const feedback = document.getElementById("slot-feedback");
  try {
    await navigator.clipboard.writeText(text);
    if (feedback) feedback.textContent = "Message copié dans le presse-papier.";
  } catch {
    if (feedback) feedback.textContent = `Copie manuelle : ${CONTACT_EMAIL}`;
  }
  const CONTACT_EMAIL = "marine.cadio3@gmail.com";

function formatSlotValue(raw) {
  if (!raw) return "";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return raw;
  const lang = document.documentElement.lang === "en" ? "en-GB" : "fr-FR";
  return d.toLocaleString(lang, {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getSlotPayload() {
  const recruiter = document.getElementById("slot-recruiter")?.value.trim() || "";
  const slot1 = formatSlotValue(document.getElementById("slot-1")?.value || "");
  const slot2 = formatSlotValue(document.getElementById("slot-2")?.value || "");
  const slot3 = formatSlotValue(document.getElementById("slot-3")?.value || "");
  const isEn = document.documentElement.lang === "en";

  const subject = isEn
    ? "Interview slot request — Marine Cadio"
    : "Proposition de créneaux d'entretien — Marine Cadio";

  const body = isEn
    ? [
        "Hello Marine,",
        "",
        `Here are 3 slots for an interview${recruiter ? ` (${recruiter})` : ""}:`,
        `1. ${slot1 || "-"}`,
        `2. ${slot2 || "-"}`,
        `3. ${slot3 || "-"}`,
        "",
        "I will confirm the selected slot by email.",
        "Best regards,",
      ].join("\n")
    : [
        "Bonjour Marine,",
        "",
        `Voici 3 propositions de créneaux pour un échange${recruiter ? ` (${recruiter})` : ""} :`,
        `1. ${slot1 || "-"}`,
        `2. ${slot2 || "-"}`,
        `3. ${slot3 || "-"}`,
        "",
        "Je vous remercie et reviendrai vers vous avec le créneau choisi.",
        "Cordialement,",
      ].join("\n");

  return { subject, body };
}

const slotModal = document.getElementById("slot-modal");
document.getElementById("open-slot-modal")?.addEventListener("click", () => {
  slotModal?.showModal();
});
document.getElementById("close-slot-modal")?.addEventListener("click", () => {
  slotModal?.close();
});

document.getElementById("slot-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const { subject, body } = getSlotPayload();
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
});

document.getElementById("copy-slot-message")?.addEventListener("click", async () => {
  const { subject, body } = getSlotPayload();
  const text = `À : ${CONTACT_EMAIL}\nObjet : ${subject}\n\n${body}`;
  const feedback = document.getElementById("slot-feedback");
  try {
    await navigator.clipboard.writeText(text);
    if (feedback) feedback.textContent = "Message copié dans le presse-papier.";
  } catch {
    if (feedback) feedback.textContent = `Copie manuelle : ${CONTACT_EMAIL}`;
  }

  const CONTACT_EMAIL = "marine.cadio3@gmail.com";

function formatSlotValue(raw) {
  if (!raw) return "";
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return raw;
  const lang = document.documentElement.lang === "en" ? "en-GB" : "fr-FR";
  return d.toLocaleString(lang, {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getSlotPayload() {
  const recruiter = document.getElementById("slot-recruiter")?.value.trim() || "";
  const slot1 = formatSlotValue(document.getElementById("slot-1")?.value || "");
  const slot2 = formatSlotValue(document.getElementById("slot-2")?.value || "");
  const slot3 = formatSlotValue(document.getElementById("slot-3")?.value || "");
  const isEn = document.documentElement.lang === "en";

  const subject = isEn
    ? "Interview slot request — Marine Cadio"
    : "Proposition de créneaux d'entretien — Marine Cadio";

  const body = isEn
    ? [
        "Hello Marine,",
        "",
        `Here are 3 slots for an interview${recruiter ? ` (${recruiter})` : ""}:`,
        `1. ${slot1 || "-"}`,
        `2. ${slot2 || "-"}`,
        `3. ${slot3 || "-"}`,
        "",
        "I will confirm the selected slot by email.",
        "Best regards,",
      ].join("\n")
    : [
        "Bonjour Marine,",
        "",
        `Voici 3 propositions de créneaux pour un échange${recruiter ? ` (${recruiter})` : ""} :`,
        `1. ${slot1 || "-"}`,
        `2. ${slot2 || "-"}`,
        `3. ${slot3 || "-"}`,
        "",
        "Je vous remercie et reviendrai vers vous avec le créneau choisi.",
        "Cordialement,",
      ].join("\n");

  return { subject, body };
}

const slotModal = document.getElementById("slot-modal");
document.getElementById("open-slot-modal")?.addEventListener("click", () => {
  slotModal?.showModal();
});
document.getElementById("close-slot-modal")?.addEventListener("click", () => {
  slotModal?.close();
});

document.getElementById("slot-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const { subject, body } = getSlotPayload();
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
});

document.getElementById("copy-slot-message")?.addEventListener("click", async () => {
  const { subject, body } = getSlotPayload();
  const text = `À : ${CONTACT_EMAIL}\nObjet : ${subject}\n\n${body}`;
  const feedback = document.getElementById("slot-feedback");
  try {
    await navigator.clipboard.writeText(text);
    if (feedback) feedback.textContent = "Message copié dans le presse-papier.";
  } catch {
    if (feedback) feedback.textContent = `Copie manuelle : ${CONTACT_EMAIL}`;
  }
});

