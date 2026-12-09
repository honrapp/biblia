/* Variáveis públicas (prefixo VITE_). Nunca coloque segredos aqui. */
export const env = {
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL as string | undefined,
  supabaseKey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined,
  siteUrl: (import.meta.env.VITE_SITE_URL as string | undefined) || (typeof location !== "undefined" ? location.origin : ""),
  googleEnabled: import.meta.env.VITE_AUTH_GOOGLE === "true",
  appleEnabled: import.meta.env.VITE_AUTH_APPLE === "true",
};

export const isSupabaseConfigured = Boolean(env.supabaseUrl && env.supabaseKey);
