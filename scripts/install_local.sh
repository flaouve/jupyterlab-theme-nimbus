#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
JUPYTER_DIR="$HOME/.jupyter"

mkdir -p "$JUPYTER_DIR/custom"
cp "$PROJECT_DIR/style/nimbus-dark.css" "$JUPYTER_DIR/custom/custom.css"

CONFIG_FILE="$JUPYTER_DIR/jupyter_lab_config.py"
if [ ! -f "$CONFIG_FILE" ] || ! grep -q "c.LabApp.custom_css = True" "$CONFIG_FILE"; then
  printf "\n# Enable custom CSS for Nimbus Dark preview\nc.LabApp.custom_css = True\n" >> "$CONFIG_FILE"
fi

echo "Installed Nimbus Dark CSS to $JUPYTER_DIR/custom/custom.css"
echo "Hard refresh JupyterLab (Ctrl + Shift + R) to preview."
