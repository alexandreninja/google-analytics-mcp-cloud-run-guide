# Pré-requisitos do laboratório

[English](../en/getting-started/PREREQUISITES.md) · [Conceitos e terminal](../guides/CONCEPTS.md) · [Implantação](DEPLOY.md)

1. No Console Google Cloud, selecione ou solicite um projeto **dedicado a testes**, vinculado a uma conta de faturamento aprovada. Confirme o ID e a região com quem opera o ambiente. Alertas ajudam a acompanhar custos; o roteiro envolve build, imagem, segredos e execução.
2. Prepare uma conta Google de teste com acesso de leitura a uma propriedade GA4 de teste. Confirme que ela pode aceitar o consentimento no cliente OAuth Web do laboratório.
3. Ative o Cloud Shell pelo ícone de terminal no Console, ou use Bash com `git`, `gcloud`, `curl`, `jq` e `tar`. Rode `git --version`, `gcloud version`, `curl --version`, `jq --version` e `tar --version`. Prossiga quando todos responderem. Se faltar alguma ferramenta, peça ao administrador ou use o Cloud Shell.
4. No terminal, clone o guia com `git clone https://github.com/alexandreninja/google-analytics-mcp-cloud-run-guide.git` e entre com `cd google-analytics-mcp-cloud-run-guide`. Confira o diretório atual com `pwd`.

## Responsabilidades IAM

| Identidade | Acesso necessário |
|---|---|
| Administrador de laboratório | Habilitar APIs, preparar as contas de serviço e os vínculos necessários; gerenciar o cliente OAuth ou delegar a pessoa autorizada. |
| Operador de source deploy | `roles/run.sourceDeveloper` e `roles/serviceusage.serviceUsageConsumer` no projeto, `roles/iam.serviceAccountUser` nas identidades de build/runtime que precisará usar. O bootstrap de secrets e contas precisa de permissões próprias do administrador. |
| Conta de build | `roles/run.builder` no projeto do laboratório para o caminho documentado. Identifique a conta explicitamente; este guia usa `--build-service-account`. |
| Identidade do Cloud Run | `roles/secretmanager.secretAccessor` apenas no segredo OAuth do serviço. |
| Pessoa que aprova e aplica acesso público | Permissão `run.services.setIamPolicy` no serviço, conforme política. |
| Usuário Google do cliente MCP | Consentimento OAuth e acesso de leitura à propriedade de teste do Analytics. |

Prepare uma conta de build criada no próprio projeto, no formato `NOME@PROJECT_ID.iam.gserviceaccount.com`. No Console, o administrador pode criá-la em IAM e administrador → Contas de serviço e conceder `roles/run.builder` somente no projeto de laboratório. Confira se a conta de build difere da identidade de execução. Prefira delegação específica e mantenha ambiente institucional fora do laboratório. Firestore dispensável no caminho oficial. [Source deploy e permissões](https://docs.cloud.google.com/run/docs/deploying-source-code) · [Conta de build](https://docs.cloud.google.com/run/docs/configuring/services/build-service-account) · [Acesso público](https://docs.cloud.google.com/run/docs/authenticating/public)
