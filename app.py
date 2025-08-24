from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response, FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from rembg import remove, new_session
import os

session = new_session("u2net")
app = FastAPI(title="Background Remover (U2Net + rembg)")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/assets", StaticFiles(directory="public"), name="assets")

@app.get("/")
def index():
    return FileResponse("public/index.html")

@app.get("/health")
def health():
    return JSONResponse({"status": "ok"})

@app.post("/api/removebg")
async def remove_bg(image_file: UploadFile = File(...)):
    data = await image_file.read()
    out = remove(data, session=session)
    headers = {"Content-Disposition": f'inline; filename="{os.path.splitext(image_file.filename or "image")[0]}_no_bg.png"'}
    return Response(content=out, media_type="image/png", headers=headers)

if __name__ == "__main__":
    import uvicorn
    PORT = int(os.environ.get("PORT", "8000"))
    uvicorn.run("app:app", host="0.0.0.0", port=PORT, reload=True)
