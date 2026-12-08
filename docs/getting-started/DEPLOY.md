# Implantação oficial em um laboratório

[English](../en/getting-started/DEPLOY.md) · [Pré-requisitos](PREREQUISITES.md) · [Diagnóstico](../guides/TROUBLESHOOTING.md)

![Fluxo da revisão: preparar fonte, aprovar laboratório, implantar privado, fixar issuer e validar](../assets/png/deploy.pt.png)

Este caminho fixa o Analytics MCP oficial. Usa OAuth nativo com estado em memória, HTTP stateless e ferramentas de escrita desabilitadas. Execute em Cloud Shell no projeto de laboratório autorizado. Rode um bloco de cada vez a partir da raiz do guia. Se um checkpoint falhar, corrija a etapa antes de prosseguir. Veja os bloqueios e evidências em [Validação](../VALIDATION.md).

> O commit fixado serve à reprodução da evidência local e antecede o endurecimento OAuth incorporado na PR upstream #270. Use o snapshot fixado em loopback ou em laboratório de acesso restrito. Para expor um serviço à internet, use uma revisão oficial que inclua a #270, siga sua documentação de OAuth e revalide a configuração e o cliente antes de abrir o acesso. O roteiro abaixo foi verificado localmente no commit fixado. [Mudança upstream](https://github.com/googleanalytics/google-analytics-mcp/pull/270) · [Política de segurança](../../SECURITY.md)

## 1. Preparar a fonte local · SOURCE

**Objetivo.** Baixar o código oficial em outro diretório. Requer Git, Bash e internet. Abra o Cloud Shell, clone este guia e navegue à sua raiz. O primeiro comando exibe o plano sem chamar Google Cloud. O preparo clona a origem pública e fixa o commit.

~~~bash
bash scripts/deploy-lab.sh plan
bash scripts/prepare-source.sh "$PWD/../analytics-mcp-official"
export SOURCE_DIR="$PWD/../analytics-mcp-official"
git -C "$SOURCE_DIR" rev-parse HEAD
~~~

**Checkpoint.** Compare HEAD com `513188263ec7c0d5290fcbb868bc0523a2753c16`. Se o diretório existir, escolha outro nome e ajuste `SOURCE_DIR`. Esta etapa não provisiona recursos. Continue com o destino.

## 2. Confirmar destino e escopo · READ / SETUP

**Objetivo.** Verificar a conta da sessão e o ID do laboratório. O console Google Cloud mostra conta e projeto no cabeçalho. Faturamento habilitado, projeto dedicado e papéis de [pré-requisitos](PREREQUISITES.md) são necessários.

~~~bash
read -rp 'Dedicated lab project ID: ' PROJECT_ID
read -rp 'Approved Cloud Run region: ' REGION
export PROJECT_ID REGION
export SERVICE=analytics-mcp-lab
export SECRET_NAME=analytics-mcp-lab-oauth
gcloud auth list --filter='status:ACTIVE'
gcloud projects describe "$PROJECT_ID" --format='value(projectId)'
~~~

**Checkpoint.** Conta autorizada, ID idêntico ao projeto aprovado, região que sua organização permite. Se não conseguir descrever o projeto, confira conta, ID e acesso com o administrador. Após aprovação humana para faturamento, recursos e IAM, habilite as APIs:

~~~bash
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com \
  secretmanager.googleapis.com analyticsdata.googleapis.com analyticsadmin.googleapis.com \
  --project="$PROJECT_ID"
~~~

**Resultado esperado.** Ativação concluída. Se houver erro de política, IAM ou quota, pare nessa etapa. Continue para OAuth.

## 3. Configurar OAuth e identidades · SETUP

**Objetivo.** Separar a identidade de execução do Cloud Run, a do build e a conta Google que concederá acesso ao Analytics. No Google Auth Platform do projeto, configure Branding, Público-alvo e Acesso a dados. Cadastre um cliente do tipo **Aplicativo da Web**. Use `https://www.googleapis.com/auth/analytics.readonly` e adicione a conta de teste aprovada se o app estiver em Testando. O callback será configurado depois de obter a URL. No Cloud Shell, o operador autorizado cria a identidade de execução e o segredo. Use uma conta de build previamente aprovada conforme os pré-requisitos.

~~~bash
gcloud iam service-accounts create analytics-mcp-lab --project="$PROJECT_ID"
export RUNTIME_SA="analytics-mcp-lab@$PROJECT_ID.iam.gserviceaccount.com"
read -rp 'Approved build service account email: ' BUILD_SA
read -rp 'Web OAuth client ID: ' CLIENT_ID
export BUILD_SA CLIENT_ID
(
  set +x
  read -rsp 'Web OAuth client secret: ' lab_client_secret
  printf '\n' >&2
  if [[ -z "$lab_client_secret" ]]; then
    printf 'Secret input is empty.\n' >&2
    exit 1
  fi
  printf '%s' "$lab_client_secret" |
    gcloud secrets create "$SECRET_NAME" --data-file=- --project="$PROJECT_ID"
)
gcloud secrets add-iam-policy-binding "$SECRET_NAME" --project="$PROJECT_ID" \
  --member="serviceAccount:$RUNTIME_SA" --role=roles/secretmanager.secretAccessor
gcloud secrets versions list "$SECRET_NAME" --project="$PROJECT_ID" --format='table(name,state)'
read -rp 'Enabled numeric secret version: ' SECRET_VERSION
export SECRET_VERSION
~~~

**Checkpoint.** A versão identificada está habilitada, a identidade de execução pode acessar esse segredo e o operador pode usar as identidades. O secret é digitado sem eco e enviado pela entrada padrão. Não use uma conta de serviço JSON para a autorização do usuário. Se a criação já tiver acontecido, confira recurso e versão antes de repetir. O Google documenta expiração em sete dias para refresh tokens de app externo em Testando com escopos como Analytics. Continue para deploy privado. [Ciclo de vida OAuth Google](https://developers.google.com/identity/protocols/oauth2#expiration)

## 4. Construir, implantar privado e registrar callback · PRIVATE / ISSUER

**Objetivo.** Enviar ao Cloud Build somente os arquivos rastreados no commit fixado, criar a primeira revisão com ingresso sujeito a IAM e definir o issuer a partir da URL do serviço. Isso pode gerar custos de build, armazenamento e execução. Requer aprovação antes de iniciar.

~~~bash
bash scripts/deploy-lab.sh deploy-private --confirm-project "$PROJECT_ID"
bash scripts/deploy-lab.sh set-issuer --confirm-project "$PROJECT_ID"
~~~

No Console, em **Google Auth Platform → Clientes**, abra o cliente do laboratório. Adicione exatamente a URL HTTPS de callback impressa, incluindo `/oauth/callback`. Confira host, caminho e ausência de barra final extra.

**Checkpoint.** Revisão pronta, issuer igual à URL base e callback gravado. Se o build falhar, consulte o job do Cloud Build no Console e o papel da identidade de build. Se falhar a injeção do segredo, revise versão e IAM. Nenhum novo deploy é necessário apenas para corrigir a lista de redirects. Continue para acesso remoto aprovado.

## 5. Liberar a rota de laboratório e validar · PUBLIC / SMOKE / CLIENT

**Objetivo.** Permitir alcance do endpoint HTTPS para descoberta e login de um cliente MCP remoto. A autorização de ferramentas permanece na aplicação. Faça esta abertura somente se a política organizacional permitir e a exposição pública tiver sido aprovada.

**Antes de abrir o acesso.** Pule esta etapa se o serviço usa o snapshot fixado. Em uma revisão oficial com a #270, confirme a configuração OAuth e a compatibilidade do cliente em ambiente restrito antes de executar a abertura aprovada.

~~~bash
bash scripts/deploy-lab.sh allow-public --confirm-project "$PROJECT_ID" --confirm-public "$SERVICE"
SERVICE_URL=$(gcloud run services describe "$SERVICE" --project="$PROJECT_ID" \
  --region="$REGION" --format='value(status.url)')
bash scripts/smoke-http.sh "$SERVICE_URL"
~~~

**Checkpoint HTTP.** O script valida igualdade do issuer na descoberta e verifica HTTP 401 com desafio Bearer e metadados de recurso para chamada anônima. A organização pode bloquear o vínculo `allUsers`. Nesse caso, mantenha o serviço privado e consulte o administrador. Para 401 sem desafio MCP, confira a camada de IAM e os logs da revisão.

**Checkpoint de usuário.** Em um cliente que suporte MCP remoto e OAuth, informe `<SERVICE_URL>/mcp`, conclua o login e liste as ferramentas. Use uma propriedade de teste autorizada para executar uma consulta de leitura. Registre apenas operação, status e horário. Diante de erro de login, confira issuer, callback e público. Diante de 403 de uma ferramenta, confira escopo e permissão da propriedade. O smoke isolado não confirma login nem consulta.

## 6. Operar ou encerrar · OPERATE

Siga [operações, custos, rollback e limpeza](../guides/OPERATIONS.md). Uma instância reduz a chance de alternar processos, mas uma nova revisão ou instância perde os registros OAuth em memória. Firestore aparece apenas no [estudo experimental](../guides/OAUTH-PERSISTENCE.md) e fica fora deste roteiro. [Implantação oficial no commit fixado](https://github.com/googleanalytics/google-analytics-mcp/blob/513188263ec7c0d5290fcbb868bc0523a2753c16/README.md)
