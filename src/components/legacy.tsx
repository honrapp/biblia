/* Integração com o guia bíblico preservado: exibição na rota "/", sincronização de leitura,
   histórico, marcações e favoritos de versículos (dados no Supabase, protegidos por RLS). */
import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { supabase, friendlyError } from "../lib/supabase";
import { guideToast, lastGuideHash, lastGuideRoute, toInternalLink, type RouteDetail, type VersesDetail } from "../lib/bridge";
import { registerActivityOnce, saveProgress, trackVisit } from "../lib/queries";
import { useAuth } from "../auth/AuthProvider";
import { Button, Field, Modal, Textarea, cx } from "./ui";

export const HIGHLIGHT_COLORS = [
  { id: "amarelo", label: "Amarelo", hex: "#D2A84E" },
  { id: "verde", label: "Verde", hex: "#7FA37A" },
  { id: "azul", label: "Azul", hex: "#6E9CC4" },
  { id: "rosa", label: "Rosa", hex: "#D48A9A" },
  { id: "lilas", label: "Lilás", hex: "#A28CC9" },
] as const;
export type HighlightColor = (typeof HIGHLIGHT_COLORS)[number]["id"];
export const colorHex = (c: string) => HIGHLIGHT_COLORS.find(x => x.id === c)?.hex ?? "#D2A84E";

/** [1,2,3,5] → "1-3,5" */
export function compressVerses(vs: number[]): string {
  const s = [...new Set(vs)].sort((a, b) => a - b);
  const out: string[] = [];
  for (let i = 0; i < s.length; i++) {
    const start = s[i];
    while (i + 1 < s.length && s[i + 1] === s[i] + 1) i++;
    out.push(start === s[i] ? `${start}` : `${start}-${s[i]}`);
  }
  return out.join(",");
}
/** "1-3,5" → [1,2,3,5] */
export function expandVerses(spec: string): number[] {
  const out: number[] = [];
  for (const part of spec.split(",")) {
    const [a, b] = part.split("-").map(Number);
    if (!Number.isFinite(a)) continue;
    const end = Number.isFinite(b) ? Math.min(b, a + 200) : a;
    for (let v = a; v <= end; v++) out.push(v);
  }
  return out;
}
export const verseRef = (book: string, ch: number, verses: number[]) => `${book}.${ch}:${compressVerses(verses)}`.slice(0, 200);

/** Rota "/": mostra o guia (esconde a área React) e pede ao guia que desenhe a rota do hash atual. */
export function LegacyHost() {
  const { hash } = useLocation();
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("app-mode");
    return () => root.classList.add("app-mode");
  }, []);
  useEffect(() => {
    // Navegações feitas pelo React (pushState) não disparam "hashchange": avisamos o guia.
    const id = requestAnimationFrame(() => {
      if (lastGuideHash() !== location.hash) window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    return () => cancelAnimationFrame(id);
  }, [hash]);
  return null;
}

/** Avisa o guia a cada troca de tela, para marcar o menu e fechar a gaveta. */
export function AppRouteSync() {
  const { pathname } = useLocation();
  useEffect(() => {
    const id = requestAnimationFrame(() => window.dispatchEvent(new CustomEvent("honra:approute", { detail: { path: pathname } })));
    return () => cancelAnimationFrame(id);
  }, [pathname]);
  return null;
}

/** Intercepta links internos (do guia e do React) para navegar sem recarregar a página. */
export function LinkInterceptor() {
  const navigate = useNavigate();
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href || a.target === "_blank" || a.hasAttribute("download") || a.getAttribute("rel")?.includes("external")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (/\.[a-z0-9]{2,5}$/i.test(url.pathname)) return; // arquivos
      const raw = a.getAttribute("href") || "";
      if (a.id === "moreBtn" || a.getAttribute("role") === "button") return; // botões do guia (ex.: "Mais")
      if (raw.startsWith("#") && location.pathname === "/") return; // navegação interna do guia
      if (url.pathname === "/" && location.pathname === "/") return;
      e.preventDefault();
      // Links do guia ("#/biblia") clicados numa tela da conta voltam ao guia, não a "/inicio#/biblia"
      if (raw.startsWith("#/")) return navigate("/" + raw);
      navigate(url.pathname + url.search + url.hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [navigate]);
  return null;
}

/** Sincroniza o guia com a conta: leitura, histórico, marcações e ações nos versículos. */
export function LegacySync() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [pending, setPending] = useState<VersesDetail | null>(null);
  const [noteText, setNoteText] = useState("");
  const [color, setColor] = useState<HighlightColor>("amarelo");
  const [busy, setBusy] = useState(false);
  const seen = useRef(new Map<string, number>());

  const paint = useCallback(
    async (d: RouteDetail) => {
      const body = document.querySelector<HTMLElement>(".rbody");
      if (!user || !body || !d.book || !d.ch) return;
      const [hl, fav] = await Promise.all([
        supabase.from("highlights").select("verses, color").eq("user_id", user.id).eq("book", d.book).eq("chapter", d.ch),
        supabase.from("favorites").select("ref").eq("user_id", user.id).eq("kind", "versiculo").like("ref", `${d.book}.${d.ch}:%`),
      ]);
      if (body.dataset.book !== d.book || Number(body.dataset.ch) !== d.ch) return; // o leitor mudou de capítulo
      body.querySelectorAll<HTMLElement>(".v.u-mark, .v.u-fav").forEach(el => {
        el.classList.remove("u-mark", "u-fav");
        el.style.removeProperty("--mc");
      });
      for (const h of hl.data ?? []) {
        for (const v of h.verses) {
          const el = body.querySelector<HTMLElement>(`.v[data-v="${v}"]`);
          if (el) {
            el.classList.add("u-mark");
            el.style.setProperty("--mc", colorHex(h.color));
          }
        }
      }
      for (const f of fav.data ?? []) {
        for (const v of expandVerses(f.ref.split(":")[1] ?? "")) body.querySelector(`.v[data-v="${v}"]`)?.classList.add("u-fav");
      }
    },
    [user],
  );

  // Leitura e navegação no guia → histórico, progresso, atividade do dia
  useEffect(() => {
    if (!user) return;
    const onRoute = (e: CustomEvent<RouteDetail>) => {
      const d = e.detail;
      const link = ("/" + (d.hash || "")).slice(0, 300);
      let item: { kind: "capitulo" | "guia"; ref: string; title: string } | null = null;
      if (d.reader && d.book && d.ch) item = { kind: "capitulo", ref: `${d.book}.${d.ch}`, title: `${d.bookName ?? d.book} ${d.ch}` };
      else if (d.path && d.path !== "/" && !d.path.startsWith("/busca")) item = { kind: "guia", ref: d.path.slice(0, 200), title: d.title || d.path };
      if (item) {
        const key = item.kind + item.ref;
        const last = seen.current.get(key) ?? 0;
        if (Date.now() - last > 5 * 60_000) {
          seen.current.set(key, Date.now());
          void trackVisit(user.id, { ...item, link }).catch(() => undefined);
          if (item.kind === "capitulo") void saveProgress(user.id, { ...item, link, position: 1, completed: true }).catch(() => undefined);
          void registerActivityOnce(user.id).catch(() => undefined);
          void qc.invalidateQueries({ queryKey: ["mine"] });
        }
      }
      if (d.reader) void paint(d);
    };
    window.addEventListener("honra:route", onRoute);
    const cur = lastGuideRoute();
    if (cur?.reader && location.pathname === "/") void paint(cur);
    return () => window.removeEventListener("honra:route", onRoute);
  }, [user, paint, qc]);

  const saveFavorite = useCallback(
    async (d: VersesDetail) => {
    if (!user) return;
    const ref = verseRef(d.book, d.ch, d.verses);
    // Favoritar de novo um trecho que já está nos favoritos remove o favorito (alternância)
    const existing = await supabase.from("favorites").select("id, ref").eq("user_id", user.id).eq("kind", "versiculo").like("ref", `${d.book}.${d.ch}:%`);
    const sel = new Set(d.verses);
    const overlap = (existing.data ?? []).filter(f => expandVerses(f.ref.split(":")[1] ?? "").some(v => sel.has(v)));
    const covered = new Set(overlap.flatMap(f => expandVerses(f.ref.split(":")[1] ?? "")));
    if (overlap.length && d.verses.every(v => covered.has(v))) {
      const del = await supabase.from("favorites").delete().in("id", overlap.map(f => f.id));
      guideToast(del.error ? friendlyError(del.error) : "Removido dos favoritos");
      if (!del.error) {
        void qc.invalidateQueries({ queryKey: ["mine", "favorites"] });
        const r = lastGuideRoute();
        if (r) void paint(r);
      }
      return;
    }
    const { error } = await supabase
      .from("favorites")
      .upsert({ user_id: user.id, kind: "versiculo", ref, title: d.label.slice(0, 200), excerpt: d.text.slice(0, 1200), link: toInternalLink(d.url) }, { onConflict: "user_id,kind,ref", ignoreDuplicates: true });
    guideToast(error ? friendlyError(error) : "Adicionado aos favoritos");
    if (!error) {
      void supabase.rpc("refresh_achievements");
      void qc.invalidateQueries({ queryKey: ["mine", "favorites"] });
      const r = lastGuideRoute();
      if (r) void paint(r);
    }
    },
    [user, qc, paint],
  );

  // Ações da barra de seleção de versículos do guia
  useEffect(() => {
    const onVerses = (e: CustomEvent<VersesDetail>) => {
      const d = e.detail;
      if (!user) {
        guideToast("Entre na sua conta para salvar versículos");
        navigate(`/entrar?next=${encodeURIComponent("/" + location.hash)}`);
        return;
      }
      if (d.action === "fav") void saveFavorite(d);
      else {
        setNoteText("");
        setColor("amarelo");
        setPending(d);
      }
    };
    window.addEventListener("honra:verses", onVerses);
    return () => window.removeEventListener("honra:verses", onVerses);
  }, [user, navigate, saveFavorite]);

  async function confirm() {
    if (!user || !pending) return;
    setBusy(true);
    const d = pending;
    const ref = verseRef(d.book, d.ch, d.verses);
    const link = toInternalLink(d.url);
    const res =
      d.action === "mark"
        ? await supabase.from("highlights").insert({ user_id: user.id, kind: "versiculo", ref, title: d.label.slice(0, 200), book: d.book, chapter: d.ch, verses: d.verses.slice(0, 200), excerpt: d.text.slice(0, 2000), color, link })
        : await supabase.from("notes").insert({ user_id: user.id, kind: "versiculo", ref, title: d.label.slice(0, 200), excerpt: d.text.slice(0, 1200), body: noteText.trim().slice(0, 10000), link });
    setBusy(false);
    if (res.error) {
      guideToast(friendlyError(res.error));
      return;
    }
    setPending(null);
    guideToast(d.action === "mark" ? "Trecho marcado" : "Anotação salva no Meu Espaço");
    void supabase.rpc("refresh_achievements");
    void qc.invalidateQueries({ queryKey: ["mine"] });
    const r = lastGuideRoute();
    if (r) void paint(r);
  }

  const isNote = pending?.action === "note";
  return (
    <Modal
      open={!!pending}
      onClose={() => setPending(null)}
      title={isNote ? "Nova anotação" : "Marcar trecho"}
      footer={
        <>
          <Button variant="ghost" onClick={() => setPending(null)}>
            Cancelar
          </Button>
          <Button loading={busy} disabled={isNote && !noteText.trim()} onClick={() => void confirm()}>
            Salvar
          </Button>
        </>
      }
    >
      {pending && (
        <div className="flex flex-col gap-4">
          <blockquote className="scripture rounded-lg bg-card-2 p-3 text-[0.95rem]">
            <strong className="mb-1 block font-sans text-sm text-earth">{pending.label}</strong>
            {pending.text.length > 420 ? pending.text.slice(0, 420) + "…" : pending.text}
          </blockquote>
          {isNote ? (
            <Field label="Sua anotação">{p => <Textarea {...p} value={noteText} onChange={e => setNoteText(e.target.value)} maxLength={10000} rows={5} autoFocus placeholder="O que Deus falou com você neste trecho?" />}</Field>
          ) : (
            <fieldset>
              <legend className="mb-2 text-sm font-medium">Cor da marcação</legend>
              <div className="flex flex-wrap gap-2">
                {HIGHLIGHT_COLORS.map(c => (
                  <label key={c.id} className={cx("flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-3", color === c.id ? "border-primary bg-primary-soft" : "border-line-strong")}>
                    <input type="radio" name="hl-color" value={c.id} checked={color === c.id} onChange={() => setColor(c.id)} className="sr-only" />
                    <span className="size-5 rounded-full" style={{ background: c.hex }} aria-hidden />
                    <span className="text-sm">{c.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}
        </div>
      )}
    </Modal>
  );
}
