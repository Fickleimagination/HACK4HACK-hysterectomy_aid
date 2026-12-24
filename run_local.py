"""Serves the pages and the API together: on a laptop, and on Render. Vercel uses main.py and serves public/ itself."""
from fastapi.staticfiles import StaticFiles
from main import app


class Pages(StaticFiles):
    """The same cache rule as Vercel: the phone always asks if a file changed, so it never mixes two versions."""

    def file_response(self, *args, **kwargs):
        response = super().file_response(*args, **kwargs)
        response.headers["Cache-Control"] = "public, max-age=0, must-revalidate"
        return response


app.mount("/", Pages(directory="public", html=True))
