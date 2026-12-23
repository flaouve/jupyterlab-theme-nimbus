"""Nimbus Dark — Rounded, soft card-style dark theme for JupyterLab 4.x."""

__version__ = "0.1.0"


def _jupyter_labextension_paths():
    return [
        {
            "src": "labextension",
            "dest": "jupyterlab-theme-nimbus",
        }
    ]
