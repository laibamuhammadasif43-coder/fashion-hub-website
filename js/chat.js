// chat.js | Owner: Member 4 | Style chat assistant (rule-based demo; later it calls POST /api/chat on the backend)
const chatBox = document.getElementById("chatBox"), chatLog = document.getElementById("chatLog");
const say = (who, html) => { chatLog.insertAdjacentHTML("beforeend", `<div class="msg ${who}">${html}</div>`); chatLog.scrollTop = chatLog.scrollHeight; };
const productLink = p => `<button class="chat-link" data-qv="${p.id}">${safe(p.name)} · ${money(p.price)}</button>`;

function answer(q) {
  const t = q.toLowerCase(), shop = products.filter(p => p.active !== false);
  const num = +((t.match(/\d[\d,]*/) || ["0"])[0].replace(/,/g, ""));
  if (/\b(hi|hello|hey|salam|assalam)\b/.test(t) && t.length < 25) return "Hello! I can suggest outfits within your budget, and answer questions about delivery, sizes, returns and your order.";
  if (/track|my order|order status/.test(t)) return orders.length ? `Your latest order <b>${orders[0].no}</b> is <b>${orders[0].status}</b>. Open <i>My orders</i> in the header for details.` : "You have no orders yet. Add something to your bag and check out.";
  if (/deliver|shipping|how long/.test(t)) return "We deliver across Pakistan in 3 to 5 working days. Delivery is Rs. 250 and free on orders of Rs. 10,000 or more.";
  if (/return|exchange|refund/.test(t)) return "Unworn items with tags can be exchanged within 7 days of delivery.";
  if (/size|fit/.test(t)) return "Sizes run from S to XL. Choose yours in <i>Quick view</i>. If you are between two sizes, we suggest the larger one.";
  if (/pay|cod|cash|card/.test(t)) return "For now we accept Cash on Delivery. Online payment is planned for a later version.";
  if (num >= 500 && /under|below|within|budget|less|rs|pkr|\d/.test(t)) {
    const picks = shop.filter(p => p.price <= num).sort((a, b) => a.price - b.price).slice(0, 3);
    return picks.length ? `Here are some picks up to ${money(num)}:<br>${picks.map(productLink).join("")}` : `Nothing in the sample catalogue is under ${money(num)}. Try a higher budget.`;
  }
  const words = t.split(/\W+/).filter(w => w.length > 3);
  const byWord = shop.filter(p => words.some(w => `${p.name} ${p.category}`.toLowerCase().includes(w)));
  const hit = /\bmen\b/.test(t) ? shop.filter(p => p.category === "Men") : byWord;
  if (hit.length) return `You might like:<br>${hit.slice(0, 3).map(productLink).join("")}`;
  if (/outfit|wear|look|style/.test(t)) return "Try <a href='#outfit'>Build your look</a>: pick a few pieces and see them together on one board.";
  return "I can help with budget picks (for example <i>under 4000</i>), categories, delivery, sizes, returns and order status.";
}

function ask(q) { say("me", safe(q)); say("bot", answer(q)); }

document.addEventListener("click", e => {
  if (e.target.closest("#chatBtn")) {
    chatBox.classList.toggle("open");
    if (!chatLog.children.length) say("bot", "Hi! I am your FashionHub style assistant. Ask me about outfits, budget, delivery or your order.");
  }
  if (e.target.closest("[data-chatclose]")) chatBox.classList.remove("open");
  const chip = e.target.closest("[data-ask]");
  if (chip) ask(chip.dataset.ask);
});

document.addEventListener("submit", e => {
  if (e.target.id !== "chatForm") return;
  e.preventDefault();
  const input = document.getElementById("chatInput");
  if (input.value.trim()) ask(input.value.trim());
  input.value = "";
});
