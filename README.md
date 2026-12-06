# Google Analytics MCP no Google Cloud Run

[English](README.en.md) · [Documentação](docs/README.md) · [Validação](docs/VALIDATION.md) · [Proposta upstream #267](https://github.com/googleanalytics/google-analytics-mcp/issues/267)

![Google Analytics MCP no Cloud Run, com fluxo entre cliente, servidor e Analytics](docs/assets/png/cover.pt.png)

Guia independente para implantar o servidor oficial do Google Analytics MCP em um laboratório dedicado. O caminho reproduzível fixa o código oficial e usa OAuth nativo em memória, HTTP remoto e ferramentas de escrita desabilitadas.

| Quero… | Comece aqui |
|---|---|
| Aprender sem experiência de terminal | [Conceitos e primeiros comandos](docs/guides/CONCEPTS.md) |
| Preparar e implantar um laboratório | [Pré-requisitos](docs/getting-started/PREREQUISITES.md) → [Implantação](docs/getting-started/DEPLOY.md) |
| Entender arquitetura, OAuth e Firestore | [Arquitetura](docs/ARCHITECTURE.md) → [Estudo de persistência](docs/guides/OAUTH-PERSISTENCE.md) |
| Diagnosticar ou encerrar | [Diagnóstico](docs/guides/TROUBLESHOOTING.md) → [Operação](docs/guides/OPERATIONS.md) |
| Usar um agente de IA | [Tutoria](docs/guides/AI-TUTOR.md) · [Entrada estruturada](llms.txt) |
| Revisar a versão candidata | [Validação](docs/VALIDATION.md) · [Auditoria](quality/README.md) · [Notas](quality/RELEASE_NOTES.md) |

A adaptação Firestore permanece experimental e depende de autorização para distribuir código. A issue #267 é uma proposta em discussão. Veja [Segurança](SECURITY.md), [Contribuição](CONTRIBUTING.md) e [Referências](docs/REFERENCES.md).
