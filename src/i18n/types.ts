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

export interface Messages {
  meta: {
    siteTitle: string
    defaultTitle: string
    defaultDescription: string
  }
  nav: {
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
