#!/usr/bin/env bash
set -euo pipefail

mode=${1:-}
if [[ "$mode" == "plan" && $# -eq 1 ]]; then
  printf '%s\n' \
    '1. Prepare and verify the pinned official source.' \
    '2. Approve lab scope, IAM, budget and OAuth client/secret setup.' \
    '3. Run deploy-private (Cloud Build and Cloud Run).' \
    '4. Run set-issuer, then register the exact HTTPS callback in Google Auth Platform.' \
    '5. Approve public lab ingress, run allow-public, then smoke-http.' \
    '6. Validate through a remote client and review costs.'
  exit 0
fi

: "${PROJECT_ID:?Set PROJECT_ID to the dedicated lab project}"
: "${REGION:?Set REGION}"
: "${SERVICE:?Set SERVICE to the dedicated Cloud Run lab service}"
if [[ $# -lt 3 || "$2" != "--confirm-project" || "$3" != "$PROJECT_ID" ||
      ! "$PROJECT_ID" =~ ^[a-z][a-z0-9-]+[a-z0-9]$ ||
      ! "$REGION" =~ ^[a-z]+-[a-z0-9]+[0-9]$ ||
      ! "$SERVICE" =~ ^[a-z][a-z0-9-]*-lab$ ]]; then
  printf 'Usage: %s plan | {deploy-private|set-issuer} --confirm-project PROJECT_ID | allow-public --confirm-project PROJECT_ID --confirm-public SERVICE\n' "$0" >&2
  exit 2
fi

if [[ "$mode" == "allow-public" ]]; then
  if [[ $# -ne 5 || "$4" != "--confirm-public" || "$5" != "$SERVICE" ]]; then
    printf 'Public invocation requires --confirm-public SERVICE for this lab.\n' >&2
    exit 2
  fi
elif [[ $# -ne 3 ]]; then
  printf 'Unexpected stage arguments.\n' >&2
  exit 2
fi

require_guide_service() {
  local label
  label=$(gcloud run services describe "$SERVICE" --project="$PROJECT_ID" \
    --region="$REGION" --format=json | jq -r '.metadata.labels["analytics-mcp-guide"] // empty')
  if [[ "$label" != "lab-v1" ]]; then
    printf 'This service lacks the lab label applied by deploy-private. Inspect the target.\n' >&2
    return 1
  fi
}

service_url() {
  local result
  result=$(gcloud run services describe "$SERVICE" --project="$PROJECT_ID" \
    --region="$REGION" --format='value(status.url)')
  if [[ ! "$result" =~ ^https://[a-zA-Z0-9.-]+$ ]]; then
    printf 'Cloud Run service URL is missing or invalid.\n' >&2
    return 1
  fi
  printf '%s\n' "$result"
}

case "$mode" in
  deploy-private)
    : "${SOURCE_DIR:?Set SOURCE_DIR to the separate official checkout}"
    : "${CLIENT_ID:?Set CLIENT_ID to the Web OAuth client ID}"
    : "${SECRET_NAME:?Set SECRET_NAME to the existing Secret Manager name}"
    : "${SECRET_VERSION:?Set SECRET_VERSION to a numeric version}"
    : "${RUNTIME_SA:?Set RUNTIME_SA to the dedicated runtime service account}"
    : "${BUILD_SA:?Set BUILD_SA to the approved Cloud Build service account}"
    revision=513188263ec7c0d5290fcbb868bc0523a2753c16
    [[ "$SECRET_VERSION" =~ ^[1-9][0-9]*$ ]]
    [[ "$SECRET_NAME" =~ ^[a-zA-Z0-9_-]+$ ]]
    [[ "$CLIENT_ID" =~ ^[a-zA-Z0-9_-]+\.apps\.googleusercontent\.com$ ]]
    [[ "$RUNTIME_SA" == *"@$PROJECT_ID.iam.gserviceaccount.com" ]]
    [[ "$BUILD_SA" == *"@$PROJECT_ID.iam.gserviceaccount.com" ]]
    if [[ "$RUNTIME_SA" == "$BUILD_SA" ]]; then
      printf 'Build and runtime must use separate service accounts.\n' >&2
      exit 2
    fi
    if [[ "$(git -C "$SOURCE_DIR" rev-parse HEAD)" != "$revision" ||
          -n "$(git --no-optional-locks -C "$SOURCE_DIR" status --porcelain --untracked-files=all)" ]]; then
      printf 'Expected a clean checkout at %s\n' "$revision" >&2
      exit 1
    fi
    existing=$(gcloud run services list --project="$PROJECT_ID" --region="$REGION" \
      --filter="metadata.name=$SERVICE" --format='value(metadata.name)')
    if [[ -n "$existing" ]]; then
      printf 'Expected a new lab service. Inspect the existing service before proceeding.\n' >&2
      exit 1
    fi
    clean_source=$(mktemp -d)
    trap 'rm -rf -- "$clean_source"' EXIT
    git -C "$SOURCE_DIR" archive "$revision" | tar -x -C "$clean_source"
    gcloud run deploy "$SERVICE" --project="$PROJECT_ID" --region="$REGION" \
      --source="$clean_source" --service-account="$RUNTIME_SA" \
      --build-service-account="projects/$PROJECT_ID/serviceAccounts/$BUILD_SA" \
      --no-allow-unauthenticated --max-instances=1 --labels=analytics-mcp-guide=lab-v1 \
      --set-env-vars="ANALYTICS_MCP_OAUTH=true,ANALYTICS_MCP_STATELESS_HTTP=true,ANALYTICS_MCP_ALLOW_WRITE=false,GOOGLE_OAUTH_CLIENT_ID=$CLIENT_ID" \
      --set-secrets="GOOGLE_OAUTH_CLIENT_SECRET=$SECRET_NAME:$SECRET_VERSION"
    service_url
    ;;
  set-issuer)
    require_guide_service
    issuer=$(service_url)
    gcloud run services update "$SERVICE" --project="$PROJECT_ID" --region="$REGION" \
      --update-env-vars="ANALYTICS_MCP_ISSUER_URL=$issuer"
    printf 'Authorize this exact redirect URI in Google Auth Platform: %s/oauth/callback\n' "$issuer"
    ;;
  allow-public)
    require_guide_service
    issuer=$(service_url)
    gcloud run services describe "$SERVICE" --project="$PROJECT_ID" --region="$REGION" --format=json |
      jq -e --arg issuer "$issuer" '
        .spec.template.spec.containers[0].env as $env |
        any($env[]; .name == "ANALYTICS_MCP_ISSUER_URL" and .value == $issuer) and
        any($env[]; .name == "ANALYTICS_MCP_OAUTH" and .value == "true") and
        any($env[]; .name == "ANALYTICS_MCP_ALLOW_WRITE" and .value == "false")
      ' >/dev/null
    gcloud run services add-iam-policy-binding "$SERVICE" --project="$PROJECT_ID" --region="$REGION" \
      --member=allUsers --role=roles/run.invoker
    ;;
  *)
    printf 'Unknown stage: %s\n' "$mode" >&2
    exit 2
    ;;
esac
