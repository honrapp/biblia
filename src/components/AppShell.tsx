/* Área React dentro do layout do guia: sincronização da conta, aviso da plataforma e área de conteúdo. */
import { Suspense, useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Outlet, useLocation } from "react-router";
import { useAuth } from "../auth/AuthProvider";
import { useUnreadCount } from "../lib/queries";
import { bridge, setAccount } from "../lib/bridge";
import { supabase } from "../lib/supabase";
import { registerActivityOnce } from "../lib/queries";
import { ButtonLink, EmptyState, PageLoader, cx } from "./ui";
import { screenOff, useOffConfig } from "../lib/screens";
import { Ban } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

function NoticeBanner() {
  const q = useQuery({
    queryKey: ["settings", "maintenance_message"],
    queryFn: async () => {
      const { data } = await supabase.from("platform_settings").select("value").eq("key", "maintenance_message").maybeSingle();
      return typeof data?.value === "string" ? data.value : "";
    },
    staleTime: 10 * 60_000,
  });
  if (!q.data) return null;
  return (
    <p role="status" className="mb-6 rounded-xl border border-warn bg-[color-mix(in_srgb,var(--color-warning)_14%,transparent)] px-4 py-3 text-sm">
      {q.data}
    </p>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex items-center", className)}>
      <img src="/brand/Logotipo-Honra-001.svg" alt="Honra" width={112} height={32} className="h-8 w-auto dark:hidden" />
      <img src="/brand/Logotipo-Honra-002.svg" alt="Honra" width={112} height={32} className="hidden h-8 w-auto dark:block" />
    </span>
  );
}

/** Mantém o guia bíblico informado sobre a conta e executa rotinas diárias ao entrar. */
export function AccountSync() {
  const { user, profile, isAdmin, signOut } = useAuth();
  const unread = useUnreadCount();
  useEffect(() => {
    bridge.signOut = signOut;
  }, [signOut]);
  // Telas desativadas pela administração: o guia esconde dos menus e bloqueia a rota
  const off = useOffConfig();
  useEffect(() => {
    if (!off.data) return;
    bridge.disabled = off.data;
    window.dispatchEvent(new Event("honra:disabled"));
  }, [off.data]);
  useEffect(() => {
    setAccount(user ? { logged: true, name: profile?.full_name || user.email || "", email: user.email ?? "", avatar: profile?.avatar_url ?? null, admin: isAdmin, unread: unread.data ?? 0 } : { logged: false });
  }, [user, profile?.full_name, profile?.avatar_url, isAdmin, unread.data]);
  useEffect(() => {
    if (!user) return;
    const key = `honra.daily.${user.id}`;
    const today = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
    if (localStorage.getItem(key) !== today) {
      void supabase.rpc("ensure_daily_notifications").then(({ error }) => {
        if (!error) {
          localStorage.setItem(key, today);
          void unread.refetch();
        }
      });
    }
    void registerActivityOnce(user.id).catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);
  return null;
}

/** Área de conteúdo das telas da conta. Elas são desenhadas dentro do layout do guia (#app-view),
 *  ao lado do mesmo menu lateral, cabeçalho e menu inferior: só o conteúdo troca, como no guia. */
export function AppShell() {
  const loc = useLocation();
  const [host] = useState(() => document.getElementById("app-view"));

  useEffect(() => {
    // Move o foco para o título da página a cada navegação (leitores de tela)
    const id = requestAnimationFrame(() => {
      document.querySelector<HTMLElement>("#main h1")?.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    });
    return () => cancelAnimationFrame(id);
  }, [loc.pathname]);

  const content = (
    <div id="main" className="app-page text-ink">
      <NoticeBanner />
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </div>
  );
  return host ? createPortal(content, host) : content;
}

/** Bloqueia uma tela da conta desativada pela administração (administradores continuam acessando). */
export function ScreenGate({ screen, children }: { screen: string; children: ReactNode }) {
  const { isAdmin } = useAuth();
  const off = useOffConfig();
  if (!isAdmin && screenOff(off.data, screen))
    return (
      <EmptyState icon={<Ban className="size-6" aria-hidden />} title="Tela indisponível" action={<ButtonLink to="/">Voltar ao Início</ButtonLink>}>
        Esta área foi desativada temporariamente pela equipe Honra.
      </EmptyState>
    );
  return <>{children}</>;
}

/** Largura estreita para entrar, cadastrar e recuperar senha (dentro do mesmo layout). */
export function AuthLayout({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return <div className={cx("mx-auto flex w-full flex-col py-2 sm:py-6", wide ? "max-w-3xl" : "max-w-md")}>{children}</div>;
}
