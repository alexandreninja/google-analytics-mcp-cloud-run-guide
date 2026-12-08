# Relatório histórico de validação Cloud

**Registro histórico da rodada anterior.** Todos os ensaios Cloud propostos ficaram sem execução. O plano de criar laboratórios A e B foi cancelado para esta candidata. [Critérios editoriais atuais](RELEASE_READINESS.md)
**Baseline observado:** `a21d857283950e85f6be0053c58f3c402d71cd86`.
**Atualizado em:** 2026-12-07.

## Resultado da rodada anterior

O relatório registra a proveniência e as verificações feitas na rodada anterior. A sessão institucional existente foi usada para ler a origem do build histórico, recuperar o patch em diretório privado e reexecutar a suíte em memória. Nenhum projeto de homologação foi aberto ou alterado; não houve habilitação de API, criação de identidade/segredo/banco, build faturável, deploy, mudança de IAM ou exposição pública. Não houve acesso a OAuth, propriedade Analytics, token ou dado privado.

Os checkpoints Cloud daquela proposta ficaram em **`not-run`**. O roteiro foi preservado como referência para quem tem um ambiente próprio e autorizado. [Plano histórico](CLOUD_VALIDATION_PLAN.md)

## Histórico reutilizado, com limites

- O candidato documenta uma execução histórica de **32 testes unitários do upstream** e smokes HTTP locais: descoberta em loopback e desafio MCP anônimo `401`. A preparação da fonte confirmou commit fixado. Esses resultados não foram repetidos nesta rodada e não atestam Cloud Run remoto. [Evidências registradas](../docs/VALIDATION.md).
- O candidato também registra um **build Docker local** do código oficial e smoke em container local com rede externa desabilitada. Build local não demonstra deploy, IAM, callback OAuth remoto, consulta GA4 ou comportamento distribuído em Cloud. [Notas do candidato](RELEASE_NOTES.md) e [validação](../docs/VALIDATION.md).
- A revisão independente registrou que uma experiência anterior e isolada de backend tinha **85 testes com armazenamento em memória e dois ensaios Firestore sintéticos com 6/6 verificações**. A rastreabilidade trata isso como evidência histórica e explicitamente deixa pendentes deploy limpo, continuidade distribuída, renovação após expiração, revogação, concorrência e isolamento. Não reutilizar esses números como teste do candidato, prova de Cloud run atual ou aceite do adaptador. [Revisão independente](INDEPENDENT_AUDIT.md), [estudo experimental](../docs/guides/OAUTH-PERSISTENCE.md) e [matriz](TRACEABILITY.md).
- A documentação fixa o caminho oficial em commit público do upstream `513188263ec7c0d5290fcbb868bc0523a2753c16`. A adaptação Firestore aparece como proposta/experimento e não tem instalador no guia público. A proposta foi consultada nesta rodada e estava aberta, sem comentários. [Manifesto de deployment](../agent/deployment.json) e [issue upstream #267](https://github.com/googleanalytics/google-analytics-mcp/issues/267).
- A auditoria anterior atribuiu **74/100** à candidata e manteve direitos, licença/distribuição do patch experimental, homologação remota e revisão de configuração como pendências. A nota não é aprovação para release ou para um laboratório. [Auditoria independente](INDEPENDENT_AUDIT.md) e [notas do candidato](RELEASE_NOTES.md).

## Evidência de recuperação privada

Passaram 85 testes unitários na árvore reaplicada e 11 arquivos coincidiram por hash com o build histórico. Após o reinício do Cloud Shell, o patch e a árvore privada foram conferidos novamente por hash. Esses resultados não executam os checkpoints remotos abaixo. [Detalhes da recuperação](FIRESTORE_PUBLICATION_READINESS.md)

## Checkpoints registrados na proposta cancelada

| Área | Estado neste relatório | Evidência exigida para mudar de estado |
|---|---|---|
| Escolha e verificação de projeto, região, orçamento e proprietário | `not-run` | Aprovação explícita e verificação de destino isolado |
| APIs e IAM para source deploy | `not-run` | Inventário antes/depois, APIs necessárias e papéis mínimos por principal |
| OAuth client, segredo, issuer e callback | `not-run` | Configuração privada aprovada, segredo referenciado por versão, callback HTTPS exato |
| Opção A: build/deploy privado oficial | `not-run` | SHA/digest, revisão pronta, service nova e configuração read-only |
| Acesso público e smoke MCP | `not-run` | Aprovação separada; issuer válido; descoberta e desafio anônimo `401` com Bearer |
| Cliente remoto e consulta GA4 somente leitura | `not-run` | Consentimento humano, propriedade de teste autorizada e evidência sem linhas de Analytics |
| Limites de estado em memória | `not-run` | Mesmo processo e teste controlado de reinício/troca de instância, sem prometer persistência |
| Opção B: Firestore experimental | `not-run` | Primeiro aprovação de direitos/código; depois teste sintético de concorrência, isolamento, reinício, renovação, revogação e falha |
| Custo, rollback e limpeza | `not-run` | Estimativa por região, medição faturável, inventário e aprovação própria de limpeza |

## Uso do plano como referência

Em ambiente próprio e autorizado, o leitor pode consultar o roteiro de IAM, APIs, custos, critérios de aceite e rollback. A opção B pressupõe acesso autorizado ao código derivado. O aceite editorial do guia usa verificações locais e as evidências históricas acima. [Plano histórico](CLOUD_VALIDATION_PLAN.md) · [Aceite editorial](RELEASE_READINESS.md)

Fontes públicas oficiais sobre os preços, papéis IAM, APIs, OAuth e Data API estão listadas no plano. Os valores publicados são referências consultadas em 2026-12-06; na rodada documentada, nenhuma cobrança nova ocorreu e nenhum total regional foi fechado.
