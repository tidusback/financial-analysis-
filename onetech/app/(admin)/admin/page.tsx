import type { Metadata } from 'next'
import { requireRole } from '@/lib/auth/session'
import { STAFF_ROLES } from '@/lib/constants/roles'
import { ROLE_LABELS } from '@/lib/auth/roles'

export const metadata: Metadata = { title: 'Admin Overview' }

export default async function AdminDashboardPage() {
  const authUser = await requireRole(STAFF_ROLES)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Admin Overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {ROLE_LABELS[authUser.role]} &mdash; ONETECH Admin Panel
        </p>
      </div>

      {/* KPI tiles — populated in Phase 6 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PLACEHOLDER_KPIS.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-lg border border-border bg-white p-5 shadow-sm space-y-1"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {kpi.label}
            </p>
            <p className="text-2xl font-bold text-foreground">—</p>
          </div>
        ))}
      </div>

      <div className="rounded-lg border border-dashed border-border bg-muted/30 p-8 text-center">
        <p className="text-sm text-muted-foreground">
          KPI dashboard and analytics are implemented in Phase 6.
        </p>
      </div>
    </div>
  )
}

const PLACEHOLDER_KPIS = [
  { label: 'Open Tickets' },
  { label: 'Pending Orders' },
  { label: 'Active Jobs' },
  { label: 'New Registrations' },
]
