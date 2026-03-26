import type { Metadata } from 'next'
import { requireRole } from '@/lib/auth/session'
import { TECHNICIAN_ROLES } from '@/lib/constants/roles'

export const metadata: Metadata = { title: 'Technician Dashboard' }

export default async function TechnicianDashboardPage() {
  const authUser = await requireRole(TECHNICIAN_ROLES)

  const displayName =
    authUser.profile.display_name ??
    authUser.profile.full_name?.split(' ')[0] ??
    'Technician'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Welcome, {displayName}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Technician Portal &mdash; {authUser.role === 'certified_technician' ? 'Certified' : 'Affiliate'} Technician
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
          Technician dashboard widgets are implemented in Phase 4.
        </p>
      </div>
    </div>
  )
}

const PLACEHOLDER_STATS = [
  { label: 'Active Jobs' },
  { label: 'Completed This Month' },
  { label: 'Points Balance' },
]
