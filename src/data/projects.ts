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

export type ProjectStatus = 'Production-Grade Capstone' | 'Template · Expanding Soon' | 'Active Lab'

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
    tagline: 'Offline-First Digital Primary Health Care & Inter-Clinic Continuity Platform',
    status: 'Production-Grade Capstone',
    period: '2026',
    role: 'Lead Systems Architect & Full-Stack Engineer (Group Think Tech)',
    category: 'Full-Stack & Systems',
    featured: true,
    summary:
      'A two-application South African public primary health care platform—combining a Next.js 16 Staff Clinical Web Portal and a 5-language Expo SDK 58 Patient App on a hardened PostgreSQL 17 / Supabase backend—engineered for load-shedding resilience, POPIA privacy, and automated DoH e-TIC statutory reporting.',
    problem:
      'South African public primary health clinics rely on fragile paper patient books and manual Department of Health (DoH) tick registers. Lost folders force repeated vital-sign capture, load-shedding and cellular dropouts stall cloud-only web portals mid-shift, nurses spend hours manually tallying 116 e-TIC indicators, and patients visiting or relocating to another clinic have no lawful, audited way to share clinical history across facilities.',
    solution:
      'Built two strictly role-separated clients backed by one hardened PostgreSQL 17 engine: a Next.js 16 Staff Portal (21 routes for Reception, Nurse, Clinic Admin, and Super Admin) and a 5-language Expo SDK 58 Patient App (13 screens in English, isiZulu, Sesotho, isiXhosa, and Afrikaans). Every operational rule—from Luhn SA ID validation and 89/89 SA STG vital crisis parity to ES256 offline leases, blind-token inter-clinic transfers, and cascading NDoH geographic analytics—is enforced server-side and verified by 14 automated live-database test suites.',
    architectureHighlights: [
      'Two-app split: Next.js 16.4.6 / React 19 Staff Clinical Web Portal (21 routes, SSR cookie proxy) + Expo SDK 58 / React Native 0.88 Patient Mobile & Web App (13 screens, 5 SA languages).',
      'Shared PostgreSQL 17 / Supabase backend across 68 sequential SQL migrations, 37/37 RLS-enabled public tables (+ private.offline_hmac_keys), 38 client RPCs (60 SECURITY DEFINER functions), 11 Deno Edge Functions, and 6 Realtime-published tables.',
      'Offline-first shift continuity (Stages 1–6, Dev-verified): non-extractable Web Crypto ECDSA P-256 device keys, server-signed ES256 8-hour offline leases, PBKDF2-SHA256 (600k iterations) + AES-256-GCM encrypted IndexedDB vault, and idempotent FIFO sync with Senior Nurse (PN) peer conflict review.',
      'POPIA-compliant Inter-Clinic Patient File Transfers (Phases A–D): zero-browsing blind exact-match lookup tokens, temporary continuity grants (approvable/revocable in-app by patients), permanent transfers with immutable recorded_clinic_id provenance, and read-only medico-legal retention.',
      'Automated 15-category DoH Clinical Encounter flow with 116 e-TIC indicators, real-time SA STG vital crisis alerts (89/89 client↔SQL parity), same-day appointment auto-attendance, and Super Admin cascading geographic analytics (9 provinces → 52 health districts → sub-districts → clinics).',
    ],
    securityControls: [
      '100% Row-Level Security across all 37 public tables plus 10 service-role-only internal security, OTP, rate-limit, and HMAC key tables with zero client policies.',
      'Zero-PHI Admin Isolation: clinic_admin and super_admin hold zero SQL SELECT policies on clinical tables (visits, vitals, medications, blood_tests, injections, messages) or offline_sync_conflicts.',
      'All 77 public functions pin SET search_path = "" and zero public trigger functions grant PUBLIC/anon/authenticated EXECUTE; all 11 Edge Functions run verify_jwt = false with explicit Deno auth and Cache-Control: no-store.',
      'Enforced per-request cryptographic nonce Content-Security-Policy (production mode, not Report-Only) and forced first-login password-change enforcement in Next.js 16 src/proxy.ts.',
      'Automatic < 5 small-cell and complementary privacy suppression (Protected <5) + clinic_role_aggregate staff redaction across all 5 management analytics RPCs.',
      'Immediate session and offline lease revocation on staff deactivation, credential reset, role/clinic change, or clinic deactivation.',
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
      { value: '37 / 37', label: 'RLS-Enabled Public Tables', detail: '+ private.offline_hmac_keys' },
      { value: '68', label: 'Versioned SQL Migrations', detail: '38 client RPCs · 60 SECURITY DEFINER' },
      { value: '116', label: 'Automated DoH e-TIC Indicators', detail: '15 DoH categories · 89/89 vitals parity' },
      { value: '14 / 14', label: 'Live-DB Backend Test Suites', detail: '+ CI verify:all · < 500ms 365d analytics' },
      { value: '11', label: 'Deno Edge Functions', detail: 'Explicit auth · Cache-Control: no-store' },
      { value: '5', label: 'South African Languages', detail: 'en · zu · st · xh · af parity' },
    ],
    links: [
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
    screenshots: [
      {
        title: '7-Step Clinical Encounter & Vital CRISIS Escalation',
        caption:
          'Real-time SA STG vital flagging (including severe random hyperglycemia >= 20.0 mmol/L, hypoglycemia < 2.8 mmol/L, and hypothermia < 32.0 C), automatic BMI badge, and explicit escalation acknowledgment before atomic log_visit() save.',
        placeholderTag: 'Staff Portal · /portal/encounter',
      },
      {
        title: 'Super Admin Cascading Geographic Analytics & e-TIC',
        caption:
          'Shared Province -> District -> Sub-district / Local Municipality -> Clinic filter bar driving Daily/Weekly/Monthly 116-indicator e-TIC registers and 5 disclosure-controlled (< 5 suppressed) management reports.',
        placeholderTag: 'Staff Portal · /portal/analytics',
      },
      {
        title: 'Encrypted Offline Vault, 8-Hour ES256 Pass & Conflict Queue',
        caption:
          'Workstation ECDSA P-256 enrollment, PBKDF2 + AES-256-GCM IndexedDB vault lock/unlock, offline clinical capture, FIFO sync telemetry, and Senior Nurse peer conflict resolution.',
        placeholderTag: 'Staff Portal · /portal/offline',
      },
      {
        title: '5-Language Patient Mobile App & POPIA Consent Card',
        caption:
          'Expo SDK 58 app in English, isiZulu, Sesotho, isiXhosa, and Afrikaans featuring live room-call alerts, offline home clinic hours, and one-tap approval/revocation of inter-clinic file requests.',
        placeholderTag: 'Patient Expo App · Home & Settings',
      },
    ],
    caseStudySections: [
      {
        id: 'clinical-decision-support',
        eyebrow: 'Clinical Safety & Statutory Automation',
        title: '7-Step DoH Encounter, 116 e-TIC Indicators & 89/89 Vitals Parity',
        summary:
          'Every saved encounter atomically records vitals, checklists, prescriptions, and follow-up appointments while automatically generating official South African DoH e-TIC counts—removing manual shift tallying.',
        bullets: [
          'Client TypeScript thresholds (vitalsValidation.ts) and PostgreSQL evaluate_vital()/evaluate_bp() are continuously reconciled across 89 boundary vectors, including CRISIS escalation for random glucose >= 20.0 mmol/L, < 2.8 mmol/L, and temperature < 32.0 C.',
          'Online log_visit() uses per-encounter client_mutation_id idempotency (blocking duplicate saves and cross-patient key reuse), automatically marks matching same-day scheduled appointments as attended, and completes active or skipped SAST queue tickets.',
          'Oral contraceptive pill cycle indicators enforce 15–49 female gating and packet-weighted counting (1 / 3 / 6 cycles), while daily/weekly (Sun–Sat)/monthly (Week 1–6) rollups run strictly in Africa/Johannesburg (SAST).',
        ],
      },
      {
        id: 'offline-cryptography',
        eyebrow: 'Load-Shedding Resilience',
        title: 'Cryptographic Offline Continuity Without Trusting the Browser',
        summary:
          'Designed so nurses and receptionists keep working cleanly through power and network outages without weakening clinic isolation or allowing forged client writes.',
        bullets: [
          'Admins enroll clinic workstations via non-extractable Web Crypto ECDSA P-256 keypairs stored in IndexedDB; only the public JWK and SHA-256 thumbprint are registered in authorized_offline_devices.',
          'Staff sign a server nonce challenge (nonce|deviceId|staffId|clinicId) to receive a zero-PHI ES256 JWS offline pass capped at 8 hours (issue-offline-lease).',
          'Local PHI is encrypted per user with AES-256-GCM wrapped by PBKDF2-SHA256 (600,000 iterations), auto-locks on idle, re-wraps on password change, and immediately wipes the Read Cache on End Shift, logout, user switch, or 401/403 revocation.',
          'Queued encounters (Steps 1–4 + 116 e-TIC) and staged check-ins sync in deterministic FIFO order via submit-offline-mutation with DB-only HMAC payload digests, 48-hour capture-age guards, and Senior Nurse (PN) non-self peer conflict review.',
        ],
      },
      {
        id: 'inter-clinic-continuity',
        eyebrow: 'POPIA Inter-Clinic Continuity',
        title: 'Blind-Token File Requests, Patient Consent & Immutable Provenance',
        summary:
          'Enables lawful cross-clinic continuity for travelling or relocating patients without ever letting one facility browse another facility’s patient directory.',
        bullets: [
          'Requesting clinics must pass exact identifying factors (Patient # / ID + DOB + Surname) to rate-limited lookup_external_patient_for_request(), receiving only a single-use lookup token.',
          'Temporary continuity grants (up to 30 days) can be approved by Home Clinic staff or directly by the patient in the Expo mobile app and revoked instantaneously in Settings; permanent transfers require Home Clinic staff approval into an active clinic.',
          'Every medication, blood test, and injection stamps an immutable recorded_clinic_id verified by trigger, displaying "Recorded at [Clinic]" badges while preserving former-clinic read-only medico-legal access strictly to records it authored.',
        ],
      },
      {
        id: 'ndoh-geographic-analytics',
        eyebrow: 'District & Provincial Governance',
        title: 'NDoH Facility Standards & Cascading Geographic Analytics',
        summary:
          'Equips provincial and district managers with structured facility lifecycle management and fast, disclosure-controlled reporting across South Africa’s health hierarchy.',
        bullets: [
          'Super Admins manage facilities across all 9 provinces, 52 official NDoH health districts, sub-district autocomplete, 14 ICSM service streams, 24-hour/daily operating hours (synced offline to the Patient App), and audited onboarding/active/inactive transitions via set_clinic_status().',
          'All 7 analytics RPCs (etic_report, clinic_analytics, and 5 mgmt_* modules) share a single-overload cascading Province -> District -> Sub-district -> Clinic filter bar, rejecting non-super_admin geo parameters with 42501.',
          '365-day analytics queries benchmark under 500 ms with deterministic < 5 small-cell suppression, complementary suppression, and CSV formula-injection escaping.',
        ],
      },
    ],
    tradeOffs: [
      {
        decision: 'Separate Next.js Staff Portal & Expo Patient App over one shared UI',
        alternative: 'Single universal React Native Web app for both patients and staff',
        rationale:
          'Clinical workflows need dense desktop tables, keyboard speed, SSR nonce CSP, and IndexedDB Web Crypto vaults, while patients need a lightweight, 5-language mobile-first app with zero staff attack surface.',
      },
      {
        decision: 'Online-only dispensing & appointment booking during Offline Mode',
        alternative: 'Full offline read-write on medications, labs, and clinic schedules',
        rationale:
          'Offline clinical encounters (Steps 1–4 + 116 e-TIC) and reception queue check-ins preserve care continuity during load-shedding while avoiding unsafe offline prescription conflicts or double-booked clinic capacity.',
      },
      {
        decision: 'Single-overload DROP + CREATE RPC migrations with trailing DEFAULT NULL params',
        alternative: 'PostgreSQL function overloading or separate v2 RPC names',
        rationale:
          'Prevented PostgREST/SQL overload ambiguity while keeping 100% backward compatibility across existing callers and automated contract test suites.',
      },
      {
        decision: 'Verify_jwt = false on Edge Functions with explicit Deno auth helpers',
        alternative: 'Relying solely on Supabase gateway JWT verification',
        rationale:
          'Allowed pre-login patient OTP PIN-reset functions alongside uniform active-profile, active-clinic, role-hierarchy, and Cache-Control: no-store enforcement inside Deno.',
      },
    ],
  },
  {
    slug: 'pharmacy-inventory-system',
    title: 'Pharmacy Inventory Management System',
    tagline: 'Relational Stock Control, Expiry Tracking & Dispensing Audit (Java & MySQL)',
    status: 'Template · Expanding Soon',
    period: 'Template Slot',
    role: 'Developer · Database & Application Design',
    category: 'Database & Backend',
    featured: false,
    isTemplate: true,
    summary:
      'Template project slot ready for full case study details: a Java and MySQL inventory management application focused on normalized relational schema design, batch expiry tracking, low-stock threshold alerts, and dispensing audit logs.',
    problem:
      '[Template — replace with your exact project brief] Manual stock ledgers make it difficult for small dispensaries to track batch expiry dates, reorder thresholds, and supplier deliveries without stockouts or wastage.',
    solution:
      '[Template — replace with your implementation details] Designed a normalized MySQL database paired with a structured Java application supporting CRUD stock operations, batch-level FEFO (First-Expired, First-Out) tracking, low-stock alerts, and transactional dispensing updates.',
    architectureHighlights: [
      'Normalized MySQL relational schema (products, batches, suppliers, stock_movements, dispensing_logs) with foreign-key integrity constraints.',
      'Java OOP service and DAO layer separating business validation from parameterized JDBC SQL queries.',
      'Batch expiry monitoring and automated reorder-level reporting views.',
    ],
    securityControls: [
      'Parameterized PreparedStatement queries to eliminate SQL injection vectors.',
      'Role-scoped operator authentication and audit trail logging for stock adjustments.',
      'Transactional stock deduction preventing negative inventory race conditions.',
    ],
    techStack: ['Java', 'MySQL', 'JDBC', 'SQL Schema Design', 'OOP'],
    metrics: [
      { value: 'Template', label: 'Slot Status', detail: 'Edit src/data/projects.ts to populate live metrics' },
      { value: 'MySQL', label: 'Relational Engine', detail: 'Normalized schema + FK constraints' },
      { value: 'FEFO', label: 'Inventory Policy', detail: 'Batch expiry & low-stock tracking' },
    ],
    links: [
      {
        label: 'GitHub Profile',
        href: 'https://github.com/edward-matlole-dev',
        external: true,
      },
    ],
    screenshots: [
      {
        title: 'Inventory Dashboard & Expiry Alerts',
        caption: 'Drop screenshots into /public/images/projects/ and reference them in src/data/projects.ts.',
        placeholderTag: 'Screenshot Slot · Add When Ready',
      },
    ],
    caseStudySections: [
      {
        id: 'template-overview',
        eyebrow: 'How To Fill This Template',
        title: 'Ready for Your Real Implementation Notes & Repo Link',
        summary:
          'Open src/data/projects.ts, find slug "pharmacy-inventory-system", set isTemplate: false, and replace these placeholder notes with your exact schema, screenshots, and GitHub link.',
        bullets: [
          'Document your exact ER diagram tables, primary/foreign keys, and stored procedures or triggers.',
          'Add concrete metrics (e.g., number of tables, test cases, batch queries, or sample inventory volume).',
          'Link your public GitHub repository and add UI screenshots to public/images/projects/.',
        ],
      },
    ],
    tradeOffs: [
      {
        decision: 'Parameterized JDBC DAO layer over raw concatenated SQL',
        alternative: 'Inline SQL string building inside UI controllers',
        rationale:
          'Keeps database access testable, maintainable, and resistant to SQL injection while remaining lightweight without heavy ORM overhead.',
      },
    ],
  },
  {
    slug: 'virtualbox-network-security-lab',
    title: 'VirtualBox Ethical Hacking & Network Lab',
    tagline: 'Segmented Multi-VM Network Topology, Packet Analysis & Defensive Hardening',
    status: 'Template · Expanding Soon',
    period: 'Template Slot',
    role: 'Security & Network Lab Engineer',
    category: 'Security & Networking',
    featured: false,
    isTemplate: true,
    summary:
      'Template project slot ready for your hands-on lab write-ups: an isolated VirtualBox virtual network designed to practice CompTIA Network+ (N10-009) subnetting, firewall rules, Wireshark packet inspection, and ethical vulnerability assessment.',
    problem:
      '[Template — replace with your lab objectives] Building real diagnostic skill in networking and cybersecurity requires hands-on traffic analysis, firewall misconfiguration testing, and controlled vulnerability scanning without touching production networks.',
    solution:
      '[Template — replace with your exact VM topology] Provisioned an isolated multi-VM VirtualBox environment (internal/host-only subnets, Linux server targets, security analysis workstation) to test routing, DNS/DHCP troubleshooting, Wireshark packet captures, Nmap service enumeration, and defensive hardening.',
    architectureHighlights: [
      'Isolated VirtualBox internal network segments preventing lab traffic from leaking onto host/LAN interfaces.',
      'Multi-host VM topology supporting subnetting, static routing, firewall rule verification, and log analysis.',
      'Repeatable VM snapshot workflow for clean before/after defensive hardening comparisons.',
    ],
    securityControls: [
      'Strict host-only / internal-network isolation so all offensive testing remains 100% authorized and sandboxed.',
      'SSH key-based authentication, UFW/iptables firewall rule verification, and minimal exposed service attack surface.',
      'Packet-level verification in Wireshark confirming TLS encryption and blocked unauthorized ports.',
    ],
    techStack: ['VirtualBox', 'Linux', 'Wireshark', 'Nmap', 'TCP/IP & Subnetting', 'Firewalls (UFW / iptables)'],
    metrics: [
      { value: 'Template', label: 'Slot Status', detail: 'Edit src/data/projects.ts to add lab write-ups' },
      { value: 'N10-009', label: 'Aligned Track', detail: 'CompTIA Network+ & A+ hands-on prep' },
      { value: '100%', label: 'Isolated Sandbox', detail: 'Internal virtual subnets & VM snapshots' },
    ],
    links: [
      {
        label: 'GitHub Profile',
        href: 'https://github.com/edward-matlole-dev',
        external: true,
      },
    ],
    screenshots: [
      {
        title: 'VirtualBox Subnet Topology & Wireshark Capture',
        caption: 'Add topology diagrams and annotated packet captures to /public/images/projects/ as you complete each lab.',
        placeholderTag: 'Lab Topology Slot · Add When Ready',
      },
    ],
    caseStudySections: [
      {
        id: 'lab-template-guide',
        eyebrow: 'How To Fill This Template',
        title: 'Document Your Top 3 Hands-On Network & Security Labs',
        summary:
          'As you complete CompTIA A+ and Network+ (N10-009) labs, update this entry in src/data/projects.ts with real topologies, troubleshooting playbooks, and remediation findings.',
        bullets: [
          'Lab 1 idea: Multi-subnet routing, DHCP/DNS fault injection, and systematic OSI-layer troubleshooting.',
          'Lab 2 idea: Port/service discovery with Nmap, packet inspection in Wireshark, and closing exposed services with UFW.',
          'Lab 3 idea: Hardening a Linux web/database VM (SSH keys, fail2ban, least-privilege permissions, log review).',
        ],
      },
    ],
    tradeOffs: [
      {
        decision: 'Isolated VirtualBox internal networks with snapshots over cloud VMs',
        alternative: 'Paid cloud lab instances',
        rationale:
          'Zero ongoing cloud cost, instant snapshot rollback after configuration experiments, and complete containment for security testing.',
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
