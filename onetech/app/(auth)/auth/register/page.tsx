import type { Metadata } from 'next'
import Link from 'next/link'
import { ROUTES } from '@/lib/constants/routes'
import { requireGuest } from '@/lib/auth/session'

export const metadata: Metadata = { title: 'Create account' }

export default async function RegisterPage() {
  await requireGuest()

  return (
    <div className="mx-auto w-full max-w-sm space-y-6">
      <div className="space-y-1 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Create your account</h1>
        <p className="text-sm text-muted-foreground">
          Register to manage your equipment and get support
        </p>
      </div>

      <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
        <div className="flex min-h-[200px] items-center justify-center">
          <p className="text-sm text-muted-foreground">
            Registration form — implemented in Phase 2
          </p>
        </div>
      </div>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link
          href={ROUTES.login}
          className="font-medium text-primary hover:underline"
        >
          Log in
        </Link>
      </p>
    </div>
  )
}
