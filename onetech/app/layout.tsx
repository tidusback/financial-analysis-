import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Providers } from './providers'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: {
    default: 'ONETECH | Trivelox Trading Inc.',
    template: '%s | ONETECH',
  },
  description:
    'Professional after-sales support platform for Trivelox Trading Inc. Equipment registration, diagnosis, support tickets, and spare parts.',
  keywords: ['Trivelox', 'after-sales support', 'equipment maintenance', 'spare parts'],
  robots: {
    index: true,
    follow: true,
  },
}

/**
 * Root layout — Server Component.
 *
 * Sets up:
 * - Font (Inter)
 * - Global metadata
 * - Client providers (toast, future auth listener)
 * - HTML/body shell
 *
 * Every route group gets its own layout.tsx on top of this.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="min-h-screen bg-background antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
