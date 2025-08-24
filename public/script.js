const API_BASE = ""; // e.g., "https://your-backend.onrender.com" if hosting frontend separately
const form = document.getElementById("form");
const fileInput = document.getElementById("file");
const statusEl = document.getElementById("status");
const preview = document.getElementById("preview");
const output = document.getElementById("output");
const results = document.getElementById("results");
const dl = document.getElementById("download");
document.getElementById("year").textContent = new Date().getFullYear();

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!fileInput.files.length) return;
  const f = fileInput.files[0];

  preview.src = URL.createObjectURL(f);
  results.classList.remove("hidden");

  const fd = new FormData();
  fd.append("image_file", f);
  statusEl.textContent = "Processing… (first run may take ~10–20s while the model loads)";
  form.querySelector("button").disabled = true;

  try {
    const res = await fetch(`${API_BASE}/api/removebg`, { method: "POST", body: fd });
    if (!res.ok) throw new Error(`Server error: ${res.status}`);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    output.src = url;
    dl.href = url;
    dl.download = `${(f.name || "image").replace(/\.[^.]+$/, "")}_no_bg.png`;
    statusEl.textContent = "Done ✔";
  } catch (err) {
    console.error(err);
    statusEl.textContent = "Failed: " + err.message;
  } finally {
    form.querySelector("button").disabled = false;
  }
});
document.getElementById("menuToggle")?.addEventListener("click", () => {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  nav.classList.toggle("open");
});
const dm = document.createElement('button');
dm.textContent = '🌙';
dm.className = 'theme-toggle';
dm.onclick = () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
};
document.querySelector('.header-inner')?.appendChild(dm);
