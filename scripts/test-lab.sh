#!/usr/bin/env bash
set -euo pipefail

root=$(cd -- "$(dirname -- "$0")/.." && pwd)
for script in "$root"/scripts/*.sh; do bash -n "$script"; done

sandbox_dir=$(mktemp -d)
trap 'rm -f -- "$sandbox_dir/gcloud"; rmdir -- "$sandbox_dir"' EXIT
export GUIDE_STUB_CALLS="$sandbox_dir/calls"
cat > "$sandbox_dir/gcloud" <<'EOF'
#!/usr/bin/env bash
printf '%s\n' called >&2
exit 98
EOF
chmod +x "$sandbox_dir/gcloud"
export PATH="$sandbox_dir:$PATH"

bash "$root/scripts/deploy-lab.sh" plan >/dev/null
expect_failure() {
  local result
  set +e
  result=$("$@" 2>&1)
  local status=$?
  set -e
  [[ "$status" -ne 0 && "$status" -ne 98 && "$result" != *called* ]]
}
export PROJECT_ID=example-lab REGION=us-central1 SERVICE=analytics-mcp-lab
expect_failure bash "$root/scripts/deploy-lab.sh" deploy-private --confirm-project other-lab
expect_failure bash "$root/scripts/deploy-lab.sh" allow-public --confirm-project "$PROJECT_ID"
expect_failure bash "$root/scripts/deploy-lab.sh" allow-public --confirm-project "$PROJECT_ID" --confirm-public other-lab
export SOURCE_DIR="$root" CLIENT_ID=example.apps.googleusercontent.com
export SECRET_NAME=lab-placeholder SECRET_VERSION=1
export RUNTIME_SA="same-identity@$PROJECT_ID.iam.gserviceaccount.com"
export BUILD_SA="$RUNTIME_SA"
expect_failure bash "$root/scripts/deploy-lab.sh" deploy-private --confirm-project "$PROJECT_ID"
expect_failure bash "$root/scripts/deploy-lab.sh" unknown --confirm-project "$PROJECT_ID"
expect_failure bash "$root/scripts/smoke-http.sh" http://not-https.example
expect_failure bash "$root/scripts/prepare-source.sh" "$root"
printf 'Bash syntax and offline guard checks passed.\n'
