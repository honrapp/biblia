# Honra

**Conheça Jesus mais de perto.**

Plataforma em português do Brasil para ler a Bíblia (NVI), aprofundar-se na Palavra e acompanhar a própria jornada: guia bíblico completo (introdução aos 66 livros, História de Jesus, Jesus nas Escrituras, temas, glossário, linha do tempo e atlas), biblioteca de conteúdos e área pessoal com favoritos, anotações, marcações, histórico, reflexões, orações, sequência e conquistas.

Produção: <https://biblia.honra.online>

## Stack

| Camada | Tecnologia |
| --- | --- |
| Interface | Vite 8, React 19, TypeScript 6, Tailwind CSS 4, React Router 8, TanStack Query 5, Lucide |
| PWA | vite-plugin-pwa 2 (Workbox 7, estratégia `injectManifest`, `src/sw.ts`) |
| Backend | Supabase: Postgres + RLS, Auth, Storage (buckets `avatars` e `content-media`) |
| Hospedagem | Cloudflare Pages (integração Git) |
| CI | GitHub Actions: lint, checagem de tipos, testes e build |

### Por que Cloudflare Pages (e não Workers)

A Cloudflare hoje recomenda **Workers com static assets** para projetos novos, e o Pages continua suportado. O projeto já roda no Pages, conectado ao GitHub, com o domínio `biblia.honra.online`. Mantê-lo entrega o que o projeto precisa sem risco de migração:

- deploy automático de produção a cada merge na `main`;
- deploy de pré-visualização (URL própria) para cada pull request;
- arquivo `_headers` para segurança e cache, com fallback de SPA nativo.

O app é 100% estático: não há código de servidor que justifique um Worker. Se no futuro houver lógica de borda (por exemplo, SSR ou APIs próprias), a migração é direta: `wrangler.jsonc` com `assets.directory = "./dist"` e `not_found_handling = "single-page-application"`.

## Arquitetura

O guia bíblico original (HTML, CSS e JavaScript sem framework, cerca de 40 telas) foi **preservado integralmente** em `legacy/`. Ele continua sendo a experiência de leitura pública e é carregado na mesma página. A área do usuário e a administração são feitas em React.

| Rota | Quem acessa | Responsável |
| --- | --- | --- |
| `/` e `/#/...` | Todos (Visitante incluído) | Guia bíblico (`legacy/`) |
| `/biblioteca`, `/biblioteca/:slug` | Todos | React |
| `/entrar`, `/cadastro`, `/recuperar-senha`, `/redefinir-senha`, `/auth/callback` | Todos | React |
| `/boas-vindas`, `/inicio`, `/meu-espaco`, `/perfil`, `/notificacoes` | Usuário autenticado | React |
| `/admin` | Administrador e Superadministrador | React |
| `/termos`, `/privacidade` | Todos | React |

Guia e React conversam apenas por eventos de `window`:

- `honra:route`: o guia avisa a rota atual; usado para histórico, progresso e sequência.
- `honra:verses`: favoritar, marcar ou anotar versículos selecionados.
- `honra:account`: o React informa a conta; o guia mostra avatar, sino e menu.
- `honra:prefs`, `honra:toast`, `honra:installable`.

A classe `app-mode` no `<html>` esconde o guia quando uma página React está ativa. O CSS do guia fica na camada `@layer legacy`, abaixo do Tailwind.

## Papéis e segurança

| Papel | Pode |
| --- | --- |
| **Visitante** | Ler o guia, a Bíblia e os conteúdos publicados |
| **Usuário** | Tudo do visitante, mais a área pessoal. Todo cadastro público recebe este papel. |
| **Administrador** | Gerenciar conteúdos, categorias, Palavra do dia, comunicados e suspender usuários comuns; ler a auditoria |
| **Superadministrador** | Tudo do administrador, mais alterar papéis e configurações da plataforma |

- **Proteção no banco:** RLS em todas as tabelas, com políticas explícitas por operação. O papel vem da tabela `user_roles`, que o cliente não consegue alterar. Funções administrativas verificam o papel no servidor (`security definer`). As rotas protegidas no React servem só à experiência do usuário.
- **Dono do dado:** dados pessoais têm `user_id = auth.uid()` em todas as políticas. Gatilhos impedem alterar campos protegidos (sequência, status da conta, termos).
- **Abuso:** limite de ações por minuto (gatilhos de rate limit), limites de tamanho em todas as colunas de texto e Markdown renderizado sem HTML bruto (links só `/` ou `https://`).
- **Primeiro superadministrador:** é definido no banco pela configuração privada `private.bootstrap_superadmin_email`, que não fica no código. Quando essa conta se cadastra, recebe o papel automaticamente, mas só se ainda não existir nenhum superadministrador.
- **LGPD:** exportação dos dados (Perfil → Seus dados), exclusão definitiva da conta, perfil privado por padrão e cache da API apagado ao sair.
- **Teste de segurança:** `supabase/tests/seguranca.sql` testa isolamento entre usuários, escalonamento de privilégio e o papel Visitante. Rode no SQL Editor; todas as linhas devem dar `OK`.

## Configuração local

Requisitos: Node 22 ou superior e npm.

```sh
npm install
cp .env.example .env.local   # preencha a chave publicável
npm run dev                  # http://localhost:5173
```

### Variáveis de ambiente

| Variável | Descrição |
| --- | --- |
| `VITE_SUPABASE_URL` | URL do projeto Supabase |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Chave **publicável** (`sb_publishable_...`). É pública por definição: o acesso é controlado pelo RLS. |
| `VITE_SITE_URL` | URL do site (opcional) |
| `VITE_AUTH_GOOGLE`, `VITE_AUTH_APPLE` | `true` para mostrar login social, depois de configurar o provedor no Supabase |

Os valores públicos de produção ficam em `.env.production`. **Nunca** coloque a chave secreta (`sb_secret_...`) ou a `service_role` em variáveis `VITE_` nem no repositório: ela daria acesso total ao banco. `.env.local` é ignorado pelo Git.

### Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento (gera o guia antes) |
| `npm run build` | Checagem de tipos e build de produção em `dist/` |
| `npm run preview` | Serve o build (o service worker só funciona no build) |
| `npm run lint` / `npm run typecheck` / `npm test` | Qualidade |
| `npm run guia` | Gera `public/legacy/` a partir de `legacy/parts/` |
| `npm run texto` | Regenera `public/biblia-nvi.js` a partir de `data/BibliaNVI.json` |
| `npm run pwa-assets` | Regenera os ícones do PWA a partir de `public/icons/honra-isotipo.svg` |
| `npm run db:types` | Regenera `src/lib/database.types.ts` (exige `supabase login`) |

## Banco de dados (Supabase)

O schema é versionado em `supabase/migrations/`:

- `20261209000100_esquema_inicial.sql`: tabelas, RLS, funções, gatilhos e storage;
- `20261209000200_conteudo_inicial.sql`: categorias e os primeiros conteúdos da biblioteca.

`supabase/seed.sql` tem dados só de desenvolvimento.

```sh
npx supabase login
npx supabase link --project-ref shfnpykgiegtfjqoqoeu
npx supabase db push        # aplica migrações novas
npx supabase db reset       # ambiente local: recria o banco e aplica o seed
```

Para criar uma migração nova, use `npx supabase migration new nome`, escreva o SQL (com RLS e políticas para toda tabela nova), rode `db push` e depois `npm run db:types`.

### Autenticação

- E-mail e senha com confirmação de e-mail obrigatória. A senha tem no mínimo 8 caracteres, com letras e números.
- Em Supabase → Authentication → URL Configuration:
  - Site URL: `https://biblia.honra.online`
  - Redirect URLs: o domínio de produção, `https://biblia-alg.pages.dev/**`, `https://*.biblia-alg.pages.dev/**` (pré-visualizações) e `http://localhost:5173/**`.
- **Google e Apple:** crie as credenciais OAuth no Google Cloud ou na Apple Developer e ative o provedor em Supabase → Authentication → Providers. Depois defina `VITE_AUTH_GOOGLE=true` e/ou `VITE_AUTH_APPLE=true` em `.env.production`.
- **E-mails em produção:** configure um SMTP próprio em Authentication → Emails. O SMTP padrão do Supabase tem limite baixo de envios por hora.

## Deploy

**Cloudflare Pages**, projeto `biblia`, conectado a `honrapp/biblia`:

| Configuração | Valor |
| --- | --- |
| Branch de produção | `main` |
| Comando de build | `npm run build` |
| Diretório de saída | `dist` |
| Node | `.node-version` (22) |

- Merge na `main` publica em produção. Cada pull request ganha um deploy de pré-visualização com URL própria, comentada no PR pela integração da Cloudflare.
- Segredos ficam no painel da Cloudflare (Settings → Variables and Secrets) ou no GitHub (Settings → Secrets), nunca no código. O front-end não precisa de nenhum segredo.

**GitHub Actions:** `.github/workflows/ci.yml` roda lint, tipos, testes e build em cada PR e push na `main`.

**Fluxo de trabalho:** crie uma branch, faça commits no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/) (`feat:`, `fix:`, `docs:`...), abra um PR, aguarde o CI e o deploy de pré-visualização, revise e faça o merge.

## PWA

- Manifesto completo: ícones 192, 512 e maskable, `standalone`, cores da marca e atalhos.
- O service worker guarda em cache o app shell e o texto bíblico completo, que funcionam offline.
- Dados do Supabase usam rede primeiro, com cache como reserva. Autenticação nunca usa cache.
- Fallback offline em `offline.html`.
- O botão de instalação é próprio, com instruções específicas para iPhone e iPad.
- Quando há uma versão nova, o app avisa e o usuário escolhe quando atualizar.

## Conteúdo do guia

Validação do conteúdo (referências conferidas no texto da NVI):

```sh
node legacy/tools/validate-data.js themes legacy/parts/content/themes.js
node legacy/tools/check-verses.js
```

## Direitos autorais

O texto bíblico é da Nova Versão Internacional (NVI), © Biblica, Inc. Verifique as condições de licença antes de distribuir publicamente o texto completo.
