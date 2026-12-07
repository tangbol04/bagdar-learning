#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1 || ! command -v npx >/dev/null 2>&1; then
  printf '%s\n' '这台 Mac 还没有 Node.js / npm。安装 Node.js 22 或最新版 LTS，再从终端重新运行。' >&2
  exit 1
fi
exec node deploy.mjs
