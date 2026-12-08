# Rastreabilidade atualizada

## Contagem de referências

Executei o **mesmo validador versionado** em árvores extraídas com `git archive` dos três commits. O total é de ocorrências de destinos relativos em Markdown e `llms.txt`, incluindo imagens e links repetidos. Ignora anchors isolados e URLs externos. Dependências instaladas são excluídas da árvore escaneada.

| Commit real | Observado |
|---|---:|
| `b0f9acf6d4a9af087a2372dbac7a068c6c560c4a` | 233 |
| `e8a82440936fe25851b1e0f80c8139b439de2b1b` | 233 |
| `a21d857283950e85f6be0053c58f3c402d71cd86` | 232 |

A troca de `quality/INDEPENDENT_AUDIT.md` removeu três links relativos do parecer provisório (validação, rastreabilidade e notas) e adicionou dois no definitivo (validação e inspeção visual). URLs externos no parecer definitivo não entram na contagem. A diferença é de snapshot, com o mesmo critério. [Diff de evidências](https://github.com/alexandreninja/google-analytics-mcp-cloud-run-guide/compare/e8a8244...a21d857)

## Matriz de evidências

| Camada | Referência reproduzível | Resultado e limite |
|---|---|---|
| Upstream oficial | `513188263ec7c0d5290fcbb868bc0523a2753c16` | 32 unitários e build/smoke Docker locais na rodada anterior. Sem prova de login remoto. |
| Histórico experimental | Base `1076b11af612cb3246c93e8cc513215396df3b5e` e geração histórica da fonte de build | 85 unitários e dois ensaios sintéticos Firestore 6/6 historicamente. Ensaios em um processo. |
| Reaplicação experimental neste sprint | Mesma base + patch privado fixado no manifesto da recuperação | Aplicação limpa, 11 arquivos iguais ao build e 85 unitários em memória na reconstrução. Sem deploy novo ou ensaio contra Firestore real. |
| Guia e acessibilidade | `92520f8f1f36ce4d172eb1d7529f5c0981b1e0b3` extraído com `git archive` | Validador Web: 286 referências relativas, 22 PNGs e nove checkpoints. Guardas Bash offline aprovadas. Chromium: 44 viewports mobile verificadas e SHA-256 dos 22 PNGs reproduzidos idênticos aos versionados. [Acessibilidade](ACCESSIBILITY_REPORT.md) |
| Experiência de agente | Baseline `a21d857` aberto por URL | Cinco cenários de recuperação avaliados em contexto novo. Simulação documental, sem Cloud. [Casos](AGENT_RECOVERY_TESTS.md) |
| Infraestrutura isolada A e B | [Plano](CLOUD_VALIDATION_PLAN.md) e [relatório](CLOUD_VALIDATION_REPORT.md) | Pendente de aprovação e execução. A leitura da fonte já existente para proveniência é uma verificação separada. |
| Participante humano | [Protocolo](HUMAN_ONBOARDING_PROTOCOL.md) e [relatório](HUMAN_ONBOARDING_REPORT.md) | Sem sessão humana real. |
