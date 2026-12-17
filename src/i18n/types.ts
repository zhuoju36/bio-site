export type Locale = 'en' | 'zh'

export interface FeatureCard {
  id: string
  badge: string
  title: string
  description: string
}

export interface CapabilityRow {
  area: string
  details: string
}

export interface SuiteFeatureRow {
  title: string
  summary: string
}

export interface SuiteItem {
  id: 'cad-only' | 'modeling' | 'arch-scheme' | 'struct' | 'bim'
  category: string
  badge: string
  badgeTone: 'ok' | 'accent' | 'warn'
  name: string
  tagline: string
  audience: string
  highlights: string[]
  modules: string[]
  formats: string
  tags: string[]
  note: string
  guideLink: string
  guideText: string
  screenshot?: {
    src: string
    alt: string
    caption: string
  }
  featureMatrix?: SuiteFeatureRow[]
}

export interface Messages {
  meta: {
    siteTitle: string
    defaultTitle: string
    defaultDescription: string
  }
  nav: {
    download: string
    suites: string
    plugins: string
    guide: string
    developers: string
    about: string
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
    ctaDownload: string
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
      packagesLabel: string
      packagesValue: string
      toolsLabel: string
      toolsValue: string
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
    audienceLabel: string
    highlightsLabel: string
    modulesLabel: string
    formatsLabel: string
    noteLabel: string
    overviewLabel: string
    items: SuiteItem[]
  }
  about: {
    eyebrow: string
    title: string
    subtitle: string
    authorSectionTitle: string
    authorName: string
    authorRole: string
    authorBio: string
    authorReposLabel: string
    contactSectionTitle: string
    contactEmailLabel: string
    contactEmail: string
    contactGithubLabel: string
    contactIssuesLabel: string
    contactSecurityNote: string
    legalSectionTitle: string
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
  plugins: {
    eyebrow: string
    title: string
    subtitle: string
    buildCta: string
    searchPlaceholder: string
    searchLabel: string
    allCategories: string
    allProfiles: string
    profileFilterLabel: string
    countLabel: string
    emptyTitle: string
    emptyBody: string
    resetFilters: string
    loadingText: string
    loadErrorTitle: string
    retryButton: string
    officialBadge: string
    communityBadge: string
    installTitle: string
    copyInstall: string
    copiedInstall: string
    detailsButton: string
    closeDetails: string
    compatibleProfilesLabel: string
    requiresSuiteLabel: string
    anySuiteLabel: string
    dependencyNotice: string
    universalNotice: string
    suiteRoleSectionLabel: string
    recommendedLabel: string
    highlightsLabel: string
    tagsLabel: string
    authorLabel: string
    licenseLabel: string
    repoLabel: string
    publishTitle: string
    publishBody: string
    publishCta: string
    suiteRoleLabels: Record<'builtin' | 'addon' | 'universal', string>
    suiteNames: Record<string, string>
    categories: Record<string, string>
  }
  download: {
    eyebrow: string
    title: string
    subtitle: string
    channelLabel: string
    stableTab: string
    nightlyTab: string
    refreshButton: string
    loadingText: string
    detectedOsPrefix: string
    updatedPrefix: string
    fallbackTagLabel: string
    stableNote: string
    nightlyNote: string
    primaryButtonPrefix: string
    githubFallbackButton: string
    viewOnGithub: string
    allReleasesLink: string
    fetchFallbackNotice: string
    allPlatformsTitle: string
    currentOsBadge: string
    recommendedBadge: string
    assetsUnavailableHint: string
    installNotesTitle: string
    installNotes: string[]
    structuralGuideLink: string
    cliTitle: string
    cliDescription: string
    cliNote: string
    platformNames: Record<'windows' | 'macos' | 'linux', string>
    platformHints: Record<'windows' | 'macos' | 'linux', string>
  }
}
