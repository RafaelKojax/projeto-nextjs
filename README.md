# Blog & Portfólio Full-Stack — Next.js, TypeScript e Firebase Firestore

Aplicação web desenvolvida como projeto prático da Pós-Graduação (MIT) em Desenvolvimento Web Full Stack do **Instituto Infnet** (Módulo 4 — Arquitetura Jamstack e Renderização Híbrida). O projeto combina páginas pré-renderizadas com **ISR (Incremental Static Regeneration)**, rotas protegidas via **SSR (Server-Side Rendering)**, autenticação baseada em **JWT** e persistência de dados em nuvem com **Firebase Cloud Firestore**.

---

## Arquitetura e Estratégias de Renderização

A aplicação utiliza o Pages Router do **Next.js 14** para aplicar a estratégia de renderização mais adequada a cada fluxo:

* **ISR (`getStaticProps` com `revalidate: 60`):** Utilizado na página inicial (`/`) e nas páginas dinâmicas de artigos (`/posts/[slug]`), garantindo carregamento rápido via cache estático com atualização automática em segundo plano a cada 60 segundos.
* **SSR (`getServerSideProps`):** Aplicado na página de perfil (`/perfil`), validando o token JWT da sessão no servidor antes de renderizar os dados privados do usuário autenticado.
* **SSG (Geração Estática):** Aplicado nas páginas de entrada e formulários (`/login`, `/cadastro`, `/contato` e `/404`).
* **API Routes Serverless (`/api/*`):** Endpoints em Node.js responsáveis pelo fluxo de autenticação (`/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, `/api/auth/me`), publicação de comentários (`/api/comments`) e envio de mensagens de contato (`/api/contact`).

---

## Tecnologias Utilizadas

* **Framework & Linguagem:** Next.js 14 (`14.0.3`), React 18, TypeScript
* **Banco de Dados & Backend:** Firebase Admin SDK, Cloud Firestore
* **Autenticação & Segurança:** JSON Web Tokens (`JWT`), cookies `HttpOnly`, hash de senhas
* **Formulários & Validação:** React Hook Form, `@hookform/resolvers`, esquemas de validação
* **Estilização:** CSS Modules / CSS global otimizado
* **Deploy & CI/CD:** GitHub + Netlify

---

## Funcionalidades Principais

* **Leitura de Artigos e Portfólio:** Listagem de postagens na página inicial e visualização individual via rotas dinâmicas (`/posts/boas-vindas`, `/posts/sobre-nos`, etc.).
* **Cadastro e Autenticação de Usuários:** Registro de novas contas (`/cadastro`), login (`/login`), encerramento de sessão e verificação de usuário autenticado.
* **Área de Perfil Protegida (`/perfil`):** Acesso restrito a usuários logados com redirecionamento automático em caso de sessão inválida ou expirada.
* **Sistema de Comentários:** Interação nos artigos com gravação e leitura persistente no Cloud Firestore.
* **Formulário de Contato (`/contato`):** Validação no cliente e no servidor com armazenamento das mensagens no banco de dados.

---

## Estrutura de Rotas

| Rota | Estratégia | Descrição |
| :--- | :--- | :--- |
| `/` | ISR (60s) | Página inicial com listagem de posts e apresentação do portfólio |
| `/posts/[slug]` | ISR (60s) | Página de leitura individual do post e seção de comentários |
| `/perfil` | SSR | Página privada do usuário autenticado |
| `/cadastro` | SSG | Formulário de criação de conta |
| `/login` | SSG | Formulário de autenticação |
| `/contato` | SSG | Formulário de contato com validação |
| `/api/auth/*` | Serverless | Endpoints de registro, login, logout e sessão atual |
| `/api/comments` | Serverless | Endpoint para leitura e criação de comentários |
| `/api/contact` | Serverless | Endpoint para envio de mensagens de contato |

---

## Configuração e Execução Local

### 1. Pré-requisitos
* **Node.js** (v18 ou superior)
* Projeto configurado no **Firebase Console** com o **Cloud Firestore** ativado e uma chave privada de **Conta de Serviço** (`.json`)

### 2. Instalação das dependências
```bash
git clone [https://github.com/RafaelKojax/projeto-nextjs.git](https://github.com/RafaelKojax/projeto-nextjs.git)
cd projeto-nextjs
npm install