# Backend ERP — NestJS e Prisma

[![Validação CI](https://github.com/domgaga79/nestJS-backend/actions/workflows/ci.yml/badge.svg)](https://github.com/domgaga79/nestJS-backend/actions/workflows/ci.yml)


API de estudo e portfólio para operações de gestão empresarial, com cadastro de usuários, clientes, produtos e pedidos.

## Tecnologias

NestJS 11, TypeScript, Prisma 5, PostgreSQL, JWT, Passport, bcrypt, Joi, class-validator e Jest.

## Arquitetura

| Módulo | Responsabilidade |
|---|---|
| `src/modules/auth/` | Autenticação e proteção de rotas com JWT |
| `src/users/` | Usuários e perfis |
| `src/customers/` | Cadastro de clientes |
| `src/products/` | Produtos, preços e estoque |
| `src/orders/` | Pedidos e itens |
| `src/prisma/` | Integração com o banco de dados |
| `prisma/schema.prisma` | Modelos, relacionamentos e índices |

A aplicação configura validação global de entradas, proteção JWT global e validação das variáveis de ambiente. O modelo de dados contém perfis ADMIN e USER e estados de pedidos.

## Execução local

Requer Node.js compatível com as dependências do projeto, npm e uma instância de PostgreSQL de desenvolvimento.

1. Instale as dependências com `npm install`.
2. Crie um arquivo `.env` local com `DATABASE_URL`, `JWT_SECRET` e `JWT_REFRESH_SECRET`. Utilize uma base descartável e segredos fortes e distintos, sem publicá-los no Git.
3. Gere o cliente Prisma e prepare o banco local conforme as migrações do projeto.

```bash
npx prisma generate
npm run start:dev
```

A aplicação está configurada para a porta 3000.

## Testes e build

```bash
npm run test
npm run test:e2e
npm run test:cov
npm run build
```

Os scripts estão declarados em `package.json`. Sua execução e um novo deploy não foram validados nesta revisão documental.

## Referências

Projeto baseado no starter do [NestJS](https://github.com/nestjs/nest), framework de código aberto sob licença MIT. A licença do framework não equivale a uma licença de distribuição do código deste projeto; o pacote declara `UNLICENSED`.

[Portfólio Bacuri Digital](https://github.com/domgaga79/bacuri-sistemas)

## Validação automatizada

Instala dependências do lock, valida e gera Prisma, compila NestJS e roda a suíte Jest existente com URL fictícia de banco. Não inicia banco, não executa e2e nem faz deploy. [Acompanhar execução](https://github.com/domgaga79/nestJS-backend/actions/workflows/ci.yml).
