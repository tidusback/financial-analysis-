import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import type { Database } from '@/lib/types/database'

/**
 * Supabase client for Server Components and Server Actions.
 *
 * Uses the anon key + RLS for normal operations.
 * For admin-level operations that bypass RLS, use createAdminClient() instead.
 *
 * This function is async because Next.js 15 requires awaiting cookies().
 */
export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options)
            })
          } catch {
            // Called from a Server Component — the middleware will handle
            // refreshing the session via the middleware client.
          }
        },
      },
    }
  )
}

/**
 * Supabase admin client using the service role key.
 * Bypasses RLS — use ONLY for trusted server-side operations.
 * Never use this in response to user input without explicit authorization checks.
 */
export async function createAdminClient() {
  const cookieStore = await cookies()

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => {
              cookieStore.set(name, value, options)
            })
          } catch {
            // Server Component context — middleware handles refresh
          }
        },
      },
    }
  )
}
