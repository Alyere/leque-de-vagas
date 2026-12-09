# Leque de Vagas

Plataforma para encontrar e publicar oportunidades de entrada em tecnologia. Candidatas podem buscar vagas, filtrar por área e por experiência inicial e acompanhar suas candidaturas. Empresas podem manter seus perfis e gerenciar as próprias vagas.

## Funcionalidades

- Busca de vagas por texto e filtros de área e iniciante, compartilháveis pela URL.
- Páginas de detalhes das vagas e perfis das empresas.
- Cadastro e login com Auth.js.
- Candidaturas vinculadas à conta da candidata, sem pedir nome e e-mail novamente.
- Painel de candidatas para acompanhar candidaturas e desistir delas.
- Painel de empresas para publicar, editar, arquivar, restaurar e apagar vagas.
- Edição de perfil de empresa e validação das permissões no servidor.
- Indicadores do catálogo carregados da API.

## Tecnologias

- Next.js 16 com App Router
- React 19 e TypeScript
- Auth.js com Credentials Provider e sessão JWT
- Zod para validação de formulários
- Tailwind CSS
- API do Leque de Vagas para vagas, empresas, pessoas e candidaturas

## Equipe

- Alyere Targino
- Linda Maria Santos Melo
- Maria Gabriele Araújo Gonçalves
- Gabriel Gonçalves Menezes Amorim

## Executar localmente

Requisitos: Node.js e npm compatíveis com a versão do Next.js usada neste projeto.

```powershell
git clone https://github.com/Alyere/leque-de-vagas.git
cd leque-de-vagas
npm ci
Copy-Item .env.example .env.local
```

Gere um segredo local para o Auth.js:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

Copie o valor gerado para `AUTH_SECRET` no arquivo `.env.local` e inicie o projeto:

```powershell
npm run dev
```

Abra `http://localhost:3000`. O `.env.local` é ignorado pelo Git. Nunca publique seu conteúdo.

## Comandos úteis

```bash
npm run dev    # servidor local
npm run lint   # análise estática do código
npm run build  # build de produção
npm start      # inicia o build de produção
```

## Dados e API

Os dados compartilhados vêm da API do curso. O endereço e o identificador da equipe ficam centralizados em `lib/api.ts`; neste projeto, a equipe usa o identificador `leque-de-vagas`. A aplicação chama a API a partir do servidor e revalida os dados após alterações.

Consulte o [manual da API do projeto](https://aulas.umlequedetecnologia.com.br/material/introducao-nextjs/projeto/api.html) para ver os endpoints e as contas de demonstração. As credenciais de demonstração não são repetidas neste README.

## Autenticação e permissões

O login é validado pela API. O site mantém a sessão com Auth.js e não armazena senhas. As regras reutilizáveis estão em `lib/permissoes.ts`; cada Server Action confirma a pessoa autenticada e sua permissão antes de gravar dados. A interface também esconde ações que não se aplicam ao perfil atual.

## Estrutura das rotas

| Rota | Uso |
| --- | --- |
| `/vagas` | Mural, busca, filtros e indicadores |
| `/vagas/[id]` | Detalhes e candidatura |
| `/vagas/nova` | Publicação por conta de empresa |
| `/vagas/[id]/editar` | Edição e remoção pela pessoa autora |
| `/empresas` | Diretório de empresas |
| `/empresas/[slug]` | Perfil e vagas da empresa |
| `/empresas/[slug]/editar` | Edição do perfil da própria empresa |
| `/cadastro` | Criação de conta de candidata |
| `/entrar` | Login |
| `/painel` | Vagas da empresa ou candidaturas da pessoa |

## Deploy

Configure `AUTH_SECRET` nas variáveis de ambiente do ambiente de produção. Use um valor diferente do segredo local e mantenha-o fora do repositório. Depois do deploy, a equipe pode acrescentar aqui o endereço público do site.

## Decisões técnicas

- A API compartilhada é a fonte de dados do projeto; gravações em memória não persistem entre instâncias.
- A empresa e a autoria de uma vaga vêm da conta autenticada, nunca de campos enviados pelo formulário.
- A API e as Server Actions validam os dados. A validação no navegador melhora a experiência, mas não substitui as verificações no servidor.
- Os filtros ficam nos parâmetros da URL para que uma busca possa ser copiada e reaberta.
- Os indicadores são obtidos pelo endpoint de números, em vez de calcular totais a partir de uma lista parcial no navegador.

## Melhorias futuras

- Registrar no README a divisão de responsabilidades entre as quatro frentes.
- Acrescentar o link do deploy quando a equipe confirmar a URL pública.