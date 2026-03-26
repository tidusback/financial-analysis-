import Link from 'next/link'
import { ROUTES } from '@/lib/constants/routes'

/**
 * Auth layout — centered card, minimal chrome.
 * All auth pages (login, register, verify, reset) share this shell.
 * No navigation — reduce distraction during auth flows.
 */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 px-4 py-12">
      {/* Logo */}
      <Link
        href={ROUTES.home}
        className="mb-8 flex items-center gap-2 text-primary"
        aria-label="Back to home"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
          <span className="text-xs font-bold text-primary-foreground">TRX</span>
        </div>
        <div>
          <span className="block font-bold tracking-tight">ONETECH</span>
          <span className="block text-[10px] text-muted-foreground">
            Trivelox Trading Inc.
          </span>
        </div>
      </Link>

      {/* Card shell — children control their own width */}
      <div className="w-full">{children}</div>

      {/* Footer */}
      <p className="mt-8 text-center text-xs text-muted-foreground">
        &copy; {new Date().getFullYear()} Trivelox Trading Inc. All rights reserved.
      </p>
    </div>
  )
}
