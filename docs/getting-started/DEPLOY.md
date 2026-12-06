# Implantação / Deployment — official server

This lab pins the reviewed upstream revision. It does not install the experimental Firestore adaptation. Commands are a proposed walkthrough, not a newly executed end-to-end test.

## 1. Project and source

```bash
gcloud auth list
read -rp "Lab project ID: " PROJECT_ID
gcloud config set project "$PROJECT_ID"
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com secretmanager.googleapis.com analyticsdata.googleapis.com analyticsadmin.googleapis.com
git clone https://github.com/googleanalytics/google-analytics-mcp.git
cd google-analytics-mcp
git checkout --detach 513188263ec7c0d5290fcbb868bc0523a2753c16
git rev-parse HEAD
```

Checkpoint: verify the account, project and pinned commit. Inspect the official README and Dockerfile.

## 2. OAuth and identity

In Google Auth Platform, configure the consent screen, authorized test users if applicable, and a Web application OAuth client. Use Analytics read-only access. Obtain the client ID and secret. Configure the exact callback after deployment. Never paste secrets into chat or source control.

Create a dedicated runtime identity, then inject the client secret using Secret Manager. The deploying account must be allowed to act as that identity.

```bash
gcloud iam service-accounts create analytics-mcp-lab
SA="analytics-mcp-lab@$PROJECT_ID.iam.gserviceaccount.com"
read -rp "OAuth client ID: " CLIENT_ID
read -rsp "OAuth client secret: " CLIENT_SECRET; echo
printf '%s' "$CLIENT_SECRET" | gcloud secrets create analytics-mcp-lab-oauth --data-file=-
unset CLIENT_SECRET
gcloud secrets add-iam-policy-binding analytics-mcp-lab-oauth --member="serviceAccount:$SA" --role=roles/secretmanager.secretAccessor
```

Checkpoint: the secret exists and only authorized identities can access it. Do not print its value.

## 3. Deploy

```bash
REGION=us-central1
gcloud run deploy analytics-mcp-lab --source . --region "$REGION" --service-account "$SA" --allow-unauthenticated --max-instances 1 --set-env-vars "ANALYTICS_MCP_OAUTH=true,ANALYTICS_MCP_ALLOW_WRITE=false,GOOGLE_OAUTH_CLIENT_ID=$CLIENT_ID" --set-secrets "GOOGLE_OAUTH_CLIENT_SECRET=analytics-mcp-lab-oauth:1"
SERVICE_URL=$(gcloud run services describe analytics-mcp-lab --region "$REGION" --format='value(status.url)')
gcloud run services update analytics-mcp-lab --region "$REGION" --update-env-vars "ANALYTICS_MCP_ISSUER_URL=$SERVICE_URL"
printf '%s/oauth/callback\n' "$SERVICE_URL"
```

The public Cloud Run endpoint is required for this documented native OAuth route; application-level OAuth must still protect tools. Review organizational public-ingress policy. Do not enable write tools. Build identity permissions may require administrator assistance.

## 4. Callback and client

Add the printed HTTPS callback to the OAuth web client's authorized redirect URIs. Connect a compatible remote MCP client to the service URL with /mcp. Complete Google sign-in and consent. Confirm tool listing and a read-only account/property query. Verify unauthorized tool requests are rejected. Do not share real Analytics data in screenshots.

## 5. Limits

One instance does not make process memory durable. Restarts may require authorization again. For the experimental design see [OAuth persistence](../guides/OAUTH-PERSISTENCE.md). See [cleanup](../guides/OPERATIONS.md).

Official reference: https://github.com/googleanalytics/google-analytics-mcp/blob/513188263ec7c0d5290fcbb868bc0523a2753c16/README.md
