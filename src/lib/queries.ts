/* Consultas ao Supabase usadas pelas páginas (React Query). Toda autorização é aplicada pelo RLS. */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "./supabase";
import type { Tables, TablesInsert } from "./database.types";
import { useAuth } from "../auth/AuthProvider";

export type Content = Tables<"contents"> & { category: Pick<Tables<"categories">, "slug" | "name"> | null };
export type ItemKind = TablesInsert<"favorites">["kind"];
export type CollectionTable = "favorites" | "saved_items";

const CONTENT_COLS = "id, slug, title, summary, type, category_id, themes, author, cover_url, media_url, duration_minutes, status, featured, published_at, created_at, updated_at, category:categories(slug, name)";

function unwrap<T>(res: { data: T | null; error: { message: string } | null }): T {
  if (res.error) throw res.error;
  return res.data as T;
}

/* ---------------- Biblioteca (pública) ---------------- */
export interface ContentFilters {
  q?: string;
  category?: string;
  type?: string;
  theme?: string;
  author?: string;
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: async () => unwrap(await supabase.from("categories").select("*").order("sort")),
    staleTime: 10 * 60_000,
  });
}

export function useContents(f: ContentFilters = {}, opts: { featured?: boolean; limit?: number } = {}) {
  return useQuery({
    queryKey: ["contents", f, opts],
    queryFn: async () => {
      let q = supabase.from("contents").select(CONTENT_COLS).eq("status", "publicado").order("published_at", { ascending: false, nullsFirst: false });
      if (f.q?.trim()) q = q.textSearch("fts", f.q.trim(), { type: "websearch", config: "portuguese" });
      if (f.category) q = q.eq("category_id", f.category);
      if (f.type) q = q.eq("type", f.type as Tables<"contents">["type"]);
      if (f.theme) q = q.contains("themes", [f.theme]);
      if (f.author) q = q.eq("author", f.author);
      if (opts.featured) q = q.eq("featured", true);
      if (opts.limit) q = q.limit(opts.limit);
      return unwrap(await q) as unknown as Content[];
    },
  });
}

export function useContent(slug: string | undefined) {
  return useQuery({
    queryKey: ["content", slug],
    enabled: !!slug,
    queryFn: async () => unwrap(await supabase.from("contents").select("*, category:categories(slug, name)").eq("slug", slug!).maybeSingle()) as Content | null,
  });
}

export function useDailyMessage() {
  return useQuery({
    queryKey: ["daily"],
    queryFn: async (): Promise<Tables<"daily_messages"> | null> => {
      const { data, error } = await supabase.from("daily_messages").select("*").order("day", { ascending: false }).limit(1).maybeSingle();
      if (error) throw error;
      return data;
    },
    staleTime: 30 * 60_000,
  });
}

export function useAnnouncements(limit = 3) {
  return useQuery({
    queryKey: ["announcements", limit],
    queryFn: async () => unwrap(await supabase.from("announcements").select("*").eq("published", true).order("created_at", { ascending: false }).limit(limit)),
    staleTime: 10 * 60_000,
  });
}

/* ---------------- Dados pessoais ---------------- */
export function useMine<T extends keyof MineTables>(table: T, opts: { limit?: number; order?: string } = {}) {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["mine", table, user?.id, opts],
    enabled: !!user,
    queryFn: async () => {
      const order = opts.order ?? (table === "history" ? "visited_at" : table === "reading_progress" ? "updated_at" : "created_at");
      // Consulta genérica: as tabelas pessoais compartilham a coluna user_id (o RLS também filtra pelo dono)
      let q = supabase.from(table as "favorites").select("*").eq("user_id", user!.id).order(order as "created_at", { ascending: false });
      if (opts.limit) q = q.limit(opts.limit);
      return unwrap(await q) as unknown as MineTables[T][];
    },
  });
}
interface MineTables {
  favorites: Tables<"favorites">;
  saved_items: Tables<"saved_items">;
  notes: Tables<"notes">;
  highlights: Tables<"highlights">;
  history: Tables<"history">;
  reading_progress: Tables<"reading_progress">;
  reflections: Tables<"reflections">;
  prayers: Tables<"prayers">;
  notifications: Tables<"notifications">;
}

export function useUnreadCount() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["unread", user?.id],
    enabled: !!user,
    refetchInterval: 120_000,
    queryFn: async () => {
      const { count, error } = await supabase.from("notifications").select("id", { count: "exact", head: true }).eq("user_id", user!.id).is("read_at", null);
      if (error) throw error;
      return count ?? 0;
    },
  });
}

export function useAchievements() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["achievements", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const [all, mine] = await Promise.all([
        supabase.from("achievements").select("*").order("sort"),
        supabase.from("user_achievements").select("achievement_id, unlocked_at").eq("user_id", user!.id),
      ]);
      const got = new Map((unwrap(mine) ?? []).map(x => [x.achievement_id, x.unlocked_at]));
      return (unwrap(all) ?? []).map(a => ({ ...a, unlocked_at: got.get(a.id) ?? null }));
    },
  });
}

export function useActivityDays(days = 28) {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["activity", user?.id, days],
    enabled: !!user,
    queryFn: async () => {
      const since = new Date(Date.now() - days * 86400_000).toISOString().slice(0, 10);
      return unwrap(await supabase.from("activity_days").select("day, actions").eq("user_id", user!.id).gte("day", since).order("day"));
    },
  });
}

/** Favoritar / salvar com alternância (adiciona ou remove). */
export function useToggleItem(table: CollectionTable) {
  const qc = useQueryClient();
  const { user } = useAuth();
  return useMutation({
    mutationFn: async (item: { kind: ItemKind; ref: string; title: string; excerpt?: string; link?: string | null; on: boolean }) => {
      if (!user) throw new Error("Entre na sua conta para salvar.");
      if (item.on) {
        unwrap(await supabase.from(table).delete().eq("user_id", user.id).eq("kind", item.kind).eq("ref", item.ref));
        return false;
      }
      unwrap(
        await supabase.from(table).upsert(
          { user_id: user.id, kind: item.kind, ref: item.ref, title: item.title.slice(0, 200), excerpt: (item.excerpt ?? "").slice(0, 1200), link: item.link ?? null },
          { onConflict: "user_id,kind,ref", ignoreDuplicates: true },
        ),
      );
      if (table === "favorites") void supabase.rpc("refresh_achievements");
      return true;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["mine", table] });
      void qc.invalidateQueries({ queryKey: ["item-state"] });
    },
  });
}

/** Estado de um item (favoritado? salvo?) para o usuário atual. */
export function useItemState(kind: ItemKind, ref: string | undefined) {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["item-state", user?.id, kind, ref],
    enabled: !!user && !!ref,
    queryFn: async () => {
      const [f, s] = await Promise.all([
        supabase.from("favorites").select("id").eq("user_id", user!.id).eq("kind", kind).eq("ref", ref!).maybeSingle(),
        supabase.from("saved_items").select("id").eq("user_id", user!.id).eq("kind", kind).eq("ref", ref!).maybeSingle(),
      ]);
      return { fav: !!f.data, saved: !!s.data };
    },
  });
}

/** Registra visita (histórico) e progresso. Silencioso em caso de falha. */
export async function trackVisit(userId: string, v: { kind: ItemKind; ref: string; title: string; link: string | null }) {
  await supabase
    .from("history")
    .upsert({ user_id: userId, kind: v.kind, ref: v.ref, title: v.title.slice(0, 200), link: v.link, visited_at: new Date().toISOString() }, { onConflict: "user_id,kind,ref" });
}

export async function saveProgress(userId: string, p: { kind: ItemKind; ref: string; title: string; link: string | null; position: number; completed?: boolean }) {
  await supabase.from("reading_progress").upsert(
    {
      user_id: userId,
      kind: p.kind,
      ref: p.ref,
      title: p.title.slice(0, 200),
      link: p.link,
      position: Math.max(0, Math.min(1, Math.round(p.position * 1000) / 1000)),
      completed: p.completed ?? p.position >= 0.95,
    },
    { onConflict: "user_id,kind,ref" },
  );
}

/** Registra a atividade do dia uma vez por dia e por usuário (sequência e conquistas). */
export async function registerActivityOnce(userId: string) {
  const key = `honra.activity.${userId}`;
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
  if (localStorage.getItem(key) === today) return null;
  const { data, error } = await supabase.rpc("register_activity");
  if (!error) localStorage.setItem(key, today);
  return data;
}
