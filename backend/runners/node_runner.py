from pathlib import Path
from typing import Optional
from runners.base import Runner

class NodeRunner(Runner):
    name = "javascript"

    def detect(self, repo_path: Path) -> Optional[Path]:
        # package.json anywhere => JS project
        pkgs = list(repo_path.rglob("package.json"))
        if not pkgs:
            return None
        pkgs.sort(key=lambda p: len(p.parts))
        return pkgs[0].parent

    def docker_image(self) -> str:
        return "node:18"

    def docker_command(self, project_root: Path) -> str:
        # Many repos don’t have "test" script; fallback options:
        return "npm install && (npm test || npm run test || npm run build || npm run lint || node -v)"
