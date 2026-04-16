import { Inter } from 'next/font/google'
import './globals.css'

// Load Inter with display:swap to avoid FOIT and minimise CLS
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  // Only load weights we actually use → smaller bundle
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata = {
  title: 'Free 5-Min Loom Audit | Fix Your SaaS Performance & UX',
  description:
    'Get a free 5-minute Loom video audit of your SaaS website. We pinpoint performance issues, UX problems, and give you actionable fixes — delivered in 24 hours.',
  keywords: [
    'SaaS audit',
    'website performance audit',
    'UX audit',
    'Loom audit',
    'Core Web Vitals',
    'conversion optimisation',
  ],
  openGraph: {
    title: 'Free 5-Min Loom Audit for Your SaaS Website',
    description:
      'Submit your URL. We audit performance + UX and send you a 5-min Loom video within 24h. Free, no strings attached.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free 5-Min Loom Audit | SaaS Performance & UX',
    description: 'Submit your URL. Get a free Loom audit in 24h.',
  },
  robots: {
    index: true,
    follow: true,
  },
  // Prevent phone-number auto-detection on iOS
  other: {
    'format-detection': 'telephone=no',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  )
}