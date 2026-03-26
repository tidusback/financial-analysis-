import { redirect } from 'next/navigation'
import { requireRole } from '@/lib/auth/session'
import { createClient } from '@/lib/supabase/server'
import { DashboardShell } from '@/components/shared/layout/DashboardShell'
import { ROUTES } from '@/lib/constants/routes'
import { TECHNICIAN_ROLES } from '@/lib/constants/roles'
import type { NavItem } from '@/lib/types/app.types'

const TECHNICIAN_NAV: NavItem[] = [
  { label: 'Dashboard',  href: ROUTES.techDashboard, icon: '🏠', exact: true },
  { label: 'My Jobs',    href: ROUTES.techJobs,      icon: '🔧' },
  { label: 'Leads',      href: ROUTES.techLeads,     icon: '📋' },
  { label: 'Earnings',   href: ROUTES.techEarnings,  icon: '💰' },
  { label: 'Profile',    href: ROUTES.techProfile,   icon: '👤' },
]

/**
 * Technician dashboard layout.
 * Accepts both affiliate_technician and certified_technician roles.
 */
export default async function TechnicianLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const authUser = await requireRole(TECHNICIAN_ROLES)

  async function handleSignOut() {
    'use server'
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect(ROUTES.login)
  }

  return (
    <DashboardShell
      profile={authUser.profile}
      navItems={TECHNICIAN_NAV}
      onSignOut={handleSignOut}
    >
      {children}
    </DashboardShell>
  )
}
