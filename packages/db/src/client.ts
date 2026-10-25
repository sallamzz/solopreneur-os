import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./types";

let _client: ReturnType<typeof createSupabaseClient<Database>> | null = null;

/**
 * Returns a singleton Supabase client for server-side use (service role).
 * For browser/SSR use, use the clients in apps/web/src/lib/supabase instead.
 */
export function getServiceClient() {
  if (!_client) {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!url || !key) {
      throw new Error(
        "NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set"
      );
    }
    _client = createSupabaseClient<Database>(url, key, {
      auth: { persistSession: false },
    });
  }
  return _client;
}
