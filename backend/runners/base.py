from __future__ import annotations
from dataclasses import dataclass
from pathlib import Path
from typing import Optional, List, Tuple

@dataclass
class RunResult:
    returncode: int
    stdout: str
    stderr: str
    project_type: str
    project_root: str
    command: str
    image: str

class Runner:
    name: str = "unknown"

    def detect(self, repo_path: Path) -> Optional[Path]:
        """Return project root Path if this runner applies, else None."""
        raise NotImplementedError

    def docker_image(self) -> str:
        raise NotImplementedError

    def docker_command(self, project_root: Path) -> str:
        """Return shell command to run in container."""
        raise NotImplementedError
