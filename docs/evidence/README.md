# Evidências visuais e funcionais

As imagens desta pasta registram a evolução do Orbe e a implementação validada em Chromium.

## Comparação

| Momento | Desktop | Mobile |
| --- | --- | --- |
| Base anterior à gestão de transações | `screenshots/dashboard-desktop.png` | `screenshots/dashboard-mobile.png` |
| Dashboard profissionalizado | `screenshots/dashboard-desktop-after.png` | `screenshots/dashboard-mobile-after.png` |

Evidências complementares:

- `screenshots/transaction-form-mobile.png`: formulário mobile da versão-base;
- `screenshots/transaction-management-mobile.png`: gestão de transações após a intervenção;
- `concepts/orbe-dashboard-desktop-concept.png`: conceito desktop original;
- `concepts/orbe-dashboard-mobile-concept.png`: conceito mobile original.

## Evolução verificada

| Ponto | Base | Implementação atual |
| --- | --- | --- |
| Indicadores | Resumo visual estático | Saldo, receitas, despesas e resultado derivados das transações |
| Dados | Pequena amostra demonstrativa | Quinze transações coerentes, ordenadas e persistidas localmente |
| Gestão | Apenas inclusão | Inclusão, edição e exclusão com confirmação |
| Consulta | Lista recente sem filtros | Busca, filtros por tipo, contagem e recuperação do estado vazio |
| Planejamento | Limite fixo | Consumo, disponível e média diária derivados das despesas |
| Feedback | Inclusão e estados globais | Sucesso para criar, editar, excluir e restaurar |
| Mobile | Lista compacta | Lista responsiva com valores e ações acessíveis |

## Validação

- Chromium desktop e mobile: fluxo criar → persistir → editar → excluir.
- Estados: carregamento, vazio, erro e resultado filtrado vazio.
- Acessibilidade: Axe sem violações sérias ou críticas nos dois viewports.
- Navegador integrado: DOM, console, responsividade, busca, confirmação e restauração verificados.
- Nenhum backend, dado pessoal ou integração bancária é alegado.
