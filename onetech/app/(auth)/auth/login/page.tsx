import type { Metadata } from 'next'
import Link from 'next/link'
import { ROUTES } from '@/lib/constants/routes'
import { requireGuest } from '@/lib/auth/session'

export const metadata: Metadata = { title: 'Log in' }

/**
 * Login page — placeholder for Phase 2 auth implementation.
 * requireGuest() redirects already-logged-in users to their home route.
 */
export default async function LoginPage() {
  await requireGuest()

  return (
    <div className="mx-auto w-full max-w-sm space-y-6">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
        <p className="text-sm text-muted-foreground">
          Log in to your ONETECH account
        </p>
      </div>

      <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
        <div className="flex min-h-[200px] items-center justify-center">
          <p className="text-sm text-muted-foreground">
            Login form — implemented in Phase 2
          </p>
        </div>
      </div>

      <p className="text-center text-sm text-muted-foreground">
        No account?{' '}
        <Link
          href={ROUTES.register}
          className="font-medium text-primary hover:underline"
        >
          Create one
        </Link>
      </p>
    </div>
  )
}
