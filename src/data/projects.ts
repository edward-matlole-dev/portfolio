/**
 * Data-Driven Project Registry
 * ----------------------------------------------------------------------------
 * Adding a new project only requires appending one strongly typed `Project`
 * object to the `PROJECTS` array below. Next.js automatically generates:
 *   1. Its card in the Home page filterable Projects grid (`/`)
 *   2. Its static deep-dive case study page (`/projects/<slug>/`)
 *   3. Its inclusion in the "Next Project" navigation loop
 */

export type ProjectCategory =
  | 'Full-Stack & Systems'
  | 'Database & Backend'
  | 'Security & Networking'

export type ProjectStatus =
  | 'Production-Grade Capstone'
  | 'Completed Desktop System'
  | 'Completed Android App'
  | 'Active Lab'
  | 'Template · Expanding Soon'

export type ProjectMetric = {
  value: string
  label: string
  detail?: string
}

export type ProjectLink = {
  label: string
  href: string
  external?: boolean
}

export type ProjectScreenshot = {
  title: string
  caption: string
  src?: string // Optional path under /public/images/projects/... when screenshots are added
  placeholderTag: string
}

export type CaseStudySection = {
  id: string
  eyebrow: string
  title: string
  summary: string
  bullets: string[]
}

export type EngineeringTradeOff = {
  decision: string
  alternative: string
  rationale: string
}

export type ProjectInteractiveDemo = {
  title: string
  subtitle: string
  src: string
  urlLabel: string
  badge?: string
}

export type Project = {
  slug: string
  title: string
  tagline: string
  status: ProjectStatus
  period: string
  role: string
  category: ProjectCategory
  featured: boolean
  isTemplate?: boolean
  summary: string
  problem: string
  solution: string
  architectureHighlights: string[]
  securityControls: string[]
  techStack: string[]
  metrics: ProjectMetric[]
  links: ProjectLink[]
  interactiveDemo?: ProjectInteractiveDemo
  screenshots: ProjectScreenshot[]
  caseStudySections: CaseStudySection[]
  tradeOffs: EngineeringTradeOff[]
}

export const PROJECT_CATEGORIES: readonly ('All' | ProjectCategory)[] = [
  'All',
  'Full-Stack & Systems',
  'Database & Backend',
  'Security & Networking',
] as const

export const PROJECTS: readonly Project[] = [
  {
    slug: 'sa-health-plus',
    title: 'SA Health+',
    tagline: 'Offline Digital Primary Health Care & Clinic Continuity Platform',
    status: 'Production-Grade Capstone',
    period: '2026',
    role: 'Lead Systems Architect & Full-Stack Engineer (Group Think Tech)',
    category: 'Full-Stack & Systems',
    featured: true,
    summary:
      'A South African public primary health care platform with two applications, combining a Next.js 16 Staff Clinical Web Portal and a 5-language Expo SDK 58 Patient App on a hardened PostgreSQL 17 and Supabase backend. Built for load shedding resilience, POPIA privacy, and automated DoH e-TIC statutory reporting.',
    problem:
      'South African public primary health clinics rely on fragile paper patient books and manual Department of Health (DoH) tick registers. Lost folders force repeated vital sign capture, load shedding and cellular dropouts stall cloud-only web portals mid shift, nurses spend hours manually tallying 116 e-TIC indicators, and patients visiting or relocating to another clinic have no lawful, audited way to share clinical history across facilities.',
    solution:
      'Built two clients separated strictly by role and backed by one hardened PostgreSQL 17 engine: a Next.js 16 Staff Portal (21 routes for Reception, Nurse, Clinic Admin, and Super Admin) and a 5-language Expo SDK 58 Patient App (13 screens in English, isiZulu, Sesotho, isiXhosa, and Afrikaans). Every operational rule, from Luhn SA ID validation and 89/89 SA STG vital crisis parity to ES256 offline leases, blind token transfers between clinics, and cascading NDoH geographic analytics, is enforced on the server and verified by 14 automated live database test suites.',
    architectureHighlights: [
      'Two separate apps: a Next.js 16.4.6 / React 19 Staff Clinical Web Portal (21 routes with an SSR cookie proxy) and an Expo SDK 58 / React Native 0.88 Patient Mobile & Web App (13 screens in 5 South African languages).',
      'Shared PostgreSQL 17 and Supabase backend across 68 sequential SQL migrations, 37/37 public tables protected by Row-Level Security (+ private.offline_hmac_keys), 38 client RPCs (60 SECURITY DEFINER functions), 11 Deno Edge Functions, and 6 Realtime published tables.',
      'Offline shift continuity (Stages 1 to 6, verified in development): unextractable Web Crypto ECDSA P-256 device keys, server signed ES256 8-hour offline leases, PBKDF2-SHA256 (600k iterations) + AES-256-GCM encrypted IndexedDB vault, and idempotent FIFO sync with Senior Nurse (PN) peer conflict review.',
      'POPIA compliant Patient File Transfers between clinics (Phases A to D): blind exact match lookup tokens that block directory browsing, temporary continuity grants that patients can approve or revoke in the app, permanent transfers with immutable recorded_clinic_id provenance, and read only medico-legal retention.',
      'Automated 15-category DoH Clinical Encounter flow with 116 e-TIC indicators, real-time SA STG vital crisis alerts (89/89 client and SQL parity), automatic attendance marking for same day appointments, and Super Admin cascading geographic analytics (9 provinces to 52 health districts, sub-districts, and clinics).',
    ],
    securityControls: [
      '100% Row-Level Security across all 37 public tables, plus 10 internal security, OTP, rate limit, and HMAC key tables restricted to the service role with no client policies.',
      'Strict admin isolation from patient data: clinic_admin and super_admin hold no SQL SELECT policies on clinical tables (visits, vitals, medications, blood_tests, injections, messages) or offline_sync_conflicts.',
      'All 77 public functions pin SET search_path = "" and no public trigger functions grant PUBLIC, anon, or authenticated EXECUTE. All 11 Edge Functions run verify_jwt = false with explicit Deno auth and Cache-Control: no-store.',
      'Enforced cryptographic nonce Content-Security-Policy on every request (in production mode, not Report-Only) and mandatory password changes on first login in Next.js 16 src/proxy.ts.',
      'Automatic privacy suppression for counts under 5 and complementary suppression (Protected <5), plus clinic_role_aggregate staff redaction across all 5 management analytics RPCs.',
      'Immediate session and offline lease revocation on staff deactivation, credential reset, role or clinic change, or clinic deactivation.',
    ],
    techStack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'React Native / Expo SDK 58',
      'PostgreSQL 17',
      'Supabase RLS & Realtime',
      'Deno Edge Functions',
      'Web Crypto API (ECDSA / AES-GCM / PBKDF2)',
      'IndexedDB & Service Worker',
      'GitHub Actions CI',
    ],
    metrics: [
      { value: '37 / 37', label: 'Public Tables with RLS', detail: '+ private.offline_hmac_keys' },
      { value: '68', label: 'Versioned SQL Migrations', detail: '38 client RPCs · 60 SECURITY DEFINER' },
      { value: '116', label: 'Automated DoH e-TIC Indicators', detail: '15 DoH categories · 89/89 vitals parity' },
      { value: '14 / 14', label: 'Live Database Test Suites', detail: '+ CI verify:all · < 500ms 365d analytics' },
      { value: '11', label: 'Deno Edge Functions', detail: 'Explicit auth · Cache-Control: no-store' },
      { value: '5', label: 'South African Languages', detail: 'en · zu · st · xh · af parity' },
    ],
    links: [
      {
        label: 'Open Full Screen Interactive Demo',
        href: '/demos/sa-health-plus-showcase.html',
        external: true,
      },
      {
        label: 'View GitHub Repository',
        href: 'https://github.com/edward-matlole-dev/sa-health-plus',
        external: true,
      },
      {
        label: 'Read Complete System Manual (Markdown)',
        href: 'https://github.com/edward-matlole-dev/sa-health-plus/blob/main/docs/SA_HEALTH_PLUS_SYSTEM_MANUAL.md',
        external: true,
      },
    ],
    interactiveDemo: {
      title: 'Interactive SA Health+ System Showcase',
      subtitle:
        'Click through all 6 real implemented workflows: Reception & Queue, 15-Category Clinical Encounter with live BMI and CRISIS alerts, Offline ES256/AES-256-GCM Sync Vault, Blind Token Clinic Transfers, Cascading Geographic Analytics (<5 suppressed), and the 5-Language Patient Mobile App.',
      src: '/demos/sa-health-plus-showcase.html',
      urlLabel: 'sa-health-plus.demo / interactive-showcase',
      badge: '6 Interactive Workflows · Synthetic Data Only',
    },
    screenshots: [
      {
        title: '7-Step Clinical Encounter & Vital CRISIS Escalation',
        caption:
          'Real-time SA STG vital flagging (including severe random hyperglycemia >= 20.0 mmol/L, hypoglycemia < 2.8 mmol/L, and hypothermia < 32.0 C), automatic BMI badge, and explicit escalation acknowledgment before atomic log_visit() save.',
        src: '/images/projects/sa-health-plus/clinical-encounter.png',
        placeholderTag: 'Staff Portal · /portal/encounter',
      },
      {
        title: 'Super Admin Cascading Geographic Analytics & e-TIC',
        caption:
          'Shared Province -> District -> Sub-district / Local Municipality -> Clinic filter bar driving Daily, Weekly, and Monthly 116-indicator e-TIC registers and 5 privacy protected (< 5 suppressed) management reports.',
        src: '/images/projects/sa-health-plus/geographic-analytics.png',
        placeholderTag: 'Staff Portal · /portal/analytics',
      },
      {
        title: 'Encrypted Offline Vault, 8-Hour ES256 Pass & Conflict Queue',
        caption:
          'Workstation ECDSA P-256 enrollment, PBKDF2 + AES-256-GCM IndexedDB vault lock and unlock, offline clinical capture, FIFO sync telemetry, and Senior Nurse peer conflict resolution.',
        src: '/images/projects/sa-health-plus/offline-vault-sync.png',
        placeholderTag: 'Staff Portal · /portal/offline',
      },
      {
        title: '5-Language Patient Mobile App & POPIA Consent Card',
        caption:
          'Expo SDK 58 app in English, isiZulu, Sesotho, isiXhosa, and Afrikaans featuring live room call alerts, offline home clinic hours, and simple approval or revocation of clinic file requests.',
        src: '/images/projects/sa-health-plus/patient-app-popia.png',
        placeholderTag: 'Patient Expo App · Home & Settings',
      },
    ],
    caseStudySections: [
      {
        id: 'clinical-decision-support',
        eyebrow: 'Clinical Safety & Statutory Automation',
        title: '7-Step DoH Encounter, 116 e-TIC Indicators & 89/89 Vitals Parity',
        summary:
          'Every saved encounter atomically records vitals, checklists, prescriptions, and follow-up appointments while automatically generating official South African DoH e-TIC counts, removing manual shift tallying.',
        bullets: [
          'Client TypeScript thresholds (vitalsValidation.ts) and PostgreSQL evaluate_vital()/evaluate_bp() are continuously reconciled across 89 boundary vectors, including CRISIS escalation for random glucose >= 20.0 mmol/L, < 2.8 mmol/L, and temperature < 32.0 C.',
          'Online log_visit() uses a unique client_mutation_id per encounter for idempotency (blocking duplicate saves and reuse across patients), automatically marks matching same day scheduled appointments as attended, and completes active or skipped SAST queue tickets.',
          'Oral contraceptive pill cycle indicators enforce 15 to 49 female gating and counting weighted by packet size (1, 3, or 6 cycles), while daily, weekly (Sun to Sat), and monthly (Week 1 to 6) rollups run strictly in Africa/Johannesburg (SAST).',
        ],
      },
      {
        id: 'offline-cryptography',
        eyebrow: 'Load Shedding Resilience',
        title: 'Cryptographic Offline Continuity Without Trusting the Browser',
        summary:
          'Designed so nurses and receptionists keep working cleanly through power and network outages without weakening clinic isolation or allowing forged client writes.',
        bullets: [
          'Admins enroll clinic workstations with unextractable Web Crypto ECDSA P-256 keypairs stored in IndexedDB; only the public JWK and SHA-256 thumbprint are registered in authorized_offline_devices.',
          'Staff sign a server nonce challenge (nonce|deviceId|staffId|clinicId) to receive an ES256 JWS offline pass containing no patient data, capped at 8 hours (issue-offline-lease).',
          'Local patient data is encrypted per user with AES-256-GCM wrapped by PBKDF2-SHA256 (600,000 iterations), locks automatically when idle, re-wraps on password change, and immediately wipes the Read Cache on End Shift, logout, user switch, or 401/403 revocation.',
          'Queued encounters (Steps 1 to 4 plus 116 e-TIC) and staged check-ins sync in deterministic FIFO order via submit-offline-mutation with database-only HMAC payload digests, 48-hour capture age guards, and peer conflict review by a different Senior Nurse (PN).',
        ],
      },
      {
        id: 'inter-clinic-continuity',
        eyebrow: 'POPIA Clinic Continuity',
        title: 'Blind Token File Requests, Patient Consent & Immutable Provenance',
        summary:
          'Enables lawful continuity across clinics for travelling or relocating patients without ever letting one facility browse another facility’s patient directory.',
        bullets: [
          'Requesting clinics must pass exact identifying factors (Patient # / ID + DOB + Surname) to the rate limited lookup_external_patient_for_request() function, receiving only a single use lookup token.',
          'Temporary continuity grants (up to 30 days) can be approved by Home Clinic staff or directly by the patient in the Expo mobile app and revoked instantly in Settings. Permanent transfers require Home Clinic staff approval into an active clinic.',
          'Every medication, blood test, and injection stamps an immutable recorded_clinic_id verified by trigger, displaying "Recorded at [Clinic]" badges while preserving read only medico-legal access for the former clinic strictly to records it authored.',
        ],
      },
      {
        id: 'ndoh-geographic-analytics',
        eyebrow: 'District & Provincial Governance',
        title: 'NDoH Facility Standards & Cascading Geographic Analytics',
        summary:
          'Equips provincial and district managers with structured facility lifecycle management and fast, privacy protected reporting across South Africa’s health hierarchy.',
        bullets: [
          'Super Admins manage facilities across all 9 provinces, 52 official NDoH health districts, sub-district autocomplete, 14 ICSM service streams, 24-hour and daily operating hours (synced offline to the Patient App), and audited onboarding, active, and inactive transitions via set_clinic_status().',
          'All 7 analytics RPCs (etic_report, clinic_analytics, and 5 mgmt_* modules) share a single cascading Province -> District -> Sub-district -> Clinic filter bar, rejecting non-super_admin geo parameters with 42501.',
          '365-day analytics queries run in under 500 ms with deterministic suppression for counts under 5, complementary suppression, and escaping to prevent CSV formula injection.',
        ],
      },
    ],
    tradeOffs: [
      {
        decision: 'Separate Next.js Staff Portal & Expo Patient App over one shared UI',
        alternative: 'Single universal React Native Web app for both patients and staff',
        rationale:
          'Clinical workflows need dense desktop tables, keyboard speed, SSR nonce CSP, and IndexedDB Web Crypto vaults, while patients need a lightweight, 5-language mobile app with zero staff attack surface.',
      },
      {
        decision: 'Online only dispensing & appointment booking during Offline Mode',
        alternative: 'Full offline read and write access on medications, labs, and clinic schedules',
        rationale:
          'Offline clinical encounters (Steps 1 to 4 plus 116 e-TIC) and reception queue check-ins preserve care continuity during load shedding while avoiding unsafe offline prescription conflicts or double booked clinic capacity.',
      },
      {
        decision: 'Single overload DROP + CREATE RPC migrations with trailing DEFAULT NULL params',
        alternative: 'PostgreSQL function overloading or separate v2 RPC names',
        rationale:
          'Prevented PostgREST and SQL overload ambiguity while keeping 100% backward compatibility across existing callers and automated contract test suites.',
      },
      {
        decision: 'Verify_jwt = false on Edge Functions with explicit Deno auth helpers',
        alternative: 'Relying solely on Supabase gateway JWT verification',
        rationale:
          'Allowed patient OTP PIN reset flows before login alongside consistent active profile, active clinic, role hierarchy, and Cache-Control: no-store enforcement inside Deno.',
      },
    ],
  },
  {
    slug: 'pharmacy-inventory-system',
    title: 'HealthFirst Pharmacy Inventory Management System (PIMS)',
    tagline: 'Role-Based Pharmacy Inventory, Point of Sale & Reporting Suite (Java Swing, FlatLaf & MySQL)',
    status: 'Completed Desktop System',
    period: '2026 · Programming 732 (Java & MySQL)',
    role: 'Solo Developer · Database, Desktop GUI & Packaging',
    category: 'Database & Backend',
    featured: false,
    isTemplate: false,
    summary:
      'A standalone Java 17 Swing + FlatLaf desktop inventory and Point of Sale application backed by a 5-table relational MySQL 8.0 database (pims_db) via JDBC. It provides separate Admin and Cashier dashboards, atomic checkout transactions, printable receipts, and 4 live operational reports (Sales, Item Wise, Low Stock, and 30-Day Expiry). Delivered as a local Windows executable bundle (not hosted on GitHub).',
    problem:
      'Pharmacies managing medicine inventory, supplier relationships, counter sales, and stock expiry manually face frequent stock discrepancies, missed reorder levels, expired stock sitting on shelves, and inconsistent sales tallies when multiple cashiers operate concurrently.',
    solution:
      'Built a clean Java 17 Swing desktop system styled with FlatLaf and connected over JDBC (configured via resources/db.properties) to a normalized 5-table MySQL 8.0 schema (pims_db: users, suppliers, medicines, sales, sale_items). Separate Admin and Cashier modules enforce role boundaries, checkout executes as a single atomic SQL transaction with automatic rollback on insufficient stock, and four built-in reports surface revenue filtered by date, itemized sales, low stock alerts, and medicines expiring within 30 days.',
    architectureHighlights: [
      'Normalized 5-table MySQL 8.0 schema (pims_db): users, suppliers, medicines, sales, and sale_items with foreign key referential integrity (ON DELETE CASCADE on sale_items -> sales, ON DELETE SET NULL on medicines -> suppliers and sales -> users).',
      'Administrator Dashboard: full CRUD across Manage Medicines, Manage Suppliers, and Manage Users (Admin and Cashier roles), plus 4 tabbed Reports (Sales Report with date range and total revenue, Item Wise Report, Low Stock Report, and 30-Day Expiry Report).',
      'Cashier Dashboard: live medicine search, interactive Point of Sale (POS) cart with running ZAR total, read only Stock Check tab, and automatic Bill / Receipt dialog generated on every completed sale.',
      'Atomic checkout transaction: inserts the sales header, records each sale_items line with price_at_sale, and deducts medicines.quantity_in_stock inside a single JDBC transaction, rolling back completely if stock is insufficient or any write fails.',
      'Java 17 Swing UI styled with the FlatLaf theme library and packaged with an embedded Windows launcher (edward-matlole_pims.exe) plus externalized db.properties configuration.',
    ],
    securityControls: [
      'Role-based login routing separating System Administrator (CRUD and revenue/inventory reporting) from Front Counter Cashier (POS checkout and read only stock checks).',
      'Parameterized JDBC PreparedStatement queries across authentication, inventory CRUD, POS checkout, and report filters to prevent SQL injection.',
      'Atomic SQL checkout transactions preventing partial sales writes or negative stock quantities on failed or concurrent checkouts.',
      'Dedicated SHA-256 hashing utility (PasswordUtil.java) implemented in source as a documented security upgrade path while keeping the plain text sample seed credentials required by the assignment test specification.',
    ],
    techStack: [
      'Java 17',
      'Java Swing',
      'FlatLaf UI',
      'MySQL 8.0 (pims_db)',
      'JDBC',
      'MySQL Workbench',
      'NetBeans IDE',
      'Windows Executable Packaging',
    ],
    metrics: [
      { value: '5 Tables', label: 'MySQL Schema (pims_db)', detail: 'users · suppliers · medicines · sales · sale_items' },
      { value: '2 Roles', label: 'Role-Based Dashboards', detail: 'Admin CRUD/Reports + Cashier POS' },
      { value: '4 Reports', label: 'Live SQL Reporting', detail: 'Sales · Item Wise · Low Stock · 30d Expiry' },
      { value: 'Atomic', label: 'Checkout Transactions', detail: 'Sale + items + stock deduction or full rollback' },
      { value: 'Java 17', label: 'Desktop GUI Stack', detail: 'Swing + FlatLaf + JDBC' },
      { value: '.exe', label: 'Standalone Delivery', detail: 'Packaged desktop build · Local archive' },
    ],
    links: [],
    screenshots: [
      {
        title: 'Admin Dashboard: Manage Medicines CRUD & Inventory Table',
        caption:
          'Original PIMS Admin screen showing full medicine creation, editing, and deletion (Name, Company, Type, Price in ZAR, Stock Qty, Reorder Level, Expiry Date, Supplier) backed live by pims_db.',
        src: '/images/projects/pims/manage-medicines.png',
        placeholderTag: 'Admin Module · Manage Medicines',
      },
      {
        title: 'Cashier Dashboard: Point of Sale Search, Cart & Atomic Checkout',
        caption:
          'Original Cashier POS interface with live medicine lookup, quantity spinner, active cart table (Disprin 300mg + Panado 500mg = R345.00), and atomic checkout.',
        src: '/images/projects/pims/cashier-pos-cart.png',
        placeholderTag: 'Cashier Module · Point of Sale',
      },
      {
        title: 'Admin Reports: Date Filtered Sales Report & Revenue Rollup',
        caption:
          'Original Sales Report tab querying historical sales by date range with cashier attribution and computed total revenue (R1,976.70).',
        src: '/images/projects/pims/sales-report.png',
        placeholderTag: 'Reports · Sales & Revenue',
      },
      {
        title: 'Admin Reports: 30-Day Medicine Expiry Monitor',
        caption:
          'Original Expiry Report flagging medicines expiring within 30 days alongside stock on hand and supplier details for proactive clearance or returns.',
        src: '/images/projects/pims/expiry-report.png',
        placeholderTag: 'Reports · 30-Day Expiry',
      },
      {
        title: 'Admin Reports: Low Stock Reorder Alert View',
        caption:
          'Original Low Stock Report surfacing medicines whose quantity_in_stock has dropped below their configured reorder_level alongside their assigned supplier.',
        src: '/images/projects/pims/low-stock-report.png',
        placeholderTag: 'Reports · Low Stock',
      },
      {
        title: 'Role-Based Login Window & Automated Sale Receipt',
        caption:
          'Original PIMS login dialog routing Admin and Cashier accounts alongside the printable Bill / Receipt window generated immediately after atomic POS checkout (Sale ID #5).',
        src: '/images/projects/pims/login-and-receipt.png',
        placeholderTag: 'Auth & POS · Login + Receipt',
      },
    ],
    caseStudySections: [
      {
        id: 'pims-relational-schema',
        eyebrow: 'Database Design (pims_db)',
        title: '5-Table Normalized MySQL Schema with Foreign Key Integrity',
        summary:
          'Created via a reproducible database.sql initialization script in MySQL 8.0 to cleanly separate staff accounts, suppliers, medicine inventory, sales headers, and itemized sale lines.',
        bullets: [
          'Enforces ENUM(\'Admin\', \'Cashier\') role constraints on users and unique usernames at the database engine level.',
          'Captures price_at_sale inside sale_items so future medicine price updates never corrupt historical revenue reports.',
          'Uses ON DELETE CASCADE on sale_items -> sales and ON DELETE SET NULL on medicines -> suppliers and sales -> users to preserve audit history without orphaned foreign keys.',
        ],
      },
      {
        id: 'pims-atomic-pos',
        eyebrow: 'Transactional Integrity',
        title: 'Atomic Cashier Checkout & Live Operational Reports',
        summary:
          'Ensures counter sales and inventory deductions stay strictly consistent while powering four instant SQL reports for pharmacy management.',
        bullets: [
          'Cashier POS checkout runs inside a single JDBC transaction: inserting the sale row, all sale_items rows, and decrementing quantity_in_stock either commit together or roll back cleanly on insufficient stock.',
          'Admin Reports provide Sales Reports filtered by date, Item Wise quantity and revenue breakdowns, Low Stock reorder views, and 30-Day Expiry alerts.',
          'Generates a formatted printable receipt window (Sale ID, timestamp, cashier name, itemized quantities, and ZAR total) immediately after commit.',
        ],
      },
      {
        id: 'pims-security-packaging',
        eyebrow: 'Desktop Delivery & Security Notes',
        title: 'FlatLaf Swing Packaging & Documented Password Hashing Upgrade Path',
        summary:
          'Delivered as a standalone local Windows executable with externalized database credentials and transparent security documentation.',
        bullets: [
          'Styled with FlatLaf over Java 17 Swing and packaged via resources/db.properties so operators can configure MySQL credentials without recompiling.',
          'Implemented PasswordUtil.java (SHA-256 hashing) in source as a ready security upgrade while preserving plain text sample credentials strictly to match the academic assignment’s automated grading spec.',
        ],
      },
    ],
    tradeOffs: [
      {
        decision: 'Explicit JDBC transactions & PreparedStatement over Hibernate ORM',
        alternative: 'Full JPA/Hibernate ORM stack',
        rationale:
          'Direct JDBC keeps atomic checkout rollback behavior explicit, lightweight, and directly traceable against database.sql in MySQL Workbench.',
      },
      {
        decision: 'Java Swing + FlatLaf desktop bundle over web hosting',
        alternative: 'Hosted browser application requiring continuous network uptime',
        rationale:
          'Fits local counter workstation operation with instant startup, local MySQL connectivity, and zero cloud dependency.',
      },
      {
        decision: 'Preserving price_at_sale snapshot in sale_items',
        alternative: 'Joining live medicines.price during Sales Reports',
        rationale:
          'Guarantees historical Sales and Item Wise revenue reports remain financially accurate even after supplier price changes.',
      },
    ],
  },
  {
    slug: 'smart-pantry-manager',
    title: 'Smart Pantry Manager',
    tagline: 'Offline Java Android Pantry Inventory & Strict Recipe Matching App (SQLite · Material 3)',
    status: 'Completed Android App',
    period: '2026 · Mobile App Development (Android / Java)',
    role: 'Solo Android Developer (BSc IT Mobile App Development)',
    category: 'Full-Stack & Systems',
    featured: false,
    isTemplate: false,
    summary:
      'An offline Java Android application backed by local SQLite storage (smart_pantry.db) and Material 3 Day/Night styling that reduces household food waste through strict recipe matching. It separates 100% "Ready to make" recipes from "Almost there" recipes missing exactly one ingredient, verified by 27 local JVM unit tests.',
    problem:
      'Households frequently discard expiring groceries or overbuy ingredients because recipe apps either require internet accounts or blur complete and incomplete matches, surfacing recipes that still require a trip to the store.',
    solution:
      'Built a standalone Java Android app (API 24+ minimum SDK) with a 3-table SQLite database (pantry_items, recipes, recipe_ingredients) seeded with 18 starter recipes. RecipeMatcher normalizes ingredient names and converts compatible mass and volume units before separating strictly matched "Ready to make" recipes from "Almost there" recipes missing exactly one requirement, paired with live search, expiry highlighting, Snackbar Undo deletion, and Material 3 Light/Dark themes.',
    architectureHighlights: [
      'Offline 3-table SQLite schema (smart_pantry.db via SQLiteOpenHelper): pantry_items, recipes, and recipe_ingredients with FOREIGN KEY(recipe_id) REFERENCES recipes(id), cleanly accessed through PantryDao and RecipeDao.',
      'Strict RecipeMatcher engine: aggregates duplicate pantry rows, normalizes case, whitespace, and common singular/plural forms, converts compatible mass and volume units (kg/g, l/ml, tsp/tbsp/cup) without matching incompatible dimensions, and splits results into "Ready to make" vs. "Almost there" (missing exactly 1 item).',
      'Clean Android Activity architecture using explicit Intents across MainActivity, AddEditItemActivity (input validation + date picker), SuggestedRecipesActivity (dual RecyclerView adapters), RecipeDetailActivity (live pantry check), and SettingsActivity.',
      'Calendar date ExpiryUtils built on java.util.Calendar for full Android API 24 compatibility, flagging expired items, today, tomorrow, and items expiring within 3 days without relying on java.time or millisecond drift.',
      'Material 3 Day/Night styling following the device theme, persisted expiry highlight toggle in SharedPreferences, and Snackbar Undo restoring deleted pantry items.',
    ],
    securityControls: [
      'Strict form validation in AddEditItemActivity before storage, rejecting blank names, invalid or non-positive quantities (NaN, Infinity, zero, or negative numbers), and invalid yyyy-MM-dd dates.',
      'DAO abstraction (PantryDao, RecipeDao) using parameterized SQLite operations separated from Activity UI code.',
      '100% local device storage with zero unnecessary permissions, GPS tracking, or third-party cloud accounts.',
      '27 automated local JVM unit tests (24 RecipeMatcherTest + 2 ExpiryUtilsTest + 1 baseline) guarding strict matching, unit conversion, and expiry boundary correctness.',
    ],
    techStack: [
      'Java (Android)',
      'Android SDK (API 24+)',
      'SQLite (SQLiteOpenHelper)',
      'DAO Pattern',
      'Material 3 (Light / Dark)',
      'RecyclerView',
      'SharedPreferences',
      'JUnit (27 Unit Tests)',
      'Gradle',
    ],
    metrics: [
      { value: '27 Tests', label: 'Local JVM Unit Suite', detail: '24 RecipeMatcher + 2 ExpiryUtils + 1 unit' },
      { value: '18 Recipes', label: 'Seeded Starter Catalog', detail: 'Strict Ready vs. Almost There matching' },
      { value: '3 Tables', label: 'Local SQLite Schema', detail: 'pantry_items · recipes · recipe_ingredients' },
      { value: 'API 24+', label: 'Android Compatibility', detail: 'Calendar-based date expiry logic' },
      { value: '100%', label: 'Offline Persistence', detail: 'Zero server, GPS, or account dependency' },
      { value: 'Material 3', label: 'Day / Night UI', detail: 'Light & Dark themes + Snackbar Undo' },
    ],
    links: [
      {
        label: 'View GitHub Repository',
        href: 'https://github.com/edward-matlole-dev/SmartPantryManager',
        external: true,
      },
    ],
    screenshots: [
      {
        title: 'Pantry Inventory: Empty State, Expiring Soon Filter & Dark Theme',
        caption:
          'Original Android screenshots showing the calm empty state, populated pantry filtered to "Expiring soon" (with red expiry dates), and Material 3 Dark Theme support.',
        src: '/images/projects/smart-pantry-manager/pantry-inventory-and-expiry.png',
        placeholderTag: 'MainActivity · Pantry & Expiry Filter',
      },
      {
        title: 'Strict Recipe Suggestions & Recipe Detail Pantry Check',
        caption:
          'Original SuggestedRecipesActivity separating 100% "Ready to make" recipes from "Almost there" recipes missing 1 item, alongside RecipeDetailActivity for Egg Fried Rice (Ready) and Cheese Omelette (Still needed: cheese).',
        src: '/images/projects/smart-pantry-manager/suggested-recipes-strict-match.png',
        placeholderTag: 'RecipeMatcher · Ready vs. Almost There',
      },
      {
        title: 'Add Ingredient Form & Input Validation Before Storage',
        caption:
          'Original AddEditItemActivity demonstrating inline required field validation, unit dropdown selector, and optional yyyy-MM-dd expiry date input.',
        src: '/images/projects/smart-pantry-manager/add-ingredient-validation.png',
        placeholderTag: 'AddEditItemActivity · Validation',
      },
      {
        title: 'Smart Alerts Settings & Material 3 Night Mode',
        caption:
          'Original SettingsActivity persisting the 3-day expiring soon highlight switch via SharedPreferences paired with full Material 3 Dark Theme rendering.',
        src: '/images/projects/smart-pantry-manager/settings-and-dark-theme.png',
        placeholderTag: 'SettingsActivity · SharedPreferences & Dark Mode',
      },
    ],
    caseStudySections: [
      {
        id: 'spm-strict-matching',
        eyebrow: 'Core Matching Engine (RecipeMatcher)',
        title: 'Strict Ready to Cook Filtering vs. Isolated "Almost There" List',
        summary:
          'Solves noisy recipe suggestions by normalizing ingredient names and units before evaluating every required quantity strictly.',
        bullets: [
          'Aggregates duplicate pantry rows and duplicate recipe requirements using case insensitive normalization, simple singularization (e.g., "eggs" <-> "egg"), and supported aliases.',
          'Converts compatible mass and volume units (kg/g, l/ml, tsp/tbsp/cup) to a base unit while refusing to cross match incompatible dimensions.',
          'getSuggestedRecipes() includes a recipe only when every requirement is satisfied; getAlmostThereRecipes() isolates recipes with missingCount == 1 into a separate RecyclerView section.',
        ],
      },
      {
        id: 'spm-sqlite-dao',
        eyebrow: 'Offline Persistence',
        title: 'Local SQLite (smart_pantry.db) with Clean DAO Separation',
        summary:
          'Keeps pantry inventory and the 18-recipe catalog fast, structured, and completely functional offline without external APIs.',
        bullets: [
          'PantryDatabaseHelper manages schema creation across pantry_items, recipes, and recipe_ingredients (with foreign key linkage) and seeds 18 starter recipes on first launch.',
          'PantryDao and RecipeDao encapsulate all SQLite CRUD and relational joins cleanly away from Android Activity lifecycle code.',
          'Deletion supports immediate Snackbar Undo restoration, and AddEditItemActivity returns results to reload pantry and recipe matches deterministically on resume.',
        ],
      },
      {
        id: 'spm-api24-expiry',
        eyebrow: 'Compatibility & Testing',
        title: 'API 24 Calendar Date Expiry Logic & 27 Automated JVM Unit Tests',
        summary:
          'Verified core business logic locally with Gradle JUnit tests and ensured date handling works accurately down to Android 7.0 (API 24).',
        bullets: [
          'ExpiryUtils parses yyyy-MM-dd strictly and compares calendar day boundaries using java.util.Calendar rather than java.time or elapsed milliseconds, avoiding timezone and daylight saving edge bugs on API 24 devices.',
          '27 unit tests (24 RecipeMatcherTest + 2 ExpiryUtilsTest + 1 baseline) run via ./gradlew testDebugUnitTest covering strict inclusion and exclusion, short quantities, pluralization, unit conversion, and rules for recipes missing one item.',
        ],
      },
    ],
    tradeOffs: [
      {
        decision: 'SQLiteOpenHelper + lightweight DAOs over Room / cloud backend',
        alternative: 'Cloud synced Firebase database or full Room annotation stack',
        rationale:
          'Delivers instant offline persistence with transparent SQL queries, zero account or network friction, and direct alignment with Android SQLite fundamentals.',
      },
      {
        decision: 'Separate "Almost There" adapter instead of ranked partial matches',
        alternative: 'Single blended recipe list sorted by percentage match',
        rationale:
          'Guarantees users never start cooking a "Ready" recipe only to discover a missing ingredient halfway through.',
      },
      {
        decision: 'Calendar-based date expiry comparison over java.time / timestamps',
        alternative: 'java.time.LocalDate or raw millisecond subtraction',
        rationale:
          'Preserves clean API 24 compatibility without desugaring overhead while avoiding timezone and daylight saving calendar bugs.',
      },
    ],
  },
  {
    slug: 'virtualbox-network-security-lab',
    title: 'VirtualBox Ethical Hacking & Network Lab',
    tagline: 'Segmented Multi-VM Topology, pfSense Firewalling, Packet Inspection & AppSec Testing',
    status: 'Active Lab',
    period: '2025 to Present',
    role: 'Security & Network Lab Engineer',
    category: 'Security & Networking',
    featured: false,
    isTemplate: false,
    summary:
      'An isolated multi-VM Oracle VirtualBox lab anchored by a pfSense virtual firewall and router, Kali Linux auditing workstation, hardened Ubuntu host, and intentionally vulnerable Metasploitable and DVWA targets. Built to practice CompTIA Network+ (N10-009) segmentation, packet analysis, OWASP Top 10 testing, and defensive remediation safely. Maintained locally as a virtualized lab environment (not hosted on GitHub).',
    problem:
      'Developing practical fluency in subnetting, firewall rule enforcement, packet analysis, and vulnerability assessment requires hands-on testing against real services and misconfigurations, which cannot be done safely on production or shared home and campus networks without strict containment.',
    solution:
      'Built a fully isolated multi-VM environment inside Oracle VirtualBox using Internal Network and Host-Only adapters routed through a dedicated pfSense firewall and router. Traffic between the Kali Linux auditing workstation, hardened Ubuntu host, and vulnerable Metasploitable and DVWA targets is segmented, inspected with Wireshark and Nmap, tested strictly within sandbox boundaries, and verified after firewall and host remediation.',
    architectureHighlights: [
      'Strict Oracle VirtualBox Internal Network and Host-Only segmentation keeps all scanning, exploitation, and test traffic completely contained away from the host machine and external LAN.',
      'pfSense virtual firewall and router enforces VLAN and subnet routing policies, stateful packet filtering, and controlled egress and ingress rules between lab zones.',
      'Kali Linux auditing node runs structured reconnaissance (Nmap), service and vulnerability enumeration, web application testing, and live packet capture (Wireshark).',
      'Hardened Ubuntu Server / Workstation acts as a realistic Linux service host for SSH configuration, local firewall validation, and system and auth log review.',
      'Metasploitable and DVWA (Damn Vulnerable Web Application) provide repeatable, intentionally vulnerable targets for practicing OWASP Top 10 discovery and verifying defensive fixes.',
    ],
    securityControls: [
      'Zero accidental traffic leakage: target VMs sit exclusively on VirtualBox Internal Networks behind pfSense with no bridged exposure to the host LAN.',
      'Explicit pfSense firewall rules restrict reachability between subnets by protocol and port, enabling before and after verification of least privilege network segmentation.',
      'Host hardening exercises on Ubuntu verify SSH configuration, minimized listening services, firewall rules (UFW/iptables), and log visibility.',
      'VM snapshots before every lab exercise enable clean, deterministic rollback and repeatable verification of remediation steps.',
    ],
    techStack: [
      'Oracle VirtualBox',
      'pfSense Firewall / Router',
      'Kali Linux',
      'Ubuntu Server / Workstation',
      'Metasploitable',
      'DVWA (OWASP Top 10)',
      'Nmap',
      'Wireshark',
      'TCP/IP & Subnetting',
      'UFW / iptables',
    ],
    metrics: [
      { value: '4+ VMs', label: 'Segmented Topology', detail: 'pfSense · Kali · Ubuntu · Metasploitable / DVWA' },
      { value: '100%', label: 'Isolated Sandbox', detail: 'Internal & Host-Only VirtualBox adapters' },
      { value: 'pfSense', label: 'Firewall & Routing', detail: 'Subnet policies & traffic control' },
      { value: 'N10-009', label: 'CompTIA Alignment', detail: 'Network+ & A+ hands-on lab practice' },
      { value: 'OWASP', label: 'Web AppSec Scope', detail: 'SQLi, XSS & broken auth in DVWA' },
      { value: 'PCAP', label: 'Traffic Verification', detail: 'Wireshark & Nmap before/after checks' },
    ],
    links: [],
    screenshots: [
      {
        title: 'Segmented VirtualBox Multi-VM Network Topology',
        caption:
          'Isolated VirtualBox topology diagram illustrating the pfSense firewall and router gateway, Audit Subnet (Kali Linux), Hardened Target Subnet (Ubuntu), and Vulnerable Practice Zone (Metasploitable & DVWA) with zero host LAN leakage.',
        src: '/images/projects/virtualbox-lab/network-topology.svg',
        placeholderTag: 'Topology · pfSense + VirtualBox Internal Networks',
      },
      {
        title: 'Reconnaissance, Packet Inspection & Firewall Remediation Loop',
        caption:
          'Four-stage workflow linking Nmap discovery, Wireshark packet inspection, controlled OWASP Top 10 testing on DVWA and Metasploitable, and verified pfSense and UFW hardening with VM snapshot rollback.',
        src: '/images/projects/virtualbox-lab/packet-firewall-workflow.svg',
        placeholderTag: 'Methodology · Nmap · Wireshark · pfSense',
      },
    ],
    caseStudySections: [
      {
        id: 'lab-pfsense-segmentation',
        eyebrow: 'Network Architecture & Routing',
        title: 'pfSense Virtual Gateway & VirtualBox Internal Segmentation',
        summary:
          'Replicates enterprise zone separation on a single workstation using Oracle VirtualBox Internal Networks and a dedicated pfSense router and firewall.',
        bullets: [
          'Routes traffic between distinct virtual subnets (Auditing/LAN vs. Target/DMZ segments) through pfSense rather than placing all VMs on a flat bridged network.',
          'Provides hands-on practice configuring static addressing, subnet masks, default gateways, stateful firewall rules, and allow/deny policies between subnets aligned with CompTIA Network+ (N10-009).',
          'Maintains strict isolation from the host operating system and external Wi-Fi or LAN via Internal Network and Host-Only adapters.',
        ],
      },
      {
        id: 'lab-recon-packets',
        eyebrow: 'Traffic Analysis & Enumeration',
        title: 'Kali Linux Auditing with Nmap & Wireshark Packet Captures',
        summary:
          'Pairs active service discovery with packet inspection to verify exactly what crosses the wire before and after firewall rules change.',
        bullets: [
          'Uses Nmap from Kali Linux to identify open TCP and UDP ports, exposed service banners, and host reachability across pfSense firewall boundaries.',
          'Captures and filters live traffic in Wireshark to inspect TCP handshakes, cleartext vs. encrypted payloads, HTTP request and response flows, and dropped or rejected packets.',
          'Validates that closing a port or tightening a pfSense or UFW rule produces the expected network behavior at both the scanner and packet layers.',
        ],
      },
      {
        id: 'lab-owasp-hardening',
        eyebrow: 'Offensive Practice & Defensive Remediation',
        title: 'Controlled Vulnerability Testing (Metasploitable & DVWA) vs. Hardened Ubuntu',
        summary:
          'Contrasts intentionally vulnerable services against a hardened Linux host to connect offensive findings directly to practical remediation.',
        bullets: [
          'Practices identifying common service misconfigurations on Metasploitable and OWASP Top 10 flaws (SQL injection, XSS, broken authentication) on DVWA strictly inside the isolated lab.',
          'Uses the Ubuntu Server / Workstation node to practice defensive configuration: tightening SSH access, reviewing authentication and service logs, and validating firewall policies.',
          'Uses VirtualBox snapshots to reset targets cleanly after each experiment for repeatable testing.',
        ],
      },
    ],
    tradeOffs: [
      {
        decision: 'VirtualBox Internal Networks behind pfSense over Bridged Networking',
        alternative: 'Placing all lab VMs on a bridged adapter on the host LAN',
        rationale:
          'Guarantees intentionally vulnerable targets (Metasploitable, DVWA) and active scans (Nmap) are never exposed to or able to affect external networks.',
      },
      {
        decision: 'Local multi-VM VirtualBox sandbox with snapshots over paid cloud lab VMs',
        alternative: 'Running recurring cloud hosted VM instances',
        rationale:
          'Zero ongoing infrastructure cost, full offline availability for CompTIA A+ and Network+ study, and instant snapshot rollback between hardening experiments.',
      },
      {
        decision: 'Pairing vulnerable targets (Metasploitable/DVWA) with a hardened Ubuntu node',
        alternative: 'Testing exclusively against prebuilt vulnerable images',
        rationale:
          'Comparing vulnerable defaults against a manually configured Ubuntu server reinforces both offensive recognition and practical Linux defensive administration.',
      },
    ],
  },
] as const

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}

export function getFeaturedProject(): Project {
  return PROJECTS.find((p) => p.featured) ?? PROJECTS[0]
}

export function getNextProject(currentSlug: string): Project {
  const idx = PROJECTS.findIndex((p) => p.slug === currentSlug)
  if (idx === -1) return PROJECTS[0]
  return PROJECTS[(idx + 1) % PROJECTS.length]
}
