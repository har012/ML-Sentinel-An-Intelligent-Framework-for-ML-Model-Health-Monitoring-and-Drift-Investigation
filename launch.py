"""Start the complete local application using the bundled model and dashboard."""

import argparse
import importlib.metadata as metadata
import os
from pathlib import Path
import shutil
import subprocess
import sys
import threading
import time
import urllib.request
import venv
import webbrowser

ROOT = Path(__file__).resolve().parent
FRONTEND = ROOT / "frontend"


def has_requirements():
    for line in (ROOT / "requirements.txt").read_text().splitlines():
        name, expected = line.split("==")
        try:
            if metadata.version(name) != expected:
                return False
        except metadata.PackageNotFoundError:
            return False
    return True


def bootstrap():
    if has_requirements():
        return
    env = ROOT / ".venv"
    interpreter = env / ("Scripts/python.exe" if os.name == "nt" else "bin/python")
    if not interpreter.exists():
        venv.EnvBuilder(with_pip=True).create(env)
    subprocess.run(
        [str(interpreter), "-m", "pip", "install", "-r", str(ROOT / "requirements.txt")],
        env={**os.environ, "PIP_USER": "false"},
        check=True,
    )
    if Path(sys.prefix).resolve() != env.resolve():
        raise SystemExit(
            subprocess.call([str(interpreter), str(Path(__file__).resolve()), *sys.argv[1:]])
        )


def build_frontend(force):
    index = FRONTEND / "dist/index.html"
    if index.is_file() and not force:
        return
    npm = shutil.which("npm.cmd" if os.name == "nt" else "npm")
    if not npm:
        raise SystemExit(
            "Install Node.js with npm to rebuild the dashboard after changing its source."
        )
    lock = FRONTEND / "node_modules/.package-lock.json"
    if not lock.exists() or lock.stat().st_mtime < (FRONTEND / "package-lock.json").stat().st_mtime:
        subprocess.run([npm, "ci"], cwd=FRONTEND, check=True)
    subprocess.run([npm, "run", "build"], cwd=FRONTEND, check=True)


def open_when_ready(url):
    for _ in range(60):
        try:
            with urllib.request.urlopen(url + "/api/model", timeout=1):
                webbrowser.open(url)
                return
        except OSError:
            time.sleep(0.5)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", default=8765, type=int)
    parser.add_argument("--train", action="store_true", help="Retrain the model before serving.")
    parser.add_argument(
        "--rebuild", action="store_true", help="Rebuild the frontend before serving."
    )
    parser.add_argument(
        "--open",
        action=argparse.BooleanOptionalAction,
        default=False,
        help="Open the dashboard in the default browser.",
    )
    args = parser.parse_args()
    if not (3, 10) <= sys.version_info[:2] <= (3, 12):
        raise SystemExit("Use Python 3.10–3.12. Python 3.11 is the tested runtime.")
    bootstrap()
    if args.train or not (ROOT / "artifacts/model.joblib").exists():
        from sentinel.train import train

        train()
    build_frontend(args.rebuild)
    import uvicorn

    url = f"http://127.0.0.1:{args.port}"
    print(f"ML Sentinel is starting at {url}", flush=True)
    if args.open:
        threading.Thread(target=open_when_ready, args=(url,), daemon=True).start()
    uvicorn.run("sentinel.api:app", host="127.0.0.1", port=args.port)


if __name__ == "__main__":
    main()
