import subprocess
from pathlib import Path
from runners.base import RunResult, Runner

def run_in_docker(runner: Runner, project_root: Path) -> RunResult:
    image = runner.docker_image()
    cmd_str = runner.docker_command(project_root)

    cmd = [
        "docker", "run", "--rm",
        "-v", f"{project_root}:/app",
        "-w", "/app",
        image,
        "sh", "-c", cmd_str
    ]

    res = subprocess.run(cmd, capture_output=True, text=True)

    return RunResult(
        returncode=res.returncode,
        stdout=res.stdout,
        stderr=res.stderr,
        project_type=runner.name,
        project_root=str(project_root),
        command=cmd_str,
        image=image
    )
