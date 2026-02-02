from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="EdTech AI Service")


class InferRequest(BaseModel):
    input: str


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/infer")
def infer(req: InferRequest):
    # placeholder inference — replace with real model calls
    return {"input": req.input, "prediction": f"echo: {req.input}"}
