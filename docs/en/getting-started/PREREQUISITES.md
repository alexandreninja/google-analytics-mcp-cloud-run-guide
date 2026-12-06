# Lab prerequisites

[Português](../../getting-started/PREREQUISITES.md) · [Concepts and terminal](../guides/CONCEPTS.md) · [Deployment](DEPLOY.md)

1. In the Google Cloud Console, select or request a **dedicated test project** attached to an approved billing account. Confirm the project ID and region with its owner. Budget alerts help track spending. The lab uses builds, images, secrets, and runtime.
2. Prepare a test Google account with read access to a GA4 test property. Confirm that it can consent through the lab Web OAuth client.
3. Open Cloud Shell from the Google Cloud Console, or use Bash with `git`, `gcloud`, `curl`, `jq`, and `tar`. Run `git --version`, `gcloud version`, `curl --version`, `jq --version`, and `tar --version`. Proceed when all respond. Use Cloud Shell or ask an administrator if a tool is missing.
4. In the terminal, run `git clone https://github.com/alexandreninja/google-analytics-mcp-cloud-run-guide.git`, then `cd google-analytics-mcp-cloud-run-guide`. Confirm your working directory with `pwd`.

## IAM responsibilities

| Identity | Required access |
|---|---|
| Lab administrator | Enable APIs, prepare service accounts and necessary grants, manage the OAuth client or delegate to an authorized operator. |
| Source deploy operator | `roles/run.sourceDeveloper` and `roles/serviceusage.serviceUsageConsumer` in the project, plus `roles/iam.serviceAccountUser` on the build/runtime identities being used. Secret and account setup requires its own administrative permissions. |
| Build account | `roles/run.builder` in the lab project for the documented path. Select the account explicitly through `--build-service-account`. |
| Cloud Run runtime | `roles/secretmanager.secretAccessor` on the OAuth secret only. |
| Operator who approves and grants public access | `run.services.setIamPolicy` on the service, within organizational policy. |
| MCP client's Google user | OAuth consent and read access to the Analytics test property. |

Prepare a user-managed build service account in the lab project with the form `NAME@PROJECT_ID.iam.gserviceaccount.com`. In the Console, the administrator can create it under IAM & Admin → Service Accounts and grant `roles/run.builder` on the lab project only. Verify that the build and runtime identities are different. Prefer narrowly delegated permissions and keep the institutional environment outside the lab. The official route needs no Firestore. [Source deploy and permissions](https://docs.cloud.google.com/run/docs/deploying-source-code) · [Build account](https://docs.cloud.google.com/run/docs/configuring/services/build-service-account) · [Public access](https://docs.cloud.google.com/run/docs/authenticating/public)
