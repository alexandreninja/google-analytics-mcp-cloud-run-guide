# Persistência OAuth · estudo experimental

[English](../en/guides/OAUTH-PERSISTENCE.md) · [Evidências](../VALIDATION.md)

![Comparação entre estado em memória e backend opcional com Firestore](../assets/png/storage.pt.png)

O Ads MCP já oferecia seleção de backend e criptografia em sua arquitetura de proxy FastMCP. O experimento Analytics preservou o provedor nativo existente e injetou armazenamento assíncrono com operações condicionais. As duas pilhas têm contratos de tokens distintos. [Implementação Ads usada como referência](https://github.com/googleads/google-ads-mcp/blob/7452a9d49e3d350403f2610cd7125c60f6d05264/ads_mcp/auth_storage.py)

| Contrato observado | Comportamento avaliado |
|---|---|
| `get`, `set`, `delete` | Carregar, gravar e remover registros OAuth. Distinguir falha do banco, ausência e expiração. |
| `consume` | Consumir uma única vez, condicionando a operação à validade do registro. |
| `replace` | Substituir registros de refresh com verificação transacional. A chamada ao Google tem resultado independente. |
| Revogação, expiração e retenção | Registrar marcadores, aplicar expiração lógica e usar TTL nativo somente se configurado. A validade do Google permanece independente. |

Nomes observados na auditoria do runtime experimental: `ANALYTICS_MCP_STORAGE_TYPE`, `ANALYTICS_MCP_STORAGE_FIRESTORE_PROJECT`, `ANALYTICS_MCP_STORAGE_FIRESTORE_DATABASE`, `ANALYTICS_MCP_STORAGE_NAMESPACE` e `ANALYTICS_MCP_STORAGE_ENCRYPTION_KEY`. O guia não fornece instalador nem valores para esse backend. A publicação de código derivado institucional exige autorização própria.

A [Issue #267](https://github.com/googleanalytics/google-analytics-mcp/issues/267) propõe discutir primeiro o contrato com memória padrão e testes. A segunda contribuição, se pertinente aos mantenedores, seria o backend opcional. A evidência histórica cobre operações de registro; a validação distribuída e ponta a ponta permanece pendente.

![Fluxo de contribuição: evidência, discussão, contratos e adaptador opcional](../assets/png/upstream.pt.png)

A reaplicação da adaptação histórica foi verificada na base original, com 11 arquivos iguais à origem do build. O percurso privado e as condições de distribuição estão no [relatório de reprodução](../../quality/FIRESTORE_PUBLICATION_READINESS.md).
