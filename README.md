# 📋 Desafio CRUI — Gerenciamento de Credenciais

Sistema web para gerenciar credenciais de API de provedores de viagem (hotéis, voos, rodoviário, aluguel de carro). Desenvolvido como desafio técnico frontend utilizando React 19, TypeScript e uma stack moderna de bibliotecas.

---

## 📑 Sumário

- [Sobre o projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Arquitetura](#-arquitetura)
- [Tecnologias](#-tecnologias)
- [Configuração e instalação](#-configuração-e-instalação)
- [Scripts disponíveis](#-scripts-disponíveis)
- [Variáveis de ambiente](#-variáveis-de-ambiente)
- [Estrutura de pastas](#-estrutura-de-pastas)
- [Testes](#-testes)

---

## 💡 Sobre o projeto

O desafio consiste em construir uma interface para gerenciar **credenciais de integrações** com provedores externos. Cada provedor (como Wooba, Amadeus, etc.) pode exigir campos diferentes ao criar uma credencial — esses campos são buscados dinamicamente na API e renderizados no formulário em tempo real.

A aplicação foi desenvolvida com foco em:

- **Separação de responsabilidades** — cada camada (API, estado, UI) tem uma função clara
- **Código autoexplicativo** — nomes descritivos, funções auxiliares extraídas, sem dependência de comentários
- **Formulários dinâmicos** — campos gerados com base na resposta da API de cada provedor
- **Cache inteligente** — atualização otimista da lista após criar/editar, sem necessidade de recarregar

---

## ✅ Funcionalidades

- [x] Autenticação com JWT (login / logout)
- [x] Listagem paginada de credenciais
- [x] Busca em tempo real por nome, fornecedor ou descrição
- [x] Criação de credencial com formulário dinâmico por provedor
- [x] Edição de credencial existente
- [x] Ativar / desativar credencial via toggle
- [x] Notificações de sucesso e erro (toast)
- [x] Responsivo para mobile

---

## 🏗 Arquitetura

```
src/
├── services/
│   └── api.ts              ← toda comunicação com o backend (fetch, tipos, endpoints)
│
├── contexts/
│   ├── AuthContext.ts      ← contrato do contexto de autenticação (interface TypeScript)
│   ├── AuthProvider.tsx    ← estado global: isAuthenticated, login, logout
│   └── useAuthContext.ts   ← hook para acessar o contexto com segurança
│
├── hooks/
│   ├── useCredentials.ts         ← busca a lista de credenciais
│   ├── useProviders.ts           ← busca os provedores disponíveis
│   ├── useProviderParameters.ts  ← busca e normaliza os campos dinâmicos de um provedor
│   ├── useCreateCredential.ts    ← cria credencial e atualiza o cache
│   ├── useUpdateCredential.ts    ← edita credencial e sincroniza a lista
│   ├── useUpdateStatus.ts        ← ativa/desativa credencial
│   └── useToast.ts               ← sistema de notificações
│
├── schemas/
│   └── credential.schema.ts  ← regras de validação do formulário (Yup)
│
├── components/
│   ├── Modal/
│   │   ├── CredentialForm.tsx        ← formulário com campos dinâmicos
│   │   ├── NewCredentialModal.tsx    ← monta payload e chama useCreateCredential
│   │   └── EditCredentialModal.tsx   ← monta payload e chama useUpdateCredential
│   ├── Alert/      ← mensagem de erro inline nos campos
│   ├── Toggle/     ← switch de ativar/desativar
│   └── Toast/      ← sistema de notificações flutuantes
│
└── pages/
    ├── LoginPage/
    └── CredentialPage/
        ├── index.tsx              ← busca, filtro, paginação e modais
        └── components/
            ├── CredentialCard.tsx  ← card individual com ações
            └── CredentialsList.tsx ← renderiza loading, vazio ou lista
```

**Fluxo de dados:**

```
Backend API → services/api.ts → hooks (React Query) → componentes
```

---

## 🛠 Tecnologias

| Tecnologia                                                                                                             | Função no projeto                                                      |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| ![React](https://img.shields.io/badge/React_19-20232A?style=flat&logo=react&logoColor=61DAFB)                          | Biblioteca base para construção da interface                           |
| ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)               | Tipagem estática — garante segurança entre frontend e API              |
| ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)                                 | Bundler e servidor de desenvolvimento com HMR                          |
| ![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=flat&logo=reactquery&logoColor=white)       | Cache de dados do servidor, loading states, invalidação após mutations |
| ![React Hook Form](https://img.shields.io/badge/React_Hook_Form-EC5990?style=flat&logo=reacthookform&logoColor=white)  | Gerenciamento de formulários sem re-renders desnecessários             |
| ![Yup](https://img.shields.io/badge/Yup-563D7C?style=flat)                                                             | Schema de validação declarativo integrado ao React Hook Form           |
| ![Radix UI](https://img.shields.io/badge/Radix_UI-161618?style=flat&logo=radixui&logoColor=white)                      | Componentes acessíveis (modal, toast, dropdown) sem estilo próprio     |
| ![Stitches](https://img.shields.io/badge/Stitches-000000?style=flat)                                                   | CSS-in-JS com suporte a variantes e media queries                      |
| ![Phosphor Icons](https://img.shields.io/badge/Phosphor_Icons-F0A500?style=flat)                                       | Biblioteca de ícones SVG                                               |
| ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat&logo=vitest&logoColor=white)                           | Test runner para testes unitários                                      |
| ![Testing Library](https://img.shields.io/badge/Testing_Library-E33332?style=flat&logo=testinglibrary&logoColor=white) | Utilitários para testar hooks e componentes React                      |
| ![Storybook](https://img.shields.io/badge/Storybook-FF4785?style=flat&logo=storybook&logoColor=white)                  | Documentação e desenvolvimento isolado de componentes                  |

---

## ⚙️ Configuração e instalação

### Pré-requisitos

- **Node.js** v18 ou superior
- **npm** v9 ou superior

### Passo a passo

```bash
# 1. Clone o repositório
git clone <url-do-repositório>
cd desafio-crui

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env.local
# edite o .env.local com a URL da API (veja seção abaixo)

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação estará disponível em **http://localhost:5173**.

---

## 📜 Scripts disponíveis

| Comando             | Descrição                                                  |
| ------------------- | ---------------------------------------------------------- |
| `npm run dev`       | Inicia o servidor de desenvolvimento                       |
| `npm run build`     | Gera o bundle de produção em `/dist`                       |
| `npm run preview`   | Pré-visualiza o build de produção localmente               |
| `npm run lint`      | Executa o ESLint em todos os arquivos                      |
| `npm test`          | Roda todos os testes (unitários + Storybook) em modo watch |
| `npm run storybook` | Abre o Storybook na porta 6006                             |

Para rodar **apenas os testes unitários** (sem o Storybook):

```bash
npx vitest run --project unit
```

---

## 🔑 Variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto com o seguinte conteúdo:

```env
# URL base da API backend (sem barra no final)
VITE_API_URL=https://seu-backend.com/api/v1
```

> Todas as variáveis de ambiente do Vite devem começar com `VITE_` para ficarem acessíveis no código frontend.

---

## 🧪 Testes

Os testes unitários cobrem o hook `useProviderParameters`, que é a parte mais crítica da aplicação por lidar com a normalização de dados dinâmicos da API.

```bash
npx vitest run --project unit
```

**Cenários cobertos:**

| Teste                         | O que verifica                                              |
| ----------------------------- | ----------------------------------------------------------- |
| Sem UUID                      | O hook não faz requisição e retorna `undefined`             |
| Com UUID válido               | Busca, normaliza e retorna os parâmetros no formato correto |
| Resposta inválida da API      | Retorna `[]` sem lançar erro                                |
| `parameters` como JSON string | Faz o parse corretamente (formato alternativo da API)       |
