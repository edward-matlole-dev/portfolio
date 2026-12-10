import type { Metadata } from 'next'
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google'
import { Footer } from '@/components/Footer'
import { MonochromeBackdrop } from '@/components/MonochromeBackdrop'
import { Navbar } from '@/components/Navbar'
import { ThemeProvider } from '@/components/ThemeProvider'
import { PROFILE } from '@/data/profile'
import './globals.css'

const displayFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display-face',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
})

const sansFont = Inter({
  subsets: ['latin'],
  variable: '--font-sans-face',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono-face',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '') ||
  'https://edward-matlole-dev.github.io/portfolio'

const SITE_TITLE = `${PROFILE.name} — Security, Network & Full-Stack Systems Portfolio`
const SITE_DESCRIPTION =
  'Portfolio of Matlole Edward Rabopape — BSc IT graduate in Johannesburg, South Africa building offline-first full-stack systems, RLS-hardened PostgreSQL backends, Java/MySQL applications, and isolated VirtualBox security labs. Featuring SA Health+.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s · ${PROFILE.shortName}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: `${PROFILE.shortName} Portfolio`,
  authors: [{ name: PROFILE.name, url: PROFILE.githubUrl }],
  creator: PROFILE.name,
  alternates: {
    canonical: '/',
  },
  keywords: [
    'Matlole Edward Rabopape',
    'SA Health+',
    'Pharmacy Inventory Management System',
    'VirtualBox Security Lab',
    'Full-Stack Systems Engineer',
    'PostgreSQL RLS',
    'Next.js',
    'Expo React Native',
    'CompTIA Network+',
    'South Africa IT Graduate',
    'Cyber Security',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_ZA',
    url: '/',
    siteName: `${PROFILE.name} · Portfolio`,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — Security, Network & Full-Stack Systems Portfolio`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('mer-portfolio-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (saved === 'dark' || (!saved && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <MonochromeBackdrop />
          <Navbar />
          <div id="main-content" className="relative z-10 flex-1">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
