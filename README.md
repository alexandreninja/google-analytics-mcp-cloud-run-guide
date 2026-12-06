# Google Analytics MCP no Google Cloud Run

[English](README.en.md) · [Documentação](docs/README.md) · [Proposta upstream #267](https://github.com/googleanalytics/google-analytics-mcp/issues/267)

![Arquitetura](docs/assets/github-header.svg)

Guia independente de engenharia, em continuidade ao [Google Ads MCP Cloud Run Guide](https://github.com/alexandreninja/google-ads-mcp-cloud-run-guide).

O servidor oficial oferece HTTP remoto, OAuth nativo e implantação no Cloud Run. Este guia documenta esse caminho e a experiência experimental de persistência OAuth com Firestore.

> [!IMPORTANT]
> Prévia documental v0.3.0. O backend experimental completo ainda não foi publicado. A issue #267 é uma proposta, não uma funcionalidade aceita pelo Google. O roteiro oficial abaixo ainda não foi homologado integralmente em um ambiente limpo.

| Quero… | Caminho |
| --- | --- |
| Entender a arquitetura | [Arquitetura](docs/ARCHITECTURE.md) |
| Implantar o servidor oficial | [Pré-requisitos](docs/getting-started/PREREQUISITES.md) → [Implantação](docs/getting-started/DEPLOY.md) |
| Entender a proposta Firestore | [Persistência OAuth](docs/guides/OAUTH-PERSISTENCE.md) |
| Resolver problemas | [Diagnóstico](docs/guides/TROUBLESHOOTING.md) |
| Conferir evidências | [Validação](docs/VALIDATION.md) |
| Aprender com IA | [Prompt de tutoria](docs/guides/AI-TUTOR.md) |
| Operar e encerrar o laboratório | [Operação e custos](docs/guides/OPERATIONS.md) |

A retrospectiva de 6 de dezembro de 2026 registrou 85 testes aprovados e dois experimentos históricos com Firestore real, com seis verificações cada. A continuidade entre instâncias reais, a renovação após expiração e o isolamento de usuários concorrentes permanecem pendentes.

[Segurança](SECURITY.md) · [Contribuição](CONTRIBUTING.md) · [Referências](docs/REFERENCES.md) · [Histórico](CHANGELOG.md)

Este não é um produto oficial do Google.
