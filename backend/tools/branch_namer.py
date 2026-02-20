import re

def to_branch_name(team_name: str, leader_name: str) -> str:
    def clean(s: str) -> str:
        s = s.strip().upper()
        s = re.sub(r"\s+", "_", s)
        s = re.sub(r"[^A-Z0-9_]", "", s)
        return s

    team = clean(team_name)
    leader = clean(leader_name)
    return f"{team}_{leader}_AI_Fix"