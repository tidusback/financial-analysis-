import type { Metadata } from 'next'
import Link from 'next/link'
import { ROUTES } from '@/lib/constants/routes'

export const metadata: Metadata = { title: 'Verify your email' }

export default function VerifyPage() {
  return (
    <div className="mx-auto w-full max-w-sm space-y-6 text-center">
      <div className="space-y-2">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
          <span className="text-2xl" aria-hidden>📧</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Check your email</h1>
        <p className="text-sm text-muted-foreground">
          We sent a verification link to your email address.
          Click the link to activate your account.
        </p>
      </div>

      <div className="rounded-lg border border-border bg-card p-6 text-left space-y-3">
        <p className="text-sm font-medium">Didn&apos;t receive it?</p>
        <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
          <li>Check your spam or junk folder</li>
          <li>Make sure you entered the correct email</li>
          <li>Allow a few minutes for delivery</li>
        </ul>
      </div>

      <Link
        href={ROUTES.login}
        className="inline-block text-sm font-medium text-primary hover:underline"
      >
        Back to log in
      </Link>
    </div>
  )
}
