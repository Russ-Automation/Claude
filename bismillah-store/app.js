(() => {
  const C = window.STORE_CONFIG, P = window.PRODUCTS, CATS = window.CATEGORIES;
  const $ = s => document.querySelector(s);
  const cop = n => "$" + Math.round(n).toLocaleString("es-CO");
  const qtyLabel = (q, u) => u === "kg" ? (q % 1 ? q.toLocaleString("es-CO") : q) + " kg" : q + (q === 1 ? " und" : " und");
  const emojiOf = cat => (CATS.find(c => c.id === cat) || {}).emoji || "🥩";
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const wa = text => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`;
  const openExt = url => { const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove(); };

  // ---------- state ----------
  let cart = JSON.parse(localStorage.getItem("bm_cart") || "[]");
  let activeCat = "res", query = "";
  let checkout = JSON.parse(localStorage.getItem("bm_customer") || "{}");
  checkout = Object.assign({ mode: "domicilio", pay: "contraentrega", slot: C.deliverySlots[0], day: "hoy" }, checkout);
  const save = () => localStorage.setItem("bm_cart", JSON.stringify(cart));

  // ---------- static bits ----------
  $("#freeFrom").textContent = cop(C.freeDeliveryFrom);
  $("#addr").textContent = C.address + (C.city ? " · " + C.city : "");
  $("#hours").textContent = C.hours;
  $("#mapsLink").href = C.mapsUrl;
  ["#waHero", "#waFooter", "#waFloat"].forEach(s => $(s).href = wa("Assalamu alaykum, quisiera hacer un pedido de carne halal 🥩"));

  // ---------- catalog ----------
  function renderTabs() {
    $("#tabs").innerHTML = CATS.map(c =>
      `<button class="tab ${c.id === activeCat && !query ? "active" : ""}" data-cat="${c.id}">${c.emoji} ${c.name}</button>`).join("");
  }
  function renderGrid() {
    const q = query.trim().toLowerCase();
    const list = q ? P.filter(p => (p.name + " " + p.desc + " " + p.cat).toLowerCase().includes(q)) : P.filter(p => p.cat === activeCat);
    $("#grid").innerHTML = list.length ? list.map(p => `
      <article class="card" data-id="${p.id}">
        <div class="thumb ${p.cat}">${emojiOf(p.cat)}${p.tag ? `<span class="badge">${p.tag}</span>` : ""}<span class="halal">HALAL</span></div>
        <div class="card-body">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="price">${p.oldPrice ? `<span class="old">${cop(p.oldPrice)}</span>` : ""}${cop(p.price)} <small>/ ${p.unit === "kg" ? "kilo" : "unidad"}</small></div>
          <button class="add" data-id="${p.id}">Agregar</button>
        </div>
      </article>`).join("") : `<p class="empty">No encontramos “${esc(query)}”. Escríbanos por WhatsApp y se lo conseguimos.</p>`;
  }
  $("#tabs").addEventListener("click", e => {
    const b = e.target.closest(".tab"); if (!b) return;
    activeCat = b.dataset.cat; query = ""; $("#search").value = ""; renderTabs(); renderGrid();
  });
  $("#search").addEventListener("input", e => { query = e.target.value; renderTabs(); renderGrid(); });
  $("#grid").addEventListener("click", e => {
    const card = e.target.closest(".card"); if (card) openProduct(card.dataset.id);
  });

  // ---------- product modal ----------
  const modal = $("#productModal");
  function openProduct(id) {
    const p = P.find(x => x.id === id);
    let qty = p.unit === "kg" ? Math.max(1, p.step) : 1, cut = p.cuts ? p.cuts[0] : null;
    const draw = () => {
      modal.innerHTML = `
        <div style="position:relative">
          <div class="thumb ${p.cat}">${emojiOf(p.cat)}<span class="halal">HALAL</span></div>
          <button class="modal-close" data-close>✕</button>
        </div>
        <div class="modal-body">
          <div><h3>${p.name}</h3><p>${p.desc}</p></div>
          <div class="price">${cop(p.price)} <small>/ ${p.unit === "kg" ? "kilo" : "unidad"}</small></div>
          ${p.cuts ? `<div class="field"><label>Preparación / corte</label><div class="chips">${p.cuts.map(c => `<button class="chip ${c === cut ? "active" : ""}" data-cut="${esc(c)}">${c}</button>`).join("")}</div></div>` : ""}
          <div class="field"><label>Cantidad</label>
            <div class="qty"><button data-q="-1">−</button><output>${qtyLabel(qty, p.unit)}</output><button data-q="1">+</button></div>
            ${p.unit === "kg" ? `<div class="chips" style="margin-top:8px">${[0.5, 1, 2, 3, 5].map(v => `<button class="chip ${v === qty ? "active" : ""}" data-set="${v}">${v} kg</button>`).join("")}</div>` : ""}
          </div>
          <div class="field"><label>Instrucciones (opcional)</label><textarea id="pNote" rows="2" placeholder="Ej: sin grasa, porciones de 500 g, empacar al vacío"></textarea></div>
          <button class="btn btn-gold btn-block" data-addcart>Agregar · ${cop(p.price * qty)}</button>
        </div>`;
    };
    draw();
    modal.onclick = e => {
      const t = e.target;
      if (t === modal || t.hasAttribute("data-close")) return modal.close();
      if (t.dataset.cut) { cut = t.dataset.cut; const n = $("#pNote").value; draw(); $("#pNote").value = n; }
      if (t.dataset.q) { qty = Math.max(p.step, +(qty + (+t.dataset.q) * p.step).toFixed(2)); const n = $("#pNote").value; draw(); $("#pNote").value = n; }
      if (t.dataset.set) { qty = +t.dataset.set; const n = $("#pNote").value; draw(); $("#pNote").value = n; }
      if (t.hasAttribute("data-addcart")) {
        addToCart(p, qty, cut, $("#pNote").value.trim()); modal.close();
      }
    };
    modal.showModal();
  }

  // ---------- cart ----------
  function addToCart(p, qty, cut, note) {
    const key = p.id + "|" + (cut || "") + "|" + (note || "");
    const ex = cart.find(l => l.key === key);
    ex ? ex.qty = +(ex.qty + qty).toFixed(2) : cart.push({ key, id: p.id, qty, cut, note });
    save(); updateCount(); toast(`✓ ${p.name} agregado`);
  }
  const lines = () => cart.map(l => ({ ...l, p: P.find(x => x.id === l.id) })).filter(l => l.p);
  const subtotal = () => lines().reduce((s, l) => s + l.p.price * l.qty, 0);
  const deliveryFee = () => checkout.mode === "recoger" || subtotal() >= C.freeDeliveryFrom ? 0 : C.deliveryFee;
  const total = () => subtotal() + deliveryFee();
  function updateCount() { $("#cartCount").textContent = cart.length; }

  // ---------- drawer ----------
  const drawer = $("#drawer"), scrim = $("#scrim");
  let step = "cart";
  function openDrawer(s = "cart") { step = s; renderDrawer(); drawer.classList.add("open"); scrim.classList.add("show"); drawer.setAttribute("aria-hidden", "false"); }
  function closeDrawer() { drawer.classList.remove("open"); scrim.classList.remove("show"); drawer.setAttribute("aria-hidden", "true"); }
  $("#openCart").onclick = () => openDrawer("cart");
  $("#closeCart").onclick = closeDrawer; scrim.onclick = closeDrawer;

  function renderDrawer() {
    const body = $("#drawerBody");
    const L = lines();
    if (step === "cart") {
      $("#drawerTitle").textContent = "Su pedido";
      if (!L.length) { body.innerHTML = `<div class="success"><div class="big">🛒</div><p>Su carrito está vacío.</p><button class="btn btn-dark" data-go="shop">Ver productos</button></div>`; return; }
      const sub = subtotal(), left = C.freeDeliveryFrom - sub;
      body.innerHTML = `
        <div class="progress">${left > 0 ? `Le faltan <strong>${cop(left)}</strong> para domicilio gratis 🚚` : `🎉 ¡Tiene domicilio gratis!`}
          <div class="bar"><i style="width:${Math.min(100, sub / C.freeDeliveryFrom * 100)}%"></i></div></div>
        ${L.map((l, i) => `
          <div class="line">
            <div class="ico thumb ${l.p.cat}">${emojiOf(l.p.cat)}</div>
            <div><h4>${l.p.name}</h4>
              <small>${[l.cut, l.note].filter(Boolean).map(esc).join(" · ")}</small>
              <div class="mini-qty"><button data-dq="${i}|-1">−</button><span>${qtyLabel(l.qty, l.p.unit)}</span><button data-dq="${i}|1">+</button></div>
              <button class="rm" data-rm="${i}">Quitar</button></div>
            <strong>${cop(l.p.price * l.qty)}</strong>
          </div>`).join("")}
        <div class="totals">
          <div><span>Subtotal</span><span>${cop(sub)}</span></div>
          <div class="grand"><span>Total estimado</span><span>${cop(sub)}</span></div>
          <small style="color:var(--muted)">Domicilio se calcula en el siguiente paso.</small>
        </div>
        ${sub < C.minOrder ? `<div class="payinfo">Pedido mínimo: ${cop(C.minOrder)}</div>` : ""}
        <button class="btn btn-gold btn-block" data-go="details" ${sub < C.minOrder ? "disabled" : ""}>Continuar</button>`;
    }
    if (step === "details") {
      $("#drawerTitle").textContent = "Entrega";
      const c = checkout;
      body.innerHTML = `
        <div class="seg">
          <button class="opt ${c.mode === "domicilio" ? "active" : ""}" data-mode="domicilio"><strong>🚚 Domicilio</strong><small>${subtotal() >= C.freeDeliveryFrom ? "Gratis" : cop(C.deliveryFee)}</small></button>
          <button class="opt ${c.mode === "recoger" ? "active" : ""}" data-mode="recoger"><strong>🏪 Recoger</strong><small>Sin costo</small></button>
        </div>
        <form class="form" id="detailsForm">
          <input type="text" name="name" placeholder="Nombre completo" required value="${esc(c.name || "")}">
          <input type="tel" name="phone" placeholder="Celular (WhatsApp)" required pattern="[0-9 +]{10,15}" value="${esc(c.phone || "")}">
          ${c.mode === "domicilio" ? `
            <input type="text" name="address" placeholder="Dirección (ej: Cra 45 # 12-30, apto 301)" required value="${esc(c.address || "")}">
            <input type="text" name="barrio" placeholder="Barrio / conjunto" value="${esc(c.barrio || "")}">` : `<div class="payinfo">📍 Recoja en tienda: <a href="${C.mapsUrl}" target="_blank" rel="noopener">ver ubicación</a></div>`}
          <div class="seg">
            <select name="day"><option value="hoy" ${c.day === "hoy" ? "selected" : ""}>Hoy</option><option value="mañana" ${c.day === "mañana" ? "selected" : ""}>Mañana</option></select>
            <select name="slot">${C.deliverySlots.map(s => `<option ${s === c.slot ? "selected" : ""}>${s}</option>`).join("")}</select>
          </div>
          <textarea name="notes" rows="2" placeholder="Notas para el pedido (opcional)">${esc(c.notes || "")}</textarea>
          <button class="btn btn-gold btn-block" type="submit">Elegir forma de pago</button>
          <button class="btn btn-ghost btn-block" type="button" data-go="cart" style="color:#111;border-color:#ddd">← Volver</button>
        </form>`;
      $("#detailsForm").onsubmit = e => {
        e.preventDefault();
        Object.assign(checkout, Object.fromEntries(new FormData(e.target)));
        localStorage.setItem("bm_customer", JSON.stringify({ name: checkout.name, phone: checkout.phone, address: checkout.address, barrio: checkout.barrio, mode: checkout.mode }));
        step = "pay"; renderDrawer();
      };
    }
    if (step === "pay") {
      $("#drawerTitle").textContent = "Pago";
      const pm = C.payments, t = pm.transferencia;
      const opts = [];
      if (pm.contraentrega) opts.push(["contraentrega", "💵 Contraentrega", "Efectivo o datáfono al recibir"]);
      if (t.enabled) opts.push(["transferencia", "📲 Nequi · Bre-B · Transferencia", "Envíe el comprobante por WhatsApp"]);
      if (pm.wompi.enabled) opts.push(["wompi", "💳 Pago en línea", "Tarjeta, PSE, Nequi, Bancolombia (Wompi)"]);
      if (!opts.find(o => o[0] === checkout.pay)) checkout.pay = opts[0][0];
      body.innerHTML = `
        <div class="pay-list">${opts.map(o => `<button class="opt ${checkout.pay === o[0] ? "active" : ""}" data-pay="${o[0]}"><strong>${o[1]}</strong><small>${o[2]}</small></button>`).join("")}</div>
        ${checkout.pay === "transferencia" ? `<div class="payinfo">
            <strong>Nequi / Daviplata:</strong> ${t.nequi}<br><strong>Llave Bre-B:</strong> ${t.breB}<br><strong>Bancolombia:</strong> ${t.bancolombia}<br>
            Transfiera <strong>${cop(total())}</strong> y envíe el comprobante en el chat de WhatsApp que se abrirá.</div>` : ""}
        <div class="totals">
          <div><span>Subtotal</span><span>${cop(subtotal())}</span></div>
          <div><span>Domicilio</span><span>${deliveryFee() ? cop(deliveryFee()) : "Gratis"}</span></div>
          <div class="grand"><span>Total</span><span>${cop(total())}</span></div>
        </div>
        <button class="btn ${checkout.pay === "wompi" ? "btn-gold" : "btn-green"} btn-block" data-place>${checkout.pay === "wompi" ? "Pagar " + cop(total()) : "Confirmar pedido por WhatsApp"}</button>
        <button class="btn btn-ghost btn-block" data-go="details" style="color:#111;border-color:#ddd">← Volver</button>`;
    }
    if (step === "done") {
      $("#drawerTitle").textContent = "¡Gracias!";
      body.innerHTML = `<div class="success"><div class="big">✅</div><h3>Pedido ${esc(checkout.ref)} enviado</h3>
        <p>Jazakallahu khayran. Le confirmaremos por WhatsApp el peso exacto y la hora de entrega.</p>
        <button class="btn btn-dark" data-go="shop">Seguir comprando</button></div>`;
    }
  }

  $("#drawerBody").addEventListener("click", async e => {
    const t = e.target.closest("button"); if (!t) return;
    if (t.dataset.go === "shop") { closeDrawer(); location.hash = "tienda"; return; }
    if (t.dataset.go) { step = t.dataset.go; renderDrawer(); return; }
    if (t.dataset.mode) { checkout.mode = t.dataset.mode; renderDrawer(); return; }
    if (t.dataset.pay) { checkout.pay = t.dataset.pay; renderDrawer(); return; }
    if (t.dataset.rm) { cart.splice(+t.dataset.rm, 1); save(); updateCount(); renderDrawer(); return; }
    if (t.dataset.dq) {
      const [i, d] = t.dataset.dq.split("|").map(Number), l = cart[i], p = P.find(x => x.id === l.id);
      l.qty = +(l.qty + d * p.step).toFixed(2); if (l.qty <= 0) cart.splice(i, 1);
      save(); updateCount(); renderDrawer(); return;
    }
    if (t.hasAttribute("data-place")) placeOrder(t);
  });

  // ---------- order ----------
  function orderMessage() {
    const c = checkout, payName = { contraentrega: "Contraentrega (efectivo/datáfono)", transferencia: "Transferencia Nequi / Bre-B", wompi: "Pago en línea (Wompi)" }[c.pay];
    return [
      `🕌 *Nuevo pedido ${c.ref}* — Bismilah Halal`,
      ``,
      ...lines().map(l => `• ${qtyLabel(l.qty, l.p.unit)} ${l.p.name}${l.cut ? ` (${l.cut})` : ""}${l.note ? ` — ${l.note}` : ""} = ${cop(l.p.price * l.qty)}`),
      ``,
      `Subtotal: ${cop(subtotal())}`,
      `Domicilio: ${deliveryFee() ? cop(deliveryFee()) : "Gratis"}`,
      `*Total: ${cop(total())}*`,
      ``,
      `👤 ${c.name} · ${c.phone}`,
      c.mode === "domicilio" ? `📍 ${c.address}${c.barrio ? ", " + c.barrio : ""}` : `🏪 Recoge en tienda`,
      `🕒 ${c.day}, ${c.slot}`,
      `💳 ${payName}`,
      c.notes ? `📝 ${c.notes}` : ""
    ].filter(x => x !== undefined).join("\n");
  }

  async function placeOrder(btn) {
    checkout.ref = "BM-" + Date.now().toString(36).toUpperCase().slice(-6);
    const history = JSON.parse(localStorage.getItem("bm_orders") || "[]");
    history.unshift({ ref: checkout.ref, date: new Date().toISOString(), cart, total: total() });
    localStorage.setItem("bm_orders", JSON.stringify(history.slice(0, 20)));

    if (checkout.pay === "wompi") {
      btn.disabled = true; btn.textContent = "Conectando con Wompi…";
      try {
        const w = C.payments.wompi, cents = Math.round(total()) * 100;
        const r = await fetch(w.signatureEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reference: checkout.ref, amountInCents: cents, currency: "COP" }) });
        const { signature } = await r.json();
        // aviso del pedido al negocio por WhatsApp en paralelo
        openExt(wa(orderMessage()));
        const u = new URL("https://checkout.wompi.co/p/");
        u.search = new URLSearchParams({ "public-key": w.publicKey, currency: "COP", "amount-in-cents": cents, reference: checkout.ref, "signature:integrity": signature, "redirect-url": w.redirectUrl || location.href.split("#")[0], "customer-data:full-name": checkout.name, "customer-data:phone-number": checkout.phone.replace(/\D/g, "") }).toString();
        location.href = u.toString();
      } catch (err) {
        btn.disabled = false; btn.textContent = "Reintentar pago"; toast("No se pudo conectar con el pago. Intente otra forma de pago.");
      }
      return;
    }
    openExt(wa(orderMessage()));
    cart = []; save(); updateCount(); step = "done"; renderDrawer();
  }

  // ---------- toast ----------
  let tt; function toast(m) { const el = $("#toast"); el.textContent = m; el.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("show"), 1800); }

  // Wompi return (?id=...&env=...) → limpiar carrito
  const txId = new URLSearchParams(location.search).get("id");
  if (txId) {
    const api = C.payments.wompi.publicKey.startsWith("pub_prod") ? "https://production.wompi.co" : "https://sandbox.wompi.co";
    fetch(`${api}/v1/transactions/${encodeURIComponent(txId)}`).then(r => r.json()).then(({ data }) => {
      if (data && data.status === "APPROVED") { cart = []; save(); updateCount(); toast("✅ Pago aprobado. ¡Jazakallahu khayran!"); }
      else toast("El pago no fue aprobado (" + (data ? data.status : "error") + "). Su carrito sigue guardado.");
    }).catch(() => toast("No pudimos verificar el pago. Escríbanos por WhatsApp."));
  }

  renderTabs(); renderGrid(); updateCount();
})();
