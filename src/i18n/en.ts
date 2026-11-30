import type { Messages } from './types'

export const en: Messages = {
  meta: {
    siteTitle: 'BiO — Building in One',
    defaultTitle: 'BiO — AI-Driven Federated Engineering Design Platform',
    defaultDescription:
      'Open-source, AI-native, plugin-based engineering design platform. Core runtime and shared contracts only; discipline models live in hot-pluggable plugins.',
  },
  nav: {
    guide: 'User Guide',
    developers: 'Developers',
    roadmap: 'Roadmap',
    legal: 'Legal & Disclaimer',
    github: 'GitHub',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    switchLangLabel: '中文',
  },
  disclaimerBar: {
    badge: 'v0.2 alpha',
    text: 'BiO is a design assistance tool — not for construction drawing review, professional stamping, or acceptance.',
    linkText: 'Read full disclaimer',
    dismiss: 'Dismiss notice',
  },
  home: {
    eyebrow: 'Open-Source Engineering Platform · MIT OR Apache-2.0',
    heroTitle: 'AI-driven, plugin-based engineering design in one workbench.',
    heroSubtitle:
      'Core provides only runtime, shared contracts, and coordination. Discipline models and solvers plug in cleanly — with human-in-the-loop 3D modeling, deterministic Rust/WASM analysis, and IFC exchange views.',
    ctaUserGuide: 'User Guide',
    ctaDevDocs: 'Developer Docs',
    ctaGithub: 'GitHub',
    shotCaptionPrefix: 'Live capture · bio-demo-web',
    shotTabs: {
      struct: '3D Structural Portal',
      members: 'Members & Properties',
      cad: '2D Draft Extraction',
      plugins: 'Plugin Management',
    },
    stats: {
      versionLabel: 'Current Release',
      versionValue: 'v0.2 alpha',
      testsLabel: 'Automated Tests',
      testsValue: '6,731+ passing',
      coverageLabel: 'Line Coverage',
      coverageValue: '90.3%',
      licenseLabel: 'Dual License',
      licenseValue: 'MIT / Apache-2.0',
    },
    pillarsEyebrow: 'Core Architecture Pillars',
    pillarsTitle: 'Built for precision engineering, not bloated monoliths',
    pillarsSubtitle:
      'Inspired by modern plugin harnesses, BiO separates shared platform contracts from discipline models so each team can compose the exact workbench they need.',
    pillars: [
      {
        id: 'ai',
        badge: 'AI-Native',
        title: 'AI as a First-Class Citizen',
        description:
          'Persistent AI bar backed by explicit tool contracts. Edits follow a safe proposal → confirmation → execution flow sharing Ctrl+Z undo history with the UI.',
      },
      {
        id: 'human',
        badge: 'Human + AI',
        title: 'Direct Manipulation Always Wins',
        description:
          'Fine-grained 3D modeling and load assignment are faster by hand. BiO pairs AI automation with a crisp, high-density desktop-grade 3D interface.',
      },
      {
        id: 'federated',
        badge: 'Federated Plugins',
        title: 'Hot-Pluggable Discipline Models',
        description:
          'Plugins depend solely on @zhuoju36/bio-sdk. Add a structural solver, 2D CAD drafting, or OCCT 3D CAD workbench without modifying core.',
      },
      {
        id: 'deterministic',
        badge: 'Deterministic',
        title: 'Verifiable Numerical Discipline',
        description:
          'Calculations run on deterministic solvers (femrs Rust/WASM, OCCT) verified against analytical benchmarks. Missing inputs fail explicitly — never silent zeros.',
      },
    ],
    tracksEyebrow: 'Choose Your Path',
    tracksTitle: 'Documentation built for both engineers and plugin authors',
    userTrack: {
      badge: 'For End Users',
      title: 'Start running structural & CAD workflows locally',
      description:
        'Follow step-by-step manuals covering environment setup, 3D workspace navigation, modeling and solving, AI assistant safety, and file exchange.',
      steps: [
        'Clone zhuoju36/bio and install with Node 24 LTS + pnpm',
        'Launch structural, 2D CAD, or 3D architectural massing profiles',
        'Verify displacements, analytical bending diagrams, and AI proposals',
      ],
      cta: 'Open User Guide',
      ctaLink: '/en/guide/getting-started',
    },
    devTrack: {
      badge: 'For Developers',
      title: 'Extend BiO with @zhuoju36/bio-sdk',
      description:
        'Learn the unidirectional sdk → host → core architecture, Cordis plugin lifecycle, service slots, AI tool contracts, and strict terminology rules.',
      codeTitle: 'Minimal plugin via @zhuoju36/bio-sdk',
      cta: 'Read Developer Docs',
      ctaLink: '/en/developers/quickstart-plugin',
    },
    statusEyebrow: 'Transparent Maturity',
    statusTitle: 'What works today — and what is not built yet',
    statusSubtitle:
      'We publish exact delivery status so engineers and contributors know what is verified in v0.2 alpha versus planned for future milestones.',
    statusLinkText: 'View full roadmap →',
    capabilities: [
      {
        area: 'Structural Modeling & Solver (femrs WASM)',
        status: 'delivered',
        statusLabel: 'Delivered',
        details:
          'Linear static, gravity, modal, buckling, time-history, geometric nonlinear, arc-length, P-Δ, and linear/nonlinear staged construction.',
      },
      {
        area: '3D Workbench UI & Persistence',
        status: 'delivered',
        statusLabel: 'Delivered',
        details:
          'Wireframe/solid rendering, analytical span moment diagrams, tapered frames, 3-tab read-only properties + Assign tab, gzip+v8 result persistence.',
      },
      {
        area: '2D Drafting & Multi-Kernel 3D CAD',
        status: 'delivered',
        statusLabel: 'Delivered',
        details:
          'DXF & SAP2000 .s2k round-trip; OCCT WASM + optional native OCCT sidecar; interactive curves/NURBS/polysurfaces (split, rebuild, offset/shell); Manifold mesh booleans, libfive SDF, STEP/IGES/Rhino .3dm/glTF exchange.',
      },
      {
        area: 'Bundle Composition & Dockable UI',
        status: 'delivered',
        statusLabel: 'Delivered',
        details:
          '@zhuoju36/bio-bundle base+addon composition, command-line dock, window/crossing marquee selection, Gumball/Osnap, and dark/light theming.',
      },
      {
        area: 'AI Assistant & Reversible Tools',
        status: 'partial',
        statusLabel: 'Partial (P5)',
        details:
          'AI bar, proposal → confirm → execute gateway, and shared Ctrl+Z undo delivered; automated calculation report drafting in progress.',
      },
      {
        area: 'IFC Exchange (P3) & Cross-Discipline Checkers (P4)',
        status: 'planned',
        statusLabel: 'Not Started',
        details:
          'IFC profile/IDS projectors, spatial coordination index, and construction drawing production are scheduled for upcoming phases.',
      },
    ],
  },
  docs: {
    userSectionTitle: 'User Manual',
    devSectionTitle: 'Developer Guide',
    onThisPage: 'On this page',
    openMenu: 'Documentation menu',
    closeMenu: 'Close menu',
    prevPage: 'Previous',
    nextPage: 'Next',
    updatedLabel: 'Updated',
    missingTranslationTitle: 'Translation in progress',
    missingTranslationBody:
      'This document is not yet translated into the current language. You are viewing the fallback version.',
    missingTranslationLink: 'Switch language',
    copyCode: 'Copy',
    copiedCode: 'Copied',
  },
  roadmap: {
    eyebrow: 'Status & Roadmap',
    title: 'Project Progress & Architecture Milestones',
    subtitle:
      'Current status: v0.2 alpha. Structural engineering is usable end-to-end; cross-discipline IFC exchange and checkers are next.',
    deliveredTitle: 'Delivered & Planned Phases',
    upcomingTitle: 'Six Non-Negotiable Design Principles',
    principlesTitle: 'Every principle defines what we explicitly reject',
    phases: [
      {
        id: 'P0',
        title: 'Repository Skeleton & Core Contracts',
        status: 'delivered',
        statusLabel: 'Delivered',
        summary: 'Identity, spatial, model, coordination, profile, event, plugin manifest, and version range contracts in @zhuoju36/bio-core.',
      },
      {
        id: 'P1',
        title: 'Cordis Host Adapter & SDK Boundary',
        status: 'delivered',
        statusLabel: 'Delivered',
        summary: 'Plugin manifest loader, event bridge, topological dependency sorting, and @zhuoju36/bio-sdk isolation.',
      },
      {
        id: 'P2 / P2.5',
        title: 'Structural Domain Model, femrs Solver & 3D UI',
        status: 'delivered',
        statusLabel: 'Delivered',
        summary: 'Engineering-to-analysis derivation, femrs WASM integration, 3-column 3D layout, and staged construction.',
      },
      {
        id: 'P6–P10 / Arch CAD',
        title: 'DXF/.s2k, Interactive 3D CAD (NURBS/Polysurface/Mesh/SDF), Native Sidecar & Bundles',
        status: 'delivered',
        statusLabel: 'Delivered',
        summary:
          'DXF & .s2k round-trip, OCCT WASM + optional native sidecar, interactive curves/NURBS/polysurface split & offset shell, Manifold mesh booleans, libfive SDF, .3dm/glTF exchange, @zhuoju36/bio-bundle, and reversible AI tools.',
      },
      {
        id: 'P5',
        title: 'Rendering, Drafting & Calculation Reports',
        status: 'partial',
        statusLabel: 'In Progress',
        summary: 'AI panel and proposal confirmation landed; automated calculation sheet drafting and end-to-end demo pending.',
      },
      {
        id: 'P3',
        title: 'IFC Exchange Framework',
        status: 'planned',
        statusLabel: 'Planned',
        summary: 'IFC profiles, IDS declarations, projectors, and CI validation.',
      },
      {
        id: 'P4',
        title: 'Cross-Discipline Coordination Layer',
        status: 'planned',
        statusLabel: 'Planned',
        summary: 'Spatial index and first cross-discipline consistency checkers.',
      },
    ],
    principles: [
      { title: '1. Federation over Unification', reject: 'Rejects a single universal domain model trying to serve all disciplines.' },
      { title: '2. Share Services, Not Models', reject: 'Unifies identity, space, units, and materials; keeps domain semantics independent.' },
      { title: '3. Exchange Views, Not Truth', reject: 'IFC is always regenerated from discipline models, never treated as master state.' },
      { title: '4. Contracts over Implementations', reject: 'Promises stable interfaces and semantics rather than coupling to specific libraries.' },
      { title: '5. Determinism over Intelligence', reject: 'Any value entering calculation reports must come from deterministic solvers with provenance.' },
      { title: '6. Explicit Failure over Silent Degradation', reject: 'Rejects silent zeros or guessing when required data cannot be parsed.' },
    ],
  },
  legal: {
    eyebrow: 'Trust, Licensing & Boundaries',
    title: 'Engineering Disclaimer, Licensing & Privacy',
    subtitle:
      'Clear engineering boundaries and transparent open-source compliance for individual engineers, teams, and plugin contributors.',
    disclaimerTitle: 'Engineering Use Disclaimer (Non-Negotiable)',
    disclaimerPoints: [
      'BiO is a design assistance tool only. It MUST NOT be used for construction drawing review, professional engineer stamping/sign-off, or final acceptance.',
      'All structural calculations, code checks, AI outputs, and exported files must be independently reviewed and verified by a licensed/registered engineer.',
      'The software is provided "AS IS" without warranty of any kind; AI outputs may contain errors or hallucinations, and irreversible actions require explicit human confirmation.',
    ],
    licenseTitle: 'Dual License: MIT OR Apache-2.0',
    licenseBody:
      'BiO is dual-licensed under MIT OR Apache-2.0 — you may choose either license. Contributions use DCO (Developer Certificate of Origin).',
    thirdPartyNote:
      'Third-party components (including LGPL-2.1 OCCT / opencascade.js wasm, MPL-2.0 libfive, Apache-2.0 manifold-3d, and MIT three / cordis) carry their respective notice and source-offer obligations documented in THIRD_PARTY_LICENSES.md.',
    privacyTitle: 'Privacy & Telemetry',
    privacyPoints: [
      'Local-first architecture: project models, solver caches, and plugin preferences remain on your local machine or self-hosted instance.',
      'Zero built-in telemetry or tracking in the BiO platform.',
      'When using external LLM APIs through the AI Assistant, prompts and context snippets are sent only to the provider you explicitly configure.',
    ],
    repoLinksTitle: 'Authoritative Documents in zhuoju36/bio',
  },
  footer: {
    tagline: 'AI-driven, federated plugin platform for engineering design.',
    colDocs: 'Documentation',
    colResources: 'Ecosystem',
    colCompliance: 'Trust & Legal',
    disclaimer:
      'Design assistance tool only — not for construction drawing review or professional stamping. Calculations and AI outputs must be reviewed by a registered engineer.',
    copyright: 'MIT OR Apache-2.0 Dual License · Local-first, zero telemetry',
  },
  notFound: {
    code: '404',
    title: 'Page not found',
    description: 'The requested page or documentation route does not exist.',
    backHome: 'Back to Home',
    goGuide: 'Browse User Guide',
  },
}
