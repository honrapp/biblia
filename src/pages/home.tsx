/* Boas-vindas (onboarding) e quadros pessoais exibidos no Perfil. */
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowRight, Bell, BookOpen, Compass, Cross, Flame, HandHeart, Heart, Library, ScrollText } from "lucide-react";
import { supabase, friendlyError } from "../lib/supabase";
import { GOALS, GUIDE_SHORTCUTS, INTERESTS } from "../lib/catalog";
import { firstName, timeAgo } from "../lib/format";
import { useActivityDays, useMine } from "../lib/queries";
import { hrefOff, screenOff, useOffConfig } from "../lib/screens";
import { useAuth } from "../auth/AuthProvider";
import { AuthLayout } from "../components/AppShell";
import { Badge, Button, ButtonLink, Card, Checkbox, EmptyState, ErrorState, Progress, SectionTitle, Skeleton, cx } from "../components/ui";
import { useTitle } from "../hooks/useTitle";

function Chips({ options, value, onChange, label }: { options: readonly string[]; value: string[]; onChange: (v: string[]) => void; label: string }) {
  return (
    <fieldset>
      <legend className="sr-only">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(o => {
          const on = value.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(on ? value.filter(x => x !== o) : [...value, o])}
              className={cx("min-h-11 rounded-full border px-4 text-sm font-medium transition-colors", on ? "border-primary bg-primary text-on-primary" : "border-line-strong bg-card text-ink hover:bg-card-2")}
            >
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
export { Chips };

export function OnboardingPage() {
  useTitle("Boas-vindas");
  const { user, profile, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const needsTerms = !profile?.terms_accepted_at;
  const [step, setStep] = useState(0);
  const [interests, setInterests] = useState<string[]>(profile?.interests ?? []);
  const [goals, setGoals] = useState<string[]>(profile?.goals ?? []);
  const [terms, setTerms] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const steps = needsTerms ? 3 : 2;

  async function finish() {
    if (!user) return;
    if (needsTerms && !terms) return setError("É preciso aceitar os termos para continuar.");
    setBusy(true);
    setError(null);
    const { error } = await supabase
      .from("profiles")
      .update({ interests: interests.slice(0, 20), goals: goals.slice(0, 10), onboarded: true, ...(needsTerms ? { terms_accepted_at: new Date().toISOString() } : {}) })
      .eq("id", user.id);
    if (error) {
      setBusy(false);
      return setError(friendlyError(error));
    }
    await supabase.rpc("refresh_achievements");
    await refreshProfile();
    setBusy(false);
    navigate("/", { replace: true });
  }

  return (
    <AuthLayout wide>
      <p className="mb-2 text-sm font-medium text-earth">
        Passo {step + 1} de {steps}
      </p>
      <Progress value={((step + 1) / steps) * 100} label="Progresso da configuração" />
      <div className="mt-6">
        {step === 0 && (
          <>
            <h1 tabIndex={-1} className="mb-2 text-3xl outline-none">
              {profile?.full_name ? `Que bom ter você aqui, ${firstName(profile.full_name)}!` : "Que bom ter você aqui!"}
            </h1>
            <p className="mb-6 text-muted">Quais temas mais tocam seu coração? Vamos usar isso para recomendar conteúdos. Escolha quantos quiser.</p>
            <Chips options={INTERESTS} value={interests} onChange={setInterests} label="Interesses" />
          </>
        )}
        {step === 1 && (
          <>
            <h1 tabIndex={-1} className="mb-2 text-3xl outline-none">Quais são seus objetivos?</h1>
            <p className="mb-6 text-muted">Eles ajudam a montar lembretes e sugestões para a sua jornada.</p>
            <Chips options={GOALS} value={goals} onChange={setGoals} label="Objetivos" />
          </>
        )}
        {step === 2 && (
          <>
            <h1 tabIndex={-1} className="mb-2 text-3xl outline-none">Só mais um detalhe</h1>
            <p className="mb-6 text-muted">Para usar sua área pessoal, confirme que concorda com nossos termos.</p>
            <Checkbox checked={terms} onChange={setTerms}>
              Li e aceito os{" "}
              <Link to="/termos" target="_blank" className="font-medium text-primary underline">
                Termos de Uso
              </Link>{" "}
              e a{" "}
              <Link to="/privacidade" target="_blank" className="font-medium text-primary underline">
                Política de Privacidade
              </Link>
              .
            </Checkbox>
          </>
        )}
        {error && (
          <div className="mt-4">
            <ErrorState message={error} />
          </div>
        )}
        <div className="mt-8 flex items-center justify-between gap-3">
          {step > 0 ? (
            <Button variant="ghost" onClick={() => setStep(s => s - 1)}>
              Voltar
            </Button>
          ) : (
            <Button variant="ghost" onClick={() => (needsTerms ? setStep(2) : void finish())}>
              Pular
            </Button>
          )}
          {step < steps - 1 ? (
            <Button onClick={() => setStep(s => s + 1)}>
              Continuar <ArrowRight className="size-4" aria-hidden />
            </Button>
          ) : (
            <Button loading={busy} onClick={() => void finish()}>
              Começar
            </Button>
          )}
        </div>
      </div>
    </AuthLayout>
  );
}

const shortcutIcon: Record<string, typeof BookOpen> = { book: BookOpen, cross: Cross, scroll: ScrollText, hand: HandHeart, heart: Heart, compass: Compass };

function StreakCard() {
  const { profile } = useAuth();
  const days = useActivityDays(28);
  const [now] = useState(() => Date.now());
  const active = useMemo(() => new Set((days.data ?? []).map(d => d.day)), [days.data]);
  const grid = useMemo(() => {
    const out: { day: string; on: boolean }[] = [];
    for (let i = 27; i >= 0; i--) {
      const d = new Date(now - i * 86400_000).toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
      out.push({ day: d, on: active.has(d) });
    }
    return out;
  }, [active, now]);
  const streak = profile?.streak_current ?? 0;
  return (
    <Card>
      <div className="flex items-center gap-3">
        <div className="grid size-12 place-items-center rounded-full bg-[color-mix(in_srgb,var(--brand-accent)_18%,transparent)] text-earth">
          <Flame className="size-6" aria-hidden />
        </div>
        <div>
          <p className="text-2xl font-semibold leading-none">
            {streak} {streak === 1 ? "dia" : "dias"}
          </p>
          <p className="text-sm text-muted">Sequência atual · recorde {profile?.streak_best ?? 0}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-14 gap-1" role="img" aria-label={`Atividade nos últimos 28 dias: ${active.size} dias ativos`}>
        {grid.map(g => (
          <span key={g.day} className={cx("aspect-square rounded-sm", g.on ? "bg-sage" : "bg-card-2")} title={g.day} />
        ))}
      </div>
    </Card>
  );
}

/** Quadros pessoais exibidos no Perfil: leitura em andamento, sequência, notificações,
 *  atividade recente, objetivos e acesso rápido (antes ficavam na tela "Meu início"). */
export function ProfileDashboard() {
  const { profile } = useAuth();
  const progress = useMine("reading_progress", { limit: 12 });
  const history = useMine("history", { limit: 6 });
  const notifications = useMine("notifications", { limit: 3 });
  const off = useOffConfig();
  const shortcuts = GUIDE_SHORTCUTS.filter(s => !hrefOff(off.data, s.href));

  const inProgress = (progress.data ?? []).filter(p => p.kind === "conteudo" && !p.completed);
  const lastChapter = (progress.data ?? []).find(p => p.kind === "capitulo");
  const resume = inProgress[0] ?? lastChapter ?? null;
  const unreadNotes = (notifications.data ?? []).filter(n => !n.read_at);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
      <div className="flex min-w-0 flex-col gap-6">
        {/* Leitura em andamento */}
        <section aria-labelledby="h-continue">
          <SectionTitle id="h-continue">Leitura em andamento</SectionTitle>
          {progress.isLoading ? (
            <Skeleton className="h-24 w-full" />
          ) : resume ? (
            <Card className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">{resume.kind === "capitulo" ? <BookOpen className="size-6" aria-hidden /> : <Library className="size-6" aria-hidden />}</div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted">{resume.kind === "capitulo" ? "Último capítulo lido" : "Continue de onde parou"}</p>
                <p className="truncate text-lg font-semibold">{resume.title}</p>
                {resume.kind === "conteudo" && <Progress value={Number(resume.position) * 100} label={`Progresso em ${resume.title}`} />}
              </div>
              <ButtonLink to={resume.link || "/"} className="sm:w-auto">
                Continuar <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </Card>
          ) : (
            <EmptyState icon={<BookOpen className="size-6" aria-hidden />} title="Comece sua primeira leitura" action={<ButtonLink to="/#/biblia">Abrir a Bíblia</ButtonLink>}>
              Quando você ler um capítulo ou conteúdo, ele aparece aqui para continuar depois.
            </EmptyState>
          )}
          {inProgress.length > 1 && (
            <ul className="mt-3 flex flex-col gap-2">
              {inProgress.slice(1, 5).map(p => (
                <li key={p.ref}>
                  <Link to={p.link || "/biblioteca"} className="flex flex-col gap-2 h-card p-4 hover:border-line-strong">
                    <span className="font-medium">{p.title}</span>
                    <Progress value={Number(p.position) * 100} label={`Progresso em ${p.title}`} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Acesso rápido */}
        <section aria-labelledby="h-rapido">
          <SectionTitle id="h-rapido">Acesso rápido</SectionTitle>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {shortcuts.map(s => {
              const Icon = shortcutIcon[s.icon];
              return (
                <li key={s.href}>
                  <a href={s.href} className="flex h-full min-h-24 flex-col gap-2 h-card p-4 hover:border-line-strong">
                    <Icon className="size-6 text-primary" aria-hidden />
                    <span className="font-semibold leading-tight">{s.label}</span>
                    <span className="text-sm leading-snug text-muted">{s.desc}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <aside className="flex flex-col gap-6" aria-label="Seu resumo">
        <StreakCard />

        <Card>
          <SectionTitle
            action={
              <Link to="/notificacoes" className="inline-flex min-h-11 items-center text-sm font-medium text-primary">
                Ver todas
              </Link>
            }
          >
            <span className="flex items-center gap-2 font-sans text-base font-semibold">
              <Bell className="size-5 text-primary" aria-hidden /> Notificações
            </span>
          </SectionTitle>
          {notifications.isLoading ? (
            <Skeleton className="h-16" />
          ) : unreadNotes.length ? (
            <ul className="flex flex-col gap-3">
              {unreadNotes.map(n => (
                <li key={n.id}>
                  <Link to={n.link || "/notificacoes"} className="block rounded-lg p-1 hover:bg-card-2">
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="text-xs text-muted">{timeAgo(n.created_at)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">Tudo em dia por aqui.</p>
          )}
        </Card>

        <Card>
          <SectionTitle
            action={
              screenOff(off.data, "meu-espaco") ? undefined : (
                <Link to="/meu-espaco?aba=historico" className="inline-flex min-h-11 items-center text-sm font-medium text-primary">
                  Ver tudo
                </Link>
              )
            }
          >
            <span className="font-sans text-base font-semibold">Atividade recente</span>
          </SectionTitle>
          {history.isLoading ? (
            <Skeleton className="h-24" />
          ) : history.data?.length ? (
            <ul className="flex flex-col gap-1">
              {history.data.map(h => (
                <li key={h.id}>
                  <a href={h.link || "/"} className="flex min-h-11 items-center justify-between gap-3 rounded-lg px-1 hover:bg-card-2">
                    <span className="truncate text-sm">{h.title}</span>
                    <span className="shrink-0 text-xs text-muted">{timeAgo(h.visited_at)}</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted">Suas leituras recentes aparecem aqui.</p>
          )}
        </Card>

        <Card>
          <h2 className="mb-3 font-sans text-base font-semibold">Seus objetivos</h2>
          {(profile?.goals?.length ?? 0) > 0 ? (
            <div className="flex flex-wrap gap-2">
              {profile!.goals.map(g => (
                <Badge key={g} tone="primary">
                  {g}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted">
              Nenhum objetivo escolhido.{" "}
              <Link to="/perfil/editar" className="font-medium text-primary underline">
                Definir objetivos
              </Link>
            </p>
          )}
        </Card>
      </aside>
    </div>
  );
}
