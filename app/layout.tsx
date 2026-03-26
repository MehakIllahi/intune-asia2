import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeContext'

export const metadata: Metadata = {
  title: 'Intune Asia',
  description: 'Real-world fixes and deep dives on Microsoft Intune, Entra ID, Windows, and Azure.',
  metadataBase: new URL('https://intune.asia'),
  openGraph: {
    title: 'Intune Asia',
    description: 'Real-world fixes and deep dives on Microsoft Intune, Entra ID, Windows, and Azure.',
    url: 'https://intune.asia',
    siteName: 'Intune Asia',
    type: 'website',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}