import type { Messages } from './types'

export const en: Messages = {
  meta: {
    siteTitle: 'BiO — Building in One',
    defaultTitle: 'BiO — AI-Driven Composable Engineering Design Platform',
    defaultDescription:
      'Open-source, AI-native, plugin-based engineering design platform. Core runtime and shared contracts only; discipline models live in hot-pluggable plugins.',
  },
  nav: {
    suites: 'Base Suites',
    guide: 'User Guide',
    developers: 'Developers',
    roadmap: 'Roadmap',
    about: 'About',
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
      struct: '3D Structural Workbench',
      members: 'Deformed Shape & Results',
      cad: '2D Annotation & CLI',
      plugins: 'Plugin Management',
    },
    stats: {
      versionLabel: 'Current Release',
      versionValue: 'v0.2 alpha',
      testsLabel: 'Automated Tests',
      testsValue: '9,400+ passing',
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
          'Persistent AI bar backed by explicit tool contracts and undo-depth auditing. Reversible document edits share Ctrl+Z history with one-click turn undo, KV-Cache prefix freezing, and /plan review.',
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
        badge: 'Composable Plugins',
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
    suitesEyebrow: 'Base Suites',
    suitesTitle: 'Four focused workbenches ready out of the box',
    suitesSubtitle:
      'Switch between 2D Drafting, 3D Modeling, Architectural Scheme, and Structural Design workbenches — each tailored to your discipline with zero unnecessary clutter.',
    suitesMoreLink: 'Explore all 4 base suites →',
    suitesCardAction: 'View features →',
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
        'Verify displacements, analytical bending diagrams, and AI turn-level undo',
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
        area: 'Structural Modeling, FEA & Steel Design',
        status: 'delivered',
        statusLabel: 'Delivered',
        details:
          'Linear/nonlinear static, gravity, modal, buckling, time-history, P-Δ, arc-length, staged construction, analytical span moment diagrams, tapered frames, true solid section profiles, and GB 50017 steel checks with D/C contours & reports.',
      },
      {
        area: '2D Drafting & 3D CAD / Mesh / SDF',
        status: 'delivered',
        statusLabel: 'Delivered',
        details:
          'DXF & SAP2000 .s2k round-trip; interactive curves, NURBS & polysurface editing (Split/Extract/Offset/Shell/Rebuild + Blend/MatchSrf/Untrim with native OCCT); Manifold booleans, QuadRemesh, libfive SDF, STEP/IGES/.3dm/glTF exchange.',
      },
      {
        area: 'Native AI Assistant (254 Tools)',
        status: 'partial',
        statusLabel: 'Partial (P5)',
        details:
          '254 registered tools across structural, steel, 2D/3D CAD & mesh; discipline rule packs, undo-audited document edits sharing Ctrl+Z and one-click turn undo, KV-Cache context hygiene & /compact; automated drawing generation & calculation report drafting ahead.',
      },
      {
        area: 'Modern Desktop-Grade 3D Workbench UI',
        status: 'delivered',
        statusLabel: 'Delivered',
        details:
          'Ribbon + 3-pane dockable layout, wireframe & true section display, independent load preview cases, command-line dock, window/crossing selection, Gumball/Osnap, and dark/light themes.',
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
    eyebrow: 'Base Suites',
    title: 'Four Focused Workbenches for Everyday Engineering & Design',
    subtitle:
      'Pick the suite tailored to your workflow — each provides a clean, purpose-built interface without unrelated toolbars getting in your way.',
    audienceLabel: 'Who It Is For',
    highlightsLabel: 'Key Features',
    modulesLabel: 'Included Capabilities',
    formatsLabel: 'Supported Formats',
    noteLabel: 'Good to Know',
    overviewLabel: 'Workspace Highlights',
    items: [
      {
        id: 'cad-only',
        category: '2D Drafting',
        badge: 'Available',
        badgeTone: 'ok',
        name: '2D Drafting Suite',
        tagline: 'Lightweight, fast 2D CAD workspace for plans, layers, precision snapping, and DXF/DWG exchange.',
        audience:
          'Engineers, drafters, and reviewers who want a crisp 2D drawing editor without loading heavy 3D or structural analysis modules.',
        highlights: [
          'Draw and edit lines, arcs, circles, polylines, hatches, and text across organized layers',
          'Precision object snapping, batch intersection splitting, trim, and extend tools',
          'Window (left-to-right) & crossing (right-to-left) marquee selection with built-in AI drawing aid',
        ],
        modules: ['2D Drawing Editor', 'Precision Snap & Geometry Tools', 'AI Drafting Assistant'],
        formats: 'DXF / DWG Import & Export',
        tags: ['2D Plans', 'DXF / DWG', 'Snap & Trim'],
        note: 'Focused strictly on 2D geometry and drafting; structural calculation and 3D modeling tools are kept separate.',
        guideLink: '/en/guide/getting-started',
        guideText: 'Read Getting Started',
        screenshot: {
          src: '/images/draft-viewport.png',
          alt: 'BiO 2D Drafting Suite Viewport',
          caption: '2D Drafting Workbench · Drawing Viewport',
        },
      },
      {
        id: 'modeling',
        category: '3D Modeling',
        badge: 'Available',
        badgeTone: 'ok',
        name: '3D Modeling Suite',
        tagline: 'Versatile 3D workspace combining curves, NURBS surfaces, polysurface editing, meshes, and smooth SDF solids.',
        audience:
          '3D modelers and product/computational designers who need clean freeform surfacing, solid booleans, and quad remeshing in one place.',
        highlights: [
          'Interactive creation of lines, circles, ellipses, arcs, splines, and control-point NURBS curves & surfaces',
          'Sub-object face/edge selection with Split, Extract, Explode, Offset/Shell, Rebuild, plus Blend, MatchSrf & Face Untrim',
          'Mesh booleans, target-edge-length QuadRemesh, smooth SDF organic forms, and Gumball / Osnap controls',
        ],
        modules: ['Curve & NURBS Surface Editor', 'Polysurface & Solid Modeler', 'Mesh & QuadRemesh Tools', 'AI Assistant'],
        formats: 'STEP · IGES · BREP · Rhino .3dm · glTF / GLB · OBJ / STL / PLY',
        tags: ['NURBS & Solids', 'QuadRemesh', 'STEP / .3dm / glTF'],
        note: 'Advanced B-Rep edge blending, surface matching (G0–G2), and face untrimming activate automatically when the native geometry engine is enabled.',
        guideLink: '/en/guide/cad3d-workflow',
        guideText: 'Read 3D Modeling Guide',
        screenshot: {
          src: '/images/profile-modeling.png',
          alt: 'BiO 3D Modeling Suite Viewport',
          caption: '3D Modeling Workbench · Solids & Gumball',
        },
        featureMatrix: [
          { title: 'Curves & Freeform Surfaces', summary: 'Splines, NURBS, Loft, Sweep, Network, Patch & Trim' },
          { title: 'Solids & Polysurfaces', summary: 'Split, Extract, Offset, Shell, Rebuild, Blend & MatchSrf' },
          { title: 'Mesh & Implicit Modeling', summary: 'Mesh booleans, QuadRemesh & smooth SDF shapes' },
          { title: 'Multi-Format Exchange', summary: 'STEP, IGES, Rhino .3dm, glTF 2.0, OBJ, STL & PLY' },
        ],
      },
      {
        id: 'arch-scheme',
        category: 'Architectural Scheme',
        badge: 'Available',
        badgeTone: 'accent',
        name: 'Architectural Scheme Suite',
        tagline: 'Dedicated 3D architectural massing and conceptual scheme workspace with levels, blocks, and annotations.',
        audience:
          'Architects and scheme design teams iterating on building massing, storey elevations, reusable components, and spatial concepts.',
        highlights: [
          'Organize schemes by building levels/elevations, reusable component blocks, and visual layer styles',
          'Full 3D massing, freeform roof/facade surfaces, linear dimensions, and callout leader annotations',
          'Built-in AI assistant ready for scheme discussion, design intent structuring, and natural-language planning',
        ],
        modules: ['3D Massing & Surface Tools', 'Levels, Blocks & Annotations', 'AI Scheme Assistant'],
        formats: 'STEP · IGES · Rhino .3dm · glTF / GLB · OBJ / STL',
        tags: ['3D Massing', 'Levels & Blocks', 'AI Planning'],
        note: 'Designed for early-stage architectural concepts without structural calculation clutter; AI currently supports conversation and planning in this suite.',
        guideLink: '/en/guide/cad3d-workflow',
        guideText: 'Read 3D Scheme Guide',
        screenshot: {
          src: '/images/profile-arch-scheme.png',
          alt: 'BiO Architectural Scheme Suite Viewport',
          caption: 'Architectural Scheme Workbench · Massing & Surfaces',
        },
        featureMatrix: [
          { title: 'Massing & Spatial Study', summary: 'Rapid 3D volumes, curved skins, booleans & shells' },
          { title: 'Architectural Organization', summary: 'Storey levels, reusable block instances & layer styles' },
          { title: 'Scheme Documentation', summary: 'Linear dimensions, leader annotations & glTF previews' },
          { title: 'AI Scheme Partner', summary: 'Natural-language brainstorming and workflow structuring' },
        ],
      },
      {
        id: 'struct',
        category: 'Structural Design',
        badge: 'Default · End-to-End',
        badgeTone: 'ok',
        name: 'Structural Design Suite',
        tagline: 'Complete structural modeling, finite element analysis, steel checks, analytical force diagrams & AI co-pilot.',
        audience:
          'Structural engineers carrying out modeling, load combinations, multi-type analysis, steel design verification, and result inspection.',
        highlights: [
          'Linear/nonlinear static, gravity, modal, buckling, time-history, P-Δ, arc-length & staged construction analysis',
          'Exact analytical span moment diagrams, tapered frames, true solid section rendering, and independent load previews',
          'GB 50017 steel design checks (D/C contour & CSV/Markdown/HTML reports) plus confirmation-gated AI editing with Ctrl+Z',
        ],
        modules: ['3D Structural Modeler', 'Finite Element Solver', 'Steel Design Checks', 'Multistory Drift Tools', 'AI Engineering Co-Pilot'],
        formats: 'SAP2000 .s2k Import & Export · DXF Export · CSV / Markdown / HTML Reports',
        tags: ['FEA & Stages', 'Steel Checks', 'SAP2000 .s2k'],
        note: 'Design assistance tool only — all structural calculations, steel checks, and AI outputs must be reviewed and verified by a licensed engineer.',
        guideLink: '/en/guide/structural-workflow',
        guideText: 'Read Structural Guide',
        screenshot: {
          src: '/images/shell-portal-frame.png',
          alt: 'BiO Structural Design Suite 3D Workbench',
          caption: 'Structural Design Workbench · 3D Analysis Viewport',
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
        summary: 'AI bar, 254 tools, KV-Cache prefix freezing, semantic /compact, and turn-level compound undo landed; automated calculation sheet drafting and end-to-end demo pending.',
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
      { title: '1. Composition over Unification', reject: 'Rejects a single universal domain model trying to serve all disciplines.' },
      { title: '2. Share Services, Not Models', reject: 'Unifies identity, space, units, and materials; keeps domain semantics independent.' },
      { title: '3. Exchange Views, Not Truth', reject: 'IFC is always regenerated from discipline models, never treated as master state.' },
      { title: '4. Contracts over Implementations', reject: 'Promises stable interfaces and semantics rather than coupling to specific libraries.' },
      { title: '5. Determinism over Intelligence', reject: 'Any value entering calculation reports must come from deterministic solvers with provenance.' },
      { title: '6. Explicit Failure over Silent Degradation', reject: 'Rejects silent zeros or guessing when required data cannot be parsed.' },
    ],
  },
  about: {
    eyebrow: 'About BiO',
    title: 'Author, Contact & Compliance',
    subtitle:
      'Meet the creator behind Building in One, get in touch for collaboration or feedback, and review engineering disclaimers and open-source licensing.',
    authorSectionTitle: '1. Author & Project Matrix',
    authorName: 'zhuoju36',
    authorRole: 'Creator & Lead Maintainer of BiO (Building in One)',
    authorBio:
      'Focused on transforming traditional engineering design tools through modern Web 3D interfaces, deterministic Rust/WASM kernels, and open-source AI-native plugin architectures.',
    authorReposLabel: 'Core Open-Source Repositories',
    contactSectionTitle: '2. Contact & Community',
    contactEmailLabel: 'Email',
    contactEmail: 'zhuoju36@hotmail.com',
    contactGithubLabel: 'GitHub Profile',
    contactIssuesLabel: 'Issues & Discussions',
    contactSecurityNote:
      'For security vulnerabilities, please follow SECURITY.md rather than opening a public issue.',
    legalSectionTitle: '3. Compliance, Licensing & Disclaimer',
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
    tagline: 'AI-driven, composable plugin platform for engineering design.',
    colDocs: 'Documentation',
    colResources: 'Ecosystem',
    colCompliance: 'About & Legal',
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
