# Google Analytics MCP on Google Cloud Run

[Português](README.md) · [Documentation](docs/en/README.md) · [Validation](docs/en/VALIDATION.md) · [Upstream proposal #267](https://github.com/googleanalytics/google-analytics-mcp/issues/267)

![Google Analytics MCP on Cloud Run, connecting a remote client, server, and Analytics](docs/assets/png/cover.en.png)

This independent guide grew out of an existing deployment and an investigation into what happens to OAuth authorizations when Cloud Run replaces a process. The public path uses the pinned official server, in-memory OAuth, remote HTTP and disabled write tools. The [engineering account](docs/ENGINEERING-EXPERIENCE.md#engineering-experience) explains what led to the Firestore experiment, what changed, and what was observed.

Start with the concepts or run [local validation](docs/en/VALIDATION.md). Follow the deployment instructions in a dedicated project with permission from the environment owner.

| I want to… | Start with |
|---|---|
| Learn without prior terminal experience | [Concepts and first commands](docs/en/guides/CONCEPTS.md) |
| Prepare and deploy a lab | [Prerequisites](docs/en/getting-started/PREREQUISITES.md) → [Deployment](docs/en/getting-started/DEPLOY.md) |
| Understand architecture, OAuth, and Firestore | [Architecture](docs/en/ARCHITECTURE.md) → [Persistence study](docs/en/guides/OAUTH-PERSISTENCE.md) |
| Diagnose issues or close the lab | [Troubleshooting](docs/en/guides/TROUBLESHOOTING.md) → [Operations](docs/en/guides/OPERATIONS.md) |
| Work with an AI agent | [Tutor](docs/en/guides/AI-TUTOR.md) · [Structured entry point](llms.txt) |
| Reproduce the checks without Cloud | [Local validation](docs/en/VALIDATION.md) · [Documentation patch](patches/README.md) |

Maintainers can review the [candidate criteria (Português)](quality/RELEASE_READINESS.md) and the [redistribution inventory (Português)](quality/LICENSING_DECISION.md).

The Firestore adaptation remains experimental and needs separate authorization before source distribution. Issue #267 is a design proposal. See [Security](SECURITY.md), [Contributing (Português)](CONTRIBUTING.md), and [References (Português)](docs/REFERENCES.md).

## License

Original guide materials owned and authorized by Alexandre Carvalho Ribeiro Costa are available under [MIT](LICENSE), copyright 2026. Upstream-derived components retain [Apache-2.0](LICENSE.Apache-2.0) and applicable [third-party notices](THIRD_PARTY_NOTICES.md). The experimental Firestore adaptation is not distributed.
