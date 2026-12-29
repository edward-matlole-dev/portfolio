export type CredentialStatusVariant = 'completed' | 'active' | 'provisional' | 'planned' | 'award'

export type CredentialCard = {
  id: string
  category: 'Qualification' | 'Programme' | 'Digital Badge' | 'Award' | 'Certification Roadmap'
  title: string
  issuer: string
  meta: string
  status: string
  variant: CredentialStatusVariant
  details: string[]
  featured?: boolean
}

export const CREDENTIALS: readonly CredentialCard[] = [
  {
    id: 'richfield-bsc-it',
    category: 'Qualification',
    title: 'Bachelor of Science in Information Technology (NQF Level 7, Emerging Technologies)',
    issuer: 'Richfield Graduate Institute of Technology · Newtown Campus',
    meta: '395 Credits · 64.17% Overall Average',
    status: 'Final Module In Progress',
    variant: 'active',
    featured: true,
    details: [
      'Completing final module (Work Integrated Learning 700) ahead of official Letter of Completion.',
      'Distinctions (75%+): IT Project 700 (SA Health+, 87%), Cyber Security 700 (81%), Programming 512 (78%), Information Systems 622 (77%), Mobile App Development 700 (75%), Mathematics 512 (75%).',
    ],
  },
  {
    id: 'eduvos-bsc-hons',
    category: 'Qualification',
    title: 'BSc Honours in IT: Security and Network Engineering (NQF Level 8)',
    issuer: 'Eduvos · Midrand Campus',
    meta: '2027 Intake',
    status: 'Provisionally Accepted',
    variant: 'provisional',
    details: [
      'Focusing on advanced network architecture, cybersecurity, and practical defence, building on lab work with Kali Linux, pfSense, and Metasploitable.',
    ],
  },
  {
    id: 'fnb-app-academy',
    category: 'Programme',
    title: 'FNB App Academy: Future Digital Skills Programme',
    issuer: 'First National Bank · In partnership with University of Johannesburg',
    meta: 'Completed September 2026',
    status: 'Completed',
    variant: 'completed',
    details: [
      'Industry-aligned software and digital skills training delivered in partnership with the University of Johannesburg.',
    ],
  },
  {
    id: 'aws-academy-data-engineering',
    category: 'Digital Badge',
    title: 'AWS Academy: Data Engineering',
    issuer: 'AWS Academy',
    meta: 'Verified Digital Badge',
    status: 'Completed',
    variant: 'completed',
    details: [
      'Completed cloud data pipeline, storage, and analytical engineering fundamentals through AWS Academy.',
    ],
  },
  {
    id: 'cisco-data-science-python',
    category: 'Digital Badge',
    title: 'Cisco: Data Science Essentials with Python',
    issuer: 'Cisco Networking Academy',
    meta: 'Verified Digital Badge',
    status: 'Completed',
    variant: 'completed',
    details: [
      'Completed foundational Python data workflows, cleaning, and analytical exploration through Cisco.',
    ],
  },
  {
    id: 'buhler-bursary',
    category: 'Award',
    title: 'Bühler Group Bursary & Mentorship Programme',
    issuer: 'Bühler Group · South Africa',
    meta: '3-Year Undergraduate Bursary Recipient',
    status: 'Awarded',
    variant: 'award',
    details: [
      'Selected for a 3-year undergraduate bursary paired with technical mentoring and hands-on IT vacation work exposure.',
    ],
  },
  {
    id: 'comptia-roadmap',
    category: 'Certification Roadmap',
    title: 'CompTIA A+ & CompTIA Network+ (N10-009)',
    issuer: 'CompTIA Certification Track',
    meta: 'Targeted for 2027',
    status: 'Planned',
    variant: 'planned',
    details: [
      'Active self-directed preparation supported by segmented Oracle VirtualBox multi-subnet labs, pfSense routing, and Wireshark packet analysis.',
    ],
  },
] as const
