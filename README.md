# Orbe — dashboard financeiro demonstrativo

Orbe é uma aplicação frontend de finanças pessoais construída como projeto de portfólio. A experiência é totalmente local e usa somente dados fictícios: não há backend, autenticação, conexão bancária, clientes ou dados reais.

## O que está implementado

- Resumo financeiro mensal com valores em BRL
- Gráfico de fluxo de caixa em SVG, sem biblioteca de gráficos
- Planejamento de limite mensal
- Lista responsiva de transações demonstrativas
- Inclusão, edição e exclusão confirmada de transações
- Busca e filtros por entrada e saída
- Persistência local versionada no navegador
- Indicadores, gráfico e orçamento derivados das transações
- Estados de carregamento, vazio e erro
- Layout responsivo e navegação por teclado
- Testes unitários, E2E e auditoria automatizada de acessibilidade
- CI para typecheck, lint, testes, build e auditoria de dependências

## Stack comprovada

- React 19
- TypeScript
- Vite
- Vitest e Testing Library
- Playwright e Axe

## Execução local

Requer Node.js 22 ou superior.

```bash
npm ci
npm run dev
```

## Validações

```bash
npm run typecheck
npm run lint
npm test
npm run test:e2e
npm run build
npm audit --audit-level=high
```

Para executar os testes E2E pela primeira vez:

```bash
npx playwright install chromium
```

## Limites do projeto

Este repositório demonstra apenas a camada frontend. As alterações ficam salvas exclusivamente no `localStorage` do navegador e podem ser restauradas aos dados iniciais pelo menu da demonstração. Nenhuma informação é enviada para serviços externos.

## Autor

Hamilton Felipe Soares da Silva — [LipDev-sudo](https://github.com/LipDev-sudo)

## Licença

Distribuído sob a licença MIT. Consulte [LICENSE](LICENSE).
