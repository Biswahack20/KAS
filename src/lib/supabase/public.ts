import { createClient } from "@supabase/supabase-js";
import { requireSupabasePublicEnv } from "@/lib/env";

/**
 * Cookie-less anonymous Supabase client for reading public RLS-protected data
 * (published projects, active services, published insights, open jobs).
 */
export function createSupabasePublicClient() {
  const { url, anonKey } = requireSupabasePublicEnv();

  return createClient(url, anonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
