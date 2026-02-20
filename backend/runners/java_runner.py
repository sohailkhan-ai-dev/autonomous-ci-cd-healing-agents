from pathlib import Path
from typing import Optional
from runners.base import Runner

class JavaRunner(Runner):
    name = "java"

    def detect(self, repo_path: Path) -> Optional[Path]:
        poms = list(repo_path.rglob("pom.xml"))
        grads = list(repo_path.rglob("build.gradle")) + list(repo_path.rglob("build.gradle.kts"))
        if poms:
            poms.sort(key=lambda p: len(p.parts))
            return poms[0].parent
        if grads:
            grads.sort(key=lambda p: len(p.parts))
            return grads[0].parent
        return None

    def docker_image(self) -> str:
        return "maven:3.9-eclipse-temurin-17"

    def docker_command(self, project_root: Path) -> str:
        return (
            "ls -la && "
            "(test -f pom.xml && mvn -q test) || "
            "(test -f gradlew && chmod +x gradlew && ./gradlew test) || "
            "(echo 'No pom.xml/gradlew found' && exit 1)"
        )
