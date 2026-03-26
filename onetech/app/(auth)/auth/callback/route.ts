import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { ROUTES } from '@/lib/constants/routes'
import { ROLE_DEFAULT_ROUTE } from '@/lib/constants/roles'
import type { UserRole } from '@/lib/types/app.types'

/**
 * Supabase Auth callback handler.
 *
 * Called by Supabase after:
 * - Email confirmation link is clicked
 * - OAuth provider redirects back
 * - Magic link is clicked
 * - Password reset email is clicked
 *
 * Exchanges the one-time code for a session, then routes
 * the user to the appropriate destination.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next')

  if (!code) {
    return NextResponse.redirect(
      `${origin}${ROUTES.login}?error=missing_code`
    )
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.exchangeCodeForSession(code)

  if (error) {
    console.error('[auth/callback] exchangeCodeForSession error:', error.message)
    return NextResponse.redirect(
      `${origin}${ROUTES.login}?error=auth_callback_failed`
    )
  }

  // Get the user's role to determine redirect destination
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    // If a specific "next" destination was requested, honor it
    if (next && next.startsWith('/')) {
      return NextResponse.redirect(`${origin}${next}`)
    }

    // Otherwise route based on role
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    const role = profile?.role as UserRole | undefined
    const destination = role ? ROLE_DEFAULT_ROUTE[role] : ROUTES.dashboard

    return NextResponse.redirect(`${origin}${destination}`)
  }

  return NextResponse.redirect(`${origin}${ROUTES.dashboard}`)
}
