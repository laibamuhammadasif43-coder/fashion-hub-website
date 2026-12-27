// =====================================================
// tryon.js  |  Owner: Member 4
// Virtual try-on studio (photo upload, garment list, preview)
// =====================================================

const garmentSelect = document.getElementById("garmentSelect");

// Only Women and Men items are offered for try-on
garmentSelect.innerHTML = products
  .filter(p => ["Women", "Men"].includes(p.category))
  .map(p => `<option value="${p.id}">${safe(p.name)} — ${money(p.price)}</option>`)
  .join("");

// Show the selected garment in the right-hand preview box
function showGarment() {
  const p = products.find(x => x.id === +garmentSelect.value);
  document.getElementById("garmentPreview").innerHTML =
    `<img referrerpolicy="no-referrer" src="${p.image}" alt="${safe(p.name)}"><span class="hint">${safe(p.name)}</span>`;
}
garmentSelect.addEventListener("change", showGarment);
showGarment();

// Photo upload: accept images only and show a preview
let photoUrl = "";
document.getElementById("userPhoto").addEventListener("change", e => {
  const f = e.target.files[0];
  if (!f) return;

  if (!f.type.startsWith("image/")) {
    toast("Please choose an image file.");
    return;
  }

  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = URL.createObjectURL(f);
  document.getElementById("photoPreview").innerHTML = `<img src="${photoUrl}" alt="Your uploaded photo">`;
  document.getElementById("tryStatus").textContent = "Photo ready. Choose Create try-on preview.";
});

// "Create try-on preview" button
document.getElementById("tryOnBtn").addEventListener("click", async () => {
  const f = document.getElementById("userPhoto").files[0];
  const p = products.find(x => x.id === +garmentSelect.value);
  const status = document.getElementById("tryStatus");

  if (!f) {
    status.textContent = "Please upload your photo first.";
    return;
  }

  status.textContent = "Preparing preview…";

  /* Production integration: POST FormData(photo, productId) to your backend /api/try-on.
     Never put provider API keys here. */

  status.textContent = `Preview ready: ${p.name} is selected beside your photo. This is a visual selection preview, not AI-generated garment fitting. Connect POST /api/try-on on your backend for realistic virtual try-on.`;
});
