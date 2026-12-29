const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabasePublishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  console.error("Supabase env vars are missing. Check your .env.local file.");
  process.exit(1);
}

try {
  const response = await fetch(`${supabaseUrl}/auth/v1/health`, {
    headers: { apikey: supabasePublishableKey },
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    console.error(`Supabase health check failed (HTTP ${response.status}).`);
    process.exit(1);
  }

  console.log(`Supabase is reachable (HTTP ${response.status}).`);
} catch (error) {
  const message =
    error instanceof Error ? error.message : "Unknown network error";
  console.error(`Could not reach Supabase: ${message}`);
  process.exit(1);
}
