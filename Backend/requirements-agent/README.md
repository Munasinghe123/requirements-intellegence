# ReqIntel — Requirements Agent Service

Pure Requirements Intelligence FastAPI + LangGraph service organized by capability so each domain module can evolve cleanly into a specialized sub-agent or tool:

```text
Backend/requirements-agent/
├── main.py               # FastAPI app entrypoint
├── core/                 # Shared infra: db, llm, file storage, meetings persistence
├── modules/
│   ├── ingestion/        # Audio (transcribe, diarize, align, speakers, clean) & Docs (read, validate)
│   ├── extraction/       # 4-stage extraction pipeline + defect analysis
│   ├── hitl/             # Client view, change analysis, targeted Q&A, reconciliation
│   └── refinement/       # Feedback-driven refinement & approval finalization
├── graph/                # LangGraph state, router, workflow, and modular nodes/
└── api/                  # Thin FastAPI routers
```

Authentication lives in [`auth-service`](../auth-service) (`8002`), workspace/LiveKit plumbing lives in [`core-service`](../core-service) (`8003`), and real-time notifications/SSE live in [`notification-service`](../notification-service) (`8004`).

## Run locally

```bash
cd Backend/requirements-agent
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8001 --reload
```
