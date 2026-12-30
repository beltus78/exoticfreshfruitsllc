/* GA4: count every WhatsApp click (wa.me / api.whatsapp.com links, and window.trackWhatsApp() for buttons that open WhatsApp from code). Never blocks the click. */
(function(){if(window.__waTrack)return;window.__waTrack=1;window.trackWhatsApp=function(u,t){try{if(typeof window.gtag==='function')window.gtag('event','whatsapp_click',{link_url:String(u||'').split('?')[0],link_text:String(t||'').trim().slice(0,60),page_path:location.pathname,transport_type:'beacon'})}catch(e){}};document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';if(/wa\.me\/|whatsapp\.com\/|^whatsapp:/i.test(h))window.trackWhatsApp(h,a.innerText||a.getAttribute('aria-label'))},true)})();
/* GA4 lead events: when a form POST to one of these endpoints succeeds, send generate_lead / sign_up. Never blocks or changes the request. */
(function () {
  var MAP = { "/api/quote": ["generate_lead", "quote"], "/api/contact": ["generate_lead", "contact"], "/api/wholesale": ["generate_lead", "wholesale"], "/api/order": ["generate_lead", "order"], "/api/signup": ["sign_up", "account"] };
  var f = window.fetch;
  if (!f || f.__leadEvents) return;
  var w = function (input, init) {
    var p = f.apply(this, arguments);
    try {
      var u = new URL(typeof input === "string" ? input : input.url, location.href);
      var e = MAP[u.pathname];
      var m = ((init && init.method) || (input && input.method) || "GET").toUpperCase();
      if (e && m === "POST" && u.origin === location.origin) {
        p.then(function (r) {
          if (r.ok && typeof window.gtag === "function") window.gtag("event", e[0], e[0] === "sign_up" ? { method: "email" } : { lead_type: e[1] });
        }, function () {});
      }
    } catch (_) {}
    return p;
  };
  w.__leadEvents = true;
  window.fetch = w;
})();
/* Exotic Fresh Fruits — cart, filters, checkout, wholesale and contact forms. No dependencies. */
(function () {
  var KEY = "eff-cart";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var D = window.__D || {};
  var usd = function (n) { return "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
  var usd0 = function (n) { return "$" + Math.round(n).toLocaleString("en-US"); };
  var escH = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  function read() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || "{}"); var o = {}; if (v && typeof v === "object" && !Array.isArray(v)) for (var k in v) { var q = Math.floor(+v[k]); if (q > 0) o[k] = Math.min(q, 50); } return o; } catch (e) { return {}; }
  }
  function write(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} count(); }
  function count() { var o = read(), n = 0; for (var k in o) n += o[k]; $$("[data-cartcount]").forEach(function (b) { b.textContent = n || ""; }); }
  count();

  var toastEl;
  function toast(html) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.innerHTML = html; toastEl.classList.add("on");
    clearTimeout(toastEl._t); toastEl._t = setTimeout(function () { toastEl.classList.remove("on"); }, 3800);
  }

  document.addEventListener("click", function (e) {
    var t = e.target;
    var b = t.closest && t.closest("[data-add]");
    if (b) {
      var slug = b.getAttribute("data-add"), o = read(), q = 1;
      if (b.hasAttribute("data-withqty")) { var qi = $("[data-qty]"); q = Math.max(1, Math.min(50, Math.floor(+(qi && qi.value) || 1))); }
      o[slug] = Math.min(50, (o[slug] || 0) + q); write(o);
      b.classList.add("done"); var old = b.textContent; b.textContent = "Added ✓"; setTimeout(function () { b.classList.remove("done"); b.textContent = old; }, 1600);
      toast('Added to your cart. <a href="/cart">Checkout →</a>');
      return;
    }
    var qb = t.closest && t.closest("[data-q]");
    if (qb) {
      var inp = qb.parentNode.querySelector("input");
      var min = +inp.min || 0, max = +inp.max || 999;
      inp.value = Math.max(min, Math.min(max, (Math.floor(+inp.value) || 0) + (+qb.getAttribute("data-q"))));
      inp.dispatchEvent(new Event("input", { bubbles: true }));
      return;
    }
    var pal = t.closest && t.closest("[data-pallet]");
    if (pal) {
      var pi = pal.parentNode.querySelector("input");
      pi.value = (Math.floor(+pi.value) || 0) + (+pal.getAttribute("data-pallet"));
      pi.dispatchEvent(new Event("input", { bubbles: true }));
      return;
    }
    var bur = t.closest && t.closest("[data-burger]");
    if (bur) { var open = document.body.classList.toggle("nav-open"); bur.setAttribute("aria-expanded", open ? "true" : "false"); }
  });

  // ---------- listing filters ----------
  var f = $("[data-filters]"), list = $("[data-list]");
  if (f && list) {
    var cards = $$("[data-p]", list), out = $("[data-count-out]", f), empty = $("[data-empty]"), orig = cards.slice();
    var apply = function () {
      var so = f.elements.sort.value, q = (f.elements.q.value || "").toLowerCase().trim();
      var shown = cards.filter(function (c) { var ok = !q || c.dataset.q.indexOf(q) >= 0; c.hidden = !ok; return ok; });
      var sorted = orig.slice();
      // Items without a price ("Price on request") always sort last.
      if (so) sorted.sort(function (a, b) { var pa = a.dataset.price, pb = b.dataset.price; if (!pa || !pb) return (pa ? 0 : 1) - (pb ? 0 : 1); return so === "price-asc" ? pa - pb : pb - pa; });
      sorted.forEach(function (c) { list.appendChild(c); });
      out.textContent = shown.length + (shown.length === 1 ? " item" : " items");
      if (empty) empty.hidden = shown.length > 0;
    };
    f.addEventListener("input", apply); f.addEventListener("change", apply); apply();
  }

  // ---------- sticky mobile CTA bar: slide away while a lead form or the footer is on screen ----------
  var bar = $(".mcta");
  if (bar && "IntersectionObserver" in window) {
    var seen = new Set();
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) seen.add(x.target); else seen.delete(x.target); }); bar.classList.toggle("off", seen.size > 0); });
    $$("#quote-form, #quote, .ft").forEach(function (el) { io.observe(el); });
  }

  // ---------- form helper ----------
  function post(form, url, data, onOk) {
    var err = $("[data-err]", form), btn = $("button[type=submit]", form), label = btn.textContent;
    err.hidden = true; btn.disabled = true; btn.textContent = "Sending…";
    fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
      .then(function (j) { if (j && j.ok) onOk(j); else throw new Error((j && j.error) || "Something went wrong. Please try again."); })
      .catch(function (e) { err.textContent = e.message; err.hidden = false; btn.disabled = false; btn.textContent = label; err.scrollIntoView({ block: "center", behavior: "smooth" }); });
  }
  function formData(form) { var o = {}; $$("input,select,textarea", form).forEach(function (el) { if (!el.name) return; o[el.name] = el.type === "checkbox" ? el.checked : el.value; }); return o; }
  function invalid(form) {
    var bad = $$("[required]", form).filter(function (el) { return el.type === "checkbox" ? !el.checked : !String(el.value).trim(); })[0];
    if (!bad) { var em = $("input[type=email]", form); if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value.trim())) bad = em; }
    if (bad) { var err = $("[data-err]", form); err.textContent = bad.type === "email" ? "Please enter a valid email address." : bad.type === "checkbox" ? "Please accept the terms of sale." : "Please fill in all required fields."; err.hidden = false; bad.focus(); return true; }
    return false;
  }

  // ---------- cart + checkout ----------
  var cartEl = $("[data-cart]");
  if (cartEl && D.catalog) {
    var render = function () {
      var o = read(), keys = Object.keys(o).filter(function (s) { return D.catalog[s]; });
      if (keys.length !== Object.keys(o).length) { var c = {}; keys.forEach(function (k) { c[k] = o[k]; }); write(c); }
      var form = $("[data-checkout]");
      if (!keys.length) { cartEl.innerHTML = '<h2 class="h3" style="margin-top:0">Your cart is empty</h2><p>Find something juicy in the shop.</p><p><a class="btn btn-mango" href="/shop">Shop fruit</a></p>'; form.hidden = true; return; }
      form.hidden = false;
      var total = 0, toCA = $("[data-country]", form).value === "CA";
      cartEl.innerHTML = '<h2 class="h3" style="margin-top:0">Your order</h2>' + keys.map(function (s) {
        var p = D.catalog[s], q = o[s]; total += p.p * q;
        return '<div class="cart-row"><img src="' + escH(p.i) + '" alt=""><div><h3>' + escH(p.n) + "</h3><p>" + escH(p.k) + " · " + usd(p.p) + ' each</p><label class="qty"><span class="sr">Quantity</span><button type="button" data-q="-1" aria-label="Less">−</button><input type="number" min="0" max="50" value="' + q + '" data-cq="' + escH(s) + '"><button type="button" data-q="1" aria-label="More">+</button></label><button type="button" class="rm" data-rm="' + escH(s) + '">Remove</button></div><b>' + usd(p.p * q) + "</b></div>";
      }).join("") + '<p class="cart-tot"><span>Cold shipping</span><span>' + (toCA ? "quoted by email" : "Free") + '</span></p><p class="cart-tot big"><span>' + (toCA ? "Fruit subtotal" : "Total (USD)") + "</span><span>" + usd(total) + "</span></p>" +
        (window.__CUR === "CAD" ? '<p class="note">Prices are in US dollars.</p>' : "") + '<p class="note">' + (toCA ? "We email your final total with shipping to Canada and the payment details. Nothing is charged before you accept it." : "Free shipping to the lower 48 states and DC. We email the payment details after you place your order.") + "</p>";
    };
    cartEl.addEventListener("input", function (e) { var i = e.target.closest("[data-cq]"); if (!i) return; var o = read(), q = Math.floor(+i.value) || 0; if (q > 0) o[i.getAttribute("data-cq")] = Math.min(50, q); else delete o[i.getAttribute("data-cq")]; write(o); render(); });
    cartEl.addEventListener("click", function (e) { var r = e.target.closest("[data-rm]"); if (r) { var o = read(); delete o[r.getAttribute("data-rm")]; write(o); render(); } });
    render();

    var form = $("[data-checkout]"), ctry = $("[data-country]", form), reg = $("[data-region]", form);
    var setRegions = function () {
      var ca = ctry.value === "CA";
      reg.innerHTML = (ca ? D.ca : D.us).map(function (s) { return "<option>" + s + "</option>"; }).join("");
      $("[data-region-label]", form).textContent = ca ? "Province" : "State";
      $("[data-postal-label]", form).textContent = ca ? "Postal code" : "ZIP code";
    };
    ctry.addEventListener("change", function () { setRegions(); render(); });
    if (window.__CUR === "CAD") { ctry.value = "CA"; setRegions(); render(); }
    $("[data-gift]", form).addEventListener("change", function (e) { $("[data-giftmsg]", form).hidden = !e.target.checked; });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (invalid(form)) return;
      var d = formData(form); d.items = read();
      if (!d.gift) d.giftMessage = "";
      post(form, "/api/order", d, function (j) { write({}); location.href = "/thanks?" + (j.country === "CA" ? "k=ca&" : "") + "n=" + encodeURIComponent(j.orderNumber); });
    });
  }

  // ---------- wholesale ----------
  var ws = $("[data-wholesale]");
  if (ws && D.cases) {
    var est = $("[data-est]", ws), box = $(".ws-total", ws), minmsg = $("[data-minmsg]", ws);
    var calc = function () {
      var t = 0, items = {};
      $$("[data-case]", ws).forEach(function (row) {
        var s = row.getAttribute("data-case"), q = Math.max(0, Math.floor(+$("input", row).value) || 0);
        row.classList.toggle("on", q > 0);
        if (q > 0) { items[s] = q; t += q * D.cases[s].f; }
      });
      est.textContent = usd0(t);
      var ok = t >= D.min;
      box.classList.toggle("ok-min", ok);
      minmsg.textContent = ok ? "✓ Minimum order reached" : "Minimum order " + usd0(D.min) + (t > 0 ? " — add " + usd0(D.min - t) + " more" : "");
      return { t: t, items: items };
    };
    ws.addEventListener("input", calc); calc();
    ws.addEventListener("submit", function (e) {
      e.preventDefault();
      if (invalid(ws)) return;
      var c = calc(), d = formData(ws);
      if (!Object.keys(c.items).length && !d.exotic.trim()) { var er = $("[data-err]", ws); er.textContent = "Please choose at least one case, or list the fruit you need."; er.hidden = false; return; }
      if (!d.exotic.trim() && c.t < D.min) { var er2 = $("[data-err]", ws); er2.textContent = "The minimum wholesale order is " + usd0(D.min) + ". Please add more cases."; er2.hidden = false; return; }
      d.items = c.items;
      Object.keys(d).forEach(function (k) { if (k.indexOf("qty_") === 0) delete d[k]; });
      post(ws, "/api/wholesale", d, function (j) { location.href = "/thanks?k=wholesale&n=" + encodeURIComponent(j.requestNumber); });
    });
  }

  // ---------- contact ----------
  var cf = $("[data-contact]");
  if (cf) cf.addEventListener("submit", function (e) {
    e.preventDefault();
    if (invalid(cf)) return;
    post(cf, "/api/contact", formData(cf), function () { cf.reset(); $("[data-ok]", cf).hidden = false; var b = $("button[type=submit]", cf); b.disabled = false; b.textContent = "Send message"; });
  });
})();
