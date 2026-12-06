# Google Analytics MCP on Google Cloud Run

[Português](README.md) · [Documentation](docs/README.md) · [Upstream proposal #267](https://github.com/googleanalytics/google-analytics-mcp/issues/267)

![Architecture](docs/assets/github-header.svg)

An independent engineering guide continuing the [Google Ads MCP Cloud Run Guide](https://github.com/alexandreninja/google-ads-mcp-cloud-run-guide).

The official server supports remote HTTP, native OAuth and Cloud Run deployment. This guide documents that route and an experimental Firestore-backed OAuth persistence design.

> [!IMPORTANT]
> Documentation preview v0.3.0. The full experimental backend is not published here. Issue #267 is a proposal, not an accepted upstream feature. The deployment walkthrough has not yet been independently validated end to end.

[Prerequisites](docs/getting-started/PREREQUISITES.md) · [Deployment](docs/getting-started/DEPLOY.md) · [Architecture](docs/ARCHITECTURE.md) · [OAuth persistence](docs/guides/OAUTH-PERSISTENCE.md) · [Validation](docs/VALIDATION.md) · [Troubleshooting](docs/guides/TROUBLESHOOTING.md)

The December 6, 2026 retrospective reported 85 passing tests and two historical real-Firestore experiments with six checks each. Real instance replacement, refresh after expiration and concurrent production-user isolation remain unverified.

[Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [References](docs/REFERENCES.md) · [Changelog](CHANGELOG.md)

Not an official Google product.
