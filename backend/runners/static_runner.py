from pathlib import Path
from typing import Optional
from runners.base import Runner

class StaticRunner(Runner):
    name = "static"

    def detect(self, repo_path: Path) -> Optional[Path]:
        # If there is an index.html anywhere, we treat it as static site.
        html = list(repo_path.rglob("index.html"))
        if not html:
            # Also treat as static if there are any .html files at all
            any_html = list(repo_path.rglob("*.html"))
            if not any_html:
                return None
            any_html.sort(key=lambda p: len(p.parts))
            return any_html[0].parent

        html.sort(key=lambda p: len(p.parts))
        return html[0].parent

    def docker_image(self) -> str:
        return "alpine:3.19"

    def docker_command(self, project_root: Path) -> str:
        # Simple sanity checks
        return "ls -la && (test -f index.html || echo 'No index.html found (ok)') && echo 'STATIC_OK'"
