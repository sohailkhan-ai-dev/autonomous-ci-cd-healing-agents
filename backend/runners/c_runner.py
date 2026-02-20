from pathlib import Path
from typing import Optional
from runners.base import Runner

class CRunner(Runner):
    name = "c"

    def detect(self, repo_path: Path) -> Optional[Path]:
        # Detect Makefile or CMakeLists or any .c file
        makefiles = list(repo_path.rglob("Makefile"))
        cmake = list(repo_path.rglob("CMakeLists.txt"))
        cs = list(repo_path.rglob("*.c"))

        if makefiles:
            makefiles.sort(key=lambda p: len(p.parts))
            return makefiles[0].parent
        if cmake:
            cmake.sort(key=lambda p: len(p.parts))
            return cmake[0].parent
        if cs:
            cs.sort(key=lambda p: len(p.parts))
            return cs[0].parent
        return None

    def docker_image(self) -> str:
        return "gcc:13"

    def docker_command(self, project_root: Path) -> str:
        # If Makefile exists: make test / make / make all
        # If CMake exists: configure + build
        # Else: compile all .c quickly (best effort)
        return (
            "ls -la && "
            "(test -f Makefile && (make test || make || make all)) || "
            "(test -f CMakeLists.txt && (cmake -S . -B build && cmake --build build)) || "
            "(echo 'No Makefile/CMake. Best-effort compile:' && "
            "  sh -c \"for f in *.c; do [ -f \\\"$f\\\" ] && gcc -o a.out \\\"$f\\\" && ./a.out || true; done\" )"
        )
