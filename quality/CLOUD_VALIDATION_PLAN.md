# Plano de validação isolada para Cloud Run

**Estado:** plano histórico. A criação dos laboratórios A e B foi cancelada. Os casos permanecem disponíveis como referência de validação em ambiente próprio e autorizado. [Critérios atuais da candidata](RELEASE_READINESS.md)
**Preparado em:** 2026-12-06.
**Baseline do guia:** `a21d857283950e85f6be0053c58f3c402d71cd86`.

Este plano organiza duas avaliações independentes: **A**, o Analytics MCP oficial com armazenamento OAuth em memória; e **B**, um adaptador Firestore experimental. Cada opção usará projeto de laboratório descartável próprio, conta de teste, dados sintéticos e orçamento aprovado. Não reutilizar produção, projetos ou Firestore existentes. A opção B depende de autorização para execução no laboratório. A redistribuição do código derivado exige uma decisão separada; o plano preserva o código institucional em área privada.

## Decisão e limites das opções

| Opção | Fonte e persistência | O que a rodada pode demonstrar | Limite conhecido |
|---|---|---|---|
| A · oficial | Commit oficial fixado em `agent/deployment.json`; OAuth nativo com estado em memória | Build, descoberta, desafio MCP, consentimento e consulta de leitura enquanto o processo conserva o estado | Troca de instância, escala a zero, reinício ou nova revisão pode perder o estado. `max-instances=1` não torna a memória durável nem garante continuidade. |
| B · Firestore | Apenas commit de adaptador aprovado, identificado e revisado; estado em banco separado | Continuidade entre instâncias/revisões, renovação, revogação, isolamento e concorrência | A evidência histórica não é uma implementação pública. Exige validação do código, direitos, proteção dos tokens, IAM, TTL e custo antes de qualquer uso. |

Não interpretar transporte HTTP stateless como persistência OAuth. Se continuidade após reinício for requisito, A não passa esse requisito; B só pode passar após todos os ensaios abaixo. A avaliação B não é uma autorização para publicar o adaptador ou enviar patch upstream.

## Condições de entrada e controle de mudanças

Antes de qualquer operação protegida, o mantenedor precisa aprovar por escrito o projeto descartável, opção A ou B, região, conta de cobrança, teto mensal/total, identidade de teste, escopo da consulta, duração e ações permitidas. Aprovar acesso público, criar/configurar OAuth, conceder IAM, criar recursos, fazer build/deploy, mudar tráfego e apagar recursos são checkpoints separados conforme `AGENTS.md`.

1. Confirmar conta ativa, ID/número do projeto e projeto selecionado por canais independentes; comparar com o escopo aprovado e parar se qualquer valor divergir. Não registrar os identificadores privados no relatório compartilhado.
2. Confirmar que o projeto é novo ou foi inspecionado e não contém serviço/segredo/banco de terceiros. Inventariar o estado inicial, IAM e políticas organizacionais sem modificá-los.
3. Confirmar teto de custo, alertas de orçamento e procedimento de observação. Alertas de orçamento notificam; não são um limite rígido de gasto.
4. Preparar checkout separado, limpo e sem credenciais. Em A, verificar o commit oficial fixado no manifesto. Em B, parar até receber autorização para executar B no laboratório, referência fixada do patch privado e revisão de segurança específicas.
5. Usar apenas propriedade GA de teste com permissão de leitura concedida pelo titular. Acesso ao projeto Google Cloud não concede acesso à propriedade Analytics.
6. Tratar qualquer divergência de IAM, política da organização, serviço preexistente, URL, issuer ou callback como bloqueio; não ampliar papéis para contornar erros.

Registrar cada checkpoint como `passed`, `failed`, `blocked` ou `not-run`, com método, revisão, horário, tipo de evidência e limitações. Em evidência compartilhada, omitir projetos, serviços, URLs privadas, contas, e-mails, tokens, segredos e linhas/valores do GA. A captura de evidência detalhada, se necessária, fica no ambiente restrito do mantenedor.

## Recursos, APIs e IAM planejados

### Recursos e APIs

| Recurso/serviço | A · oficial | B · Firestore | Observação |
|---|---|---|---|
| Projeto isolado com faturamento e região definidos | Necessário | Necessário, separado do projeto A | Usar somente a região aprovada; preços e disponibilidade dependem dela. |
| Cloud Run Admin API (`run.googleapis.com`) | Necessária | Necessária | Uma nova service com sufixo `-lab`; `min-instances=0`, `max-instances=1` no smoke inicial e cobrança por requisição. |
| Cloud Build (`cloudbuild.googleapis.com`) e Artifact Registry (`artifactregistry.googleapis.com`) | Necessários para source deploy | Necessários para source deploy | Build da fonte fixada; inventariar imagem e repositório resultantes. |
| Secret Manager (`secretmanager.googleapis.com`) | Necessária se o segredo OAuth for injetado como secret version | Idem; também guardar material criptográfico somente se o desenho aprovado exigir | Usar secret/version nominal previamente aprovada; não imprimir nem buscar valor em evidência. |
| Analytics Data API (`analyticsdata.googleapis.com`) | Necessária no projeto de API/quota efetivamente associado ao OAuth utilizado | Idem | Confirmar onde a biblioteca/credencial atribui quota antes de habilitar. OAuth e acesso da propriedade são controles distintos. |
| Firestore (`firestore.googleapis.com`) | Não habilitar | Necessária | Banco e namespace exclusivos do projeto B; escolher banco padrão ou nomeado antes da estimativa, pois banco nomeado não recebe a cota gratuita documentada. |
| Cloud Logging | Logs de serviço e build | Idem | Coletar apenas metadados operacionais; revisar redaction antes do primeiro OAuth. Incluir ingestão e retenção na estimativa. |
| Google Auth Platform / cliente OAuth Web | Cliente de laboratório independente | Cliente de laboratório independente | Registrar somente callback HTTPS exato emitido pela nova service. Usar os escopos mínimos apresentados pelo commit aprovado. |

Ativar apenas APIs exigidas pelo caminho aprovado. `serviceusage.googleapis.com` e `iam.googleapis.com` podem ser usados pelo operador para administrar APIs e políticas. Confirmar o fluxo de source deploy atual antes da rodada, pois papéis e service agents podem mudar; deixar os agentes gerenciados pelo Google serem criados pelo serviço, sem inventar nem conceder papéis de service agent a identidades humanas.

### Papéis e identidades

| Identidade | Concessão mínima planejada |
|---|---|
| Operador de implantação | Conforme a documentação atual de deploy da fonte: `roles/run.sourceDeveloper` no projeto, `roles/serviceusage.serviceUsageConsumer` no projeto e `roles/iam.serviceAccountUser` somente na service account de runtime. A equipe que habilita APIs pode precisar `roles/serviceusage.serviceUsageAdmin`; limitar essa permissão à etapa de administração. |
| Service account de build | Uma identidade dedicada, distinta da runtime. Para source deploy, conceder `roles/run.builder` somente conforme exigido pela documentação vigente para a build service account escolhida. Confirmar acesso a Cloud Build e Artifact Registry pelo fluxo oficial; não usar Owner/Editor para corrigir erro. |
| Service account de runtime A | Dedicada à service. Sem papel de Firestore. Conceder `roles/secretmanager.secretAccessor` apenas no segredo aprovado, se usado. |
| Service account de runtime B | Dedicada à service. Além do segredo restrito, conceder leitura/escrita de dados Firestore apenas no projeto/banco isolado; avaliar `roles/datastore.user` ou papel customizado validado. IAM de `roles/datastore.user` pode exigir escopo de projeto; quando não for possível estreitar ao banco, o projeto B precisa estar dedicado e sem outros dados. |
| Invocador público | Nenhum no deploy privado. Só após aprovação separada, tornar o endpoint do laboratório acessível para OAuth/callback e clientes, pelo caminho permitido pela política organizacional. A rota MCP continua exigindo autenticação da aplicação; confirmar desafio `401` para chamada anônima. |
| Usuário OAuth de teste | Acesso Viewer ou equivalente somente à propriedade de teste; consentimento individual para escopo de leitura aprovado. Isso não é substituído por papéis IAM de Cloud Run. |

Não criar chaves JSON de service account. Separar implantação, build e runtime. Não adicionar `allUsers`, desligar verificações de invocador, mudar política organizacional ou conceder acesso da propriedade Analytics sem aprovação explícita para o checkpoint correspondente.

## Sequência de checkpoints e critérios de aceite

Os estados nesta tabela são todos `not-run` nesta rodada documental.

| ID | Passo e evidência a registrar | Aceite | Parar/reprovar se |
|---|---|---|---|
| C0 | Aprovação, inventário inicial, orçamento e destino | Projeto/região/conta/teto/opção confirmados; projeto exclusivo e sem produção | Qualquer destino, proprietário, custo ou autorização incertos |
| C1 | Fonte e proveniência | A: checkout oficial limpo no SHA fixado. B: adaptador autorizado, revisão imutável, licença/direitos confirmados e dependências identificadas | SHA divergente, árvore suja, código B ausente/não autorizado |
| C2 | APIs, billing e IAM | APIs estritamente necessárias habilitadas; identidades build/runtime separadas; políticas IAM salvas antes/depois; runtime sem privilégio além do necessário | Necessidade de Owner/Editor, chave de conta, política organizacional inesperada ou identidade compartilhada |
| C3 | Segredo e OAuth | Segredo em Secret Manager, versão fixa e leitura apenas pela runtime; cliente Web separado; redirect URI HTTPS corresponde exatamente ao callback final; consentimento/escopo revisados | Segredo em env var literal, log, Git ou relatório; callback/issuer divergente; escopo excessivo |
| C4 | Deploy privado e revisão | Build registra SHA/digest; service nova, privada, read-only, stateless HTTP conforme versão, limite de instâncias, revisão pronta e URL válida guardada em evidência restrita | Service existente, configuração não prevista, acesso público antecipado ou dados de produção |
| C5 | Issuer e exposição | Issuer igual à URL-base; callback autorizado exatamente; aprovação separada para exposição e configuração pública apenas no serviço `-lab` | Bloqueio da organização, qualquer hostname ou principal diferente, escrita habilitada |
| C6 | Smoke HTTP anônimo | Descoberta retorna issuer correspondente; método MCP sem bearer retorna `401` com desafio Bearer; nenhuma ferramenta/dado protegido fica acessível | Resposta inesperada, `401` sem desafio, issuer incorreto, ferramenta de escrita disponível |
| C7 | Cliente remoto e consulta GA4 | Humano de teste conclui OAuth; lista de ferramentas corresponde à versão fixada; uma consulta mínima e somente leitura à propriedade autorizada; relatório compartilhado contém apenas status/metadados | Consentimento, autorização da propriedade, consulta ou limites de quota falham; retorno com dado privado é copiado para evidência |
| C8A | A · limite da memória | Mesmo processo autentica e consulta; reinício/troca de instância é ensaiado separadamente e a perda de estado é marcada como comportamento esperado/limite, se observada | Prometer continuidade, refresh após reinício ou múltiplas instâncias com base em apenas um processo |
| C8B | B · contrato Firestore | Com registros sintéticos: `get/set/delete`, consumo único, substituição condicional/concorrente, refresh, revogação e falhas; dois usuários isolados; reinício/revisão e pelo menos duas instâncias; nenhum token em log | Perda de isolamento, duplicação, estado obsoleto aceito, token em claro sem desenho aprovado, ausência de tratamento de falha |
| C9 | Expiração e TTL B | Expiração lógica é aplicada pelo adaptador nas operações sensíveis; TTL configurado para limpeza eventual, custo e atraso documentados; validar sem depender de remoção instantânea | TTL tratado como revogação ou garantia de prazo exato do Google |
| C10 | Custo e operação | Calculator preenchida com região/SKUs e volumes observados; logs/alertas e custos reais revistos; teto respeitado | Custo não atribuível, alerta ausente, tendência acima do teto |
| C11 | Rollback e limpeza | Inventário final, remoção do acesso público antes da service, remoção apenas dos recursos da rodada e confirmação de billing/logs residuais | Proprietário ou dependências de recurso incertos |

Para B, também comparar revogação local com validade/revogação Google, erro/indisponibilidade do Firestore, corrida entre dois refreshes e retorno após falha parcial Google. A validade do token Google e a retenção Firestore são relógios separados. Não elevar B a produção nem compartilhar código ao passar estes testes; isso requer decisão própria.

## Premissas de custo e fórmulas

As taxas abaixo foram consultadas nas páginas oficiais em 2026-12-06. Valores USD servem como referência, não como cotação final: região, modelo de cobrança, localização do banco, configuração e preço podem mudar. Nenhuma região, carga ou teto foi fornecido. Antes de executar, recalcular na calculadora oficial com região e SKU reais. Free tiers podem ser agregados pela conta de billing, não são uma franquia exclusiva deste laboratório, e não garantem conta total zero.

### A e B: Cloud Run, build, imagens, segredos e logs

Começar com `min-instances=0`, cobrança request-based, nenhum conector VPC e limite inicial de uma instância. Não usar minimum instances ou CPU always allocated no laboratório. Suposição ilustrativa de sizing: 1 vCPU e 0,5 GiB RAM, sem garantias de adequação até medir a aplicação.

Para uma referência request-based `us-central1` publicada na página consultada:

`C_run_bruto ≈ vCPU_s × US$0,000024 + GiB_s × US$0,0000025 + (requests / 1.000.000) × US$0,40`

`vCPU_s` e `GiB_s` somam apenas tempo faturável segundo a configuração; arredondamentos de instância, início/desligamento, mínimo de instâncias e outros itens podem alterar o total. A página publica franquia mensal de referência em `us-central1` (180.000 vCPU-s, 360.000 GiB-s, 2 milhões de requests), agregada por billing; aplicar os detalhes da calculadora no total, sem tratar esta conta linear como fatura. Ilustração apenas: 100 requests, 30 s médios, 1 vCPU e 0,5 GiB dão cerca de **US$0,07579 bruto** na conta simples, antes da franquia e excluindo build, logs e tráfego.

Somar serviços auxiliares:

- **Cloud Build:** `minutos por tipo de worker/região × preço vigente`; a página consultada informa 2.500 build-minutes gratuitos por conta de billing para pool/tipo elegível, e a referência E2 quick-start `US$0,006/min` onde disponível. Build/minutos e localização reais precisam ser medidos.
- **Artifact Registry:** `GiB-hora de imagens × preço regional`; referência publicada de `US$0,000136986/GiB-hora` e franquia de 0,5 GiB/mês na conta. Remover imagens antigas da rodada na limpeza aprovada.
- **Secret Manager:** `versões ativas por localização × tempo + acessos`. A página consultada oferece seis versões ativas e 10.000 acessos mensais gratuitos por conta; acima disso, referências de `US$0,06/versão-localização-mês` e `US$0,03/10.000 acessos`.
- **Cloud Logging:** `GiB ingeridos × tarifa + retenção além do padrão`. Referência publicada: 50 GiB/projeto/mês gratuitos, depois US$0,50/GiB; retenção além de 30 dias pode adicionar US$0,01/GiB-mês. Limitar volume e nunca registrar token, OAuth code, e-mail ou linha GA.
- **Egress:** calcular por região/destino de Cloud Run, build, Firestore e cliente. Nenhum custo de rede é assumido como zero sem checar o SKU.

### Incremento B: Firestore

Medir contagens diárias de operações e tamanho médio de documentos sintéticos, incluindo índices. Para o banco padrão elegível, calcular `R_excedente = Σ_d max(0, R_d − 50.000)`, `W_excedente = Σ_d max(0, W_d − 20.000)` e `D_excedente = Σ_d max(0, D_d − 20.000)`. Deletes por TTL não têm franquia gratuita. A forma mensal é:

`C_firestore ≈ R_excedente/100.000 × preço_leitura + W_excedente/100.000 × preço_escrita + D_excedente/100.000 × preço_delete + TTL/100.000 × preço_TTL + GiB-hora_armazenado × preço_horário_local + egress`

O quadro regional consultado publica como referência excedente: leituras US$0,03/100.000, escritas US$0,09/100.000, deletes US$0,01/100.000, TTL deletes US$0,01/100.000 e armazenamento US$0,000205479/GiB-hora (aproximadamente US$0,15/GiB-mês a 730 horas). A página calcula armazenamento pela média diária durante o mês e inclui metadados/índices; usar a unidade e o preço da região escolhida no calculador. Para o banco padrão elegível, a página indica cotas gratuitas de 50.000 leituras, 20.000 escritas e 20.000 deletes por dia e 1 GiB armazenado; banco nomeado não tem franquia. Aplicar a franquia conforme localização e configuração atuais. Cada `set/update/delete`, leitura de índice, documento e limpeza TTL pode produzir unidades faturáveis.

TTL é mecanismo de limpeza assíncrona. A lógica do adaptador precisa negar token/estado logicamente expirado sem esperar TTL. Estimar o armazenamento como soma horária da média diária de GiB (documentos + índices) mantidos; incluir operações de criação, leitura, troca e remoção decorrentes dos testes. Não inventar quantidade de usuários/sessões para produzir uma estimativa numérica.

**Fórmula total:** `C_total = C_run + C_build + C_registry + C_secret + C_logs + C_firestore(B) + C_egress + serviços opcionais`. Para A, `C_firestore=0` por não habilitar Firestore. Sem estimativa fechada antes de conhecer região, tamanho/tempo de build, duração e quantidade de requests, logging e padrão de acessos. Alertas de orçamento não impedem gasto acima do alvo.

## Rollback e limpeza propostos

Rollback e deleção são operações protegidas e requerem aprovação explícita no momento da execução. A ordem segura para qualquer opção:

1. Interromper novos acessos; se o método usado foi a vinculação `allUsers`, removê-la primeiro. Se o método foi desabilitar a checagem de invocador, reabilitar a checagem. Confirmar que o endpoint voltou a exigir IAM. Não alterar política organizacional.
2. Parar o serviço do laboratório ou encaminhar sua própria revisão de laboratório para rollback. Não tocar em tráfego ou serviços de outros ambientes.
3. A: remover apenas service, revisões, imagem/repositório, segredo/versões e service accounts criados exclusivamente pela rodada. Preservar qualquer recurso preexistente e guardar evidência operacional sanitizada.
4. B: parar o escritor antes de apagar dados; revogar o grant OAuth de teste; excluir registros sintéticos, política TTL e banco/recurso de teste, depois service/imagen/segredo/identidades exclusivos. Não exportar tokens para o pacote de revisão. Para mudar de B para A, não presumir migração de tokens: revogar e autorizar novamente no caminho A.
5. Retirar somente bindings IAM adicionados para os principais da rodada. Não apagar service account, segredo, banco, Artifact Registry, projeto ou billing existente sem prova de propriedade e aprovação para o recurso exato.
6. Comparar inventário inicial/final e revisar uso faturável atrasado em Cloud Run, Build, Artifact Registry, Firestore e Logging após a limpeza. Encerrar o projeto descartável somente com aprovação adicional e após validar dependências e retenção de evidência.

## Fontes oficiais consultadas

- [Cloud Run pricing](https://cloud.google.com/run/pricing) e [billing settings](https://cloud.google.com/run/docs/configuring/billing-settings).
- [Deploy Cloud Run a partir de source](https://docs.cloud.google.com/run/docs/deploying-source-code), [Cloud Run IAM roles](https://docs.cloud.google.com/run/docs/reference/iam/roles), [service identity](https://cloud.google.com/run/docs/securing/service-identity), [controle de acesso IAM](https://cloud.google.com/run/docs/securing/managing-access) e [acesso público](https://cloud.google.com/run/docs/authenticating/public).
- [Firestore pricing](https://cloud.google.com/firestore/pricing), [Firestore TTL](https://cloud.google.com/firestore/docs/ttl) e [papéis Firestore](https://docs.cloud.google.com/iam/docs/roles-permissions/firestore).
- [Cloud Build pricing](https://cloud.google.com/build/pricing), [Artifact Registry pricing](https://cloud.google.com/artifact-registry/pricing), [Secret Manager pricing](https://cloud.google.com/secret-manager/pricing) e [Cloud Logging pricing](https://cloud.google.com/logging/pricing).
- [Ativar APIs com Service Usage](https://cloud.google.com/service-usage/docs/enable-disable), [OAuth 2.0 para aplicações Web server](https://developers.google.com/identity/protocols/oauth2/web-server), [Analytics Data API quotas](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas) e [relatórios da Data API](https://developers.google.com/analytics/devguides/reporting/data/v1/basics).
- [Google Cloud budget alerts](https://cloud.google.com/billing/docs/how-to/budgets).
