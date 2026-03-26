/**
 * All application routes defined as constants.
 * Never use raw strings for navigation — always reference this file.
 * Renaming a route is one edit in one place.
 */
export const ROUTES = {
  // ── Public ──────────────────────────────────────────────────
  home: '/',
  about: '/about',
  services: '/services',
  products: '/products',
  product: (slug: string) => `/products/${slug}`,
  contact: '/contact',
  partners: '/partners',
  technicianApply: '/technician-apply',

  // ── Auth ────────────────────────────────────────────────────
  login: '/auth/login',
  register: '/auth/register',
  verify: '/auth/verify',
  callback: '/auth/callback',
  resetPassword: '/auth/reset-password',
  updatePassword: '/auth/update-password',
  unauthorized: '/auth/unauthorized',

  // ── Customer Dashboard ───────────────────────────────────────
  dashboard: '/dashboard',

  machines: '/dashboard/machines',
  machineRegister: '/dashboard/machines/register',
  machine: (id: string) => `/dashboard/machines/${id}`,
  machineEdit: (id: string) => `/dashboard/machines/${id}/edit`,

  diagnose: '/dashboard/diagnose',
  diagnoseSession: (sessionId: string) => `/dashboard/diagnose/${sessionId}`,
  diagnoseResult: (sessionId: string) => `/dashboard/diagnose/${sessionId}/result`,

  tickets: '/dashboard/tickets',
  ticketNew: '/dashboard/tickets/new',
  ticket: (id: string) => `/dashboard/tickets/${id}`,

  parts: '/dashboard/parts',
  part: (sku: string) => `/dashboard/parts/${sku}`,

  orders: '/dashboard/orders',
  order: (id: string) => `/dashboard/orders/${id}`,

  rewards: '/dashboard/rewards',
  rewardRedeem: (id: string) => `/dashboard/rewards/redeem/${id}`,

  partner: '/dashboard/partner',
  customerProfile: '/dashboard/profile',
  customerNotifications: '/dashboard/notifications',

  // ── Technician ───────────────────────────────────────────────
  techDashboard: '/technician',
  techApply: '/technician/apply',
  techApplyPending: '/technician/apply/pending',

  techJobs: '/technician/jobs',
  techJob: (id: string) => `/technician/jobs/${id}`,
  techJobComplete: (id: string) => `/technician/jobs/${id}/complete`,

  techLeads: '/technician/leads',
  techEarnings: '/technician/earnings',
  techProfile: '/technician/profile',
  techNotifications: '/technician/notifications',

  // ── Admin ────────────────────────────────────────────────────
  admin: '/admin',

  adminUsers: '/admin/users',
  adminUser: (id: string) => `/admin/users/${id}`,

  adminTickets: '/admin/tickets',
  adminTicket: (id: string) => `/admin/tickets/${id}`,

  adminMachines: '/admin/machines',
  adminMachine: (id: string) => `/admin/machines/${id}`,

  adminParts: '/admin/parts',
  adminPartNew: '/admin/parts/new',
  adminPart: (id: string) => `/admin/parts/${id}`,
  adminPartEdit: (id: string) => `/admin/parts/${id}/edit`,

  adminOrders: '/admin/orders',
  adminOrder: (id: string) => `/admin/orders/${id}`,

  adminTechnicians: '/admin/technicians',
  adminTechnician: (id: string) => `/admin/technicians/${id}`,

  adminJobs: '/admin/jobs',
  adminJob: (id: string) => `/admin/jobs/${id}`,

  adminDiagnosis: '/admin/diagnosis',
  adminDiagnosisNew: '/admin/diagnosis/new',
  adminDiagnosisEdit: (id: string) => `/admin/diagnosis/${id}`,
  adminDiagnosisPreview: (id: string) => `/admin/diagnosis/${id}/preview`,

  adminRewards: '/admin/rewards',
  adminRewardNew: '/admin/rewards/new',
  adminRewardRules: '/admin/rewards/rules',
  adminRewardEdit: (id: string) => `/admin/rewards/${id}/edit`,

  adminPartners: '/admin/partners',
  adminPartnerTiers: '/admin/partners/tiers',

  adminNotifications: '/admin/notifications',
  adminAnalytics: '/admin/analytics',
  adminAuditLog: '/admin/audit-log',
  adminSettings: '/admin/settings',
} as const
