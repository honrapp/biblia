import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { useAuth, type Role } from "./AuthProvider";
import { PageLoader } from "../components/ui";

/* Proteção de rotas no cliente (experiência). A proteção real dos dados é o RLS no banco. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { loading, user, profile } = useAuth();
  const loc = useLocation();
  if (loading || (user && !profile)) return <PageLoader />;
  if (!user) return <Navigate to={`/entrar?next=${encodeURIComponent(loc.pathname + loc.search)}`} replace />;
  if (profile && !profile.onboarded && loc.pathname !== "/boas-vindas") return <Navigate to="/boas-vindas" replace />;
  return <>{children}</>;
}

export function RequireRole({ roles, children }: { roles: Role[]; children: ReactNode }) {
  const { loading, user, role } = useAuth();
  if (loading || (user && !role)) return <PageLoader />;
  if (!user) return <Navigate to="/entrar?next=/admin" replace />;
  if (!role || !roles.includes(role)) return <Navigate to="/acesso-negado" replace />;
  return <>{children}</>;
}

export function GuestOnly({ children }: { children: ReactNode }) {
  const { loading, user } = useAuth();
  const loc = useLocation();
  if (loading) return <PageLoader />;
  if (user) {
    const next = new URLSearchParams(loc.search).get("next");
    return <Navigate to={next && next.startsWith("/") && !next.startsWith("//") ? next : "/inicio"} replace />;
  }
  return <>{children}</>;
}
