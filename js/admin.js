// admin.js | Owner: Member 4 | Demo admin dashboard and the footer information pages
const hidden = new Set(JSON.parse(localStorage.getItem("fh_hidden") || "[]"));
products.forEach(p => { p.active = !hidden.has(p.id); });   // hidden products are not shown in the shop

function openAdmin() {
  const by = s => orders.filter(o => o.status === s).length;
  const sales = orders.filter(o => o.status !== "Cancelled").reduce((n, o) => n + o.total, 0);
  openPanel(`<h3>Admin dashboard <span class="hint">(demo)</span></h3>
    <div class="stats"><div><b>${orders.length}</b>Orders</div><div><b>${money(sales)}</b>Sales</div><div><b>${by("Placed")}</b>New orders</div><div><b>${by("Delivered")}</b>Delivered</div></div>
    <h4>Orders</h4>${orders.length ? `<div class="tbl"><table><tr><th>No</th><th>Customer</th><th>Total</th><th>Status</th></tr>${orders.map(o =>
      `<tr><td>${o.no}</td><td>${safe(o.ship.name)}</td><td>${money(o.total)}</td><td><select data-status="${o.no}">${STATUSES.map(s => `<option${s === o.status ? " selected" : ""}>${s}</option>`).join("")}</select></td></tr>`).join("")}</table></div>`
      : "<p class='hint'>No orders yet.</p>"}
    <h4>Products</h4><div class="tbl"><table><tr><th>Name</th><th>Price</th><th>In shop</th></tr>${products.map(p =>
      `<tr><td>${safe(p.name)}</td><td>${money(p.price)}</td><td><button class="btn btn-outline" data-toggle="${p.id}">${p.active ? "Hide" : "Show"}</button></td></tr>`).join("")}</table></div>`);
}

document.addEventListener("change", e => {
  const s = e.target.closest("[data-status]");
  if (!s) return;
  const o = orders.find(x => x.no === s.dataset.status);
  o.status = s.value; o.history.push({ status: s.value, at: new Date().toLocaleString("en-PK") });
  saveOrders(); toast(`${o.no} is now ${s.value}.`);
});

document.addEventListener("click", e => {
  const t = e.target.closest("[data-toggle]");
  if (t) {
    const p = products.find(x => x.id === +t.dataset.toggle);
    p.active = !p.active; p.active ? hidden.delete(p.id) : hidden.add(p.id);
    localStorage.setItem("fh_hidden", JSON.stringify([...hidden]));
    renderProducts(); openAdmin();
  }
  if (e.target.closest("[data-admin]")) { e.preventDefault(); openAdmin(); }
  const info = e.target.closest("[data-info]");
  if (info) { e.preventDefault(); const [title, body] = INFO[info.dataset.info]; openPanel(`<h3>${title}</h3>${body}`); }
});

// Sample texts: replace the contact details and policies with your real ones
const INFO = {
  support: ["Contact support", "<p>Questions about an order or a product? We are happy to help.</p><p><b>Email:</b> support@fashionhub.example<br><b>WhatsApp:</b> 0300 0000000<br><b>Hours:</b> Monday to Saturday, 10 am to 7 pm</p>"],
  delivery: ["Delivery & returns", "<p>We deliver across Pakistan in 3 to 5 working days.</p><p>Delivery costs Rs. 250 and is free on orders of Rs. 10,000 or more. Payment is Cash on Delivery.</p><p>Unworn items with tags can be exchanged within 7 days of delivery.</p>"],
  privacy: ["Privacy policy", "<p>We collect your name, email, phone number and delivery address only to create your account and deliver your orders.</p><p>Photos uploaded in the try-on studio are used only for the preview and are deleted afterwards. We never sell your data, and passwords are stored only as hashes.</p>"]
};
