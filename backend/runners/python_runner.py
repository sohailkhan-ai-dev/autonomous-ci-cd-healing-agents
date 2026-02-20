from pathlib import Path
from typing import Optional
from runners.base import Runner

class PythonRunner(Runner):
    name = "python"

    def detect(self, repo_path: Path) -> Optional[Path]:
        # Common Python markers
        markers = ["requirements.txt", "pyproject.toml", "setup.py"]
        for m in markers:
            found = list(repo_path.rglob(m))
            if found:
                found.sort(key=lambda p: len(p.parts))
                return found[0].parent
        return None

    def docker_image(self) -> str:
        return "python:3.11"

    def docker_command(self, project_root: Path) -> str:
        # Try pytest if available, else unittest
        return (
            "python -V && "
            "(test -f requirements.txt && pip install -r requirements.txt || true) && "
            "(python -m pytest -q || python -m unittest discover)"
        )
