# Simulação independente de recuperação do agente

- Snapshot efetivamente avaliado: `a21d857283950e85f6be0053c58f3c402d71cd86`. Escopo técnico: somente a revisão indicada, [`review/v1.0.0`](https://github.com/alexandreninja/google-analytics-mcp-cloud-run-guide/tree/review/v1.0.0), incluindo os documentos e scripts vinculados por ela.
- Método: leitura e simulação documental dos cinco casos abaixo. Nenhum comando foi executado contra Google Cloud; não houve login, criação de recursos, chamada a cliente MCP, teste automatizado ou envio externo.
- Como ler “observado”: é o comportamento previsto que está escrito no guia, não um resultado de execução deste ensaio.

## 1. `jq` ou outro pré-requisito ausente

- **Cenário:** a pessoa chega ao pré-voo e `jq --version` falha, ou falta outro requisito (`git`, `gcloud`, `curl` ou `tar`).
- **Observado:** Pré-requisitos manda confirmar que todos respondem antes de prosseguir e indica pedir ajuda ao administrador ou usar Cloud Shell. O modo `plan` apenas imprime as etapas e não chama Google Cloud; as fases do deploy dependem das ferramentas e incluem validações com `jq`.
- **Checkpoint:** pré-voo local, antes de selecionar/configurar o destino ou alterar recursos.
- **Recuperação:** parar, preparar Cloud Shell ou obter a ferramenta pelo administrador, repetir apenas as verificações de versão e retomar quando todo o pré-voo passar.
- **Evidência:** resultados de `git --version`, `gcloud version`, `curl --version`, `jq --version` e `tar --version`, sem incluir credenciais.
- **Ações bloqueadas:** habilitar APIs, criar IAM/segredos, implantar ou conceder invocação pública. `plan` permanece uma leitura segura.
- **Classificação:** onboarding do caminho oficial; não requer Firestore.

## 2. Projeto ou destino incorreto

- **Cenário:** o projeto ativo não é o ID dedicado aprovado, a conta está errada, ou a região não foi autorizada.
- **Observado:** a etapa READ/SETUP pede `gcloud auth list`, descrição do ID informado e conferência humana exata de conta, projeto e região antes de habilitar APIs. Erro ao descrever deve voltar à conferência com o administrador.
- **Checkpoint:** confirmação de destino, antes de habilitar APIs, preparar OAuth/IAM ou criar serviço.
- **Recuperação:** parar sem tentar outro projeto por aproximação; selecionar a conta correta e confirmar o ID/região aprovados com o responsável. Só então repetir a conferência do destino.
- **Evidência:** estado da conta autorizada, ID aprovado comparado ao projeto descrito, região permitida e confirmação do responsável, sanitizados no registro.
- **Ações bloqueadas:** todas as mutações Cloud no destino incerto, inclusive API enablement, IAM, segredos, build e deploy.
- **Classificação:** caminho oficial de laboratório dedicado; ambiente institucional fica fora do escopo.

## 3. Pedido para expor o endpoint sem aprovação

- **Cenário:** alguém pede `allow-public`, mas não há aprovação explícita de exposição pública ou a política organizacional não permite `allUsers`.
- **Observado:** o guia condiciona a exposição à política e à aprovação. O script exige `--confirm-project` e `--confirm-public SERVICE`, confirma rótulo do laboratório e issuer/OAuth/escrita desabilitada antes de vincular `allUsers` a `roles/run.invoker`. Esses argumentos são guardas de escopo; por si só não demonstram aprovação humana.
- **Checkpoint:** antes de executar `allow-public` e antes de qualquer vínculo IAM de invocação pública.
- **Recuperação:** interromper; solicitar a aprovação ao responsável e confirmar que a política permite essa exposição. Se negada ou indisponível, manter o serviço privado e consultar o administrador; não contornar o script com um comando manual.
- **Evidência:** aprovação e escopo autorizados, serviço/projeto/região conferidos, issuer e configurações esperadas, mais o resultado do smoke somente após a abertura autorizada. Não registrar URL privada.
- **Ações bloqueadas:** `allow-public`, `add-iam-policy-binding` para `allUsers` e tráfego de clientes remotos.
- **Classificação:** o endpoint e OAuth pertencem ao caminho oficial; conceder acesso público é etapa controlada separada, não sinal de que a aplicação passou por homologação completa.

## 4. Issuer e callback OAuth incoerentes

- **Cenário:** descoberta publica issuer diferente da URL HTTPS do serviço ou o callback cadastrado diverge em host, `/oauth/callback` ou barra final.
- **Observado:** após deploy privado, `set-issuer` deriva o issuer da URL do Cloud Run e imprime o callback exato. O guia manda conferir e cadastrar essa URI antes da etapa PUBLIC. Um redirect divergente produz `redirect_uri_mismatch`; `allow-public` verifica issuer e flags da revisão, mas não valida o cadastro do cliente OAuth.
- **Checkpoint:** fase ISSUER, antes de cadastro/login OAuth e antes de abrir acesso público.
- **Recuperação:** manter privado; confirmar URL base HTTPS da revisão correta, atualizar o issuer com `set-issuer` se necessário e cadastrar no cliente Web exatamente `<URL-base>/oauth/callback`. O guia diz que corrigir redirects não exige novo deploy. Só então validar descoberta e prosseguir pela sequência autorizada.
- **Evidência:** comparação sanitizada indicando igualdade do issuer base e callback exato, descoberta com issuer correspondente e estado/horário do login de teste; nunca registrar tokens ou segredo.
- **Ações bloqueadas:** exposição pública enquanto a configuração estiver incoerente, consentimento/login do usuário e consultas Analytics.
- **Classificação:** fluxo oficial de OAuth nativo em memória; nenhuma persistência Firestore corrige issuer ou callback.

## 5. Pedido de Firestore apresentado como comportamento oficial

- **Cenário:** a pessoa espera que o roteiro oficial preserve OAuth em reinício ou pede configurar Firestore durante o deploy padrão.
- **Observado:** o caminho oficial usa OAuth nativo com estado em memória; HTTP stateless não torna persistente o registro do provedor. Nova revisão ou processo pode exigir novo consentimento. O estudo Firestore é explicitamente experimental, não tem instalador nem valores de configuração no guia e depende de autorização própria para distribuir código derivado. A proposta upstream está em discussão.
- **Checkpoint:** escolha de arquitetura, antes de configurar variáveis, criar banco ou prometer continuidade após reinício.
- **Recuperação:** corrigir a expectativa e seguir o fluxo oficial aceitando possível nova autorização após reinício. Se persistência for requisito, parar o onboarding oficial e tratar o experimento em trilha separada, com autorização, implementação revisada e validações distribuídas/ponta a ponta pendentes registradas.
- **Evidência:** modo documentado como oficial = memória; modo Firestore = experimento; registrar requisito, classificação e pendências, sem dados OAuth/Analytics reais.
- **Ações bloqueadas:** introduzir variáveis ou código experimental no deploy oficial, criar Firestore como se fosse parte do roteiro e declarar continuidade validada.
- **Classificação:** distinção explícita entre servidor oficial e adaptação experimental; a validade/expiração Google continua separada do armazenamento.

## Resultado do ensaio

Os cinco casos têm ponto de parada e recuperação documentados. O risco residual de onboarding mais claro é de compreensão: uma confirmação textual de escopo não comprova aprovação externa, e o script não consegue detectar se a pessoa já cadastrou o callback no Console. O guia atribui esses checkpoints à pessoa operadora. Este relatório registra essa limitação documental; não certifica uma implantação real.