/* Ponte entre o app React e o guia bíblico preservado (legacy/). Comunicação só por eventos de window. */
export interface BridgeAccount {
  logged: boolean;
  name?: string;
  email?: string;
  avatar?: string | null;
  admin?: boolean;
  unread?: number;
}
export interface HonraBridgeApi {
  account: BridgeAccount;
  canInstall: () => boolean;
  install: () => Promise<boolean>;
  showIosHelp: () => void;
  /** Encerra a sessão (usado pelo menu da conta no cabeçalho do guia). */
  signOut?: () => Promise<void>;
  /** Módulos e telas desativados pela administração (o guia esconde dos menus e bloqueia a rota). */
  disabled?: { modules: string[]; screens: string[] };
}
export interface RouteDetail {
  path: string;
  hash: string;
  title: string;
  book: string | null;
  bookName: string | null;
  ch: number | null;
  reader: boolean;
}
export interface VersesDetail {
  action: "fav" | "mark" | "note";
  book: string;
  bookName: string;
  ch: number;
  verses: number[];
  label: string;
  text: string;
  url: string;
}

declare global {
  interface Window {
    HonraBridge?: HonraBridgeApi;
    /** Lista suspensa da marca (definida pelo guia em legacy/parts/7-app.js). */
    HonraDD?: { enhance: (root: ParentNode) => void };
    /** Catálogo de módulos e telas do app (definido pelo guia). */
    HonraNav?: () => Array<{ group: string; items: Array<{ key: string; label: string; href: string }> }>;
  }
  interface WindowEventMap {
    "honra:route": CustomEvent<RouteDetail>;
    "honra:verses": CustomEvent<VersesDetail>;
  }
}

export const bridge: HonraBridgeApi = (window.HonraBridge ??= {
  account: { logged: false },
  canInstall: () => false,
  install: async () => false,
  showIosHelp: () => undefined,
});

/** Última rota desenhada pelo guia (evita desenhar duas vezes). */
const guideState: { hash: string | null; route: RouteDetail | null } = { hash: null, route: null };
window.addEventListener("honra:route", e => {
  guideState.hash = e.detail.hash;
  guideState.route = e.detail;
});
export const lastGuideHash = () => guideState.hash;
export const lastGuideRoute = () => guideState.route;

export function setAccount(a: BridgeAccount) {
  const prev = bridge.account;
  if (prev.logged === a.logged && prev.name === a.name && prev.avatar === a.avatar && prev.admin === a.admin && prev.unread === a.unread) return;
  bridge.account = a;
  window.dispatchEvent(new CustomEvent("honra:account"));
}

/** Aviso no estilo do guia (quando ele está visível). */
export function guideToast(msg: string) {
  window.dispatchEvent(new CustomEvent("honra:toast", { detail: msg }));
}

/** Converte um link absoluto do guia em caminho interno ("/#/..."), exigido pelo banco. */
export function toInternalLink(url: string): string {
  try {
    const u = new URL(url, location.origin);
    if (u.origin !== location.origin) return "/";
    return (u.pathname + u.search + u.hash).slice(0, 300);
  } catch {
    return "/";
  }
}

/* Preferências compartilhadas com o guia (tema etc.) */
const PREF_KEY = "biblia.prefs";
export type ThemePref = "system" | "light" | "dark";
export function readPrefs(): Record<string, unknown> {
  try {
    return JSON.parse(localStorage.getItem(PREF_KEY) || "{}") as Record<string, unknown>;
  } catch {
    return {};
  }
}
export function getTheme(): ThemePref {
  const t = readPrefs().theme;
  return t === "light" || t === "dark" ? t : "system";
}
export function applyTheme(t: ThemePref) {
  const dark = t === "dark" || (t === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
}
export function setTheme(t: ThemePref) {
  const p = readPrefs();
  p.theme = t;
  localStorage.setItem(PREF_KEY, JSON.stringify(p));
  applyTheme(t);
  window.dispatchEvent(new CustomEvent("honra:prefs"));
}
