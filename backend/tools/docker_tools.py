import subprocess
from pathlib import Path

def run_tests(repo_path: Path, project_type: str):

    if project_type == "python":
        cmd = [
            "docker", "run", "--rm",
            "-v", f"{repo_path}:/app",
            "-w", "/app",
            "python:3.10",
            "bash", "-c",
            "pip install -r requirements.txt && pytest"
        ]

    elif project_type == "javascript":
        cmd = [
            "docker", "run", "--rm",
            "-v", f"{repo_path}:/app",
            "-w", "/app",
            "node:18",
            "bash", "-c",
            "npm install && npm test"
        ]

    else:
        raise Exception("Unsupported project type")

    result = subprocess.run(cmd, capture_output=True, text=True)

    return {
        "returncode": result.returncode,
        "stdout": result.stdout,
        "stderr": result.stderr
    }
