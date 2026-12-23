# Nimbus Dark — JupyterLab 4.x Theme

**Nimbus Dark** is a rounded, soft card-style dark theme for JupyterLab 4.x featuring deep neutral charcoal surfaces, gentle pill controls, and calm blue focus accents.

> Status: Work in progress (`0.1.0`)

## Quick Local Preview (CSS only)

```bash
bash scripts/install_local.sh
```

Then restart JupyterLab or hard-refresh your browser (`Ctrl + Shift + R`).

## Structure

- `style/nimbus-dark.css` — Main theme stylesheet (`--nimbus-*` design tokens)
- `style/index.css` — Extension stylesheet entry point
- `src/index.ts` — JupyterLab 4 `IThemeManager` plugin registration
- `scripts/install_local.sh` — Copies CSS to `~/.jupyter/custom/custom.css` for rapid iteration
- `package.json` / `pyproject.toml` — Ready for packaging as a prebuilt JupyterLab theme extension

## Publishing Later

1. Build the labextension with `jlpm install && jlpm run build`.
2. Package with `uv build` (or `python -m build`).
3. Publish to PyPI / npm.

## License

MIT
