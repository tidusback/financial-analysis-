import { redirect } from 'next/navigation'
import { requireRole } from '@/lib/auth/session'
import { createClient } from '@/lib/supabase/server'
import { AdminShell } from '@/components/shared/layout/AdminShell'
import { ROUTES } from '@/lib/constants/routes'
import { STAFF_ROLES } from '@/lib/constants/roles'
import type { NavItem } from '@/lib/types/app.types'

const ADMIN_NAV: NavItem[] = [
  { label: 'Overview',      href: ROUTES.admin,            icon: '📊', exact: true },
  { label: 'Users',         href: ROUTES.adminUsers,       icon: '👥' },
  { label: 'Tickets',       href: ROUTES.adminTickets,     icon: '🎫' },
  { label: 'Equipment',     href: ROUTES.adminMachines,    icon: '⚙️' },
  { label: 'Parts',         href: ROUTES.adminParts,       icon: '🔩' },
  { label: 'Orders',        href: ROUTES.adminOrders,      icon: '📦' },
  { label: 'Technicians',   href: ROUTES.adminTechnicians, icon: '🔧' },
  { label: 'Jobs',          href: ROUTES.adminJobs,        icon: '📋' },
  { label: 'Diagnosis',     href: ROUTES.adminDiagnosis,   icon: '🔍' },
  { label: 'Rewards',       href: ROUTES.adminRewards,     icon: '⭐' },
  { label: 'Partners',      href: ROUTES.adminPartners,    icon: '🏆' },
  { label: 'Analytics',     href: ROUTES.adminAnalytics,   icon: '📈' },
]

/**
 * Admin panel layout.
 * Accepts support_staff, admin, and super_admin roles.
 * Uses AdminShell for a visually distinct dark sidebar.
 */
export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const authUser = await requireRole(STAFF_ROLES)

  async function handleSignOut() {
    'use server'
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect(ROUTES.login)
  }

  return (
    <AdminShell
      profile={authUser.profile}
      navItems={ADMIN_NAV}
      onSignOut={handleSignOut}
    >
      {children}
    </AdminShell>
  )
}
