export type Locale = 'en' | 'zh'

export interface FeatureCard {
  id: string
  badge: string
  title: string
  description: string
}

export interface CapabilityRow {
  area: string
  status: 'delivered' | 'partial' | 'planned'
  statusLabel: string
  details: string
}

export interface SuitePluginItem {
  id: string
  label: string
}

export interface SuiteItem {
  id: 'cad-only' | 'modeling' | 'arch-scheme' | 'struct'
  profileId: string
  bundleSource: string
  badge: string
  badgeTone: 'ok' | 'accent' | 'warn'
  name: string
  tagline: string
  audience: string
  highlights: string[]
  plugins: SuitePluginItem[]
  launchCmd: string
  note: string
  guideLink: string
  guideText: string
  screenshot?: {
    src: string
    alt: string
    caption: string
  }
}

export interface Messages {
  meta: {
    siteTitle: string
    defaultTitle: string
    defaultDescription: string
  }
  nav: {
    suites: string
    guide: string
    developers: string
    roadmap: string
    legal: string
    github: string
    menuOpen: string
    menuClose: string
    themeToLight: string
    themeToDark: string
    switchLangLabel: string
  }
  disclaimerBar: {
    badge: string
    text: string
    linkText: string
    dismiss: string
  }
  home: {
    eyebrow: string
    heroTitle: string
    heroSubtitle: string
    ctaUserGuide: string
    ctaDevDocs: string
    ctaGithub: string
    shotCaptionPrefix: string
    shotTabs: {
      struct: string
      members: string
      cad: string
      plugins: string
    }
    stats: {
      versionLabel: string
      versionValue: string
      testsLabel: string
      testsValue: string
      coverageLabel: string
      coverageValue: string
      licenseLabel: string
      licenseValue: string
    }
    pillarsEyebrow: string
    pillarsTitle: string
    pillarsSubtitle: string
    pillars: FeatureCard[]
    suitesEyebrow: string
    suitesTitle: string
    suitesSubtitle: string
    suitesMoreLink: string
    suitesCardAction: string
    tracksEyebrow: string
    tracksTitle: string
    userTrack: {
      badge: string
      title: string
      description: string
      steps: string[]
      cta: string
      ctaLink: string
    }
    devTrack: {
      badge: string
      title: string
      description: string
      codeTitle: string
      cta: string
      ctaLink: string
    }
    statusEyebrow: string
    statusTitle: string
    statusSubtitle: string
    statusLinkText: string
    capabilities: CapabilityRow[]
  }
  docs: {
    userSectionTitle: string
    devSectionTitle: string
    onThisPage: string
    openMenu: string
    closeMenu: string
    prevPage: string
    nextPage: string
    updatedLabel: string
    missingTranslationTitle: string
    missingTranslationBody: string
    missingTranslationLink: string
    copyCode: string
    copiedCode: string
  }
  suites: {
    eyebrow: string
    title: string
    subtitle: string
    pluginsLabel: string
    launchLabel: string
    bundleLabel: string
    noteLabel: string
    architectureLabel: string
    items: SuiteItem[]
  }
  roadmap: {
    eyebrow: string
    title: string
    subtitle: string
    deliveredTitle: string
    upcomingTitle: string
    principlesTitle: string
    phases: {
      id: string
      title: string
      status: 'delivered' | 'partial' | 'planned'
      statusLabel: string
      summary: string
    }[]
    principles: {
      title: string
      reject: string
    }[]
  }
  legal: {
    eyebrow: string
    title: string
    subtitle: string
    disclaimerTitle: string
    disclaimerPoints: string[]
    licenseTitle: string
    licenseBody: string
    thirdPartyNote: string
    privacyTitle: string
    privacyPoints: string[]
    repoLinksTitle: string
  }
  footer: {
    tagline: string
    colDocs: string
    colResources: string
    colCompliance: string
    disclaimer: string
    copyright: string
  }
  notFound: {
    code: string
    title: string
    description: string
    backHome: string
    goGuide: string
  }
}
