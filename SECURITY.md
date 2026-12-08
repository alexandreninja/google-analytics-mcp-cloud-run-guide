# Segurança · Security

## Português

A revisão fixada para reprodução local antecede a PR upstream #270, que reforçou redirects, vinculação do recurso e controles de registro. Para exposição real, adote uma revisão oficial que inclua essas mudanças e siga as instruções daquela versão. O estado OAuth nativo continua em memória no snapshot upstream inspecionado. [Endurecimento upstream](https://github.com/googleanalytics/google-analytics-mcp/pull/270) · [Snapshot oficial inspecionado](https://github.com/googleanalytics/google-analytics-mcp/commit/32503a91ba23fc53ce9bc3a4778e458d7156d362)

Use um projeto de laboratório dedicado. Confirme conta, identidade, projeto e região antes de executar comandos. Separe deploy/build, runtime e usuário Google. Mantenha `ANALYTICS_MCP_ALLOW_WRITE=false`, fixe a versão do segredo e dê à identidade de execução acesso a esse recurso. Consulte [pré-requisitos IAM](docs/getting-started/PREREQUISITES.md).

O endpoint precisa ser alcançável para o caminho nativo descrito. A invocação pública do Cloud Run requer aprovação e expõe a superfície HTTP. Confira descoberta, issuer e desafio Bearer. Antes de ampliar o uso, verifique limites de cadastro e abuso, política de redirects, concentração de acesso e fronteira de audience/resource no provider e SDK atuais. [Segurança de autorização MCP](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/security-considerations)

Credenciais duráveis envelhecem. Consentimento externo em Testando tem prazo documentado de sete dias para refresh com escopo Analytics. Firestore pode preservar registros. Expiração Google, revogação, rotação de chave, retenção e TTL nativo continuam sendo controles separados. [Expiração Google OAuth](https://developers.google.com/identity/protocols/oauth2#expiration) · [TTL Firestore](https://docs.cloud.google.com/firestore/native/docs/ttl)

Registre apenas estado, versão, comandos genéricos e evidência sanitizada. Preserve segredos, chaves, dados GA, credenciais, emails e URLs privadas. Procure o mantenedor por um canal privado para detalhes sensíveis. Relatos de código oficial seguem as [orientações do upstream](https://github.com/googleanalytics/google-analytics-mcp/blob/513188263ec7c0d5290fcbb868bc0523a2753c16/CONTRIBUTING.md).

## English

The revision pinned for local reproduction predates upstream PR #270, which hardened redirects, resource binding, and registration controls. For actual exposure, use an official revision that includes these changes and follow that revision’s instructions. Native OAuth state remains in memory in the inspected upstream snapshot. [Upstream hardening](https://github.com/googleanalytics/google-analytics-mcp/pull/270) · [Inspected upstream snapshot](https://github.com/googleanalytics/google-analytics-mcp/commit/32503a91ba23fc53ce9bc3a4778e458d7156d362)

Use a dedicated lab. Verify account, identity, project, and region before running commands. Separate build and deploy, runtime, and Google user identities. Keep `ANALYTICS_MCP_ALLOW_WRITE=false`, pin the secret version, and grant runtime access to the scoped secret. See [IAM prerequisites](docs/en/getting-started/PREREQUISITES.md).

The native OAuth route requires a reachable endpoint. Public Cloud Run invocation needs approval and exposes the HTTP surface. Check discovery, issuer, and Bearer challenge. Before broader use, evaluate registration abuse limits, redirect policy, access concentration, and audience/resource binding in the provider and SDK. [MCP authorization security](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization/security-considerations)

External apps in Testing use the documented seven-day refresh-token lifetime for Analytics scope. Firestore can preserve records. Google expiry, revocation, key rotation, retention, and native TTL remain separate controls. [Google OAuth expiration](https://developers.google.com/identity/protocols/oauth2#expiration) · [Firestore TTL](https://docs.cloud.google.com/firestore/native/docs/ttl)

Report state, version, generic commands, and sanitized evidence. Keep secrets, keys, Analytics data, credentials, emails, and private URLs out of reports. Contact the maintainer privately for sensitive details. Follow the [upstream contribution guidance](https://github.com/googleanalytics/google-analytics-mcp/blob/513188263ec7c0d5290fcbb868bc0523a2753c16/CONTRIBUTING.md) for official code.
