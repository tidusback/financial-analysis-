import type { Metadata } from 'next'
import { requireRole } from '@/lib/auth/session'
import { CUSTOMER_ROLES } from '@/lib/constants/roles'

export const metadata: Metadata = { title: 'Dashboard' }

/**
 * Customer dashboard overview.
 * Phase 2 will populate this with machine count, open tickets, and rewards summary.
 */
export default async function CustomerDashboardPage() {
  const authUser = await requireRole(CUSTOMER_ROLES)

  const displayName =
    authUser.profile.display_name ??
    authUser.profile.full_name?.split(' ')[0] ??
    'there'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Welcome back, {displayName}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {authUser.profile.company_name
            ? `${authUser.profile.company_name} · `
            : ''}
          ONETECH Customer Portal
        </p>
      </div>

      {/* Placeholder cards — populated in Phase 2 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PLACEHOLDER_STATS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-border bg-card p-5 space-y-1"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {stat.label}
            </p>
            <p className="text-2xl font-bold text-foreground">—</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-dashed border-border bg-muted/30 p-8 text-center">
        <p className="text-sm text-muted-foreground">
          Dashboard widgets are implemented in Phase 2.
        </p>
      </div>
    </div>
  )
}

const PLACEHOLDER_STATS = [
  { label: 'Registered Equipment' },
  { label: 'Open Tickets' },
  { label: 'Pending Orders' },
  { label: 'Reward Points' },
]
