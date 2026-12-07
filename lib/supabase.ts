import { createClient, type SupabaseClient } from '@supabase/supabase-js'

// SERVER-ONLY client. Uses the service-role key, which bypasses RLS, so it must
// never be imported from a client component or exposed to the browser.
let cached: SupabaseClient | null = null

export function supabaseConfigured(): boolean {
  return !!(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY)
}

export function supabaseAdmin(): SupabaseClient | null {
  if (!supabaseConfigured()) return null
  if (!cached) {
    cached = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
  }
  return cached
}
