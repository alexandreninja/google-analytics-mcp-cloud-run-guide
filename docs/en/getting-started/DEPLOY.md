# Deploy the official server in a lab

[Português](../../getting-started/DEPLOY.md) · [Prerequisites](PREREQUISITES.md) · [Troubleshooting](../guides/TROUBLESHOOTING.md)

![Deployment flow: prepare source, approve lab, deploy privately, set the issuer and validate](../../assets/png/deploy.en.png)

This path pins the official Analytics MCP. It uses native in-memory OAuth, stateless HTTP, and disabled write tools. Use Cloud Shell in an authorized lab project. Run one block at a time from the guide root. Resolve failures before moving to the next checkpoint. See [validation](../VALIDATION.md) for evidence and remaining limits.

> The pinned commit reproduces the local evidence and predates the OAuth hardening merged in upstream PR #270. Use the pinned snapshot on loopback or in a restricted lab. For an internet-facing service, use an official revision that includes #270, follow its OAuth documentation, and revalidate the configuration and client before opening access. The walkthrough below was checked locally at the pinned commit. [Upstream change](https://github.com/googleanalytics/google-analytics-mcp/pull/270) · [Security policy](../../../SECURITY.md)

## 1. Prepare the local source · SOURCE

**Goal.** Download the official code into another directory. Requires Git, Bash, and internet access. Open Cloud Shell, clone this guide, and go to its root. The first command prints the plan without contacting Google Cloud. The preparation script clones the public source and checks out the pinned commit.

~~~bash
bash scripts/deploy-lab.sh plan
bash scripts/prepare-source.sh "$PWD/../analytics-mcp-official"
export SOURCE_DIR="$PWD/../analytics-mcp-official"
git -C "$SOURCE_DIR" rev-parse HEAD
~~~

**Checkpoint.** Compare HEAD to `513188263ec7c0d5290fcbb868bc0523a2753c16`. If the target exists, choose another directory and update `SOURCE_DIR`. This step provisions no resources. Continue to target selection.

## 2. Confirm target and scope · READ / SETUP

**Goal.** Verify the active account and lab project ID. The Google Cloud Console header shows the account and project. You need approved billing, a dedicated lab project, and the permissions listed in [prerequisites](PREREQUISITES.md).

~~~bash
read -rp 'Dedicated lab project ID: ' PROJECT_ID
read -rp 'Approved Cloud Run region: ' REGION
export PROJECT_ID REGION
export SERVICE=analytics-mcp-lab
export SECRET_NAME=analytics-mcp-lab-oauth
gcloud auth list --filter='status:ACTIVE'
gcloud projects describe "$PROJECT_ID" --format='value(projectId)'
~~~

**Checkpoint.** Verify the authorized account, exact project ID, and a region allowed by your organization. If the description fails, check the account, project ID, and permissions. Obtain human approval for billing, resources, and IAM, then enable the APIs:

~~~bash
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com \
  secretmanager.googleapis.com analyticsdata.googleapis.com analyticsadmin.googleapis.com \
  --project="$PROJECT_ID"
~~~

**Expected.** API activation succeeds. Stop on policy, IAM, or quota errors. Continue to OAuth setup.

## 3. Configure OAuth and identities · SETUP

**Goal.** Separate the Cloud Run runtime identity, the build identity, and the Google user granting Analytics access. In the project's Google Auth Platform, configure Branding, Audience, and Data Access. Add a **Web application** OAuth client. Use `https://www.googleapis.com/auth/analytics.readonly` and add the approved test account when the app is in Testing. Configure the callback after retrieving the service URL. In Cloud Shell, the authorized operator creates a runtime identity and a secret. Use a previously approved build service account as described in prerequisites.

~~~bash
gcloud iam service-accounts create analytics-mcp-lab --project="$PROJECT_ID"
export RUNTIME_SA="analytics-mcp-lab@$PROJECT_ID.iam.gserviceaccount.com"
read -rp 'Approved build service account email: ' BUILD_SA
read -rp 'Web OAuth client ID: ' CLIENT_ID
export BUILD_SA CLIENT_ID
(
  set +x
  read -rsp 'Web OAuth client secret: ' lab_client_secret
  printf '\n' >&2
  if [[ -z "$lab_client_secret" ]]; then
    printf 'Secret input is empty.\n' >&2
    exit 1
  fi
  printf '%s' "$lab_client_secret" |
    gcloud secrets create "$SECRET_NAME" --data-file=- --project="$PROJECT_ID"
)
gcloud secrets add-iam-policy-binding "$SECRET_NAME" --project="$PROJECT_ID" \
  --member="serviceAccount:$RUNTIME_SA" --role=roles/secretmanager.secretAccessor
gcloud secrets versions list "$SECRET_NAME" --project="$PROJECT_ID" --format='table(name,state)'
read -rp 'Enabled numeric secret version: ' SECRET_VERSION
export SECRET_VERSION
~~~

**Checkpoint.** The selected secret version is enabled, the runtime identity can access that secret, and the operator can act as the relevant identities. Secret input is hidden and passed through standard input. Use the human Google account for consent. If setup was partially completed, verify the resource and version before retrying. Google documents a seven-day refresh-token lifetime for external apps in Testing when scopes such as Analytics are requested. [Google OAuth token expiration](https://developers.google.com/identity/protocols/oauth2#expiration)

## 4. Build, deploy privately, and register the callback · PRIVATE / ISSUER

**Goal.** Submit only the tracked files from the pinned commit to Cloud Build, create a first revision protected by Cloud Run IAM, and set the issuer from its service URL. Build, storage, and execution can incur costs. Obtain approval before starting.

~~~bash
bash scripts/deploy-lab.sh deploy-private --confirm-project "$PROJECT_ID"
bash scripts/deploy-lab.sh set-issuer --confirm-project "$PROJECT_ID"
~~~

Under **Google Auth Platform → Clients**, open the lab OAuth client. Add exactly the printed HTTPS redirect, including `/oauth/callback`. Check host, path, and trailing slash.

**Checkpoint.** The revision is ready, the issuer matches the service base URL, and the callback is registered. For a failed build, inspect the Cloud Build job and build identity roles. For secret injection errors, check the version and IAM. Updating allowed redirects alone requires no Cloud Run redeploy. Continue to approved remote access.

## 5. Enable lab access and validate · PUBLIC / SMOKE / CLIENT

**Goal.** Make the HTTPS endpoint reachable for discovery and sign-in from a remote MCP client. Tool authorization remains in the app. Proceed only with organizational policy and approval for public ingress.

**Before opening access.** Skip this step if the service uses the pinned snapshot. On an official revision that includes #270, check OAuth configuration and client compatibility under restricted access before opening approved ingress.

~~~bash
bash scripts/deploy-lab.sh allow-public --confirm-project "$PROJECT_ID" --confirm-public "$SERVICE"
SERVICE_URL=$(gcloud run services describe "$SERVICE" --project="$PROJECT_ID" \
  --region="$REGION" --format='value(status.url)')
bash scripts/smoke-http.sh "$SERVICE_URL"
~~~

**HTTP checkpoint.** The script checks the discovery issuer and requires a 401 Bearer challenge with resource metadata for an anonymous request. Organization policy can deny the `allUsers` binding. In that case, keep the service private and ask the administrator. For 401 without the MCP challenge, inspect Cloud Run IAM and revision logs.

**User checkpoint.** In a client that supports remote MCP and OAuth, enter `<SERVICE_URL>/mcp`, sign in, and list tools. Use an authorized test property for a read-only query. Record only the operation, status, and time. For login errors, check issuer, callback, and audience. For a tool-level 403, check scope and property access. The standalone smoke check covers discovery and a challenge only.

## 6. Operate or close the lab · OPERATE

Follow [operations, costs, rollback, and cleanup](../guides/OPERATIONS.md). One instance reduces routing between processes. A replacement instance or revision starts with empty OAuth memory. Firestore is covered as an [experimental design](../guides/OAUTH-PERSISTENCE.md), outside this deploy path. [Official deployment instructions at the pinned commit](https://github.com/googleanalytics/google-analytics-mcp/blob/513188263ec7c0d5290fcbb868bc0523a2753c16/README.md)
