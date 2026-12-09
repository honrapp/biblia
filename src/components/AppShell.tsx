/* Estrutura da área React: barra lateral no desktop (≥1024px), cabeçalho + navegação inferior no celular. */
import { useEffect, useState, type ReactNode } from "react";
import { NavLink, Link, Outlet, useLocation } from "react-router";
import { Bell, BookOpen, Bookmark, Compass, Cross, House, Library, LogIn, LogOut, Monitor, Moon, ShieldCheck, Sun, User } from "lucide-react";
import { useAuth } from "../auth/AuthProvider";
import { useUnreadCount } from "../lib/queries";
import { getTheme, setAccount, setTheme, type ThemePref } from "../lib/bridge";
import { supabase } from "../lib/supabase";
import { registerActivityOnce } from "../lib/queries";
import { InstallButton } from "../pwa/PwaProvider";
import { Avatar, cx } from "./ui";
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

interface NavItem {
  to: string;
  label: string;
  icon: ReactNode;
  badge?: number;
}

const ic = "size-[22px] shrink-0";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex items-center", className)}>
      <img src="/brand/Logotipo-H-Honra-01.svg" alt="Honra" width={112} height={32} className="h-8 w-auto dark:hidden" />
      <img src="/brand/Logotipo-H-Honra-02.svg" alt="Honra" width={112} height={32} className="hidden h-8 w-auto dark:block" />
    </span>
  );
}

/** Mantém o guia bíblico informado sobre a conta e executa rotinas diárias ao entrar. */
export function AccountSync() {
  const { user, profile, isAdmin } = useAuth();
  const unread = useUnreadCount();
  useEffect(() => {
    setAccount(user ? { logged: true, name: profile?.full_name || user.email || "", avatar: profile?.avatar_url ?? null, admin: isAdmin, unread: unread.data ?? 0 } : { logged: false });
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

function ThemeToggle({ compact }: { compact?: boolean }) {
  const [t, setT] = useState<ThemePref>(getTheme);
  const next: Record<ThemePref, ThemePref> = { system: "light", light: "dark", dark: "system" };
  const label = { system: "Tema: automático", light: "Tema: claro", dark: "Tema: escuro" }[t];
  const Icon = t === "system" ? Monitor : t === "light" ? Sun : Moon;
  return (
    <button
      type="button"
      onClick={() => {
        const n = next[t];
        setTheme(n);
        setT(n);
      }}
      aria-label={`${label}. Toque para mudar.`}
      title={label}
      className={cx("flex min-h-11 items-center gap-3 rounded-lg text-muted hover:bg-card-2 hover:text-ink", compact ? "size-11 justify-center" : "w-full px-3")}
    >
      <Icon className="size-5" aria-hidden />
      {!compact && <span className="text-sm">{label}</span>}
    </button>
  );
}

export function AppShell() {
  const { user, profile, isAdmin, signOut } = useAuth();
  const unread = useUnreadCount();
  const loc = useLocation();

  useEffect(() => {
    // Move o foco para o título da página a cada navegação (leitores de tela)
    const h = document.querySelector<HTMLElement>("#main h1");
    h?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, [loc.pathname]);

  const primary: NavItem[] = user
    ? [
        { to: "/inicio", label: "Início", icon: <House className={ic} aria-hidden /> },
        { to: "/#/biblia", label: "Bíblia", icon: <BookOpen className={ic} aria-hidden /> },
        { to: "/biblioteca", label: "Biblioteca", icon: <Library className={ic} aria-hidden /> },
        { to: "/meu-espaco", label: "Meu Espaço", icon: <Bookmark className={ic} aria-hidden /> },
        { to: "/perfil", label: "Perfil", icon: <User className={ic} aria-hidden /> },
      ]
    : [
        { to: "/", label: "Início", icon: <House className={ic} aria-hidden /> },
        { to: "/#/biblia", label: "Bíblia", icon: <BookOpen className={ic} aria-hidden /> },
        { to: "/#/historia-de-jesus", label: "Jesus", icon: <Cross className={ic} aria-hidden /> },
        { to: "/biblioteca", label: "Biblioteca", icon: <Library className={ic} aria-hidden /> },
        { to: "/entrar", label: "Entrar", icon: <LogIn className={ic} aria-hidden /> },
      ];
  const secondary: NavItem[] = [
    ...(user ? [{ to: "/#/historia-de-jesus", label: "História de Jesus", icon: <Cross className={ic} aria-hidden /> }] : []),
    { to: "/", label: "Guia completo", icon: <Compass className={ic} aria-hidden /> },
    ...(user ? [{ to: "/notificacoes", label: "Notificações", icon: <Bell className={ic} aria-hidden />, badge: unread.data ?? 0 }] : []),
    ...(isAdmin ? [{ to: "/admin", label: "Administração", icon: <ShieldCheck className={ic} aria-hidden /> }] : []),
  ];

  const sideLink = (it: NavItem) =>
    it.to.startsWith("/#") || it.to === "/" ? (
      <a key={it.to + it.label} href={it.to} className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-[0.95rem] text-ink hover:bg-card-2">
        {it.icon}
        {it.label}
      </a>
    ) : (
      <NavLink
        key={it.to}
        to={it.to}
        className={({ isActive }) => cx("flex min-h-11 items-center gap-3 rounded-lg px-3 text-[0.95rem]", isActive ? "bg-primary-soft font-semibold text-primary" : "text-ink hover:bg-card-2")}
      >
        {it.icon}
        <span className="flex-1">{it.label}</span>
        {!!it.badge && (
          <span className="rounded-full bg-earth px-2 text-xs font-semibold text-white" aria-label={`${it.badge} não lidas`}>
            {it.badge > 9 ? "9+" : it.badge}
          </span>
        )}
      </NavLink>
    );

  return (
    <div className="min-h-dvh bg-bg text-ink lg:grid lg:grid-cols-[272px_minmax(0,1fr)]">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2">
        Pular para o conteúdo
      </a>

      {/* Barra lateral (desktop) */}
      <aside className="sticky top-0 hidden h-dvh flex-col gap-1 overflow-y-auto border-r border-line bg-card px-4 py-5 lg:flex" aria-label="Menu principal">
        <Link to={user ? "/inicio" : "/"} className="mb-5 px-2" aria-label="Honra, ir para o início">
          <Logo />
        </Link>
        <nav aria-label="Seções" className="flex flex-col gap-1">
          {primary.map(sideLink)}
          <div className="my-3 border-t border-line" />
          {secondary.map(sideLink)}
        </nav>
        <div className="mt-auto flex flex-col gap-2 pt-6">
          <InstallButton className="w-full" />
          <ThemeToggle />
          {user && (
            <div className="flex items-center gap-3 rounded-xl border border-line p-2">
              <Avatar name={profile?.full_name || user.email || ""} url={profile?.avatar_url} size={36} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{profile?.full_name || "Sua conta"}</p>
                <p className="truncate text-xs text-muted">{user.email}</p>
              </div>
              <button type="button" onClick={() => void signOut()} className="grid size-11 place-items-center rounded-lg text-muted hover:bg-card-2 hover:text-ink" aria-label="Sair da conta" title="Sair">
                <LogOut className="size-5" aria-hidden />
              </button>
            </div>
          )}
        </div>
      </aside>

      <div className="flex min-h-dvh min-w-0 flex-col">
        {/* Cabeçalho (celular e tablet) */}
        <header className="glass sticky top-0 z-40 flex items-center justify-between gap-2 border-b border-line px-3 pt-safe lg:hidden">
          <Link to={user ? "/inicio" : "/"} className="flex min-h-14 items-center px-1" aria-label="Honra, ir para o início">
            <Logo className="[&_img]:h-7" />
          </Link>
          <div className="flex items-center gap-1">
            <ThemeToggle compact />
            {user ? (
              <>
                <Link to="/notificacoes" className="relative grid size-11 place-items-center rounded-full hover:bg-card-2" aria-label={unread.data ? `Notificações (${unread.data} não lidas)` : "Notificações"}>
                  <Bell className="size-[22px]" aria-hidden />
                  {!!unread.data && <span className="absolute right-1.5 top-1.5 grid min-w-5 place-items-center rounded-full bg-earth px-1 text-[0.7rem] font-semibold leading-5 text-white">{unread.data > 9 ? "9+" : unread.data}</span>}
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="grid size-11 place-items-center rounded-full hover:bg-card-2" aria-label="Administração">
                    <ShieldCheck className="size-[22px]" aria-hidden />
                  </Link>
                )}
              </>
            ) : (
              <Link to="/cadastro" className="min-h-11 rounded-lg px-3 text-sm font-semibold leading-[44px] text-primary hover:bg-card-2">
                Criar conta
              </Link>
            )}
          </div>
        </header>

        <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-4 pb-[calc(96px+env(safe-area-inset-bottom))] pt-6 sm:px-6 lg:px-10 lg:pb-16 lg:pt-10">
          <NoticeBanner />
          <Outlet />
        </main>

        {/* Navegação inferior (celular e tablet) */}
        <nav aria-label="Navegação principal" className="glass fixed inset-x-0 bottom-0 z-40 border-t border-line pb-safe lg:hidden">
          <ul className="mx-auto grid max-w-xl grid-cols-5">
            {primary.map(it => (
              <li key={it.to + it.label}>
                {it.to.startsWith("/#") || it.to === "/" ? (
                  <a href={it.to} className="flex min-h-16 flex-col items-center justify-center gap-1 text-[0.72rem] text-muted">
                    {it.icon}
                    {it.label}
                  </a>
                ) : (
                  <NavLink to={it.to} className={({ isActive }) => cx("flex min-h-16 flex-col items-center justify-center gap-1 text-[0.72rem]", isActive ? "font-semibold text-primary" : "text-muted")}>
                    {it.icon}
                    {it.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

/** Layout simples para autenticação e páginas institucionais. */
export function AuthLayout({ children, wide }: { children: ReactNode; wide?: boolean }) {
  return (
    <div className="flex min-h-dvh flex-col bg-bg px-4 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(20px,env(safe-area-inset-top))] text-ink">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <a href="/" className="flex min-h-11 items-center" aria-label="Honra, voltar ao guia">
          <Logo />
        </a>
        <ThemeToggle compact />
      </header>
      <main id="main" className={cx("mx-auto flex w-full flex-1 flex-col justify-center py-8", wide ? "max-w-3xl" : "max-w-md")}>
        {children}
      </main>
    </div>
  );
}
