from fastapi.staticfiles import StaticFiles
from main import app

app.mount("/", StaticFiles(directory="public", html=True))
