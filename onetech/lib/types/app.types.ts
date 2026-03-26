/**
 * Application-level types.
 * These are derived types used across the app — not raw database types.
 * Raw database types live in lib/types/database.ts (auto-generated).
 */

// ── Roles ────────────────────────────────────────────────────────────────────

export type UserRole =
  | 'customer'
  | 'affiliate_technician'
  | 'certified_technician'
  | 'certified_partner'
  | 'support_staff'
  | 'admin'
  | 'super_admin'

export type PartnerTier = 'none' | 'bronze' | 'silver' | 'gold' | 'platinum'

export type TechnicianStatus =
  | 'pending_review'
  | 'under_review'
  | 'active'
  | 'suspended'
  | 'rejected'

// ── Profile ──────────────────────────────────────────────────────────────────

export interface Profile {
  id: string
  role: UserRole
  full_name: string | null
  display_name: string | null
  phone: string | null
  company_name: string | null
  company_type: string | null
  avatar_url: string | null
  is_active: boolean
  email_verified: boolean
  last_seen_at: string | null
  created_at: string
  updated_at: string
  deleted_at: string | null
}

/**
 * The resolved user — session + profile combined.
 * Used as the auth context throughout the app.
 */
export interface AuthUser {
  id: string
  email: string
  role: UserRole
  profile: Profile
}

// ── Server Action results ─────────────────────────────────────────────────────

/**
 * Standard return type for all Server Actions.
 * Always return this shape — never throw from a Server Action.
 */
export type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string }

// ── Navigation ───────────────────────────────────────────────────────────────

export interface NavItem {
  label: string
  href: string
  icon?: string
  exact?: boolean  // match exact path only (default false — prefix match)
}

// ── Pagination ───────────────────────────────────────────────────────────────

export interface PaginatedResult<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

export interface PaginationParams {
  page?: number
  pageSize?: number
}

// ── Tickets ──────────────────────────────────────────────────────────────────

export type TicketStatus =
  | 'open'
  | 'in_progress'
  | 'pending_customer'
  | 'pending_dispatch'
  | 'resolved'
  | 'closed'
  | 'escalated'

export type TicketPriority = 'low' | 'normal' | 'high' | 'urgent'

// ── Jobs ─────────────────────────────────────────────────────────────────────

export type JobStatus =
  | 'assigned'
  | 'accepted'
  | 'declined'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'disputed'

// ── Orders ───────────────────────────────────────────────────────────────────

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded'
