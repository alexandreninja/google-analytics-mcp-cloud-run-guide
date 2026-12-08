# Auditoria inicial

Data da coleta: 2026-12-06 (Brasília). Guia original em `8c751feecb18ec097dc39f9189ad3683252e7d03`. O README se declarava prévia v0.3.0. A leitura ocorreu com checkout limpo e antes de editar o guia. A lista e os três commits estão no [inventário](REPOSITORY_INVENTORY.md).

- **Proveniência.** `1076b11af612cb3246c93e8cc513215396df3b5e` é o commit-base do experimento histórico. Git confirma que é ancestral de `513188263ec7c0d5290fcbb868bc0523a2753c16`, o HEAD oficial observado nesta coleta. Entre ambos mudam três arquivos, todos de CI/Nox. [Comparação oficial](https://github.com/googleanalytics/google-analytics-mcp/compare/1076b11af612cb3246c93e8cc513215396df3b5e...513188263ec7c0d5290fcbb868bc0523a2753c16)
- **Proposta.** O GitHub retornou a issue aberta, com zero comentários no momento da consulta. [Issue #267](https://github.com/googleanalytics/google-analytics-mcp/issues/267)
- **Evidência histórica.** O ZIP de retrospectiva conferiu com o SHA-256 previamente registrado. A retrospectiva liga 11 arquivos da adaptação à fonte versionada do build e à imagem ativa na época. Registra 85 testes e dois ensaios sintéticos no Firestore. Essa evidência se aplica ao checkout auditado naquele trabalho.
- **Referência editorial.** O guia Ads organiza setup, operação, glossário, tradução paralela, validação e preparação de fonte. Seu código usa FastMCP e seus procedimentos não são intercambiáveis com o provedor nativo do Analytics. [Guia Ads](https://github.com/alexandreninja/google-ads-mcp-cloud-run-guide/tree/210cd8bff57ff197c22e3caccc0f027fe67f326b)
- **Links.** A verificação inicial encontrou 42 ocorrências de links relativos e zero destinos ausentes. Os nove URLs Markdown externos únicos retornaram HTTP 200.
- **Ferramentas.** Git, Node e Bash disponíveis. Playwright 1.61.1 abriu Chromium 149.0.7827.55 e apresentou texto HTML no teste preliminar. O servidor Docker local não respondeu; nenhuma reivindicação de build de container decorre disso.

Veja [lacunas](GAP_ANALYSIS.md), [riscos](RISK_REGISTER.md) e [backlog](BACKLOG.md).
- **Direitos.** A raiz de `8c751fe` não contém licença própria. Os dois servidores upstream têm Apache-2.0 e o guia Ads tem MIT. O CONTRIBUTING upstream exige CLA. A licença dos materiais originais e a anuência institucional ainda exigem decisão. [Termos do upstream](https://github.com/googleanalytics/google-analytics-mcp/blob/513188263ec7c0d5290fcbb868bc0523a2753c16/CONTRIBUTING.md)
- **Revisão cruzada.** A contagem de links foi revalidada no Git porque um relato editorial divergiu. A leitura de `docs/README.md` no SHA fixado confirmou zero destinos ausentes naquele índice. A divergência de idioma permanece confirmada.
