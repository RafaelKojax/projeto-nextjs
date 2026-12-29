# SPEC.md — Migração Jamstack Blog & Portfólio para Next.js

## 1. Visão Geral e Origem da Migração
Migração e evolução do projeto de blog e portfólio desenvolvido anteriormente em Gatsby, localizado em:
`/home/rafael/projects_web/modulo-4_front-end-jamstack-com-gatsby/11sby`

O agente deve inspecionar esse diretório de origem para reaproveitar os artigos/conteúdos, textos institucionais, identidade visual (paleta de cores, tipografia e layout responsivo) e estrutura semântica, adaptando-os para **Next.js** com **TypeScript**, persistência no **Firebase Firestore**, integração com **Strapi CMS (GraphQL)** e autenticação completa de usuários.

---

## 2. Stack Tecnológica Obrigatória (Alinhada à Rubrica)
* **Framework e Roteamento:** Next.js (versão LTS estável) com **Pages Router (`src/pages/`)** e **TypeScript** (`strict: true`).
  * *Motivo arquitetural:* Uso explícito de `getStaticProps`, `getStaticPaths`, `getServerSideProps` e `src/pages/api/*` conforme exigido na rubrica de avaliação.
* **CMS & GraphQL Client:**
  * **Strapi CMS** (consumido via endpoint GraphQL configurado em `NEXT_PUBLIC_STRAPI_GRAPHQL_URL`).
  * **Apollo Client (`@apollo/client` + `graphql`)**: Uso de `ApolloProvider` no `_app.tsx` e hooks do Apollo GraphQL (`useQuery` / `useMutation`) em componentes client-side (ex.: busca/filtragem dinâmica de posts ou carregamento complementar), com fallback seguro para os dados migrados do projeto Gatsby caso a instância Strapi esteja offline durante o build.
* **Banco de Dados:** **Firebase Firestore** (acessado no servidor via `firebase-admin` nas API Routes e `getServerSideProps`).
* **Autenticação e Sessão:** Fluxo completo próprio ou via JWT em cookie `HttpOnly` seguro (`jose` + `bcryptjs`) armazenando usuários na coleção `users` do Firestore e validando sessão tanto no front-end (Context API / hook `useAuth`) quanto no back-end (API Routes e `getServerSideProps`).
* **Validação (Front-end e Back-end):** `zod` (schemas compartilhados em `src/schemas/` usados tanto na validação dos formulários no navegador quanto nos endpoints `src/pages/api/`).
* **Estilização:** CSS Modules ou Tailwind CSS (responsivo mobile-first, preservando o visual do projeto Gatsby original).
* **Deploy Serverless:** Netlify (com `@netlify/plugin-nextjs`) ou Vercel.

---

## 3. Mapeamento da Rubrica Acadêmica vs. Implementação

### Rubrica 1: Arquitetura, Performance e Segurança
* **Deploy Serverless:** Configurado para Netlify/Vercel com variáveis de ambiente documentadas em `.env.example`.
* **Dados do CMS Strapi:** Queries GraphQL buscando posts/projetos do Strapi (`NEXT_PUBLIC_STRAPI_GRAPHQL_URL`), com fallback resiliente para o conteúdo local migrado de `/home/rafael/projects_web/modulo-4_front-end-jamstack-com-gatsby/projeto_gatsby`.
* **API Routes (`src/pages/api/`):**
  * `POST /api/auth/register`: Criação de conta de usuário com validação Zod, hash `bcryptjs` e gravação no Firestore.
  * `POST /api/auth/login`: Autenticação de credenciais no Firestore e emissão de cookie `HttpOnly` JWT.
  * `POST /api/auth/logout`: Encerramento da sessão e limpeza do cookie.
  * `GET /api/auth/me`: Retorna o usuário autenticado atual para hidratação do estado no front-end.
  * `GET /api/comments?postSlug=...`: Lista comentários de um post no Firestore.
  * `POST /api/comments` (**Rota Protegida**): Exige token JWT válido (retorna `401 Unauthorized` se não autenticado), valida dados com Zod e salva comentário no Firestore.
  * `POST /api/contact`: Recebe envio do formulário de contato, valida no back-end e persiste na coleção `contacts` do Firestore.
* **Banco de Dados:** **Firebase Firestore** configurado via variáveis `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL` e `FIREBASE_PRIVATE_KEY`.

### Rubrica 2: Formulários e Persistência
Ao menos **3 formulários** completos com validação **client-side** (feedback imediato por campo antes do envio) e **server-side** (validação Zod nas API Routes antes de gravar no Firestore):
1. **Formulário de Cadastro (`src/components/forms/RegisterForm.tsx` -> `/cadastro`):** Nome, e-mail, senha e confirmação de senha -> salva na coleção `users` do Firestore.
2. **Formulário de Login (`src/components/forms/LoginForm.tsx` -> `/login`):** E-mail e senha -> valida contra coleção `users` no Firestore e inicia sessão.
3. **Formulário de Comentários Autenticados (`src/components/forms/CommentForm.tsx` -> `/posts/[slug]`):** Texto do comentário (exibido apenas para usuários autenticados) -> salva na coleção `comments` do Firestore.
4. **Formulário de Contato (`src/components/forms/ContactForm.tsx` -> `/contato` ou Home):** Nome, e-mail, assunto e mensagem (migrado e evoluído do Gatsby) -> salva na coleção `contacts` do Firestore.

### Rubrica 3: Renderização Otimizada e Rotas Dinâmicas
* **Hooks do Apollo GraphQL:** Uso explícito de `useQuery` (ex.: componente `RelatedPosts` ou `StrapiFeed` buscando artigos/categorias via GraphQL do Strapi com estados `loading`, `error` e `data`).
* **`getStaticProps` + `getStaticPaths` (SSG/ISR):**
  * `src/pages/index.tsx` (**Home `/`**): Carrega a lista de posts via `getStaticProps` (com `revalidate: 60`).
  * `src/pages/posts/[slug].tsx` (**Rota Dinâmica**): Gera páginas individuais dos artigos via `getStaticPaths` e `getStaticProps` (com `fallback: 'blocking'`).
* **`getServerSideProps` (SSR + Proteção de Rota):**
  * `src/pages/perfil.tsx` (ou `src/pages/dashboard.tsx`): Verifica o cookie de sessão no servidor via `getServerSideProps`; se não houver usuário autenticado, redireciona (`redirect: { destination: '/login', permanent: false }`); se autenticado, carrega os dados do usuário e seus comentários do Firestore diretamente no servidor.
* **Navegação:** Uso consistente de `next/link` no `Header`, cards de artigos e menus responsivos.

### Rubrica 4: Validação e Autenticação de Usuários
* **Criação de usuários:** Fluxo `/cadastro` -> `POST /api/auth/register` -> Firestore (`users`).
* **Login e Logout:** Fluxo `/login` -> `POST /api/auth/login` (cookie `HttpOnly`) e botão "Sair" no `Header` -> `POST /api/auth/logout`.
* **Validação Front-end e Back-end:** Schemas Zod compartilhados validando formato de e-mail, força mínima de senha e campos obrigatórios tanto no cliente quanto na API.
* **Autenticação Front-end e Back-end:**
  * *Front-end:* `AuthContext` controla exibição condicional de botões (Entrar/Cadastrar vs. Perfil/Sair) e bloqueia formulários restritos para visitantes.
  * *Back-end:* Middleware/helper `verifyAuth(req)` protege `POST /api/comments` e `getServerSideProps` em `/perfil`.

---

## 4. Modelagem das Coleções no Firebase Firestore
* **`users`**: `{ id, name, email, passwordHash, createdAt }`
* **`comments`**: `{ id, postSlug, userId, userName, content, createdAt }`
* **`contacts`**: `{ id, name, email, subject, message, createdAt }`

---

## 5. Estrutura de Diretórios Esperada
```text
projeto_nextjs/
├── .env.example
├── .env.local
├── SPEC.md
├── package.json
├── tsconfig.json
└── src/
    ├── components/
    │   ├── layout/ (Layout.tsx, Header.tsx, Footer.tsx)
    │   ├── posts/ (ArticleCard.tsx, ArticleContent.tsx, StrapiHighlights.tsx)
    │   └── forms/ (RegisterForm.tsx, LoginForm.tsx, CommentForm.tsx, ContactForm.tsx)
    ├── contexts/
    │   └── AuthContext.tsx
    ├── lib/
    │   ├── firebaseAdmin.ts
    │   ├── apolloClient.ts
    │   ├── strapi.ts
    │   ├── auth.ts
    │   └── legacyGatsbyData.ts
    ├── schemas/
    │   ├── authSchema.ts
    │   ├── commentSchema.ts
    │   └── contactSchema.ts
    └── pages/
        ├── _app.tsx
        ├── index.tsx
        ├── login.tsx
        ├── cadastro.tsx
        ├── contato.tsx
        ├── perfil.tsx
        ├── posts/
        │   └── [slug].tsx
        └── api/
            ├── auth/ (register.ts, login.ts, logout.ts, me.ts)
            ├── comments/ (index.ts)
            └── contact.ts