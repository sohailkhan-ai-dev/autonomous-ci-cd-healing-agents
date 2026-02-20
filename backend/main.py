

import threading
import uuid
from typing import Dict, Any, Optional

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field


from agent_runner import run_agent

app = FastAPI(title="Autonomous CI/CD Healing Agent")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"status": "ok", "message": "Backend is running. Go to /docs"}


class RunRequest(BaseModel):
    repo_url: str = Field(..., min_length=5)
    team_name: str = Field(..., min_length=1)
    team_leader: str = Field(..., min_length=1)
    retry_limit: int = Field(5, ge=1, le=10)

class RunState(BaseModel):
    run_id: str
    state: str  
    result: Optional[Dict[str, Any]] = None
    error: Optional[str] = None

RUNS: Dict[str, RunState] = {}

def _worker(run_id: str, payload: RunRequest):
    try:
        result = run_agent(
            repo_url=payload.repo_url,
            team_name=payload.team_name,
            team_leader=payload.team_leader,
            retry_limit=payload.retry_limit,
        )
        RUNS[run_id] = RunState(run_id=run_id, state="DONE", result=result)
    except Exception as e:
        RUNS[run_id] = RunState(run_id=run_id, state="FAILED", error=str(e))

@app.post("/run-agent")
def start_run(payload: RunRequest):
    run_id = str(uuid.uuid4())
    RUNS[run_id] = RunState(run_id=run_id, state="RUNNING")

    t = threading.Thread(target=_worker, args=(run_id, payload), daemon=True)
    t.start()

    return {"run_id": run_id}

@app.get("/runs/{run_id}", response_model=RunState)
def get_run(run_id: str):
    if run_id not in RUNS:
        raise HTTPException(status_code=404, detail="run_id not found")
    return RUNS[run_id]

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For hackathon demo
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
