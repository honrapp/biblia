/* Perfil (dados, foto, senha, privacidade, preferências, exportação e exclusão — LGPD) e Central de notificações. */
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Bell, BookOpen, Camera, CheckCheck, Database, Download, Heart, Highlighter, KeyRound, LogOut, PenLine, Settings, ShieldCheck, Smartphone, Trash2, Trophy, UserPen } from "lucide-react";
import { supabase, friendlyError } from "../lib/supabase";
import { GOALS, INTERESTS } from "../lib/catalog";
import { formatDate, passwordProblem, timeAgo } from "../lib/format";
import { useMine } from "../lib/queries";
import { useAuth } from "../auth/AuthProvider";
import { InstallButton } from "../pwa/PwaProvider";
import { toast } from "../components/toast";
import { Avatar, Badge, Button, ButtonLink, Card, EmptyState, ErrorState, Field, IconButton, Input, Modal, PageHeader, SectionTitle, Skeleton, SkeletonList, Switch, Textarea, cx } from "../components/ui";
import { Chips } from "./home";
import { PasswordInput } from "./auth";
import { useTitle } from "../hooks/useTitle";
import type { Tables } from "../lib/database.types";

function useStats() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["stats", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const c = async (t: "favorites" | "notes" | "highlights" | "user_achievements") => (await supabase.from(t).select("user_id", { count: "exact", head: true }).eq("user_id", user!.id)).count ?? 0;
      const chapters = (await supabase.from("reading_progress").select("ref", { count: "exact", head: true }).eq("user_id", user!.id).eq("kind", "capitulo")).count ?? 0;
      const [favorites, notes, highlights, achievements] = await Promise.all([c("favorites"), c("notes"), c("highlights"), c("user_achievements")]);
      return { favorites, notes, highlights, achievements, chapters };
    },
  });
}

function AvatarUpload() {
  const { user, profile, refreshProfile } = useAuth();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  async function onFile(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f || !user) return;
    if (!/^image\/(png|jpeg|webp)$/.test(f.type)) return toast("Use uma imagem PNG, JPG ou WebP.", "error");
    if (f.size > 2 * 1024 * 1024) return toast("A imagem deve ter no máximo 2 MB.", "error");
    setBusy(true);
    const ext = f.type === "image/png" ? "png" : f.type === "image/webp" ? "webp" : "jpg";
    const path = `${user.id}/avatar-${Date.now()}.${ext}`;
    const up = await supabase.storage.from("avatars").upload(path, f, { cacheControl: "31536000", upsert: false, contentType: f.type });
    if (up.error) {
      setBusy(false);
      return toast(friendlyError(up.error), "error");
    }
    const url = supabase.storage.from("avatars").getPublicUrl(path).data.publicUrl;
    const old = profile?.avatar_url?.split("/avatars/")[1];
    const { error } = await supabase.from("profiles").update({ avatar_url: url }).eq("id", user.id);
    if (!error && old?.startsWith(user.id + "/")) void supabase.storage.from("avatars").remove([old]);
    setBusy(false);
    if (error) return toast(friendlyError(error), "error");
    await refreshProfile();
    toast("Foto atualizada");
  }
  async function removePhoto() {
    if (!user) return;
    const old = profile?.avatar_url?.split("/avatars/")[1];
    const { error } = await supabase.from("profiles").update({ avatar_url: null }).eq("id", user.id);
    if (error) return toast(friendlyError(error), "error");
    if (old?.startsWith(user.id + "/")) void supabase.storage.from("avatars").remove([old]);
    await refreshProfile();
    toast("Foto removida");
  }
  return (
    <div className="flex items-center gap-4">
      <div className="relative">
        <Avatar name={profile?.full_name || user?.email || ""} url={profile?.avatar_url} size={88} />
        <button type="button" onClick={() => input.current?.click()} disabled={busy} className="absolute -bottom-1 -right-1 grid size-11 place-items-center rounded-full border-2 border-bg bg-primary text-on-primary" aria-label="Trocar foto do perfil">
          <Camera className="size-5" aria-hidden />
        </button>
        <input ref={input} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" onChange={e => void onFile(e)} tabIndex={-1} aria-hidden />
      </div>
      {profile?.avatar_url && (
        <Button variant="ghost" size="sm" onClick={() => void removePhoto()}>
          Remover foto
        </Button>
      )}
    </div>
  );
}

function EditInfo({ onSaved }: { onSaved?: () => void }) {
  const { user, profile, refreshProfile } = useAuth();
  const [name, setName] = useState(profile?.full_name ?? "");
  const [bio, setBio] = useState(profile?.bio ?? "");
  const [interests, setInterests] = useState<string[]>(profile?.interests ?? []);
  const [goals, setGoals] = useState<string[]>(profile?.goals ?? []);
  const [busy, setBusy] = useState(false);
  async function save(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    const n = name.trim().replace(/\s+/g, " ");
    if (n.length < 2) return toast("Informe seu nome.", "error");
    setBusy(true);
    const { error } = await supabase.from("profiles").update({ full_name: n.slice(0, 120), bio: bio.trim().slice(0, 500), interests, goals }).eq("id", user.id);
    setBusy(false);
    if (error) return toast(friendlyError(error), "error");
    await refreshProfile();
    toast("Perfil atualizado");
    onSaved?.();
  }
  return (
    <form onSubmit={save} className="flex flex-col gap-4">
      <Field label="Nome">{p => <Input {...p} autoComplete="name" value={name} onChange={e => setName(e.target.value)} maxLength={120} required />}</Field>
      <Field label="Sobre você" optional hint={`${bio.length}/500`}>
        {p => <Textarea {...p} value={bio} onChange={e => setBio(e.target.value)} maxLength={500} rows={3} />}
      </Field>
      <div>
        <p className="mb-2 text-sm font-medium">Interesses</p>
        <Chips options={INTERESTS} value={interests} onChange={setInterests} label="Interesses" />
      </div>
      <div>
        <p className="mb-2 text-sm font-medium">Objetivos</p>
        <Chips options={GOALS} value={goals} onChange={setGoals} label="Objetivos" />
      </div>
      <Button type="submit" loading={busy} className="self-start">
        Salvar alterações
      </Button>
    </form>
  );
}

function ChangePassword() {
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault();
    const pp = passwordProblem(pw);
    if (pp) return setError(pp);
    if (pw !== confirm) return setError("As senhas não coincidem.");
    setBusy(true);
    setError(null);
    const { error } = await supabase.auth.updateUser({ password: pw });
    setBusy(false);
    if (error) return setError(/reauthentication|recent/i.test(error.message) ? "Por segurança, saia e entre novamente antes de trocar a senha." : friendlyError(error));
    setPw("");
    setConfirm("");
    toast("Senha alterada");
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      <Field label="Nova senha" hint="Pelo menos 8 caracteres, com letras e números.">{p => <PasswordInput {...p} autoComplete="new-password" value={pw} onChange={e => setPw(e.target.value)} />}</Field>
      <Field label="Confirme a nova senha">{p => <PasswordInput {...p} autoComplete="new-password" value={confirm} onChange={e => setConfirm(e.target.value)} />}</Field>
      {error && <ErrorState message={error} />}
      <Button type="submit" loading={busy} className="self-start">
        Trocar senha
      </Button>
    </form>
  );
}

const PREF_LABELS: Array<[keyof Tables<"notification_prefs">, string, string]> = [
  ["conteudo_do_dia", "Palavra do dia", "Um versículo e reflexão a cada dia."],
  ["lembrete_leitura", "Lembretes de leitura", "Um lembrete quando você ainda não leu hoje."],
  ["novo_conteudo", "Novos conteúdos", "Quando a equipe publicar algo na biblioteca."],
  ["conquista", "Conquistas", "Quando você desbloquear uma conquista."],
  ["comunicado", "Comunicados", "Avisos importantes da equipe Honra."],
  ["amizade", "Pedidos de amizade", "Quando a comunidade estiver disponível."],
  ["comunidade", "Interações da comunidade", "Quando a comunidade estiver disponível."],
];

function NotificationPrefs() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["prefs", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase.from("notification_prefs").select("*").eq("user_id", user!.id).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
  async function set(patch: Partial<Tables<"notification_prefs">>) {
    if (!user) return;
    qc.setQueryData(["prefs", user.id], (old: Tables<"notification_prefs"> | null | undefined) => (old ? { ...old, ...patch } : old));
    const { error } = await supabase.from("notification_prefs").update(patch).eq("user_id", user.id);
    if (error) {
      toast(friendlyError(error), "error");
      void q.refetch();
    }
  }
  if (q.isLoading) return <Skeleton className="h-64" />;
  if (q.error || !q.data) return <ErrorState message="Não foi possível carregar suas preferências." onRetry={() => void q.refetch()} />;
  const prefs = q.data;
  return (
    <div className="divide-y divide-line">
      {PREF_LABELS.map(([k, label, desc]) => (
        <Switch key={k} label={label} description={desc} checked={!!prefs[k]} onChange={v => void set({ [k]: v })} />
      ))}
      <div className="flex min-h-14 items-center justify-between gap-4 py-2">
        <label htmlFor="pref-hora" className="flex flex-col">
          <span className="font-medium">Horário do lembrete</span>
          <span className="text-sm text-muted">Horário de Brasília</span>
        </label>
        <Input id="pref-hora" type="time" className="w-32" value={String(prefs.reminder_time).slice(0, 5)} onChange={e => e.target.value && void set({ reminder_time: e.target.value })} />
      </div>
    </div>
  );
}

function DangerZone() {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  async function exportData() {
    const { data, error } = await supabase.rpc("export_my_data");
    if (error) return toast(friendlyError(error), "error");
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `honra-meus-dados-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    toast("Seus dados foram baixados");
  }
  async function del() {
    setBusy(true);
    const { error } = await supabase.rpc("delete_my_account");
    setBusy(false);
    if (error) return toast(friendlyError(error), "error");
    await signOut();
    localStorage.removeItem("honra.auth");
    toast("Sua conta e seus dados foram excluídos.");
    navigate("/", { replace: true });
  }
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium">Baixar meus dados</p>
          <p className="text-sm text-muted">Um arquivo com seu perfil, anotações, favoritos e histórico (LGPD, art. 18).</p>
        </div>
        <Button variant="outline" onClick={() => void exportData()}>
          <Download className="size-4" aria-hidden /> Baixar
        </Button>
      </div>
      <div className="flex flex-col gap-2 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-medium text-danger">Excluir minha conta</p>
          <p className="text-sm text-muted">Apaga definitivamente sua conta e todos os seus dados. Não é possível desfazer.</p>
        </div>
        <Button variant="danger" onClick={() => setOpen(true)}>
          <Trash2 className="size-4" aria-hidden /> Excluir conta
        </Button>
      </div>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Excluir conta definitivamente"
        footer={
          <>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button variant="danger" loading={busy} disabled={typed.trim().toUpperCase() !== "EXCLUIR"} onClick={() => void del()}>
              Excluir para sempre
            </Button>
          </>
        }
      >
        <p className="mb-4">Todos os seus favoritos, anotações, marcações, reflexões, orações, conquistas e histórico serão apagados. Esta ação não pode ser desfeita.</p>
        <Field label='Digite "EXCLUIR" para confirmar'>{p => <Input {...p} value={typed} onChange={e => setTyped(e.target.value)} autoCapitalize="characters" autoComplete="off" />}</Field>
      </Modal>
    </div>
  );
}

/** Preferência de perfil público (usada na tela de Configurações). */
function PrivacySetting() {
  const { user, profile, refreshProfile } = useAuth();
  const [publicProfile, setPublicProfile] = useState(profile?.profile_public ?? false);
  useEffect(() => setPublicProfile(profile?.profile_public ?? false), [profile?.profile_public]);
  async function setPrivacy(v: boolean) {
    if (!user) return;
    setPublicProfile(v);
    const { error } = await supabase.from("profiles").update({ profile_public: v }).eq("id", user.id);
    if (error) {
      setPublicProfile(!v);
      return toast(friendlyError(error), "error");
    }
    await refreshProfile();
  }
  return (
    <Switch label="Perfil visível para outros usuários" description="Mostra nome, foto e bio para pessoas com conta. Suas anotações, orações e histórico continuam privados." checked={publicProfile} onChange={v => void setPrivacy(v)} />
  );
}

function BackLink({ to, children }: { to: string; children: string }) {
  return (
    <Link to={to} className="mb-3 inline-flex min-h-11 items-center gap-1.5 text-sm text-muted hover:text-primary">
      <ArrowLeft className="size-4" aria-hidden /> {children}
    </Link>
  );
}

function CardTitle({ icon: Icon, children }: { icon: typeof Bell; children: string }) {
  return (
    <SectionTitle>
      <span className="flex items-center gap-2">
        <Icon className="size-5 text-primary" aria-hidden /> {children}
      </span>
    </SectionTitle>
  );
}

export function ProfilePage() {
  useTitle("Perfil");
  const { user, profile, role } = useAuth();
  const stats = useStats();
  const history = useMine("history", { limit: 5 });

  const statItems = [
    { label: "Capítulos lidos", value: stats.data?.chapters, icon: BookOpen },
    { label: "Favoritos", value: stats.data?.favorites, icon: Heart },
    { label: "Anotações", value: stats.data?.notes, icon: PenLine },
    { label: "Marcações", value: stats.data?.highlights, icon: Highlighter },
    { label: "Conquistas", value: stats.data?.achievements, icon: Trophy },
  ];

  return (
    <>
      <PageHeader eyebrow="Sua conta" title="Perfil" />
      <div className="flex flex-col gap-6">
        <Card>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <Avatar name={profile?.full_name || user?.email || ""} url={profile?.avatar_url} size={88} />
            <div className="min-w-0 flex-1">
              <h2 className="text-2xl">{profile?.full_name || "Sem nome"}</h2>
              <p className="truncate text-sm text-muted">{user?.email}</p>
              <p className="mt-1 text-sm text-muted">Membro desde {formatDate(profile?.created_at)}</p>
              {role && role !== "user" && (
                <div className="mt-2">
                  <Badge tone="primary">{role === "superadmin" ? "Superadministrador" : "Administrador"}</Badge>
                </div>
              )}
            </div>
            <div className="flex flex-wrap gap-2 sm:flex-col sm:items-stretch">
              <ButtonLink to="/perfil/editar">
                <UserPen className="size-4" aria-hidden /> Editar perfil
              </ButtonLink>
              <ButtonLink to="/configuracoes" variant="outline">
                <Settings className="size-4" aria-hidden /> Configurações
              </ButtonLink>
            </div>
          </div>
          {profile?.bio && <p className="mt-4 whitespace-pre-wrap">{profile.bio}</p>}
          {(profile?.interests?.length ?? 0) > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {profile!.interests.map(i => (
                <Badge key={i}>{i}</Badge>
              ))}
            </div>
          )}
          <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {statItems.map(s => (
              <div key={s.label} className="rounded-[var(--radius)] bg-card-2 p-3">
                <dt className="flex items-center gap-1.5 text-xs text-muted">
                  <s.icon className="size-3.5" aria-hidden /> {s.label}
                </dt>
                <dd className="text-xl font-semibold">{stats.isLoading ? "–" : s.value ?? 0}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card>
          <SectionTitle
            action={
              <Link to="/meu-espaco?aba=historico" className="inline-flex min-h-11 items-center text-sm font-medium text-primary">
                Ver tudo
              </Link>
            }
          >
            Atividade recente
          </SectionTitle>
          {history.isLoading ? (
            <Skeleton className="h-20" />
          ) : history.data?.length ? (
            <ul className="flex flex-col">
              {history.data.map(h => (
                <li key={h.id}>
                  <a href={h.link || "/"} className="flex min-h-11 items-center justify-between gap-3 rounded-lg hover:bg-card-2">
                    <span className="truncate">{h.title}</span>
                    <span className="shrink-0 text-xs text-muted">{timeAgo(h.visited_at)}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">Nenhuma atividade ainda.</p>
          )}
        </Card>
      </div>
    </>
  );
}

/** Edição do perfil em tela própria: foto, nome, bio, interesses e objetivos. */
export function EditProfilePage() {
  useTitle("Editar perfil");
  const { profile } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="mx-auto max-w-2xl">
      <BackLink to="/perfil">Perfil</BackLink>
      <PageHeader title="Editar perfil" lead="Essas informações aparecem no seu perfil." />
      <div className="flex flex-col gap-6">
        <Card>
          <SectionTitle>Foto</SectionTitle>
          <AvatarUpload />
        </Card>
        <Card>
          <SectionTitle>Informações</SectionTitle>
          <EditInfo key={profile?.updated_at} onSaved={() => navigate("/perfil")} />
        </Card>
      </div>
    </div>
  );
}

/** Configurações do aplicativo e da conta. */
export function SettingsPage() {
  useTitle("Configurações");
  const { signOut } = useAuth();
  return (
    <div className="mx-auto max-w-3xl">
      <BackLink to="/perfil">Perfil</BackLink>
      <PageHeader eyebrow="Sua conta" title="Configurações" lead="Privacidade, notificações, senha, aplicativo e seus dados." />
      <div className="flex flex-col gap-6">
        <Card>
          <CardTitle icon={ShieldCheck}>Privacidade</CardTitle>
          <PrivacySetting />
        </Card>
        <Card>
          <CardTitle icon={Bell}>Notificações</CardTitle>
          <NotificationPrefs />
        </Card>
        <Card>
          <CardTitle icon={KeyRound}>Senha</CardTitle>
          <ChangePassword />
        </Card>
        <Card>
          <CardTitle icon={Smartphone}>Aplicativo</CardTitle>
          <p className="mb-3 text-sm text-muted">Tema, cor de destaque, tamanho do texto e voz da leitura ficam em Ajustes, no ícone do cabeçalho.</p>
          <div className="flex flex-wrap gap-2">
            <InstallButton />
            <Button variant="outline" onClick={() => void signOut()}>
              <LogOut className="size-4" aria-hidden /> Sair da conta
            </Button>
          </div>
        </Card>
        <Card className="border-danger/40">
          <CardTitle icon={Database}>Seus dados</CardTitle>
          <DangerZone />
        </Card>
      </div>
    </div>
  );
}

export function NotificationsPage() {
  useTitle("Notificações");
  const { user } = useAuth();
  const qc = useQueryClient();
  const q = useMine("notifications", { limit: 100 });
  const refresh = () => {
    void qc.invalidateQueries({ queryKey: ["mine", "notifications"] });
    void qc.invalidateQueries({ queryKey: ["unread"] });
  };
  async function markRead(n?: Tables<"notifications">) {
    if (!user) return;
    let req = supabase.from("notifications").update({ read_at: new Date().toISOString() }).eq("user_id", user.id).is("read_at", null);
    if (n) req = req.eq("id", n.id);
    const { error } = await req;
    if (error) return toast(friendlyError(error), "error");
    refresh();
  }
  async function remove(id: string) {
    const { error } = await supabase.from("notifications").delete().eq("id", id);
    if (error) return toast(friendlyError(error), "error");
    refresh();
  }
  const unread = (q.data ?? []).filter(n => !n.read_at).length;
  return (
    <>
      <PageHeader
        title="Notificações"
        lead={
          <>
            Escolha o que receber em{" "}
            <Link to="/perfil" className="font-medium text-primary underline">
              Perfil
            </Link>
            .
          </>
        }
        action={
          unread > 0 && (
            <Button variant="outline" onClick={() => void markRead()}>
              <CheckCheck className="size-4" aria-hidden /> Marcar todas como lidas
            </Button>
          )
        }
      />
      {q.isLoading ? (
        <SkeletonList rows={4} />
      ) : q.error ? (
        <ErrorState message={friendlyError(q.error)} onRetry={() => void q.refetch()} />
      ) : q.data?.length ? (
        <ul className="flex flex-col gap-2">
          {q.data.map(n => (
            <li key={n.id} className={cx("flex items-start gap-3 rounded-xl border p-4", n.read_at ? "border-line bg-card" : "border-primary/40 bg-primary-soft")}>
              <span className={cx("mt-2 size-2.5 shrink-0 rounded-full", n.read_at ? "bg-transparent" : "bg-earth")} aria-hidden />
              <Link to={n.link || "/notificacoes"} onClick={() => !n.read_at && void markRead(n)} className="min-w-0 flex-1">
                <p className={cx(!n.read_at && "font-semibold")}>
                  {n.title}
                  {!n.read_at && <span className="sr-only"> (não lida)</span>}
                </p>
                {n.body && <p className="mt-0.5 text-sm text-muted">{n.body}</p>}
                <p className="mt-1 text-xs text-muted">{timeAgo(n.created_at)}</p>
              </Link>
              <IconButton label="Remover notificação" onClick={() => void remove(n.id)}>
                <Trash2 className="size-4" aria-hidden />
              </IconButton>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState icon={<Bell className="size-6" aria-hidden />} title="Nenhuma notificação">
          Avisos sobre a Palavra do dia, novos conteúdos e conquistas aparecem aqui.
        </EmptyState>
      )}
    </>
  );
}
