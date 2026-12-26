#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"

echo "==> Building Nimbus Dark extension..."
cd "$PROJECT_DIR"
uv tool run --from jupyter-builder jlpm install
uv tool run --from jupyter-builder jlpm run build:lib
uv tool run --from jupyter-builder jupyter-builder build --development True .

echo "==> Installing into uv tool JupyterLab..."
uv tool install jupyterlab \
  --with "$PROJECT_DIR" \
  --with jupyterlab-git \
  --with jupyterlab-github \
  --with jupyterlab-gitlab

# Remove legacy custom.css preview so it does not conflict with the extension
rm -f "$HOME/.jupyter/custom/custom.css"

echo "==> Done! Restart jupyter-lab and select Settings -> Theme -> Nimbus Dark."
