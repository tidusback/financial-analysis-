import type { UserRole } from '@/lib/types/app.types'

/**
 * Maps route prefixes to the roles that are allowed to access them.
 * Checked in order — first matching prefix wins.
 * Used by middleware.ts for route-level protection.
 */
export const ROLE_ROUTE_MAP: Record<string, UserRole[]> = {
  '/admin': ['admin', 'super_admin'],
  '/technician': ['affiliate_technician', 'certified_technician', 'admin', 'super_admin'],
  '/dashboard': [
    'customer',
    'certified_partner',
    'admin',
    'super_admin',
    // support_staff does NOT get a /dashboard — they go to /admin
  ],
}

/**
 * After login, redirect each role to their home route.
 */
export const ROLE_DEFAULT_ROUTE: Record<UserRole, string> = {
  customer: '/dashboard',
  certified_partner: '/dashboard',
  affiliate_technician: '/technician',
  certified_technician: '/technician',
  support_staff: '/admin',
  admin: '/admin',
  super_admin: '/admin',
}

/**
 * Staff-level roles that can access the admin panel.
 */
export const STAFF_ROLES: UserRole[] = ['support_staff', 'admin', 'super_admin']

/**
 * Technician roles (verified and unverified).
 */
export const TECHNICIAN_ROLES: UserRole[] = [
  'affiliate_technician',
  'certified_technician',
]

/**
 * Customer-facing roles (all customers regardless of tier).
 */
export const CUSTOMER_ROLES: UserRole[] = ['customer', 'certified_partner']
