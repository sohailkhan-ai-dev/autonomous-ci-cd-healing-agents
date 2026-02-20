import os
import shutil
import stat
import time
import uuid
from pathlib import Path
from git import Repo
from tools.branch_namer import to_branch_name

BASE_WORKSPACE = Path(r"C:\_agent_workspace")

def _force_delete(func, path, exc_info):
    try:
        os.chmod(path, stat.S_IWRITE)
        func(path)
    except Exception:
        raise

def _safe_rmtree(path: Path, retries: int = 8):
    for i in range(retries):
        try:
            if path.exists():
                shutil.rmtree(path, onerror=_force_delete)
            return
        except PermissionError:
            time.sleep(0.25 * (i + 1))
    if path.exists():
        shutil.rmtree(path, onerror=_force_delete)

def new_run_dir() -> Path:
    BASE_WORKSPACE.mkdir(parents=True, exist_ok=True)
    rid = str(uuid.uuid4())[:8]
    run_dir = BASE_WORKSPACE / f"run_{rid}"
    return run_dir

def clone_repository(repo_url: str):
    run_dir = new_run_dir()
    _safe_rmtree(run_dir)
    run_dir.mkdir(parents=True, exist_ok=True)

    print(f"Cloning into: {run_dir}")
    repo = Repo.clone_from(repo_url, run_dir)
    return repo, run_dir

def create_branch(repo: Repo, team_name: str, leader_name: str) -> str:
    branch_name = to_branch_name(team_name, leader_name)
    new_branch = repo.create_head(branch_name)
    new_branch.checkout()
    return branch_name

def make_dummy_change(repo_path: Path):
    p = repo_path / "AI_AGENT_TOUCH.txt"
    p.write_text("This commit was made by Autonomous CI/CD Healing Agent.\n", encoding="utf-8")

def commit_and_push(repo: Repo, branch_name: str) -> str:
    repo.git.add(A=True)
    msg = "[AI-AGENT] Initial automated fix commit"
    repo.index.commit(msg)

    try:
        origin = repo.remote(name="origin")
        origin.push(branch_name)
    except Exception as e:
        raise RuntimeError(
            "Push failed (403/permission). Use a repo you own OR use your fork URL."
        ) from e

    return msg
