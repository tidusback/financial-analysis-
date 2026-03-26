import { redirect } from 'next/navigation'
import { requireRole } from '@/lib/auth/session'
import { createClient } from '@/lib/supabase/server'
import { DashboardShell } from '@/components/shared/layout/DashboardShell'
import { ROUTES } from '@/lib/constants/routes'
import { CUSTOMER_ROLES } from '@/lib/constants/roles'
import type { NavItem } from '@/lib/types/app.types'

const CUSTOMER_NAV: NavItem[] = [
  { label: 'Dashboard',   href: ROUTES.dashboard,   icon: '🏠', exact: true },
  { label: 'My Equipment', href: ROUTES.machines,   icon: '⚙️' },
  { label: 'Get Support',  href: ROUTES.diagnose,   icon: '🔍' },
  { label: 'Tickets',      href: ROUTES.tickets,    icon: '🎫' },
  { label: 'Spare Parts',  href: ROUTES.parts,      icon: '🛒' },
  { label: 'Orders',       href: ROUTES.orders,     icon: '📦' },
  { label: 'Rewards',      href: ROUTES.rewards,    icon: '⭐' },
  { label: 'Partner',      href: ROUTES.partner,    icon: '🏆' },
]

/**
 * Customer dashboard layout.
 *
 * Validates the session and role on every render.
 * Renders the DashboardShell with customer navigation.
 * Sign-out handled server-side via Server Action.
 */
export default async function CustomerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const authUser = await requireRole(CUSTOMER_ROLES)

  async function handleSignOut() {
    'use server'
    const supabase = await createClient()
    await supabase.auth.signOut()
    redirect(ROUTES.login)
  }

  return (
    <DashboardShell
      profile={authUser.profile}
      navItems={CUSTOMER_NAV}
      onSignOut={handleSignOut}
    >
      {children}
    </DashboardShell>
  )
}
