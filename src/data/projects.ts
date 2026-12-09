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
        label: 'Open Full-Screen Interactive Demo',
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
        'Click through all 6 real implemented workflows—Reception & Queue, 15-Category Clinical Encounter with live BMI & CRISIS alerts, Offline ES256/AES-256-GCM Sync Vault, Blind-Token Inter-Clinic Transfers, Cascading Geographic Analytics (<5 suppressed), and the 5-Language Patient Mobile App.',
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
          'Shared Province -> District -> Sub-district / Local Municipality -> Clinic filter bar driving Daily/Weekly/Monthly 116-indicator e-TIC registers and 5 disclosure-controlled (< 5 suppressed) management reports.',
        src: '/images/projects/sa-health-plus/geographic-analytics.png',
        placeholderTag: 'Staff Portal · /portal/analytics',
      },
      {
        title: 'Encrypted Offline Vault, 8-Hour ES256 Pass & Conflict Queue',
        caption:
          'Workstation ECDSA P-256 enrollment, PBKDF2 + AES-256-GCM IndexedDB vault lock/unlock, offline clinical capture, FIFO sync telemetry, and Senior Nurse peer conflict resolution.',
        src: '/images/projects/sa-health-plus/offline-vault-sync.png',
        placeholderTag: 'Staff Portal · /portal/offline',
      },
      {
        title: '5-Language Patient Mobile App & POPIA Consent Card',
        caption:
          'Expo SDK 58 app in English, isiZulu, Sesotho, isiXhosa, and Afrikaans featuring live room-call alerts, offline home clinic hours, and one-tap approval/revocation of inter-clinic file requests.',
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
    title: 'Pharmacy Inventory Management System (PIMS)',
    tagline: 'Relational Stock Control, Expiry Tracking & Dispensing Audit (Java & MySQL)',
    status: 'Completed Desktop System',
    period: 'BSc IT · Java & MySQL',
    role: 'Lead Developer · Database & Application Design',
    category: 'Database & Backend',
    featured: false,
    isTemplate: false,
    summary:
      'A standalone Java desktop inventory management system built in NetBeans and backed by a normalized MySQL database (pims_db) via JDBC—delivering role-aware operator authentication, batch expiry monitoring, low-stock alerts, supplier procurement records, dispensing logs, and portable runnable JAR packaging.',
    problem:
      'Small dispensaries and stockrooms that rely on manual stock books or disconnected spreadsheets struggle to track batch-level expiry dates, catch low-stock thresholds before stockouts occur, reconcile supplier deliveries, and maintain a reliable dispensing audit trail across multiple staff members.',
    solution:
      'Engineered a structured Java desktop application in NetBeans paired with a normalized relational MySQL schema (pims_db, modelled and administered in MySQL Workbench) over JDBC. The system enforces role-aware access, monitors medication stock and batch expiry dates with low-stock alerts, tracks supplier procurement and prescription dispensing logs, generates inventory reports, and compiles into a standalone runnable JAR for straightforward desktop deployment.',
    architectureHighlights: [
      'Relational MySQL schema (pims_db) modelled in MySQL Workbench with normalized tables and foreign-key constraints across medications, stock batches, suppliers, procurement records, dispensing logs, and operator accounts.',
      'Layered Java OOP desktop architecture built in NetBeans separating UI forms, business validation rules, and JDBC data-access logic.',
      'Dedicated batch expiry monitoring and low-stock threshold alerts supporting First-Expired, First-Out (FEFO) stock visibility and proactive restocking.',
      'End-to-end procurement and prescription dispensing workflows feeding structured inventory summary reports.',
      'Packaged as a self-contained runnable JAR archive so the client can be distributed and launched cleanly on desktop workstations with a Java runtime and MySQL connection.',
    ],
    securityControls: [
      'Role-aware operator authentication gating administrative inventory and user actions from routine dispensing operations.',
      'Parameterized JDBC PreparedStatement queries across data-access operations to prevent SQL injection.',
      'Database-level foreign-key integrity and transactional stock deductions preventing orphaned dispensing records or inconsistent negative balances.',
      'Structured prescription/dispensing logging creating an auditable record of stock deductions and supplier replenishments.',
    ],
    techStack: [
      'Java',
      'NetBeans IDE',
      'MySQL (pims_db)',
      'JDBC',
      'MySQL Workbench',
      'Runnable JAR Packaging',
      'SQL Schema Design',
      'OOP',
    ],
    metrics: [
      { value: 'Java + MySQL', label: 'Core Desktop Stack', detail: 'NetBeans · JDBC · MySQL Workbench' },
      { value: 'pims_db', label: 'Relational Schema', detail: 'Normalized FK-enforced tables' },
      { value: '6 Modules', label: 'Operational Coverage', detail: 'Auth · Stock · Expiry · Suppliers · Dispensing · Reports' },
      { value: 'FEFO', label: 'Expiry Awareness', detail: 'Batch expiry & low-stock alerts' },
      { value: 'JDBC', label: 'SQL Hardening', detail: 'Parameterized PreparedStatement queries' },
      { value: 'JAR', label: 'Portable Packaging', detail: 'Standalone runnable desktop archive' },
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
        title: 'pims_db Relational Schema & JDBC Data-Access Architecture',
        caption:
          'Architectural overview showing how NetBeans Java desktop modules communicate through a parameterized JDBC DAO layer into the normalized MySQL pims_db schema and build into a standalone runnable JAR.',
        src: '/images/projects/pims/pims-schema-architecture.svg',
        placeholderTag: 'Architecture · Java + MySQL (pims_db)',
      },
      {
        title: 'Medication Stock, Batch Expiry & Low-Stock Alert View',
        caption:
          'Conceptual desktop interface preview illustrating role-aware navigation, FEFO batch expiry monitoring, low-stock threshold alerts, supplier procurement records, and dispensing audit logging.',
        src: '/images/projects/pims/pims-inventory-alerts.svg',
        placeholderTag: 'Desktop UI · Stock & Expiry Control',
      },
    ],
    caseStudySections: [
      {
        id: 'pims-relational-schema',
        eyebrow: 'Database Engineering',
        title: 'Normalized MySQL Schema (pims_db) & Referential Integrity',
        summary:
          'Designed in MySQL Workbench to keep medication definitions, batch quantities, supplier deliveries, and dispensing events cleanly decoupled yet strictly linked by foreign keys.',
        bullets: [
          'Separates master medication catalog records from individual batch rows so multiple expiry dates and unit lots for the same medicine are tracked accurately without overwriting stock history.',
          'Connects supplier and procurement records directly to inbound stock movements, simplifying stock-take reconciliation and supplier traceability.',
          'Enforces primary/foreign keys and data types inside MySQL rather than relying solely on client-side form checks.',
        ],
      },
      {
        id: 'pims-stock-dispensing',
        eyebrow: 'Operational Workflows',
        title: 'Expiry Monitoring, Low-Stock Alerts & Dispensing Audit Trail',
        summary:
          'Covers the full stock lifecycle from supplier intake to patient dispensing while surfacing perishable and low-stock risks early.',
        bullets: [
          'Role-aware authentication controls access to inventory configuration, supplier intake, dispensing, and reporting views.',
          'Expiry monitoring highlights approaching batch expirations alongside low-stock alerts so operators prioritize near-expiry batches and reorder before stockouts.',
          'Prescription and dispensing logging records stock deductions alongside reporting views for periodic stock audits.',
        ],
      },
      {
        id: 'pims-netbeans-packaging',
        eyebrow: 'Application Delivery',
        title: 'NetBeans Layered Architecture, JDBC Layer & Runnable JAR',
        summary:
          'Structured for maintainability in NetBeans and straightforward desktop deployment without requiring heavy application servers.',
        bullets: [
          'Encapsulates MySQL JDBC connectivity and PreparedStatement SQL commands cleanly outside UI event handlers to reduce duplication and eliminate string-concatenated SQL.',
          'Compiles and bundles into a standalone runnable JAR file for predictable execution across desktop environments connected to MySQL.',
        ],
      },
    ],
    tradeOffs: [
      {
        decision: 'Parameterized JDBC DAO layer over heavy ORM frameworks (e.g. Hibernate)',
        alternative: 'Full JPA/Hibernate ORM stack with automatic schema generation',
        rationale:
          'Direct JDBC with PreparedStatement keeps SQL transparent, lightweight, easy to inspect alongside MySQL Workbench, and fast to package in a standalone runnable JAR.',
      },
      {
        decision: 'Normalized relational MySQL (pims_db) over flat-file or embedded storage',
        alternative: 'CSV/JSON local files or single-file desktop storage',
        rationale:
          'Enables foreign-key referential integrity, multi-table reporting queries across batches/suppliers/dispensing logs, and transactional updates that prevent stock drift.',
      },
      {
        decision: 'Standalone runnable JAR desktop client over cloud-only web deployment',
        alternative: 'Hosted multi-tier web application requiring continuous internet access',
        rationale:
          'Matches local dispensary workstation workflows where predictable desktop startup and local/LAN MySQL connectivity eliminate hosting overhead.',
      },
    ],
  },
  {
    slug: 'virtualbox-network-security-lab',
    title: 'VirtualBox Ethical Hacking & Network Lab',
    tagline: 'Segmented Multi-VM Topology, pfSense Firewalling, Packet Inspection & AppSec Testing',
    status: 'Active Lab',
    period: '2025 – Present',
    role: 'Security & Network Lab Engineer',
    category: 'Security & Networking',
    featured: false,
    isTemplate: false,
    summary:
      'An isolated multi-VM Oracle VirtualBox lab anchored by a pfSense virtual firewall/router, Kali Linux auditing workstation, hardened Ubuntu host, and intentionally vulnerable Metasploitable & DVWA targets—built to practice CompTIA Network+ (N10-009) segmentation, packet analysis, OWASP Top 10 testing, and defensive remediation safely.',
    problem:
      'Developing practical fluency in subnetting, firewall rule enforcement, packet analysis, and vulnerability assessment requires hands-on testing against real services and misconfigurations—which cannot be done safely on production or shared home/campus networks without strict containment.',
    solution:
      'Architected a fully isolated multi-VM environment inside Oracle VirtualBox using Internal Network and Host-Only adapters routed through a dedicated pfSense firewall/router. Traffic between the Kali Linux auditing workstation, hardened Ubuntu host, and vulnerable Metasploitable / DVWA targets is segmented, inspected with Wireshark and Nmap, exploited strictly within sandbox boundaries, and verified after firewall and host-level remediation.',
    architectureHighlights: [
      'Strict Oracle VirtualBox Internal Network and Host-Only segmentation keeps all scanning, exploitation, and test traffic completely contained away from the host machine and external LAN.',
      'pfSense virtual firewall/router enforces inter-VLAN and inter-subnet routing policies, stateful packet filtering, and controlled egress/ingress rules between lab zones.',
      'Kali Linux auditing node runs structured reconnaissance (Nmap), service/vulnerability enumeration, web application testing, and live packet capture (Wireshark).',
      'Hardened Ubuntu Server / Workstation acts as a realistic Linux service host for SSH configuration, local firewall validation, and system/auth log review.',
      'Metasploitable and DVWA (Damn Vulnerable Web Application) provide repeatable, intentionally vulnerable targets for practicing OWASP Top 10 discovery and verifying defensive fixes.',
    ],
    securityControls: [
      'Zero accidental traffic leakage: target VMs sit exclusively on VirtualBox Internal Networks behind pfSense with no bridged exposure to the host LAN.',
      'Explicit pfSense firewall rules restrict inter-subnet reachability by protocol and port, enabling before/after verification of least-privilege network segmentation.',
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
      { value: 'pfSense', label: 'Firewall & Routing', detail: 'Inter-subnet policies & traffic control' },
      { value: 'N10-009', label: 'CompTIA Alignment', detail: 'Network+ & A+ hands-on lab practice' },
      { value: 'OWASP', label: 'Web AppSec Scope', detail: 'SQLi, XSS & broken auth in DVWA' },
      { value: 'PCAP', label: 'Traffic Verification', detail: 'Wireshark & Nmap before/after checks' },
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
        title: 'Segmented VirtualBox Multi-VM Network Topology',
        caption:
          'Isolated VirtualBox topology diagram illustrating the pfSense firewall/router gateway, Audit Subnet (Kali Linux), Hardened Target Subnet (Ubuntu), and Vulnerable Practice Zone (Metasploitable & DVWA) with zero host LAN leakage.',
        src: '/images/projects/virtualbox-lab/network-topology.svg',
        placeholderTag: 'Topology · pfSense + VirtualBox Internal Networks',
      },
      {
        title: 'Reconnaissance, Packet Inspection & Firewall Remediation Loop',
        caption:
          'Four-stage hands-on workflow linking Nmap discovery, Wireshark packet inspection, controlled OWASP Top 10 testing on DVWA/Metasploitable, and verified pfSense/UFW hardening with VM snapshot rollback.',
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
          'Replicates enterprise-style zone separation on a single workstation using Oracle VirtualBox Internal Networks and a dedicated pfSense router/firewall.',
        bullets: [
          'Routes traffic between distinct virtual subnets (Auditing/LAN vs. Target/DMZ segments) through pfSense rather than placing all VMs on a flat bridged network.',
          'Provides hands-on practice configuring static addressing, subnet masks, default gateways, stateful firewall rules, and inter-subnet allow/deny policies aligned with CompTIA Network+ (N10-009).',
          'Maintains strict isolation from the host operating system and external Wi-Fi/LAN via Internal Network and Host-Only adapters.',
        ],
      },
      {
        id: 'lab-recon-packets',
        eyebrow: 'Traffic Analysis & Enumeration',
        title: 'Kali Linux Auditing with Nmap & Wireshark Packet Captures',
        summary:
          'Pairs active service discovery with packet-level inspection to verify exactly what crosses the wire before and after firewall rules change.',
        bullets: [
          'Uses Nmap from Kali Linux to identify open TCP/UDP ports, exposed service banners, and host reachability across pfSense firewall boundaries.',
          'Captures and filters live traffic in Wireshark to inspect TCP handshakes, cleartext vs. encrypted payloads, HTTP request/response flows, and dropped/rejected packets.',
          'Validates that closing a port or tightening a pfSense/UFW rule produces the expected network behavior at both the scanner and packet layers.',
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
          'Uses the Ubuntu Server/Workstation node to practice defensive configuration: tightening SSH access, reviewing authentication/service logs, and validating firewall policies.',
          'Leverages VirtualBox snapshots to reset targets cleanly after each experiment for repeatable testing.',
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
        alternative: 'Running recurring cloud-hosted VM instances',
        rationale:
          'Zero ongoing infrastructure cost, full offline availability for CompTIA A+/Network+ study, and instant snapshot rollback between hardening experiments.',
      },
      {
        decision: 'Pairing vulnerable targets (Metasploitable/DVWA) with a hardened Ubuntu node',
        alternative: 'Testing exclusively against pre-built vulnerable images',
        rationale:
          'Comparing vulnerable defaults against a manually configured Ubuntu server reinforces both offensive recognition and real-world Linux defensive administration.',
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
