# 🚀 Leque de Vagas

Plataforma de divulgação e candidatura a vagas em tecnologia, projetada para conectar talentos em transição de carreira a empresas parceiras.

🔗 **Aplicação publicada (Vercel):** [https://leque-de-vagas-umber.vercel.app](https://leque-de-vagas-umber.vercel.app)

Projeto desenvolvido para a disciplina **Tecnologias para Frontend Avançado (2026.2)** — Centro Universitário UNIESP.

---

## ✨ Funcionalidades

- **Catálogo de Vagas:** Listagem com filtros por área, senioridade, modalidade/local e vagas abertas para iniciantes, com revalidação automática de cache a cada 60 segundos.
- **Autenticação e Controle de Acesso:** Sessões baseadas em JWT (`HS256` via `jose`) armazenadas em cookies `HttpOnly`, com permissões distintas para perfis de **Candidata** e **Empresa**.
- **Fluxo de Candidatura:** Envio de candidaturas vinculadas à conta autenticada da pessoa usuária.
- **Gestão de Vagas (Empresa):** Criação, edição, arquivamento e desarquivamento de oportunidades, além da visualização de candidaturas recebidas.

---

## 🛠️ Stack Tecnológica

- **Framework:** [Next.js](https://nextjs.org/) (App Router & Server Actions)
- **Biblioteca UI:** [React](https://react.dev/)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
- **Autenticação:** [jose](https://github.com/panva/jose) (JWT em cookies)
- **Deploy:** [Vercel](https://vercel.com/)

---

## 💻 Como Executar o Projeto Localmente

### 1️⃣ Clonagem e Instalação

```bash
# 1. Clone o repositório
git clone [https://github.com/Alyere/leque-de-vagas.git](https://github.com/Alyere/leque-de-vagas.git)

# 2. Acesse o diretório do projeto
cd leque-de-vagas

# 3. Instale as dependências
npm install
```

### 2️⃣ Configuração de Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto e defina a chave secreta utilizada para assinar os tokens de sessão:

```env
SESSION_SECRET=sua-chave-secreta-aqui
```

### 3️⃣ Execução em Desenvolvimento

```bash
npm run dev
```

Acesse **[http://localhost:3000](http://localhost:3000)** no navegador.

---

## 🔐 Autenticação e Credenciais de Teste

A aplicação consome a API oficial da disciplina (`POST /sessoes` para autenticação e `POST /pessoas` para cadastro via requisição HTTP, exigindo senha de 8 a 72 caracteres).

Para validar o fluxo de login como **Candidata** diretamente pela interface (`/login`), utilize:

- **E-mail:** `alyere@teste.com`
- **Senha:** `12345678`

---

## 👥 Equipe

- **Alyere Targino**
- **Linda Maria Santos Melo**
- **Maria Gabriele Araújo Gonçalves**
- **Gabriel Gonçalves Menezes Amorim**
