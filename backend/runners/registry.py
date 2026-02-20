from pathlib import Path
from typing import List, Tuple
from runners.base import Runner

from runners.node_runner import NodeRunner
from runners.python_runner import PythonRunner
from runners.java_runner import JavaRunner
from runners.c_runner import CRunner
from runners.static_runner import StaticRunner

ALL_RUNNERS: List[Runner] = [
    # Order matters: more specific first
    NodeRunner(),
    PythonRunner(),
    JavaRunner(),
    CRunner(),
    StaticRunner(),  # fallback for HTML/CSS/static
]

def pick_runner(repo_path: Path) -> Tuple[Runner, Path]:
    for r in ALL_RUNNERS:
        root = r.detect(repo_path)
        if root is not None:
            return r, root
    # If nothing matches, treat as static (best effort)
    s = StaticRunner()
    return s, repo_path
