import re
from typing import Tuple

def classify_bug(stdout: str, stderr: str) -> Tuple[str, str]:
    """
    Returns (bug_type, short_summary)
    """
    text = (stderr or "") + "\n" + (stdout or "")
    t = text.lower()

    
    if "fatal: unable to access" in t and "403" in t:
        return ("GIT_PERMISSION_403", "No permission to push to remote (use fork or add collaborator).")
    if "authentication failed" in t or "could not read username" in t:
        return ("GIT_AUTH_FAILED", "Git authentication failed (needs token/credentials).")

    
    if "docker" in t and ("not recognized" in t or "cannot connect" in t or "is the docker daemon running" in t):
        return ("DOCKER_NOT_RUNNING", "Docker is not installed/running.")

    
    if "winerror 32" in t:
        return ("WINDOWS_FILE_LOCK", "Windows locked files in workspace (Defender/OneDrive/parallel run).")
    if "winerror 5" in t:
        return ("WINDOWS_ACCESS_DENIED", "Access denied (permissions/OneDrive/Defender).")

    
    if "modulenotfounderror" in t:
        m = re.search(r"no module named '([^']+)'", text, re.IGNORECASE)
        mod = m.group(1) if m else "unknown"
        return ("PYTHON_MISSING_MODULE", f"Python missing module: {mod}")
    if "syntaxerror" in t:
        return ("PYTHON_SYNTAX_ERROR", "Python syntax error.")
    if "indentationerror" in t:
        return ("PYTHON_INDENTATION_ERROR", "Python indentation error.")

    
    if "cannot find module" in t:
        return ("NODE_MISSING_MODULE", "Node dependency missing (npm install / lockfile issue).")
    if "failed to resolve import" in t:
        return ("VITE_IMPORT_RESOLUTION", "Vite cannot resolve import (missing dependency or wrong path).")

    
    if "there are test failures" in t or "build failure" in t:
        return ("JAVA_BUILD_OR_TEST_FAIL", "Maven/Gradle build or test failure.")
    if "could not resolve dependencies" in t:
        return ("JAVA_DEPENDENCY_FAIL", "Java dependency resolution failed.")

    
    if "error:" in t and ("gcc" in t or ".c" in t):
        return ("C_COMPILE_ERROR", "C compilation error (gcc).")
    if "undefined reference" in t:
        return ("C_LINKER_ERROR", "C linker error (undefined reference).")

    
    if "error" in t or "failed" in t:
        return ("UNKNOWN_FAILURE", "Build/test failed (check logs).")

    return ("NO_ERROR", "No failure detected.")
