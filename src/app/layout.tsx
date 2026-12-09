import type { Metadata } from 'next'
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { ThemeProvider } from '@/components/ThemeProvider'
import { PROFILE } from '@/data/profile'
import './globals.css'

const sansFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans-face',
  display: 'swap',
})

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono-face',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: `${PROFILE.name} — Security, Network & Full-Stack Systems Portfolio`,
    template: `%s · ${PROFILE.shortName}`,
  },
  description:
    'Portfolio of Matlole Edward Rabopape — BSc IT graduate in Johannesburg, South Africa building offline-first full-stack systems, RLS-hardened PostgreSQL backends, and secure network labs. Featuring SA Health+.',
  keywords: [
    'Matlole Edward Rabopape',
    'SA Health+',
    'Full-Stack Systems Engineer',
    'PostgreSQL RLS',
    'Next.js',
    'Expo React Native',
    'South Africa IT Graduate',
    'Cyber Security',
  ],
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
    <html lang="en" suppressHydrationWarning className={`${sansFont.variable} ${monoFont.variable}`}>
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
          <Navbar />
          <div id="main-content" className="flex-1">
            {children}
          </div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
