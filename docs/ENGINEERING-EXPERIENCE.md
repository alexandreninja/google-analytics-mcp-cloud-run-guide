# Da implantação à proposta de persistência OAuth

[Read in English](#engineering-experience) · [Arquitetura](ARCHITECTURE.md) · [Validação](VALIDATION.md)

O experimento nasceu de uma reconexão observada no **Google Ads MCP**. No Analytics, a motivação veio da análise do servidor e do roteiro oficial. Não foi recuperada evidência de um incidente equivalente de reinício no Analytics antes da adaptação. O transporte Streamable HTTP pode operar sem sessão residente, enquanto o provedor OAuth ainda guarda clientes, autorizações pendentes, códigos e tokens na memória do processo. Limitar o Cloud Run a uma instância reduz a dispersão de requisições e deixa o estado sujeito à substituição desse processo. A introspecção pode esclarecer a validade de um access token e não recupera cadastro, códigos ou refresh tokens.

## Decisões e erros recuperados

| Observação | Decisão adotada | Limite da evidência |
|---|---|---|
| A memória dificultava a continuidade entre processos. Foram consideradas memória, arquivo em volume, Redis e Firestore. | Aproveitar Firestore e Secret Manager, mantendo o provedor nativo do Analytics. O backend opcional do Ads serviu de referência de arquitetura. | Arquivo e Redis foram alternativas discutidas. Não há ensaio comparativo recuperado. |
| Um teste de rotação falhou após a retirada do mapa privado de refresh tokens. | Migrar preparação e asserções para a interface de storage. | A suíte experimental final passou com armazenamento em memória. |
| A primeira consulta ao Firestore encontrou a API desabilitada. | A implantação histórica preparou o banco e separou o acesso do serviço ao armazenamento do acesso do usuário ao GA4. | O histórico do backend usa dados sintéticos. A leitura GA4 é uma autorização distinta. |
| O commit local falhou por falta de identidade Git. A mudança chegou ao build na árvore de trabalho. | Recuperar o patch completo na base histórica e confrontar os 11 arquivos com a origem do build auditado. | O vínculo técnico vem da fonte do build e da comparação de hashes. |
| Consumo e renovação precisam manter consistência sob concorrência. | Adotar consumo único, substituição condicional, marcas de revogação, expiração lógica e criptografia autenticada dos registros. | A transação Firestore cobre o registro local. A atualização do grant Google fica fora dessa transação. TTL eventual requer política do banco. |

## Como reproduzir e ampliar a evidência

1. **Percurso público oficial.** Prepare um checkout limpo do servidor em `513188263ec7c0d5290fcbb868bc0523a2753c16`. Execute os testes e smoke locais. O roteiro Cloud Run está disponível para o leitor em ambiente próprio e autorizado, com OAuth em memória e ferramentas de escrita desabilitadas. [Validação](VALIDATION.md) · [Implantação](getting-started/DEPLOY.md)
2. **Percurso experimental histórico.** A adaptação foi reaplicada sobre `1076b11af612cb3246c93e8cc513215396df3b5e`. Os 11 arquivos coincidiram com a fonte do build e 85 testes em memória passaram na reconstrução privada. Dois ensaios históricos com registros sintéticos no Firestore passaram 6/6 cada, dentro de um processo. A revisão Cloud Run auditada tem evidências históricas de build, prontidão e superfície HTTP. [Proveniência](../quality/FIRESTORE_PUBLICATION_READINESS.md) · [Estudo](guides/OAUTH-PERSISTENCE.md)
3. **Próxima contribuição.** A issue #267 propõe discutir um contrato assíncrono com memória por padrão, acompanhado de testes, e considerar Firestore em contribuição separada. O patch público é documental. A reprodução externa do adaptador depende da autorização para redistribuir o código. [Issue #267](https://github.com/googleanalytics/google-analytics-mcp/issues/267) · [Patch público](../patches/README.md)

Continuidade entre instâncias e revisões, escala a zero, renovação após expiração, revogação ponta a ponta, isolamento de usuários e falhas do backend ficam como verificações recomendadas em ambiente autorizado. A publicação deste guia usa a evidência histórica e as verificações determinísticas disponíveis. [Critérios da candidata](../quality/RELEASE_READINESS.md)

## Engineering experience

[Português](#da-implantação-à-proposta-de-persistência-oauth) · [Architecture](en/ARCHITECTURE.md) · [Validation](en/VALIDATION.md)

A reconnect was observed in the **Google Ads MCP** deployment. The Analytics work started from a separate observation in the code and deployment guide. Streamable HTTP can be stateless while the OAuth provider keeps dynamic client registrations, pending authorizations, codes and tokens in process memory. One Cloud Run instance limits routing across processes and still loses local state when the process is replaced. The recovered record does not establish an Analytics restart incident before the adaptation.

The experiment considered memory, volume-backed files, Redis and Firestore. It used Firestore and Secret Manager with the existing native Analytics OAuth provider. A rotation test initially failed because it still wrote to a private token map. The test was moved to the storage interface. The first Firestore lookup found its API disabled. A Git commit failed for lack of an author identity, so the audited build used a modified working tree. Recovery later matched all 11 reconstructed files to the build source.

The adapter uses authenticated encryption, conditional code consumption and refresh replacement, logical expiry and revocation markers. Firestore transactions cover local records. Google grants have a separate lifecycle, and physical TTL cleanup requires a database policy. [Persistence study](en/guides/OAUTH-PERSISTENCE.md)

The public path pins the official server at `513188263ec7c0d5290fcbb868bc0523a2753c16` and documents local checks and an authorized Cloud Run deployment with in-memory OAuth and write tools disabled. The private experiment used base `1076b11af612cb3246c93e8cc513215396df3b5e`. The reconstruction passed 85 in-memory tests. Two historical Firestore exercises each passed six checks using synthetic records in one process. The audited Cloud Run revision provides historical build, readiness and HTTP surface evidence. [Deploy](en/getting-started/DEPLOY.md) · [Provenance](../quality/FIRESTORE_PUBLICATION_READINESS.md)

Cross-instance and cross-revision continuity, scale to zero, refresh after expiry, end-to-end revocation, user isolation and backend failure recovery remain recommended validation cases. Issue #267 proposes a storage interface with memory as the default, tests and a separately reviewable optional Firestore backend. Public reproduction of the adapter depends on redistribution authorization. [Issue #267](https://github.com/googleanalytics/google-analytics-mcp/issues/267) · [Public documentation patch](../patches/README.md) · [Candidate criteria](../quality/RELEASE_READINESS.md)
