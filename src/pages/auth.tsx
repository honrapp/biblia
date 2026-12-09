/* Autenticação: entrar, criar conta, recuperar e redefinir senha, retorno de e-mail/OAuth. */
import { useEffect, useState, type FormEvent, type InputHTMLAttributes } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { Eye, EyeOff, MailCheck } from "lucide-react";
import { supabase, friendlyError } from "../lib/supabase";
import { env } from "../lib/env";
import { passwordProblem, safeNext } from "../lib/format";
import { useAuth } from "../auth/AuthProvider";
import { AuthLayout } from "../components/AppShell";
import { Button, Card, Checkbox, ErrorState, Field, Input, Spinner } from "../components/ui";
import { toast } from "../components/toast";
import { useTitle } from "../hooks/useTitle";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function PasswordInput(props: InputHTMLAttributes<HTMLInputElement>) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Input {...props} type={show ? "text" : "password"} className="pr-12" />
      <button type="button" onClick={() => setShow(s => !s)} className="absolute right-0.5 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-lg text-muted hover:text-ink" aria-label={show ? "Ocultar senha" : "Mostrar senha"} aria-pressed={show}>
        {show ? <EyeOff className="size-5" aria-hidden /> : <Eye className="size-5" aria-hidden />}
      </button>
    </div>
  );
}

function OAuthButtons({ next }: { next: string }) {
  if (!env.googleEnabled && !env.appleEnabled) return null;
  const go = async (provider: "google" | "apple") => {
    const { error } = await supabase.auth.signInWithOAuth({ provider, options: { redirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(next)}` } });
    if (error) toast(friendlyError(error), "error");
  };
  return (
    <div className="flex flex-col gap-2">
      <div className="my-2 flex items-center gap-3 text-sm text-muted">
        <span className="h-px flex-1 bg-line" /> ou <span className="h-px flex-1 bg-line" />
      </div>
      {env.googleEnabled && (
        <Button variant="outline" block onClick={() => void go("google")}>
          Continuar com Google
        </Button>
      )}
      {env.appleEnabled && (
        <Button variant="outline" block onClick={() => void go("apple")}>
          Continuar com Apple
        </Button>
      )}
    </div>
  );
}

export function LoginPage() {
  useTitle("Entrar");
  const [params] = useSearchParams();
  const next = safeNext(params.get("next"));
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(() => (sessionStorage.getItem("honra.suspended") ? "Esta conta está suspensa. Fale com a equipe Honra." : null));
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    sessionStorage.removeItem("honra.suspended");
    if (!EMAIL_RE.test(email.trim())) return setError("Informe um e-mail válido.");
    if (!password) return setError("Informe sua senha.");
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) return setError(friendlyError(error));
    navigate(next, { replace: true });
  }

  return (
    <AuthLayout>
      <h1 tabIndex={-1} className="mb-1 text-3xl outline-none">Entrar</h1>
      <p className="mb-6 text-muted">Acesse sua área para continuar de onde parou.</p>
      <Card>
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <Field label="E-mail">{p => <Input {...p} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} value={email} onChange={e => setEmail(e.target.value)} required />}</Field>
          <Field label="Senha">{p => <PasswordInput {...p} autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required />}</Field>
          {error && <ErrorState message={error} />}
          <Button type="submit" block loading={busy}>
            Entrar
          </Button>
          <Link to="/recuperar-senha" className="self-center py-2 text-sm font-medium text-primary underline-offset-4 hover:underline">
            Esqueci minha senha
          </Link>
        </form>
        <OAuthButtons next={next} />
      </Card>
      <p className="mt-6 text-center text-sm text-muted">
        Ainda não tem conta?{" "}
        <Link to={`/cadastro${params.get("next") ? `?next=${encodeURIComponent(next)}` : ""}`} className="font-semibold text-primary underline-offset-4 hover:underline">
          Criar conta grátis
        </Link>
      </p>
      <p className="mt-2 text-center text-sm">
        <a href="/" className="inline-block py-2 text-muted underline-offset-4 hover:underline">
          Continuar como visitante
        </a>
      </p>
    </AuthLayout>
  );
}

export function SignupPage() {
  useTitle("Criar conta");
  const [params] = useSearchParams();
  const next = safeNext(params.get("next"), "/boas-vindas");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    const n = name.trim().replace(/\s+/g, " ");
    if (n.length < 2) errs.name = "Informe seu nome.";
    if (n.length > 120) errs.name = "Use no máximo 120 caracteres.";
    if (!EMAIL_RE.test(email.trim())) errs.email = "Informe um e-mail válido.";
    const pp = passwordProblem(password);
    if (pp) errs.password = pp;
    if (!terms) errs.terms = "É preciso aceitar os termos para criar a conta.";
    setErrors(errs);
    setError(null);
    if (Object.keys(errs).length) return;
    setBusy(true);
    // O papel é sempre USER: definido no banco (gatilho), nunca pelo cliente.
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { full_name: n, terms_accepted: true }, emailRedirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(next)}` },
    });
    setBusy(false);
    if (error) return setError(friendlyError(error));
    if (data.session) return; // sem confirmação de e-mail: GuestOnly redireciona
    setSent(true);
  }

  if (sent)
    return (
      <AuthLayout>
        <Card className="text-center">
          <div className="mx-auto mb-3 grid size-14 place-items-center rounded-full bg-primary-soft text-primary">
            <MailCheck className="size-7" aria-hidden />
          </div>
          <h1 tabIndex={-1} className="mb-2 text-2xl outline-none">Confirme seu e-mail</h1>
          <p className="text-muted">
            Enviamos um link para <strong className="text-ink">{email.trim()}</strong>. Abra-o para ativar sua conta. Se não encontrar, verifique a caixa de spam.
          </p>
          <ResendButton email={email.trim()} next={next} />
        </Card>
      </AuthLayout>
    );

  return (
    <AuthLayout>
      <h1 tabIndex={-1} className="mb-1 text-3xl outline-none">Criar conta</h1>
      <p className="mb-6 text-muted">Salve favoritos, anotações e acompanhe sua jornada na Palavra.</p>
      <Card>
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <Field label="Nome" error={errors.name}>{p => <Input {...p} autoComplete="name" autoCapitalize="words" value={name} onChange={e => setName(e.target.value)} maxLength={120} required />}</Field>
          <Field label="E-mail" error={errors.email}>{p => <Input {...p} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} value={email} onChange={e => setEmail(e.target.value)} required />}</Field>
          <Field label="Senha" hint="Pelo menos 8 caracteres, com letras e números." error={errors.password}>
            {p => <PasswordInput {...p} autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} required minLength={8} />}
          </Field>
          <div>
            <Checkbox checked={terms} onChange={setTerms} required>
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
            {errors.terms && (
              <p className="mt-1.5 text-sm text-danger" role="alert">
                {errors.terms}
              </p>
            )}
          </div>
          {error && <ErrorState message={error} />}
          <Button type="submit" block loading={busy}>
            Criar conta
          </Button>
        </form>
        <OAuthButtons next={next} />
      </Card>
      <p className="mt-6 text-center text-sm text-muted">
        Já tem conta?{" "}
        <Link to="/entrar" className="font-semibold text-primary underline-offset-4 hover:underline">
          Entrar
        </Link>
      </p>
    </AuthLayout>
  );
}

function ResendButton({ email, next }: { email: string; next: string }) {
  const [wait, setWait] = useState(60);
  const [msg, setMsg] = useState<string | null>(null);
  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait(w => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);
  return (
    <div className="mt-5 flex flex-col items-center gap-2">
      <Button
        variant="outline"
        disabled={wait > 0}
        onClick={async () => {
          const { error } = await supabase.auth.resend({ type: "signup", email, options: { emailRedirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(next)}` } });
          setMsg(error ? friendlyError(error) : "Enviamos um novo link.");
          setWait(60);
        }}
      >
        {wait > 0 ? `Reenviar em ${wait}s` : "Reenviar e-mail"}
      </Button>
      {msg && (
        <p role="status" className="text-sm text-muted">
          {msg}
        </p>
      )}
    </div>
  );
}

export function ForgotPasswordPage() {
  useTitle("Recuperar senha");
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) return setError("Informe um e-mail válido.");
    setBusy(true);
    setError(null);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${location.origin}/redefinir-senha` });
    setBusy(false);
    // Mesma resposta exista ou não a conta (evita descobrir e-mails cadastrados)
    if (error && /rate limit|too many/i.test(error.message)) return setError(friendlyError(error));
    setDone(true);
  }
  return (
    <AuthLayout>
      <h1 tabIndex={-1} className="mb-1 text-3xl outline-none">Recuperar senha</h1>
      <p className="mb-6 text-muted">Informe seu e-mail e enviaremos um link para criar uma nova senha.</p>
      <Card>
        {done ? (
          <p role="status">Se existir uma conta com esse e-mail, você receberá o link em instantes. Abra-o neste mesmo navegador.</p>
        ) : (
          <form onSubmit={submit} noValidate className="flex flex-col gap-4">
            <Field label="E-mail">{p => <Input {...p} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" value={email} onChange={e => setEmail(e.target.value)} required />}</Field>
            {error && <ErrorState message={error} />}
            <Button type="submit" block loading={busy}>
              Enviar link
            </Button>
          </form>
        )}
      </Card>
      <p className="mt-6 text-center text-sm">
        <Link to="/entrar" className="inline-block py-2 font-semibold text-primary underline-offset-4 hover:underline">
          Voltar para entrar
        </Link>
      </p>
    </AuthLayout>
  );
}

export function ResetPasswordPage() {
  useTitle("Nova senha");
  const { loading, user } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [waited, setWaited] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setWaited(true), 3000);
    return () => clearTimeout(t);
  }, []);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const pp = passwordProblem(password);
    if (pp) return setError(pp);
    if (password !== confirm) return setError("As senhas não coincidem.");
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setError(friendlyError(error));
    toast("Senha alterada com sucesso.");
    navigate("/inicio", { replace: true });
  }

  if (loading || (!user && !waited))
    return (
      <AuthLayout>
        <div className="grid place-items-center py-10">
          <Spinner label="Validando o link" />
        </div>
      </AuthLayout>
    );
  if (!user)
    return (
      <AuthLayout>
        <h1 tabIndex={-1} className="mb-4 text-3xl outline-none">Link inválido</h1>
        <ErrorState message="Este link expirou ou já foi usado. Peça um novo link de recuperação." />
        <Link to="/recuperar-senha" className="mt-4 font-semibold text-primary underline">
          Pedir novo link
        </Link>
      </AuthLayout>
    );
  return (
    <AuthLayout>
      <h1 tabIndex={-1} className="mb-6 text-3xl outline-none">Criar nova senha</h1>
      <Card>
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <Field label="Nova senha" hint="Pelo menos 8 caracteres, com letras e números.">{p => <PasswordInput {...p} autoComplete="new-password" value={password} onChange={e => setPassword(e.target.value)} />}</Field>
          <Field label="Confirme a nova senha">{p => <PasswordInput {...p} autoComplete="new-password" value={confirm} onChange={e => setConfirm(e.target.value)} />}</Field>
          {error && <ErrorState message={error} />}
          <Button type="submit" block loading={busy}>
            Salvar nova senha
          </Button>
        </form>
      </Card>
    </AuthLayout>
  );
}

/** Retorno da confirmação de e-mail e do login social (PKCE: o código é trocado pela sessão automaticamente). */
export function AuthCallbackPage() {
  useTitle("Entrando");
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { loading, user } = useAuth();
  const next = safeNext(params.get("next"));
  const errDesc = params.get("error_description") || new URLSearchParams(location.hash.slice(1)).get("error_description");
  const [timedOut, setTimedOut] = useState(false);
  useEffect(() => {
    if (!loading && user) navigate(next, { replace: true });
  }, [loading, user, next, navigate]);
  useEffect(() => {
    const t = setTimeout(() => setTimedOut(true), 8000);
    return () => clearTimeout(t);
  }, []);
  return (
    <AuthLayout>
      {errDesc || timedOut ? (
        <>
          <h1 tabIndex={-1} className="mb-4 text-3xl outline-none">Não foi possível entrar</h1>
          <ErrorState message={errDesc ? "O link é inválido ou expirou. Tente entrar novamente." : "A confirmação demorou mais que o esperado. Se você abriu o link em outro navegador, entre com seu e-mail e senha."} />
          <Link to="/entrar" className="mt-4 font-semibold text-primary underline">
            Ir para entrar
          </Link>
        </>
      ) : (
        <div className="grid place-items-center gap-3 py-10 text-center">
          <Spinner label="Confirmando seu acesso" />
          <p className="text-muted">Confirmando seu acesso…</p>
        </div>
      )}
    </AuthLayout>
  );
}
