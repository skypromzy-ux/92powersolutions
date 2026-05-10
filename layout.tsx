import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '92 Power Solutions – Powering Your World. Securing Your Future.',
  description: 'Reliable solar solutions, electrical engineering, and security systems for homes, businesses, and industries. Based in Abuja, Nigeria.',
  keywords: 'solar installation Abuja, inverter solution Nigeria, CCTV installation Abuja, electric fence Abuja, fire alarm system, electrical installation Nigeria, 92 power solutions',
  authors: [{ name: '92 Power Solutions' }],
  openGraph: {
    title: '92 Power Solutions',
    description: 'Reliable solar solutions and electrical services for homes, businesses, and industries.',
    type: 'website',
    locale: 'en_NG',
  },
  robots: 'index, follow',
}

export const viewport: Viewport = {
  themeColor: '#0a1628',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,400&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
