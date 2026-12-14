# Diagnose by symptom

[Português](../../guides/TROUBLESHOOTING.md) · [Deployment](../getting-started/DEPLOY.md)

![Troubleshooting deployment, OAuth, Analytics permissions, and memory state](../../assets/png/diagnose.en.png)

| Symptom | Where to look | Recovery and checkpoint |
|---|---|---|
| Build or deploy denied | Cloud Build, build identity, Cloud Run, `actAs`, region | Request a role scoped to the lab, repeat the failed phase, and check that the revision is ready. |
| Revision fails to start | Revision-scoped system logs, secret reference and version | Check runtime IAM and startup errors. Roll back to an approved revision if already serving traffic. |
| Discovery returns wrong issuer | Active revision template and client host | Set the HTTPS issuer, confirm traffic, and rerun smoke. |
| `redirect_uri_mismatch` | Google Auth Platform → Clients | Compare the exact redirect, including `/oauth/callback`. Retry login. |
| `invalid_client` | Web client type, ID, and version reference | Review metadata privately and request an authorized correction. Keep secret values private. |
| Anonymous 401 | MCP challenge header | 401 with Bearer is expected. If missing, check IAM and whether traffic reached the app. |
| Tool 403 | Granted scope, enabled APIs, and test property role | Restore approved read access. Repeat only the test query. |
| Login required after restart | Revision, process, and state backend | Official native OAuth stores state in memory. Reauthorization may be required. |
| Refresh rejected with persistent storage | Consent type, test window, revocation, grant | Investigate Google credential validity separately from missing storage records. |

Use [Security](../../../SECURITY.md) before sharing error details.
