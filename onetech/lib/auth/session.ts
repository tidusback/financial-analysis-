import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ROUTES } from '@/lib/constants/routes'
import type { AuthUser, UserRole } from '@/lib/types/app.types'

/**
 * Returns the current authenticated user with their profile.
 * Returns null if the user is not logged in.
 *
 * Use in Server Components and Server Actions.
 * For layouts that require auth, use requireAuth() instead.
 */
export async function getAuthUser(): Promise<AuthUser | null> {
  const supabase = await createClient()

  const {
    data: { user },
    error: sessionError,
  } = await supabase.auth.getUser()

  if (sessionError || !user) {
    return null
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (profileError || !profile) {
    return null
  }

  return {
    id: user.id,
    email: user.email ?? '',
    role: profile.role,
    profile,
  }
}

/**
 * Requires a valid authenticated session.
 * Redirects to /auth/login if not authenticated.
 *
 * Use at the top of layouts and Server Action handlers that require login.
 */
export async function requireAuth(): Promise<AuthUser> {
  const authUser = await getAuthUser()

  if (!authUser) {
    redirect(`${ROUTES.login}`)
  }

  return authUser
}

/**
 * Requires the authenticated user to have one of the specified roles.
 * Redirects to /auth/unauthorized if the role does not match.
 *
 * Use in layout Server Components that are role-gated.
 */
export async function requireRole(allowedRoles: UserRole[]): Promise<AuthUser> {
  const authUser = await requireAuth()

  if (!allowedRoles.includes(authUser.role)) {
    redirect(ROUTES.unauthorized)
  }

  return authUser
}

/**
 * Requires the user to NOT be authenticated.
 * Redirects logged-in users to their home route.
 *
 * Use on login/register pages to prevent already-logged-in users from re-entering auth flows.
 */
export async function requireGuest(): Promise<void> {
  const authUser = await getAuthUser()

  if (authUser) {
    const { ROLE_DEFAULT_ROUTE } = await import('@/lib/constants/roles')
    redirect(ROLE_DEFAULT_ROUTE[authUser.role])
  }
}
