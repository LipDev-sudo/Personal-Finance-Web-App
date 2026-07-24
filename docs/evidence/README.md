# Evidências visuais e de fidelidade

As imagens desta pasta documentam a especificação visual gerada para o Orbe e a implementação verificada em Chromium.

## Arquivos

- `concepts/orbe-dashboard-desktop-concept.png`: conceito desktop
- `concepts/orbe-dashboard-mobile-concept.png`: conceito mobile e formulário
- `screenshots/dashboard-desktop.png`: implementação desktop em 1440 × 1000
- `screenshots/dashboard-mobile.png`: implementação mobile no perfil Pixel 7
- `screenshots/transaction-form-mobile.png`: formulário mobile aberto

## Ledger de fidelidade

| Ponto | Conceito | Renderização | Resultado |
| --- | --- | --- | --- |
| Hierarquia | Navegação lateral, título, quatro indicadores, gráfico, limite e transações | Mesma ordem e pesos visuais | Correspondente |
| Copy acima da dobra | Orbe, Visão geral, Julho de 2026, Dados demonstrativos, Nova transação e indicadores | Mesma copy, sem alegações adicionais | Correspondente |
| Paleta | Fundo frio, branco, verde-petróleo, azul profundo e coral sem gradientes | Tokens equivalentes; coral e texto secundário escurecidos para WCAG AA | Correspondente com ajuste acessível |
| Tipografia | Sans-serif humanista, números tabulares e hierarquia compacta | Segoe UI Variable/system e `font-variant-numeric` | Correspondente |
| Gráfico | Comparação mensal de receitas/despesas com meta | SVG nativo com barras, meta, eixos, legenda e descrição acessível | Correspondente |
| Tabela/lista | Quatro transações e valores assinados em BRL | Tabela desktop e linhas colapsadas no mobile | Correspondente |
| Mobile | CTA integral, saldo destacado, indicadores, gráfico, limite, lista e bottom sheet | Mesma continuidade, sem overflow horizontal e com alvos de 44 px | Correspondente |
| Estados | Loading, vazio e erro apresentados como referências laterais | Estados reais simuláveis pelo menu e por `?state=`, cobertos em E2E | Desvio funcional intencional |

## Verificação

- Navegador integrado: página, DOM, console e fluxo de inclusão verificados sem erros.
- Chromium desktop/mobile: fluxo principal, vazio, erro, formulário e atualização de saldo.
- Axe: nenhuma violação séria ou crítica nos dois viewports.
- Copy acima da dobra: nenhuma adição, remoção ou renomeação não aprovada.
