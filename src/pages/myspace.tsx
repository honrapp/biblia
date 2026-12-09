/* Meu Espaço: favoritos, salvos, anotações, marcações, histórico, reflexões, orações e conquistas (privado por padrão). */
import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Award, BookMarked, BookOpen, Calendar, CalendarCheck, Check, Feather, Flame, GraduationCap, HandHeart, Heart, Highlighter, History, Lock, PenLine, Plus, Sprout, Trash2, Trophy } from "lucide-react";
import { supabase, friendlyError } from "../lib/supabase";
import { formatDate, timeAgo } from "../lib/format";
import { useAchievements, useMine } from "../lib/queries";
import { useAuth } from "../auth/AuthProvider";
import { colorHex } from "../components/legacy";
import { toast } from "../components/toast";
import { Badge, Button, Card, EmptyState, ErrorState, Field, IconButton, Input, Modal, PageHeader, SkeletonList, Tabs, Textarea, cx } from "../components/ui";
import { useTitle } from "../hooks/useTitle";
import type { Tables } from "../lib/database.types";

type Tab = "favoritos" | "salvos" | "anotacoes" | "marcacoes" | "historico" | "reflexoes" | "oracoes" | "conquistas";
const TABS: Array<{ id: Tab; label: string }> = [
  { id: "favoritos", label: "Favoritos" },
  { id: "salvos", label: "Salvos" },
  { id: "anotacoes", label: "Anotações" },
  { id: "marcacoes", label: "Marcações" },
  { id: "historico", label: "Histórico" },
  { id: "reflexoes", label: "Reflexões" },
  { id: "oracoes", label: "Orações" },
  { id: "conquistas", label: "Conquistas" },
];

function ItemLink({ link, children }: { link: string | null; children: React.ReactNode }) {
  return (
    <a href={link || "/"} className="block min-w-0 flex-1 rounded-lg hover:text-primary">
      {children}
    </a>
  );
}

function useRemove(table: "favorites" | "saved_items" | "notes" | "highlights" | "history" | "reflections" | "prayers") {
  const qc = useQueryClient();
  return async (id: string) => {
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) return toast(friendlyError(error), "error");
    toast("Removido");
    void qc.invalidateQueries({ queryKey: ["mine", table] });
  };
}

function Loading<T>({ q, empty, children }: { q: { isLoading: boolean; error: unknown; data?: T[]; refetch: () => unknown }; empty: React.ReactNode; children: (rows: T[]) => React.ReactNode }) {
  if (q.isLoading) return <SkeletonList rows={3} />;
  if (q.error) return <ErrorState message={friendlyError(q.error)} onRetry={() => void q.refetch()} />;
  if (!q.data?.length) return <>{empty}</>;
  return <>{children(q.data)}</>;
}

function Collection({ table }: { table: "favorites" | "saved_items" }) {
  const q = useMine(table);
  const remove = useRemove(table);
  const fav = table === "favorites";
  return (
    <Loading
      q={q}
      empty={
        <EmptyState icon={fav ? <Heart className="size-6" aria-hidden /> : <BookMarked className="size-6" aria-hidden />} title={fav ? "Nenhum favorito ainda" : "Nada salvo ainda"}>
          {fav ? "Toque no coração em um conteúdo ou selecione versículos na Bíblia e escolha Favoritar." : "Salve conteúdos da biblioteca para ler depois."}
        </EmptyState>
      }
    >
      {rows => (
        <ul className="flex flex-col gap-3">
          {rows.map(r => (
            <Card as="li" key={r.id} className="flex items-start gap-3">
              <ItemLink link={r.link}>
                <p className="text-xs uppercase tracking-wide text-earth">{r.kind === "versiculo" ? "Versículo" : r.kind === "conteudo" ? "Conteúdo" : r.kind === "capitulo" ? "Capítulo" : "Guia"}</p>
                <p className="font-semibold">{r.title}</p>
                {r.excerpt && <p className={cx("mt-1 line-clamp-3 text-sm text-muted", r.kind === "versiculo" && "scripture")}>{r.excerpt}</p>}
              </ItemLink>
              <IconButton label={`Remover ${r.title}`} onClick={() => void remove(r.id)}>
                <Trash2 className="size-4" aria-hidden />
              </IconButton>
            </Card>
          ))}
        </ul>
      )}
    </Loading>
  );
}

function Notes() {
  const q = useMine("notes");
  const remove = useRemove("notes");
  const qc = useQueryClient();
  const [edit, setEdit] = useState<Tables<"notes"> | null>(null);
  const [body, setBody] = useState("");
  async function save() {
    if (!edit) return;
    const { error } = await supabase.from("notes").update({ body: body.trim() }).eq("id", edit.id);
    if (error) return toast(friendlyError(error), "error");
    setEdit(null);
    toast("Anotação atualizada");
    void qc.invalidateQueries({ queryKey: ["mine", "notes"] });
  }
  return (
    <>
      <Loading q={q} empty={<EmptyState icon={<PenLine className="size-6" aria-hidden />} title="Nenhuma anotação">Selecione versículos na Bíblia ou trechos de um conteúdo e escolha Anotar.</EmptyState>}>
        {rows => (
          <ul className="flex flex-col gap-3">
            {rows.map(n => (
              <Card as="li" key={n.id}>
                <div className="flex items-start gap-3">
                  <ItemLink link={n.link}>
                    <p className="font-semibold">{n.title}</p>
                    {n.excerpt && <p className="scripture mt-1 line-clamp-2 text-sm text-muted">“{n.excerpt}”</p>}
                  </ItemLink>
                  <IconButton
                    label="Editar anotação"
                    onClick={() => {
                      setEdit(n);
                      setBody(n.body);
                    }}
                  >
                    <PenLine className="size-4" aria-hidden />
                  </IconButton>
                  <IconButton label="Remover anotação" onClick={() => void remove(n.id)}>
                    <Trash2 className="size-4" aria-hidden />
                  </IconButton>
                </div>
                <p className="mt-2 whitespace-pre-wrap">{n.body}</p>
                <p className="mt-2 text-xs text-muted">{timeAgo(n.updated_at)}</p>
              </Card>
            ))}
          </ul>
        )}
      </Loading>
      <Modal
        open={!!edit}
        onClose={() => setEdit(null)}
        title="Editar anotação"
        footer={
          <>
            <Button variant="ghost" onClick={() => setEdit(null)}>
              Cancelar
            </Button>
            <Button disabled={!body.trim()} onClick={() => void save()}>
              Salvar
            </Button>
          </>
        }
      >
        <Field label="Anotação">{p => <Textarea {...p} value={body} onChange={e => setBody(e.target.value)} rows={6} maxLength={10000} />}</Field>
      </Modal>
    </>
  );
}

function Highlights() {
  const q = useMine("highlights");
  const remove = useRemove("highlights");
  return (
    <Loading q={q} empty={<EmptyState icon={<Highlighter className="size-6" aria-hidden />} title="Nenhuma marcação">Selecione versículos na Bíblia e escolha Marcar, ou selecione um trecho de um conteúdo.</EmptyState>}>
      {rows => (
        <ul className="flex flex-col gap-3">
          {rows.map(h => (
            <Card as="li" key={h.id} className="flex items-start gap-3">
              <span className="mt-1 h-12 w-1.5 shrink-0 rounded-full" style={{ background: colorHex(h.color) }} aria-hidden />
              <ItemLink link={h.link}>
                <p className="font-semibold">{h.title}</p>
                <p className="scripture mt-1 line-clamp-4 text-[0.95rem]">{h.excerpt}</p>
              </ItemLink>
              <IconButton label="Remover marcação" onClick={() => void remove(h.id)}>
                <Trash2 className="size-4" aria-hidden />
              </IconButton>
            </Card>
          ))}
        </ul>
      )}
    </Loading>
  );
}

function HistoryList() {
  const q = useMine("history", { limit: 100 });
  const remove = useRemove("history");
  return (
    <Loading q={q} empty={<EmptyState icon={<History className="size-6" aria-hidden />} title="Histórico vazio">Os capítulos e conteúdos que você abrir aparecem aqui.</EmptyState>}>
      {rows => (
        <ul className="flex flex-col divide-y divide-line rounded-xl border border-line bg-card">
          {rows.map(h => (
            <li key={h.id} className="flex items-center gap-3 px-4 py-2">
              {h.kind === "capitulo" ? <BookOpen className="size-5 shrink-0 text-primary" aria-hidden /> : <History className="size-5 shrink-0 text-muted" aria-hidden />}
              <ItemLink link={h.link}>
                <span className="block truncate font-medium">{h.title}</span>
                <span className="text-xs text-muted">
                  {timeAgo(h.visited_at)}
                  {h.visits > 1 ? ` · ${h.visits} visitas` : ""}
                </span>
              </ItemLink>
              <IconButton label={`Remover ${h.title} do histórico`} onClick={() => void remove(h.id)}>
                <Trash2 className="size-4" aria-hidden />
              </IconButton>
            </li>
          ))}
        </ul>
      )}
    </Loading>
  );
}

function Reflections() {
  const { user } = useAuth();
  const q = useMine("reflections");
  const remove = useRemove("reflections");
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  async function add(e: FormEvent) {
    e.preventDefault();
    if (!user || !title.trim() || !body.trim()) return;
    const { error } = await supabase.from("reflections").insert({ user_id: user.id, title: title.trim().slice(0, 160), body: body.trim() });
    if (error) return toast(friendlyError(error), "error");
    setOpen(false);
    setTitle("");
    setBody("");
    toast("Reflexão salva");
    void supabase.rpc("refresh_achievements");
    void qc.invalidateQueries({ queryKey: ["mine", "reflections"] });
  }
  return (
    <>
      <div className="mb-4 flex justify-end">
        <Button onClick={() => setOpen(true)}>
          <Plus className="size-4" aria-hidden /> Nova reflexão
        </Button>
      </div>
      <Loading q={q} empty={<EmptyState icon={<Feather className="size-6" aria-hidden />} title="Escreva sua primeira reflexão">Um diário com o que Deus tem falado com você.</EmptyState>}>
        {rows => (
          <ul className="flex flex-col gap-3">
            {rows.map(r => (
              <Card as="li" key={r.id}>
                <div className="flex items-start gap-3">
                  <div className="flex-1">
                    <p className="text-lg font-semibold">{r.title}</p>
                    <p className="text-xs text-muted">{formatDate(r.created_at)}</p>
                  </div>
                  <IconButton label="Remover reflexão" onClick={() => void remove(r.id)}>
                    <Trash2 className="size-4" aria-hidden />
                  </IconButton>
                </div>
                <p className="mt-2 whitespace-pre-wrap">{r.body}</p>
              </Card>
            ))}
          </ul>
        )}
      </Loading>
      <Modal open={open} onClose={() => setOpen(false)} title="Nova reflexão">
        <form onSubmit={add} className="flex flex-col gap-4">
          <Field label="Título">{p => <Input {...p} value={title} onChange={e => setTitle(e.target.value)} maxLength={160} required />}</Field>
          <Field label="Reflexão">{p => <Textarea {...p} value={body} onChange={e => setBody(e.target.value)} rows={7} maxLength={10000} required />}</Field>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={!title.trim() || !body.trim()}>
              Salvar
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}

function Prayers() {
  const { user } = useAuth();
  const q = useMine("prayers");
  const remove = useRemove("prayers");
  const qc = useQueryClient();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  async function add(e: FormEvent) {
    e.preventDefault();
    if (!user || !title.trim()) return;
    const { error } = await supabase.from("prayers").insert({ user_id: user.id, title: title.trim().slice(0, 160), body: body.trim() });
    if (error) return toast(friendlyError(error), "error");
    setTitle("");
    setBody("");
    toast("Pedido de oração adicionado");
    void qc.invalidateQueries({ queryKey: ["mine", "prayers"] });
  }
  async function toggle(p: Tables<"prayers">) {
    const answered = p.status === "ativa";
    const { error } = await supabase
      .from("prayers")
      .update({ status: answered ? "respondida" : "ativa", answered_at: answered ? new Date().toISOString() : null })
      .eq("id", p.id);
    if (error) return toast(friendlyError(error), "error");
    if (answered) toast("Glória a Deus! Oração marcada como respondida.");
    void qc.invalidateQueries({ queryKey: ["mine", "prayers"] });
  }
  return (
    <>
      <Card className="mb-4">
        <form onSubmit={add} className="flex flex-col gap-3">
          <Field label="Pelo que você quer orar?">{p => <Input {...p} value={title} onChange={e => setTitle(e.target.value)} maxLength={160} placeholder="Ex.: Saúde da minha família" />}</Field>
          <Field label="Detalhes" optional>
            {p => <Textarea {...p} value={body} onChange={e => setBody(e.target.value)} rows={3} maxLength={5000} />}
          </Field>
          <Button type="submit" disabled={!title.trim()} className="self-end">
            <Plus className="size-4" aria-hidden /> Adicionar
          </Button>
        </form>
      </Card>
      <Loading q={q} empty={<EmptyState icon={<HandHeart className="size-6" aria-hidden />} title="Sua lista de oração está vazia">Registre pedidos e acompanhe como Deus responde.</EmptyState>}>
        {rows => (
          <ul className="flex flex-col gap-3">
            {rows.map(p => (
              <Card as="li" key={p.id} className="flex items-start gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={p.status === "respondida"}
                  aria-label={p.status === "respondida" ? `Marcar "${p.title}" como ativa` : `Marcar "${p.title}" como respondida`}
                  onClick={() => void toggle(p)}
                  className={cx("grid size-11 shrink-0 place-items-center rounded-full border-2", p.status === "respondida" ? "border-ok bg-ok text-white" : "border-line-strong")}
                >
                  {p.status === "respondida" && <Check className="size-5" aria-hidden />}
                </button>
                <div className="min-w-0 flex-1">
                  <p className={cx("font-semibold", p.status === "respondida" && "text-muted line-through")}>{p.title}</p>
                  {p.body && <p className="mt-1 whitespace-pre-wrap text-sm text-muted">{p.body}</p>}
                  <p className="mt-1 text-xs text-muted">{p.status === "respondida" && p.answered_at ? `Respondida em ${formatDate(p.answered_at)}` : `Desde ${formatDate(p.created_at)}`}</p>
                </div>
                <IconButton label="Remover pedido" onClick={() => void remove(p.id)}>
                  <Trash2 className="size-4" aria-hidden />
                </IconButton>
              </Card>
            ))}
          </ul>
        )}
      </Loading>
    </>
  );
}

const achIcon: Record<string, typeof Award> = { sprout: Sprout, flame: Flame, "book-open": BookOpen, heart: Heart, "pen-line": PenLine, highlighter: Highlighter, feather: Feather, "graduation-cap": GraduationCap, "calendar-check": CalendarCheck, calendar: Calendar };

export function Achievements() {
  const q = useAchievements();
  const { profile } = useAuth();
  if (q.isLoading) return <SkeletonList rows={3} />;
  if (q.error) return <ErrorState message={friendlyError(q.error)} onRetry={() => void q.refetch()} />;
  const list = q.data ?? [];
  const got = list.filter(a => a.unlocked_at).length;
  return (
    <>
      <Card className="mb-4 flex flex-wrap items-center gap-6">
        <div className="flex items-center gap-3">
          <Trophy className="size-8 text-earth" aria-hidden />
          <div>
            <p className="text-2xl font-semibold leading-none">
              {got}/{list.length}
            </p>
            <p className="text-sm text-muted">conquistas</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Flame className="size-8 text-earth" aria-hidden />
          <div>
            <p className="text-2xl font-semibold leading-none">{profile?.streak_current ?? 0}</p>
            <p className="text-sm text-muted">dias seguidos (recorde {profile?.streak_best ?? 0})</p>
          </div>
        </div>
      </Card>
      <ul className="grid gap-3 sm:grid-cols-2">
        {list.map(a => {
          const Icon = achIcon[a.icon] ?? Award;
          return (
            <Card as="li" key={a.id} className={cx("flex items-start gap-3", !a.unlocked_at && "opacity-60")}>
              <div className={cx("grid size-12 shrink-0 place-items-center rounded-full", a.unlocked_at ? "bg-forest text-white" : "bg-card-2 text-muted")}>
                {a.unlocked_at ? <Icon className="size-6" aria-hidden /> : <Lock className="size-5" aria-hidden />}
              </div>
              <div>
                <p className="font-semibold">{a.title}</p>
                <p className="text-sm text-muted">{a.description}</p>
                {a.unlocked_at ? <Badge tone="ok">Desbloqueada em {formatDate(a.unlocked_at)}</Badge> : <span className="sr-only">Ainda bloqueada</span>}
              </div>
            </Card>
          );
        })}
      </ul>
    </>
  );
}

export function MySpacePage() {
  useTitle("Meu Espaço");
  const [params, setParams] = useSearchParams();
  const tab = (TABS.find(t => t.id === params.get("aba"))?.id ?? "favoritos") as Tab;
  return (
    <>
      <PageHeader
        eyebrow="Meu Espaço"
        title="Sua jornada guardada"
        lead={
          <span className="inline-flex items-center gap-1.5">
            <Lock className="size-4" aria-hidden /> Tudo aqui é privado: só você vê.
          </span>
        }
      />
      <div className="mb-6">
        <Tabs label="Seções do Meu Espaço" tabs={TABS} value={tab} onChange={v => setParams({ aba: v }, { replace: true })} />
      </div>
      <div role="tabpanel" aria-label={TABS.find(t => t.id === tab)?.label}>
        {tab === "favoritos" && <Collection table="favorites" />}
        {tab === "salvos" && <Collection table="saved_items" />}
        {tab === "anotacoes" && <Notes />}
        {tab === "marcacoes" && <Highlights />}
        {tab === "historico" && <HistoryList />}
        {tab === "reflexoes" && <Reflections />}
        {tab === "oracoes" && <Prayers />}
        {tab === "conquistas" && <Achievements />}
      </div>
    </>
  );
}
