import type { Messages } from './types'

export const en: Messages = {
  meta: {
    siteTitle: 'BiO — Building in One',
    defaultTitle: 'BiO — AI-Driven Federated Engineering Design Platform',
    defaultDescription:
      'Open-source, AI-native, plugin-based engineering design platform. Core runtime and shared contracts only; discipline models live in hot-pluggable plugins.',
  },
  nav: {
    suites: 'Suites',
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
          'Plugins depend solely on @building-in-one/bio-sdk. Add a structural solver, 2D CAD drafting, or OCCT 3D CAD workbench without modifying core.',
      },
      {
        id: 'deterministic',
        badge: 'Deterministic',
        title: 'Verifiable Numerical Discipline',
        description:
          'Calculations run on deterministic solvers (femrs Rust/WASM, OCCT) verified against analytical benchmarks. Missing inputs fail explicitly — never silent zeros.',
      },
    ],
    suitesEyebrow: 'Four Official Suites',
    suitesTitle: 'One runtime, four ready-to-run workbenches',
    suitesSubtitle:
      'Switch BIO_PROFILE to assemble completely isolated interfaces and plugin sets from the exact same codebase — zero cross-discipline clutter.',
    suitesMoreLink: 'Explore all 4 suites →',
    suitesCardAction: 'View suite details →',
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
      title: 'Extend BiO with @building-in-one/bio-sdk',
      description:
        'Learn the unidirectional sdk → host → core architecture, Cordis plugin lifecycle, service slots, AI tool contracts, and strict terminology rules.',
      codeTitle: 'Minimal plugin via @building-in-one/bio-sdk',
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
          '@building-in-one/bio-bundle base+addon composition, command-line dock, window/crossing marquee selection, Gumball/Osnap, and dark/light theming.',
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
  suites: {
    eyebrow: 'Official Suites (Profiles & Bundles)',
    title: 'Four Official Workbenches Built on One Runtime',
    subtitle:
      'Per ADR-0012, switching BIO_PROFILE swaps the entire plugin stack, Ribbon commands, and API surface without modifying core.',
    pluginsLabel: 'Assembled Plugins',
    launchLabel: 'Launch Command',
    bundleLabel: 'Bundle / Profile',
    noteLabel: 'Prerequisites & Boundaries',
    architectureLabel: 'Kernel & Bundle Composition',
    items: [
      {
        id: 'cad-only',
        profileId: 'cad-only',
        bundleSource: '@building-in-one/bio-bundle-cad + @building-in-one/bio-bundle-ai',
        badge: 'Available',
        badgeTone: 'ok',
        name: '2D Drafting Suite',
        tagline: 'Lightweight 2D CAD drawing editor with DXF/DWG I/O and zero discipline clutter.',
        audience:
          'Drafting engineers and teams editing 2D plans, layers, blocks, and DXF drawings without loading structural or 3D kernels.',
        highlights: [
          'Lines, arcs, circles, polylines, hatches, text, layers, and object snapping',
          'Rust/WASM draft-io & draft-geom backend for DXF/DWG parsing and intersection breaking',
          'Window/crossing selection and AI assistant soft-coupled to cad.* tools',
        ],
        plugins: [
          { id: 'bio-plugin-cad', label: '2D CAD drafting & document engine (cad.read / cad.write)' },
          { id: 'bio-plugin-ai', label: 'AI Assistant (ai.chat + cad.* tool integration)' },
        ],
        launchCmd: 'DRAFT_MODULE=/path/to/draft_io.js BIO_PROFILE=cad-only pnpm run demo:web',
        note: 'Requires DRAFT_MODULE (draft-rs WASM). Fails fast on startup if missing rather than degrading silently.',
        guideLink: '/en/guide/getting-started',
        guideText: 'Read Setup Guide',
        screenshot: {
          src: '/images/draft-viewport.png',
          alt: 'BiO 2D Drafting Suite Viewport',
          caption: 'BIO_PROFILE=cad-only · 2D Drafting Viewport',
        },
      },
      {
        id: 'modeling',
        profileId: 'modeling',
        bundleSource: 'Reuses @building-in-one/bio-bundle-arch-scheme layers (pure geometry identity)',
        badge: 'Available',
        badgeTone: 'ok',
        name: '3D Modeling Suite',
        tagline: 'General-purpose 3D NURBS, polysurface, mesh, and SDF workbench without architectural semantics.',
        audience:
          '3D modelers, computational designers, and geometry tool builders needing pure B-rep, mesh, and SDF workflows.',
        highlights: [
          'Interactive points, circles, ellipses, arcs, splines, NURBS curves & surfaces',
          'Persistent Polysurface editing (Split, ExtractSrf, Explode, OffsetSrf/Shell, Rebuild)',
          'Manifold mesh booleans, libfive SDF, STEP/IGES/.3dm/glTF exchange, optional native OCCT sidecar',
        ],
        plugins: [
          { id: 'bio-plugin-ai', label: 'AI Assistant (ai.chat)' },
          { id: 'bio-plugin-cad3d', label: '3D CAD Viewport & Geometry Commands (OCCT / Mesh / SDF)' },
        ],
        launchCmd: 'BIO_PROFILE=modeling pnpm run demo:web',
        note: 'Face-level Untrim, FilletEdge, and BlendEdge are explicitly disabled in capability gates until native B-rep bindings land.',
        guideLink: '/en/guide/cad3d-workflow',
        guideText: 'Read 3D CAD Guide',
      },
      {
        id: 'arch-scheme',
        profileId: 'arch-scheme',
        bundleSource: '@building-in-one/bio-bundle-arch-scheme (base bundle via composeBundles)',
        badge: 'Base Bundle',
        badgeTone: 'accent',
        name: 'Architectural Scheme Suite',
        tagline: '3D architectural massing and scheme design composed from the official base bundle.',
        audience:
          'Architects and scheme teams exploring 3D massing, levels, blocks, and annotations with future addon extensibility.',
        highlights: [
          'Official base bundle (@building-in-one/bio-bundle-arch-scheme) with deterministic lockfile resolution',
          'ArchDocument support for levels, block definitions/instances, linear dimensions & leaders',
          'Ready for third-party or discipline addon bundles (e.g. structural extraction) via composeBundles',
        ],
        plugins: [
          { id: 'bio-plugin-ai', label: 'AI Assistant (natural-language chat & planning entry)' },
          { id: 'bio-plugin-cad3d', label: '3D CAD Viewport & OCCT WASM Kernel (cad3d)' },
        ],
        launchCmd: 'BIO_PROFILE=arch-scheme pnpm run demo:web',
        note: 'AI currently operates in honest chat/planning mode in arch-scheme; dedicated cad3d AI modeling tools are scheduled next (P168).',
        guideLink: '/en/guide/cad3d-workflow',
        guideText: 'Read 3D Scheme Guide',
      },
      {
        id: 'struct',
        profileId: 'struct',
        bundleSource: '@building-in-one/bio-bundle-ai + @building-in-one/bio-bundle-struct',
        badge: 'Default · End-to-End',
        badgeTone: 'ok',
        name: 'Structural Design Suite',
        tagline: 'Complete structural modeling, femrs Rust/WASM FEA solving, analytical diagrams & AI tools.',
        audience:
          'Structural engineers running linear/nonlinear static, modal, buckling, time-history, and staged construction analysis.',
        highlights: [
          'Engineering model (joint/member) separated from derived Analysis IR (node/element)',
          'femrs Rust/WASM solver: static, modal, buckling, time-history, P-Δ, arc-length, staged construction',
          'Analytical span moment diagrams, tapered frames, SAP2000 .s2k round-trip, reversible AI tools + Ctrl+Z',
        ],
        plugins: [
          { id: 'bio-plugin-struct-workbench', label: 'Workbench root & registries (structAnalysis)' },
          { id: 'bio-plugin-struct-solver-femrs', label: 'femrs Rust/WASM Solver (struct.solve)' },
          { id: 'bio-plugin-struct-multistory', label: 'Multistory specialization & drift metrics' },
          { id: 'bio-plugin-struct', label: '3D Structural Viewport & draft extraction' },
          { id: 'bio-plugin-struct-tools', label: 'Reversible structural AI tools (struct.tools)' },
          { id: 'bio-plugin-files', label: 'Read-only workspace file browser' },
          { id: 'bio-plugin-ai', label: 'AI Assistant (proposal → confirm → execute)' },
        ],
        launchCmd: 'FEMRS_MODULE=/path/to/femrs.js pnpm run demo:web',
        note: 'Default profile. Deliberately omits 2D CAD plugins; requires FEMRS_MODULE for solving.',
        guideLink: '/en/guide/structural-workflow',
        guideText: 'Read Structural Guide',
        screenshot: {
          src: '/images/shell-portal-frame.png',
          alt: 'BiO Structural Design Suite 3D Workbench',
          caption: 'BIO_PROFILE=struct · 3D Structural Workbench',
        },
      },
    ],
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
        summary: 'Identity, spatial, model, coordination, profile, event, plugin manifest, and version range contracts in @building-in-one/bio-core.',
      },
      {
        id: 'P1',
        title: 'Cordis Host Adapter & SDK Boundary',
        status: 'delivered',
        statusLabel: 'Delivered',
        summary: 'Plugin manifest loader, event bridge, topological dependency sorting, and @building-in-one/bio-sdk isolation.',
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
          'DXF & .s2k round-trip, OCCT WASM + optional native sidecar, interactive curves/NURBS/polysurface split & offset shell, Manifold mesh booleans, libfive SDF, .3dm/glTF exchange, @building-in-one/bio-bundle, and reversible AI tools.',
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
