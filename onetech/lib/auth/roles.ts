import type { UserRole } from '@/lib/types/app.types'
import { STAFF_ROLES, TECHNICIAN_ROLES, CUSTOMER_ROLES } from '@/lib/constants/roles'

/**
 * Role predicate helpers.
 * Use these instead of raw string comparisons across the codebase.
 */

export function isAdmin(role: UserRole): boolean {
  return role === 'admin' || role === 'super_admin'
}

export function isSuperAdmin(role: UserRole): boolean {
  return role === 'super_admin'
}

export function isStaff(role: UserRole): boolean {
  return STAFF_ROLES.includes(role)
}

export function isTechnician(role: UserRole): boolean {
  return TECHNICIAN_ROLES.includes(role)
}

export function isCustomer(role: UserRole): boolean {
  return CUSTOMER_ROLES.includes(role)
}

export function isCertifiedTechnician(role: UserRole): boolean {
  return role === 'certified_technician'
}

export function isCertifiedPartner(role: UserRole): boolean {
  return role === 'certified_partner'
}

/**
 * Checks if the given role is allowed.
 * Use in Server Actions to gate mutations.
 *
 * @throws never — returns false for unauthorized roles.
 * Callers should handle the false case and return an error ActionResult.
 */
export function hasRole(userRole: UserRole, allowedRoles: UserRole[]): boolean {
  return allowedRoles.includes(userRole)
}

/**
 * Human-readable label for each role.
 * Used in admin UI displays.
 */
export const ROLE_LABELS: Record<UserRole, string> = {
  customer: 'Customer',
  affiliate_technician: 'Affiliate Technician',
  certified_technician: 'Certified Technician',
  certified_partner: 'Certified Partner',
  support_staff: 'Support Staff',
  admin: 'Admin',
  super_admin: 'Super Admin',
}
