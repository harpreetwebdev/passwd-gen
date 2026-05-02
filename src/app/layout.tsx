import type { Metadata, Viewport } from 'next'
import { JetBrains_Mono, Outfit } from 'next/font/google'
import { ThemeProvider } from '@/context/ThemeContext'
import JsonLd from '@/components/JsonLd'
import './globals.css'

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
})

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  display: 'swap',
})

// ── Viewport ────────────────────────────────────────────────────────────────
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: dark)',  color: '#0a0a0f' },
    { media: '(prefers-color-scheme: light)', color: '#f0f2f8' },
  ],
}

// ── Metadata ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {

  // Core
  title: {
    default:  'Password Generator — Free, Secure & Strong Passwords',
    template: '%s | PASSWD.GEN — Password Generator',
  },
  description:
    'Generate strong, secure passwords instantly with our free Password Generator. ' +
    'Cryptographically secure using Web Crypto API, 100% client-side. No data stored, ' +
    'no tracking. Includes strength checker, passphrase generator & bulk generator.',

  // Keywords
  keywords: [
    'password generator',
    'random password generator',
    'secure password generator',
    'strong password generator',
    'free password generator',
    'online password generator',
    'password creator',
    'password maker',
    'strong password creator',
    'cryptographic password generator',
    'passphrase generator',
    'password strength checker',
    'password security tool',
    'generate strong passwords',
    'password entropy calculator',
    'bulk password generator',
    'no tracking password generator',
    'client side password generator',
    'web crypto password generator',
    'best password generator',
  ],

  // Authorship
  authors:   [{ name: 'PASSWD.GEN', url: 'https://yourdomain.com' }],
  creator:   'PASSWD.GEN',
  publisher: 'PASSWD.GEN',
  category:  'Security Tools',

  // Canonical & alternate
  metadataBase: new URL('https://yourdomain.com'),
  alternates: {
    canonical: '/',
    languages: { 'en-US': '/', 'en-GB': '/' },
  },

  // Robots — allow full indexing
  robots: {
    index:  true,
    follow: true,
    nocache: false,
    googleBot: {
      index:             true,
      follow:            true,
      noimageindex:      false,
      'max-video-preview':  -1,
      'max-image-preview':  'large',
      'max-snippet':        -1,
    },
  },

  // Open Graph
  openGraph: {
    type:        'website',
    locale:      'en_US',
    url:         'https://yourdomain.com',
    siteName:    'PASSWD.GEN — Password Generator',
    title:       'Password Generator — Free, Secure & Strong Passwords',
    description:
      'Generate strong, secure passwords instantly. Cryptographically secure, ' +
      '100% client-side. Includes passphrase generator, strength checker & bulk export. ' +
      'No data stored. No tracking. Free forever.',
    images: [
      {
        url:    '/og-image.png',
        width:   1200,
        height:  630,
        alt:    'PASSWD.GEN — Free Secure Password Generator',
        type:   'image/png',
      },
      {
        url:    '/og-image-square.png',
        width:   600,
        height:  600,
        alt:    'PASSWD.GEN — Free Secure Password Generator',
        type:   'image/png',
      },
    ],
  },

  // Twitter / X
  twitter: {
    card:        'summary_large_image',
    site:        '@yourhandle',
    creator:     '@yourhandle',
    title:       'Password Generator — Free, Secure & Strong Passwords',
    description:
      'Generate strong passwords instantly. Cryptographically secure, 100% client-side. ' +
      'No tracking. Includes passphrase generator & strength checker. Free forever.',
    images: {
      url: '/og-image.png',
      alt: 'PASSWD.GEN — Free Secure Password Generator',
    },
  },

  // App / PWA
  applicationName: 'PASSWD.GEN',
  appleWebApp: {
    capable:        true,
    title:          'Password Generator',
    statusBarStyle: 'black-translucent',
  },
  formatDetection: {
    telephone: false,
    date:      false,
    email:     false,
  },

  // Verification — replace with your actual codes
  verification: {
    google: 'YOUR_GOOGLE_SEARCH_CONSOLE_CODE',
    yandex: 'YOUR_YANDEX_CODE',
    yahoo:  'YOUR_YAHOO_CODE',
    other:  { 'msvalidate.01': 'YOUR_BING_WEBMASTER_CODE' },
  },

  // Classification
  classification: 'Security, Utilities, Developer Tools',
  referrer:       'origin-when-cross-origin',
}

// Runs synchronously before paint — prevents flash of wrong theme
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t)t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jetbrainsMono.variable} ${outfit.variable}`} suppressHydrationWarning>
      <head>
        {/* Anti-FOUC: set theme before first paint */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />

        {/* Security meta tags */}
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta httpEquiv="X-Frame-Options" content="DENY" />
        <meta httpEquiv="Referrer-Policy" content="strict-origin-when-cross-origin" />
        <meta httpEquiv="Permissions-Policy" content="camera=(), microphone=(), geolocation=(), payment=()" />

        {/* Geographic targeting */}
        <meta name="geo.region" content="US" />
        <meta name="geo.placename" content="United States" />
        <meta name="language" content="English" />
        <meta name="target" content="all" />
        <meta name="audience" content="all" />
        <meta name="coverage" content="Worldwide" />
        <meta name="distribution" content="Global" />
        <meta name="rating" content="General" />
        <meta name="revisit-after" content="7 days" />

        {/* Microsoft / Windows */}
        <meta name="msapplication-TileColor" content="#0a0a0f" />
        <meta name="msapplication-TileImage" content="/icon-192.png" />
        <meta name="msapplication-config" content="/browserconfig.xml" />

        {/* Favicon set */}
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.webmanifest" />

        {/* DNS prefetch for Google Fonts (next/font handles preconnect automatically) */}
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.gstatic.com" />
      </head>
      <body className="bg-background min-h-screen antialiased">
        <JsonLd />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
