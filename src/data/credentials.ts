export type CredentialStatusVariant = 'completed' | 'active' | 'award'

export type CredentialItem = {
  id: string
  category: 'Award' | 'Programme' | 'Digital Badge' | 'Certification Track'
  title: string
  issuer: string
  meta: string
  status: string
  variant: CredentialStatusVariant
  summary: string
}

export const CREDENTIALS: readonly CredentialItem[] = [
  {
    id: 'buhler-bursary',
    category: 'Award',
    title: 'Bühler Group Bursary & Mentorship Programme',
    issuer: 'Bühler Group · South Africa',
    meta: '3-Year Undergraduate Bursary',
    status: 'Awarded',
    variant: 'award',
    summary:
      'Selected for a 3-year undergraduate bursary paired with technical mentoring and hands-on IT vacation work exposure.',
  },
  {
    id: 'fnb-app-academy',
    category: 'Programme',
    title: 'FNB App Academy: Future Digital Skills Programme',
    issuer: 'First National Bank · In partnership with University of Johannesburg',
    meta: 'September 2026',
    status: 'Completed',
    variant: 'completed',
    summary:
      'Industry-aligned software and digital skills training delivered in partnership with the University of Johannesburg.',
  },
  {
    id: 'aws-academy-data-engineering',
    category: 'Digital Badge',
    title: 'AWS Academy: Data Engineering',
    issuer: 'AWS Academy',
    meta: 'Verified Digital Badge',
    status: 'Completed',
    variant: 'completed',
    summary:
      'Completed cloud data pipeline, storage, and analytical engineering fundamentals through AWS Academy.',
  },
  {
    id: 'cisco-data-science-python',
    category: 'Digital Badge',
    title: 'Cisco: Data Science Essentials with Python',
    issuer: 'Cisco Networking Academy',
    meta: 'Verified Digital Badge',
    status: 'Completed',
    variant: 'completed',
    summary:
      'Completed foundational Python data workflows, cleaning, and analytical exploration through Cisco.',
  },
  {
    id: 'comptia-roadmap',
    category: 'Certification Track',
    title: 'CompTIA A+ & CompTIA Network+ (N10-009)',
    issuer: 'CompTIA',
    meta: 'Targeted for 2027',
    status: 'In Progress',
    variant: 'active',
    summary:
      'Active self-directed preparation supported by segmented Oracle VirtualBox multi-subnet labs, pfSense routing, and Wireshark packet analysis.',
  },
] as const
