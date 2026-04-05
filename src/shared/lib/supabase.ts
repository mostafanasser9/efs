import { createBrowserClient } from "@supabase/ssr";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;

/**
 * Create a browser Supabase client only when environment variables are present.
 * This avoids throwing during Next.js prerender/build on platforms (like Vercel)
 * where certain runtime env vars may not be available at build time.
 */
let supabaseClient: ReturnType<typeof createBrowserClient> | null = null;

export function getSupabaseClient() {
  if (!supabaseUrl || !supabaseKey) {
    // Return null instead of throwing; callers should handle absence gracefully
    return null;
  }

  if (!supabaseClient) {
    supabaseClient = createBrowserClient(supabaseUrl, supabaseKey);
  }
  return supabaseClient;
}

// Preferred export: nullable client. Importers should check for null.
export const supabase = getSupabaseClient();
