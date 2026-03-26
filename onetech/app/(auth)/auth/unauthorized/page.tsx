import type { Metadata } from 'next'
import Link from 'next/link'
import { ROUTES } from '@/lib/constants/routes'

export const metadata: Metadata = { title: 'Access denied' }

export default function UnauthorizedPage() {
  return (
    <div className="mx-auto w-full max-w-sm space-y-6 text-center">
      <div className="space-y-2">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10">
          <span className="text-2xl" aria-hidden>🔒</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Access denied</h1>
        <p className="text-sm text-muted-foreground">
          You do not have permission to view this page.
          If you believe this is an error, please contact support.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <Link
          href={ROUTES.dashboard}
          className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Go to dashboard
        </Link>
        <Link
          href={ROUTES.contact}
          className="inline-flex h-9 items-center justify-center rounded-md border border-border px-4 text-sm font-medium text-foreground hover:bg-muted"
        >
          Contact support
        </Link>
      </div>
    </div>
  )
}
