# Google Analytics MCP no Google Cloud Run

[English](README.en.md) · [Documentação](docs/README.md) · [Validação](docs/VALIDATION.md) · [Proposta upstream #267](https://github.com/googleanalytics/google-analytics-mcp/issues/267)

![Google Analytics MCP no Cloud Run, com fluxo entre cliente, servidor e Analytics](docs/assets/png/cover.pt.png)

Este guia independente nasceu de uma implantação existente e da investigação sobre o que acontece com autorizações OAuth quando o Cloud Run substitui um processo. O percurso público usa o servidor oficial fixado, OAuth em memória, HTTP remoto e ferramentas de escrita desabilitadas. A [retrospectiva](docs/ENGINEERING-EXPERIENCE.md) explica como o experimento Firestore surgiu, o que mudou e quais resultados foram observados.

Você pode começar pelos conceitos ou executar a [validação local](docs/VALIDATION.md). Para implantar, siga o roteiro com um projeto dedicado e autorizado por quem administra o ambiente.

| Quero… | Comece aqui |
|---|---|
| Aprender sem experiência de terminal | [Conceitos e primeiros comandos](docs/guides/CONCEPTS.md) |
| Preparar e implantar um laboratório | [Pré-requisitos](docs/getting-started/PREREQUISITES.md) → [Implantação](docs/getting-started/DEPLOY.md) |
| Entender arquitetura, OAuth e Firestore | [Arquitetura](docs/ARCHITECTURE.md) → [Estudo de persistência](docs/guides/OAUTH-PERSISTENCE.md) |
| Diagnosticar ou encerrar | [Diagnóstico](docs/guides/TROUBLESHOOTING.md) → [Operação](docs/guides/OPERATIONS.md) |
| Usar um agente de IA | [Tutoria](docs/guides/AI-TUTOR.md) · [Entrada estruturada](llms.txt) |
| Reproduzir as verificações sem Cloud | [Validação local](docs/VALIDATION.md) · [Patch documental](patches/README.md) |

Mantenedores podem consultar os [critérios da candidata](quality/RELEASE_READINESS.md) e o [inventário para decisão de redistribuição](quality/LICENSING_DECISION.md).

A adaptação Firestore permanece experimental e depende de autorização para distribuir código. A issue #267 é uma proposta em discussão. Veja [Segurança](SECURITY.md), [Contribuição](CONTRIBUTING.md) e [Referências](docs/REFERENCES.md).

## Licença

Os materiais originais do guia sob titularidade e autorização de Alexandre Carvalho Ribeiro Costa são disponibilizados sob [MIT](LICENSE), copyright 2026. Os componentes derivados do upstream mantêm [Apache-2.0](LICENSE.Apache-2.0) e os [avisos de terceiros](THIRD_PARTY_NOTICES.md). A adaptação experimental Firestore não é distribuída.
