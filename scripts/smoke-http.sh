#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 1 || ! "$1" =~ ^https://[a-zA-Z0-9.-]+/?$ ]]; then
  printf 'Usage: %s https://SERVICE_HOST\n' "$0" >&2
  exit 2
fi

uri=$1
uri=${uri%/}
headers=$(mktemp)
trap 'rm -f -- "$headers"' EXIT

curl --silent --show-error --fail --max-time 20 \
  "$uri/.well-known/oauth-authorization-server" |
  jq -e --arg issuer "$uri" '(.issuer | strings | sub("/$"; "")) == $issuer' >/dev/null
printf 'Discovery: issuer matches\n'

status=$(curl --silent --show-error --max-time 20 --output /dev/null \
  --dump-header "$headers" --write-out '%{http_code}' --request POST \
  --header 'Accept: application/json, text/event-stream' \
  --header 'Content-Type: application/json' \
  --data '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' "$uri/mcp")
if [[ "$status" != 401 ]] ||
   ! grep -Eiq '^www-authenticate:[[:space:]]*Bearer[[:space:]].*resource_metadata=' "$headers"; then
  printf 'MCP: expected a 401 Bearer challenge with resource metadata; got HTTP %s\n' "$status" >&2
  exit 1
fi
printf 'MCP: anonymous tool request rejected with a 401 Bearer challenge\n'
