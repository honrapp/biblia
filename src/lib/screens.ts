/* Módulos e telas desativados pela administração (platform_settings, chave "disabled_screens").
   A leitura é pública; só administradores alteram (RLS). O que estiver desativado some para todos. */
import { useQuery } from "@tanstack/react-query";
import { supabase } from "./supabase";

export const OFF_KEY = "disabled_screens";

export interface OffConfig {
  /** nomes dos módulos desativados (ex.: "Conhecer Jesus") */
  modules: string[];
  /** chaves das telas desativadas (ex.: "personagens", "biblioteca") */
  screens: string[];
}
export interface NavGroup {
  group: string;
  items: Array<{ key: string; label: string; href: string }>;
}

export const EMPTY_OFF: OffConfig = { modules: [], screens: [] };

export function parseOff(v: unknown): OffConfig {
  const o = (v && typeof v === "object" ? v : {}) as Partial<OffConfig>;
  const list = (x: unknown) => (Array.isArray(x) ? x.filter((s): s is string => typeof s === "string").slice(0, 200) : []);
  return { modules: list(o.modules), screens: list(o.screens) };
}

export function useOffConfig() {
  return useQuery({
    queryKey: ["settings", OFF_KEY],
    queryFn: async () => {
      const { data, error } = await supabase.from("platform_settings").select("value").eq("key", OFF_KEY).maybeSingle();
      if (error) throw error;
      return parseOff(data?.value);
    },
    staleTime: 5 * 60_000,
  });
}

/** Catálogo de módulos e telas, publicado pelo guia (legacy/parts/7-app.js). */
export const navCatalog = (): NavGroup[] => window.HonraNav?.() ?? [];

/** Link para uma tela do guia ("/#/atlas", "#/personagens/pedro") que está desativada? */
export function hrefOff(cfg: OffConfig | undefined, href: string): boolean {
  if (!cfg || (!cfg.modules.length && !cfg.screens.length)) return false;
  const seg = (href.split("#/")[1] ?? href.replace(/^\//, "")).split(/[?/]/)[0];
  if (!seg) return false;
  const items = navCatalog().flatMap(g => g.items);
  const it = items.find(i => i.href === "#/" + seg) ?? items.find(i => i.href.slice(2).split(/[?/]/)[0] === seg) ?? items.find(i => i.href === "/" + seg);
  return screenOff(cfg, it ? it.key : seg);
}

export function screenOff(cfg: OffConfig | undefined, key: string): boolean {
  if (!cfg) return false;
  if (cfg.screens.includes(key)) return true;
  const g = navCatalog().find(x => x.items.some(i => i.key === key));
  return !!g && cfg.modules.includes(g.group);
}
