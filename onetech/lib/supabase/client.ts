'use client'

import { createBrowserClient } from '@supabase/ssr'
import type { Database } from '@/lib/types/database'

/**
 * Supabase client for Client Components.
 *
 * Only use this in components marked 'use client'.
 * For data fetching in Server Components, use lib/supabase/server.ts instead.
 *
 * Singleton pattern — one instance per browser session.
 */
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
