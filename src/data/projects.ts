export interface ProjectCaseStudy {
  slug: string;
  name: string;
  category: string;
  type: 'commerce' | 'mobile' | 'platform' | 'systems' | 'website';
  status: string;
  image: string;
  alt: string;
  summary: string;
  context: string;
  approach: string[];
  scope: string[];
  technology: string[];
  contribution: string;
  evidence: string;
  repository?: string;
  liveUrl?: string;
  gallery?: { src: string; alt: string }[];
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: 'bosh',
    name: 'Bo’sh Store',
    category: 'Retail commerce & operations',
    type: 'commerce',
    status: 'Completed',
    image: '/boshstore.jpg',
    alt: 'Bo’sh Store project interface preview',
    summary: 'A connected retail experience bringing customer shopping and essential store operations into one product.',
    context: 'Retail teams often work across separate tools for online orders, point-of-sale activity and after-sales tasks. Bo’sh Store was shaped around the idea of connecting the customer-facing store with the workflows that keep a specialist retailer running.',
    approach: [
      'Treat the storefront and operational tools as parts of one retail journey.',
      'Bring checkout, stock visibility and service workflows into a coherent product experience.',
      'Keep the experience focused on the needs of a gaming and electronics retailer.'
    ],
    scope: [
      'Customer-facing e-commerce storefront.',
      'Point-of-sale and inventory workflows.',
      'Repair and service tracking flows.',
      'VIP gaming lounge session booking and operations.'
    ],
    technology: ['Web application', 'Supabase-backed services', 'Retail workflow design'],
    contribution: 'Product direction, system planning and implementation across the connected retail experience.',
    evidence: 'The project is complete. This page describes its product scope; detailed performance metrics are intentionally not published.',
    liveUrl: 'https://bo-sh-store.vercel.app/',
  },
  {
    slug: 'cleansupply',
    name: 'CleanSupply',
    category: 'Android commerce application',
    type: 'mobile',
    status: 'Android MVP',
    image: '/cleansupply.jpg',
    alt: 'CleanSupply Android app preview',
    summary: 'An Arabic-first, bilingual shopping app for cleaning and hygiene products, designed for retail and wholesale customers.',
    context: 'Cleaning-product buyers can have very different purchasing needs. A household customer may order a few items, while a business customer needs wholesale quantities and clearer repeat purchasing. CleanSupply brings both audiences into one mobile shopping experience.',
    approach: [
      'Keep Arabic and right-to-left navigation as a first-class experience, with English support.',
      'Design product and pricing experiences for both retail and wholesale audiences.',
      'Preserve the existing Android MVP while improving its native UI and build foundation.'
    ],
    scope: [
      'Android application built with native Kotlin and Jetpack Compose.',
      'Firebase Firestore-backed product and application data.',
      'Google sign-in integration.',
      'Arabic RTL and English LTR presentation.',
      'Retail and wholesale product experience.'
    ],
    technology: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Firebase Firestore', 'Google Sign-In'],
    contribution: 'Android application implementation, UI/UX redesign and build/CI improvements.',
    evidence: 'The Android MVP and its build pipeline have been worked on and verified through project build and test reports. This page does not claim a production launch.',
    repository: 'https://github.com/3laa2511/-CleanSupply-'
  },
  {
    slug: 'mashwar',
    name: 'Mashwar',
    category: 'Local logistics marketplace',
    type: 'platform',
    status: 'In development',
    image: '/mashwar.jpg',
    alt: 'Mashwar logistics marketplace preview',
    summary: 'An Arabic-first local logistics marketplace connecting customers, merchants and delivery captains, starting in El-Bagour.',
    context: 'Local businesses need a practical way to receive orders and coordinate deliveries, while customers need a simple way to discover nearby services and follow an order. Mashwar is being developed as a marketplace and operations platform rather than a single-store delivery app.',
    approach: [
      'Model service areas and pricing as configurable data instead of hardcoding one city.',
      'Separate customer, merchant, captain and operations experiences around shared order workflows.',
      'Build toward a reliable backend with clear ownership of authentication, authorization and financial records.'
    ],
    scope: [
      'Customer ordering experience and merchant portal.',
      'Captain availability and delivery workflows.',
      'Operations dashboard, dispatch and support tools.',
      'Order, pricing and service-area foundations.',
      'Accounting and settlement concepts for marketplace operations.'
    ],
    technology: ['Flutter', 'Dart', 'Bun', 'TypeScript', 'PostgreSQL', 'PostGIS', 'Kysely'],
    contribution: 'Product architecture, requirements, workflow design and application development.',
    evidence: 'The project remains in development. The technologies listed describe the current architecture direction and project work, not a claim that every module is complete or deployed.',
    repository: 'https://github.com/3laa2511/Mashwar'
  },
  {
    slug: 'restaurant-pos',
    name: 'Restaurant POS OS',
    category: 'Multi-branch business operations',
    type: 'systems',
    status: 'In development',
    image: '/restaurantpos.jpg',
    alt: 'Restaurant POS OS interface preview',
    summary: 'A desktop-first operations platform for restaurant branches, central teams and the workflows connecting them.',
    context: 'Restaurant operations can become fragmented when cashier sales, kitchen tickets, delivery dispatch, payments and stock are handled in disconnected tools. Restaurant POS OS is designed as one operational system with explicit workflows and auditable actions.',
    approach: [
      'Design around branch-level operations and central oversight.',
      'Prioritize offline-first branch operation and synchronization.',
      'Use explicit order-state transitions, server-side authorization and idempotent commands.',
      'Treat Arabic and English, including RTL and LTR layouts, as first-class requirements.'
    ],
    scope: [
      'Branch point-of-sale and cashier shifts.',
      'Central call center and order management.',
      'Kitchen operations and delivery dispatch.',
      'Payments, inventory foundations and offline synchronization.',
      'Role-based access, audit trail and thermal printing.'
    ],
    technology: ['TypeScript', 'Web application', 'PostgreSQL-oriented architecture', 'Arabic RTL / English LTR'],
    contribution: 'Product planning, workflow architecture and interface implementation.',
    evidence: 'The repository documents the current product scope and architecture principles. The project is still in development; future-ready channels are not presented as completed features.',
    repository: 'https://github.com/3laa2511/restaurant-pos-os'
  },
  {
    slug: 'mohamed-hussein-law-firm',
    name: 'Mohamed Hussein Law Firm',
    category: 'Professional Services Website',
    type: 'website',
    status: 'Completed project',
    image: '/lawfirm.jpg',
    alt: 'Mohamed Hussein Law Firm website preview',
    summary: 'A professional website experience for a legal practice, presenting its identity and services through a clear digital presence.',
    context: 'A law firm website needs to communicate credibility, make its services easy to understand and give prospective clients a clear way to get in touch.',
    approach: [
      'Present the firm with a focused, professional visual identity.',
      'Organize the website around clear information and service discovery.',
      'Make the experience accessible across desktop and mobile screens.'
    ],
    scope: [
      'Professional law firm website.',
      'Firm identity and service presentation.',
      'Responsive web experience.',
      'Direct access to the live website.'
    ],
    technology: ['Web development', 'Responsive UI', 'Website design'],
    contribution: 'Website design and development showcase.',
    evidence: 'The live website is available through the project link. This case study describes the published website at a high level and does not claim unverified analytics or business outcomes.',
    liveUrl: 'https://mohamed-hussein--law-firm.web.app/'
  },
  {
    slug: 'al-safa-market',
    name: 'Al Safa Market',
    category: 'Bilingual grocery commerce platform',
    type: 'commerce',
    status: 'Live storefront',
    image: 'https://image.thum.io/get/width/1400/crop/900/wait/5/noanimate/https://al-safa-market-92qlvun3u-alaa-azizys-projects.vercel.app/',
    alt: 'Live screenshot of the Al Safa Market storefront',
    summary: 'An Arabic-first online grocery storefront with bilingual shopping, promotional discovery and a streamlined cash-on-delivery ordering journey.',
    context: 'Local grocery shopping needs to feel familiar and quick on mobile while giving the store team a practical way to manage products, orders and day-to-day activity.',
    approach: [
      'Make Arabic RTL the primary shopping experience while supporting English LTR.',
      'Use a focused charcoal-and-orange visual system with clear category and promotion discovery.',
      'Keep the cart and delivery progress visible and make cash-on-delivery checkout straightforward.',
      'Bring store administration into the same responsive web product.'
    ],
    scope: [
      'Customer storefront with circular category navigation and promotional banners.',
      'Responsive product browsing, cart and delivery-progress experience.',
      'Cash-on-delivery checkout with WhatsApp order confirmation.',
      'Owner dashboard with administration, activity and operational sections.',
      'Arabic and English language support with light, dark and system themes.',
      'Supabase database foundation and storage integration.'
    ],
    technology: ['React 19', 'TypeScript', 'Vite', 'Supabase', 'PostgreSQL', 'Vercel'],
    contribution: 'Product implementation, storefront experience, bilingual UI and backend integration foundations.',
    evidence: 'The public storefront is deployed on Vercel and can be explored live. This case study describes the implemented interface and integration foundations without claiming that every backend workflow has completed production validation.',
    repository: 'https://github.com/3laa2511/Al-Safa-Market',
    liveUrl: 'https://al-safa-market-92qlvun3u-alaa-azizys-projects.vercel.app/',
    gallery: [
      { src: 'https://image.thum.io/get/width/1400/crop/900/wait/5/noanimate/https://al-safa-market-92qlvun3u-alaa-azizys-projects.vercel.app/', alt: 'Al Safa Market customer storefront screenshot' },
      { src: 'https://image.thum.io/get/width/1400/crop/900/wait/5/noanimate/https://al-safa-market-92qlvun3u-alaa-azizys-projects.vercel.app/admin', alt: 'Al Safa Market administration route screenshot' }
    ]
  }
];