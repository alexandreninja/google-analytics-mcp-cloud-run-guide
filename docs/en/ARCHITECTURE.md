# Architecture and boundaries

[Português](../ARCHITECTURE.md) · [Deployment](getting-started/DEPLOY.md) · [Evidence](VALIDATION.md)

![Remote client, Cloud Run, Google OAuth, and Analytics APIs](../assets/png/architecture.en.png)

| Path | Transport and credentials | State |
|---|---|---|
| Official local | STDIO and environment credentials | One process for the local client. |
| Official remote native OAuth | Streamable HTTP. The client discovers, registers, requests Google consent, and follows the callback. | Stateless transport skips MCP session state. The provider still keeps clients, authorization state, codes, and tokens in its process. |
| Official remote external Bearer | The agent obtains and sends a credential on each request. | A compatible agent manages authorization. This path does not use the native OAuth provider's storage. |
| Institutional experiment | Retains the Analytics provider and injects optional asynchronous storage. | Firestore holds encrypted records; memory remains the default. This guide does not distribute the implementation. |

![Discovery, authorization, callback, token exchange and tool access](../assets/png/oauth.en.png)

Cloud Build and Artifact Registry build and store the image. Cloud Run runs it. Secret Manager injects a secret version for the runtime identity. OAuth and Analytics evaluate the user's identity. A revision update or process replacement can erase in-memory state even with a one-instance limit.

![Processes can be replaced after an update or scale-to-zero](../assets/png/lifecycle.en.png)

![Secret Manager and Cloud Run identities, with Firestore as an experimental option](../assets/png/secrets.en.png)

The client checks the HTTPS issuer and uses `/mcp`. Tool calls require credentials and permissions on the test property. The remote route is scoped to a lab and the controls in [Security](../../SECURITY.md). [Pinned official server](https://github.com/googleanalytics/google-analytics-mcp/tree/513188263ec7c0d5290fcbb868bc0523a2753c16)
