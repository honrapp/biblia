import { createClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";
import { env } from "./env";

/* Cliente único do Supabase. Usa somente a chave PUBLICÁVEL: o acesso aos dados é validado pelo RLS no banco. */
export const supabase = createClient<Database>(env.supabaseUrl || "https://invalid.supabase.co", env.supabaseKey || "missing-key", {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    flowType: "pkce",
    storageKey: "honra.auth",
  },
  global: { headers: { "x-client-info": "honra-web" } },
});

/** Converte erros do Supabase/Postgres em mensagens claras em português. */
export function friendlyError(err: unknown): string {
  const raw = err && typeof err === "object" && "message" in err ? String((err as { message: unknown }).message) : String(err ?? "");
  const map: Array<[RegExp, string]> = [
    [/invalid login credentials/i, "E-mail ou senha incorretos."],
    [/email not confirmed/i, "Confirme seu e-mail antes de entrar. Verifique sua caixa de entrada."],
    [/user already registered/i, "Já existe uma conta com este e-mail. Tente entrar ou recuperar a senha."],
    [/password should be at least|weak password|password is too weak/i, "Use uma senha mais forte: pelo menos 8 caracteres, com letras e números."],
    [/rate limit|too many requests|over_email_send_rate_limit/i, "Muitas tentativas em pouco tempo. Aguarde alguns minutos e tente de novo."],
    [/new password should be different/i, "A nova senha precisa ser diferente da atual."],
    [/failed to fetch|network/i, "Sem conexão com o servidor. Verifique sua internet."],
    [/jwt expired|session.*(missing|expired)/i, "Sua sessão expirou. Entre novamente."],
    [/duplicate key|already exists/i, "Este item já foi salvo."],
    [/row-level security|permission denied|acesso negado|42501/i, "Você não tem permissão para esta ação."],
  ];
  for (const [re, msg] of map) if (re.test(raw)) return msg;
  return raw || "Algo deu errado. Tente novamente.";
}
