from fastapi import FastAPI

from api.paper import router as paper_router
from api.voice import router as voice_router

app = FastAPI()
app.include_router(voice_router)
app.include_router(paper_router)


@app.get("/api/health")
def health():
    return {"ok": True}
