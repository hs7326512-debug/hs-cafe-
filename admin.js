/* ==========================================================================
   HS Café & Roastery — Owner Admin Dashboard Script
   ========================================================================== */

const ADMIN_KEYS = {
  theme: "hs_theme_v1",
  orders: "hs_orders_v1",
  bookings: "hs_bookings_v1",
  customMenu: "hs_custom_menu_v1",
  customProducts: "hs_custom_products_v1",
  analytics: "hs_analytics_v1",
  whatsapp: "hs_cafe_whatsapp_v1",
  webhook: "hs_notify_webhook_v1",
  upi: "hs_cafe_upi_v1",
  pin: "hs_admin_pin_v1",
  unlocked: "hs_admin_unlocked_v1",
};

let lastKnownOrderId = null;
let activeAdminBillOrder = null;

function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage error
  }
}

function formatINR(amount) {
  return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
}

function printAdminOnly(modeClass) {
  let title = "HS Café & Roastery";
  let contentHTML = "";
  let extraCSS = "";

  if (modeClass === "print-admin-bill") {
    title = "HS Café — Customer Tax Invoice";
    const bill = document.getElementById("admin-invoice-box")?.innerHTML || "";
    contentHTML = `<div class="print-sheet">${bill}</div>`;
  } else if (modeClass === "print-admin-standees") {
    title = "HS Café — Table QR Standees";
    const standees = document.getElementById("qr-standee-grid")?.innerHTML || "";
    contentHTML = `<div class="qr-standee-grid">${standees}</div>`;
    extraCSS = `
      .qr-standee-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 18px; max-width: 640px; margin: 0 auto; }
      .qr-standee-card { border: 1.5px dashed #888; border-radius: 12px; padding: 18px; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 8px; }
      .standee-brand { font-family: Georgia, serif; font-weight: 700; letter-spacing: 3px; font-size: 14px; color: #455643; }
      .qr-standee-card a { font-size: 11px; color: #555; }
    `;
  }

  if (!contentHTML) {
    window.print();
    return;
  }

  const htmlDoc = `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>${title}</title>
  <style>
    @page { size: auto; margin: 12mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #1c1b18; margin: 0; background: #fff; }
    .print-sheet { max-width: 560px; margin: 0 auto; border: 1px solid #bbb; border-radius: 10px; padding: 20px; }
    .invoice-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; border-bottom: 1px dashed #bbb; padding-bottom: 10px; margin-bottom: 10px; }
    .invoice-head strong { font-family: Georgia, serif; font-size: 16px; letter-spacing: 1px; display: block; }
    .invoice-head span, .invoice-meta p { font-size: 12px; color: #555; margin: 2px 0; display: block; }
    .invoice-meta { border-bottom: 1px dashed #bbb; padding-bottom: 10px; margin-bottom: 10px; }
    .invoice-table { width: 100%; border-collapse: collapse; margin-bottom: 10px; font-size: 13px; }
    .invoice-table th { text-align: left; font-size: 11px; text-transform: uppercase; border-bottom: 1px solid #bbb; padding-bottom: 4px; color: #555; }
    .invoice-table td { padding: 6px 0; border-bottom: 1px solid #eee; vertical-align: top; }
    .invoice-table th:last-child, .invoice-table td:last-child { text-align: right; }
    .invoice-item-sub { display: block; font-size: 11px; color: #666; }
    .invoice-totals { display: grid; gap: 4px; font-size: 13px; }
    .invoice-row { display: flex; justify-content: space-between; color: #444; }
    .invoice-grand { margin-top: 6px; padding-top: 6px; border-top: 1px solid #999; font-weight: 700; font-size: 15px; color: #000; }
    ${extraCSS}
  </style>
</head>
<body>
  ${contentHTML}
  <script>
    window.addEventListener("load", function () {
      setTimeout(function () { window.print(); }, 120);
    });
  <\/script>
</body>
</html>`;

  const blob = new Blob([htmlDoc], { type: "text/html" });
  const blobUrl = URL.createObjectURL(blob);
  const printWin = window.open(blobUrl, "_blank", "width=720,height=860");
  if (printWin) {
    setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
    return;
  }

  URL.revokeObjectURL(blobUrl);
  document.body.classList.add(modeClass);
  const cleanup = () => {
    document.body.classList.remove(modeClass);
    window.removeEventListener("afterprint", cleanup);
  };
  window.addEventListener("afterprint", cleanup);
  window.print();
}

let adminToastTimer;
function showAdminToast(msg) {
  const el = document.getElementById("admin-toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(adminToastTimer);
  adminToastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

function playKitchenBell() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    [880, 1318.5].forEach((freq, idx) => {
      const start = ctx.currentTime + idx * 0.16;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.28, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.75);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.8);
    });
  } catch {
    // Audio playback may require prior user interaction in this tab
  }
}

function buildAdminInvoiceHTML(order) {
  const items = order.items && order.items.length
    ? order.items
    : [{ title: order.summary || "Café Order", variant: "", qty: 1, lineTotal: order.total }];

  const rowsHTML = items
    .map(
      (it) => `
      <tr>
        <td>
          ${it.title}
          ${it.variant ? `<span class="invoice-item-sub">${it.variant}</span>` : ""}
        </td>
        <td>${it.qty}</td>
        <td>${formatINR(it.lineTotal)}</td>
      </tr>
    `
    )
    .join("");

  return `
    <div class="invoice-head">
      <div>
        <strong>HS CAFÉ &amp; ROASTERY</strong>
        <span>14, 12th Main Rd, Indiranagar · GSTIN: 29AABCH1234F1Z5</span>
      </div>
      <div>
        <span>Bill: <strong>${order.id}</strong></span>
        <span>${order.date} ${order.time ? `· ${order.time}` : ""}</span>
      </div>
    </div>
    <div class="invoice-meta">
      <p><strong>Customer:</strong> ${order.name}${order.phone ? ` (${order.phone})` : ""}</p>
      <p><strong>Address / Table:</strong> ${order.address || "In-Café Pickup"}</p>
      <p><strong>Payment:</strong> ${order.payment || "UPI / QR"}${order.utr ? ` (UTR: ${order.utr})` : ""} · <strong>Status:</strong> ${order.status || "Confirmed"}</p>
    </div>
    <table class="invoice-table">
      <thead>
        <tr>
          <th>Item</th>
          <th>Qty</th>
          <th>Amount</th>
        </tr>
      </thead>
      <tbody>${rowsHTML}</tbody>
    </table>
    <div class="invoice-totals">
      <div class="invoice-row"><span>Subtotal</span><span>${formatINR(order.subtotal || order.total)}</span></div>
      ${order.discount ? `<div class="invoice-row"><span>Promo (HS10)</span><span>-${formatINR(order.discount)}</span></div>` : ""}
      ${order.loyaltyDiscount ? `<div class="invoice-row"><span>Loyalty Reward</span><span>-${formatINR(order.loyaltyDiscount)}</span></div>` : ""}
      <div class="invoice-row"><span>CGST (2.5%) + SGST (2.5%)</span><span>${formatINR((order.cgst || 0) + (order.sgst || 0))}</span></div>
      <div class="invoice-row"><span>Shipping / Service</span><span>${order.shipping ? formatINR(order.shipping) : "Free"}</span></div>
      <div class="invoice-row invoice-grand"><span>Grand Total</span><span>${formatINR(order.total)}</span></div>
    </div>
  `;
}

function renderAdmin() {
  const orders = readStore(ADMIN_KEYS.orders, []);
  const bookings = readStore(ADMIN_KEYS.bookings, []);
  const customMenu = readStore(ADMIN_KEYS.customMenu, []);
  const customProducts = readStore(ADMIN_KEYS.customProducts, []);

  if (orders.length > 0 && lastKnownOrderId === null) {
    lastKnownOrderId = orders[0].id;
  }

  const revenue = orders.reduce((sum, o) => sum + Number(o.total || 0), 0);
  document.getElementById("kpi-revenue").textContent = formatINR(revenue);
  document.getElementById("kpi-orders").textContent = String(orders.length);
  document.getElementById("kpi-bookings").textContent = String(bookings.length);
  document.getElementById("kpi-custom").textContent = String(customMenu.length + customProducts.length);

  // Orders List
  const ordersList = document.getElementById("admin-orders-list");
  if (orders.length === 0) {
    ordersList.innerHTML = `
      <div class="empty-state">
        <p>No orders yet. Place an order on the storefront or click <strong>+ Demo Order</strong> above to test Bill &amp; Send.</p>
      </div>
    `;
  } else {
    const statuses = ["Confirmed", "Brewing", "Ready", "Completed"];
    ordersList.innerHTML = orders
      .map(
        (order, idx) => `
        <div class="admin-row">
          <div>
            <h4>${order.id} · ${order.name} (${formatINR(order.total)})</h4>
            <p>${order.summary} · ${order.payment || "UPI / QR"} · ${order.address || "Pickup"} · ${order.date}</p>
          </div>
          <div class="product-actions">
            <button type="button" class="btn btn-outline btn-ghost-sm" data-view-bill="${idx}">Bill</button>
            <button type="button" class="btn btn-primary btn-ghost-sm" data-send-pdf="${idx}">PDF Send</button>
            <select class="admin-status-select" data-order-idx="${idx}" aria-label="Order status">
              ${statuses
                .map(
                  (st) =>
                    `<option value="${st}" ${(order.status || "Confirmed") === st ? "selected" : ""}>${st}</option>`
                )
                .join("")}
            </select>
          </div>
        </div>
      `
      )
      .join("");
  }

  // Bookings List
  const bookingsList = document.getElementById("admin-bookings-list");
  if (bookings.length === 0) {
    bookingsList.innerHTML = `<div class="empty-state"><p>No table reservations yet.</p></div>`;
  } else {
    bookingsList.innerHTML = bookings
      .map(
        (b, idx) => `
        <div class="admin-row">
          <div>
            <h4>${b.date} · ${b.time} (${b.guests} Guests)</h4>
            <p>${b.name} · ${b.seating} · ${b.contact}</p>
          </div>
          <button type="button" class="btn btn-outline btn-ghost-sm" data-del-booking="${idx}">Done</button>
        </div>
      `
      )
      .join("");
  }

  // Custom Menu Items
  const customMenuEl = document.getElementById("admin-custom-menu");
  customMenuEl.innerHTML = customMenu
    .map(
      (item, idx) => `
      <div class="admin-row">
        <div>
          <h4>${item.name} · ${formatINR(item.price)}</h4>
          <p>${item.category} · ${item.tag}</p>
        </div>
        <button type="button" class="btn btn-outline btn-ghost-sm" data-del-menu="${idx}">Remove</button>
      </div>
    `
    )
    .join("");

  // Custom Store Products
  const customProductsEl = document.getElementById("admin-custom-products");
  customProductsEl.innerHTML = customProducts
    .map(
      (prod, idx) => `
      <div class="admin-row">
        <div>
          <h4>${prod.title} · ${formatINR(prod.price)}</h4>
          <p>${prod.categoryLabel} · ${prod.meta}</p>
        </div>
        <button type="button" class="btn btn-outline btn-ghost-sm" data-del-prod="${idx}">Remove</button>
      </div>
    `
    )
    .join("");
}

function buildQRMatrixSVG(seedText) {
  const size = 9;
  let hash = 0;
  for (let i = 0; i < seedText.length; i += 1) {
    hash = (hash * 31 + seedText.charCodeAt(i)) >>> 0;
  }

  let rects = "";
  const isFinder = (r, c) =>
    (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      let filled = false;
      if (isFinder(r, c)) {
        const lr = r < 3 ? r : r - (size - 3);
        const lc = c < 3 ? c : c - (size - 3);
        filled = lr === 0 || lr === 2 || lc === 0 || lc === 2 || (lr === 1 && lc === 1);
      } else {
        hash = (hash * 1664525 + 1013904223) >>> 0;
        filled = (hash & 1) === 1;
      }
      if (filled) {
        rects += `<rect x="${c * 10 + 4}" y="${r * 10 + 4}" width="8" height="8" rx="1.2" fill="#1c1b18"/>`;
      }
    }
  }

  return `<svg viewBox="0 0 98 98" width="84" height="84" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`;
}

function renderStandees(count = 4) {
  const grid = document.getElementById("qr-standee-grid");
  if (!grid) return;

  grid.innerHTML = Array.from({ length: count }, (_, idx) => {
    const num = idx + 1;
    const qr = buildQRMatrixSVG(`hs-table-${num}`);
    return `
      <div class="qr-standee-card">
        <span class="standee-brand">HS CAFÉ</span>
        <div class="standee-qr">${qr}</div>
        <strong>Table #${num}</strong>
        <a href="index.html?table=${num}" target="_blank">?table=${num}</a>
      </div>
    `;
  }).join("");
}

function renderAnalytics() {
  const el = document.getElementById("admin-analytics");
  if (!el) return;
  const stats = readStore(ADMIN_KEYS.analytics, { views: 0, cartAdds: 0, items: {} });
  const entries = Object.entries(stats.items || {}).sort((a, b) => b[1] - a[1]);
  const topItem = entries.length ? `${entries[0][0]} (${entries[0][1]}×)` : "None yet";

  el.innerHTML = `
    <div class="admin-row">
      <div><h4>Storefront Page Views</h4><p>Total visits recorded locally</p></div>
      <strong>${stats.views || 0}</strong>
    </div>
    <div class="admin-row">
      <div><h4>Bag Additions</h4><p>Items added to cart</p></div>
      <strong>${stats.cartAdds || 0}</strong>
    </div>
    <div class="admin-row">
      <div><h4>Most Popular Item</h4><p>Highest cart additions</p></div>
      <strong>${topItem}</strong>
    </div>
  `;
}

function pdfAsciiAdmin(str) {
  return String(str || "")
    .replace(/₹/g, "Rs. ")
    .replace(/[—–]/g, "-")
    .replace(/[·•]/g, "|")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function buildAdminInvoicePDFBlob(order) {
  if (!order) return null;
  const lines = [];
  let y = 785;
  const pushText = (text, x, size = 10, bold = false) => {
    lines.push(`BT /${bold ? "F2" : "F1"} ${size} Tf ${x} ${y} Td (${pdfAsciiAdmin(text)}) Tj ET`);
  };
  const drawLine = (yPos) => lines.push(`0.7 w 42 ${yPos} m 553 ${yPos} l S`);

  pushText("HS CAFE & ROASTERY", 42, 18, true);
  y -= 18;
  pushText("14, 12th Main Rd, Indiranagar, Bengaluru 560038 | GSTIN: 29AABCH1234F1Z5", 42, 9);
  y -= 10;
  drawLine(y);
  y -= 20;

  pushText(`TAX INVOICE / ORDER BILL: ${order.id}`, 42, 12, true);
  pushText(`Date: ${order.date} ${order.time || ""}`, 395, 9);
  y -= 16;
  pushText(`Customer: ${order.name}${order.phone ? ` (${order.phone})` : ""}`, 42, 10);
  y -= 15;
  pushText(`Address / Table: ${String(order.address || "In-Cafe Pickup").slice(0, 72)}`, 42, 10);
  y -= 15;
  pushText(`Payment: ${order.payment || "UPI / QR"}${order.utr ? ` (UTR: ${order.utr})` : ""}   |   Status: ${order.status || "Confirmed"}`, 42, 10);
  y -= 12;
  drawLine(y);
  y -= 18;

  pushText("ITEM", 42, 9, true);
  pushText("QTY", 395, 9, true);
  pushText("AMOUNT", 470, 9, true);
  y -= 8;
  drawLine(y);
  y -= 16;

  const items = order.items && order.items.length
    ? order.items
    : [{ title: order.summary || "Cafe Order", variant: "", qty: 1, lineTotal: order.total }];

  items.forEach((it) => {
    if (y < 140) return;
    const label = `${it.title}${it.variant ? ` (${it.variant})` : ""}`.slice(0, 58);
    pushText(label, 42, 10);
    pushText(String(it.qty), 400, 10);
    pushText(`Rs. ${Number(it.lineTotal || 0).toLocaleString("en-IN")}`, 470, 10);
    y -= 17;
  });

  y -= 4;
  drawLine(y);
  y -= 18;
  pushText("GRAND TOTAL:", 330, 11, true);
  pushText(`Rs. ${Number(order.total || 0).toLocaleString("en-IN")}`, 470, 11, true);

  const stream = lines.join("\n");
  const encoder = new TextEncoder();
  const streamLen = encoder.encode(stream).length;
  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n",
    `4 0 obj\n<< /Length ${streamLen} >>\nstream\n${stream}\nendstream\nendobj\n`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
  ];

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((obj) => {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  });

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return {
    blob: new Blob([encoder.encode(pdf)], { type: "application/pdf" }),
    fileName: `HS-Bill-${order.id}.pdf`,
  };
}

function downloadAdminInvoicePDF(order) {
  const built = buildAdminInvoicePDFBlob(order);
  if (!built) return;
  const url = URL.createObjectURL(built.blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = built.fileName;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 4000);
}

async function sendPDFToCustomer(order) {
  const built = buildAdminInvoicePDFBlob(order);
  if (!built) return;
  const pdfFile = new File([built.blob], built.fileName, { type: "application/pdf" });

  if (navigator.canShare && navigator.canShare({ files: [pdfFile] })) {
    try {
      await navigator.share({
        title: `HS Café Bill ${order.id}`,
        text: `Hi ${order.name}, thank you for ordering from HS Café & Roastery! Attached is your bill (${formatINR(order.total)}).`,
        files: [pdfFile],
      });
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }

  downloadAdminInvoicePDF(order);
  let digits = String(order.phone || "").replace(/\D/g, "");
  if (digits.length < 10) {
    const manual = window.prompt("Enter customer's 10-digit WhatsApp number:", "");
    if (manual) digits = manual.replace(/\D/g, "");
  }
  if (digits.length === 10) digits = `91${digits}`;
  const msg = `Hi ${order.name}, thank you for ordering from HS Café & Roastery! Your Bill No: ${order.id}, Total: ${formatINR(order.total)}. (Attaching PDF ${built.fileName})`;
  if (digits.length >= 10) {
    window.open(`https://wa.me/${digits}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    showAdminToast(`Saved ${built.fileName} & opened WhatsApp — attach PDF in chat`);
  } else {
    showAdminToast(`Saved ${built.fileName} to Downloads`);
  }
}

function checkForIncomingOrders() {
  const orders = readStore(ADMIN_KEYS.orders, []);
  if (orders.length > 0 && orders[0].id !== lastKnownOrderId) {
    lastKnownOrderId = orders[0].id;
    renderAdmin();
    renderAnalytics();
    playKitchenBell();
    showAdminToast(`New order received: ${orders[0].id} (${formatINR(orders[0].total)})!`);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = readStore(ADMIN_KEYS.theme, "light");
  document.documentElement.setAttribute("data-theme", savedTheme === "dark" ? "dark" : "light");

  // Owner PIN Lock Gate
  const lockScreen = document.getElementById("admin-lock-screen");
  const pinForm = document.getElementById("admin-pin-form");
  const pinInput = document.getElementById("admin-pin-input");
  const pinError = document.getElementById("admin-pin-error");

  function syncLockState() {
    const isUnlocked = sessionStorage.getItem(ADMIN_KEYS.unlocked) === "1";
    lockScreen.hidden = isUnlocked;
    if (!isUnlocked) {
      pinInput.value = "";
      pinInput.focus();
    }
  }
  syncLockState();

  pinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const expectedPin = String(readStore(ADMIN_KEYS.pin, "2026"));
    if (pinInput.value.trim() === expectedPin) {
      sessionStorage.setItem(ADMIN_KEYS.unlocked, "1");
      pinError.hidden = true;
      syncLockState();
    } else {
      pinError.textContent = "Incorrect PIN. Please try again.";
      pinError.hidden = false;
      pinInput.select();
    }
  });

  document.getElementById("admin-lock-btn").addEventListener("click", () => {
    sessionStorage.removeItem(ADMIN_KEYS.unlocked);
    syncLockState();
    showAdminToast("Admin locked");
  });

  document.getElementById("admin-theme-btn").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    writeStore(ADMIN_KEYS.theme, next);
  });

  // Load saved Alert & Payment Settings
  document.getElementById("owner-wa-input").value = readStore(ADMIN_KEYS.whatsapp, "918485907789");
  document.getElementById("owner-upi-input").value = readStore(ADMIN_KEYS.upi, "8485907789@upi");
  document.getElementById("owner-webhook-input").value = readStore(ADMIN_KEYS.webhook, "");

  renderAdmin();
  renderAnalytics();
  renderStandees(4);

  // Live Cross-Tab Storage Watcher + 2.5s Sync
  window.addEventListener("storage", (e) => {
    if (e.key === ADMIN_KEYS.orders) {
      checkForIncomingOrders();
    } else if (e.key === ADMIN_KEYS.bookings || e.key === ADMIN_KEYS.analytics) {
      renderAdmin();
      renderAnalytics();
    }
  });
  setInterval(checkForIncomingOrders, 2500);

  document.getElementById("test-bell-btn").addEventListener("click", () => {
    playKitchenBell();
    showAdminToast("Kitchen bell tested!");
  });

  document.getElementById("add-demo-order-btn").addEventListener("click", () => {
    const orders = readStore(ADMIN_KEYS.orders, []);
    const now = new Date();
    const id = `HS-${Math.floor(10000 + Math.random() * 90000)}`;
    orders.unshift({
      id,
      name: "Aarav Mehta",
      phone: "8485907789",
      address: "Dine-In · Table #4 (HS Café)",
      payment: "UPI / QR",
      status: "Confirmed",
      summary: "2 items",
      items: [
        { title: "Ratnagiri Estate — Light Roast", variant: "250g · Whole Bean", qty: 1, lineTotal: 680 },
        { title: "Iced Ceremonial Uji Matcha", variant: "Iced · Oat Milk", qty: 1, lineTotal: 360 },
      ],
      subtotal: 1040,
      discount: 0,
      loyaltyDiscount: 0,
      taxableAmount: 990,
      cgst: 25,
      sgst: 25,
      shipping: 0,
      total: 1040,
      date: now.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
      time: now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
    });
    writeStore(ADMIN_KEYS.orders, orders);
    lastKnownOrderId = id;
    renderAdmin();
    playKitchenBell();
    showAdminToast(`Created demo order ${id} — click Bill or Send!`);
  });

  // Alert, UPI & PIN Settings Form
  document.getElementById("alert-settings-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const wa = document.getElementById("owner-wa-input").value.trim() || "918485907789";
    const upi = document.getElementById("owner-upi-input").value.trim() || "8485907789@upi";
    const newPin = document.getElementById("owner-pin-input").value.trim();
    const wh = document.getElementById("owner-webhook-input").value.trim();
    writeStore(ADMIN_KEYS.whatsapp, wa);
    writeStore(ADMIN_KEYS.upi, upi);
    writeStore(ADMIN_KEYS.webhook, wh);
    if (newPin.length >= 4) {
      writeStore(ADMIN_KEYS.pin, newPin);
      document.getElementById("owner-pin-input").value = "";
      showAdminToast("Settings & new Admin PIN saved");
    } else {
      showAdminToast("Owner payment & alert settings saved");
    }
  });

  // View Bill & Update Status
  const billModal = document.getElementById("admin-bill-modal");
  document.getElementById("admin-orders-list").addEventListener("click", (e) => {
    const sendBtn = e.target.closest("[data-send-pdf]");
    if (sendBtn) {
      const orders = readStore(ADMIN_KEYS.orders, []);
      const order = orders[Number(sendBtn.dataset.sendPdf)];
      if (order) sendPDFToCustomer(order);
      return;
    }
    const billBtn = e.target.closest("[data-view-bill]");
    if (!billBtn) return;
    const orders = readStore(ADMIN_KEYS.orders, []);
    const order = orders[Number(billBtn.dataset.viewBill)];
    if (!order) return;
    activeAdminBillOrder = order;
    document.getElementById("admin-invoice-box").innerHTML = buildAdminInvoiceHTML(order);
    billModal.hidden = false;
  });

  document.getElementById("admin-pdf-bill-btn").addEventListener("click", () => {
    if (activeAdminBillOrder) downloadAdminInvoicePDF(activeAdminBillOrder);
  });

  document.getElementById("admin-share-pdf-btn").addEventListener("click", () => {
    if (activeAdminBillOrder) sendPDFToCustomer(activeAdminBillOrder);
  });

  document.getElementById("close-admin-bill-btn").addEventListener("click", () => {
    billModal.hidden = true;
  });
  document.getElementById("admin-close-bill-btn2").addEventListener("click", () => {
    billModal.hidden = true;
  });
  document.getElementById("admin-print-bill-btn").addEventListener("click", () => {
    printAdminOnly("print-admin-bill");
  });

  document.getElementById("admin-orders-list").addEventListener("change", (e) => {
    const sel = e.target.closest("[data-order-idx]");
    if (!sel) return;
    const orders = readStore(ADMIN_KEYS.orders, []);
    const idx = Number(sel.dataset.orderIdx);
    if (orders[idx]) {
      orders[idx].status = sel.value;
      writeStore(ADMIN_KEYS.orders, orders);
      showAdminToast(`Order ${orders[idx].id} marked as ${sel.value}`);
    }
  });

  // Remove booking
  document.getElementById("admin-bookings-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-del-booking]");
    if (!btn) return;
    const bookings = readStore(ADMIN_KEYS.bookings, []);
    bookings.splice(Number(btn.dataset.delBooking), 1);
    writeStore(ADMIN_KEYS.bookings, bookings);
    renderAdmin();
    showAdminToast("Booking completed / removed");
  });

  // Add Menu Item
  document.getElementById("admin-menu-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const customMenu = readStore(ADMIN_KEYS.customMenu, []);
    customMenu.push({
      id: `cm-${Date.now()}`,
      category: document.getElementById("am-cat").value,
      name: document.getElementById("am-name").value.trim(),
      tag: document.getElementById("am-tag").value.trim() || "New",
      desc: document.getElementById("am-desc").value.trim(),
      price: Number(document.getElementById("am-price").value),
    });
    writeStore(ADMIN_KEYS.customMenu, customMenu);
    e.target.reset();
    renderAdmin();
    showAdminToast("New menu item published to storefront!");
  });

  document.getElementById("admin-custom-menu").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-del-menu]");
    if (!btn) return;
    const customMenu = readStore(ADMIN_KEYS.customMenu, []);
    customMenu.splice(Number(btn.dataset.delMenu), 1);
    writeStore(ADMIN_KEYS.customMenu, customMenu);
    renderAdmin();
  });

  // Add Store Product
  const catLabels = {
    beans: "Coffee Beans",
    gear: "Brew Gear",
    pantry: "Matcha & Cold Brew",
  };

  document.getElementById("admin-product-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const cat = document.getElementById("ap-cat").value;
    const meta = document.getElementById("ap-meta").value.trim();
    const customProducts = readStore(ADMIN_KEYS.customProducts, []);
    customProducts.push({
      id: `cp-${Date.now()}`,
      category: cat,
      categoryLabel: catLabels[cat] || "Roastery",
      title: document.getElementById("ap-title").value.trim(),
      meta,
      description: meta,
      price: Number(document.getElementById("ap-price").value),
      image: document.getElementById("ap-img").value,
      weights: [{ label: "Standard", delta: 0 }],
      options: ["Whole Bean", "Ground"],
      optionLabel: "Option",
    });
    writeStore(ADMIN_KEYS.customProducts, customProducts);
    e.target.reset();
    renderAdmin();
    showAdminToast("New store product published to storefront!");
  });

  document.getElementById("admin-custom-products").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-del-prod]");
    if (!btn) return;
    const customProducts = readStore(ADMIN_KEYS.customProducts, []);
    customProducts.splice(Number(btn.dataset.delProd), 1);
    writeStore(ADMIN_KEYS.customProducts, customProducts);
    renderAdmin();
  });

  // Analytics & QR Standees
  document.getElementById("reset-analytics-btn").addEventListener("click", () => {
    writeStore(ADMIN_KEYS.analytics, { views: 0, cartAdds: 0, items: {} });
    renderAnalytics();
    showAdminToast("Analytics counters reset");
  });

  document.getElementById("gen-qr-btn").addEventListener("click", () => {
    renderStandees(4);
    showAdminToast("Generated Table #1–#4 QR standees");
  });

  document.getElementById("print-qr-standees-btn").addEventListener("click", () => {
    printAdminOnly("print-admin-standees");
  });
});
