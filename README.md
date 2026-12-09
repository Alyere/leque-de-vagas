# 🚀 Leque de Vagas

Plataforma de vagas em tecnologia voltada para profissionais em transição de carreira.

Projeto desenvolvido para a disciplina **Tecnologias para Frontend Avançado - 2026.2**.

---

## 👥 Equipe

- Alyere Targino
- Linda Maria Santos Melo
- Maria Gabriele Araújo Gonçalves
- Gabriel Gonçalves Menezes Amorim

---

## 🛠️ Tecnologias & Ferramentas

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vercel](https://vercel.com/) (Deploy Contínuo)

---

## ⏱️ Atualização do catálogo

Uma vaga nova leva, no pior caso, até 60 segundos para aparecer no site publicado, porque a listagem é revalidada de forma automática nesse intervalo.

## 💻 Como Rodar o Projeto Localmente

### 1️⃣ Clonagem e Configuração Inicial (Apenas no primeiro uso)

Abra o terminal na pasta onde costuma salvar seus projetos e execute:

```bash
# 1. Baixe o repositório para o seu computador
git clone [https://github.com/Alyere/leque-de-vagas.git](https://github.com/Alyere/leque-de-vagas.git)

# 2. Acesse o diretório do projeto
cd leque-de-vagas

# 3. Instale todas as dependências e pacotes necessários
npm install
```

### Rodar na sua máquina

Crie `.env.local` na raiz e configure `AUTH_SECRET` com um valor aleatório. Gere-o com:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
npm run dev
```

O projeto usa a gaveta `leque-de-vagas` da API do curso. As contas de demonstração e suas credenciais estão no manual da API do projeto. A rota `/cadastro` cria somente contas de candidata.

## Regras e decisões técnicas

- **Frente 1 — vagas:** o formulário de publicação não recebe empresa nem dona. A Server Action busca a pessoa autenticada e grava a vaga com o `empresaSlug` e `autorId` da API. Editar, arquivar, desarquivar e apagar conferem a autoria no servidor; o id da edição é preso com `.bind`.
- **Frente 2 — empresas:** o slug é conferido contra o `empresaSlug` da pessoa autenticada antes de salvar. A validação local com Zod dá retorno rápido, e a API valida novamente os limites definitivos. Ao salvar, atualizamos as etiquetas de empresas e vagas porque a API também reflete o nome da empresa nos cards.
- **Frente 3 — pessoas:** Auth.js usa sessão JWT e Credentials Provider. A API confere a senha; o site não armazena senha nem hash. Cadastro envia apenas nome, e-mail e senha, deixando a API criar uma candidata. Nome e e-mail da candidatura vêm do perfil carregado no servidor. A desistência confere que a candidatura pertence à pessoa da sessão.
- **Frente 4 — busca:** área, texto e aceite de iniciantes ficam na URL para que o filtro sobreviva a uma nova aba. Os números vêm de `GET /numeros` e compartilham a etiqueta `vagas`, invalidada após alterações.

As funções de autorização reutilizadas ficam em `lib/permissoes.ts`; as Server Actions repetem a conferência usando a pessoa lida da API para que esconder um botão não seja a única proteção.

## O que quebrou no caminho

- O estado anterior guardava criação, edição, arquivamento e exclusão em arrays e mapas em memória. Isso se perdia entre instâncias do servidor e não correspondia ao backend compartilhado. As operações agora usam a API da equipe, com as respostas e erros dela.
- O cadastro de candidatura aceitava nome e e-mail digitados no formulário e apenas mostrava uma confirmação local. Agora a ação deriva a identidade da sessão e cria a candidatura na API.

## O que falta combinar pela equipe

Atualizar o link do deploy e registrar qual integrante carrega cada frente. Esses dados não constavam no README fornecido e não foram presumidos.
