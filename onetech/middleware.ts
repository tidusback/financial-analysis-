import { type NextRequest, NextResponse } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'
import { ROLE_ROUTE_MAP, ROLE_DEFAULT_ROUTE } from '@/lib/constants/roles'
import type { UserRole } from '@/lib/types/app.types'

/**
 * Next.js Edge Middleware — runs on every matched request before rendering.
 *
 * Responsibilities:
 * 1. Refresh the Supabase session cookie (keeps users logged in)
 * 2. Protect route prefixes by role
 * 3. Redirect unauthenticated users to /auth/login
 * 4. Redirect wrong-role users to /auth/unauthorized
 *
 * This is Layer 1 of the 4-layer security model.
 * It is NOT the only security layer — RLS and Server Action checks still apply.
 */
export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Step 1: refresh session and get current user
  const { supabaseResponse, user, supabase } = await updateSession(request)

  // Step 2: fetch the user's role if they are authenticated
  let userRole: UserRole | null = null

  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    userRole = (profile?.role as UserRole) ?? null
  }

  // Step 3: check each protected route prefix
  for (const [prefix, allowedRoles] of Object.entries(ROLE_ROUTE_MAP)) {
    if (!pathname.startsWith(prefix)) continue

    // Not authenticated → send to login, preserve intended destination
    if (!user) {
      const loginUrl = new URL('/auth/login', request.url)
      loginUrl.searchParams.set('redirectTo', pathname)
      return NextResponse.redirect(loginUrl)
    }

    // Authenticated but wrong role → unauthorized page
    if (userRole && !allowedRoles.includes(userRole)) {
      return NextResponse.redirect(new URL('/auth/unauthorized', request.url))
    }

    break // first matching prefix wins
  }

  // Step 4: redirect logged-in users away from auth pages
  if (user && userRole && pathname.startsWith('/auth/login')) {
    const redirectTo = request.nextUrl.searchParams.get('redirectTo')

    if (redirectTo && redirectTo.startsWith('/')) {
      return NextResponse.redirect(new URL(redirectTo, request.url))
    }

    return NextResponse.redirect(
      new URL(ROLE_DEFAULT_ROUTE[userRole], request.url)
    )
  }

  return supabaseResponse
}

export const config = {
  matcher: [
    /*
     * Match all paths except:
     * - _next/static (static files)
     * - _next/image (Next.js image optimization)
     * - favicon.ico
     * - public asset extensions
     */
    '/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)',
  ],
}
