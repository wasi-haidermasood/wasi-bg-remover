# Own Background Remover (No API Key)
Runs your own open‑source background remover using **U2Net** through **rembg** with a FastAPI server and a simple frontend.

## 1) Run locally on Windows
1. Install **Python 3.10+** from https://www.python.org/downloads/ (check "Add Python to PATH").
2. Open **PowerShell** in this folder and run:
   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   pip install --upgrade pip
   pip install -r requirements.txt
   python app.py
   ```
3. Visit http://localhost:8000 in your browser.

> First request downloads the U2Net model (one‑time) and may take ~10–20s. Next requests are fast.

## 2) Deploy backend to Render (free)
- Create a GitHub repo with these files.
- On Render: **New → Web Service**
  - Runtime: **Python**
  - Build Command: `pip install -r requirements.txt`
  - Start Command: `uvicorn app:app --host 0.0.0.0 --port $PORT`
- Deploy. You’ll get a URL like `https://your-app.onrender.com`

## 3) Deploy frontend
- Frontend is inside `/public`. You have two choices:
  A) **Let FastAPI serve it** (already works locally and on Render).
  B) **Host static site** on GitHub Pages/Netlify and set `API_BASE` in `public/script.js` to your backend URL.

## 4) AdSense
- After approval, paste your AdSense code before `</body>` in `public/index.html` and add an `/ads.txt` at your domain root.
