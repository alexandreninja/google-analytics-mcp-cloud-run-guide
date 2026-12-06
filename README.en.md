# Google Analytics MCP on Google Cloud Run

[Português](README.md) · [Documentation](docs/en/README.md) · [Validation](docs/en/VALIDATION.md) · [Upstream proposal #267](https://github.com/googleanalytics/google-analytics-mcp/issues/267)

![Google Analytics MCP on Cloud Run, connecting a remote client, server, and Analytics](docs/assets/png/cover.en.png)

An independent guide to deploying the official Google Analytics MCP server in a dedicated lab. The reproducible path pins the official source and uses native in-memory OAuth, remote HTTP, and disabled write tools.

| I want to… | Start with |
|---|---|
| Learn without prior terminal experience | [Concepts and first commands](docs/en/guides/CONCEPTS.md) |
| Prepare and deploy a lab | [Prerequisites](docs/en/getting-started/PREREQUISITES.md) → [Deployment](docs/en/getting-started/DEPLOY.md) |
| Understand architecture, OAuth, and Firestore | [Architecture](docs/en/ARCHITECTURE.md) → [Persistence study](docs/en/guides/OAUTH-PERSISTENCE.md) |
| Diagnose issues or close the lab | [Troubleshooting](docs/en/guides/TROUBLESHOOTING.md) → [Operations](docs/en/guides/OPERATIONS.md) |
| Work with an AI agent | [Tutor](docs/en/guides/AI-TUTOR.md) · [Structured entry point](llms.txt) |
| Review the candidate | [Validation](docs/en/VALIDATION.md) · [Audit](quality/README.md) · [Release notes](quality/RELEASE_NOTES.md) |

The Firestore adaptation remains experimental and needs separate authorization before source distribution. Issue #267 is a design proposal. See [Security](SECURITY.md), [Contributing](CONTRIBUTING.md), and [References](docs/REFERENCES.md).
