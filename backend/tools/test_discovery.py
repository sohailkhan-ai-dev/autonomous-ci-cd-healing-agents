from pathlib import Path

def detect_project_type(repo_path: Path):
    
    if (repo_path / "requirements.txt").exists() or (repo_path / "setup.py").exists():
        return "python"

    
    if (repo_path / "package.json").exists():
        return "javascript"

    return "unknown"
