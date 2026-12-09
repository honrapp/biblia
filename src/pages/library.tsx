/* Biblioteca: conteúdos publicados (busca e filtros) e página de leitura com favoritos, salvos, anotações, marcações e progresso. */
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { ArrowLeft, Bookmark, BookmarkCheck, Clock, FileText, Headphones, Heart, Highlighter, Image as ImageIcon, PenLine, Search, Share2, SlidersHorizontal, Trash2, Video, X } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase, friendlyError } from "../lib/supabase";
import { CONTENT_TYPE_LABEL, INTERESTS } from "../lib/catalog";
import { formatDate } from "../lib/format";
import { Markdown } from "../lib/markdown";
import { saveProgress, trackVisit, useCategories, useContent, useContents, useItemState, useToggleItem, type Content } from "../lib/queries";
import { useAuth } from "../auth/AuthProvider";
import { colorHex, HIGHLIGHT_COLORS } from "../components/legacy";
import { toast } from "../components/toast";
import { Badge, Button, ButtonLink, Card, EmptyState, ErrorState, Field, IconButton, Input, Modal, PageHeader, Select, Skeleton, SkeletonList, Textarea, cx } from "../components/ui";
import { useTitle } from "../hooks/useTitle";

const typeIcon = { texto: FileText, audio: Headphones, video: Video, imagem: ImageIcon } as const;

export function ContentCard({ c, compact }: { c: Content; compact?: boolean }) {
  const Icon = typeIcon[c.type] ?? FileText;
  return (
    <Link to={`/biblioteca/${c.slug}`} className="group flex h-full flex-col overflow-hidden h-card transition-colors hover:border-line-strong">
      {c.cover_url && !compact && (
        <img src={c.cover_url} alt="" loading="lazy" decoding="async" width={640} height={360} sizes="(min-width: 1024px) 400px, 90vw" className="aspect-video w-full object-cover" />
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
          <Badge tone="primary">
            <Icon className="size-3.5" aria-hidden /> {CONTENT_TYPE_LABEL[c.type]}
          </Badge>
          {c.category && <span>{c.category.name}</span>}
          {c.duration_minutes ? (
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5" aria-hidden /> {c.duration_minutes} min
            </span>
          ) : null}
        </div>
        <h3 className="text-lg leading-snug group-hover:text-primary">{c.title}</h3>
        {c.summary && <p className="line-clamp-2 text-sm text-muted">{c.summary}</p>}
      </div>
    </Link>
  );
}

export function LibraryPage() {
  useTitle("Biblioteca");
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const filters = {
    q: params.get("q") ?? "",
    category: params.get("categoria") ?? "",
    type: params.get("tipo") ?? "",
    theme: params.get("tema") ?? "",
    author: params.get("autor") ?? "",
  };
  const cats = useCategories();
  const list = useContents(filters);
  const authors = useQuery({
    queryKey: ["authors"],
    queryFn: async () => {
      const { data } = await supabase.from("contents").select("author").eq("status", "publicado");
      return [...new Set((data ?? []).map(d => d.author).filter(Boolean))].sort();
    },
    staleTime: 10 * 60_000,
  });

  const set = (k: string, v: string) => {
    const p = new URLSearchParams(params);
    if (v) p.set(k, v);
    else p.delete(k);
    setParams(p, { replace: true });
  };
  useEffect(() => {
    const t = setTimeout(() => {
      if (q !== (params.get("q") ?? "")) set("q", q.trim().slice(0, 100));
    }, 350);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);
  const active = Object.values(filters).some(Boolean);
  const nFilters = [filters.category, filters.theme, filters.type, filters.author].filter(Boolean).length;
  const [showSearch, setShowSearch] = useState(!!filters.q);
  const [showFilters, setShowFilters] = useState(nFilters > 0);
  const searchRef = useRef<HTMLInputElement>(null);
  const toolBtn = (on: boolean) =>
    cx("relative inline-grid size-11 place-items-center rounded-full transition-colors", on ? "bg-primary-soft text-primary" : "text-ink hover:bg-card-2");

  return (
    <>
      <PageHeader eyebrow="Biblioteca" title="Conteúdos para crescer na fé" lead="Devocionais, estudos e guias preparados pela equipe Honra. Salve, anote e continue de onde parou." />
      <div className="mb-4 flex items-center gap-1 border-b border-line pb-2">
        <p className="mr-auto text-sm text-muted" role="status">
          {list.data ? `${list.data.length} ${list.data.length === 1 ? "conteúdo" : "conteúdos"}` : "Carregando…"}
        </p>
        <button
          type="button"
          className={cx(toolBtn(showSearch || !!filters.q), "lg:hidden")}
          aria-expanded={showSearch}
          aria-controls="bib-busca"
          aria-label="Buscar"
          onClick={() => {
            const open = !showSearch;
            setShowSearch(open);
            if (open) requestAnimationFrame(() => searchRef.current?.focus());
          }}
        >
          <Search className="size-[21px]" aria-hidden />
        </button>
        <button type="button" className={cx(toolBtn(showFilters || nFilters > 0), "lg:hidden")} aria-expanded={showFilters} aria-controls="bib-filtros" aria-label="Filtros" onClick={() => setShowFilters(v => !v)}>
          <SlidersHorizontal className="size-[21px]" aria-hidden />
          {nFilters > 0 && <span className="absolute right-0.5 top-0.5 grid min-w-4 place-items-center rounded-full bg-primary px-1 text-[0.62rem] font-semibold leading-4 text-on-primary">{nFilters}</span>}
        </button>
        {active && (
          <button
            type="button"
            className={toolBtn(false)}
            aria-label="Limpar busca e filtros"
            onClick={() => {
              setQ("");
              setParams(new URLSearchParams(), { replace: true });
            }}
          >
            <X className="size-[21px]" aria-hidden />
          </button>
        )}
      </div>
      {/* desktop: busca e filtros sempre visíveis, na mesma linha */}
      <div className="mb-6 lg:flex lg:items-center lg:gap-2">
      <form role="search" id="bib-busca" onSubmit={e => e.preventDefault()} className={cx("mb-4 lg:mb-0 lg:block lg:min-w-60 lg:flex-1", showSearch ? "block" : "hidden")}>
        <label htmlFor="busca-bib" className="sr-only">
          Buscar na biblioteca
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
          <Input ref={searchRef} id="busca-bib" type="search" inputMode="search" enterKeyHint="search" placeholder="Buscar por título, tema ou autor" value={q} onChange={e => setQ(e.target.value)} className="pl-11" />
        </div>
      </form>
      <div id="bib-filtros" className={cx("h-filters grid-cols-2 gap-2 sm:grid-cols-4 lg:flex lg:flex-[0_1_auto] lg:[&>.h-dd]:w-44", showFilters ? "grid" : "hidden")}>
        <Select aria-label="Categoria" value={filters.category} onChange={e => set("categoria", e.target.value)}>
          <option value="">Categorias</option>
          {cats.data?.map(c => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Select>
        <Select aria-label="Tema" value={filters.theme} onChange={e => set("tema", e.target.value)}>
          <option value="">Temas</option>
          {INTERESTS.map(t => (
            <option key={t}>{t}</option>
          ))}
        </Select>
        <Select aria-label="Formato" value={filters.type} onChange={e => set("tipo", e.target.value)}>
          <option value="">Formatos</option>
          {Object.entries(CONTENT_TYPE_LABEL).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </Select>
        <Select aria-label="Autor" value={filters.author} onChange={e => set("autor", e.target.value)}>
          <option value="">Autores</option>
          {authors.data?.map(a => (
            <option key={a}>{a}</option>
          ))}
        </Select>
      </div>
      </div>
      {list.isLoading ? (
        <SkeletonList rows={4} />
      ) : list.error ? (
        <ErrorState message={friendlyError(list.error)} onRetry={() => void list.refetch()} />
      ) : list.data?.length ? (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.data.map(c => (
            <li key={c.id}>
              <ContentCard c={c} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState icon={<Search className="size-6" aria-hidden />} title="Nada encontrado">
          Tente outras palavras ou remova algum filtro.
        </EmptyState>
      )}
    </>
  );
}

function MediaBlock({ c }: { c: Content }) {
  if (!c.media_url) return null;
  if (c.type === "audio") return <audio controls preload="none" src={c.media_url} className="mb-6 w-full" aria-label={`Áudio: ${c.title}`} />;
  if (c.type === "imagem") return <img src={c.media_url} alt={c.summary || c.title} loading="lazy" decoding="async" className="mb-6 w-full rounded-xl" />;
  if (c.type === "video") {
    const yt = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([\w-]{11})/.exec(c.media_url);
    if (yt)
      return (
        <div className="mb-6 aspect-video overflow-hidden rounded-xl bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${yt[1]}`}
            title={c.title}
            loading="lazy"
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            className="size-full"
          />
        </div>
      );
    return <video controls preload="metadata" src={c.media_url} poster={c.cover_url ?? undefined} className="mb-6 w-full rounded-xl bg-black" />;
  }
  return null;
}

export function ContentPage() {
  const { slug } = useParams();
  const content = useContent(slug);
  const c = content.data;
  useTitle(c?.title ?? "Biblioteca");
  const { user } = useAuth();
  const qc = useQueryClient();
  const state = useItemState("conteudo", c?.slug);
  const fav = useToggleItem("favorites");
  const save = useToggleItem("saved_items");
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteBody, setNoteBody] = useState("");
  const [selection, setSelection] = useState("");
  const articleRef = useRef<HTMLDivElement>(null);
  const maxPos = useRef(0);

  const mine = useQuery({
    queryKey: ["content-mine", user?.id, c?.slug],
    enabled: !!user && !!c,
    queryFn: async () => {
      const [n, h, p] = await Promise.all([
        supabase.from("notes").select("*").eq("user_id", user!.id).eq("kind", "conteudo").eq("ref", c!.slug).order("created_at", { ascending: false }),
        supabase.from("highlights").select("*").eq("user_id", user!.id).eq("kind", "conteudo").eq("ref", c!.slug).order("created_at", { ascending: false }),
        supabase.from("reading_progress").select("position, completed").eq("user_id", user!.id).eq("kind", "conteudo").eq("ref", c!.slug).maybeSingle(),
      ]);
      return { notes: n.data ?? [], highlights: h.data ?? [], progress: p.data };
    },
  });

  // Histórico + retomada da posição de leitura
  useEffect(() => {
    if (!user || !c) return;
    void trackVisit(user.id, { kind: "conteudo", ref: c.slug, title: c.title, link: `/biblioteca/${c.slug}` });
  }, [user, c]);
  const resumed = useRef(false);
  useEffect(() => {
    const pos = Number(mine.data?.progress?.position ?? 0);
    if (resumed.current || !mine.data || !articleRef.current) return;
    resumed.current = true;
    maxPos.current = pos;
    if (pos > 0.05 && pos < 0.95) {
      const el = articleRef.current;
      const top = el.getBoundingClientRect().top + scrollY + el.offsetHeight * pos - innerHeight * 0.3;
      setTimeout(() => window.scrollTo({ top, behavior: "smooth" }), 150);
      toast("Retomando de onde você parou", "info");
    }
  }, [mine.data]);
  useEffect(() => {
    if (!user || !c) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      const el = articleRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const pos = Math.max(0, Math.min(1, (innerHeight - r.top) / Math.max(1, r.height)));
      if (pos <= maxPos.current + 0.02) return;
      maxPos.current = pos;
      clearTimeout(t);
      t = setTimeout(() => {
        void saveProgress(user.id, { kind: "conteudo", ref: c.slug, title: c.title, link: `/biblioteca/${c.slug}`, position: pos }).then(() => {
          if (pos >= 0.95) void supabase.rpc("refresh_achievements");
          void qc.invalidateQueries({ queryKey: ["mine", "reading_progress"] });
        });
      }, 800);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      clearTimeout(t);
    };
  }, [user, c, qc]);

  // Seleção de texto para marcar
  useEffect(() => {
    const onSel = () => {
      const s = document.getSelection();
      const txt = s && !s.isCollapsed && articleRef.current?.contains(s.anchorNode) ? s.toString().trim() : "";
      setSelection(txt.slice(0, 2000));
    };
    document.addEventListener("selectionchange", onSel);
    return () => document.removeEventListener("selectionchange", onSel);
  }, []);

  const highlightedBody = useMemo(() => c?.body ?? "", [c?.body]);

  if (content.isLoading)
    return (
      <div className="flex flex-col gap-4">
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  if (content.error) return <ErrorState message={friendlyError(content.error)} onRetry={() => void content.refetch()} />;
  if (!c)
    return (
      <EmptyState title="Conteúdo não encontrado" action={<ButtonLink to="/biblioteca">Voltar à biblioteca</ButtonLink>}>
        Ele pode ter sido removido ou ainda não foi publicado.
      </EmptyState>
    );

  const requireUser = () => {
    if (user) return true;
    toast("Entre na sua conta para salvar", "info");
    return false;
  };
  const item = { kind: "conteudo" as const, ref: c.slug, title: c.title, excerpt: c.summary, link: `/biblioteca/${c.slug}` };

  async function share() {
    const url = `${location.origin}/biblioteca/${c!.slug}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: c!.title, text: c!.summary, url });
      } catch {
        /* cancelado */
      }
    } else {
      await navigator.clipboard.writeText(url).catch(() => undefined);
      toast("Link copiado");
    }
  }

  async function addNote() {
    if (!user || !noteBody.trim()) return;
    const { error } = await supabase.from("notes").insert({ user_id: user.id, kind: "conteudo", ref: c!.slug, title: c!.title, excerpt: selection.slice(0, 1200), body: noteBody.trim(), link: `/biblioteca/${c!.slug}` });
    if (error) return toast(friendlyError(error), "error");
    setNoteOpen(false);
    setNoteBody("");
    toast("Anotação salva");
    void supabase.rpc("refresh_achievements");
    void mine.refetch();
  }

  async function addHighlight(color: string) {
    if (!requireUser() || !selection) return;
    const { error } = await supabase.from("highlights").insert({ user_id: user!.id, kind: "conteudo", ref: c!.slug, title: c!.title, excerpt: selection, color, link: `/biblioteca/${c!.slug}` });
    if (error) return toast(friendlyError(error), "error");
    document.getSelection()?.removeAllRanges();
    setSelection("");
    toast("Trecho marcado");
    void supabase.rpc("refresh_achievements");
    void mine.refetch();
  }

  async function remove(table: "notes" | "highlights", id: string) {
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) return toast(friendlyError(error), "error");
    void mine.refetch();
  }

  const isFav = state.data?.fav ?? false;
  const isSaved = state.data?.saved ?? false;

  return (
    <article>
      <Link to="/biblioteca" className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden /> Biblioteca
      </Link>
      <header className="mb-6">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-muted">
          <Badge tone="primary">{CONTENT_TYPE_LABEL[c.type]}</Badge>
          {c.category && (
            <Link to={`/biblioteca?categoria=${c.category_id}`} className="underline-offset-4 hover:underline">
              {c.category.name}
            </Link>
          )}
          {c.duration_minutes ? <span>· {c.duration_minutes} min</span> : null}
        </div>
        <h1 tabIndex={-1} className="h-title outline-none">{c.title}</h1>
        {c.summary && <p className="mt-3 text-lg text-muted">{c.summary}</p>}
        <p className="mt-3 text-sm text-muted">
          {c.author && (
            <Link to={`/biblioteca?autor=${encodeURIComponent(c.author)}`} className="font-medium text-ink underline-offset-4 hover:underline">
              {c.author}
            </Link>
          )}
          {c.published_at && <> · {formatDate(c.published_at)}</>}
        </p>
        {mine.data?.progress && <p className="mt-2 text-sm text-muted">{mine.data.progress.completed ? "✓ Leitura concluída" : `Você leu ${Math.round(Number(mine.data.progress.position) * 100)}%`}</p>}
        <div className="mt-4 flex flex-wrap gap-2" role="toolbar" aria-label="Ações do conteúdo">
          <Button variant={isFav ? "secondary" : "outline"} size="sm" aria-pressed={isFav} loading={fav.isPending} onClick={() => requireUser() && fav.mutate({ ...item, on: isFav }, { onSuccess: on => toast(on ? "Adicionado aos favoritos" : "Removido dos favoritos"), onError: e => toast(friendlyError(e), "error") })}>
            <Heart className={cx("size-4", isFav && "fill-current")} aria-hidden /> {isFav ? "Favorito" : "Favoritar"}
          </Button>
          <Button variant={isSaved ? "secondary" : "outline"} size="sm" aria-pressed={isSaved} loading={save.isPending} onClick={() => requireUser() && save.mutate({ ...item, on: isSaved }, { onSuccess: on => toast(on ? "Salvo para depois" : "Removido dos salvos"), onError: e => toast(friendlyError(e), "error") })}>
            {isSaved ? <BookmarkCheck className="size-4" aria-hidden /> : <Bookmark className="size-4" aria-hidden />} {isSaved ? "Salvo" : "Salvar"}
          </Button>
          <Button variant="outline" size="sm" onClick={() => requireUser() && setNoteOpen(true)}>
            <PenLine className="size-4" aria-hidden /> Anotar
          </Button>
          <Button variant="outline" size="sm" onClick={() => void share()}>
            <Share2 className="size-4" aria-hidden /> Compartilhar
          </Button>
        </div>
      </header>

      {c.cover_url && c.type === "texto" && <img src={c.cover_url} alt="" loading="lazy" decoding="async" className="mb-6 aspect-video w-full rounded-xl object-cover" />}
      <MediaBlock c={c} />
      <div ref={articleRef}>
        <Markdown source={highlightedBody} />
      </div>

      {c.themes.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {c.themes.map(t => (
            <Link key={t} to={`/biblioteca?tema=${encodeURIComponent(t)}`} className="inline-flex min-h-11 items-center rounded-full border border-line-strong px-3 text-sm hover:bg-card-2">
              {t}
            </Link>
          ))}
        </div>
      )}

      {/* Barra de marcação (aparece ao selecionar texto) */}
      {selection && (
        <div role="toolbar" aria-label="Marcar trecho selecionado" className="fixed inset-x-3 bottom-[calc(84px+env(safe-area-inset-bottom))] z-50 mx-auto flex max-w-md items-center gap-2 rounded-2xl border border-line bg-card p-2 shadow-xl lg:bottom-6">
          <Highlighter className="ml-2 size-5 shrink-0 text-primary" aria-hidden />
          <span className="flex-1 text-sm font-medium">Marcar</span>
          {HIGHLIGHT_COLORS.map(col => (
            <button key={col.id} type="button" onClick={() => void addHighlight(col.id)} className="grid size-11 place-items-center rounded-full hover:bg-card-2" aria-label={`Marcar em ${col.label.toLowerCase()}`}>
              <span className="size-6 rounded-full" style={{ background: col.hex }} />
            </button>
          ))}
          <IconButton label="Anotar o trecho" onClick={() => requireUser() && setNoteOpen(true)}>
            <PenLine className="size-5" aria-hidden />
          </IconButton>
        </div>
      )}

      {user && ((mine.data?.highlights.length ?? 0) > 0 || (mine.data?.notes.length ?? 0) > 0) && (
        <section className="mt-10 flex flex-col gap-3" aria-labelledby="h-minhas">
          <h2 id="h-minhas" className="text-xl">
            Suas marcações e anotações
          </h2>
          {mine.data!.highlights.map(h => (
            <Card key={h.id} as="div" className="flex items-start gap-3">
              <span className="mt-1 h-10 w-1.5 shrink-0 rounded-full" style={{ background: colorHex(h.color) }} aria-hidden />
              <p className="scripture flex-1 text-[0.95rem]">“{h.excerpt}”</p>
              <IconButton label="Remover marcação" onClick={() => void remove("highlights", h.id)}>
                <Trash2 className="size-4" aria-hidden />
              </IconButton>
            </Card>
          ))}
          {mine.data!.notes.map(n => (
            <Card key={n.id} as="div" className="flex items-start gap-3">
              <PenLine className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
              <div className="flex-1">
                {n.excerpt && <p className="scripture mb-1 text-sm text-muted">“{n.excerpt}”</p>}
                <p className="whitespace-pre-wrap">{n.body}</p>
              </div>
              <IconButton label="Remover anotação" onClick={() => void remove("notes", n.id)}>
                <Trash2 className="size-4" aria-hidden />
              </IconButton>
            </Card>
          ))}
        </section>
      )}

      {!user && (
        <Card className="mt-10 text-center">
          <p className="mb-3">Crie uma conta grátis para favoritar, anotar e continuar de onde parou.</p>
          <ButtonLink to={`/cadastro?next=${encodeURIComponent(`/biblioteca/${c.slug}`)}`}>Criar conta</ButtonLink>
        </Card>
      )}

      <Modal
        open={noteOpen}
        onClose={() => setNoteOpen(false)}
        title="Nova anotação"
        footer={
          <>
            <Button variant="ghost" onClick={() => setNoteOpen(false)}>
              Cancelar
            </Button>
            <Button disabled={!noteBody.trim()} onClick={() => void addNote()}>
              Salvar
            </Button>
          </>
        }
      >
        {selection && <blockquote className="scripture mb-3 rounded-lg bg-card-2 p-3 text-sm">“{selection.slice(0, 400)}”</blockquote>}
        <Field label="Sua anotação">{p => <Textarea {...p} value={noteBody} onChange={e => setNoteBody(e.target.value)} maxLength={10000} rows={5} autoFocus />}</Field>
      </Modal>
    </article>
  );
}
