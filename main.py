from fastapi import FastAPI

from api.voice import router as voice_router

app = FastAPI()
app.include_router(voice_router)


@app.get("/api/health")
def health():
    return {"ok": True}
