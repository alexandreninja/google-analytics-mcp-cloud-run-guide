#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 1 || -z "$1" || -e "$1" || -L "$1" ]]; then
  printf 'Usage: %s NEW_DIRECTORY (must not exist)\n' "$0" >&2
  exit 2
fi

upstream=https://github.com/googleanalytics/google-analytics-mcp.git
revision=513188263ec7c0d5290fcbb868bc0523a2753c16
git clone -- "$upstream" "$1"
git -C "$1" checkout --detach "$revision"
[[ "$(git -C "$1" rev-parse HEAD)" == "$revision" ]]
printf 'Official source verified at %s\n' "$revision"
