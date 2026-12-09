import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import type { Enums, Tables } from "../lib/database.types";

export type Role = Enums<"app_role">;
export type Profile = Tables<"profiles">;

interface AuthState {
  loading: boolean;
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  role: Role | null;
  isAdmin: boolean;
  isSuperadmin: boolean;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [role, setRole] = useState<Role | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (s: Session | null) => {
    if (!s) {
      setProfile(null);
      setRole(null);
      return;
    }
    // O papel vem do banco (RLS): nunca confiamos em dados enviados pelo cliente.
    const [p, r] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", s.user.id).maybeSingle(),
      supabase.from("user_roles").select("role").eq("user_id", s.user.id).maybeSingle(),
    ]);
    if (p.data && !p.data.is_active) {
      await supabase.auth.signOut();
      setProfile(null);
      setRole(null);
      sessionStorage.setItem("honra.suspended", "1");
      return;
    }
    setProfile(p.data ?? null);
    setRole((r.data?.role as Role | undefined) ?? "user");
  }, []);

  useEffect(() => {
    let alive = true;
    supabase.auth.getSession().then(async ({ data }) => {
      if (!alive) return;
      setSession(data.session);
      await load(data.session).catch(() => undefined);
      if (alive) setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
      // Evita chamadas ao Supabase dentro do callback (recomendação da biblioteca)
      setTimeout(() => {
        void load(s).catch(() => undefined);
      }, 0);
    });
    return () => {
      alive = false;
      sub.subscription.unsubscribe();
    };
  }, [load]);

  const refreshProfile = useCallback(async () => {
    const { data } = await supabase.auth.getSession();
    await load(data.session);
  }, [load]);

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setProfile(null);
    setRole(null);
    // Aparelho compartilhado: apaga respostas da API guardadas pelo service worker
    if ("caches" in window) await caches.delete("supabase-api").catch(() => false);
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      loading,
      session,
      user: session?.user ?? null,
      profile,
      role,
      isAdmin: role === "admin" || role === "superadmin",
      isSuperadmin: role === "superadmin",
      refreshProfile,
      signOut,
    }),
    [loading, session, profile, role, refreshProfile, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth precisa estar dentro de <AuthProvider>");
  return ctx;
}
