/* Painel administrativo (Administrador e Superadministrador). Cada ação é revalidada no banco (RLS e funções com verificação de papel). */
import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FileText, Pencil, Plus, Search, Trash2, Upload, Users } from "lucide-react";
import { supabase, friendlyError } from "../lib/supabase";
import { CONTENT_TYPE_LABEL, INTERESTS, ROLE_LABEL } from "../lib/catalog";
import { formatDate, slugify, timeAgo } from "../lib/format";
import { useCategories } from "../lib/queries";
import { useAuth } from "../auth/AuthProvider";
import { toast } from "../components/toast";
import { Badge, Button, Card, EmptyState, ErrorState, Field, IconButton, Input, Modal, PageHeader, Select, SkeletonList, Switch, Tabs, Textarea } from "../components/ui";
import { Chips } from "./home";
import { useTitle } from "../hooks/useTitle";
import { OFF_KEY, navCatalog, useOffConfig, type OffConfig } from "../lib/screens";
import type { Enums, Tables, TablesInsert } from "../lib/database.types";

type Tab = "visao" | "conteudos" | "categorias" | "palavra" | "comunicados" | "usuarios" | "modulos" | "plataforma" | "auditoria";

function Overview() {
  const q = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("admin_stats");
      if (error) throw error;
      return data as Record<string, number>;
    },
  });
  if (q.isLoading) return <SkeletonList rows={2} />;
  if (q.error) return <ErrorState message={friendlyError(q.error)} onRetry={() => void q.refetch()} />;
  const items = [
    ["Usuários", q.data?.usuarios],
    ["Ativos (7 dias)", q.data?.ativos_7d],
    ["Conteúdos publicados", q.data?.conteudos_publicados],
    ["Rascunhos", q.data?.rascunhos],
    ["Administradores", q.data?.admins],
  ] as const;
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {items.map(([l, v]) => (
        <Card key={l} as="div">
          <dt className="text-sm text-muted">{l}</dt>
          <dd className="text-3xl font-semibold">{v ?? 0}</dd>
        </Card>
      ))}
    </dl>
  );
}

async function uploadMedia(file: File, folder: string): Promise<string | null> {
  if (file.size > 50 * 1024 * 1024) {
    toast("O arquivo deve ter no máximo 50 MB.", "error");
    return null;
  }
  const name = slugify(file.name.replace(/\.[^.]+$/, "")) || "arquivo";
  const ext = (file.name.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${folder}/${Date.now()}-${name}.${ext}`;
  const { error } = await supabase.storage.from("content-media").upload(path, file, { contentType: file.type, cacheControl: "31536000" });
  if (error) {
    toast(friendlyError(error), "error");
    return null;
  }
  return supabase.storage.from("content-media").getPublicUrl(path).data.publicUrl;
}

function UploadField({ label, value, onChange, accept, folder }: { label: string; value: string; onChange: (v: string) => void; accept: string; folder: string }) {
  const [busy, setBusy] = useState(false);
  return (
    <Field label={label} optional hint="Cole um endereço https ou envie um arquivo.">
      {p => (
        <div className="flex gap-2">
          <Input {...p} type="url" inputMode="url" value={value} onChange={e => onChange(e.target.value)} placeholder="https://" />
          <label className="inline-flex min-h-12 shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-line-strong px-3 text-sm font-medium hover:bg-card-2">
            <Upload className="size-4" aria-hidden />
            <span>{busy ? "Enviando…" : "Enviar"}</span>
            <input
              type="file"
              accept={accept}
              className="sr-only"
              disabled={busy}
              onChange={async e => {
                const f = e.target.files?.[0];
                e.target.value = "";
                if (!f) return;
                setBusy(true);
                const url = await uploadMedia(f, folder);
                setBusy(false);
                if (url) onChange(url);
              }}
            />
          </label>
        </div>
      )}
    </Field>
  );
}

type Draft = TablesInsert<"contents"> & { id?: string };
const emptyDraft: Draft = { slug: "", title: "", summary: "", body: "", type: "texto", category_id: null, themes: [], author: "Equipe Honra", cover_url: null, media_url: null, duration_minutes: null, status: "rascunho", featured: false };

function ContentEditor({ draft, onClose }: { draft: Draft | null; onClose: () => void }) {
  const qc = useQueryClient();
  const cats = useCategories();
  const [d, setD] = useState<Draft>(emptyDraft);
  const [slugTouched, setSlugTouched] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    if (draft) {
      setD(draft);
      setSlugTouched(!!draft.id);
      setError(null);
    }
  }, [draft]);
  const up = (p: Partial<Draft>) => setD(x => ({ ...x, ...p }));
  const validUrl = (u?: string | null) => !u || /^https:\/\//i.test(u);

  async function save(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const slug = slugify(d.slug || d.title);
    if (d.title.trim().length < 2) return setError("Informe o título.");
    if (slug.length < 2) return setError("Informe um endereço (slug) válido.");
    if (!validUrl(d.cover_url) || !validUrl(d.media_url)) return setError("Os endereços de capa e mídia precisam começar com https://");
    setBusy(true);
    const payload = {
      slug,
      title: d.title.trim().slice(0, 160),
      summary: (d.summary ?? "").trim().slice(0, 400),
      body: d.body ?? "",
      type: d.type,
      category_id: d.category_id || null,
      themes: d.themes ?? [],
      author: (d.author ?? "").trim().slice(0, 120),
      cover_url: d.cover_url || null,
      media_url: d.media_url || null,
      duration_minutes: d.duration_minutes || null,
      status: d.status,
      featured: !!d.featured,
    };
    const res = d.id ? await supabase.from("contents").update(payload).eq("id", d.id) : await supabase.from("contents").insert(payload);
    setBusy(false);
    if (res.error) return setError(/duplicate|unique/i.test(res.error.message) ? "Já existe um conteúdo com esse endereço (slug)." : friendlyError(res.error));
    toast(d.id ? "Conteúdo atualizado" : "Conteúdo criado");
    void qc.invalidateQueries({ queryKey: ["admin-contents"] });
    void qc.invalidateQueries({ queryKey: ["contents"] });
    onClose();
  }

  return (
    <Modal open={!!draft} onClose={onClose} title={d.id ? "Editar conteúdo" : "Novo conteúdo"}>
      <form onSubmit={save} className="flex flex-col gap-4">
        <Field label="Título">{p => <Input {...p} value={d.title} maxLength={160} onChange={e => up({ title: e.target.value, ...(slugTouched ? {} : { slug: slugify(e.target.value) }) })} required />}</Field>
        <Field label="Endereço (slug)" hint={`/biblioteca/${d.slug || "..."}`}>
          {p => (
            <Input
              {...p}
              value={d.slug}
              maxLength={120}
              onChange={e => {
                setSlugTouched(true);
                up({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") });
              }}
            />
          )}
        </Field>
        <Field label="Resumo" optional>
          {p => <Textarea {...p} value={d.summary ?? ""} maxLength={400} rows={2} onChange={e => up({ summary: e.target.value })} />}
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Formato">
            {p => (
              <Select {...p} value={d.type} onChange={e => up({ type: e.target.value as Enums<"content_type"> })}>
                {Object.entries(CONTENT_TYPE_LABEL).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </Select>
            )}
          </Field>
          <Field label="Categoria">
            {p => (
              <Select {...p} value={d.category_id ?? ""} onChange={e => up({ category_id: e.target.value || null })}>
                <option value="">Sem categoria</option>
                {cats.data?.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            )}
          </Field>
          <Field label="Autor">{p => <Input {...p} value={d.author ?? ""} maxLength={120} onChange={e => up({ author: e.target.value })} />}</Field>
          <Field label="Duração (minutos)" optional>
            {p => <Input {...p} type="number" inputMode="numeric" min={0} max={600} value={d.duration_minutes ?? ""} onChange={e => up({ duration_minutes: e.target.value ? Math.max(0, Math.min(600, Number(e.target.value))) : null })} />}
          </Field>
        </div>
        <Field label="Texto (Markdown)" hint="Use ## para títulos, - para listas, > para citações e **negrito**.">
          {p => <Textarea {...p} value={d.body ?? ""} rows={12} maxLength={100000} onChange={e => up({ body: e.target.value })} className="font-mono text-sm" />}
        </Field>
        <UploadField label="Imagem de capa" value={d.cover_url ?? ""} onChange={v => up({ cover_url: v || null })} accept="image/png,image/jpeg,image/webp" folder="capas" />
        {d.type !== "texto" && <UploadField label="Arquivo de mídia (áudio, vídeo ou imagem)" value={d.media_url ?? ""} onChange={v => up({ media_url: v || null })} accept="audio/*,video/*,image/*" folder={d.type ?? "midia"} />}
        <div>
          <p className="mb-2 text-sm font-medium">Temas</p>
          <Chips options={INTERESTS} value={d.themes ?? []} onChange={v => up({ themes: v.slice(0, 12) })} label="Temas" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Situação">
            {p => (
              <Select {...p} value={d.status} onChange={e => up({ status: e.target.value as Enums<"content_status"> })}>
                <option value="rascunho">Rascunho</option>
                <option value="publicado">Publicado</option>
                <option value="arquivado">Arquivado</option>
              </Select>
            )}
          </Field>
          <Switch label="Destaque" description="Aparece em Destaques no início." checked={!!d.featured} onChange={v => up({ featured: v })} />
        </div>
        {error && <ErrorState message={error} />}
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" loading={busy}>
            Salvar
          </Button>
        </div>
      </form>
    </Modal>
  );
}

function ContentsAdmin() {
  const qc = useQueryClient();
  const [status, setStatus] = useState("");
  const [editing, setEditing] = useState<Draft | null>(null);
  const q = useQuery({
    queryKey: ["admin-contents", status],
    queryFn: async () => {
      let r = supabase.from("contents").select("*, category:categories(name)").order("updated_at", { ascending: false });
      if (status) r = r.eq("status", status as Enums<"content_status">);
      const { data, error } = await r;
      if (error) throw error;
      return data as Array<Tables<"contents"> & { category: { name: string } | null }>;
    },
  });
  async function remove(c: Tables<"contents">) {
    if (!confirm(`Excluir "${c.title}"? Prefira "Arquivar" para manter o histórico.`)) return;
    const { error } = await supabase.from("contents").delete().eq("id", c.id);
    if (error) return toast(friendlyError(error), "error");
    toast("Conteúdo excluído");
    void qc.invalidateQueries({ queryKey: ["admin-contents"] });
  }
  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Select aria-label="Filtrar por situação" value={status} onChange={e => setStatus(e.target.value)} className="w-auto">
          <option value="">Todas as situações</option>
          <option value="publicado">Publicados</option>
          <option value="rascunho">Rascunhos</option>
          <option value="arquivado">Arquivados</option>
        </Select>
        <Button onClick={() => setEditing({ ...emptyDraft })}>
          <Plus className="size-4" aria-hidden /> Novo conteúdo
        </Button>
      </div>
      {q.isLoading ? (
        <SkeletonList />
      ) : q.error ? (
        <ErrorState message={friendlyError(q.error)} onRetry={() => void q.refetch()} />
      ) : q.data?.length ? (
        <ul className="flex flex-col gap-2">
          {q.data.map(c => (
            <Card as="li" key={c.id} className="flex items-center gap-3">
              <FileText className="size-5 shrink-0 text-muted" aria-hidden />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{c.title}</p>
                <p className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  <Badge tone={c.status === "publicado" ? "ok" : c.status === "rascunho" ? "warn" : "neutral"}>{c.status}</Badge>
                  {CONTENT_TYPE_LABEL[c.type]} · {c.category?.name ?? "Sem categoria"} · atualizado {timeAgo(c.updated_at)}
                  {c.featured && <Badge tone="primary">Destaque</Badge>}
                </p>
              </div>
              <IconButton label={`Editar ${c.title}`} onClick={() => setEditing({ ...c })}>
                <Pencil className="size-4" aria-hidden />
              </IconButton>
              <IconButton label={`Excluir ${c.title}`} onClick={() => void remove(c)}>
                <Trash2 className="size-4" aria-hidden />
              </IconButton>
            </Card>
          ))}
        </ul>
      ) : (
        <EmptyState title="Nenhum conteúdo">Crie o primeiro conteúdo da biblioteca.</EmptyState>
      )}
      <ContentEditor draft={editing} onClose={() => setEditing(null)} />
    </>
  );
}

function CategoriesAdmin() {
  const qc = useQueryClient();
  const cats = useCategories();
  const [edit, setEdit] = useState<Partial<Tables<"categories">> | null>(null);
  async function save(e: FormEvent) {
    e.preventDefault();
    if (!edit?.name?.trim()) return;
    const payload = { name: edit.name.trim(), slug: slugify(edit.slug || edit.name), description: (edit.description ?? "").trim(), sort: Number(edit.sort ?? 0) };
    const res = edit.id ? await supabase.from("categories").update(payload).eq("id", edit.id) : await supabase.from("categories").insert(payload);
    if (res.error) return toast(friendlyError(res.error), "error");
    setEdit(null);
    toast("Categoria salva");
    void qc.invalidateQueries({ queryKey: ["categories"] });
  }
  async function remove(c: Tables<"categories">) {
    if (!confirm(`Excluir a categoria "${c.name}"? Os conteúdos ficam sem categoria.`)) return;
    const { error } = await supabase.from("categories").delete().eq("id", c.id);
    if (error) return toast(friendlyError(error), "error");
    void qc.invalidateQueries({ queryKey: ["categories"] });
  }
  return (
    <>
      <div className="mb-4 flex justify-end">
        <Button onClick={() => setEdit({ sort: (cats.data?.length ?? 0) + 1 })}>
          <Plus className="size-4" aria-hidden /> Nova categoria
        </Button>
      </div>
      {cats.isLoading ? (
        <SkeletonList />
      ) : (
        <ul className="flex flex-col gap-2">
          {cats.data?.map(c => (
            <Card as="li" key={c.id} className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{c.name}</p>
                <p className="truncate text-sm text-muted">{c.description || c.slug}</p>
              </div>
              <IconButton label={`Editar ${c.name}`} onClick={() => setEdit(c)}>
                <Pencil className="size-4" aria-hidden />
              </IconButton>
              <IconButton label={`Excluir ${c.name}`} onClick={() => void remove(c)}>
                <Trash2 className="size-4" aria-hidden />
              </IconButton>
            </Card>
          ))}
        </ul>
      )}
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? "Editar categoria" : "Nova categoria"}>
        {edit && (
          <form onSubmit={save} className="flex flex-col gap-4">
            <Field label="Nome">{p => <Input {...p} value={edit.name ?? ""} maxLength={80} onChange={e => setEdit({ ...edit, name: e.target.value })} required />}</Field>
            <Field label="Descrição" optional>
              {p => <Textarea {...p} value={edit.description ?? ""} maxLength={300} rows={2} onChange={e => setEdit({ ...edit, description: e.target.value })} />}
            </Field>
            <Field label="Ordem">{p => <Input {...p} type="number" inputMode="numeric" value={edit.sort ?? 0} onChange={e => setEdit({ ...edit, sort: Number(e.target.value) })} />}</Field>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setEdit(null)}>
                Cancelar
              </Button>
              <Button type="submit">Salvar</Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}

function DailyAdmin() {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["admin-daily"],
    queryFn: async () => {
      const { data, error } = await supabase.from("daily_messages").select("*").order("day", { ascending: false }).limit(60);
      if (error) throw error;
      return data;
    },
  });
  const [edit, setEdit] = useState<Partial<Tables<"daily_messages">> | null>(null);
  async function save(e: FormEvent) {
    e.preventDefault();
    if (!edit?.day || !edit.title?.trim()) return;
    const payload = { day: edit.day, title: edit.title.trim(), verse_ref: (edit.verse_ref ?? "").trim(), verse_text: (edit.verse_text ?? "").trim(), reflection: (edit.reflection ?? "").trim() };
    const res = edit.id ? await supabase.from("daily_messages").update(payload).eq("id", edit.id) : await supabase.from("daily_messages").insert(payload);
    if (res.error) return toast(/duplicate|unique/i.test(res.error.message) ? "Já existe uma Palavra do dia nessa data." : friendlyError(res.error), "error");
    setEdit(null);
    toast("Palavra do dia salva");
    void qc.invalidateQueries({ queryKey: ["admin-daily"] });
    void qc.invalidateQueries({ queryKey: ["daily"] });
  }
  async function remove(id: string) {
    if (!confirm("Excluir esta Palavra do dia?")) return;
    const { error } = await supabase.from("daily_messages").delete().eq("id", id);
    if (error) return toast(friendlyError(error), "error");
    void qc.invalidateQueries({ queryKey: ["admin-daily"] });
  }
  return (
    <>
      <div className="mb-4 flex justify-end">
        <Button onClick={() => setEdit({ day: new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" }) })}>
          <Plus className="size-4" aria-hidden /> Nova Palavra do dia
        </Button>
      </div>
      {q.isLoading ? (
        <SkeletonList />
      ) : q.error ? (
        <ErrorState message={friendlyError(q.error)} />
      ) : q.data?.length ? (
        <ul className="flex flex-col gap-2">
          {q.data.map(m => (
            <Card as="li" key={m.id} className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted">{formatDate(m.day + "T12:00:00")}</p>
                <p className="truncate font-semibold">{m.title}</p>
                <p className="truncate text-sm text-muted">{m.verse_ref}</p>
              </div>
              <IconButton label="Editar" onClick={() => setEdit(m)}>
                <Pencil className="size-4" aria-hidden />
              </IconButton>
              <IconButton label="Excluir" onClick={() => void remove(m.id)}>
                <Trash2 className="size-4" aria-hidden />
              </IconButton>
            </Card>
          ))}
        </ul>
      ) : (
        <EmptyState title="Nenhuma Palavra do dia">Programe versículos e reflexões para os próximos dias. Quando não houver, o início mostra João 14:6.</EmptyState>
      )}
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? "Editar Palavra do dia" : "Nova Palavra do dia"}>
        {edit && (
          <form onSubmit={save} className="flex flex-col gap-4">
            <Field label="Data">{p => <Input {...p} type="date" value={edit.day ?? ""} onChange={e => setEdit({ ...edit, day: e.target.value })} required />}</Field>
            <Field label="Título">{p => <Input {...p} value={edit.title ?? ""} maxLength={160} onChange={e => setEdit({ ...edit, title: e.target.value })} required />}</Field>
            <Field label="Referência" hint="Ex.: João 3:16">{p => <Input {...p} value={edit.verse_ref ?? ""} maxLength={60} onChange={e => setEdit({ ...edit, verse_ref: e.target.value })} />}</Field>
            <Field label="Texto do versículo (NVI)">{p => <Textarea {...p} value={edit.verse_text ?? ""} maxLength={1200} rows={3} onChange={e => setEdit({ ...edit, verse_text: e.target.value })} />}</Field>
            <Field label="Reflexão" optional>
              {p => <Textarea {...p} value={edit.reflection ?? ""} maxLength={4000} rows={4} onChange={e => setEdit({ ...edit, reflection: e.target.value })} />}
            </Field>
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setEdit(null)}>
                Cancelar
              </Button>
              <Button type="submit">Salvar</Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}

function AnnouncementsAdmin() {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["admin-ann"],
    queryFn: async () => {
      const { data, error } = await supabase.from("announcements").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
  const [edit, setEdit] = useState<Partial<Tables<"announcements">> | null>(null);
  async function save(e: FormEvent) {
    e.preventDefault();
    if (!edit?.title?.trim()) return;
    const link = (edit.link ?? "").trim();
    if (link && !link.startsWith("/")) return toast("O link deve ser um caminho interno, por exemplo /biblioteca", "error");
    const payload = { title: edit.title.trim(), body: (edit.body ?? "").trim(), link: link || null, published: !!edit.published };
    const res = edit.id ? await supabase.from("announcements").update(payload).eq("id", edit.id) : await supabase.from("announcements").insert(payload);
    if (res.error) return toast(friendlyError(res.error), "error");
    setEdit(null);
    toast(payload.published ? "Comunicado publicado" : "Comunicado salvo");
    void qc.invalidateQueries({ queryKey: ["admin-ann"] });
    void qc.invalidateQueries({ queryKey: ["announcements"] });
  }
  async function remove(id: string) {
    if (!confirm("Excluir este comunicado?")) return;
    const { error } = await supabase.from("announcements").delete().eq("id", id);
    if (error) return toast(friendlyError(error), "error");
    void qc.invalidateQueries({ queryKey: ["admin-ann"] });
  }
  return (
    <>
      <div className="mb-4 flex justify-end">
        <Button onClick={() => setEdit({ published: false })}>
          <Plus className="size-4" aria-hidden /> Novo comunicado
        </Button>
      </div>
      {q.isLoading ? (
        <SkeletonList />
      ) : q.data?.length ? (
        <ul className="flex flex-col gap-2">
          {q.data.map(a => (
            <Card as="li" key={a.id} className="flex items-center gap-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{a.title}</p>
                <p className="flex items-center gap-2 text-xs text-muted">
                  <Badge tone={a.published ? "ok" : "warn"}>{a.published ? "Publicado" : "Rascunho"}</Badge> {formatDate(a.created_at)}
                </p>
              </div>
              <IconButton label="Editar" onClick={() => setEdit(a)}>
                <Pencil className="size-4" aria-hidden />
              </IconButton>
              <IconButton label="Excluir" onClick={() => void remove(a.id)}>
                <Trash2 className="size-4" aria-hidden />
              </IconButton>
            </Card>
          ))}
        </ul>
      ) : (
        <EmptyState title="Nenhum comunicado">Ao publicar, todos os usuários com a preferência ativa recebem uma notificação.</EmptyState>
      )}
      <Modal open={!!edit} onClose={() => setEdit(null)} title={edit?.id ? "Editar comunicado" : "Novo comunicado"}>
        {edit && (
          <form onSubmit={save} className="flex flex-col gap-4">
            <Field label="Título">{p => <Input {...p} value={edit.title ?? ""} maxLength={160} onChange={e => setEdit({ ...edit, title: e.target.value })} required />}</Field>
            <Field label="Mensagem" optional>
              {p => <Textarea {...p} value={edit.body ?? ""} maxLength={2000} rows={4} onChange={e => setEdit({ ...edit, body: e.target.value })} />}
            </Field>
            <Field label="Link interno" optional hint="Ex.: /biblioteca/comece-sua-leitura">
              {p => <Input {...p} value={edit.link ?? ""} maxLength={300} onChange={e => setEdit({ ...edit, link: e.target.value })} />}
            </Field>
            <Switch label="Publicado" description="Visível no início e enviado como notificação." checked={!!edit.published} onChange={v => setEdit({ ...edit, published: v })} />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setEdit(null)}>
                Cancelar
              </Button>
              <Button type="submit">Salvar</Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}

function UsersAdmin() {
  const { user, isSuperadmin } = useAuth();
  const qc = useQueryClient();
  const [search, setSearch] = useState("");
  const [term, setTerm] = useState("");
  const [page, setPage] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => {
      setTerm(search.trim());
      setPage(0);
    }, 350);
    return () => clearTimeout(t);
  }, [search]);
  const q = useQuery({
    queryKey: ["admin-users", term, page],
    queryFn: async () => {
      const { data, error } = await supabase.rpc("admin_list_users", { p_search: term || null, p_limit: 30, p_offset: page * 30 });
      if (error) throw error;
      return data;
    },
  });
  async function setRole(id: string, role: Enums<"app_role">) {
    const { error } = await supabase.rpc("set_user_role", { p_user: id, p_role: role });
    if (error) return toast(friendlyError(error), "error");
    toast("Papel atualizado");
    void qc.invalidateQueries({ queryKey: ["admin-users"] });
  }
  async function setActive(id: string, active: boolean) {
    const { error } = await supabase.rpc("set_user_active", { p_user: id, p_active: active });
    if (error) return toast(friendlyError(error), "error");
    toast(active ? "Conta reativada" : "Conta suspensa");
    void qc.invalidateQueries({ queryKey: ["admin-users"] });
  }
  return (
    <>
      <div className="relative mb-4">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
        <Input type="search" aria-label="Buscar usuários por nome ou e-mail" placeholder="Buscar por nome ou e-mail" value={search} onChange={e => setSearch(e.target.value)} className="pl-11" />
      </div>
      {q.isLoading ? (
        <SkeletonList />
      ) : q.error ? (
        <ErrorState message={friendlyError(q.error)} onRetry={() => void q.refetch()} />
      ) : q.data?.length ? (
        <ul className="flex flex-col gap-2">
          {q.data.map(u => (
            <Card as="li" key={u.id} className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">
                  {u.full_name || "Sem nome"} {u.id === user?.id && <span className="text-sm font-normal text-muted">(você)</span>}
                </p>
                <p className="truncate text-sm text-muted">{u.email}</p>
                <p className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  <Badge tone={u.role === "user" ? "neutral" : "primary"}>{ROLE_LABEL[u.role]}</Badge>
                  {!u.is_active && <Badge tone="danger">Suspensa</Badge>}
                  Desde {formatDate(u.created_at)} · sequência {u.streak_current}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {isSuperadmin && u.id !== user?.id && (
                  <Select aria-label={`Papel de ${u.full_name || u.email}`} value={u.role} onChange={e => void setRole(u.id, e.target.value as Enums<"app_role">)} className="w-auto min-w-44">
                    <option value="user">Usuário</option>
                    <option value="admin">Administrador</option>
                    <option value="superadmin">Superadministrador</option>
                  </Select>
                )}
                {u.id !== user?.id && (isSuperadmin || u.role === "user") && (
                  <Button variant={u.is_active ? "outline" : "secondary"} size="sm" onClick={() => void setActive(u.id, !u.is_active)}>
                    {u.is_active ? "Suspender" : "Reativar"}
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </ul>
      ) : (
        <EmptyState icon={<Users className="size-6" aria-hidden />} title="Nenhum usuário encontrado" />
      )}
      <div className="mt-4 flex justify-between">
        <Button variant="ghost" disabled={page === 0} onClick={() => setPage(p => p - 1)}>
          Anterior
        </Button>
        <Button variant="ghost" disabled={(q.data?.length ?? 0) < 30} onClick={() => setPage(p => p + 1)}>
          Próxima
        </Button>
      </div>
    </>
  );
}

function PlatformAdmin() {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["admin-settings"],
    queryFn: async () => {
      const { data, error } = await supabase.from("platform_settings").select("key, value").not("key", "like", "private.%");
      if (error) throw error;
      return Object.fromEntries(data.map(r => [r.key, r.value]));
    },
  });
  const [msg, setMsg] = useState("");
  useEffect(() => setMsg(typeof q.data?.maintenance_message === "string" ? q.data.maintenance_message : ""), [q.data]);
  async function set(key: string, value: unknown) {
    const { error } = await supabase.from("platform_settings").upsert({ key, value: value as never });
    if (error) return toast(friendlyError(error), "error");
    toast("Configuração salva");
    void qc.invalidateQueries({ queryKey: ["admin-settings"] });
    void qc.invalidateQueries({ queryKey: ["settings"] });
  }
  if (q.isLoading) return <SkeletonList rows={2} />;
  if (q.error) return <ErrorState message={friendlyError(q.error)} />;
  return (
    <Card>
      <Switch label="Permitir novos cadastros" description="Quando desligado, ninguém consegue criar conta." checked={q.data?.allow_signups !== false} onChange={v => void set("allow_signups", v)} />
      <form
        onSubmit={e => {
          e.preventDefault();
          void set("maintenance_message", msg.trim().slice(0, 300));
        }}
        className="mt-4 flex flex-col gap-3 border-t border-line pt-4"
      >
        <Field label="Aviso geral" optional hint="Exibido no topo da área do usuário. Deixe vazio para ocultar.">
          {p => <Input {...p} value={msg} maxLength={300} onChange={e => setMsg(e.target.value)} />}
        </Field>
        <Button type="submit" className="self-start">
          Salvar aviso
        </Button>
      </form>
    </Card>
  );
}

/** Liga e desliga módulos inteiros ou telas específicas para os usuários.
 *  Administradores continuam vendo tudo (para conferir antes de religar). */
function ModulesAdmin() {
  const qc = useQueryClient();
  const q = useOffConfig();
  const [busy, setBusy] = useState(false);
  const groups = navCatalog();
  async function save(next: OffConfig) {
    setBusy(true);
    const { error } = await supabase.from("platform_settings").upsert({ key: OFF_KEY, value: next as never });
    setBusy(false);
    if (error) return toast(friendlyError(error), "error");
    toast("Disponibilidade atualizada");
    void qc.invalidateQueries({ queryKey: ["settings", OFF_KEY] });
  }
  if (q.isLoading) return <SkeletonList rows={3} />;
  if (q.error) return <ErrorState message={friendlyError(q.error)} onRetry={() => void q.refetch()} />;
  const cfg = q.data!;
  const toggle = (list: string[], v: string, on: boolean) => (on ? list.filter(x => x !== v) : [...new Set([...list, v])]);
  const offCount = cfg.modules.length + cfg.screens.length;
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted">
        Desligue um módulo inteiro ou só algumas telas. O que estiver desligado some do app para todos (menus, Início, busca e atalhos) e, se alguém abrir o endereço, vê “Tela indisponível”.
        Para religar, volte aqui. O Início não pode ser desligado.
      </p>
      {offCount > 0 && (
        <Button variant="outline" size="sm" className="self-start" disabled={busy} onClick={() => void save({ modules: [], screens: [] })}>
          Religar tudo
        </Button>
      )}
      <div className="grid gap-4 lg:grid-cols-2">
        {groups.map(g => {
          const modOn = !cfg.modules.includes(g.group);
          return (
            <Card key={g.group}>
              <Switch label={g.group} description={modOn ? `Módulo ligado · ${g.items.length} ${g.items.length === 1 ? "tela" : "telas"}` : "Módulo desligado: todas as telas ficam indisponíveis"} checked={modOn} disabled={busy} onChange={on => void save({ ...cfg, modules: toggle(cfg.modules, g.group, on) })} />
              <ul className="mt-2 border-t border-line pt-1">
                {g.items.map(i => (
                  <li key={i.key} className={modOn ? "" : "opacity-50"}>
                    <Switch label={i.label} checked={modOn && !cfg.screens.includes(i.key)} disabled={busy || !modOn} onChange={on => void save({ ...cfg, screens: toggle(cfg.screens, i.key, on) })} />
                  </li>
                ))}
              </ul>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function AuditAdmin() {
  const q = useQuery({
    queryKey: ["admin-audit"],
    queryFn: async () => {
      const { data, error } = await supabase.from("audit_log").select("*").order("created_at", { ascending: false }).limit(100);
      if (error) throw error;
      return data;
    },
  });
  if (q.isLoading) return <SkeletonList />;
  if (q.error) return <ErrorState message={friendlyError(q.error)} />;
  if (!q.data?.length) return <EmptyState title="Nenhum registro de auditoria" />;
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table className="w-full min-w-[560px] text-left text-sm">
        <caption className="sr-only">Últimas 100 ações administrativas</caption>
        <thead className="bg-card-2 text-muted">
          <tr>
            <th scope="col" className="px-3 py-2 font-medium">Quando</th>
            <th scope="col" className="px-3 py-2 font-medium">Ação</th>
            <th scope="col" className="px-3 py-2 font-medium">Alvo</th>
            <th scope="col" className="px-3 py-2 font-medium">Detalhes</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line bg-card">
          {q.data.map(a => (
            <tr key={a.id}>
              <td className="whitespace-nowrap px-3 py-2">{timeAgo(a.created_at)}</td>
              <td className="px-3 py-2 font-medium">{a.action}</td>
              <td className="max-w-48 truncate px-3 py-2 font-mono text-xs">{a.target}</td>
              <td className="max-w-64 truncate px-3 py-2 font-mono text-xs">{JSON.stringify(a.details)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function AdminPage() {
  useTitle("Administração");
  const { isSuperadmin, role } = useAuth();
  const [params, setParams] = useSearchParams();
  const tabs: Array<{ id: Tab; label: string }> = [
    { id: "visao", label: "Visão geral" },
    { id: "conteudos", label: "Conteúdos" },
    { id: "categorias", label: "Categorias" },
    { id: "palavra", label: "Palavra do dia" },
    { id: "comunicados", label: "Comunicados" },
    { id: "usuarios", label: "Usuários" },
    { id: "modulos", label: "Módulos e telas" },
    { id: "auditoria", label: "Auditoria" },
    ...(isSuperadmin ? [{ id: "plataforma" as Tab, label: "Plataforma" }] : []),
  ];
  const tab = (tabs.find(t => t.id === params.get("aba"))?.id ?? "visao") as Tab;
  return (
    <>
      <PageHeader eyebrow={role ? ROLE_LABEL[role] : undefined} title="Administração" lead="Gerencie conteúdos, usuários e a plataforma. Todas as ações ficam registradas na auditoria." />
      <div className="mb-6">
        <Tabs label="Seções da administração" tabs={tabs} value={tab} onChange={v => setParams({ aba: v }, { replace: true })} />
      </div>
      <div role="tabpanel" aria-label={tabs.find(t => t.id === tab)?.label}>
        {tab === "visao" && <Overview />}
        {tab === "conteudos" && <ContentsAdmin />}
        {tab === "categorias" && <CategoriesAdmin />}
        {tab === "palavra" && <DailyAdmin />}
        {tab === "comunicados" && <AnnouncementsAdmin />}
        {tab === "usuarios" && <UsersAdmin />}
        {tab === "modulos" && <ModulesAdmin />}
        {tab === "auditoria" && <AuditAdmin />}
        {tab === "plataforma" && isSuperadmin && <PlatformAdmin />}
      </div>
    </>
  );
}
