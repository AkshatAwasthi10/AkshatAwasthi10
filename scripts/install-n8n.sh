#!/usr/bin/env bash
# Reinstall n8n (https://github.com/n8n-io/n8n) from the official npm package.
set -euo pipefail
command -v node >/dev/null || { echo "Node.js 20+ is required" >&2; exit 1; }
npm install -g n8n
n8n --version
echo "Start with: n8n start   (UI at http://localhost:5678)"
