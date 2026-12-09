/* Páginas institucionais e de estado: Termos, Privacidade (LGPD), acesso negado e página não encontrada. */
import type { ReactNode } from "react";
import { Link } from "react-router";
import { ShieldAlert } from "lucide-react";
import { AuthLayout } from "../components/AppShell";
import { ButtonLink, EmptyState } from "../components/ui";
import { useTitle } from "../hooks/useTitle";
import { useAuth } from "../auth/AuthProvider";

const UPDATED = "9 de dezembro de 2026";

function Legal({ title, children }: { title: string; children: ReactNode }) {
  useTitle(title);
  return (
    <AuthLayout wide>
      <article className="prose-honra max-w-none">
        <p className="mb-1 text-sm text-muted">Atualizado em {UPDATED}</p>
        <h1 tabIndex={-1} className="mb-6 text-3xl outline-none sm:text-4xl">
          {title}
        </h1>
        {children}
        <p className="mt-10">
          <Link to="/" className="font-medium text-primary underline">
            Voltar para a Honra
          </Link>
        </p>
      </article>
    </AuthLayout>
  );
}

export function TermsPage() {
  return (
    <Legal title="Termos de Uso">
      <p>Bem-vindo à Honra, uma plataforma para ler a Bíblia, estudar a Palavra e acompanhar sua jornada de fé. Ao criar uma conta ou usar a plataforma, você concorda com estes termos.</p>
      <h2>1. O que oferecemos</h2>
      <p>Acesso gratuito ao texto bíblico (Nova Versão Internacional), ao guia de estudo e à biblioteca de conteúdos. Com uma conta, você também pode salvar favoritos, anotações, marcações, reflexões, orações e acompanhar seu progresso.</p>
      <h2>2. Sua conta</h2>
      <ul>
        <li>Você é responsável por manter sua senha em segurança e pelas atividades realizadas na sua conta.</li>
        <li>As informações do cadastro devem ser verdadeiras.</li>
        <li>Você pode excluir sua conta a qualquer momento, em Perfil.</li>
      </ul>
      <h2>3. Uso adequado</h2>
      <ul>
        <li>Não use a plataforma para atividades ilegais, ofensivas ou que prejudiquem outras pessoas.</li>
        <li>Não tente acessar dados de outros usuários nem burlar as proteções do sistema.</li>
        <li>Contas que violarem estes termos podem ser suspensas.</li>
      </ul>
      <h2>4. Conteúdo</h2>
      <p>O texto bíblico e os conteúdos oficiais pertencem aos seus respectivos titulares e são oferecidos para uso pessoal e não comercial. Suas anotações, reflexões e orações pertencem a você e são privadas.</p>
      <h2>5. Disponibilidade</h2>
      <p>Trabalhamos para manter a plataforma sempre disponível, inclusive sem internet para o que já foi aberto, mas podem ocorrer interrupções para manutenção ou por motivos alheios à nossa vontade.</p>
      <h2>6. Alterações</h2>
      <p>Estes termos podem ser atualizados. Mudanças importantes serão comunicadas na própria plataforma.</p>
    </Legal>
  );
}

export function PrivacyPage() {
  return (
    <Legal title="Política de Privacidade">
      <p>Esta política explica como a Honra trata seus dados pessoais, de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD).</p>
      <h2>Dados que coletamos</h2>
      <ul>
        <li>
          <strong>Cadastro:</strong> nome, e-mail e senha (armazenada de forma criptografada pelo provedor de autenticação).
        </li>
        <li>
          <strong>Perfil (opcional):</strong> foto, bio, interesses e objetivos.
        </li>
        <li>
          <strong>Uso:</strong> favoritos, anotações, marcações, reflexões, orações, histórico de leitura, progresso, dias de atividade e conquistas.
        </li>
        <li>
          <strong>Preferências:</strong> tema e notificações. O tema e o tamanho da letra ficam apenas no seu aparelho.
        </li>
      </ul>
      <h2>Para que usamos</h2>
      <ul>
        <li>Prestar o serviço: guardar seus dados, retomar sua leitura e personalizar recomendações (execução de contrato, art. 7º, V).</li>
        <li>Enviar notificações dentro da plataforma, conforme suas preferências.</li>
        <li>Manter a segurança, prevenir abusos e cumprir obrigações legais (art. 7º, II e IX).</li>
      </ul>
      <p>Não vendemos seus dados e não usamos publicidade de terceiros.</p>
      <h2>Quem tem acesso</h2>
      <p>
        Seus registros pessoais (anotações, orações, reflexões, histórico) são privados: as regras de segurança do banco de dados impedem que outros usuários os vejam. Administradores acessam apenas dados de conta necessários à gestão (nome, e-mail, papel e status). Os dados ficam armazenados na infraestrutura da Supabase e o site é servido pela Cloudflare, que atuam como operadores.
      </p>
      <h2>Seus direitos</h2>
      <ul>
        <li>
          <strong>Acesso e portabilidade:</strong> baixe todos os seus dados em Perfil → Seus dados.
        </li>
        <li>
          <strong>Correção:</strong> edite suas informações em Perfil.
        </li>
        <li>
          <strong>Eliminação:</strong> exclua sua conta em Perfil; todos os seus dados são apagados definitivamente.
        </li>
        <li>
          <strong>Informação e revogação:</strong> você pode ajustar notificações e a visibilidade do perfil a qualquer momento.
        </li>
      </ul>
      <h2>Retenção</h2>
      <p>Mantemos seus dados enquanto sua conta existir. Ao excluí-la, os dados são removidos imediatamente do banco; cópias de segurança são descartadas no ciclo regular do provedor.</p>
      <h2>Cookies e armazenamento local</h2>
      <p>Usamos apenas armazenamento essencial no navegador: a sessão de login e suas preferências de leitura. Não usamos cookies de rastreamento.</p>
    </Legal>
  );
}

export function ForbiddenPage() {
  useTitle("Acesso negado");
  const { user } = useAuth();
  return (
    <div className="py-10">
      <h1 tabIndex={-1} className="sr-only">
        Acesso negado
      </h1>
      <EmptyState icon={<ShieldAlert className="size-6" aria-hidden />} title="Você não tem acesso a esta área" action={<ButtonLink to={user ? "/inicio" : "/"}>Ir para o início</ButtonLink>}>
        Esta página é restrita à equipe de administração da Honra.
      </EmptyState>
    </div>
  );
}

export function NotFoundPage() {
  useTitle("Página não encontrada");
  return (
    <div className="py-10">
      <h1 tabIndex={-1} className="sr-only">
        Página não encontrada
      </h1>
      <EmptyState title="Página não encontrada" action={<ButtonLink to="/">Voltar ao início</ButtonLink>}>
        O endereço pode estar incorreto ou a página foi removida.
      </EmptyState>
    </div>
  );
}
