import type { Metadata } from 'next'
import { IBM_Plex_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const ibmPlexMono = IBM_Plex_Mono({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono"
});

const siteTitle = 'Otto Salvador - Entrepreneur & Product Leader'
const siteDescription =
  'Catholic entrepreneur and product leader committed to building technology that serves people and the common good.'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ottosalvador.com'),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'Otto Salvador',
    title: siteTitle,
    description: siteDescription,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Otto Salvador' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/og-image.jpg'],
  },
  other: {
    'business-profile-verification': 'zZwe2HBdHPPw_uNUTVekBtsKD21fP3dq4LO8FA_N4eE',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${ibmPlexMono.variable} font-mono antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
