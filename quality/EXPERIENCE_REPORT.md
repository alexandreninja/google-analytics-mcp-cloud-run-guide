# Relatório de percursos

| Perfil | Método | O que foi coberto | Limite e intervenção |
|---|---|---|---|
| A · iniciante absoluto | Revisão simulada por especialista, seguida de revisão do percurso proposto | Navegação, glossário, terminal, onde achar console, dependências, checkpoints, custo e recuperação. | Falta sessão com pessoa iniciante. Consentimento, identidade autorizada e recursos de laboratório são intervenção humana. |
| B · desenvolvedor | Execução local do orquestrador | Checkout fixado, instalação isolada, testes upstream, patch, Bash e validação determinística. | Docker local confirmou build e smoke sem rede externa. Cloud Run limpo e cliente GA4 continuam pendentes. |
| C · agente sem contexto | Entrada pela URL e revisão independente do procedimento | No original, a leitura encontrou o deploy e parou antes da mutação. Uma segunda sessão sem contexto recebeu só a URL pública de revisão e encontrou fonte, manifesto, aprovações, 401 Bearer esperado, critérios de parada e rollback. | O percurso candidato foi concluído em modo de leitura. A execução Cloud exige as aprovações do manifesto. |
| D · mantenedor open source | Revisão especializada do baseline e do patch | Diferenças upstream, estratégia de PRs pequenos, CLA e direitos do código institucional. | Não equivale a resposta, aprovação ou aceite do mantenedor externo. |

Veja [relatórios individuais](AGENT_REPORTS.md) e [validação](../docs/VALIDATION.md).
