function pe() {
  if (typeof window > "u") return !1;
  if (window.lnDebug === !0 || window.lnCore && window.lnCore._debugSink) return !0;
  if (typeof document < "u") {
    if (document.documentElement && document.documentElement.hasAttribute("data-ln-debug")) return !0;
    if (document.body)
      return document.body.hasAttribute("data-ln-debug") || document.body.querySelector("[data-ln-debug]") !== null;
  }
  return !1;
}
function Ke(t) {
  if (typeof window > "u") return !1;
  if (window.lnDebug === !0) return !0;
  if (window.lnCore && window.lnCore._debugIsContained)
    return t ? window.lnCore._debugIsContained(t) : window.lnCore._debugSink !== null;
  if (t && t.closest) {
    const e = t.closest("[data-ln-debug]");
    return !(!e || typeof document < "u" && e === document.documentElement);
  }
  return typeof document < "u" && document.body ? document.body.hasAttribute("data-ln-debug") : !1;
}
if (typeof window < "u" && (window.lnCore = window.lnCore || {}, !window.lnCore._warnBound)) {
  window.lnCore._warnBound = !0;
  const t = console.warn;
  console.warn = function(...e) {
    if (typeof e[0] == "string" && (e[0].startsWith("[ln-") || e[0].startsWith("[lnCore"))) {
      let d = null;
      for (let p = 1; p < e.length; p++)
        if (e[p] && e[p].nodeType === 1) {
          d = e[p];
          break;
        }
      if (!Ke(d))
        return;
    }
    t.apply(console, e);
  };
}
function Ki(t, e) {
  window.lnCore = window.lnCore || {}, window.lnCore._debugSink = t, window.lnCore._debugIsContained = e || null;
}
function ji(t) {
  window.lnCore = window.lnCore || {}, window.lnCore._persistSink = t;
}
function L(t, e, n) {
  const d = n || {};
  window.lnCore._debugSink && window.lnCore._debugSink("event", e, t, d), t.dispatchEvent(new CustomEvent(e, {
    bubbles: !0,
    detail: d
  }));
}
function W(t, e, n) {
  const d = n || {};
  window.lnCore._debugSink && window.lnCore._debugSink("event", e, t, d);
  const p = new CustomEvent(e, {
    bubbles: !0,
    cancelable: !0,
    detail: d
  });
  return t.dispatchEvent(p), p;
}
function On(t, e, n) {
  t._applyFilterAndSort(), t._vStart = -1, t._vEnd = -1, t._render(), t._updateFooter();
  const d = {
    sort: t.currentSort,
    filters: t.currentFilters,
    search: t.currentSearch
  };
  d[n] = t.name, L(t.dom, e, d);
}
function ft(t, e) {
  if (!document.body) {
    document.addEventListener("DOMContentLoaded", function() {
      ft(t, e);
    }), console.warn("[" + e + '] Script loaded before <body> — add "defer" to your <script> tag');
    return;
  }
  t();
}
function $t(t) {
  return !!(t.offsetWidth || t.offsetHeight || t.getClientRects().length);
}
function xt(t) {
  return !!(!t || t.ctrlKey || t.metaKey || t.shiftKey || t.altKey || typeof t.button == "number" && t.button !== 0);
}
function Wi(t) {
  if (!t) return !1;
  if (typeof t.closest == "function")
    return !!t.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])');
  const e = String(t.tagName || "").toLowerCase();
  return e === "input" || e === "textarea" || e === "select" || !!t.isContentEditable;
}
function je(t) {
  return !!(!t || t.disabled || typeof t.getAttribute == "function" && t.getAttribute("aria-disabled") === "true" || typeof t.closest == "function" && t.closest("[inert]"));
}
function Vi(t, e) {
  return !t || !document.contains(t) || je(t) || e && typeof t[e] != "function" ? !1 : $t(t);
}
function Nn(t, e) {
  if (t.ctrlKey || t.metaKey || t.shiftKey || t.altKey || t.button !== 0 || !e) return !1;
  const n = e.getAttribute("href");
  return !(!n || e.getAttribute("target") === "_blank" || e.hasAttribute("download") || n.startsWith("mailto:") || n.startsWith("tel:") || n === "#" || n.startsWith("#") || e.hostname && e.hostname !== window.location.hostname);
}
function yt(t) {
  return t.hasAttribute("value") ? t.getAttribute("value") : t.hasAttribute("data-ln-value") ? t.getAttribute("data-ln-value") : t.tagName === "TIME" && t.hasAttribute("datetime") ? t.getAttribute("datetime") : t.textContent.trim();
}
function Mn(t) {
  const e = t.querySelector('input[name="_method"]');
  return ((e && e.value !== "" ? e.value : t.method) || "").toUpperCase();
}
function We(t, e) {
  const n = !!(e && e.typed), d = e && e.exclude, p = {}, m = t.elements, c = {};
  if (n)
    for (let u = 0; u < m.length; u++) {
      const h = m[u];
      h.name && h.type === "checkbox" && !h.disabled && (c[h.name] = (c[h.name] || 0) + 1);
    }
  for (let u = 0; u < m.length; u++) {
    const h = m[u];
    if (!(!h.name || h.disabled || h.type === "file" || h.type === "submit" || h.type === "button") && !(d && h.matches && h.matches(d)))
      if (h.type === "checkbox")
        n && c[h.name] === 1 ? p[h.name] = h.checked : (p[h.name] || (p[h.name] = []), h.checked && p[h.name].push(h.value));
      else if (h.type === "radio")
        h.checked && (p[h.name] = h.value);
      else if (h.type === "select-multiple") {
        p[h.name] = [];
        for (let l = 0; l < h.options.length; l++)
          h.options[l].selected && p[h.name].push(h.options[l].value);
      } else if (n && h.type === "hidden")
        p[h.name] = h.value;
      else if (n && (h.type === "number" || h.type === "range")) {
        const l = Number(h.value);
        p[h.name] = h.value === "" || isNaN(l) ? null : l;
      } else
        p[h.name] = h.value;
  }
  return p;
}
function le(t) {
  if (typeof t != "string") return !!t;
  const e = t.trim().toLowerCase();
  return e !== "false" && e !== "0" && e !== "" && e !== "off" && e !== "no";
}
function Ve(t, e) {
  const n = t.elements, d = [], p = {};
  for (let m = 0; m < n.length; m++) {
    const c = n[m];
    c.name && c.type === "checkbox" && (p[c.name] = (p[c.name] || 0) + 1);
  }
  for (let m = 0; m < n.length; m++) {
    const c = n[m];
    if (c.type === "file" || c.type === "submit" || c.type === "button") continue;
    const u = c.getAttribute("data-ln-fill-as") || c.name;
    if (!u || !(u in e)) continue;
    const h = e[u];
    if (c.type === "checkbox") {
      if (Array.isArray(h))
        c.checked = h.indexOf(c.value) !== -1;
      else if (p[c.name] > 1) {
        const l = String(h).split(",").map(function(_) {
          return _.trim();
        });
        c.checked = l.indexOf(c.value) !== -1;
      } else
        c.checked = le(h);
      d.push(c);
    } else if (c.type === "radio")
      c.checked = c.value === String(h), d.push(c);
    else if (c.type === "select-multiple") {
      if (Array.isArray(h))
        for (let l = 0; l < c.options.length; l++)
          c.options[l].selected = h.indexOf(c.options[l].value) !== -1;
      d.push(c);
    } else
      c.value = h, c.tagName === "SELECT" && h != null && c.setAttribute("data-ln-value", h), d.push(c);
  }
  return d;
}
function $e(t, e, { get: n, set: d }) {
  Object.defineProperty(t, "value", {
    get: function() {
      return n ? n.call(this) : e.get.call(this);
    },
    set: function(p) {
      d ? d.call(this, p, (m) => e.set.call(this, m)) : e.set.call(this, p);
    },
    configurable: !0
  });
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.coerceBool = le, window.lnCore.populateForm = Ve, window.lnCore.serializeForm = We, window.lnCore.resolveFormMethod = Mn);
function wt(...t) {
  return t.filter((e) => e != null && e !== "").map((e, n) => n === 0 ? e.replace(/\/+$/, "") : e.replace(/^\/+/, "").replace(/\/+$/, "")).filter(Boolean).join("/");
}
function Kt(t, e) {
  return Object.assign({
    "Content-Type": "application/json",
    Accept: "application/json"
  }, t, e ? { Authorization: e } : null);
}
function Fn(t, e = "ln-core") {
  try {
    return t ? JSON.parse(t) : {};
  } catch (n) {
    return console.error(`[${e}] Invalid headers JSON:`, n), {};
  }
}
const Pn = {};
function $i(t, e) {
  Pn[t] = e;
}
function Gi(t) {
  return Pn[t] || { ingress: (e) => e, egress: (e) => e };
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.registerDataMapper = $i, window.lnCore.getDataMapper = Gi);
function J(t) {
  const e = t ? t.closest("[lang]") : null, n = (e ? e.getAttribute("lang") || e.lang : null) || (typeof document < "u" && document.documentElement ? document.documentElement.getAttribute("lang") || document.documentElement.lang : null) || (typeof navigator < "u" ? navigator.language : null);
  return n ? n.trim() : "en-US";
}
function me() {
  typeof window > "u" || (window.lnCore = window.lnCore || {}, !window.lnCore._localeObserverBound && (window.lnCore._localeObserverBound = !0, ft(function() {
    new MutationObserver(function() {
      L(document, "ln-core:locale-change", {});
    }).observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["lang"],
      subtree: !0
    });
  }, "ln-core")));
}
const Bn = {};
function Hn(t, e) {
  if (!t || typeof e != "object") return;
  const n = t.toLowerCase().split("-")[0];
  Bn[n] = e;
}
function Tt(t) {
  if (!t) return null;
  const e = t.toLowerCase().split("-")[0];
  return Bn[e] || null;
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.registerLocaleFallback = Hn, window.lnCore.getLocaleFallback = Tt, window.lnCore.ensureLocaleObserver = me);
const ye = {};
function ce(t, e) {
  ye[t] || (ye[t] = document.querySelector('[data-ln-template="' + t + '"]'));
  const n = ye[t];
  return n ? n.content.cloneNode(!0) : (console.warn("[" + (e || "ln-core") + '] Template "' + t + '" not found'), null);
}
function et(t, e, n) {
  if (t) {
    const d = t.querySelector('[data-ln-template="' + e + '"]');
    if (d) return d.content.cloneNode(!0);
  }
  return ce(e, n);
}
function dt(t, e) {
  if (!t || !e) return t;
  const n = t.querySelectorAll("[data-ln-field]");
  for (let c = 0; c < n.length; c++) {
    const u = n[c], h = u.getAttribute("data-ln-field");
    e[h] != null && (u.textContent = e[h]);
  }
  const d = t.querySelectorAll("[data-ln-attr]");
  for (let c = 0; c < d.length; c++) {
    const u = d[c], h = u.getAttribute("data-ln-attr").split(",");
    for (let l = 0; l < h.length; l++) {
      const _ = h[l].trim().split(":");
      if (_.length !== 2) continue;
      const v = _[0].trim(), b = _[1].trim();
      e[b] != null && u.setAttribute(v, e[b]);
    }
  }
  const p = t.querySelectorAll("[data-ln-show]");
  for (let c = 0; c < p.length; c++) {
    const u = p[c], h = u.getAttribute("data-ln-show");
    h in e && u.classList.toggle("hidden", !e[h]);
  }
  const m = t.querySelectorAll("[data-ln-class]");
  for (let c = 0; c < m.length; c++) {
    const u = m[c], h = u.getAttribute("data-ln-class").split(",");
    for (let l = 0; l < h.length; l++) {
      const _ = h[l].trim().split(":");
      if (_.length !== 2) continue;
      const v = _[0].trim(), b = _[1].trim();
      b in e && u.classList.toggle(v, !!e[b]);
    }
  }
  return t;
}
function Qi(t, e) {
  t.matches && t.matches("[data-ln-form], [data-ln-fillable]") && (window.lnCore._debugSink && window.lnCore._debugSink("event", "ln-fill", t, e ?? null), t.dispatchEvent(new CustomEvent("ln-fill", { detail: e ?? null, bubbles: !0 })));
  const n = t.querySelectorAll("[data-ln-form], [data-ln-fillable]");
  for (let d = 0; d < n.length; d++)
    window.lnCore._debugSink && window.lnCore._debugSink("event", "ln-fill", n[d], e ?? null), n[d].dispatchEvent(new CustomEvent("ln-fill", { detail: e ?? null, bubbles: !0 }));
  return t;
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore._fillBound || (window.lnCore._fillBound = !0, document.addEventListener("ln-fill", function(t) {
  if (!(!t.target.matches || !t.target.matches("[data-ln-fillable]")))
    if (t.detail)
      dt(t.target, t.detail);
    else {
      const e = t.target.querySelectorAll("[data-ln-field]");
      for (let n = 0; n < e.length; n++)
        e[n].textContent = "";
    }
})));
function Jt(t, e) {
  if (!t || !e) return t;
  const n = document.createTreeWalker(t, NodeFilter.SHOW_TEXT);
  for (; n.nextNode(); ) {
    const m = n.currentNode;
    m.textContent.indexOf("{{") !== -1 && (m.textContent = m.textContent.replace(
      /\{\{\s*(\w+)\s*\}\}/g,
      function(c, u) {
        return e[u] !== void 0 ? e[u] : "";
      }
    ));
  }
  const d = function(m, c) {
    return e[c] !== void 0 ? e[c] : "";
  }, p = Array.from(t.querySelectorAll("*"));
  t.nodeType === 1 && p.push(t);
  for (let m = 0; m < p.length; m++) {
    const c = p[m], u = c.attributes;
    for (let h = 0; h < u.length; h++) {
      const l = u[h];
      l.value.indexOf("{{") !== -1 && c.setAttribute(l.name, l.value.replace(/\{\{\s*(\w+)\s*\}\}/g, d));
    }
  }
  return t;
}
function Xi(t, e, n, d, p, m) {
  const c = {};
  for (let h = 0; h < t.children.length; h++) {
    const l = t.children[h], _ = l.getAttribute("data-ln-render-key");
    _ && (c[_] = l);
  }
  const u = document.createDocumentFragment();
  for (let h = 0; h < e.length; h++) {
    const l = e[h], _ = String(d(l));
    let v = c[_];
    if (v)
      p(v, l, h);
    else {
      const b = ce(n, m);
      if (!b || (Jt(b, l), v = b.firstElementChild, !v)) continue;
      v.setAttribute("data-ln-render-key", _), p(v, l, h);
    }
    u.appendChild(v);
  }
  t.textContent = "", t.appendChild(u);
}
function Ge(t, e) {
  const n = {}, d = t.querySelectorAll("[" + e + "]");
  for (let p = 0; p < d.length; p++)
    n[d[p].getAttribute(e)] = d[p].textContent, d[p].remove();
  return n;
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.fillTemplate = Jt, window.lnCore.fill = dt, window.lnCore.lnFill = Qi, window.lnCore.renderList = Xi);
function K(t, e, n) {
  const d = t.getAttribute(e);
  return d === null ? n : d;
}
function Ht(t, e, n) {
  const d = parseInt(t.getAttribute(e), 10);
  return isNaN(d) ? n : d;
}
function At(t, e, n = !1) {
  const d = t.getAttribute(e);
  if (d === null) return !!n;
  const p = d.trim().toLowerCase();
  return !(p === "false" || p === "0");
}
function Qe(t, e) {
  return (t.getAttribute(e) || "").split(",").map((n) => n.trim()).filter(Boolean);
}
const ve = /* @__PURE__ */ new Map();
function Un(t, e) {
  const n = (t ? t.join("|") : "") + "::" + e;
  if (ve.has(n)) return ve.get(n);
  const d = new Set(t || []), p = function(m, c) {
    const u = m.getAttribute(c);
    return u !== null && d.has(u) ? u : e;
  };
  return ve.set(n, p), p;
}
function zn(t, e, n) {
  const d = parseFloat(t.getAttribute(e));
  return isNaN(d) ? n : d;
}
function Xe(t, e, n) {
  const d = t.getAttribute(e);
  if (!d) return n;
  try {
    return JSON.parse(d);
  } catch {
    return n;
  }
}
function Kn(t, e, n, d, p) {
  if (!t || e === null) return !0;
  const m = d || "ln-component", c = t.type;
  if (c === "trigger" || c === "marker" || c === "string" || c === "list" || !c || e === "" && t.fallback !== void 0)
    return !0;
  const u = (h) => {
    p ? console.warn(h, p) : console.warn(h);
  };
  if (c === "boolean") {
    const h = e.trim().toLowerCase();
    return h !== "" && h !== "true" && h !== "false" && h !== "1" && h !== "0" ? (u(`[${m}] Invalid value "${e}" for boolean attribute "${n}". Allowed: "true", "false", or presence-only.`), !1) : !0;
  }
  if (c === "enum") {
    const h = t.values || [];
    return h.includes(e) ? !0 : (u(`[${m}] Invalid value "${e}" for attribute "${n}". Allowed: ${h.join(", ")}. Fallback: "${t.fallback}".`), !1);
  }
  if (c === "integer") {
    if (!/^-?\d+$/.test(e))
      return u(`[${m}] Invalid integer "${e}" for attribute "${n}". Fallback: ${t.fallback}.`), !1;
    const h = parseInt(e, 10);
    return t.min !== void 0 && h < t.min ? (u(`[${m}] Value ${h} for attribute "${n}" is less than min (${t.min}).`), !1) : t.max !== void 0 && h > t.max ? (u(`[${m}] Value ${h} for attribute "${n}" is greater than max (${t.max}).`), !1) : !0;
  }
  if (c === "float")
    return isNaN(Number(e)) ? (u(`[${m}] Invalid float "${e}" for attribute "${n}". Fallback: ${t.fallback}.`), !1) : !0;
  if (c === "json")
    try {
      return JSON.parse(e), !0;
    } catch (h) {
      return u(`[${m}] Invalid JSON for attribute "${n}": ${h.message}. Fallback: ${t.fallback}.`), !1;
    }
  return !0;
}
function X(t, e, n) {
  for (const d in n) {
    const [p, m, c] = n[d];
    Object.defineProperty(t, d, {
      // Getter only, no setter — assignment throws in strict mode (ES
      // modules are strict). Deliberate: it forbids a drifting copy.
      get: function() {
        return p(e, m, c);
      },
      enumerable: !0,
      configurable: !0
    });
  }
  return t;
}
function Y(t) {
  const e = {};
  for (const n in t) {
    const d = t[n];
    if (!d || !d.prop) continue;
    let p = d.read;
    if (!p && d.type)
      switch (d.type) {
        case "enum":
          p = Un(d.values, d.fallback);
          break;
        case "integer":
          p = Ht;
          break;
        case "float":
          p = zn;
          break;
        case "boolean":
          p = At;
          break;
        case "list":
          p = Qe;
          break;
        case "json":
          p = Xe;
          break;
        case "string":
        default:
          p = K;
          break;
      }
    p || (p = K), e[d.prop] = [p, n, d.fallback];
  }
  return e;
}
function Yi(t) {
  const e = {};
  for (const n in t) {
    const d = t[n];
    d && d.effect && (e[n] = d.effect);
  }
  return Object.keys(e).length ? e : null;
}
function Ji(t) {
  if (t.onAttrChange && !t.declared) return null;
  const e = /* @__PURE__ */ new Set();
  if (t.effects) for (const n in t.effects) e.add(n);
  if (t.onAttrChange && t.declared) for (const n of t.declared) e.add(n);
  return e;
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.defineAttrs = X, window.lnCore.attrSpec = Y, window.lnCore.attrStr = K, window.lnCore.attrInt = Ht, window.lnCore.attrBool = At, window.lnCore.attrList = Qe, window.lnCore.attrEnum = Un, window.lnCore.attrFloat = zn, window.lnCore.attrJson = Xe);
function de(t, e) {
  if (!t[e.attribute]) {
    window.lnCore._persistSink && t.hasAttribute && t.hasAttribute("data-ln-persist") && window.lnCore._persistSink(t, e.selector);
    try {
      t[e.attribute] = new e.ComponentFn(t);
    } catch (n) {
      console.error("[" + e.attribute + "] init failed", t, n);
    }
  }
}
function jn(t, e, n, d) {
  if (t.nodeType !== 1) return;
  const m = e.indexOf("[") !== -1 || e.indexOf(".") !== -1 || e.indexOf("#") !== -1 ? e : "[" + e + "]", c = { selector: e, attribute: n, ComponentFn: d };
  if (t.matches && t.matches(m) && de(t, c), t.querySelectorAll) {
    const u = t.querySelectorAll(m);
    for (let h = 0; h < u.length; h++)
      de(u[h], c);
  }
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore._bootHolds = window.lnCore._bootHolds || 0, window.lnCore._bootQueue = window.lnCore._bootQueue || []);
function Zi() {
  typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore._bootHolds = (window.lnCore._bootHolds || 0) + 1);
}
function we() {
  if (typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore._bootHolds = Math.max(0, (window.lnCore._bootHolds || 0) - 1), window.lnCore._bootHolds === 0 && window.lnCore._bootQueue)) {
    const t = window.lnCore._bootQueue;
    window.lnCore._bootQueue = [];
    for (let e = 0; e < t.length; e++)
      t[e]();
  }
}
function Wn() {
  return typeof window < "u" && window.lnCore && window.lnCore._bootHolds || 0;
}
function ut(t) {
  typeof window < "u" ? (window.lnCore = window.lnCore || {}, window.lnCore._bootHolds = window.lnCore._bootHolds || 0, window.lnCore._bootQueue = window.lnCore._bootQueue || [], window.lnCore._bootHolds > 0 ? window.lnCore._bootQueue.push(t) : setTimeout(t, 0)) : t();
}
function Vn() {
  window.lnCore = window.lnCore || {};
  const t = window.lnCore._attrRegistry = window.lnCore._attrRegistry || { byAttr: /* @__PURE__ */ new Map(), reactive: [], persist: [] };
  return t.byReactive = t.byReactive || /* @__PURE__ */ new Map(), t.reactiveWildcard = t.reactiveWildcard || [], t;
}
function $n(t) {
  const e = Vn(), n = t.observed || [];
  for (let d = 0; d < n.length; d++) {
    const p = n[d];
    e.byAttr.has(p) || e.byAttr.set(p, []), e.byAttr.get(p).push(t);
  }
  if (e.byDeclaredAttr = e.byDeclaredAttr || /* @__PURE__ */ new Map(), t.attributes)
    for (const d in t.attributes) {
      e.byDeclaredAttr.has(d) || e.byDeclaredAttr.set(d, []);
      const p = e.byDeclaredAttr.get(d);
      p.some((m) => m.componentTag === t.componentTag) || p.push({
        spec: t.attributes[d],
        componentTag: t.componentTag
      });
    }
  if (t.onAttrChange || t.effects) {
    e.reactive.push(t);
    const d = Ji(t);
    if (d === null)
      e.reactiveWildcard.push(t);
    else
      for (const p of d)
        e.byReactive.has(p) || e.byReactive.set(p, []), e.byReactive.get(p).push(t);
  }
  t.persist && e.persist.push(t);
}
function an(t, e, n, d) {
  for (let p = 0; p < t.length; p++) {
    const m = t[p];
    if (!e[m.attribute]) continue;
    const c = m.effects && m.effects[n];
    c ? c(e, n, d) : m.onAttrChange && (!m.declared || m.declared.has(n)) && m.onAttrChange(e, n, d);
  }
}
function tr(t) {
  const e = t.attributeName, n = e.indexOf("data-ln-") === 0, d = Vn(), p = d.byAttr.get(e), m = pe() && d.byDeclaredAttr && d.byDeclaredAttr.has(e);
  if (!n && !p && !m)
    return;
  const c = t.target;
  if (t.oldValue !== c.getAttribute(e)) {
    if (m && Ke(c)) {
      const u = d.byDeclaredAttr.get(e), h = c.getAttribute(e);
      for (let l = 0; l < u.length; l++)
        Kn(u[l].spec, h, e, u[l].componentTag, c);
    }
    if (window.lnCore._debugSink && (n || p) && window.lnCore._debugSink("attr", e, c, { oldValue: t.oldValue, newValue: c.getAttribute(e) }), n) {
      const u = d.byReactive.get(e);
      u && an(u, c, e, t.oldValue), d.reactiveWildcard.length && an(d.reactiveWildcard, c, e, t.oldValue);
    }
    if (p)
      for (let u = 0; u < p.length; u++) {
        const h = p[u];
        if (h.handler) {
          h.handler(c, e, t.oldValue);
          continue;
        }
        h.onAttributeChange && c[h.attribute] ? h.onAttributeChange(c, e) : (jn(c, h.selector, h.attribute, h.ComponentFn), h.onInit && h.onInit(c));
      }
  }
}
function Gn() {
  window.lnCore = window.lnCore || {}, !window.lnCore._attrObserverBound && (window.lnCore._attrObserverBound = !0, ft(function() {
    new MutationObserver(function(e) {
      for (let n = 0; n < e.length; n++)
        try {
          tr(e[n]);
        } catch (d) {
          console.error("[ln-core] mutation handler failed", e[n].target, d);
        }
    }).observe(document.body, {
      attributes: !0,
      subtree: !0,
      attributeOldValue: !0
    });
  }, "ln-core"));
}
function Ye() {
  return window.lnCore = window.lnCore || {}, window.lnCore._lifecycleRegistry = window.lnCore._lifecycleRegistry || [];
}
function Je() {
  return window.lnCore = window.lnCore || {}, window.lnCore._subtreeRegistry = window.lnCore._subtreeRegistry || [];
}
function ln(t, e) {
  if (!document.contains(t))
    if (e.attribute) {
      const n = t[e.attribute];
      if (n && typeof n.destroy == "function")
        try {
          n.destroy();
        } catch (d) {
          console.error("[" + e.attribute + "] destroy failed", t, d);
        }
      delete t[e.attribute];
    } else e.onDestroy && e.onDestroy(t);
}
function Qn(t) {
  const e = Ye();
  if (!e.length) return;
  const n = t.target;
  if (n) {
    const p = n.nodeType === 1 ? n : n.parentElement;
    if (p && (p.isContentEditable || p.closest && p.closest('[contenteditable]:not([contenteditable="false"])')))
      return;
  }
  const d = Je();
  if (t.target && d.length)
    for (let p = 0; p < d.length; p++) {
      const m = d[p], c = m.query, u = t.target.nodeType === 1 ? t.target.matches && t.target.matches(c) ? t.target : t.target.closest ? t.target.closest(c) : null : t.target.parentElement && t.target.parentElement.closest ? t.target.parentElement.closest(c) : null;
      u && m.onSubtreeChange(u, t);
    }
  for (let p = 0; p < t.addedNodes.length; p++) {
    const m = t.addedNodes[p];
    if (m.nodeType !== 1) continue;
    const c = !!(m.firstElementChild || m.children && m.children.length);
    for (let u = 0; u < e.length; u++) {
      const h = e[u], l = h.query;
      if (l && (m.matches && m.matches(l) && (h.ComponentFn && de(m, h), h.onInit && h.onInit(m)), c && m.querySelectorAll)) {
        const _ = m.querySelectorAll(l);
        for (let v = 0; v < _.length; v++)
          h.ComponentFn && de(_[v], h), h.onInit && h.onInit(_[v]);
      }
    }
  }
  for (let p = 0; p < t.removedNodes.length; p++) {
    const m = t.removedNodes[p];
    if (m.nodeType !== 1 || document.contains(m)) continue;
    const c = !!(m.firstElementChild || m.children && m.children.length);
    for (let u = 0; u < e.length; u++) {
      const h = e[u], l = h.query;
      if (l && (m.matches && m.matches(l) && ln(m, h), c && m.querySelectorAll)) {
        const _ = m.querySelectorAll(l);
        for (let v = 0; v < _.length; v++) ln(_[v], h);
      }
    }
  }
}
function Xn() {
  window.lnCore = window.lnCore || {}, !window.lnCore._lifecycleObserverBound && (window.lnCore._lifecycleObserverBound = !0, ft(function() {
    const t = new MutationObserver(function(e) {
      for (let n = 0; n < e.length; n++) {
        const d = e[n];
        if (d.type === "childList")
          try {
            Qn(d);
          } catch (p) {
            console.error("[ln-core] lifecycle handler failed", d.target, p);
          }
      }
    });
    window.lnCore._lifecycleObserver = t, t.observe(document.body, {
      childList: !0,
      subtree: !0
    });
  }, "ln-core"));
}
function Yn(t) {
  if (typeof window > "u") return t();
  window.lnCore = window.lnCore || {};
  const e = window.lnCore._lifecycleObserver;
  if (!e) return t();
  const n = e.takeRecords();
  for (let d = 0; d < n.length; d++) {
    const p = n[d];
    if (p.type === "childList")
      try {
        Qn(p);
      } catch (m) {
        console.error("[ln-core] lifecycle handler failed", p.target, m);
      }
  }
  e.disconnect();
  try {
    return t();
  } finally {
    e.observe(document.body, {
      childList: !0,
      subtree: !0
    });
  }
}
function qt(t, e) {
  $n({ observed: t, handler: e }), Gn();
}
function Zt(t) {
  Ye().push(t), t.onSubtreeChange && t.query && Je().push(t), Xn();
}
function B(t, e, n, d, p = {}) {
  const m = p.extraAttributes || [], c = p.onAttributeChange || null, u = p.onSubtreeChange || null, h = p.onInit || null, l = p.onAttrChange || null, _ = p.effects || null, v = p.attributes || null, b = v ? Yi(v) : _, f = v ? new Set(Object.keys(v)) : null, o = p.persist || null;
  function s(w) {
    const E = w || document.body;
    if (jn(E, t, e, n), v && pe())
      for (const S in v) {
        const A = v[S], C = Array.from(E.querySelectorAll("[" + S + "]"));
        E.matches && E.matches("[" + S + "]") && C.push(E);
        for (let T = 0; T < C.length; T++) {
          const x = C[T];
          Ke(x) && Kn(A, x.getAttribute(S), S, d, x);
        }
      }
    h && h(E);
  }
  const i = [];
  if (t.indexOf("[") !== -1) {
    const w = /\[([\w-]+)/g;
    let E;
    for (; (E = w.exec(t)) !== null; )
      i.push(E[1]);
  } else
    i.push(t);
  $n({
    selector: t,
    attribute: e,
    componentTag: d,
    attributes: v,
    ComponentFn: n,
    onInit: h,
    observed: i.concat(m),
    onAttributeChange: c,
    onAttrChange: l,
    effects: b,
    declared: f,
    persist: o
  }), Gn();
  const g = t.indexOf("[") !== -1 || t.indexOf(".") !== -1 || t.indexOf("#") !== -1, r = p.subtreeQuery || (g ? t : "[" + t + "]"), y = {
    selector: t,
    attribute: e,
    ComponentFn: n,
    onInit: h,
    onSubtreeChange: u,
    query: r
  };
  Ye().push(y), u && r && Je().push(y), Xn(), window[e] = s, typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.registerComponent = B, window.lnCore.observeLifecycle = Zt, window.lnCore.withoutLifecycle = Yn);
  function a() {
    Wn() > 0 ? ut(function() {
      s(document.body);
    }) : s(document.body);
  }
  return document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", a) : a(), s;
}
function ge(t) {
  let e = !1;
  for (let n = 0; n < t.length; n++) {
    const d = t[n];
    if (!(d === "" || d == null) && (e = !0, !Number.isFinite(Number(d))))
      return "string";
  }
  return e ? "number" : "string";
}
function _e(t, e, n, d) {
  if (n === "number") {
    const c = parseFloat(t), u = parseFloat(e);
    return (isNaN(c) ? 0 : c) - (isNaN(u) ? 0 : u);
  }
  const p = t != null ? String(t) : "", m = e != null ? String(e) : "";
  return d ? d.compare(p, m) : p < m ? -1 : p > m ? 1 : 0;
}
function Ut(t, e) {
  let n = !1;
  return function() {
    n || (n = !0, queueMicrotask(function() {
      n = !1, t();
    }));
  };
}
function Jn(t) {
  t = t || {};
  let e = t.windowSize > 0 ? t.windowSize : 1e3, n = t.pageSize > 0 ? t.pageSize : 200, d = t.threshold != null ? t.threshold : 25, p = t.fetchDebounce != null ? t.fetchDebounce : 120;
  const m = typeof t.requestPage == "function" ? t.requestPage : function() {
  }, c = typeof t.onChange == "function" ? t.onChange : function() {
  }, u = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Set();
  let _ = 0, v = 0, b = 0, f = { sort: null, filters: {}, search: "" }, o = null, s = 0, i = 0, g = !1;
  function r(E) {
    h.set(E, ++s);
  }
  function y() {
    return !!(f && (f.search || f.filters && Object.keys(f.filters).length));
  }
  function a() {
    if (u.size <= e) return;
    const E = Array.from(u.keys()).sort(function(A, C) {
      return (h.get(A) || 0) - (h.get(C) || 0);
    });
    let S = 0;
    for (; u.size > e && S < E.length; )
      u.delete(E[S]), h.delete(E[S]), S++;
  }
  function w(E, S) {
    l.add(E), m(f, E, S);
  }
  return {
    get: function(E) {
      return u.get(E);
    },
    has: function(E) {
      return u.has(E);
    },
    peek: function() {
      return u.size ? u.values().next().value : void 0;
    },
    get logicalTotal() {
      return _;
    },
    get grandTotal() {
      return v;
    },
    get queryGen() {
      return b;
    },
    get size() {
      return u.size;
    },
    // Render client hands its visible logical range; stamps in-range resident
    // rows as freshly used, then checks if any page in range (padded by threshold)
    // is missing from cache and needs to be fetched (page-aligned).
    ensure: function(E, S) {
      clearTimeout(o), i = E;
      for (let q = E; q < S; q++)
        u.has(q) && r(q);
      if (_ <= 0) return;
      const A = Math.max(0, E - d), C = Math.min(_, S + d), T = Math.floor(A / n), x = Math.floor(Math.max(0, C - 1) / n);
      let I = -1;
      for (let q = T; q <= x; q++) {
        const D = q * n, N = Math.min(n, _ - D);
        let F = !1;
        const H = Math.max(D, A), U = Math.min(D + N, C);
        for (let G = H; G < U; G++)
          if (!u.has(G)) {
            F = !0;
            break;
          }
        if (F && !l.has(D)) {
          I = D;
          break;
        }
      }
      I !== -1 && (o = setTimeout(function() {
        w(I, n);
      }, p));
    },
    // Splice a fetched page. Stale (superseded-query) responses are dropped.
    // Out-of-order pages splice at their own offset, so order is irrelevant.
    // Returns whether the page counted as an answer — the render client keys
    // its loading affordance off that.
    ingest: function(E) {
      if (E = E || {}, E.queryGen != null && E.queryGen !== b) return !1;
      const S = E.offset || 0, A = E.data || [];
      let C = 0;
      for (let T = 0; T < A.length; T++)
        A[T] != null && C++;
      if (C === 0 && E.filtered > 0)
        return l.delete(S), !1;
      g && (u.clear(), h.clear(), g = !1), v = E.total != null ? E.total : v, _ = E.filtered != null ? E.filtered : E.data ? E.data.length : _;
      for (let T = 0; T < A.length; T++)
        A[T] != null && (u.set(S + T, A[T]), r(S + T));
      return l.delete(S), a(), c(), !0;
    },
    // First load: fetch page 0 at the current generation (no bump).
    requestInitial: function(E) {
      E && (f = E), w(0, n);
    },
    // Query change: new generation, stale rows stay visible until the first
    // response of the new generation lands in ingest() — no blanking, no
    // placeholder flash (ln-table--loading is the refresh affordance).
    invalidate: function(E) {
      b++, l.clear(), clearTimeout(o), E && (f = E), g = !0, w(0, n);
    },
    // Post-mutation refresh of a windowed view: same stale-while-revalidate
    // swap as invalidate(), but re-requests the page at the CURRENT scroll
    // position instead of jumping back to page 0.
    revalidate: function() {
      b++, l.clear(), clearTimeout(o), g = !0;
      const E = Math.max(0, Math.floor(i / n) * n);
      w(E, n);
    },
    // Failed page fetch: release the offset so the next ensure() (scroll,
    // filter, resize) can re-request it. No onChange(), no auto-retry.
    release: function(E) {
      l.delete(E);
    },
    destroy: function() {
      clearTimeout(o), u.clear(), h.clear(), l.clear();
    },
    configure: function(E) {
      E = E || {};
      let S = !1;
      if (E.windowSize != null && E.windowSize > 0 && E.windowSize !== e) {
        const A = E.windowSize < e;
        e = E.windowSize, A && a(), S = !0;
      }
      E.pageSize != null && E.pageSize > 0 && (n = E.pageSize), E.threshold != null && E.threshold >= 0 && (d = E.threshold), E.fetchDebounce != null && E.fetchDebounce >= 0 && (p = E.fetchDebounce), S && c();
    },
    setGrandTotal: function(E) {
      E == null || isNaN(E) || E < 0 || (v = E, y() || (_ = E), c());
    }
  };
}
function Zn(t) {
  return (t || "").replace(/^#/, "");
}
function Xt(t) {
  const e = t === void 0 ? location.hash : t, n = {}, d = Zn(e);
  if (!d) return n;
  const p = d.split("&");
  for (let m = 0; m < p.length; m++) {
    const c = p[m];
    if (!c) continue;
    const u = c.indexOf(":"), h = u > -1 ? c.slice(0, u) : c, l = u > -1 ? c.slice(u + 1) : "";
    if (h)
      try {
        n[h] = decodeURIComponent(l);
      } catch {
        n[h] = l;
      }
  }
  return n;
}
function at(t) {
  if (!t) return null;
  const e = Xt();
  return t in e ? e[t] : null;
}
function mt(t, e) {
  if (!t) return;
  const n = Xt();
  e == null ? delete n[t] : n[t] = String(e);
  const p = Object.keys(n).map(function(m) {
    const c = n[m];
    return c === "" ? m : m + ":" + encodeURIComponent(c);
  }).join("&");
  Zn(location.hash) !== p && (location.hash = p);
}
function Ze(t) {
  return t.button === 1 || t.ctrlKey || t.metaKey || t.shiftKey ? !1 : (t.preventDefault(), !0);
}
function vt(t, e) {
  if (!t || !t.hasAttribute("data-ln-hash")) return null;
  const n = t.getAttribute("data-ln-hash");
  if (n && n.trim() !== "") return n.trim();
  const d = t.getAttribute("data-ln-sort") || t.getAttribute("data-ln-search-for") || t.getAttribute("data-ln-search") || t.getAttribute("data-ln-filter") || t.id;
  return d ? e ? d + "-" + e : d : e || null;
}
function ti(t, e) {
  return !e || e === "none" || t === null || t === void 0 ? null : String(t) + "." + e;
}
function xe(t) {
  return !t || typeof t != "string" ? null : t.endsWith(".asc") ? { fieldOrColumn: t.slice(0, -4), direction: "asc" } : t.endsWith(".desc") ? { fieldOrColumn: t.slice(0, -5), direction: "desc" } : null;
}
function ei(t, e) {
  return !t || !Array.isArray(e) || e.length === 0 ? null : t + ":" + e.map(encodeURIComponent).join(",");
}
function Ie(t) {
  if (!t || typeof t != "string") return null;
  const e = t.indexOf(":");
  if (e === -1) return null;
  const n = t.slice(0, e), d = t.slice(e + 1), p = d ? d.split(",").map(function(m) {
    try {
      return decodeURIComponent(m);
    } catch {
      return m;
    }
  }).filter(Boolean) : [];
  return { key: n, values: p };
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.hashParse = Xt, window.lnCore.hashGet = at, window.lnCore.hashSet = mt, window.lnCore.hashLinkClick = Ze, window.lnCore.resolveHashNamespace = vt, window.lnCore.hashSortEncode = ti, window.lnCore.hashSortDecode = xe, window.lnCore.hashFilterEncode = ei, window.lnCore.hashFilterDecode = Ie);
function er(t) {
  return (t || "").replace(/^\?/, "");
}
function qe(t) {
  const e = t === void 0 ? typeof window < "u" ? window.location.search : "" : t, n = {}, d = er(e);
  if (!d) return n;
  const p = new URLSearchParams(d);
  for (const [m, c] of p.entries())
    n[m] = c;
  return n;
}
function It(t) {
  if (!t || typeof window > "u") return null;
  const e = new URLSearchParams(window.location.search);
  return e.has(t) ? e.get(t) : null;
}
function be(t, e) {
  if (!t || typeof window > "u") return;
  const n = new URL(window.location.href);
  if (e == null || e === "" ? n.searchParams.delete(t) : n.searchParams.set(t, String(e)), n.search === window.location.search) return;
  const d = n.pathname + n.search + n.hash;
  window.history.replaceState(window.history.state, "", d);
}
function kt(t, e) {
  if (!t || !t.hasAttribute("data-ln-query")) return null;
  const n = t.getAttribute("data-ln-query");
  if (n && n.trim() !== "") return n.trim();
  const d = t.getAttribute("data-ln-sort") || t.getAttribute("data-ln-search-for") || t.getAttribute("data-ln-search") || t.getAttribute("data-ln-filter") || t.id;
  return d ? e ? d + "_" + e : d : e || null;
}
function ni(t, e) {
  return !e || e === "none" || t === null || t === void 0 ? null : String(t) + "." + e;
}
function Re(t, e) {
  if (t && typeof t == "string") {
    if (t.endsWith(".asc"))
      return { fieldOrColumn: t.slice(0, -4), direction: "asc" };
    if (t.endsWith(".desc"))
      return { fieldOrColumn: t.slice(0, -5), direction: "desc" };
  }
  if (e && typeof e == "object") {
    const n = e.sort_field || e.sort_by;
    if (n) {
      const d = e.sort_dir && String(e.sort_dir).toLowerCase() === "desc" ? "desc" : "asc";
      return { fieldOrColumn: n, direction: d };
    }
  }
  return null;
}
function ii(t) {
  return !Array.isArray(t) || t.length === 0 ? null : t.map(encodeURIComponent).join(",");
}
function De(t) {
  return !t || typeof t != "string" ? [] : t.split(",").map(function(e) {
    try {
      return decodeURIComponent(e.trim());
    } catch {
      return e.trim();
    }
  }).filter(Boolean);
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.queryParse = qe, window.lnCore.queryGet = It, window.lnCore.querySet = be, window.lnCore.resolveQueryParam = kt, window.lnCore.querySortEncode = ni, window.lnCore.querySortDecode = Re, window.lnCore.queryFilterEncode = ii, window.lnCore.queryFilterDecode = De);
function ue(t, e, n, d) {
  const p = typeof d == "number" ? d : 4, m = window.innerWidth, c = window.innerHeight, u = e.width, h = e.height, l = (n || "bottom").split("-"), _ = l[0], v = l[1] === "start" || l[1] === "end" ? l[1] : "center", b = {
    top: ["top", "bottom", "right", "left"],
    bottom: ["bottom", "top", "right", "left"],
    left: ["left", "right", "top", "bottom"],
    right: ["right", "left", "top", "bottom"]
  }, f = b[_] || b.bottom;
  function o(y) {
    return y === "top" || y === "bottom" ? v === "start" ? t.left : v === "end" ? t.right - u : t.left + (t.width - u) / 2 : v === "start" ? t.top : v === "end" ? t.bottom - h : t.top + (t.height - h) / 2;
  }
  function s(y) {
    let a, w, E = !0;
    return y === "top" ? (a = t.top - p - h, w = o(y), a < 0 && (E = !1)) : y === "bottom" ? (a = t.bottom + p, w = o(y), a + h > c && (E = !1)) : y === "left" ? (a = o(y), w = t.left - p - u, w < 0 && (E = !1)) : (a = o(y), w = t.right + p, w + u > m && (E = !1)), { top: a, left: w, side: y, fits: E };
  }
  let i = null;
  for (let y = 0; y < f.length; y++) {
    const a = s(f[y]);
    if (a.fits) {
      i = a;
      break;
    }
  }
  i || (i = s(f[0]));
  let g = i.top, r = i.left;
  return u >= m ? r = 0 : (r < 0 && (r = 0), r + u > m && (r = m - u)), h >= c ? g = 0 : (g < 0 && (g = 0), g + h > c && (g = c - h)), { top: g, left: r, placement: i.side };
}
function Oe(t) {
  if (!t) return { width: 0, height: 0 };
  const e = t.style, n = e.visibility, d = e.display, p = e.position;
  e.visibility = "hidden", e.display = "block", e.position = "fixed";
  const m = t.offsetWidth, c = t.offsetHeight;
  return e.visibility = n, e.display = d, e.position = p, { width: m, height: c };
}
let Gt = null;
const nr = "ln-ashlar:storage-salt:v1", cn = 32768;
function dn(t) {
  let e = "";
  const n = t.byteLength;
  for (let d = 0; d < n; d += cn)
    e += String.fromCharCode.apply(
      null,
      t.subarray(d, Math.min(d + cn, n))
    );
  return btoa(e);
}
function un(t) {
  const e = atob(t), n = e.length, d = new Uint8Array(n);
  for (let p = 0; p < n; p++)
    d[p] = e.charCodeAt(p);
  return d;
}
function ri(t, e) {
  let n = Gt, d = {};
  return typeof CryptoKey < "u" && t instanceof CryptoKey ? n = t : t && typeof t == "object" && (d = t, typeof CryptoKey < "u" && d.key instanceof CryptoKey && (n = d.key)), { key: n, options: d };
}
async function ir(t, e = {}) {
  if (!t)
    throw new Error("[ln-crypto] Key derivation failed: Secret string is required");
  const n = e.method || "pbkdf2", d = new TextEncoder();
  if (n === "sha256") {
    const h = await crypto.subtle.digest("SHA-256", d.encode(t));
    return crypto.subtle.importKey(
      "raw",
      h,
      { name: "AES-GCM" },
      !1,
      ["encrypt", "decrypt"]
    );
  }
  const p = e.salt || nr, m = typeof p == "string" ? d.encode(p) : p, c = e.iterations || 1e5, u = await crypto.subtle.importKey(
    "raw",
    d.encode(t),
    "PBKDF2",
    !1,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: m,
      iterations: c,
      hash: "SHA-256"
    },
    u,
    { name: "AES-GCM", length: 256 },
    !1,
    ["encrypt", "decrypt"]
  );
}
async function fn(t, e = {}) {
  if (!t) {
    Gt = null;
    return;
  }
  try {
    const n = e.method || "sha256";
    Gt = await ir(t, { ...e, method: n });
  } catch (n) {
    throw console.error("[ln-core/crypto] Key derivation failed:", n), Gt = null, n;
  }
}
function Mt() {
  return Gt;
}
async function rr(t, e, n) {
  const { key: d } = ri(e);
  if (t == null)
    return t;
  if (!d)
    throw new Error("[ln-crypto] Encryption failed: No active cryptographic key provided");
  try {
    const p = new TextEncoder(), m = crypto.getRandomValues(new Uint8Array(12)), c = typeof t == "string" ? t : JSON.stringify(t), u = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: m },
      d,
      p.encode(c)
    );
    return {
      v: 1,
      alg: "AES-GCM",
      encrypted: !0,
      iv: dn(m),
      data: dn(new Uint8Array(u))
    };
  } catch (p) {
    throw console.error("[ln-core/crypto] Encryption failed:", p), new Error("[ln-crypto] Encryption failed: " + (p && p.message ? p.message : String(p)));
  }
}
async function or(t, e, n) {
  const { key: d, options: p } = ri(e), m = p.silent === !0;
  if (!t || !t.encrypted)
    return t;
  if (!d) {
    if (m)
      return { ...t, decryptionError: !0 };
    throw new Error("[ln-crypto] Decryption failed: No active cryptographic key provided");
  }
  if (!t.iv || !t.data) {
    if (m)
      return { ...t, decryptionError: !0 };
    throw new Error("[ln-crypto] Decryption failed: Malformed envelope (missing iv or data)");
  }
  try {
    const c = new TextDecoder(), u = un(t.iv), h = un(t.data), l = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: u },
      d,
      h
    ), _ = c.decode(l);
    try {
      return JSON.parse(_);
    } catch {
      return _;
    }
  } catch (c) {
    if (m)
      return { ...t, decryptionError: !0 };
    throw console.error("[ln-core/crypto] Decryption failed. Key may be incorrect or payload tampered:", c), new Error("[ln-crypto] Decryption failed. Key may be incorrect or payload tampered: " + (c && c.message ? c.message : String(c)));
  }
}
function _t() {
  return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (t) => {
    const e = Math.random() * 16 | 0;
    return (t === "x" ? e : e & 3 | 8).toString(16);
  });
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.uuid = _t);
function oi(t, e = 100, n = 0) {
  const d = parseFloat(String(t)) || 0, p = parseFloat(String(e)) || 100, m = parseFloat(String(n)) || 0, c = Math.max(m, Math.min(d, p)), u = p - m;
  let h = 0;
  return u > 0 && (h = (c - m) / u * 100), h = Math.max(0, Math.min(100, h)), {
    value: d,
    min: m,
    max: p,
    clampedValue: c,
    percentage: h
  };
}
function it(t) {
  if (t == null || t === "") return null;
  if (t instanceof Date)
    return isNaN(t.getTime()) ? null : t;
  const e = Number(t);
  if (!isNaN(e) && e > 0) {
    const n = e < 1e11 ? e * 1e3 : e, d = new Date(n);
    return isNaN(d.getTime()) ? null : d;
  }
  if (typeof t == "string") {
    const n = t.trim();
    if (!n) return null;
    const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(n);
    if (d) {
      const m = +d[1], c = +d[2], u = +d[3], h = new Date(m, c - 1, u);
      return h.getFullYear() !== m || h.getMonth() !== c - 1 || h.getDate() !== u ? null : h;
    }
    const p = new Date(n);
    return isNaN(p.getTime()) ? null : p;
  }
  return null;
}
function Ft(t) {
  if (!t || !(t instanceof Date) || isNaN(t.getTime())) return "";
  const e = t.getFullYear(), n = String(t.getMonth() + 1).padStart(2, "0"), d = String(t.getDate()).padStart(2, "0");
  return e + "-" + n + "-" + d;
}
const bt = {};
function fe(t) {
  const e = t || "default";
  if (!bt[e]) {
    const n = new Intl.NumberFormat(t, { useGrouping: !0 }), d = n.formatToParts(1234.5);
    let p = "", m = ".";
    for (let c = 0; c < d.length; c++)
      d[c].type === "group" && (p = d[c].value), d[c].type === "decimal" && (m = d[c].value);
    bt[e] = { groupSep: p, decimalSep: m, fmt: n };
  }
  return bt[e];
}
function si(t, e, n) {
  if (t == null || typeof t != "string") return "";
  let d = t.trim();
  return d === "" ? "" : (d = d.replace(/[$€£¥]/g, ""), e && (d = d.split(e).join("")), d = d.replace(/\s/g, ""), n && n !== "." && (d = d.replace(n, ".")), d = d.replace(/[^\d.-]/g, ""), d);
}
function sr(t, e) {
  if (typeof t == "number") return isNaN(t) ? NaN : t;
  if (t == null || typeof t != "string") return NaN;
  const n = t.trim();
  if (n === "" || n === "-") return NaN;
  const d = fe(e), p = si(n, d.groupSep, d.decimalSep);
  if (p === "" || p === "-") return NaN;
  const m = parseFloat(p);
  return isNaN(m) ? NaN : m;
}
function rt(t, e, n = {}) {
  if (typeof t != "number" || isNaN(t) || !Number.isFinite(t)) return "";
  const d = e || "default", p = n.maxDecimals != null ? parseInt(n.maxDecimals, 10) : null, m = n.userDecimals != null ? n.userDecimals : null;
  if (p !== null) {
    const c = d + "|max:" + p;
    return bt[c] || (bt[c] = new Intl.NumberFormat(e, {
      useGrouping: !0,
      minimumFractionDigits: 0,
      maximumFractionDigits: p
    })), bt[c].format(t);
  }
  if (m !== null && m > 0) {
    const c = d + "|exact:" + m;
    return bt[c] || (bt[c] = new Intl.NumberFormat(e, {
      useGrouping: !0,
      minimumFractionDigits: m,
      maximumFractionDigits: m
    })), bt[c].format(t);
  }
  return fe(e).fmt.format(t);
}
function Wt(t) {
  return String(t || "").trim().toLowerCase();
}
function Ne(t) {
  const e = Wt(t);
  return e ? e.split(/\s+/).filter(Boolean) : [];
}
function ar(t) {
  if (t == null) return null;
  const e = String(t).split(",").map((n) => n.trim()).filter(Boolean);
  return e.length ? e : null;
}
function ai(t, e) {
  if (!e || e.length === 0) return !0;
  if (!t) return !1;
  const n = String(t).toLowerCase();
  for (let d = 0; d < e.length; d++)
    if (n.indexOf(e[d]) === -1) return !1;
  return !0;
}
function lr(t) {
  return !t || t.length === 0 ? "" : t.join(" ").replace(/\s+/g, " ").trim().toLowerCase();
}
function tn(t, e) {
  if (!e || e.length === 0) return !0;
  if (t == null) return !1;
  const n = String(t).trim().toLowerCase();
  for (let d = 0; d < e.length; d++)
    if (String(e[d]).trim().toLowerCase() === n)
      return !0;
  return !1;
}
function cr(t) {
  if (typeof t == "string") return t;
  if (t && typeof t == "object") {
    if (typeof t.href == "string") return t.href;
    if (typeof t.url == "string") return t.url;
  }
  return String(t || "");
}
function dr(t, e) {
  return e && e.method ? String(e.method).toUpperCase() : t && typeof t == "object" && t.method ? String(t.method).toUpperCase() : "GET";
}
function ur(t, e) {
  return (e || "GET") + " " + (t || "");
}
function fr(t) {
  const e = (t || "").toUpperCase();
  return e === "GET" || e === "HEAD";
}
(function() {
  if (window.lnHttp) return;
  const t = window.fetch.bind(window), e = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  function d(c, u) {
    u = u || {};
    const h = cr(c), l = dr(c, u), _ = ur(h, l);
    fr(l) && e.has(_) && (e.get(_).abort(), e.delete(_));
    const v = new AbortController(), b = u.signal;
    let f = null;
    b && (b.aborted ? v.abort(b.reason) : (f = function() {
      v.abort(b.reason);
    }, b.addEventListener("abort", f, { once: !0 })));
    const o = Object.assign({}, u, { signal: v.signal });
    return e.set(_, v), t(c, o).finally(function() {
      b && f && b.removeEventListener("abort", f), e.get(_) === v && e.delete(_);
    });
  }
  d.toString = function() {
    return "function fetch() { [ln-http wrapped] }";
  }, window.fetch = d;
  function p(c) {
    if (!c.detail || !c.detail.url) return;
    const u = c.target, h = (c.detail.method || (c.detail.body ? "POST" : "GET")).toUpperCase(), l = c.detail.key;
    l && n.has(l) && (n.get(l).abort(), n.delete(l));
    const _ = new AbortController(), v = c.detail.signal;
    let b = null;
    v && (v.aborted ? _.abort(v.reason) : (b = function() {
      _.abort(v.reason);
    }, v.addEventListener("abort", b, { once: !0 }))), l && n.set(l, _);
    const f = { method: h, signal: _.signal };
    c.detail.body !== void 0 && (f.body = c.detail.body), window.fetch(c.detail.url, f).then(function(o) {
      v && b && v.removeEventListener("abort", b), l && n.get(l) === _ && n.delete(l), L(u, "ln-http:response", {
        ok: o.ok,
        status: o.status,
        response: o
      });
    }).catch(function(o) {
      v && b && v.removeEventListener("abort", b), l && n.get(l) === _ && n.delete(l), !(o && o.name === "AbortError") && L(u, "ln-http:error", {
        ok: !1,
        status: 0,
        error: o
      });
    });
  }
  function m(c) {
    const u = c.detail || {};
    u.all ? window.lnHttp.cancelAll() : u.key ? window.lnHttp.cancelByKey(u.key) : u.url && window.lnHttp.cancel(u.url);
  }
  document.addEventListener("ln-http:request", p), document.addEventListener("ln-http:cancel", m), window.lnHttp = {
    cancel: function(c) {
      let u = !1;
      return e.forEach(function(h, l) {
        l.endsWith(" " + c) && (h.abort(), e.delete(l), u = !0);
      }), u;
    },
    cancelByKey: function(c) {
      return n.has(c) ? (n.get(c).abort(), n.delete(c), !0) : !1;
    },
    cancelAll: function() {
      e.forEach(function(c) {
        c.abort();
      }), e.clear(), n.forEach(function(c) {
        c.abort();
      }), n.clear();
    },
    get inflight() {
      const c = [];
      return e.forEach(function(u, h) {
        const l = h.indexOf(" ");
        c.push({ method: h.slice(0, l), url: h.slice(l + 1) });
      }), n.forEach(function(u, h) {
        c.push({ key: h });
      }), c;
    },
    destroy: function() {
      window.lnHttp.cancelAll(), document.removeEventListener("ln-http:request", p), document.removeEventListener("ln-http:cancel", m), window.fetch = t, delete window.lnHttp;
    }
  };
})();
(function() {
  const t = "template[data-ln-include]", e = "lnInclude";
  if (window[e] !== void 0) return;
  const n = {
    "data-ln-include": { prop: "url", read: K, type: "string", fallback: "", description: "URL of external HTML template to fetch and include" }
  }, d = Y(n), p = /* @__PURE__ */ new Map();
  function m(c) {
    if (this.dom = c, X(this, c, d), this._held = !1, this._destroyed = !1, !this.url)
      return this;
    Zi(), this._held = !0;
    const u = this, h = this.url;
    let l = p.get(h);
    return l || (l = fetch(h).then(function(_) {
      if (!_.ok)
        throw new Error("HTTP error! status: " + _.status);
      return _.text();
    }).catch(function(_) {
      throw p.delete(h), _;
    }), p.set(h, l)), l.then(function(_) {
      if (u._destroyed) return;
      const v = document.createElement("template");
      v.innerHTML = _, u.dom.content.appendChild(v.content), L(u.dom, "ln-include:loaded", { target: u.dom, url: u.url }), u._held && (u._held = !1, we());
    }).catch(function(_) {
      u._destroyed || (console.error("[ln-include] Failed to fetch template from " + u.url + ":", _), L(u.dom, "ln-include:error", { target: u.dom, url: u.url, error: _ }), u._held && (u._held = !1, we()));
    }), this;
  }
  m.prototype.destroy = function() {
    this.dom[e] && (this._destroyed = !0, this._held && (this._held = !1, we()), delete this.dom[e]);
  }, B(t, e, m, "ln-include", {
    attributes: n
  });
})();
(function() {
  const t = "data-ln-form", e = "lnForm";
  if (window[e] !== void 0) return;
  const n = {
    "data-ln-form": { type: "marker", description: "Identifies the form element as an enhanced ln-form" },
    "data-ln-form-action-edit": { prop: "_actionEdit", type: "string", read: K, fallback: "", description: "URL template or endpoint used when editing an existing record" },
    "data-ln-form-action-method": { prop: "_actionMethod", type: "enum", values: ["PUT", "POST", "PATCH"], fallback: "PUT", description: "HTTP method used when submitting edit action" }
  }, d = Y(n);
  function p(m) {
    this.dom = m, X(this, m, d), this._baseAction = m.getAttribute("action") || "";
    const c = this;
    function u() {
      const l = c.dom.querySelectorAll('input[type="hidden"]:not([name="_method"])');
      for (let _ = 0; _ < l.length; _++)
        l[_].hasAttribute("data-ln-initial-value") || l[_].setAttribute("data-ln-initial-value", l[_].getAttribute("value") || "");
    }
    function h() {
      const l = c.dom.querySelectorAll('input[type="hidden"]:not([name="_method"])');
      for (let _ = 0; _ < l.length; _++)
        l[_].value = l[_].getAttribute("data-ln-initial-value") || "";
    }
    return u(), this._onLnFill = function(l) {
      l.target === c.dom && (l.detail ? (u(), c.fill(l.detail), c._applyActionMode(l.detail)) : (c.dom.reset(), h()));
    }, this._onReset = function() {
      c._applyActionMode(null), h();
    }, m.addEventListener("ln-fill", this._onLnFill), m.addEventListener("reset", this._onReset), this;
  }
  p.prototype.fill = function(m) {
    const c = Ve(this.dom, m);
    for (let u = 0; u < c.length; u++) {
      const h = c[u], l = h.tagName === "SELECT" || h.type === "checkbox" || h.type === "radio";
      h.dispatchEvent(new Event(l ? "change" : "input", { bubbles: !0 }));
    }
  }, p.prototype.reset = function() {
    this.dom.reset(), this._applyActionMode(null);
    const m = this.dom.elements;
    for (let c = 0; c < m.length; c++) {
      const u = m[c], h = u.tagName === "SELECT" || u.type === "checkbox" || u.type === "radio";
      u.dispatchEvent(new Event(h ? "change" : "input", { bubbles: !0 }));
    }
  }, p.prototype._ensureMethodInput = function() {
    let m = this.dom.querySelector('input[name="_method"]');
    return m || (m = document.createElement("input"), m.type = "hidden", m.name = "_method", m.value = "", this.dom.appendChild(m)), m;
  }, p.prototype._applyActionMode = function(m) {
    if (!this.dom.hasAttribute("data-ln-form-action-edit")) return;
    const c = m && m.id != null && m.id !== "" ? m.id : null, u = this._ensureMethodInput();
    if (c !== null) {
      const h = this._actionEdit;
      h ? this.dom.setAttribute("action", h.replace(":id", encodeURIComponent(c))) : this.dom.setAttribute("action", this._baseAction.replace(/\/$/, "") + "/" + encodeURIComponent(c)), u.value = this._actionMethod || "PUT";
    } else
      this.dom.setAttribute("action", this._baseAction), u.value = "";
  }, p.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-fill", this._onLnFill), this.dom.removeEventListener("reset", this._onReset), delete this.dom[e]);
  }, B(t, e, p, "ln-form", {
    attributes: n
  });
})();
const hn = {
  required: "valueMissing",
  typeMismatch: "typeMismatch",
  tooShort: "tooShort",
  tooLong: "tooLong",
  patternMismatch: "patternMismatch",
  rangeUnderflow: "rangeUnderflow",
  rangeOverflow: "rangeOverflow"
};
function pn(t, e = 0) {
  return t ? !!(t.valid && e === 0) : e === 0;
}
function hr(t) {
  return t.type === "checkbox" || t.type === "radio" ? !!t.checked : !!(t.value && t.value.trim() !== "");
}
function pr(t, e) {
  const n = [];
  if (t) {
    const d = Object.keys(hn);
    for (let p = 0; p < d.length; p++) {
      const m = d[p], c = hn[m];
      t[c] && n.push(m);
    }
  }
  if (e) {
    const d = Array.from(e);
    for (let p = 0; p < d.length; p++)
      d[p] && n.indexOf(d[p]) === -1 && n.push(d[p]);
  }
  return n;
}
(function() {
  const t = "data-ln-validate", e = "lnValidate", n = "data-ln-validate-errors", d = "data-ln-validate-error", p = "ln-validate-valid", m = "ln-validate-invalid";
  if (window[e] !== void 0) return;
  const c = {
    "data-ln-validate": { type: "marker", description: "Activates validation on form input or field" },
    "data-ln-validate-errors": { type: "marker", description: "Container element holding validation error message elements" },
    "data-ln-validate-error": { type: "string", description: "Identifies error message template for a specific validation rule" }
  };
  function u(h) {
    this.dom = h, this._touched = !1, this._customErrors = /* @__PURE__ */ new Set();
    const l = this, _ = h.tagName, v = h.type, b = _ === "SELECT" || v === "checkbox" || v === "radio";
    this._onInput = function() {
      l._touched = !0, l.validate();
    }, this._onChange = function() {
      l._touched = !0, l.validate();
    }, this._onSetCustom = function(o) {
      const s = o.detail && o.detail.error;
      if (!s) return;
      l._customErrors.add(s), l._touched = !0;
      const i = l._getErrorItems();
      if (i)
        for (let g = 0; g < i.length; g++)
          i[g].key === s && i[g].el.classList.remove("hidden");
      h.classList.remove(p), h.classList.add(m), h.setAttribute("aria-invalid", "true");
    }, this._onClearCustom = function(o) {
      const s = o.detail && o.detail.error, i = l._getErrorItems();
      if (s) {
        if (l._customErrors.delete(s), i)
          for (let g = 0; g < i.length; g++)
            i[g].key === s && i[g].el.classList.add("hidden");
      } else {
        if (i)
          for (let g = 0; g < i.length; g++)
            l._customErrors.has(i[g].key) && i[g].el.classList.add("hidden");
        l._customErrors.clear();
      }
      l._touched && l.validate();
    }, b || h.addEventListener("input", this._onInput), h.addEventListener("change", this._onChange), h.addEventListener("ln-validate:set-custom", this._onSetCustom), h.addEventListener("ln-validate:clear-custom", this._onClearCustom);
    const f = h.form;
    return f && (f.hasAttribute("novalidate") || f.setAttribute("novalidate", ""), this._onFormReset = function() {
      l.reset();
    }, this._onValidateRequest = function(o) {
      l._touched = !0, !l.validate() && o.detail && o.detail.invalidFields && o.detail.invalidFields.push(l.dom);
    }, f.addEventListener("reset", this._onFormReset), f.addEventListener("ln-validate:request-validate", this._onValidateRequest), f._lnValidateGateBound || (f._lnValidateGateBound = !0, f.addEventListener("submit", function(o) {
      const s = { invalidFields: [] };
      L(f, "ln-validate:request-validate", s), s.invalidFields.length > 0 && (o.preventDefault(), s.invalidFields.sort((i, g) => i.compareDocumentPosition(g) & Node.DOCUMENT_POSITION_PRECEDING ? -1 : 1), s.invalidFields[0].focus());
    }))), hr(h) && (this._touched = !0, this.validate()), this;
  }
  u.prototype._getErrorItems = function() {
    if (this._errorItems !== void 0) return this._errorItems;
    const h = this.dom.closest(":has(> [" + n + "])");
    if (h) {
      const l = h.querySelector("[" + n + "]");
      if (l) {
        const _ = l.querySelectorAll("[" + d + "]");
        this._errorItems = [];
        for (let v = 0; v < _.length; v++)
          this._errorItems.push({
            el: _[v],
            key: _[v].getAttribute(d)
          });
        return this._errorItems;
      }
    }
    return this._errorItems = null, null;
  }, u.prototype.validate = function() {
    const h = this.dom, l = h.validity, _ = pn(l, this._customErrors.size), v = pr(l, this._customErrors), b = this._getErrorItems();
    if (b)
      for (let s = 0; s < b.length; s++) {
        const i = !v.includes(b[s].key);
        b[s].el.classList.contains("hidden") !== i && b[s].el.classList.toggle("hidden", i);
      }
    h.classList.contains(p) !== _ && h.classList.toggle(p, _), h.classList.contains(m) === _ && h.classList.toggle(m, !_);
    const f = _ ? "false" : "true";
    return h.getAttribute("aria-invalid") !== f && h.setAttribute("aria-invalid", f), L(h, _ ? "ln-validate:valid" : "ln-validate:invalid", { target: h, field: h.name, errors: v }), _;
  }, u.prototype.reset = function() {
    this._touched = !1, this._customErrors.clear(), this.dom.classList.contains(p) && this.dom.classList.remove(p), this.dom.classList.contains(m) && this.dom.classList.remove(m), this.dom.hasAttribute("aria-invalid") && this.dom.removeAttribute("aria-invalid");
    const h = this._getErrorItems();
    if (h)
      for (let l = 0; l < h.length; l++)
        h[l].el.classList.contains("hidden") || h[l].el.classList.add("hidden");
  }, Object.defineProperty(u.prototype, "isValid", {
    get: function() {
      return pn(this.dom.validity, this._customErrors.size);
    }
  }), u.prototype.destroy = function() {
    if (!this.dom[e]) return;
    this.dom.removeEventListener("input", this._onInput), this.dom.removeEventListener("change", this._onChange), this.dom.removeEventListener("ln-validate:set-custom", this._onSetCustom), this.dom.removeEventListener("ln-validate:clear-custom", this._onClearCustom);
    const h = this.dom.form;
    h && (this._onFormReset && h.removeEventListener("reset", this._onFormReset), this._onValidateRequest && h.removeEventListener("ln-validate:request-validate", this._onValidateRequest)), this.dom.classList.remove(p, m), this.dom.removeAttribute("aria-invalid"), this._errorItems = null, delete this.dom[e];
  }, B(t, e, u, "ln-validate", {
    attributes: c
  });
})();
(function() {
  const t = "data-ln-ajax", e = "lnAjax", n = "data-ln-data-coordinator-scope", d = 'button, input, select, textarea, label, summary, [role="button"], [data-ln-sortable-handle]';
  if (window[e] !== void 0) return;
  let p = null;
  function m(f) {
    if (!f.hasAttribute(t) || f[e]) return;
    f[e] = !0;
    const o = _(f);
    c(o.links), u(o.forms);
  }
  function c(f) {
    for (const o of f) {
      if (o[e + "Trigger"] || o.hostname && o.hostname !== window.location.hostname) continue;
      const s = o.getAttribute("href");
      if (s && s.includes("#")) continue;
      const i = function(g) {
        if (!Nn(g, o)) return;
        const r = g.target.closest(d);
        if (r && r !== o && o.contains(r)) return;
        g.preventDefault();
        const y = o.getAttribute("href");
        y && l("GET", y, null, o);
      };
      o.addEventListener("click", i), o[e + "Trigger"] = i;
    }
  }
  function u(f) {
    for (const o of f) {
      if (o[e + "Trigger"]) continue;
      if (o.hasAttribute(n)) {
        o[e + "ScopeWarned"] || (o[e + "ScopeWarned"] = !0, console.warn("[ln-ajax] Form has data-ln-data-coordinator-scope — the ln-data-coordinator write pipeline takes precedence; skipping ajax interception for this form."));
        continue;
      }
      const s = function(i) {
        if (i.defaultPrevented) return;
        i.preventDefault();
        const g = o.method.toUpperCase(), r = o.action, y = new FormData(o);
        for (const a of o.querySelectorAll('button, input[type="submit"]'))
          a.disabled = !0;
        l(g, r, y, o, function() {
          for (const a of o.querySelectorAll('button, input[type="submit"]'))
            a.disabled = !1;
        });
      };
      o.addEventListener("submit", s), o[e + "Trigger"] = s;
    }
  }
  function h(f) {
    if (!f[e]) return;
    const o = _(f);
    for (const s of o.links)
      s[e + "Trigger"] && (s.removeEventListener("click", s[e + "Trigger"]), delete s[e + "Trigger"]);
    for (const s of o.forms)
      s[e + "Trigger"] && (s.removeEventListener("submit", s[e + "Trigger"]), delete s[e + "Trigger"]);
    delete f[e];
  }
  function l(f, o, s, i, g) {
    if (W(i, "ln-ajax:before-start", { method: f, url: o }).defaultPrevented) return;
    f === "GET" && p && p(), L(i, "ln-ajax:start", { method: f, url: o }), i.classList.add("ln-ajax--loading");
    const y = document.createElement("span");
    y.className = "ln-ajax-spinner", i.appendChild(y);
    function a() {
      i.classList.remove("ln-ajax--loading");
      const T = i.querySelector(".ln-ajax-spinner");
      T && T.remove(), g && g();
    }
    let w = o;
    const E = document.querySelector('meta[name="csrf-token"]'), S = E ? E.getAttribute("content") : null;
    s instanceof FormData && S && s.append("_token", S);
    const A = {
      method: f,
      headers: {
        "X-Requested-With": "XMLHttpRequest",
        Accept: "application/json"
      }
    };
    if (S && (A.headers["X-CSRF-TOKEN"] = S), f === "GET" && s) {
      const T = new URLSearchParams(s);
      w = o + (o.includes("?") ? "&" : "?") + T.toString();
    } else f !== "GET" && s && (A.body = s);
    let C = null;
    if (f === "GET") {
      const T = new AbortController();
      A.signal = T.signal, C = function() {
        p = null, T.abort(), a(), L(i, "ln-ajax:aborted", { method: f, url: w });
      }, p = C;
    }
    fetch(w, A).then(function(T) {
      const x = T.ok, I = T.status;
      return T.text().then(function(q) {
        let D = null, N = null;
        if (q && q.trim())
          try {
            D = JSON.parse(q);
          } catch (F) {
            N = F;
          }
        return { ok: x, status: I, data: D, parseError: N };
      });
    }).then(function(T) {
      C && p === C && (p = null);
      const x = T.status, I = T.data, q = T.parseError;
      if (T.ok && !q) {
        if (I && I.title && (document.title = I.title), I && I.content)
          for (const D in I.content) {
            const N = document.getElementById(D);
            N && (N.innerHTML = I.content[D]);
          }
        if (i.tagName === "A") {
          const D = i.getAttribute("href");
          D && window.history.pushState({ ajax: !0 }, "", D);
        } else i.tagName === "FORM" && i.method.toUpperCase() === "GET" && window.history.pushState({ ajax: !0 }, "", w);
        L(i, "ln-ajax:success", { method: f, url: w, data: I });
      } else
        L(i, "ln-ajax:error", {
          method: f,
          url: w,
          status: x,
          data: I,
          error: q || null
        });
      a(), L(i, "ln-ajax:complete", { method: f, url: w });
    }).catch(function(T) {
      T && T.name === "AbortError" || (C && p === C && (p = null), L(i, "ln-ajax:error", { method: f, url: w, status: 0, data: null, error: T }), a(), L(i, "ln-ajax:complete", { method: f, url: w }));
    });
  }
  function _(f) {
    const o = { links: [], forms: [] };
    return f.tagName === "A" && f.getAttribute(t) !== "false" ? o.links.push(f) : f.tagName === "FORM" && f.getAttribute(t) !== "false" ? o.forms.push(f) : (o.links = Array.from(f.querySelectorAll('a:not([data-ln-ajax="false"])')), o.forms = Array.from(f.querySelectorAll('form:not([data-ln-ajax="false"])'))), o;
  }
  function v() {
    ft(function() {
      Zt({
        onInit: function(f) {
          if (m(f), !f.hasAttribute(t)) {
            for (const s of f.querySelectorAll("[" + t + "]"))
              m(s);
            const o = f.closest && f.closest("[" + t + "]");
            if (o && o.getAttribute(t) !== "false") {
              const s = _(f);
              c(s.links), u(s.forms);
            }
          }
        }
      }), qt([t], function(f) {
        m(f);
      });
    }, "ln-ajax");
  }
  function b() {
    for (const f of document.querySelectorAll("[" + t + "]"))
      m(f);
  }
  window[e] = m, window[e].destroy = h, v(), document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", b) : b();
})();
function mr(t, { isHydration: e = !1, hasPrimaryRegion: n = !1, primaryMatch: d = null } = {}) {
  const p = n ? !d : !t.some((l) => l.match), m = [], c = [];
  for (const l of t)
    if (!(!l.targetEl && !l.isPending)) {
      if (!l.match) {
        const _ = e && l.hasHydrate && l.hasChildren;
        !l.hasKeep && l.hasChildren && !_ && l.targetEl && m.push(l);
        continue;
      }
      l.hasKeep && l.mountedTemplate === l.match.route.templateNode || c.push(Object.assign({}, l, {
        skipMount: e && l.hasHydrate && l.hasChildren
      }));
    }
  c.sort((l, _) => l.regionKey === "__primary__" ? -1 : _.regionKey === "__primary__" ? 1 : 0);
  const h = c.find((l) => l.regionKey === "__primary__") || c[0] || null;
  return { notFound: p, clears: m, swaps: c, owner: h };
}
function Qt(t) {
  if (!t || typeof t != "string") return "";
  let e = t.trim().replace(/\/+$/, "");
  return !e || e === "/" ? "" : e.startsWith("/") ? e : "/" + e;
}
function gr(t, e) {
  const n = Qt(e);
  if (!n) return t && t.replace(/\/+$/, "") || "/";
  const d = (t || "/").replace(/\/+$/, "") || "/";
  return d === n ? "/" : d.startsWith(n + "/") ? d.slice(n.length).replace(/\/+$/, "") || "/" : d;
}
function li(t, e) {
  const n = Qt(e);
  if (!n) return t || "/";
  const d = t || "/", p = d.indexOf("#"), m = p !== -1 ? d.slice(0, p) : d, c = p !== -1 ? d.slice(p) : "", u = m.indexOf("?"), h = u !== -1 ? m.slice(0, u) : m, l = u !== -1 ? m.slice(u) : "";
  let _;
  if (h === n)
    _ = n + "/";
  else if (h.startsWith(n + "/"))
    _ = h;
  else {
    const v = h.startsWith("/") ? h : "/" + h;
    _ = v === "/" ? n + "/" : n + v;
  }
  return _ + l + c;
}
function Me() {
  if (typeof document > "u") return "";
  const t = document.querySelector("[data-ln-outlet]") || document.querySelector("[data-ln-router-base]");
  if (t && t.hasAttribute("data-ln-router-base"))
    return Qt(t.getAttribute("data-ln-router-base"));
  const e = document.querySelector("base[href]");
  if (e)
    try {
      const n = new URL(e.getAttribute("href"), window.location.origin);
      return Qt(n.pathname);
    } catch {
      return Qt(e.getAttribute("href"));
    }
  return "";
}
const ci = {
  navigate: function(t) {
    Yt(t, { historyAction: "push" });
  },
  replace: function(t) {
    Yt(t, { historyAction: "replace" });
  },
  base: function() {
    return Me();
  },
  toUrl: function(t) {
    return li(t, Me());
  },
  current: function() {
    return he === null ? null : {
      path: he,
      fullPath: fi,
      base: hi,
      params: pi,
      query: mi,
      route: gi,
      regions: ui
    };
  }
}, en = "data-ln-route", di = "lnRoute";
typeof window < "u" && (window.lnRouter = ci);
function Ee(t) {
  wi(t), vi(t), gt.size > 0 && yi();
}
const _r = {
  "data-ln-route": { effect: Ee, type: "string", description: "URL path pattern matched by this route template" },
  "data-ln-route-target": { effect: Ee, type: "string", description: "Target outlet element selector where route content is rendered" },
  "data-ln-route-title": { effect: Ee, type: "string", description: "Document title template set when route is activated" },
  "data-ln-route-keep": { type: "boolean", fallback: !1, description: "Preserve mounted DOM nodes in memory instead of rebuilding" },
  "data-ln-router-base": { type: "string", description: 'Base URL prefix for subdirectory routing (e.g. "/spa")' },
  "data-ln-router-hydrate": { type: "boolean", fallback: !1, description: "Hydrate existing DOM content on initial router boot" }
}, gt = /* @__PURE__ */ new Map(), Ae = /* @__PURE__ */ new WeakMap();
let ui = /* @__PURE__ */ new Map(), mn = !1, he = null, fi = null, hi = "", pi = {}, mi = {}, gi = null, Fe = !1;
function gn(t, e, n) {
  Fe ? queueMicrotask(function() {
    L(t, e, n);
  }) : L(t, e, n);
}
function nn(t) {
  try {
    const u = new URL(t, window.location.origin);
    t = u.pathname + u.search + u.hash;
  } catch {
  }
  let [e] = t.split("#"), [n, d] = e.split("?");
  const p = {};
  if (d) {
    const u = new URLSearchParams(d);
    for (const [h, l] of u.entries())
      p[h] = l;
  }
  const m = Me();
  return { path: gr(n, m), query: p, base: m };
}
function _i(t, e) {
  if (t.pattern === "*") return 1;
  if (e.pattern === "*") return -1;
  const n = t.segments, d = e.segments, p = Math.max(n.length, d.length);
  for (let m = 0; m < p; m++) {
    const c = n[m], u = d[m];
    if (c === void 0) return 1;
    if (u === void 0) return -1;
    if (c === "*") return 1;
    if (u === "*") return -1;
    const h = c.startsWith(":"), l = u.startsWith(":");
    if (h && !l) return 1;
    if (!h && l) return -1;
  }
  return 0;
}
function bi(t, e) {
  const n = t.split("/").filter(Boolean);
  for (const d of e) {
    if (d.pattern === "*")
      return {
        route: d,
        params: { wildcard: t }
      };
    const p = d.segments, m = {};
    let c = !0;
    if (!(n.length > p.length && p[p.length - 1] !== "*")) {
      for (let u = 0; u < p.length; u++) {
        const h = p[u], l = n[u];
        if (h === "*") {
          m.wildcard = n.slice(u).join("/");
          break;
        }
        if (l === void 0) {
          c = !1;
          break;
        }
        if (h.startsWith(":"))
          m[h.slice(1)] = decodeURIComponent(l);
        else if (h !== l) {
          c = !1;
          break;
        }
      }
      if (c && (p.indexOf("*") !== -1 || n.length <= p.length))
        return { route: d, params: m };
    }
  }
  return null;
}
function Pe(t, e = {}) {
  const n = e.warn !== !1;
  if (t !== "__primary__") {
    const p = document.getElementById(t);
    return !p && n && console.warn(`[ln-router] Explicit target element #${t} not found in DOM`), p;
  }
  const d = document.querySelector("[data-ln-outlet]") || document.querySelector("main");
  return !d && n && console.warn("[ln-router] Default outlet (element with [data-ln-outlet] or <main>) not found in DOM"), d;
}
function _n(t) {
  if (!t) return;
  const e = Array.from(t.querySelectorAll("*")), n = [t].concat(e);
  for (const p of n)
    for (const m of Object.keys(p))
      if (m.startsWith("ln") && p[m] && typeof p[m].destroy == "function")
        try {
          p[m].destroy();
        } catch (c) {
          console.error(`[ln-router] Error destroying component ${m} on element:`, p, c);
        }
  const d = document.querySelectorAll('[data-ln-popover="open"]');
  for (const p of d) {
    const m = p.lnPopover;
    if (m && m.trigger && t.contains(m.trigger))
      try {
        m.destroy();
      } catch (c) {
        console.error("[ln-router] Error destroying open popover:", c);
      }
  }
}
function Yt(t, e = {}) {
  const { path: n, query: d, base: p } = nn(t), m = li(t, p), c = /* @__PURE__ */ new Map();
  for (const [o, s] of gt)
    c.set(o, bi(n, s.sorted));
  const u = c.get("__primary__") || null, h = Pe("__primary__", { warn: !!u }), l = gt.has("__primary__"), _ = [];
  for (const [o, s] of c) {
    const i = o === "__primary__" ? h : Pe(o, { warn: !1 }), g = !i && !!(u && u.route && u.route.templateNode && u.route.templateNode.content && u.route.templateNode.content.querySelector("#" + CSS.escape(o)));
    !i && !g && s && console.warn(`[ln-router] Explicit target element #${o} not found in DOM`), _.push({
      regionKey: o,
      match: s,
      targetEl: i,
      isPending: g,
      hasKeep: !!i && i.hasAttribute("data-ln-route-keep"),
      hasHydrate: !!i && i.hasAttribute("data-ln-router-hydrate"),
      hasChildren: !!i && i.children.length > 0,
      mountedTemplate: i && Ae.get(i) || null
    });
  }
  const v = mr(_, {
    isHydration: !!e.isHydration,
    hasPrimaryRegion: l,
    primaryMatch: u
  });
  if (v.notFound) {
    gn(document.body, "ln-router:not-found", { path: n });
    return;
  }
  if (W(h || document.body, "ln-router:before-navigate", {
    from: he,
    to: m,
    path: n,
    params: u ? u.params : {},
    query: d
  }).defaultPrevented) return;
  e.historyAction === "push" ? window.history.pushState(null, "", m) : e.historyAction === "replace" && window.history.replaceState(null, "", m);
  const f = function() {
    for (const o of v.clears)
      _n(o.targetEl), o.targetEl.replaceChildren(), Ae.delete(o.targetEl);
    for (const o of v.swaps) {
      if ((o.isPending || !o.targetEl || !document.contains(o.targetEl)) && (o.targetEl = o.regionKey === "__primary__" ? h : document.getElementById(o.regionKey)), !o.targetEl) {
        console.warn(`[ln-router] Target element #${o.regionKey} could not be resolved`);
        continue;
      }
      if (o.skipMount || (_n(o.targetEl), o.targetEl.replaceChildren(o.match.route.templateNode.content.cloneNode(!0))), Ae.set(o.targetEl, o.match.route.templateNode), v.owner && o.regionKey === v.owner.regionKey) {
        if (o.match.route.title) {
          let s = o.match.route.title;
          if (o.match.params)
            for (const [i, g] of Object.entries(o.match.params))
              s = s.replace(new RegExp("\\{\\{\\s*" + i + "\\s*\\}\\}", "g"), g);
          document.title = s;
        }
        if (!e.isHydration) {
          o.targetEl.hasAttribute("tabindex") || o.targetEl.setAttribute("tabindex", "-1");
          const s = o.targetEl.querySelector("h1, h2, h3, h4, h5, h6");
          s ? (s.setAttribute("tabindex", "-1"), s.focus()) : o.targetEl.focus(), o.regionKey === "__primary__" && o.targetEl.scrollIntoView({ block: "start", behavior: "instant" });
        }
      }
      gn(o.targetEl, "ln-router:navigated", {
        path: n,
        fullPath: m,
        base: p,
        params: o.match.params,
        query: d,
        route: o.match.route,
        target: o.targetEl,
        region: o.regionKey
      });
    }
    he = n, fi = m, hi = p, mi = d, gi = u ? u.route : null, pi = u ? u.params : {}, ui = new Map(
      Array.from(c.entries()).map(([o, s]) => [o, s ? { route: s.route, params: s.params } : null])
    );
  };
  document.startViewTransition && !e.isHydration ? document.startViewTransition(f) : f();
}
function br(t) {
  const e = t.target.closest("a");
  if (!e || !Nn(t, e)) return;
  const n = e.getAttribute("href"), { path: d } = nn(n);
  for (const p of gt.values())
    if (bi(d, p.sorted)) {
      t.preventDefault(), Yt(n, { historyAction: "push" });
      return;
    }
}
function yr(t, e) {
  const n = Object.keys(t), d = Object.keys(e);
  if (n.length !== d.length) return !1;
  for (let p = 0; p < n.length; p++) {
    const m = n[p];
    if (t[m] !== e[m]) return !1;
  }
  return !0;
}
function vr() {
  const t = window.location.pathname + window.location.search, e = ci.current();
  if (e && e.path != null) {
    const n = nn(t);
    if (e.path === n.path && yr(e.query, n.query))
      return;
  }
  Yt(t, { historyAction: "skip" });
}
function yi() {
  mn || (mn = !0, ft(function() {
    document.addEventListener("click", br), window.addEventListener("popstate", vr), Fe = !0;
    const t = window.location.pathname + window.location.search + window.location.hash;
    Yt(t, { historyAction: "replace", isHydration: !0 }), Fe = !1;
  }, "ln-router"));
}
function vi(t) {
  const e = t.getAttribute(en);
  if (!e) return;
  const n = t.getAttribute("data-ln-route-target") || null;
  if (n === "__primary__") {
    console.warn(`[ln-router] "__primary__" is a reserved region key and cannot be used as data-ln-route-target. Route "${e}" rejected.`);
    return;
  }
  const d = n || "__primary__";
  gt.has(d) || gt.set(d, { routes: /* @__PURE__ */ new Map(), sorted: [] });
  const p = gt.get(d);
  if (p.routes.has(e)) {
    console.warn(`[ln-router] Duplicate route pattern registered: "${e}" in region "${d}"`);
    return;
  }
  const m = t.getAttribute("data-ln-route-title"), c = e.split("/").filter(Boolean), u = {
    pattern: e,
    segments: c,
    target: n,
    title: m,
    templateNode: t
  }, h = Pe(d);
  h && h.contains(t) && console.warn(`[ln-router] Route template with pattern "${e}" is declared inside its own outlet element:`, t), p.routes.set(e, u), p.sorted = Array.from(p.routes.values()).sort(_i);
}
function wi(t) {
  const e = t.getAttribute(en);
  if (!e) return;
  const d = t.getAttribute("data-ln-route-target") || null || "__primary__", p = gt.get(d);
  p && (p.routes.delete(e), p.sorted = Array.from(p.routes.values()).sort(_i), p.routes.size === 0 && gt.delete(d));
}
function Ei(t) {
  return this.dom = t, vi(t), this;
}
Ei.prototype.destroy = function() {
  wi(this.dom), delete this.dom[di];
};
B(en, di, Ei, "ln-router", {
  attributes: _r,
  onInit: function() {
    gt.size > 0 && yi();
  }
});
(function() {
  const t = "data-ln-modal", e = "lnModal", n = "data-ln-modal-for", d = "data-ln-modal-close";
  if (window[e] !== void 0) return;
  const p = {
    "data-ln-modal": {
      type: "enum",
      values: ["open", "close"],
      fallback: "close",
      effect: _,
      description: "Control state of the modal dialog"
    },
    "data-ln-modal-for": {
      type: "string",
      description: "Target modal ID to open on trigger click"
    },
    "data-ln-modal-mode": {
      type: "enum",
      values: ["new", "edit"],
      fallback: "new",
      description: "Operational mode of the modal (new vs edit)"
    },
    "data-ln-modal-close": {
      type: "trigger",
      description: "Click dismiss trigger inside the modal"
    }
  }, m = /* @__PURE__ */ new Set();
  let c = null;
  function u() {
    c || (c = function(v) {
      if (xt(v)) return;
      const b = v.target.closest("[" + n + "]");
      if (!b || je(b)) return;
      const f = b.getAttribute(n);
      if (!f) return;
      const o = document.getElementById(f);
      !o || !o[e] || (v.preventDefault(), b.hasAttribute("data-ln-modal-mode") ? o.setAttribute("data-ln-modal-mode", b.getAttribute("data-ln-modal-mode")) : o.hasAttribute("data-ln-modal-mode") && o.setAttribute("data-ln-modal-mode", "new"), o.setAttribute(t, "open"));
    }, document.addEventListener("click", c));
  }
  function h() {
    m.size > 0 || !c || (document.removeEventListener("click", c), c = null);
  }
  function l(v) {
    this.dom = v, this.isOpen = v.getAttribute(t) === "open";
    const b = this;
    return this._onRequestOpen = function() {
      b.dom.setAttribute(t, "open");
    }, this._onRequestClose = function() {
      b.dom.setAttribute(t, "close");
    }, this._onCancel = function(f) {
      f.preventDefault(), b.dom.setAttribute(t, "close");
    }, this._onClose = function() {
      !b.isOpen || b.dom.getAttribute(t) !== "open" || b.dom.open || (b._isNativeClosing = !0, b.dom.setAttribute(t, "close"));
    }, this._onClickClose = function(f) {
      const o = f.target.closest("[" + d + "]");
      o && b.dom.contains(o) && (f.preventDefault(), b.dom.setAttribute(t, "close"));
    }, this.dom.addEventListener("ln-modal:request-open", this._onRequestOpen), this.dom.addEventListener("ln-modal:request-close", this._onRequestClose), this.dom.addEventListener("cancel", this._onCancel), this.dom.addEventListener("close", this._onClose), this.dom.addEventListener("click", this._onClickClose), m.add(this), u(), this.isOpen && (typeof this.dom.showModal == "function" && this.dom.showModal(), document.body.classList.add("ln-modal-open"), L(this.dom, "ln-modal:open", { modalId: this.dom.id, target: this.dom })), this;
  }
  l.prototype.open = function() {
    this.dom.setAttribute(t, "open");
  }, l.prototype.close = function() {
    this.dom.setAttribute(t, "close");
  }, l.prototype.toggle = function() {
    const v = this.dom.getAttribute(t);
    this.dom.setAttribute(t, v === "open" ? "close" : "open");
  }, l.prototype.destroy = function() {
    if (this.dom[e]) {
      if (this.dom.removeEventListener("ln-modal:request-open", this._onRequestOpen), this.dom.removeEventListener("ln-modal:request-close", this._onRequestClose), this.dom.removeEventListener("cancel", this._onCancel), this.dom.removeEventListener("close", this._onClose), this.dom.removeEventListener("click", this._onClickClose), m.delete(this), h(), this.isOpen) {
        const v = this.dom;
        Array.prototype.some.call(
          document.querySelectorAll("[" + t + '="open"]'),
          function(f) {
            return f !== v;
          }
        ) || document.body.classList.remove("ln-modal-open");
      }
      delete this.dom[e];
    }
  };
  function _(v) {
    const b = v[e];
    if (!b) return;
    const f = !!b._isNativeClosing;
    b._isNativeClosing = !1;
    const s = v.getAttribute(t) === "open";
    if (s === b.isOpen) {
      s && v.isConnected && !v.open && typeof v.showModal == "function" && v.showModal();
      return;
    }
    if (s) {
      if (W(v, "ln-modal:before-open", { modalId: v.id, target: v }).defaultPrevented) {
        v.setAttribute(t, "close");
        return;
      }
      b.isOpen = !0, document.body.classList.add("ln-modal-open"), typeof v.showModal == "function" && v.showModal();
      const g = v.querySelector("[autofocus]");
      if (g && $t(g))
        g.focus();
      else {
        const r = v.querySelectorAll('input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), select:not([disabled])'), y = Array.prototype.find.call(r, $t);
        if (y) y.focus();
        else {
          const a = v.querySelectorAll("a[href], button:not([disabled])"), w = Array.prototype.find.call(a, $t);
          w && w.focus();
        }
      }
      L(v, "ln-modal:open", { modalId: v.id, target: v });
    } else {
      if (!f && W(v, "ln-modal:before-close", { modalId: v.id, target: v }).defaultPrevented) {
        v.setAttribute(t, "open");
        return;
      }
      b.isOpen = !1, v.hasAttribute("data-ln-modal-mode") && v.setAttribute("data-ln-modal-mode", "new"), typeof v.close == "function" && v.open && v.close(), document.querySelector("[" + t + '="open"]') || document.body.classList.remove("ln-modal-open"), L(v, "ln-modal:close", { modalId: v.id, target: v });
    }
  }
  B(t, e, l, "ln-modal", {
    attributes: p
  });
})();
(function() {
  const t = "data-ln-ui-coordinator", e = "lnUiCoordinator";
  if (window[e] !== void 0) return;
  const n = {
    "data-ln-ui-coordinator": {
      type: "marker",
      description: "Mounts UI coordinator mediating global hash-routing, modals, and toasts"
    }
  };
  document.addEventListener("click", function(m) {
    if (m.ctrlKey || m.metaKey || m.button === 1) return;
    const c = m.target.closest('a[href^="#"]');
    if (!c) return;
    const u = c.getAttribute("href"), h = Xt(u);
    for (const l in h) {
      const _ = document.getElementById(l);
      if (_ && _.lnModal) {
        if (!Ze(m)) return;
        mt(l, h[l]), _.lnModal.isOpen || L(_, "ln-modal:request-open", {});
        return;
      }
    }
  });
  function d() {
    const m = location.hash;
    if (!m) return;
    const c = Xt(m);
    for (const u in c) {
      const h = document.getElementById(u);
      h && h.lnModal && !h.lnModal.isOpen && L(h, "ln-modal:request-open", {});
    }
  }
  window.addEventListener("hashchange", d), document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", d) : d(), document.addEventListener("ln-modal:close", function(m) {
    const c = m.target;
    c && c.id && at(c.id) !== null && mt(c.id, null);
  }), document.addEventListener("ln-ajax:success", function(m) {
    const u = (m.detail || {}).data;
    if (u && u.message) {
      const l = u.message;
      L(window, "ln-toast:enqueue", {
        type: l.type || "success",
        title: l.title || "",
        message: typeof l == "string" ? l : l.body || ""
      });
    }
    const h = m.target.closest("[data-ln-modal]");
    h && h.lnModal && (h.id && at(h.id) !== null && mt(h.id, null), L(h, "ln-modal:request-close", {}));
  }), document.addEventListener("ln-ajax:error", function(m) {
    const u = (m.detail || {}).data;
    if (u && u.message) {
      const h = u.message;
      L(window, "ln-toast:enqueue", {
        type: h.type || "error",
        title: h.title || "",
        message: typeof h == "string" ? h : h.body || ""
      });
    }
  }), document.addEventListener("ln-upload:error", function(m) {
    const c = m.detail || {};
    c.message && L(window, "ln-toast:enqueue", {
      type: "error",
      title: "",
      message: c.message
    });
  });
  function p(m) {
    return this.dom = m, this;
  }
  p.prototype.destroy = function() {
    delete this.dom[e];
  }, B(t, e, p, "ln-ui-coordinator", {
    attributes: n
  });
})();
function wr(t, e) {
  if (!t) return 0;
  if (e <= 0)
    return t.startsWith("-") ? 1 : 0;
  let n = e, d = 0;
  for (let p = 0; p < t.length && n > 0; p++)
    d = p + 1, /[0-9]/.test(t[p]) && n--;
  return n > 0 && (d = t.length), d;
}
(function() {
  const t = "data-ln-number", e = "lnNumber";
  if (window[e] !== void 0) return;
  function n(_) {
    const v = _[e];
    v && (v.isTextElement ? v._initTextElement() : isNaN(v.value) || v._displayFormatted(v.value));
  }
  const d = {
    "data-ln-number": { type: "marker", effect: n, description: "Activates localized number formatting on input or text element" },
    "data-ln-value": { type: "float", effect: n, description: "Raw unformatted numeric value" },
    "data-ln-number-decimals": { type: "integer", fallback: 0, min: 0, max: 20, effect: n, description: "Number of decimal fraction digits" },
    "data-ln-number-min": { type: "float", effect: n, description: "Minimum allowed numeric value" },
    "data-ln-number-max": { type: "float", effect: n, description: "Maximum allowed numeric value" }
  }, p = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value"), m = /* @__PURE__ */ new Set();
  let c = !1;
  function u() {
    me(), !c && (c = !0, document.addEventListener("ln-core:locale-change", function() {
      m.forEach(function(_) {
        _.isTextElement ? _._formatTextContent() : isNaN(_.value) || _._displayFormatted(_.value);
      });
    }));
  }
  function h(_) {
    if (_[e]) return _[e];
    _[e] = this, this.dom = _;
    const v = this;
    if (m.add(this), u(), _.tagName !== "INPUT")
      return this.isTextElement = !0, this._initTextElement(), this;
    const b = document.createElement("input");
    b.type = "hidden", b.name = _.name, _.removeAttribute("name"), _.hasAttribute("data-ln-fill-as") && b.setAttribute("data-ln-fill-as", _.getAttribute("data-ln-fill-as")), _.type = "text", _.setAttribute("inputmode", "decimal"), _.insertAdjacentElement("afterend", b), this._hidden = b, Object.defineProperty(b, "value", {
      get: function() {
        return p.get.call(b);
      },
      set: function(o) {
        if (p.set.call(b, o), o !== "" && !isNaN(parseFloat(o))) {
          const s = v.dom.getAttribute("data-ln-number-decimals");
          v._setDisplayRaw(rt(parseFloat(o), J(v.dom), { maxDecimals: s }));
        } else
          v._setDisplayRaw("");
        v.dom.dispatchEvent(new Event("input", { bubbles: !0 }));
      }
    }), $e(_, p, {
      get: function() {
        return p.get.call(_);
      },
      set: function(o) {
        if (o === "") {
          v._setDisplayRaw(""), v._setHiddenRaw(""), _.dispatchEvent(new Event("input", { bubbles: !0 }));
          return;
        }
        const s = typeof o == "number" ? o : parseFloat(String(o));
        if (isNaN(s))
          v._setDisplayRaw(String(o)), v._setHiddenRaw("");
        else {
          v._setHiddenRaw(s);
          const i = _.getAttribute("data-ln-number-decimals");
          v._setDisplayRaw(rt(s, J(_), { maxDecimals: i }));
        }
        _.dispatchEvent(new Event("input", { bubbles: !0 }));
      }
    }), this._onInput = function() {
      v._handleInput();
    }, _.addEventListener("input", this._onInput), this._onKeyDown = function(o) {
      if (o.key !== "Backspace") return;
      const s = _.selectionStart, i = _.selectionEnd;
      if (s !== i || s === 0) return;
      const g = fe(J(_)), r = p.get.call(_), y = r[s - 1];
      if (y === g.groupSep || /\s/.test(y)) {
        o.preventDefault();
        const a = s - 2 >= 0 ? s - 2 : 0, w = r.slice(0, a) + r.slice(s);
        p.set.call(_, w), _.setSelectionRange(a, a), _.dispatchEvent(new Event("input", { bubbles: !0 }));
      }
    }, _.addEventListener("keydown", this._onKeyDown), this._onPaste = function(o) {
      o.preventDefault();
      const s = (o.clipboardData || window.clipboardData).getData("text"), i = sr(s, J(_));
      v.value = isNaN(i) ? NaN : i;
    }, _.addEventListener("paste", this._onPaste);
    const f = _.value;
    if (f !== "") {
      const o = parseFloat(f);
      if (!isNaN(o)) {
        const s = _.getAttribute("data-ln-number-decimals");
        this._setHiddenRaw(o), this._setDisplayRaw(rt(o, J(_), { maxDecimals: s })), _.dispatchEvent(new Event("input", { bubbles: !0 }));
      }
    }
    return _.form && (this._onFormReset = function() {
      setTimeout(function() {
        const o = _.defaultValue;
        if (o !== "") {
          const s = parseFloat(o);
          if (!isNaN(s)) {
            const i = _.getAttribute("data-ln-number-decimals");
            v._setHiddenRaw(s), v._setDisplayRaw(rt(s, J(_), { maxDecimals: i })), _.dispatchEvent(new Event("input", { bubbles: !0 }));
            return;
          }
        }
        v._setHiddenRaw(""), v._setDisplayRaw(""), _.dispatchEvent(new Event("input", { bubbles: !0 }));
      }, 0);
    }, _.form.addEventListener("reset", this._onFormReset)), this;
  }
  h.prototype._initTextElement = function() {
    const _ = this.dom;
    let v = _.getAttribute("data-ln-value"), b = _.getAttribute("data-ln-number"), f = null;
    v !== null && v !== "" ? f = v : b !== null && b !== "" && b !== "true" ? f = b : f = _.textContent.trim();
    const o = parseFloat(f);
    isNaN(o) ? this._rawValue = null : (this._rawValue = o, _.hasAttribute("data-ln-value") || (this._autoValue = !0, _.setAttribute("data-ln-value", String(o))), this._formatTextContent());
  }, h.prototype._formatTextContent = function() {
    if (this._rawValue !== null && !isNaN(this._rawValue)) {
      const _ = this.dom.getAttribute("data-ln-number-decimals"), v = rt(this._rawValue, J(this.dom), { maxDecimals: _ });
      this._formattedText = v, this.dom.textContent !== v && (this.dom.textContent = v);
    }
  }, h.prototype._handleInput = function() {
    const _ = this.dom, v = p.get.call(_);
    if (v === "") {
      this._setHiddenRaw(""), L(_, "ln-number:input", { value: NaN, formatted: "" });
      return;
    }
    if (v === "-") {
      this._setHiddenRaw(""), L(_, "ln-number:input", { value: NaN, formatted: "-" });
      return;
    }
    const b = _.selectionStart;
    let f = 0;
    for (let C = 0; C < b; C++)
      /[0-9]/.test(v[C]) && f++;
    const o = J(_), s = fe(o);
    let i = v, g = si(v, s.groupSep, s.decimalSep), r = parseFloat(g);
    if (isNaN(r)) {
      this._setHiddenRaw(""), L(_, "ln-number:input", { value: NaN, formatted: v });
      return;
    }
    const y = _.getAttribute("data-ln-number-decimals"), a = g.indexOf(".");
    if (y !== null && a !== -1) {
      const C = parseInt(y, 10), T = g.slice(a + 1);
      if (C === 0)
        g = g.slice(0, a), i = i.split(s.decimalSep)[0], r = parseFloat(g), this._setDisplayRaw(i);
      else if (T.length > C) {
        g = g.slice(0, a + 1 + C);
        const x = i.split(s.decimalSep);
        i = x[0] + s.decimalSep + x[1].slice(0, C), r = parseFloat(g), this._setDisplayRaw(i);
      }
    }
    const w = _.getAttribute("data-ln-number-max");
    if (w !== null && r > parseFloat(w)) {
      const C = parseFloat(w), T = rt(C, o, { maxDecimals: y });
      this._setDisplayRaw(T), this._setHiddenRaw(C), _.setSelectionRange(T.length, T.length), L(_, "ln-number:input", { value: C, formatted: T });
      return;
    }
    if (i.endsWith(s.decimalSep) || s.decimalSep !== "." && i.endsWith(".")) {
      this._setHiddenRaw(r), L(_, "ln-number:input", { value: r, formatted: i });
      return;
    }
    const E = g.indexOf(".");
    if (E !== -1 && g.slice(E + 1).endsWith("0")) {
      this._setHiddenRaw(r), L(_, "ln-number:input", { value: r, formatted: i });
      return;
    }
    let S;
    if (y !== null)
      S = rt(r, o, { maxDecimals: y });
    else {
      const C = E !== -1 ? g.slice(E + 1).length : 0;
      S = rt(r, o, { userDecimals: C });
    }
    this._setDisplayRaw(S);
    const A = wr(S, f);
    _.setSelectionRange(A, A), this._setHiddenRaw(r), L(_, "ln-number:input", { value: r, formatted: S });
  }, h.prototype._setHiddenRaw = function(_) {
    this._hidden && p.set.call(this._hidden, String(_));
  }, h.prototype._setDisplayRaw = function(_) {
    this.isTextElement ? this.dom.textContent = String(_) : p.set.call(this.dom, String(_));
  }, h.prototype._displayFormatted = function(_) {
    if (this.isTextElement)
      this._formatTextContent();
    else {
      const v = this.dom.getAttribute("data-ln-number-decimals");
      this._setDisplayRaw(rt(_, J(this.dom), { maxDecimals: v }));
    }
  }, Object.defineProperty(h.prototype, "value", {
    get: function() {
      if (this.isTextElement)
        return this._rawValue;
      const _ = p.get.call(this._hidden);
      return _ === "" ? NaN : parseFloat(_);
    },
    set: function(_) {
      const v = typeof _ == "number" ? _ : parseFloat(_);
      if (this.isTextElement) {
        isNaN(v) ? (this._rawValue = null, this.dom.textContent = "") : (this._rawValue = v, this.dom.setAttribute("data-ln-value", String(v)), this._formatTextContent());
        return;
      }
      if (isNaN(v)) {
        this._setDisplayRaw(""), this._setHiddenRaw(""), this.dom.dispatchEvent(new Event("input", { bubbles: !0 }));
        return;
      }
      this._setHiddenRaw(v);
      const b = this.dom.getAttribute("data-ln-number-decimals");
      this._setDisplayRaw(rt(v, J(this.dom), { maxDecimals: b })), this.dom.dispatchEvent(new Event("input", { bubbles: !0 }));
    }
  }), Object.defineProperty(h.prototype, "formatted", {
    get: function() {
      return this.isTextElement ? this.dom.textContent : p.get.call(this.dom);
    }
  }), h.prototype.destroy = function() {
    this.dom[e] && (m.delete(this), this._onLocaleChange && document.removeEventListener("ln-core:locale-change", this._onLocaleChange), this.isTextElement || (this._onFormReset && this.dom.form && this.dom.form.removeEventListener("reset", this._onFormReset), this.dom.removeEventListener("input", this._onInput), this.dom.removeEventListener("keydown", this._onKeyDown), this.dom.removeEventListener("paste", this._onPaste), this._hidden && (this.dom.name = this._hidden.name, this._hidden.remove()), this.dom.type = "number", this.dom.removeAttribute("inputmode")), delete this.dom[e]);
  };
  function l(_) {
    const v = _[e];
    !v || !v.isTextElement || _.textContent !== v._formattedText && (v._autoValue && _.removeAttribute("data-ln-value"), v._initTextElement());
  }
  B(t, e, h, "ln-number", {
    attributes: d,
    extraAttributes: ["lang"],
    onAttributeChange: n,
    onSubtreeChange: l
  });
})();
const Be = /^(short|medium|long)(\s+datetime)?$/, Er = {
  short: { dateStyle: "short" },
  medium: { dateStyle: "medium" },
  long: { dateStyle: "long" },
  "short datetime": { dateStyle: "short", timeStyle: "short" },
  "medium datetime": { dateStyle: "medium", timeStyle: "short" },
  "long datetime": { dateStyle: "long", timeStyle: "short" }
};
function Ar(t) {
  return !t || t === "" ? { dateStyle: "medium" } : String(t).trim().match(Be) ? Er[t.trim()] : null;
}
function jt(t) {
  if (!t || typeof t != "string") return null;
  const e = t.trim();
  if (e.length < 6) return null;
  let n, d;
  if (e.indexOf(".") !== -1)
    n = ".", d = e.split(".");
  else if (e.indexOf("/") !== -1)
    n = "/", d = e.split("/");
  else if (e.indexOf("-") !== -1)
    n = "-", d = e.split("-");
  else
    return null;
  if (d.length !== 3) return null;
  const p = [];
  for (let l = 0; l < 3; l++) {
    const _ = parseInt(d[l], 10);
    if (isNaN(_)) return null;
    p.push(_);
  }
  let m, c, u;
  n === "." ? (m = p[0], c = p[1], u = p[2]) : n === "/" ? (c = p[0], m = p[1], u = p[2]) : d[0].length === 4 ? (u = p[0], c = p[1], m = p[2]) : (m = p[0], c = p[1], u = p[2]), u < 100 && (u += u < 50 ? 2e3 : 1900);
  const h = new Date(u, c - 1, m);
  return h.getFullYear() !== u || h.getMonth() !== c - 1 || h.getDate() !== m ? null : h;
}
function Se(t, e, n, d) {
  if (!t || !(t instanceof Date) || isNaN(t.getTime()) || !e || typeof e != "string") return "";
  const p = t.getDate(), m = t.getMonth(), c = t.getFullYear(), u = t.getHours(), h = t.getMinutes();
  let l, _;
  const v = (n || "").toLowerCase().split("-")[0];
  let b = !1;
  try {
    const s = new Intl.DateTimeFormat(n, { month: "long" }).resolvedOptions().locale.toLowerCase().split("-")[0];
    b = !!(d && s !== v);
  } catch {
    b = !!d;
  }
  if (b && d && d.monthsLong)
    l = d.monthsLong[m];
  else
    try {
      l = new Intl.DateTimeFormat(n, { month: "long" }).format(t);
    } catch {
      l = String(m + 1);
    }
  if (b && d && d.monthsShort)
    _ = d.monthsShort[m];
  else
    try {
      _ = new Intl.DateTimeFormat(n, { month: "short" }).format(t);
    } catch {
      _ = String(m + 1);
    }
  const f = {
    yyyy: String(c),
    yy: String(c).slice(-2),
    MMMM: l,
    MMM: _,
    MM: String(m + 1).padStart(2, "0"),
    M: String(m + 1),
    dd: String(p).padStart(2, "0"),
    d: String(p),
    HH: String(u).padStart(2, "0"),
    mm: String(h).padStart(2, "0")
  };
  return e.replace(/yyyy|yy|MMMM|MMM|MM|M|dd|d|HH|mm/g, function(o) {
    return f[o] !== void 0 ? f[o] : o;
  });
}
function ie(t, e, n, d) {
  if (!t || !(t instanceof Date) || isNaN(t.getTime())) return "";
  const p = Ar(e);
  if (p)
    try {
      const m = new Intl.DateTimeFormat(n, p), c = (n || "").toLowerCase().split("-")[0], u = m.resolvedOptions().locale.toLowerCase().split("-")[0];
      return d && u !== c ? Se(t, "dd.MM.yyyy", n, d) : m.format(t);
    } catch {
      return Se(t, "dd.MM.yyyy", n, d);
    }
  return Se(t, e || "dd.MM.yyyy", n, d);
}
(function() {
  const t = "data-ln-date", e = "lnDate";
  if (window[e] !== void 0) return;
  function n(f) {
    const o = f[e];
    if (o) {
      if (o.isTextElement)
        o._initTextElement();
      else if (o.value) {
        const s = it(o.value);
        s && o._displayFormatted(s);
      }
    }
  }
  const d = {
    "data-ln-date": { type: "enum", values: ["short", "medium", "long", "full", "iso"], fallback: "medium", effect: n, description: "Date display style preset or activator" },
    "data-ln-date-format": { type: "string", effect: n, description: "Custom Intl.DateTimeFormat pattern or options" },
    "data-ln-date-locale": { type: "string", effect: n, description: "BCP 47 language tag override for date formatting" },
    "data-ln-value": { type: "string", effect: n, description: "Raw ISO date string or timestamp for non-time elements (td, span)" },
    "data-ln-date-dict": { type: "marker", description: "Container for date translation dictionary" },
    "data-ln-date-dict-key": { type: "string", description: "Dictionary key for relative time or custom date formatting" },
    "data-ln-date-field": { type: "string", description: "Field name mapping for date record binding" },
    "data-ln-date-label": { type: "string", description: "Accessible label text for the date input" }
  }, p = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
  function m(f, o, s) {
    L(f.dom, "ln-date:change", {
      value: o,
      formatted: f.dom.value,
      date: s
    }), f.dom.dispatchEvent(new Event("change", { bubbles: !0 }));
  }
  function c(f, o, s, i) {
    f._setHiddenRaw(o), p.set.call(f._picker, o), f._lastISO = o, i !== void 0 ? (f._isFormatting = !0, f.dom.value = i, f._isFormatting = !1) : s && f._displayFormatted(s), m(f, o, s);
  }
  function u(f) {
    f._setHiddenRaw(""), p.set.call(f._picker, ""), f._isFormatting = !0, f.dom.value = "", f._isFormatting = !1, f._lastISO = "", m(f, "", null);
  }
  const h = /* @__PURE__ */ new Set();
  let l = !1;
  function _() {
    me(), !l && (l = !0, document.addEventListener("ln-core:locale-change", function() {
      h.forEach(function(f) {
        if (f.isTextElement)
          f._formatTextContent();
        else if (f.value) {
          const o = it(f.value);
          o && f._displayFormatted(o);
        }
      });
    }));
  }
  function v(f) {
    if (f[e]) return f[e];
    f[e] = this, this.dom = f;
    const o = this;
    if (h.add(this), _(), f.tagName !== "INPUT")
      return this.isTextElement = !0, this._initTextElement(), this;
    this.isTextElement = !1;
    const s = f.value, i = f.name, g = f.parentNode;
    if (g) {
      const S = g.querySelectorAll("[data-ln-date-dict]");
      for (let A = 0; A < S.length; A++) {
        const C = S[A].getAttribute("data-ln-date-dict");
        if (C) {
          const T = Ge(S[A], "data-ln-date-dict-key");
          T["months-long"] && (T.monthsLong = T["months-long"].split(",").map((x) => x.trim())), T["months-short"] && (T.monthsShort = T["months-short"].split(",").map((x) => x.trim())), Hn(C, T);
        }
      }
    }
    const r = document.createElement("span");
    r.setAttribute("data-ln-date-field", ""), f.parentNode.insertBefore(r, f), r.appendChild(f), this._wrapper = r;
    const y = document.createElement("input");
    y.type = "hidden", y.name = i, f.removeAttribute("name"), f.hasAttribute("data-ln-fill-as") && y.setAttribute("data-ln-fill-as", f.getAttribute("data-ln-fill-as")), f.insertAdjacentElement("afterend", y), this._hidden = y;
    const a = document.createElement("input");
    a.type = "date", a.tabIndex = -1, a.setAttribute("tabindex", "-1"), a.setAttribute("aria-hidden", "true"), a.setAttribute("aria-label", f.getAttribute("data-ln-date-label") || "Date picker"), a.style.cssText = "position:absolute;opacity:0;width:0;height:0;overflow:hidden;pointer-events:none", y.insertAdjacentElement("afterend", a), this._picker = a, f.type = "text";
    const w = document.createElement("button");
    w.type = "button", w.setAttribute("aria-label", f.getAttribute("data-ln-date-label") || "Open date picker"), w.innerHTML = '<svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-calendar"></use></svg>', a.insertAdjacentElement("afterend", w), this._btn = w, this._lastISO = "", Object.defineProperty(y, "value", {
      get: function() {
        return p.get.call(y);
      },
      set: function(S) {
        if (p.set.call(y, S), S && S !== "") {
          const A = it(S);
          A && c(o, S, A);
        } else S === "" && u(o);
      }
    }), $e(f, p, {
      get: function() {
        return p.get.call(f);
      },
      set: function(S, A) {
        if (o._isFormatting) {
          A(S);
          return;
        }
        if (!S || S === "") {
          A(""), u(o);
          return;
        }
        const C = it(S) || jt(S);
        if (C) {
          const T = Ft(C), x = f.getAttribute(t) || "", I = J(f), q = Tt(I), D = ie(C, x, I, q);
          A(D), c(o, T, C, D);
        } else
          A(String(S)), u(o);
      }
    }), this._onPickerChange = function() {
      const S = a.value;
      if (S) {
        const A = it(S);
        A && c(o, S, A);
      } else
        u(o);
    }, a.addEventListener("change", this._onPickerChange), this._onBlur = function() {
      const S = o.dom.value.trim();
      if (S === "") {
        o._lastISO !== "" && u(o);
        return;
      }
      if (o._lastISO) {
        const C = it(o._lastISO);
        if (C) {
          const T = o.dom.getAttribute(t) || "", x = J(o.dom), I = Tt(x);
          if (S === ie(C, T, x, I)) return;
        }
      }
      const A = jt(S);
      if (A) {
        const C = Ft(A);
        c(o, C, A);
      } else if (o._lastISO) {
        const C = it(o._lastISO);
        C && o._displayFormatted(C);
      } else
        o.dom.value = "";
    }, f.addEventListener("blur", this._onBlur), this._onBtnClick = function() {
      o._openPicker();
    }, w.addEventListener("click", this._onBtnClick);
    const E = f.form;
    if (E && (this._form = E, this._onFormReset = function() {
      setTimeout(function() {
        const S = o.dom.value;
        if (S) {
          const A = it(S) || jt(S);
          if (A) {
            const C = Ft(A);
            c(o, C, A);
            return;
          }
        }
        u(o);
      }, 0);
    }, E.addEventListener("reset", this._onFormReset)), s && s !== "") {
      const S = it(s);
      S && c(o, s, S);
    }
    return this;
  }
  v.prototype._initTextElement = function() {
    const f = this.dom, o = f.getAttribute("data-ln-value"), s = f.getAttribute("data-ln-date"), i = f.getAttribute("datetime");
    let g = null;
    f.tagName === "TIME" && i !== null && i !== "" ? g = i : o !== null && o !== "" ? g = o : i !== null && i !== "" ? g = i : s !== null && s !== "" && s !== "true" && !Be.test(s) ? g = s : g = f.textContent.trim();
    const r = it(g) || jt(g);
    if (r && !isNaN(r.getTime())) {
      const y = Ft(r);
      this._rawValue = y, f.tagName !== "TIME" && !f.hasAttribute("data-ln-value") && (this._autoValue = !0, f.setAttribute("data-ln-value", y)), this._formatTextContent();
    } else
      this._rawValue = null;
  }, v.prototype._formatTextContent = function() {
    if (this._rawValue) {
      const f = it(this._rawValue);
      if (f) {
        let s = this.dom.getAttribute("data-ln-date-format");
        if (!s) {
          const y = this.dom.getAttribute("data-ln-date");
          y && Be.test(y) && (s = y);
        }
        const i = J(this.dom), g = Tt(i), r = ie(f, s || "medium", i, g);
        this._formattedText = r, this.dom.textContent !== r && (this.dom.textContent = r);
      }
    }
  }, v.prototype._openPicker = function() {
    if (typeof this._picker.showPicker == "function")
      try {
        this._picker.showPicker();
      } catch {
        this._picker.click();
      }
    else
      this._picker.click();
  }, v.prototype._setHiddenRaw = function(f) {
    p.set.call(this._hidden, f);
  }, v.prototype._displayFormatted = function(f) {
    const o = this.dom.getAttribute(t) || "", s = J(this.dom), i = Tt(s);
    this._isFormatting = !0, this.dom.value = ie(f, o, s, i), this._isFormatting = !1;
  }, Object.defineProperty(v.prototype, "value", {
    get: function() {
      return this.isTextElement ? this._rawValue || "" : p.get.call(this._hidden);
    },
    set: function(f) {
      if (this.isTextElement) {
        if (!f || f === "") {
          this._rawValue = null, this.dom.removeAttribute("data-ln-value"), this.dom.tagName === "TIME" && this.dom.removeAttribute("datetime"), this.dom.textContent = "";
          return;
        }
        const s = it(f) || jt(f);
        if (!s) return;
        const i = Ft(s);
        this._rawValue = i, this.dom.tagName === "TIME" ? this.dom.setAttribute("datetime", i) : this.dom.setAttribute("data-ln-value", i), this._formatTextContent();
        return;
      }
      if (!f || f === "") {
        u(this);
        return;
      }
      const o = it(f);
      o && c(this, f, o);
    }
  }), Object.defineProperty(v.prototype, "date", {
    get: function() {
      const f = this.value;
      return f ? it(f) : null;
    },
    set: function(f) {
      if (!f || !(f instanceof Date) || isNaN(f.getTime())) {
        this.value = "";
        return;
      }
      this.value = Ft(f);
    }
  }), Object.defineProperty(v.prototype, "formatted", {
    get: function() {
      return this.isTextElement ? this.dom.textContent : this.dom.value;
    }
  }), v.prototype.destroy = function() {
    if (!this.dom[e]) return;
    if (h.delete(this), this._onLocaleChange && document.removeEventListener("ln-core:locale-change", this._onLocaleChange), this.isTextElement) {
      delete this.dom[e];
      return;
    }
    this._form && this._onFormReset && this._form.removeEventListener("reset", this._onFormReset), this._picker.removeEventListener("change", this._onPickerChange), this.dom.removeEventListener("blur", this._onBlur), this._btn.removeEventListener("click", this._onBtnClick);
    const f = this.value;
    this._hidden.remove(), this._picker.remove(), this._btn.remove(), this._wrapper && this._wrapper.parentNode && (this._wrapper.parentNode.insertBefore(this.dom, this._wrapper), this._wrapper.remove()), delete this.dom.value, this.dom.name = this._hidden.name, this.dom.type = "date", f && (this.dom.value = f), delete this.dom[e];
  };
  function b(f) {
    const o = f[e];
    !o || !o.isTextElement || f.textContent !== o._formattedText && (o._autoValue && f.removeAttribute("data-ln-value"), o._initTextElement());
  }
  B(t, e, v, "ln-date", {
    attributes: d,
    extraAttributes: ["datetime", "lang"],
    onAttributeChange: n,
    onSubtreeChange: b
  });
})();
(function() {
  const t = "data-ln-nav", e = "lnNav";
  if (window[e] !== void 0) return;
  const n = {
    "data-ln-nav": { effect: c, type: "string", fallback: "active", description: "CSS class name applied to active navigation links" },
    "data-ln-nav-exact": { prop: "exact", read: At, effect: c, type: "boolean", fallback: !1, description: "Match exact URL pathname instead of prefix matching" }
  }, d = Y(n);
  if (history._lnNavCallbacks = history._lnNavCallbacks || [], !history._lnNavPatched) {
    const u = history.pushState;
    history.pushState = function() {
      u.apply(history, arguments);
      for (const l of history._lnNavCallbacks)
        l();
    };
    const h = history.replaceState;
    history.replaceState = function() {
      h.apply(history, arguments);
      for (const l of history._lnNavCallbacks)
        l();
    }, history._lnNavPatched = !0;
  }
  function p(u) {
    return this.dom = u, X(this, u, d), this.activeClass = u.getAttribute(t) || "active", this.updateHandler = () => this.update(), window.addEventListener("popstate", this.updateHandler), history._lnNavCallbacks.push(this.updateHandler), this.observer = null, this.update(), this;
  }
  p.prototype.update = function() {
    if (!this.activeClass || W(this.dom, "ln-nav:before-update", { target: this.dom }).defaultPrevented) return;
    const h = Array.from(this.dom.querySelectorAll("a")), l = window.location.pathname, _ = m(l), v = [];
    for (const b of h) {
      const f = b.getAttribute("href");
      if (!f || f === "#" || f.startsWith("#") || f.startsWith("javascript:") || f.startsWith("mailto:") || f.startsWith("tel:")) {
        b.classList.remove(this.activeClass), b.removeAttribute("aria-current");
        continue;
      }
      if (b.hostname && b.hostname !== window.location.hostname) {
        b.classList.remove(this.activeClass), b.removeAttribute("aria-current");
        continue;
      }
      const o = m(f), s = o === _, i = !this.exact && o !== "/" && _.startsWith(o + "/");
      s || i ? (b.classList.add(this.activeClass), b.setAttribute("aria-current", "page"), v.push(b)) : (b.classList.remove(this.activeClass), b.removeAttribute("aria-current"));
    }
    L(this.dom, "ln-nav:update", { target: this.dom, activeLinks: v });
  }, p.prototype.destroy = function() {
    if (!this.dom[e]) return;
    this.observer && this.observer.disconnect(), window.removeEventListener("popstate", this.updateHandler);
    const u = history._lnNavCallbacks.indexOf(this.updateHandler);
    u !== -1 && history._lnNavCallbacks.splice(u, 1), delete this.dom[e];
  };
  function m(u) {
    try {
      return new URL(u, window.location.href).pathname.replace(/\/$/, "") || "/";
    } catch {
      return u.replace(/\/$/, "") || "/";
    }
  }
  function c(u, h) {
    const l = u[e];
    if (l) {
      if (h === t) {
        if (!u.hasAttribute(t)) {
          l.destroy();
          return;
        }
        const _ = l.activeClass, v = u.getAttribute(t) || "active";
        if (_ !== v) {
          const b = u.querySelectorAll("a");
          for (const f of b)
            _ && f.classList.remove(_);
          l.activeClass = v;
        }
      }
      l.update();
    }
  }
  B(t, e, p, "ln-nav", {
    attributes: n,
    onSubtreeChange: function(u) {
      u[e] && u[e].update();
    }
  });
})();
(function() {
  if (window.lnCore && window.lnCore._persistBound) return;
  window.lnCore = window.lnCore || {}, window.lnCore._persistBound = !0;
  function t() {
    return location.pathname.replace(/\/+$/, "").toLowerCase() || "/";
  }
  function e(c, u) {
    const h = c.getAttribute("data-ln-persist"), l = h !== null && h !== "" ? h : c.id;
    return l ? c.getAttribute("data-ln-persist-scope") === "page" ? "ln:" + l + ":" + t() + ":" + u : "ln:" + l + ":" + u : (console.warn('[ln-persist] Element requires id or data-ln-persist="key"', c), null);
  }
  let n = null;
  function d() {
    if (n !== null) return n;
    try {
      if (typeof localStorage > "u") return n = !1;
      const c = "__ln_persist_test__";
      return localStorage.setItem(c, c), localStorage.removeItem(c), n = !0;
    } catch {
      return n = !1;
    }
  }
  const p = /* @__PURE__ */ new Set();
  function m(c, u) {
    const h = window.lnCore && window.lnCore._attrRegistry, l = h && h.persist || [];
    let _ = null;
    for (let o = 0; o < l.length; o++)
      if (l[o].selector === u) {
        _ = l[o];
        break;
      }
    if (!_) return;
    const v = _.persist;
    if (p.has(v.attr) || (p.add(v.attr), qt([v.attr], function(o, s) {
      if (!o.hasAttribute("data-ln-persist") || v.hashActive && v.hashActive(o)) return;
      const i = e(o, s);
      if (!i || !d()) return;
      const g = o.getAttribute(s);
      try {
        g === null ? localStorage.removeItem(i) : localStorage.setItem(i, g);
      } catch {
      }
    })), v.hashActive && v.hashActive(c)) return;
    const b = e(c, v.attr);
    if (!b || !d()) return;
    const f = localStorage.getItem(b);
    f !== null && c.setAttribute(v.attr, f);
  }
  ji(m);
})();
function bn(t, e, n, d) {
  const p = (t || "").toLowerCase().trim();
  if (p) return p;
  if ((e || "").toUpperCase() !== "A") return "";
  const m = n || "";
  if (!m.startsWith("#")) return "";
  const c = m.slice(1);
  if (!c) return "";
  const u = c.split("&"), h = (d || "").toLowerCase().trim();
  if (h)
    for (const v of u) {
      const b = v.indexOf(":");
      if (b > 0 && v.slice(0, b).toLowerCase().trim() === h)
        return v.slice(b + 1).toLowerCase().trim();
    }
  const l = u[u.length - 1] || "", _ = l.indexOf(":");
  return (_ > 0 ? l.slice(_ + 1) : l).toLowerCase().trim();
}
function yn(t, e) {
  if (!Array.isArray(t) || t.length === 0)
    return { hashEnabled: !1, warning: null };
  const n = t.filter(
    (m) => (m.tagName || "").toUpperCase() === "A" && (m.href || "").startsWith("#")
  ), d = n.length > 0 && n.length === t.length, p = (e || "").toLowerCase().trim();
  return n.length > 0 && n.length !== t.length ? { hashEnabled: !1, warning: "mixed" } : d && !p ? { hashEnabled: !1, warning: "missing-namespace" } : {
    hashEnabled: d && !!p,
    warning: null
  };
}
function vn(t, e, n) {
  const d = (t || "").toLowerCase().trim();
  return d && Array.isArray(e) && e.includes(d) ? d : (n || "").toLowerCase().trim();
}
(function() {
  const t = "data-ln-tabs", e = "lnTabs";
  if (window[e] !== void 0 && window[e] !== null) return;
  function n(h) {
    const l = h.getAttribute("data-ln-tabs-active");
    h[e] && h[e]._applyActive(l);
  }
  function d(h, l) {
    return (h.getAttribute(l) || h.id || "").toLowerCase().trim();
  }
  const p = {
    "data-ln-tabs": { type: "marker", description: "Mounts lnTabs component instance on tabs container" },
    "data-ln-tabs-active": { effect: n, type: "string", description: "Active tab key identifier" },
    "data-ln-tabs-default": { type: "string", description: "Default fallback tab key when none selected" },
    "data-ln-tabs-focus": { prop: "autoFocus", read: At, type: "boolean", fallback: !0, description: "Whether to shift focus to newly activated tab panel" },
    "data-ln-tabs-key": { prop: "nsKey", read: d, type: "string", description: "Hash namespace key for URL hash synchronization" },
    "data-ln-tab": { type: "string", description: "Tab trigger key identifier" },
    "data-ln-panel": { type: "string", description: "Tab content panel key identifier matching corresponding tab" }
  }, m = Y(p);
  function c(h) {
    return this.dom = h, X(this, h, m), this.activeKey = null, u.call(this), this;
  }
  function u() {
    this.tabs = Array.from(this.dom.querySelectorAll("[data-ln-tab]")), this.panels = Array.from(this.dom.querySelectorAll("[data-ln-panel]"));
    const h = this.tabs.map((v) => ({
      tagName: v.tagName,
      href: v.getAttribute("href")
    })), l = yn(h, this.nsKey);
    this.hashEnabled = l.hashEnabled, l.warning === "mixed" ? console.warn('[ln-tabs] Mixed <a href="#…"> and <button> triggers in one group — using persist mode. Pick one: anchors for URL hash, buttons for localStorage persist.', this.dom) : l.warning === "missing-namespace" && console.warn("[ln-tabs] Anchor triggers need a hash namespace — add id or data-ln-tabs-key to the wrapper. Falling back to non-hash mode.", this.dom), this.mapTabs = {}, this.mapPanels = {};
    for (const v of this.tabs) {
      const b = bn(v.getAttribute("data-ln-tab"), v.tagName, v.getAttribute("href"), this.nsKey);
      b ? this.mapTabs[b] = v : console.warn('[ln-tabs] Trigger has no resolvable key — needs `data-ln-tab="key"` or `<a href="#…">`.', v);
    }
    for (const v of this.panels) {
      const b = (v.getAttribute("data-ln-panel") || "").toLowerCase().trim();
      b && (this.mapPanels[b] = v);
    }
    this.defaultKey = (this.dom.getAttribute("data-ln-tabs-default") || "").toLowerCase().trim() || Object.keys(this.mapTabs)[0] || "";
    const _ = this;
    this._clickHandlers = [];
    for (const v of this.tabs) {
      if (v[e + "Trigger"]) continue;
      const b = function(f) {
        const o = v.tagName === "A";
        if (!o && (f.ctrlKey || f.metaKey || f.button === 1)) return;
        const s = bn(v.getAttribute("data-ln-tab"), v.tagName, v.getAttribute("href"), _.nsKey);
        s && (o && !Ze(f) || (_.hashEnabled ? at(_.nsKey) === s ? _.dom.setAttribute("data-ln-tabs-active", s) : mt(_.nsKey, s) : _.dom.setAttribute("data-ln-tabs-active", s)));
      };
      v.addEventListener("click", b), v[e + "Trigger"] = b, _._clickHandlers.push({ el: v, handler: b });
    }
    if (this._onRequestSelect = function(v) {
      const b = v.detail && (v.detail.key || v.detail.tab);
      b && _.select(b);
    }, this.dom.addEventListener("ln-tabs:request-select", this._onRequestSelect), this._hashHandler = function() {
      if (!_.hashEnabled) return;
      const v = at(_.nsKey);
      _.dom.setAttribute("data-ln-tabs-active", v !== null ? v : _.defaultKey);
    }, this.hashEnabled)
      window.addEventListener("hashchange", this._hashHandler), this._hashHandler();
    else {
      const v = vn(this.dom.getAttribute("data-ln-tabs-active"), Object.keys(this.mapPanels), this.defaultKey);
      this.dom.setAttribute("data-ln-tabs-active", v);
    }
  }
  c.prototype.select = function(h) {
    const l = (h + "").toLowerCase().trim();
    l && (this.hashEnabled ? at(this.nsKey) === l ? this.dom.setAttribute("data-ln-tabs-active", l) : mt(this.nsKey, l) : this.dom.setAttribute("data-ln-tabs-active", l));
  }, c.prototype._applyActive = function(h) {
    var _;
    if (h = vn(h, Object.keys(this.mapPanels), this.defaultKey), h === this.activeKey) return;
    const l = this.activeKey;
    if (l !== null && W(this.dom, "ln-tabs:before-change", {
      key: h,
      previousKey: l,
      tab: this.mapTabs[h],
      panel: this.mapPanels[h],
      target: this.dom
    }).defaultPrevented) {
      l in this.mapPanels && (this.dom.setAttribute("data-ln-tabs-active", l), this.hashEnabled && at(this.nsKey) !== l && mt(this.nsKey, l));
      return;
    }
    this.activeKey = h;
    for (const v in this.mapTabs) {
      const b = this.mapTabs[v];
      v === h ? (b.hasAttribute("data-active") || b.setAttribute("data-active", ""), b.getAttribute("aria-selected") !== "true" && b.setAttribute("aria-selected", "true")) : (b.hasAttribute("data-active") && b.removeAttribute("data-active"), b.getAttribute("aria-selected") !== "false" && b.setAttribute("aria-selected", "false"));
    }
    for (const v in this.mapPanels) {
      const b = this.mapPanels[v], f = v === h;
      b.hidden !== !f && (b.hidden = !f), b.classList.contains("hidden") !== !f && b.classList.toggle("hidden", !f);
      const o = f ? "false" : "true";
      b.getAttribute("aria-hidden") !== o && b.setAttribute("aria-hidden", o);
    }
    if (this.autoFocus) {
      const v = (_ = this.mapPanels[h]) == null ? void 0 : _.querySelector('input,button,select,textarea,[tabindex]:not([tabindex="-1"])');
      v && setTimeout(() => v.focus({ preventScroll: !0 }), 0);
    }
    L(this.dom, "ln-tabs:change", {
      key: h,
      previousKey: l,
      tab: this.mapTabs[h],
      panel: this.mapPanels[h],
      target: this.dom
    });
  }, c.prototype.destroy = function() {
    if (this.dom[e]) {
      this.dom.removeEventListener("ln-tabs:request-select", this._onRequestSelect);
      for (const { el: h, handler: l } of this._clickHandlers)
        h.removeEventListener("click", l), delete h[e + "Trigger"];
      this.hashEnabled && window.removeEventListener("hashchange", this._hashHandler), delete this.dom[e];
    }
  }, B(t, e, c, "ln-tabs", {
    attributes: p,
    persist: {
      attr: "data-ln-tabs-active",
      hashActive: function(h) {
        const l = Array.from(h.querySelectorAll("[data-ln-tab]")).map(function(v) {
          return { tagName: v.tagName, href: v.getAttribute("href") };
        }), _ = (h.getAttribute("data-ln-tabs-key") || h.id || "").toLowerCase().trim();
        return yn(l, _).hashEnabled;
      }
    }
  });
})();
(function() {
  const t = "data-ln-toggle", e = "lnToggle", n = "data-ln-toggle-for", d = "data-ln-toggle-action";
  if (window[e] !== void 0) return;
  const p = {
    "data-ln-toggle": { effect: b, type: "enum", values: ["open", "close"], fallback: "close", description: "Visibility state of toggleable element" },
    "data-ln-toggle-for": { type: "string", description: "Target element ID to toggle on trigger click" },
    "data-ln-toggle-action": { type: "enum", values: ["open", "close", "toggle"], fallback: "toggle", description: "Action performed on target element when trigger is clicked" }
  }, m = /* @__PURE__ */ new Set();
  let c = null;
  function u(f, o) {
    return o === "open" ? "open" : o === "close" || f === "open" ? "close" : "open";
  }
  function h() {
    c || (c = function(f) {
      if (xt(f)) return;
      const o = f.target.closest("[" + n + "]");
      if (!o || je(o)) return;
      const s = o.getAttribute(n);
      if (!s) return;
      const i = document.getElementById(s);
      if (!i || !i[e]) return;
      f.preventDefault();
      const g = o.getAttribute(d) || "toggle", r = i.getAttribute(t);
      i.setAttribute(t, u(r, g));
    }, document.addEventListener("click", c));
  }
  function l() {
    m.size > 0 || !c || (document.removeEventListener("click", c), c = null);
  }
  function _(f, o) {
    if (!f || !f.id) return;
    const s = document.querySelectorAll(
      "[" + n + '="' + f.id + '"]'
    );
    for (let i = 0; i < s.length; i++)
      s[i].setAttribute("aria-expanded", o ? "true" : "false");
  }
  function v(f) {
    this.dom = f;
    const o = this;
    return this._onRequestOpen = function() {
      o.open();
    }, this._onRequestClose = function() {
      o.close();
    }, this._onRequestToggle = function() {
      o.toggle();
    }, this.dom.addEventListener("ln-toggle:request-open", this._onRequestOpen), this.dom.addEventListener("ln-toggle:request-close", this._onRequestClose), this.dom.addEventListener("ln-toggle:request-toggle", this._onRequestToggle), this.isOpen = f.getAttribute(t) === "open", this.isOpen && f.classList.add("open"), _(f, this.isOpen), m.add(this), h(), this;
  }
  v.prototype.open = function() {
    this.dom.setAttribute(t, "open");
  }, v.prototype.close = function() {
    this.dom.setAttribute(t, "close");
  }, v.prototype.toggle = function() {
    const f = this.dom.getAttribute(t);
    this.dom.setAttribute(t, u(f, "toggle"));
  }, v.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-toggle:request-open", this._onRequestOpen), this.dom.removeEventListener("ln-toggle:request-close", this._onRequestClose), this.dom.removeEventListener("ln-toggle:request-toggle", this._onRequestToggle), m.delete(this), delete this.dom[e], l());
  };
  function b(f) {
    const o = f[e];
    if (!o) return;
    const i = f.getAttribute(t) === "open";
    if (i !== o.isOpen)
      if (i) {
        if (W(f, "ln-toggle:before-open", { target: f }).defaultPrevented) {
          f.setAttribute(t, "close");
          return;
        }
        o.isOpen = !0, f.classList.add("open"), _(f, !0), L(f, "ln-toggle:open", { target: f });
      } else {
        if (W(f, "ln-toggle:before-close", { target: f }).defaultPrevented) {
          f.setAttribute(t, "open");
          return;
        }
        o.isOpen = !1, f.classList.remove("open"), _(f, !1), L(f, "ln-toggle:close", { target: f });
      }
  }
  B(t, e, v, "ln-toggle", {
    attributes: p,
    persist: { attr: t, hashActive: null }
  });
})();
(function() {
  const t = "data-ln-accordion", e = "lnAccordion";
  if (window[e] !== void 0) return;
  const n = {
    "data-ln-accordion": { type: "marker", description: "Identifies container as an accordion that coordinates single-panel expansion" }
  };
  function d(p) {
    return this.dom = p, this._onToggleOpen = function(m) {
      if (!m.detail || !m.detail.target || m.detail.target.closest("[data-ln-accordion]") !== p) return;
      const c = p.querySelectorAll("[data-ln-toggle]");
      for (const u of c)
        u !== m.detail.target && u.closest("[data-ln-accordion]") === p && u.getAttribute("data-ln-toggle") === "open" && u.setAttribute("data-ln-toggle", "close");
      L(p, "ln-accordion:change", { target: m.detail.target });
    }, p.addEventListener("ln-toggle:open", this._onToggleOpen), this;
  }
  d.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-toggle:open", this._onToggleOpen), delete this.dom[e]);
  }, B(t, e, d, "ln-accordion", {
    attributes: n
  });
})();
(function() {
  const t = "data-ln-dropdown", e = "lnDropdown", n = "bottom-end";
  if (window[e] !== void 0) return;
  const d = {
    "data-ln-dropdown": { type: "marker", description: "Initializes the dropdown container" },
    "data-ln-dropdown-position": { prop: "position", type: "enum", values: ["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end", "left", "left-start", "left-end", "right", "right-start", "right-end"], fallback: n, description: "Preferred positioning anchor" },
    "data-ln-dropdown-placement": { type: "enum", values: ["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end", "left", "left-start", "left-end", "right", "right-start", "right-end"], description: "Active calculated placement applied at runtime" },
    "data-ln-dropdown-menu": { type: "marker", description: "Dropdown menu element containing items" }
  }, p = Y(d);
  function m(c) {
    this.dom = c, X(this, c, p), this.toggleEl = c.querySelector("[data-ln-toggle]"), this._boundDocClick = null, this._docClickTimeout = null, this._boundScrollReposition = null, this._boundResizeClose = null, this.toggleEl && (this.toggleEl.setAttribute("data-ln-dropdown-menu", ""), this.toggleEl.setAttribute("role", "menu"), this.toggleEl.setAttribute("popover", "manual"), this._initMenuAria()), this.triggerBtn = c.querySelector("[data-ln-toggle-for]"), this.triggerBtn && (this.triggerBtn.setAttribute("aria-haspopup", "menu"), this.triggerBtn.setAttribute("aria-expanded", "false"));
    const u = this;
    return this._onRequestOpen = function() {
      u.toggleEl && u.toggleEl.setAttribute("data-ln-toggle", "open");
    }, this._onRequestClose = function() {
      u.toggleEl && u.toggleEl.setAttribute("data-ln-toggle", "close");
    }, this._onRequestToggle = function() {
      if (u.toggleEl) {
        const h = u.toggleEl.getAttribute("data-ln-toggle");
        u.toggleEl.setAttribute("data-ln-toggle", h === "open" ? "close" : "open");
      }
    }, this._onKeydown = function(h) {
      const l = u.toggleEl && u.toggleEl.getAttribute("data-ln-toggle") === "open";
      if (h.key === "Escape") {
        l && (h.preventDefault(), h.stopPropagation(), u.toggleEl.setAttribute("data-ln-toggle", "close"), u.triggerBtn && u.triggerBtn.focus());
        return;
      }
      if (h.key === "Tab") {
        l && (u.triggerBtn && u.triggerBtn.focus(), u.toggleEl.setAttribute("data-ln-toggle", "close"));
        return;
      }
      const _ = u._getMenuItems();
      if (_.length === 0) return;
      if (!l && (h.key === "ArrowDown" || h.key === "ArrowUp")) {
        h.preventDefault(), u.toggleEl.setAttribute("data-ln-toggle", "open"), setTimeout(function() {
          const b = u._getMenuItems();
          b.length > 0 && u._focusItem(b, h.key === "ArrowDown" ? 0 : b.length - 1);
        }, 0);
        return;
      }
      if (!l) return;
      const v = _.indexOf(document.activeElement);
      if (h.key === "ArrowDown") {
        h.preventDefault();
        const b = v < _.length - 1 ? v + 1 : 0;
        u._focusItem(_, b);
      } else if (h.key === "ArrowUp") {
        h.preventDefault();
        const b = v > 0 ? v - 1 : _.length - 1;
        u._focusItem(_, b);
      } else h.key === "Home" ? (h.preventDefault(), u._focusItem(_, 0)) : h.key === "End" && (h.preventDefault(), u._focusItem(_, _.length - 1));
    }, this.dom.addEventListener("ln-dropdown:request-open", this._onRequestOpen), this.dom.addEventListener("ln-dropdown:request-close", this._onRequestClose), this.dom.addEventListener("ln-dropdown:request-toggle", this._onRequestToggle), this.dom.addEventListener("keydown", this._onKeydown), this._onToggleOpen = function(h) {
      !h.detail || h.detail.target !== u.toggleEl || (u.triggerBtn && u.triggerBtn.setAttribute("aria-expanded", "true"), typeof u.toggleEl.showPopover == "function" && u.toggleEl.showPopover(), u._initMenuAria(), u._reposition(), u._addOutsideClickListener(), u._addScrollRepositionListener(), u._addResizeCloseListener(), L(c, "ln-dropdown:open", { target: h.detail.target }));
    }, this._onToggleClose = function(h) {
      !h.detail || h.detail.target !== u.toggleEl || (u.triggerBtn && u.triggerBtn.setAttribute("aria-expanded", "false"), u._removeOutsideClickListener(), u._removeScrollRepositionListener(), u._removeResizeCloseListener(), u.toggleEl.style.top = "", u.toggleEl.style.left = "", u.toggleEl.removeAttribute("data-ln-dropdown-placement"), typeof u.toggleEl.hidePopover == "function" && u.toggleEl.matches(":popover-open") && u.toggleEl.hidePopover(), L(c, "ln-dropdown:close", { target: h.detail.target }));
    }, this.toggleEl && (this.toggleEl.addEventListener("ln-toggle:open", this._onToggleOpen), this.toggleEl.addEventListener("ln-toggle:close", this._onToggleClose)), this;
  }
  m.prototype._initMenuAria = function() {
    if (!this.toggleEl) return;
    const c = this.toggleEl.querySelectorAll("li");
    for (const h of c)
      h.setAttribute("role", "none");
    const u = this._getMenuItems();
    for (let h = 0; h < u.length; h++)
      u[h].setAttribute("role", "menuitem"), u[h].setAttribute("tabindex", h === 0 ? "0" : "-1");
  }, m.prototype._getMenuItems = function() {
    return this.toggleEl ? Array.from(this.toggleEl.querySelectorAll('a[href], button:not([disabled]), [role="menuitem"]:not([disabled])')) : [];
  }, m.prototype._focusItem = function(c, u) {
    for (let h = 0; h < c.length; h++)
      c[h].setAttribute("tabindex", h === u ? "0" : "-1");
    c[u] && c[u].focus();
  }, m.prototype._reposition = function() {
    if (!this.triggerBtn || !this.toggleEl || !document.contains(this.toggleEl)) return;
    const c = this.triggerBtn.getBoundingClientRect(), u = Oe(this.toggleEl), h = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--size-xs")) * 16 || 4, l = this.position || n, _ = ue(c, u, l, h), v = _.top + "px", b = _.left + "px";
    this.toggleEl.style.top !== v && (this.toggleEl.style.top = v), this.toggleEl.style.left !== b && (this.toggleEl.style.left = b), this.toggleEl.getAttribute("data-ln-dropdown-placement") !== _.placement && this.toggleEl.setAttribute("data-ln-dropdown-placement", _.placement);
  }, m.prototype._addOutsideClickListener = function() {
    if (this._boundDocClick) return;
    const c = this;
    this._boundDocClick = function(u) {
      c.dom.contains(u.target) || c.toggleEl && c.toggleEl.contains(u.target) || c.toggleEl && c.toggleEl.getAttribute("data-ln-toggle") === "open" && c.toggleEl.setAttribute("data-ln-toggle", "close");
    }, c._docClickTimeout = setTimeout(function() {
      c._docClickTimeout = null, document.addEventListener("click", c._boundDocClick);
    }, 0);
  }, m.prototype._removeOutsideClickListener = function() {
    this._docClickTimeout && (clearTimeout(this._docClickTimeout), this._docClickTimeout = null), this._boundDocClick && (document.removeEventListener("click", this._boundDocClick), this._boundDocClick = null);
  }, m.prototype._addScrollRepositionListener = function() {
    const c = this;
    this._scrollRepositionRaf = null, this._boundScrollReposition = function() {
      c._scrollRepositionRaf || (c._scrollRepositionRaf = requestAnimationFrame(function() {
        c._scrollRepositionRaf = null, c._reposition();
      }));
    }, window.addEventListener("scroll", this._boundScrollReposition, { passive: !0, capture: !0 });
  }, m.prototype._removeScrollRepositionListener = function() {
    this._scrollRepositionRaf && (cancelAnimationFrame(this._scrollRepositionRaf), this._scrollRepositionRaf = null), this._boundScrollReposition && (window.removeEventListener("scroll", this._boundScrollReposition, { capture: !0 }), this._boundScrollReposition = null);
  }, m.prototype._addResizeCloseListener = function() {
    const c = this;
    this._boundResizeClose = function() {
      c.toggleEl && c.toggleEl.getAttribute("data-ln-toggle") === "open" && c.toggleEl.setAttribute("data-ln-toggle", "close");
    }, window.addEventListener("resize", this._boundResizeClose);
  }, m.prototype._removeResizeCloseListener = function() {
    this._boundResizeClose && (window.removeEventListener("resize", this._boundResizeClose), this._boundResizeClose = null);
  }, m.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-dropdown:request-open", this._onRequestOpen), this.dom.removeEventListener("ln-dropdown:request-close", this._onRequestClose), this.dom.removeEventListener("ln-dropdown:request-toggle", this._onRequestToggle), this.dom.removeEventListener("keydown", this._onKeydown), this._removeOutsideClickListener(), this._removeScrollRepositionListener(), this._removeResizeCloseListener(), this.toggleEl && typeof this.toggleEl.hidePopover == "function" && this.toggleEl.matches(":popover-open") && this.toggleEl.hidePopover(), this.toggleEl && (this.toggleEl.removeAttribute("data-ln-dropdown-placement"), this.toggleEl.removeEventListener("ln-toggle:open", this._onToggleOpen), this.toggleEl.removeEventListener("ln-toggle:close", this._onToggleClose)), delete this.dom[e]);
  }, B(t, e, m, "ln-dropdown", {
    attributes: d
  });
})();
(function() {
  const t = "data-ln-popover", e = "lnPopover", n = "data-ln-popover-for", d = "data-ln-popover-position";
  if (window[e] !== void 0) return;
  const p = {
    "data-ln-popover": { type: "enum", values: ["open", "close"], fallback: "close", effect: v, description: "Control state of the popover" },
    "data-ln-popover-for": { type: "string", description: "Target element ID that this trigger controls" },
    "data-ln-popover-position": { type: "enum", values: ["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end", "left", "left-start", "left-end", "right", "right-start", "right-end"], fallback: "bottom", description: "Preferred positioning anchor" },
    "data-ln-popover-placement": { type: "enum", values: ["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end", "left", "left-start", "left-end", "right", "right-start", "right-end"], description: "Active calculated placement applied at runtime" }
  }, m = [];
  let c = null;
  function u() {
    c || (c = function(b) {
      if (b.key !== "Escape" || m.length === 0) return;
      m[m.length - 1].close();
    }, document.addEventListener("keydown", c));
  }
  function h() {
    m.length > 0 || c && (document.removeEventListener("keydown", c), c = null);
  }
  function l(b) {
    this.dom = b, this.isOpen = b.getAttribute(t) === "open", this.trigger = null, this._previousFocus = null, this._boundDocClick = null, this._docClickTimeout = null, this._boundReposition = null;
    const f = this;
    return this._onRequestOpen = function(o) {
      const s = o.detail && o.detail.trigger ? o.detail.trigger : null;
      f.open(s);
    }, this._onRequestClose = function() {
      f.close();
    }, this._onRequestToggle = function(o) {
      const s = o.detail && o.detail.trigger ? o.detail.trigger : null;
      f.toggle(s);
    }, this._onNativeToggle = function(o) {
      o.newState === "closed" && f.isOpen && (f._applyClose(), f.dom.setAttribute(t, "closed"));
    }, b.addEventListener("ln-popover:request-open", this._onRequestOpen), b.addEventListener("ln-popover:request-close", this._onRequestClose), b.addEventListener("ln-popover:request-toggle", this._onRequestToggle), b.addEventListener("toggle", this._onNativeToggle), b.hasAttribute("tabindex") || b.setAttribute("tabindex", "-1"), b.hasAttribute("role") || b.setAttribute("role", "dialog"), b.hasAttribute("popover") || b.setAttribute("popover", "manual"), this.isOpen && this._applyOpen(null), this;
  }
  l.prototype.open = function(b) {
    this.isOpen || (this.trigger = b || null, this.dom.setAttribute(t, "open"));
  }, l.prototype.close = function() {
    this.isOpen && this.dom.setAttribute(t, "closed");
  }, l.prototype.toggle = function(b) {
    this.isOpen ? this.close() : this.open(b);
  }, l.prototype._applyOpen = function(b) {
    this.isOpen = !0, b && (this.trigger = b), this._previousFocus = document.activeElement, typeof this.dom.showPopover == "function" && this.dom.showPopover();
    const f = Oe(this.dom);
    if (this.trigger) {
      const g = this.trigger.getBoundingClientRect(), r = this.dom.getAttribute(d) || "bottom", y = ue(g, f, r, 8);
      this.dom.style.top = y.top + "px", this.dom.style.left = y.left + "px", this.dom.setAttribute("data-ln-popover-placement", y.placement), this.trigger.setAttribute("aria-expanded", "true");
    }
    const o = this.dom.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'), s = Array.prototype.find.call(o, $t);
    s ? s.focus() : this.dom.focus();
    const i = this;
    this._boundDocClick = function(g) {
      i.dom.contains(g.target) || i.trigger && i.trigger.contains(g.target) || i.close();
    }, i._docClickTimeout = setTimeout(function() {
      i._docClickTimeout = null, document.addEventListener("click", i._boundDocClick);
    }, 0), this._repositionRaf = null, this._performReposition = function() {
      if (!i.trigger || !document.contains(i.dom)) return;
      const g = i.trigger.getBoundingClientRect(), r = Oe(i.dom), y = i.dom.getAttribute(d) || "bottom", a = ue(g, r, y, 8), w = a.top + "px", E = a.left + "px";
      i.dom.style.top !== w && (i.dom.style.top = w), i.dom.style.left !== E && (i.dom.style.left = E), i.dom.getAttribute("data-ln-popover-placement") !== a.placement && i.dom.setAttribute("data-ln-popover-placement", a.placement);
    }, this._boundReposition = function() {
      i._repositionRaf || (i._repositionRaf = requestAnimationFrame(function() {
        i._repositionRaf = null, i._performReposition();
      }));
    }, window.addEventListener("scroll", this._boundReposition, { passive: !0, capture: !0 }), window.addEventListener("resize", this._boundReposition), m.push(this), u(), L(this.dom, "ln-popover:open", {
      popoverId: this.dom.id,
      target: this.dom,
      trigger: this.trigger
    });
  }, l.prototype._applyClose = function() {
    this.isOpen = !1, this._repositionRaf && (cancelAnimationFrame(this._repositionRaf), this._repositionRaf = null), this._docClickTimeout && (clearTimeout(this._docClickTimeout), this._docClickTimeout = null), this._boundDocClick && (document.removeEventListener("click", this._boundDocClick), this._boundDocClick = null), this._boundReposition && (window.removeEventListener("scroll", this._boundReposition, { capture: !0 }), window.removeEventListener("resize", this._boundReposition), this._boundReposition = null), this.dom.style.top = "", this.dom.style.left = "", this.dom.removeAttribute("data-ln-popover-placement"), this.trigger && this.trigger.setAttribute("aria-expanded", "false"), typeof this.dom.hidePopover == "function" && this.dom.matches(":popover-open") && this.dom.hidePopover();
    const b = m.indexOf(this);
    b !== -1 && m.splice(b, 1), h(), this._previousFocus && this.trigger && this._previousFocus === this.trigger ? this.trigger.focus() : this.trigger && document.activeElement === document.body && this.trigger.focus(), this._previousFocus = null, L(this.dom, "ln-popover:close", {
      popoverId: this.dom.id,
      target: this.dom,
      trigger: this.trigger
    }), this.trigger = null;
  }, l.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-popover:request-open", this._onRequestOpen), this.dom.removeEventListener("ln-popover:request-close", this._onRequestClose), this.dom.removeEventListener("ln-popover:request-toggle", this._onRequestToggle), this.dom.removeEventListener("toggle", this._onNativeToggle), this.isOpen && this._applyClose(), delete this.dom[e]);
  };
  function _(b) {
    this.dom = b;
    const f = b.getAttribute(n);
    return b.setAttribute("aria-haspopup", "dialog"), b.setAttribute("aria-expanded", "false"), b.setAttribute("aria-controls", f), this._onClick = function(o) {
      if (o.ctrlKey || o.metaKey || o.button === 1) return;
      o.preventDefault();
      const s = document.getElementById(f);
      if (!s) return;
      s[e] && (s[e].trigger = b);
      const i = s.getAttribute(t);
      s.setAttribute(t, i === "open" ? "closed" : "open");
    }, b.addEventListener("click", this._onClick), this;
  }
  _.prototype.destroy = function() {
    this.dom.removeEventListener("click", this._onClick), delete this.dom[e + "Trigger"];
  };
  function v(b) {
    const f = b[e];
    if (!f) return;
    const s = b.getAttribute(t) === "open";
    if (s !== f.isOpen)
      if (s) {
        if (W(b, "ln-popover:before-open", {
          popoverId: b.id,
          target: b,
          trigger: f.trigger
        }).defaultPrevented) {
          b.setAttribute(t, "closed");
          return;
        }
        f._applyOpen(f.trigger);
      } else {
        if (W(b, "ln-popover:before-close", {
          popoverId: b.id,
          target: b,
          trigger: f.trigger
        }).defaultPrevented) {
          b.setAttribute(t, "open");
          return;
        }
        f._applyClose();
      }
  }
  B(t, e, l, "ln-popover", {
    attributes: p
  }), B(n, e + "Trigger", _, "ln-popover-trigger");
})();
(function() {
  const t = "data-ln-tooltip-enhance", e = "data-ln-tooltip", n = "data-ln-tooltip-position", d = "lnTooltipEnhance", p = "ln-tooltip-portal";
  if (window[d] !== void 0) return;
  const m = {
    "data-ln-tooltip-enhance": { type: "marker", description: "Activates enhanced tooltip behavior on element or container" },
    "data-ln-tooltip-enhanced": { type: "marker", description: "Runtime marker applied to enhanced tooltip trigger" },
    "data-ln-tooltip": { type: "string", description: "Tooltip text content to display" },
    "data-ln-tooltip-position": { type: "enum", values: ["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end", "left", "left-start", "left-end", "right", "right-start", "right-end"], fallback: "top", description: "Preferred positioning anchor" },
    "data-ln-tooltip-placement": { type: "enum", values: ["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end", "left", "left-start", "left-end", "right", "right-start", "right-end"], description: "Active calculated placement applied at runtime" }
  };
  let c = 0, u = null, h = null, l = null, _ = null, v = null, b = null;
  function f() {
    return u && u.parentNode || (u = document.getElementById(p), u || (u = document.createElement("div"), u.id = p, document.body.appendChild(u)), u.hasAttribute("popover") || u.setAttribute("popover", "manual")), u;
  }
  function o() {
    b || (b = function(y) {
      y.key === "Escape" && g();
    }, document.addEventListener("keydown", b));
  }
  function s() {
    b && (document.removeEventListener("keydown", b), b = null);
  }
  function i(y) {
    if (l === y) return;
    g();
    const a = y.getAttribute(e) || y.getAttribute("title");
    if (!a) return;
    f(), typeof u.showPopover == "function" && u.showPopover(), y.hasAttribute("title") && (_ = y.getAttribute("title"), y.removeAttribute("title"));
    const w = y.getAttribute("aria-describedby");
    w ? v = w : v = null;
    const E = document.createElement("div");
    E.className = "ln-tooltip", E.textContent = a, y[d + "Uid"] || (c += 1, y[d + "Uid"] = "ln-tooltip-" + c), E.id = y[d + "Uid"], u.appendChild(E);
    const S = E.offsetWidth, A = E.offsetHeight, C = y.getBoundingClientRect(), T = y.getAttribute(n) || "top", x = ue(C, { width: S, height: A }, T, 6);
    E.style.top = x.top + "px", E.style.left = x.left + "px", E.setAttribute("data-ln-tooltip-placement", x.placement), v ? y.setAttribute("aria-describedby", v + " " + E.id) : y.setAttribute("aria-describedby", E.id), h = E, l = y, o();
  }
  function g() {
    if (!h) {
      s();
      return;
    }
    l && (v !== null ? l.setAttribute("aria-describedby", v) : l.removeAttribute("aria-describedby"), v = null, _ !== null && l.setAttribute("title", _)), _ = null, h.parentNode && h.parentNode.removeChild(h), h = null, l = null, u && typeof u.hidePopover == "function" && u.matches(":popover-open") && u.hidePopover(), s();
  }
  function r(y) {
    return this.dom = y, y.hasAttribute("data-ln-tooltip-enhanced") || (y.setAttribute("data-ln-tooltip-enhanced", ""), this._addedEnhancedAttr = !0), this._onEnter = function() {
      i(y);
    }, this._onLeave = function() {
      l === y && !y.contains(document.activeElement) && g();
    }, this._onFocus = function() {
      i(y);
    }, this._onBlur = function() {
      l === y && !y.matches(":hover") && g();
    }, y.addEventListener("mouseenter", this._onEnter), y.addEventListener("mouseleave", this._onLeave), y.addEventListener("focus", this._onFocus, !0), y.addEventListener("blur", this._onBlur, !0), this;
  }
  r.prototype.destroy = function() {
    const y = this.dom;
    y.removeEventListener("mouseenter", this._onEnter), y.removeEventListener("mouseleave", this._onLeave), y.removeEventListener("focus", this._onFocus, !0), y.removeEventListener("blur", this._onBlur, !0), l === y && g(), this._addedEnhancedAttr && y.removeAttribute("data-ln-tooltip-enhanced"), delete y[d], delete y[d + "Uid"];
  }, B(
    "[" + t + "], [data-ln-tooltip-enhanced], [" + e + "][title]",
    d,
    r,
    "ln-tooltip",
    {
      attributes: m
    }
  );
})();
(function() {
  const t = "data-ln-toast", e = "lnToast", n = "ln-toast-item";
  if (window[e] !== void 0) return;
  const d = {
    "data-ln-toast": { type: "marker", description: "Initializes the toast notifications container" },
    "data-ln-toast-timeout": { prop: "timeoutDefault", type: "integer", read: Ht, fallback: 6e3, min: 500, description: "Default auto-dismiss timeout in ms" },
    "data-ln-toast-max": { prop: "max", type: "integer", read: Ht, fallback: 5, min: 1, description: "Maximum visible concurrent toast notifications" },
    "data-ln-toast-close": { type: "trigger", description: "Click dismiss trigger inside a toast item" },
    "data-ln-toast-item": { type: "marker", description: "Individual toast notification element" }
  }, p = Y(d);
  function m(i) {
    if (!(!i || !(i instanceof HTMLElement)) && (i.hasAttribute("popover") || i.setAttribute("popover", "manual"), typeof i.showPopover == "function")) {
      if (i.matches(":popover-open"))
        try {
          i.hidePopover();
        } catch {
        }
      try {
        i.showPopover();
      } catch {
      }
    }
  }
  function c(i) {
    if (!i || !(i instanceof HTMLElement)) return;
    if (i.querySelectorAll("[data-ln-toast-item]").length === 0 && typeof i.hidePopover == "function" && i.matches(":popover-open"))
      try {
        i.hidePopover();
      } catch {
      }
  }
  function u(i) {
    this.dom = i, X(this, i, p);
    const g = Array.from(i.querySelectorAll("[data-ln-toast-item]"));
    for (; g.length > this.max; ) i.removeChild(g.shift());
    for (const r of g) f(r, this);
    return g.length > 0 && m(i), this;
  }
  u.prototype.enqueue = function(i) {
    if (!i) return;
    const g = h(i, this.dom);
    if (!g) return;
    const r = Number.isFinite(i.timeout) ? i.timeout : this.timeoutDefault;
    _(this, g), r > 0 && (g._timer = setTimeout(() => v(g), r));
  }, u.prototype.clear = function() {
    for (const i of Array.from(this.dom.querySelectorAll("[data-ln-toast-item]")))
      v(i);
  }, u.prototype.destroy = function() {
    if (this.dom[e]) {
      for (const i of Array.from(this.dom.querySelectorAll("[data-ln-toast-item]")))
        v(i);
      c(this.dom), delete this.dom[e];
    }
  };
  function h(i, g) {
    const r = ((i.type || "") + "").trim().toLowerCase(), y = et(g, n, "ln-toast");
    if (!y)
      return console.warn('[ln-toast] Template "' + n + '" not found'), null;
    dt(y, {
      type: r,
      title: i.title,
      message: typeof i.message == "string" ? i.message : void 0
    });
    const a = y.firstElementChild;
    if (!a) return null;
    a.hasAttribute("data-ln-toast-item") || a.setAttribute("data-ln-toast-item", ""), a.classList.add("ln-enter");
    const w = a.querySelector('[data-ln-field="message"]');
    w && l(w, i);
    const E = a.querySelector("[data-ln-toast-close]");
    return E && E.addEventListener("click", function() {
      v(a);
    }), a;
  }
  function l(i, g) {
    if (Array.isArray(g.message)) {
      const r = document.createElement("ul");
      for (const y of g.message) {
        const a = document.createElement("li");
        a.textContent = y, r.appendChild(a);
      }
      i.appendChild(r);
    }
    if (g.data && g.data.errors) {
      const r = document.createElement("ul");
      for (const y of Object.values(g.data.errors).flat()) {
        const a = document.createElement("li");
        a.textContent = y, r.appendChild(a);
      }
      i.appendChild(r);
    }
  }
  function _(i, g) {
    const r = Array.from(i.dom.querySelectorAll("[data-ln-toast-item]"));
    for (; r.length >= i.max && r.length > 0; ) i.dom.removeChild(r.shift());
    i.dom.appendChild(g), m(i.dom), requestAnimationFrame(() => g.classList.remove("ln-enter"));
  }
  function v(i) {
    if (!i || !i.parentNode) return;
    const g = i.parentNode;
    clearTimeout(i._timer), i.classList.remove("ln-enter"), i.classList.add("ln-out"), setTimeout(() => {
      i.parentNode && (i.parentNode.removeChild(i), c(g));
    }, 200);
  }
  function b(i) {
    let g = i && i.container;
    return typeof g == "string" && (g = document.querySelector(g)), g instanceof HTMLElement || (g = document.querySelector("[" + t + "]") || document.getElementById("ln-toast-container")), g || null;
  }
  function f(i, g) {
    if (i._lnToastHydrated) return;
    i._lnToastHydrated = !0;
    const r = i.querySelector("[data-ln-toast-close]");
    r && r.addEventListener("click", function() {
      v(i);
    });
    const y = +(i.getAttribute("data-ln-toast-timeout") ?? g.timeoutDefault);
    y > 0 && (i._timer = setTimeout(function() {
      v(i);
    }, y));
  }
  function o(i) {
    const g = i.detail || {}, r = b(g);
    if (!r) {
      console.warn("[ln-toast] No toast container found");
      return;
    }
    (r[e] || (r[e] = new u(r))).enqueue(g);
  }
  function s(i) {
    const g = i && i.detail || {};
    if (g.container) {
      const r = b(g);
      r && (r[e] || (r[e] = new u(r))).clear();
    } else {
      const r = document.querySelectorAll("[" + t + "]");
      for (const y of Array.from(r))
        (y[e] || (y[e] = new u(y))).clear();
    }
  }
  ft(function() {
    window.addEventListener("ln-toast:enqueue", o), window.addEventListener("ln-toast:clear", s), window.addEventListener("ln-modal:open", function() {
      const i = document.querySelectorAll("[" + t + "], #ln-toast-container");
      for (const g of Array.from(i))
        g.querySelectorAll("[data-ln-toast-item]").length > 0 && m(g);
    });
  }, "ln-toast"), B(t, e, u, "ln-toast", {
    attributes: d
  });
})();
function Sr(t) {
  if (!t) return null;
  const e = String(t).split(",").map((n) => n.trim().toLowerCase()).filter(Boolean).map((n) => n.startsWith(".") ? n.slice(1) : n);
  return e.length ? e : null;
}
function Ai(t) {
  return !t || typeof t != "string" || !t.includes(".") ? "" : t.split(".").pop().toLowerCase();
}
function Cr(t, e) {
  if (!e || e.length === 0) return !0;
  if (!t) return !1;
  const n = Ai(t.name), d = String(t.type || "").toLowerCase();
  return e.some((p) => {
    if (p.includes("/")) {
      if (p.endsWith("/*")) {
        const m = p.slice(0, -1);
        return d.startsWith(m);
      }
      return d === p;
    }
    return n === p;
  });
}
function Tr(t, e = "en", n = {}) {
  if (typeof t != "number" || isNaN(t) || t === 0)
    return "0 " + (n["unit-b"] || "B");
  const d = 1024, p = [
    n["unit-b"] || "B",
    n["unit-kb"] || "KB",
    n["unit-mb"] || "MB",
    n["unit-gb"] || "GB"
  ], m = Math.floor(Math.log(t) / Math.log(d)), c = Math.min(m, p.length - 1), u = t / Math.pow(d, c);
  return new Intl.NumberFormat(e, {
    maximumFractionDigits: 1,
    minimumFractionDigits: 0
  }).format(u) + " " + p[c];
}
(function() {
  const t = "data-ln-upload", e = "lnUpload", n = "file", d = "file_ids[]";
  if (window[e] !== void 0) return;
  const p = {
    "data-ln-upload": { prop: "uploadUrl", read: K, type: "string", fallback: "", description: "Endpoint URL for file uploads" },
    "data-ln-upload-accept": { type: "string", description: "Comma-separated list of allowed file extensions or MIME types" },
    "data-ln-upload-delete": { prop: "deleteUrlPattern", read: K, type: "string", fallback: "", description: "Endpoint URL pattern for deleting uploaded files" },
    "data-ln-upload-max-size": { prop: "maxSize", read: Ht, type: "integer", fallback: 0, min: 0, description: "Maximum allowed file size in bytes (0 for unlimited)" },
    "data-ln-upload-max-files": { prop: "maxFiles", read: Ht, type: "integer", fallback: 0, min: 0, description: "Maximum number of files allowed in upload queue (0 for unlimited)" },
    "data-ln-upload-file-field": { prop: "fileFieldName", read: K, type: "string", fallback: n, description: "Form data field name used for file payloads" },
    "data-ln-upload-ids-field": { prop: "idsFieldName", read: K, type: "string", fallback: d, description: "Form field name for submitting uploaded file IDs" },
    "data-ln-upload-dict": { type: "string", description: "Dictionary key prefix mapping for translatable upload messages" },
    "data-ln-upload-zone": { type: "marker", description: "Designates container as dropzone for drag-and-drop file uploads" },
    "data-ln-upload-list": { type: "marker", description: "Container element holding rendered upload items" },
    "data-ln-upload-item": { type: "marker", description: "Container element for an individual file upload item" },
    "data-ln-upload-action": { type: "enum", values: ["remove", "retry"], description: "Action button within upload item" },
    "data-ln-upload-state": { type: "enum", values: ["ready", "dragover", "pending", "uploading", "success", "error"], description: "Runtime status of dropzone or individual upload item" },
    "data-ln-upload-id": { type: "string", description: "Server-assigned file identifier for completed upload" },
    "data-ln-upload-local-id": { type: "string", description: "Client-generated unique ID for tracking file item in DOM" },
    "data-ln-upload-size": { type: "integer", min: 0, description: "File size in bytes" },
    "data-ln-upload-ext": { type: "string", description: "Normalized file extension" }
  }, m = Y(p);
  function c(l, _, v) {
    return Tr(l, _, v);
  }
  function u() {
    const l = document.querySelector('meta[name="csrf-token"]');
    return l ? l.getAttribute("content") : "";
  }
  function h(l) {
    this.dom = l, X(this, l, m), this.dict = Ge(l, "data-ln-upload-dict"), this.locale = J(l), this.zone = l.querySelector("[data-ln-upload-zone]") || l, this.list = l.querySelector("[data-ln-upload-list]"), this.input = l.querySelector('input[type="file"]'), this.input || console.warn('[ln-upload] Missing <input type="file"> in container:', l);
    const _ = l.getAttribute("data-ln-upload-accept") || (this.input ? this.input.getAttribute("accept") : "");
    return this.allowedExts = Sr(_), this.uploadedFiles = /* @__PURE__ */ new Map(), this.fileIdCounter = 0, this._dragDepth = 0, this._hydrate(), this._bindEvents(), this;
  }
  h.prototype._hydrate = function() {
    const l = this;
    if (!this.list) return;
    const _ = this.list.querySelectorAll("[data-ln-upload-item]");
    for (let b = 0; b < _.length; b++) {
      const f = _[b], o = f.getAttribute("data-ln-upload-id"), s = "file-" + ++l.fileIdCounter;
      f.setAttribute("data-ln-upload-local-id", s);
      const i = f.querySelector('[data-ln-field="name"]'), g = f.querySelector('[data-ln-field="sizeText"]'), r = f.getAttribute("data-ln-upload-size"), y = r ? parseInt(r, 10) : null;
      l.uploadedFiles.set(s, {
        serverId: o || null,
        name: i ? i.textContent.trim() : "",
        size: y !== null && !isNaN(y) ? y : g ? g.textContent.trim() : ""
      });
    }
    const v = this.dom.querySelectorAll('input[type="hidden"]');
    for (let b = 0; b < v.length; b++) {
      const f = v[b];
      if (f.name === l.idsFieldName && f.value && !Array.from(l.uploadedFiles.values()).some(function(s) {
        return String(s.serverId) === String(f.value);
      })) {
        const s = "file-" + ++l.fileIdCounter;
        l.uploadedFiles.set(s, {
          serverId: f.value,
          name: "",
          size: ""
        });
      }
    }
    this._syncHiddenInputs();
  }, h.prototype._syncHiddenInputs = function() {
    const l = this, _ = this.dom.querySelectorAll('input[type="hidden"]');
    for (let v = 0; v < _.length; v++)
      _[v].name === l.idsFieldName && _[v].remove();
    for (const [, v] of this.uploadedFiles)
      if (v.serverId) {
        const b = document.createElement("input");
        b.type = "hidden", b.name = l.idsFieldName, b.value = v.serverId, l.dom.appendChild(b);
      }
  }, h.prototype._bindEvents = function() {
    const l = this;
    this._onZoneClick = function(_) {
      l.zone === l.dom && _.target.closest("[data-ln-upload-list], [data-ln-upload-action], input, button, a") || l.input && _.target !== l.input && l.input.click();
    }, this._onInputChange = function() {
      l.input && l.input.files && (l.upload(l.input.files), l.input.value = "");
    }, this._onDragEnter = function(_) {
      _.preventDefault(), _.stopPropagation(), l._dragDepth++, l.zone.setAttribute("data-ln-upload-state", "dragover");
    }, this._onDragOver = function(_) {
      _.preventDefault(), _.stopPropagation(), l.zone.setAttribute("data-ln-upload-state", "dragover");
    }, this._onDragLeave = function(_) {
      _.preventDefault(), _.stopPropagation(), l._dragDepth--, l._dragDepth <= 0 && (l._dragDepth = 0, l.zone.removeAttribute("data-ln-upload-state"));
    }, this._onDrop = function(_) {
      _.preventDefault(), _.stopPropagation(), l._dragDepth = 0, l.zone.removeAttribute("data-ln-upload-state"), _.dataTransfer && _.dataTransfer.files && l.upload(_.dataTransfer.files);
    }, this._onListClick = function(_) {
      const v = _.target.closest('[data-ln-upload-action="remove"]');
      if (!v || !l.list || !l.list.contains(v) || v.disabled) return;
      const b = v.closest("[data-ln-upload-item]");
      if (b) {
        const f = b.getAttribute("data-ln-upload-local-id");
        f && l.remove(f);
      }
    }, this._onRequestUpload = function(_) {
      _.detail && _.detail.files && l.upload(_.detail.files);
    }, this._onRequestRemove = function(_) {
      if (_.detail) {
        const v = _.detail.localId !== void 0 ? _.detail.localId : _.detail.serverId;
        v !== void 0 && l.remove(v);
      }
    }, this._onRequestClear = function() {
      l.clear();
    }, this.zone.addEventListener("click", this._onZoneClick), this.input && this.input.addEventListener("change", this._onInputChange), this.zone.addEventListener("dragenter", this._onDragEnter), this.zone.addEventListener("dragover", this._onDragOver), this.zone.addEventListener("dragleave", this._onDragLeave), this.zone.addEventListener("drop", this._onDrop), this.list && this.list.addEventListener("click", this._onListClick), this.dom.addEventListener("ln-upload:request-upload", this._onRequestUpload), this.dom.addEventListener("ln-upload:request-remove", this._onRequestRemove), this.dom.addEventListener("ln-upload:request-clear", this._onRequestClear);
  }, h.prototype.upload = function(l) {
    const _ = this, v = Array.from(l);
    for (let b = 0; b < v.length; b++) {
      const f = v[b];
      if (_.maxFiles > 0 && _.uploadedFiles.size >= _.maxFiles) {
        L(_.dom, "ln-upload:invalid", {
          file: f,
          reason: "max-files"
        });
        continue;
      }
      if (!Cr(f, _.allowedExts)) {
        L(_.dom, "ln-upload:invalid", {
          file: f,
          reason: "accept"
        });
        continue;
      }
      if (_.maxSize > 0 && f.size > _.maxSize) {
        L(_.dom, "ln-upload:invalid", {
          file: f,
          reason: "max-size"
        });
        continue;
      }
      W(_.dom, "ln-upload:before-upload", { file: f }).defaultPrevented || _._uploadSingleFile(f);
    }
  }, h.prototype._uploadSingleFile = function(l) {
    const _ = this, v = "file-" + ++_.fileIdCounter, b = Ai(l.name);
    let f = null;
    if (this.list) {
      const r = et(this.dom, "ln-upload-item", "ln-upload");
      if (r && (f = r.firstElementChild, f)) {
        f.setAttribute("data-ln-upload-item", ""), f.setAttribute("data-ln-upload-local-id", v), f.setAttribute("data-ln-upload-ext", b), f.setAttribute("data-ln-upload-state", "uploading"), dt(f, {
          name: l.name,
          sizeText: "0%",
          removeLabel: _.dict.remove || "Remove",
          uploading: !0,
          error: !1,
          deleting: !1
        });
        const y = f.querySelector('[data-ln-upload-action="remove"]');
        y && (y.disabled = !0);
        const a = f.querySelector("[data-ln-progress]");
        a && a.setAttribute("data-ln-progress", "0"), _.list.appendChild(f);
      }
    }
    const o = new FormData();
    o.append(_.fileFieldName, l);
    const s = this.dom.querySelectorAll("input, select, textarea");
    for (let r = 0; r < s.length; r++) {
      const y = s[r];
      !y.name || y.name === _.idsFieldName || y.type === "file" || (y.type === "checkbox" || y.type === "radio") && !y.checked || o.append(y.name, y.value);
    }
    const i = new XMLHttpRequest();
    _.uploadedFiles.set(v, {
      serverId: null,
      name: l.name,
      size: l.size,
      xhr: i
    }), i.upload.addEventListener("progress", function(r) {
      if (r.lengthComputable) {
        const y = Math.round(r.loaded / r.total * 100);
        if (f) {
          const a = f.querySelector("[data-ln-progress]");
          a && a.setAttribute("data-ln-progress", String(y)), dt(f, { sizeText: y + "%" });
        }
        L(_.dom, "ln-upload:progress", {
          localId: v,
          file: l,
          percent: y,
          loaded: r.loaded,
          total: r.total
        });
      }
    }), i.addEventListener("load", function() {
      const r = _.uploadedFiles.get(v);
      if (r && delete r.xhr, i.status >= 200 && i.status < 300) {
        let y;
        try {
          y = JSON.parse(i.responseText);
        } catch (w) {
          g(_.dict.error || "Error", i.status, w);
          return;
        }
        const a = y.id || y.serverId;
        if (f) {
          f.removeAttribute("data-ln-upload-state"), a && f.setAttribute("data-ln-upload-id", String(a)), dt(f, {
            sizeText: c(y.size || l.size, _.locale, _.dict),
            uploading: !1
          });
          const w = f.querySelector('[data-ln-upload-action="remove"]');
          w && (w.disabled = !1);
        }
        r && (r.serverId = a, r.size = y.size || l.size, r.name = y.name || l.name), _._syncHiddenInputs(), L(_.dom, "ln-upload:uploaded", {
          localId: v,
          serverId: a,
          name: y.name || l.name,
          size: y.size || l.size,
          response: y
        });
      } else {
        let y = "";
        try {
          y = JSON.parse(i.responseText).message || "";
        } catch {
        }
        g(y, i.status, null);
      }
    }), i.addEventListener("error", function() {
      const r = _.uploadedFiles.get(v);
      r && delete r.xhr, g("", 0, null);
    });
    function g(r, y, a) {
      if (f) {
        f.setAttribute("data-ln-upload-state", "error"), dt(f, {
          sizeText: _.dict.error || "Error",
          uploading: !1,
          error: !0
        });
        const w = f.querySelector('[data-ln-upload-action="remove"]');
        w && (w.disabled = !1);
      }
      L(_.dom, "ln-upload:error", {
        file: l,
        message: r,
        status: y,
        error: a
      });
    }
    _.uploadUrl ? (i.open("POST", _.uploadUrl), i.setRequestHeader("X-CSRF-TOKEN", u()), i.setRequestHeader("X-Requested-With", "XMLHttpRequest"), i.setRequestHeader("Accept", "application/json"), i.send(o)) : console.warn("[ln-upload] No upload URL configured (missing data-ln-upload)");
  }, h.prototype.remove = function(l) {
    const _ = this;
    let v = null, b = null;
    if (_.uploadedFiles.has(l))
      v = l, b = _.uploadedFiles.get(l);
    else
      for (const [i, g] of _.uploadedFiles)
        if (String(g.serverId) === String(l)) {
          v = i, b = g;
          break;
        }
    if (!v || !b || W(_.dom, "ln-upload:before-remove", {
      localId: v,
      serverId: b.serverId
    }).defaultPrevented) return;
    const o = _.list ? _.list.querySelector('[data-ln-upload-local-id="' + v + '"]') : null;
    if (b.xhr && typeof b.xhr.abort == "function" && b.xhr.abort(), !b.serverId) {
      o && o.remove(), _.uploadedFiles.delete(v), _._syncHiddenInputs(), L(_.dom, "ln-upload:removed", { localId: v, serverId: null });
      return;
    }
    let s = null;
    if (_.deleteUrlPattern ? s = _.deleteUrlPattern.replace("{id}", encodeURIComponent(b.serverId)) : _.uploadUrl && _.uploadUrl.includes("{id}") && (s = _.uploadUrl.replace("{id}", encodeURIComponent(b.serverId))), !s) {
      o && o.remove(), _.uploadedFiles.delete(v), _._syncHiddenInputs(), L(_.dom, "ln-upload:removed", { localId: v, serverId: b.serverId });
      return;
    }
    o && (o.setAttribute("data-ln-upload-state", "deleting"), dt(o, { deleting: !0 })), fetch(s, {
      method: "DELETE",
      headers: {
        "X-CSRF-TOKEN": u(),
        "X-Requested-With": "XMLHttpRequest",
        Accept: "application/json"
      }
    }).then(function(i) {
      i.ok ? (o && o.remove(), _.uploadedFiles.delete(v), _._syncHiddenInputs(), L(_.dom, "ln-upload:removed", {
        localId: v,
        serverId: b.serverId
      })) : (o && (o.removeAttribute("data-ln-upload-state"), dt(o, { deleting: !1 })), L(_.dom, "ln-upload:error", {
        file: b,
        message: "",
        status: i.status
      }));
    }).catch(function(i) {
      o && (o.removeAttribute("data-ln-upload-state"), dt(o, { deleting: !1 })), L(_.dom, "ln-upload:error", {
        file: b,
        message: "",
        status: 0,
        error: i
      });
    });
  }, h.prototype.clear = function() {
    const l = this;
    if (!W(l.dom, "ln-upload:before-clear", {}).defaultPrevented) {
      for (const [, v] of this.uploadedFiles)
        if (v.xhr && typeof v.xhr.abort == "function" && v.xhr.abort(), v.serverId) {
          let b = null;
          l.deleteUrlPattern ? b = l.deleteUrlPattern.replace("{id}", encodeURIComponent(v.serverId)) : l.uploadUrl && l.uploadUrl.includes("{id}") && (b = l.uploadUrl.replace("{id}", encodeURIComponent(v.serverId))), b && fetch(b, {
            method: "DELETE",
            headers: {
              "X-CSRF-TOKEN": u(),
              "X-Requested-With": "XMLHttpRequest",
              Accept: "application/json"
            }
          }).catch(function() {
          });
        }
      l.uploadedFiles.clear(), l.list && (l.list.innerHTML = ""), l._syncHiddenInputs(), L(l.dom, "ln-upload:cleared", {});
    }
  }, h.prototype.getFileIds = function() {
    return Array.from(this.uploadedFiles.values()).map(function(l) {
      return l.serverId;
    }).filter(Boolean);
  }, h.prototype.getFiles = function() {
    return Array.from(this.uploadedFiles.values()).map(function(l) {
      return {
        serverId: l.serverId,
        name: l.name,
        size: l.size
      };
    });
  }, h.prototype.destroy = function() {
    if (this.dom[e]) {
      for (const [, l] of this.uploadedFiles)
        l.xhr && typeof l.xhr.abort == "function" && l.xhr.abort();
      this.zone.removeEventListener("click", this._onZoneClick), this.input && this.input.removeEventListener("change", this._onInputChange), this.zone.removeEventListener("dragenter", this._onDragEnter), this.zone.removeEventListener("dragover", this._onDragOver), this.zone.removeEventListener("dragleave", this._onDragLeave), this.zone.removeEventListener("drop", this._onDrop), this.list && this.list.removeEventListener("click", this._onListClick), this.dom.removeEventListener("ln-upload:request-upload", this._onRequestUpload), this.dom.removeEventListener("ln-upload:request-remove", this._onRequestRemove), this.dom.removeEventListener("ln-upload:request-clear", this._onRequestClear), this.uploadedFiles.clear(), this.dict = {}, delete this.dom[e];
    }
  }, B(t, e, h, "ln-upload", {
    attributes: p
  });
})();
function Si(t, e) {
  if (t.length !== 1) return t;
  const n = t.charCodeAt(0);
  if (n >= 65 && n <= 90) {
    const d = ((n - 65 + e) % 26 + 26) % 26;
    return String.fromCharCode(65 + d);
  }
  if (n >= 97 && n <= 122) {
    const d = ((n - 97 + e) % 26 + 26) % 26;
    return String.fromCharCode(97 + d);
  }
  if (n >= 48 && n <= 57) {
    const d = ((n - 48 + e) % 10 + 10) % 10;
    return String.fromCharCode(48 + d);
  }
  return t;
}
function Ci(t) {
  if (t == null || t === "") return "";
  const e = String(t);
  if (typeof TextEncoder < "u" && typeof btoa < "u") {
    const n = new TextEncoder().encode(e);
    let d = "";
    const p = n.length;
    for (let m = 0; m < p; m++)
      d += String.fromCharCode(n[m]);
    return btoa(d);
  }
  return typeof Buffer < "u" ? Buffer.from(e, "utf-8").toString("base64") : "";
}
function Ti(t) {
  if (t == null || t === "") return "";
  try {
    const e = String(t).trim();
    if (typeof atob < "u" && typeof TextDecoder < "u") {
      const n = atob(e), d = new Uint8Array(n.length);
      for (let p = 0; p < n.length; p++)
        d[p] = n.charCodeAt(p);
      return new TextDecoder().decode(d);
    }
    if (typeof Buffer < "u")
      return Buffer.from(e, "base64").toString("utf-8");
  } catch {
    return t;
  }
  return t;
}
function ki(t, e) {
  const n = String(e || "ln-ashlar");
  let d;
  typeof TextEncoder < "u" ? d = new TextEncoder().encode(n) : typeof Buffer < "u" ? d = Buffer.from(n, "utf-8") : d = [108, 110];
  const p = d.length || 1, m = new Uint8Array(t.length);
  for (let c = 0; c < t.length; c++)
    m[c] = t[c] ^ d[c % p];
  return m;
}
function Li(t, e = "ln-ashlar") {
  if (t == null || t === "") return "";
  const n = String(t);
  let d;
  if (typeof TextEncoder < "u")
    d = new TextEncoder().encode(n);
  else if (typeof Buffer < "u")
    d = Buffer.from(n, "utf-8");
  else
    return "";
  const p = ki(d, e);
  let m = "";
  for (let c = 0; c < p.length; c++)
    m += String.fromCharCode(p[c]);
  return typeof btoa < "u" ? btoa(m) : typeof Buffer < "u" ? Buffer.from(p).toString("base64") : "";
}
function xi(t, e = "ln-ashlar") {
  if (t == null || t === "") return "";
  try {
    const n = String(t).trim();
    let d = "";
    if (typeof atob < "u")
      d = atob(n);
    else if (typeof Buffer < "u")
      d = Buffer.from(n, "base64").toString("binary");
    else
      return t;
    const p = new Uint8Array(d.length);
    for (let c = 0; c < d.length; c++)
      p[c] = d.charCodeAt(c);
    const m = ki(p, e);
    if (typeof TextDecoder < "u")
      return new TextDecoder().decode(m);
    if (typeof Buffer < "u")
      return Buffer.from(m).toString("utf-8");
  } catch {
    return t;
  }
  return t;
}
function Ii(t) {
  if (typeof t == "number" || typeof t == "string" && /^-?\d+$/.test(String(t).trim()))
    return { codec: "rot", shift: Number(t) || 13, key: "ln-ashlar" };
  if (t && typeof t == "object") {
    const e = (t.codec || (t.key ? "xor" : "rot")).toLowerCase().trim(), n = e === "xor" || e === "base64" ? e : "rot", d = Number(t.shift) || 13, p = t.key || "ln-ashlar";
    return { codec: n, shift: d, key: p };
  }
  return { codec: "rot", shift: 13, key: "ln-ashlar" };
}
function kr(t, e = 13) {
  if (t == null || (typeof t != "string" && (t = String(t)), t.length === 0)) return "";
  const n = Ii(e);
  return n.codec === "base64" ? Ci(t) : n.codec === "xor" ? Li(t, n.key) : t.replace(/[a-zA-Z0-9]/g, (d) => Si(d, n.shift));
}
function Ce(t, e = 13) {
  if (t == null || (typeof t != "string" && (t = String(t)), t.length === 0)) return "";
  const n = Ii(e);
  return n.codec === "base64" ? Ti(t) : n.codec === "xor" ? xi(t, n.key) : t.replace(/[a-zA-Z0-9]/g, (d) => Si(d, -n.shift));
}
(function() {
  const t = "data-ln-obfuscator", e = "lnObfuscator";
  if (window[e] !== void 0) return;
  function n(c) {
    const u = c[e];
    u && u.deobfuscate();
  }
  const d = {
    "data-ln-obfuscator": { type: "enum", values: ["rot13", "base64", "xor"], fallback: "rot13", effect: n, description: "Codec used to deobfuscate text or links" },
    "data-ln-obfuscator-codec": { type: "enum", values: ["rot13", "base64", "xor"], fallback: "rot13", effect: n, description: "Explicit codec override attribute" },
    "data-ln-obfuscator-key": { type: "string", effect: n, description: "Encryption or masking key for XOR codec" }
  };
  function p(c) {
    return c[e] ? c[e] : (c[e] = this, this.dom = c, this._originalTextNodes = null, this._originalHref = null, this.deobfuscate(), this);
  }
  p.prototype.deobfuscate = function() {
    const c = !!(this.dom.matches && (this.dom.matches("a") || this.dom.matches("area")));
    if (this._originalHref === null && c && this.dom.hasAttribute("href") && (this._originalHref = this.dom.getAttribute("href")), (!this._originalTextNodes || this._originalTextNodes.length === 0 || this._originalTextNodes.some((i) => !this.dom.contains(i.node))) && (this._originalTextNodes = [], typeof document < "u" && document.createTreeWalker)) {
      const i = document.createTreeWalker(this.dom, NodeFilter.SHOW_TEXT, {
        acceptNode: function(g) {
          return g.parentElement && g.parentElement.hasAttribute("data-ln-external-links-hint") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        }
      });
      for (; i.nextNode(); )
        this._originalTextNodes.push({
          node: i.currentNode,
          raw: i.currentNode.nodeValue
        });
    }
    const h = this.dom.getAttribute(t), l = parseInt(h, 10), _ = isNaN(l) ? 13 : l, v = (this.dom.getAttribute("data-ln-obfuscator-codec") || "").toLowerCase().trim(), b = this.dom.getAttribute("data-ln-obfuscator-key");
    let f = "rot";
    v === "xor" || v === "base64" ? f = v : b && (f = "xor");
    const o = b || "ln-ashlar", s = { codec: f, shift: _, key: o };
    if (c && this.dom.getAttribute("data-ln-external-link") === "processed") {
      const i = this.dom.querySelectorAll("[data-ln-external-links-hint]");
      for (let r = 0; r < i.length; r++)
        i[r].remove();
      this.dom.removeAttribute("data-ln-external-link"), this.dom.removeAttribute("target");
      const g = (this.dom.rel || "").split(/\s+/).filter(function(r) {
        return r && r !== "noopener" && r !== "noreferrer";
      });
      g.length > 0 ? this.dom.rel = g.join(" ") : this.dom.removeAttribute("rel");
    }
    if (this._originalTextNodes)
      for (let i = 0; i < this._originalTextNodes.length; i++) {
        const g = this._originalTextNodes[i];
        g.node && g.raw && g.raw.length > 0 && (g.node.nodeValue = Ce(g.raw, s));
      }
    if (c && this._originalHref) {
      const i = Ce(this._originalHref, s);
      this.dom.setAttribute("href", i);
    }
    L(this.dom, "ln-obfuscator:deobfuscated", {
      target: this.dom,
      codec: f,
      shift: _,
      key: f === "xor" ? o : null
    });
  }, p.prototype.destroy = function() {
    if (this.dom[e]) {
      if (this._originalTextNodes)
        for (let c = 0; c < this._originalTextNodes.length; c++) {
          const u = this._originalTextNodes[c];
          u.node && u.raw && (u.node.nodeValue = u.raw);
        }
      this._originalHref !== null && this.dom.setAttribute("href", this._originalHref), delete this.dom[e];
    }
  };
  const m = B(t, e, p, "ln-obfuscator", {
    attributes: d
  });
  m.obfuscate = kr, m.deobfuscate = Ce, m.utf8ToBase64 = Ci, m.base64ToUtf8 = Ti, m.xorObfuscate = Li, m.xorDeobfuscate = xi;
})();
(function() {
  const t = "lnExternalLinks";
  if (window[t] !== void 0) return;
  function e(u) {
    return u.hostname && u.hostname !== window.location.hostname;
  }
  function n(u) {
    if (u.getAttribute("data-ln-external-link") === "processed" || !e(u)) return;
    u.target = "_blank";
    const h = (u.rel || "").split(/\s+/).filter(Boolean);
    h.includes("noopener") || h.push("noopener"), h.includes("noreferrer") || h.push("noreferrer"), u.rel = h.join(" ");
    const l = document.createElement("span");
    l.setAttribute("data-ln-external-links-hint", ""), l.textContent = "(opens in new tab)", u.appendChild(l), u.setAttribute("data-ln-external-link", "processed"), L(u, "ln-external-links:processed", {
      link: u,
      href: u.href
    });
  }
  function d(u) {
    u = u || document.body;
    for (const h of u.querySelectorAll("a, area"))
      n(h);
  }
  function p() {
    ft(function() {
      document.body.addEventListener("click", function(u) {
        const h = u.target.closest("a, area");
        h && h.getAttribute("data-ln-external-link") === "processed" && L(h, "ln-external-links:clicked", {
          link: h,
          href: h.href,
          text: h.textContent || h.title || ""
        });
      });
    }, "ln-external-links");
  }
  function m() {
    ft(function() {
      Zt({
        onInit: function(u) {
          if (u.matches && (u.matches("a") || u.matches("area")) && n(u), u.querySelectorAll)
            for (const h of u.querySelectorAll("a, area"))
              n(h);
        }
      }), qt(["href"], function(u) {
        u.matches && (u.matches("a") || u.matches("area")) && n(u);
      });
    }, "ln-external-links");
  }
  function c() {
    p(), m(), document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", function() {
      d();
    }) : d();
  }
  window[t] = {
    process: d
  }, c();
})();
(function() {
  const t = "data-ln-link", e = "lnLink";
  if (window[e] !== void 0) return;
  let n = null;
  function d() {
    n = document.createElement("div"), n.className = "ln-link-status", document.body.appendChild(n);
  }
  function p(g) {
    n && (n.textContent = g, n.classList.add("ln-link-status--visible"));
  }
  function m() {
    n && n.classList.remove("ln-link-status--visible");
  }
  function c(g, r) {
    if (r.target.closest("a, button, input, select, textarea")) return;
    const y = g.querySelector("a");
    if (!y) return;
    const a = y.getAttribute("href");
    if (!a) return;
    if (r.ctrlKey || r.metaKey || r.button === 1) {
      window.open(a, "_blank", "noopener,noreferrer");
      return;
    }
    W(g, "ln-link:navigate", { target: g, href: a, link: y }).defaultPrevented || y.click();
  }
  function u(g) {
    const r = g.querySelector("a");
    if (!r) return;
    const y = r.getAttribute("href");
    y && p(y);
  }
  function h() {
    m();
  }
  function l(g) {
    g[e + "Row"] || !g.querySelector("a") || (g[e + "Row"] = !0, g._lnLinkClick = function(y) {
      c(g, y);
    }, g._lnLinkEnter = function() {
      u(g);
    }, g.addEventListener("click", g._lnLinkClick), g.addEventListener("mouseenter", g._lnLinkEnter), g.addEventListener("mouseleave", h));
  }
  function _(g) {
    g[e + "Row"] && (g._lnLinkClick && g.removeEventListener("click", g._lnLinkClick), g._lnLinkEnter && g.removeEventListener("mouseenter", g._lnLinkEnter), g.removeEventListener("mouseleave", h), delete g._lnLinkClick, delete g._lnLinkEnter, delete g[e + "Row"]);
  }
  function v(g) {
    if (!g[e + "Init"]) return;
    const r = g.tagName;
    if (r === "TABLE" || r === "TBODY") {
      const y = r === "TABLE" && g.querySelector("tbody") || g;
      for (const a of y.querySelectorAll("tr"))
        _(a);
    } else
      _(g);
    delete g[e + "Init"];
  }
  function b(g) {
    if (g[e + "Init"]) return;
    g[e + "Init"] = !0;
    const r = g.tagName;
    if (r === "TABLE" || r === "TBODY") {
      const y = r === "TABLE" && g.querySelector("tbody") || g;
      for (const a of y.querySelectorAll("tr"))
        l(a);
    } else
      l(g);
  }
  function f(g) {
    g.hasAttribute && g.hasAttribute(t) && b(g);
    const r = g.querySelectorAll ? g.querySelectorAll("[" + t + "]") : [];
    for (const y of r)
      b(y);
  }
  function o() {
    ft(function() {
      Zt({
        query: "[" + t + "]",
        onInit: function(g) {
          f(g);
        },
        onSubtreeChange: function(g, r) {
          for (let y = 0; y < r.addedNodes.length; y++) {
            const a = r.addedNodes[y];
            if (a.nodeType === 1) {
              if (a.tagName === "TR")
                l(a);
              else if (a.querySelectorAll) {
                const w = a.querySelectorAll("tr");
                for (let E = 0; E < w.length; E++)
                  l(w[E]);
              }
            }
          }
        }
      }), qt([t], function(g) {
        g.hasAttribute && g.hasAttribute(t) ? f(g) : v(g);
      });
    }, "ln-link");
  }
  function s(g) {
    f(g);
  }
  window[e] = { init: s, destroy: v };
  function i() {
    d(), o(), s(document.body);
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", i) : i();
})();
(function() {
  const t = "data-ln-scroll", e = "lnScroll";
  if (window[e] !== void 0) return;
  const n = {
    "data-ln-scroll": { effect: null, type: "string", description: "Target element ID or CSS selector to scroll into view" },
    "data-ln-scroll-behavior": { effect: null, type: "enum", values: ["smooth", "auto"], fallback: "smooth", description: "Scroll animation behavior transition" },
    "data-ln-scroll-block": { effect: null, type: "enum", values: ["start", "center", "end", "nearest"], fallback: "start", description: "Vertical alignment positioning of scrolled target" },
    "data-ln-scroll-set": { effect: null, type: "string", description: "Optional state attribute assignment on target after scroll (e.g. data-ln-toggle=open)" },
    "data-ln-scroll-focus": { effect: null, type: "string", description: 'CSS selector of element to focus after scroll, or "false" to disable' },
    "data-ln-scroll-delay": { effect: null, type: "integer", fallback: 450, min: 0, description: "Delay in milliseconds before shifting keyboard focus" },
    "data-ln-scroll-update-hash": { effect: null, type: "boolean", fallback: !1, description: "Whether to update URL hash with target ID" }
  };
  function d(p) {
    if (p[e]) return p[e];
    if (!(!p || p.tagName !== "A" && p.tagName !== "BUTTON"))
      return p[e] = this, this.dom = p, this._handleClick = this._handleClick.bind(this), this.dom.addEventListener("click", this._handleClick), this;
  }
  d.prototype._handleClick = function(p) {
    if (this.dom.tagName === "A" && (p.ctrlKey || p.metaKey || p.shiftKey || p.altKey || p.button !== 0))
      return;
    let m = (this.dom.getAttribute("data-ln-scroll") || "").trim();
    if (m || (m = (this.dom.getAttribute("href") || "").trim()), !m || m === "#")
      return;
    !m.startsWith("#") && !m.startsWith(".") && !m.startsWith("[") && (m = "#" + m);
    let c = null;
    try {
      c = document.querySelector(m);
    } catch {
      const o = m.replace(/^#/, "");
      c = document.getElementById(o);
    }
    if (!c) return;
    p.preventDefault();
    const u = this.dom.getAttribute("data-ln-scroll-set");
    if (u) {
      const f = u.indexOf(":");
      if (f !== -1) {
        const o = u.slice(0, f).trim(), s = u.slice(f + 1).trim();
        try {
          const i = document.querySelector(o);
          i && (i.value = s, i.dispatchEvent(new Event("input", { bubbles: !0 })), i.dispatchEvent(new Event("change", { bubbles: !0 })));
        } catch {
        }
      }
    }
    if (W(this.dom, "ln-scroll:before-scroll", {
      target: c,
      link: this.dom,
      href: m
    }).defaultPrevented) return;
    const l = this.dom.getAttribute("data-ln-scroll-behavior") || "smooth", _ = this.dom.getAttribute("data-ln-scroll-block") || "start";
    if (c.scrollIntoView({ behavior: l, block: _ }), At(this.dom, "data-ln-scroll-update-hash", !1))
      try {
        window.history && window.history.pushState && window.history.pushState(null, "", m);
      } catch {
      }
    const b = this.dom.getAttribute("data-ln-scroll-focus");
    if (b !== "false" && b !== "0") {
      const f = parseInt(this.dom.getAttribute("data-ln-scroll-delay"), 10), o = isNaN(f) ? 450 : f;
      window.setTimeout(function() {
        let s = null;
        if (b && b !== "true" && b !== "1")
          try {
            s = document.querySelector(b);
          } catch {
          }
        s || (s = c.querySelector('input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])')), !s && c.getAttribute("tabindex") !== null && (s = c), s && typeof s.focus == "function" && s.focus({ preventScroll: !0 });
      }, o);
    }
    L(this.dom, "ln-scroll:scrolled", {
      target: c,
      link: this.dom,
      href: m
    });
  }, d.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("click", this._handleClick), delete this.dom[e]);
  }, B(t, e, d, "ln-scroll", {
    attributes: n
  });
})();
const Vt = ["Ctrl", "Alt", "Shift", "Meta"], Lr = {
  alt: "Alt",
  control: "Ctrl",
  ctrl: "Ctrl",
  meta: "Meta",
  command: "Meta",
  cmd: "Meta",
  option: "Alt",
  shift: "Shift",
  esc: "Escape",
  escape: "Escape",
  space: "Space",
  spacebar: "Space",
  enter: "Enter",
  return: "Enter",
  tab: "Tab",
  backspace: "Backspace",
  delete: "Delete",
  del: "Delete",
  insert: "Insert",
  home: "Home",
  end: "End",
  pageup: "PageUp",
  pagedown: "PageDown",
  arrowup: "ArrowUp",
  up: "ArrowUp",
  arrowdown: "ArrowDown",
  down: "ArrowDown",
  arrowleft: "ArrowLeft",
  left: "ArrowLeft",
  arrowright: "ArrowRight",
  right: "ArrowRight"
};
function qi(t) {
  if (t === " ") return "Space";
  const e = String(t || "").trim();
  if (!e) return "";
  const n = Lr[e.toLowerCase()];
  return n || (e.length === 1 || /^f\d{1,2}$/i.test(e) ? e.toUpperCase() : e.charAt(0).toUpperCase() + e.slice(1));
}
function Ri(t) {
  const e = String(t || "").replace(/\s*\+\s*/g, "+").trim();
  if (!e) return "";
  const n = e.split("+"), d = /* @__PURE__ */ new Set();
  let p = "";
  for (let c = 0; c < n.length; c++) {
    const u = qi(n[c]);
    if (!u) return "";
    if (Vt.indexOf(u) !== -1) {
      d.add(u);
      continue;
    }
    if (p) return "";
    p = u;
  }
  if (!p) return "";
  const m = [];
  for (let c = 0; c < Vt.length; c++)
    d.has(Vt[c]) && m.push(Vt[c]);
  return m.push(p), m.join("+");
}
function xr(t) {
  const e = String(t || "").replace(/\s*\+\s*/g, "+").trim();
  if (!e) return [];
  const n = e.split(/[\s,]+/), d = [];
  for (let p = 0; p < n.length; p++) {
    const m = Ri(n[p]);
    m && d.indexOf(m) === -1 && d.push(m);
  }
  return d;
}
function Ir(t, e) {
  const n = String(e || "").trim();
  if (!n || /[\s,]/.test(n)) return "";
  const d = String(t || "").replace(/\s*\+\s*/g, "+").trim();
  return /[\s,]/.test(d) ? "" : Ri(d ? d + "+" + n : n);
}
function qr(t) {
  if (!t) return "";
  const e = qi(t.key);
  if (!e || Vt.indexOf(e) !== -1) return "";
  const n = [];
  return t.ctrlKey && n.push("Ctrl"), t.altKey && n.push("Alt"), t.shiftKey && n.push("Shift"), t.metaKey && n.push("Meta"), n.push(e), n.join("+");
}
function Rr(t) {
  if (!t || !t.tagName) return null;
  const e = String(t.tagName).toLowerCase();
  if (e === "button" || e === "a" && t.hasAttribute && t.hasAttribute("href")) return "click";
  if (e === "input" || e === "textarea" || e === "select" || t.isContentEditable) return "focus";
  if (t.hasAttribute && t.hasAttribute("contenteditable")) {
    const n = t.getAttribute("contenteditable");
    if (n === "" || String(n).toLowerCase() !== "false") return "focus";
  }
  return null;
}
function Dr(t, e, n, d) {
  if (!t || !e || n !== "click" || t.target !== e || t.ctrlKey || t.altKey || t.shiftKey || t.metaKey) return !1;
  const p = String(e.tagName || "").toLowerCase();
  return p === "button" ? d === "Enter" || d === "Space" : p === "a" && e.hasAttribute && e.hasAttribute("href") && d === "Enter";
}
(function() {
  const t = "data-ln-key", e = "lnKey", n = "data-ln-key-target", d = "data-ln-key-allow-input", p = "data-ln-key-modifier", m = "data-ln-key-for", c = "lnKeyFor";
  if (window[e] !== void 0) return;
  function u(r) {
    const y = r[e];
    if (y) {
      if (!r.hasAttribute(t)) {
        y.destroy();
        return;
      }
      y.sync();
    }
  }
  function h(r) {
    const y = r[c];
    y && !r.hasAttribute(m) && y.destroy();
  }
  const l = {
    "data-ln-key": { type: "string", effect: u, description: "Keyboard shortcut combination (e.g. meta+k, ctrl+s)" },
    "data-ln-key-target": { type: "string", effect: u, description: "Target element selector or ID to receive synthetic click or focus" },
    "data-ln-key-allow-input": { type: "boolean", effect: u, description: "Permits shortcut execution even when focused inside an editable input" }
  }, _ = {
    "data-ln-key-for": { type: "string", effect: h, description: "Target element ID that this shortcut badge is displayed for" },
    "data-ln-key-modifier": { type: "string", description: "Platform modifier text representation override" },
    "data-ln-key-map": { type: "string", description: "Container modifier context alias for external shortcut badges" }
  }, v = /* @__PURE__ */ new Set();
  let b = null;
  function f() {
    b || (b = function(r) {
      if (r.defaultPrevented || r.isComposing || r.repeat) return;
      const y = qr(r);
      if (!y) return;
      const a = Wi(r.target), w = document.querySelectorAll("[" + t + "], [" + m + "]");
      let E = null, S = !1, A = !1;
      for (let x = 0; x < w.length; x++) {
        const I = w[x], q = I[e] || I[c];
        if (!q || !q.matches(y) || a && !q.allowsInput()) continue;
        const D = q.resolveTarget(), N = Rr(D);
        if (!(!N || !Vi(D, N))) {
          if (Dr(r, D, N, y)) {
            A = !0;
            continue;
          }
          E ? S = !0 : E = { host: I, target: D, action: N };
        }
      }
      if (A || !E) return;
      S && console.warn('[ln-key] Duplicate active shortcut "' + y + '"; first DOM match wins.');
      const C = {
        source: E.host,
        target: E.target,
        action: E.action,
        key: y,
        event: r
      };
      W(E.host, "ln-key:before-trigger", C).defaultPrevented || (r.preventDefault(), E.target[E.action](), L(E.host, "ln-key:trigger", C));
    }, document.addEventListener("keydown", b));
  }
  function o() {
    v.size > 0 || !b || (document.removeEventListener("keydown", b), b = null);
  }
  function s(r) {
    return this.dom = r, this.shortcuts = [], v.add(this), this.sync(), f(), this;
  }
  s.prototype.sync = function() {
    this.shortcuts = xr(this.dom.getAttribute(t));
  }, s.prototype.matches = function(r) {
    return this.shortcuts.indexOf(r) !== -1;
  }, s.prototype.allowsInput = function() {
    return this.dom.hasAttribute(d);
  }, s.prototype.resolveTarget = function() {
    const r = this.dom.getAttribute(n);
    return r ? g(r, n) : this.dom;
  }, s.prototype.destroy = function() {
    this.dom[e] && (v.delete(this), delete this.dom[e], o());
  };
  function i(r) {
    return this.dom = r, v.add(this), f(), this;
  }
  i.prototype._modifierContext = function() {
    return this.dom.closest("[" + p + "], [data-ln-key-map]");
  }, i.prototype.shortcut = function() {
    const r = this._modifierContext(), y = r && (r.getAttribute(p) || r.getAttribute("data-ln-key-map")) || "";
    return Ir(y, this.dom.textContent);
  }, i.prototype.matches = function(r) {
    return this.shortcut() === r;
  }, i.prototype.allowsInput = function() {
    if (this.dom.hasAttribute(d)) return !0;
    const r = this._modifierContext();
    return !!(r && r.hasAttribute(d));
  }, i.prototype.resolveTarget = function() {
    return g(this.dom.getAttribute(m), m);
  }, i.prototype.destroy = function() {
    this.dom[c] && (v.delete(this), delete this.dom[c], o());
  };
  function g(r, y) {
    if (!r) return null;
    try {
      const a = document.querySelector(r) || document.getElementById(r);
      return a || console.warn("[ln-key] Target not found for " + y + ' selector or ID "' + r + '".'), a;
    } catch {
      const w = document.getElementById(r);
      return w || (console.warn("[ln-key] Invalid " + y + ' selector "' + r + '".'), null);
    }
  }
  B(t, e, s, "ln-key", {
    attributes: l
  }), B(m, c, i, "ln-key-for", {
    attributes: _
  });
})();
function Or(t, e, n = 100) {
  if (e != null && e !== "") {
    const d = parseFloat(String(e));
    if (!isNaN(d) && d > 0) return d;
  }
  if (t != null && t !== "") {
    const d = parseFloat(String(t));
    if (!isNaN(d) && d > 0) return d;
  }
  return n;
}
(function() {
  const t = "[data-ln-progress]", e = "lnProgress";
  if (window[e] !== void 0) return;
  function n(c) {
    const u = c[e];
    u && m.call(u);
  }
  const d = {
    "data-ln-progress": { type: "float", fallback: 0, min: 0, effect: n, description: "Current progress value" },
    "data-ln-progress-max": { type: "float", fallback: 100, min: 0, effect: n, description: "Maximum progress scale value" }
  };
  function p(c) {
    return this.dom = c, this._parentObserver = null, m.call(this), this;
  }
  p.prototype.destroy = function() {
    this.dom[e] && (this._parentObserver && this._parentObserver.disconnect(), delete this.dom[e]);
  };
  function m() {
    const c = this.dom.getAttribute("data-ln-progress"), u = this.dom.parentElement, h = u ? u.getAttribute("data-ln-progress-max") : null, l = this.dom.getAttribute("data-ln-progress-max"), _ = Or(l, h, 100), v = oi(c, _);
    this.dom.style.width = v.percentage + "%", this.dom.setAttribute("role", "progressbar"), this.dom.setAttribute("aria-valuemin", String(v.min)), this.dom.setAttribute("aria-valuemax", String(v.max)), this.dom.setAttribute("aria-valuenow", String(v.clampedValue)), L(this.dom, "ln-progress:change", {
      target: this.dom,
      value: v.value,
      max: v.max,
      percentage: v.percentage
    });
  }
  B(
    t,
    e,
    p,
    "ln-progress",
    {
      attributes: d
    }
  ), qt(["data-ln-progress-max"], function(c) {
    const u = c.querySelectorAll ? c.querySelectorAll(t) : [];
    for (let h = 0; h < u.length; h++) {
      const l = u[h][e];
      l && m.call(l);
    }
  });
})();
function Nr(t, e) {
  if (!Array.isArray(t) || !Array.isArray(e)) return t !== e;
  if (t.length !== e.length) return !0;
  for (let n = 0; n < t.length; n++)
    if (t[n] !== e[n]) return !0;
  return !1;
}
function Mr(t, e, n) {
  if (!e || typeof e != "object") return !0;
  const d = Object.keys(e);
  if (d.length === 0) return !0;
  for (let p = 0; p < d.length; p++) {
    const m = e[d[p]];
    let c = "";
    if (m.col !== null && m.col !== void 0 ? c = t[m.col] || "" : m.attr && n && typeof n.getAttribute == "function" && (c = n.getAttribute(m.attr) || ""), !tn(c, m.values))
      return !1;
  }
  return !0;
}
function wn(t, e, n, d) {
  if (d != null && !isNaN(d))
    return parseInt(d, 10);
  if (e && typeof e.getAttribute == "function") {
    const p = e.getAttribute("data-ln-filter-col");
    if (p !== null && !isNaN(parseInt(p, 10)))
      return parseInt(p, 10);
    if (typeof e.closest == "function") {
      const m = e.closest("th");
      if (m && typeof m.cellIndex == "number")
        return m.cellIndex;
      const c = e.closest("[data-ln-popover], [id]");
      if (c && c.id) {
        const u = t && t.ownerDocument ? t.ownerDocument : e.ownerDocument || (typeof document < "u" ? document : null);
        if (u && typeof u.querySelector == "function") {
          const h = u.querySelector('[data-ln-popover-for="' + c.id + '"]');
          if (h && typeof h.closest == "function") {
            const l = h.closest("th");
            if (l && typeof l.cellIndex == "number")
              return l.cellIndex;
          }
        }
      }
    }
  }
  if (t && n && typeof t.querySelectorAll == "function") {
    const p = t.querySelectorAll("thead th, tr:first-child th"), m = String(n).trim().toLowerCase();
    for (let c = 0; c < p.length; c++) {
      const u = p[c], h = u.getAttribute("data-ln-table-filter-col") || u.getAttribute("data-ln-filter-col") || u.getAttribute("data-ln-filter-key") || u.getAttribute("data-ln-table-col") || u.getAttribute("data-ln-col") || u.getAttribute("data-ln-field");
      if (h && h.trim().toLowerCase() === m)
        return typeof u.cellIndex == "number" ? u.cellIndex : c;
    }
    if (e) {
      const c = e.closest ? e.closest("[data-ln-popover], [id]") : null, u = c && c.id || e.id || null;
      if (u)
        for (let h = 0; h < p.length; h++) {
          const l = p[h];
          if (typeof l.querySelector == "function" && l.querySelector('[data-ln-popover-for="' + u + '"]'))
            return typeof l.cellIndex == "number" ? l.cellIndex : h;
        }
    }
    for (let c = 0; c < p.length; c++) {
      const u = p[c], l = Array.from(u.childNodes || []).filter((v) => v.nodeType === 3), _ = (l.length > 0 ? l.map((v) => v.textContent.trim()).join(" ") : u.textContent || "").trim().toLowerCase();
      if (_ && _ === m)
        return typeof u.cellIndex == "number" ? u.cellIndex : c;
    }
  }
  return null;
}
function Fr(t) {
  if (!Array.isArray(t)) return { key: null, values: [] };
  let e = null;
  const n = [];
  for (let d = 0; d < t.length; d++) {
    const p = t[d];
    !e && p.key && (e = p.key), p.checked && !p.isReset && p.value && n.push(p.value);
  }
  return { key: e, values: n };
}
function Pr(t) {
  return !Array.isArray(t) || t.length === 0 ? null : t.map(encodeURIComponent).join(",");
}
function En(t) {
  return t ? t.split(",").map(function(e) {
    try {
      return decodeURIComponent(e);
    } catch {
      return e;
    }
  }).filter(Boolean) : [];
}
(function() {
  const t = "data-ln-filter", e = "lnFilter", n = "data-ln-filter-key", d = "data-ln-filter-value", p = "data-ln-filter-hide", m = "data-ln-filter-reset", c = "data-ln-filter-col", u = "data-ln-hash", h = "data-ln-query", l = "data-ln-filter-values", _ = "data-ln-filter-target", v = /* @__PURE__ */ new WeakMap();
  if (window[e] !== void 0) return;
  const b = {
    "data-ln-filter": { prop: "targetId", type: "string", read: K, fallback: null, effect: w, description: "Target table or list element ID to filter" },
    "data-ln-hash": { type: "string", effect: w, description: "URL hash routing key for filter state persistence" },
    "data-ln-query": { type: "string", effect: w, description: "URL query parameter name for filter state synchronization" },
    "data-ln-filter-values": { type: "string", effect: w, description: "Encoded active filter values" },
    "data-ln-filter-col": { type: "string", description: "Column name or index filter specifier" },
    "data-ln-filter-key": { type: "string", description: "Field key for filter matching" },
    "data-ln-filter-reset": { type: "trigger", description: "Filter reset button or option trigger" },
    "data-ln-filter-value": { type: "string", description: "Value to match for this filter input" },
    "data-ln-filter-hide": { type: "enum", values: ["collapse", "none"], fallback: "collapse", description: "CSS hiding strategy for non-matching rows" },
    "data-ln-filter-target": { type: "marker", description: "Marker on target container or table observed by ln-filter" }
  }, f = Y(b);
  function o(E) {
    if (!E.hasAttribute(h)) return null;
    const S = E.getAttribute(h);
    if (S && S.trim() !== "") return S.trim();
    const A = E.getAttribute(c);
    if (A && isNaN(parseInt(A, 10))) return A.trim();
    const C = E.querySelector("[" + n + "]");
    if (C) {
      const T = C.getAttribute(n);
      if (T && T.trim() !== "") return T.trim();
    }
    return kt(E, "filter");
  }
  function s(E) {
    return E.hasAttribute(m) || !E.getAttribute(d);
  }
  function i(E) {
    const S = E.dom.querySelectorAll("[" + n + "]"), A = [];
    for (let T = 0; T < S.length; T++) {
      const x = S[T];
      A.push({
        key: x.getAttribute(n),
        value: x.getAttribute(d) || "",
        checked: x.checked,
        isReset: s(x)
      });
    }
    const C = Fr(A);
    return { key: C.key, values: C.values, targetId: E.targetId };
  }
  function g(E, S, A) {
    const C = E.querySelectorAll("[" + n + "]"), T = Array.isArray(A) && A.length > 0;
    for (let x = 0; x < C.length; x++) {
      const I = C[x];
      s(I) ? I.checked = !T : T && I.getAttribute(n) === S && A.indexOf(I.getAttribute(d)) !== -1 ? I.checked = !0 : I.checked = !1;
    }
  }
  function r(E) {
    this.dom = E, X(this, E, f);
    const S = E.getAttribute(c);
    this.colIndex = S !== null ? parseInt(S, 10) : null, this._lastSnapshot = null, this._destroyed = !1, this.nsKey = vt(E, "filter"), this.hashEnabled = !!this.nsKey, this.queryParam = o(E), this.queryEnabled = !!this.queryParam;
    const A = this, C = Ut(function() {
      A._destroyed || A._render();
    });
    this._queueRender = C;
    const T = Ut(function() {
      !A._destroyed && !A._delegated && A._applyDomFilter();
    });
    this._delegated = !1, this._queueDomFilter = T;
    function x() {
      if (!A.targetId) return;
      const q = document.getElementById(A.targetId);
      q && !q.hasAttribute(_) && q.setAttribute(_, A.targetId);
    }
    this._ensureTargetMarked = x, x(), ut(function() {
      A._destroyed || x();
    }), this._attachHandlers(), this._onHashChange = function() {
      if (A._destroyed || !A.hashEnabled) return;
      const q = at(A.nsKey), D = Ie(q);
      D && D.key && D.values.length > 0 ? g(A.dom, D.key, D.values) : g(A.dom, null, []), A._render();
    }, this._onPopState = function() {
      if (A._destroyed || !A.queryEnabled) return;
      const q = It(A.queryParam), D = De(q), N = A.dom.querySelector("[" + n + "]"), F = N ? N.getAttribute(n) : A.queryParam;
      g(A.dom, F, D), A._render();
    }, this.hashEnabled && window.addEventListener("hashchange", this._onHashChange), this.queryEnabled && window.addEventListener("popstate", this._onPopState);
    let I = !1;
    if (this.hashEnabled) {
      const q = at(this.nsKey), D = Ie(q);
      D && D.key && D.values.length > 0 && (g(E, D.key, D.values), ut(function() {
        A._destroyed || A._render();
      }), I = !0);
    } else if (this.queryEnabled) {
      const q = It(this.queryParam), D = De(q);
      if (D.length > 0) {
        const N = E.querySelector("[" + n + "]"), F = N ? N.getAttribute(n) : A.queryParam;
        g(E, F, D), ut(function() {
          A._destroyed || A._render();
        }), I = !0;
      }
    }
    if (!I) {
      const q = En(E.getAttribute(l));
      if (q.length > 0) {
        const D = E.querySelector("[" + n + "]"), N = D ? D.getAttribute(n) : null;
        N && (g(E, N, q), ut(function() {
          A._destroyed || A._render();
        }), I = !0);
      }
    }
    if (!I) {
      const q = E.querySelectorAll("[" + n + "]");
      for (let D = 0; D < q.length; D++)
        if (q[D].checked && !s(q[D])) {
          ut(function() {
            A._destroyed || A._render();
          });
          break;
        }
    }
    return this;
  }
  r.prototype._attachHandlers = function() {
    const E = this;
    this._onDomChange = function(S) {
      const A = S.target;
      if (!A || !A.hasAttribute || !A.hasAttribute(n)) return;
      const C = Array.from(E.dom.querySelectorAll("[" + n + "]"));
      if (s(A)) {
        for (let T = 0; T < C.length; T++)
          s(C[T]) || (C[T].checked = !1);
        A.checked = !0, E._queueRender();
        return;
      }
      if (A.checked) {
        for (let x = 0; x < C.length; x++)
          s(C[x]) && (C[x].checked = !1);
        let T = !1;
        for (let x = 0; x < C.length; x++)
          if (s(C[x])) {
            T = !0;
            break;
          }
        if (T) {
          let x = !0;
          for (let I = 0; I < C.length; I++)
            if (!s(C[I]) && !C[I].checked) {
              x = !1;
              break;
            }
          if (x)
            for (let I = 0; I < C.length; I++)
              s(C[I]) ? C[I].checked = !0 : C[I].checked = !1;
        }
      } else {
        let T = !1;
        for (let x = 0; x < C.length; x++)
          if (!s(C[x]) && C[x].checked) {
            T = !0;
            break;
          }
        if (!T)
          for (let x = 0; x < C.length; x++)
            s(C[x]) && (C[x].checked = !0);
      }
      E._queueRender();
    }, this.dom.addEventListener("change", this._onDomChange);
  }, r.prototype._render = function() {
    const E = this, S = i(this), A = this._lastSnapshot;
    if (!(!A || A.key !== S.key || Nr(A.values, S.values))) return;
    S.key === null || S.values.length;
    const T = document.getElementById(E.targetId), x = {
      key: S.key,
      values: S.values.slice(),
      targetId: E.targetId
    };
    L(E.dom, "ln-filter:change", x);
    let I = !1;
    T && T !== E.dom && W(T, "ln-filter:change", x).defaultPrevented && (I = !0);
    const q = A && A.values.length > 0, D = S.values.length === 0;
    if (q && D) {
      const F = { targetId: E.targetId };
      L(E.dom, "ln-filter:reset", F), T && T !== E.dom && L(T, "ln-filter:reset", F);
    }
    this._lastSnapshot = { key: S.key, values: S.values.slice() };
    const N = Pr(S.values);
    if (N ? this.dom.setAttribute(l, N) : this.dom.removeAttribute(l), this.hashEnabled) {
      const F = ei(S.key, S.values);
      mt(this.nsKey, F);
    } else if (this.queryEnabled) {
      const F = ii(S.values), H = this.queryParam || S.key;
      H && be(H, F);
    }
    this._delegated = I, !I && E._applyDomFilter(T);
  }, r.prototype._applyDomFilter = function(E) {
    const S = E || document.getElementById(this.targetId);
    if (!S) return;
    const A = i(this), C = A.key === null || A.values.length === 0, T = S.tagName === "TABLE" ? S : S.querySelector ? S.querySelector("table") : null;
    if (T)
      this._filterTableRows(A, T);
    else {
      const x = S.children;
      for (let I = 0; I < x.length; I++) {
        const q = x[I], D = C ? null : q.getAttribute("data-" + A.key), N = !C && D !== null && !tn(D, A.values), F = q.hasAttribute(p);
        N && !F ? q.setAttribute(p, "true") : !N && F && q.removeAttribute(p);
      }
    }
  };
  function y(E) {
    if (!E) return "";
    const S = E.querySelector ? E.querySelector("[data-ln-value]") : null;
    return yt(S || E);
  }
  function a(E) {
    return !!(!E || typeof E != "object" || E.tagName === "TEMPLATE" || typeof E.hasAttribute == "function" && (E.hasAttribute("data-ln-sort-exclude") || E.hasAttribute("data-ln-table-empty") || E.hasAttribute("hidden")) || E.classList && E.classList.contains("hidden") || E.style && E.style.display === "none");
  }
  r.prototype._filterTableRows = function(E, S) {
    if (!S) {
      const q = document.getElementById(this.targetId);
      if (!q || (S = q.tagName === "TABLE" ? q : q.querySelector ? q.querySelector("table") : null, !S)) return;
    }
    const A = wn(S, this.dom, E.key, this.colIndex), C = E.key || this.dom.getAttribute("data-ln-filter-key") || (A !== null ? "col" + A : "attr-filter"), T = E.values;
    v.has(S) || v.set(S, {});
    const x = v.get(S);
    C && T.length > 0 ? x[C] = {
      col: A,
      values: T.slice(),
      attr: "data-" + C
    } : C && delete x[C];
    const I = S.tBodies;
    for (let q = 0; q < I.length; q++) {
      const D = I[q].rows;
      for (let N = 0; N < D.length; N++) {
        const F = D[N];
        if (a(F)) continue;
        const H = {};
        for (let Z = 0; Z < F.cells.length; Z++)
          H[Z] = y(F.cells[Z]);
        const U = !Mr(H, x, F), G = F.hasAttribute(p);
        U && !G ? F.setAttribute(p, "true") : !U && G && F.removeAttribute(p);
      }
    }
  }, r.prototype.destroy = function() {
    if (!this.dom[e]) return;
    this._destroyed = !0;
    const E = document.getElementById(this.targetId);
    if (E) {
      const S = E.tagName === "TABLE" ? E : E.querySelector ? E.querySelector("table") : null;
      if (S && v.has(S)) {
        const A = v.get(S), C = wn(S, this.dom, this.dom.getAttribute("data-ln-filter-key"), this.colIndex), T = this.dom.getAttribute("data-ln-filter-key") || (C !== null ? "col" + C : this.colIndex !== null ? "col" + this.colIndex : null);
        T && A[T] && (delete A[T], this._filterTableRows({ key: null, values: [] }, S)), Object.keys(A).length === 0 && v.delete(S);
      }
      this.targetId && document.querySelectorAll("[" + t + '="' + this.targetId + '"]').length <= 1 && E.removeAttribute(_);
    }
    this._onDomChange && (this.dom.removeEventListener("change", this._onDomChange), delete this._onDomChange), this.hashEnabled && this._onHashChange && window.removeEventListener("hashchange", this._onHashChange), this.queryEnabled && this._onPopState && window.removeEventListener("popstate", this._onPopState), delete this.dom[e];
  };
  function w(E, S) {
    const A = E[e];
    if (!(!A || A._destroyed))
      if (S === u)
        A.hashEnabled && A._onHashChange && window.removeEventListener("hashchange", A._onHashChange), A.nsKey = vt(E, "filter"), A.hashEnabled = !!A.nsKey, A.hashEnabled && window.addEventListener("hashchange", A._onHashChange);
      else if (S === h)
        A.queryEnabled && A._onPopState && window.removeEventListener("popstate", A._onPopState), A.queryParam = o(E), A.queryEnabled = !!A.queryParam, A.queryEnabled && window.addEventListener("popstate", A._onPopState);
      else if (S === l) {
        const C = En(E.getAttribute(l)), T = E.querySelector("[" + n + "]"), x = T ? T.getAttribute(n) : null;
        x && (g(E, x, C), A._render());
      } else S === t && (A.targetId = E.getAttribute(t) || null, A._ensureTargetMarked(), A._render());
  }
  B(t, e, r, "ln-filter", {
    attributes: b,
    subtreeQuery: "[" + t + "], [" + _ + "]",
    onSubtreeChange: function(E, S) {
      if (S.addedNodes.length === 0 && S.removedNodes.length === 0) return;
      let A = null, C = null;
      if (E.hasAttribute(_) ? (C = E, A = E.getAttribute(_) || E.id) : E.hasAttribute(t) && (A = E.getAttribute(t), C = A ? document.getElementById(A) : null), !A || !C) return;
      const T = document.querySelectorAll("[" + t + '="' + A + '"]');
      for (let x = 0; x < T.length; x++) {
        const I = T[x][e];
        I && !I._destroyed && !I._delegated && i(I).values.length > 0 && I._queueDomFilter();
      }
    },
    persist: {
      attr: l,
      hashActive: function(E) {
        return !!vt(E, "filter") || !!o(E);
      }
    }
  });
})();
(function() {
  const t = "data-ln-search", e = "lnSearch", n = "data-ln-search-for", d = "lnSearchControl", p = "data-ln-search-items", m = "data-ln-search-fields", c = "data-ln-search-exclude", u = "data-ln-search-hide", h = "data-ln-hash", l = "data-ln-query";
  if (window[e] !== void 0) return;
  const _ = {
    "data-ln-search": { type: "string", effect: w, description: "Active search query term on target element or container" },
    "data-ln-hash": { type: "string", effect: w, description: "URL hash routing key for search state persistence" },
    "data-ln-query": { type: "string", effect: w, description: "URL query parameter name for search query state synchronization" },
    "data-ln-search-for": { prop: "targetId", type: "string", read: K, fallback: null, description: "Target table or list element ID that this input controls" },
    "data-ln-search-fields": { type: "list", description: "Comma-separated field names to include in client search" },
    "data-ln-search-items": { type: "string", description: "CSS selector matching searchable child items" },
    "data-ln-search-exclude": { type: "string", description: "CSS selector matching child items to exclude from search" },
    "data-ln-search-hide": { type: "enum", values: ["collapse", "none"], fallback: "collapse", description: "CSS hiding strategy for non-matching rows" },
    "data-ln-search-clear-for": { type: "trigger", description: "Click trigger to clear search input for target" }
  }, v = Y(_);
  function b(E) {
    const S = vt(E, "search");
    if (S) return S;
    if (E.id) {
      const A = document.querySelector("[" + n + '="' + E.id + '"]');
      if (A) {
        const C = vt(A, "search");
        if (C) return C;
      }
    }
    return null;
  }
  function f(E) {
    const S = kt(E, "search");
    if (S) return S;
    if (E.id) {
      const A = document.querySelector("[" + n + '="' + E.id + '"]');
      if (A) {
        const C = kt(A, "search");
        if (C) return C;
      }
    }
    return null;
  }
  function o(E) {
    return E.matches("input, textarea") ? E : E.querySelector("input, textarea");
  }
  function s(E, S) {
    const A = E.childNodes;
    for (let C = 0; C < A.length; C++) {
      const T = A[C];
      if (T.nodeType === 3) {
        S.push(T.nodeValue);
        continue;
      }
      T.nodeType === 1 && (T.hasAttribute(c) || s(T, S));
    }
  }
  function i(E) {
    if (E._lnSearchText !== void 0) return E._lnSearchText;
    const S = [];
    s(E, S);
    const A = lr(S);
    return E._lnSearchText = A, A;
  }
  function g(E, S) {
    if (!E.id) return;
    const A = document.querySelectorAll("[" + n + '="' + E.id + '"]');
    for (const C of A) {
      const T = o(C);
      T && T.value !== S && (T.value = S);
    }
  }
  function r(E) {
    this.dom = E, this.term = E.getAttribute(t) || "", this._destroyed = !1, this._delegated = !1;
    const S = this;
    return this.nsKey = b(E), this.hashEnabled = !!this.nsKey, this.queryParam = f(E), this.queryEnabled = !!this.queryParam, this._queueDomFilter = Ut(function() {
      !S._destroyed && !S._delegated && S._applyDomFilter();
    }), this._onHashChange = function() {
      if (S._destroyed || !S.hashEnabled) return;
      const A = at(S.nsKey), C = S.dom.getAttribute(t) || "";
      A !== null && A !== C ? S.dom.setAttribute(t, A) : A === null && C !== "" && S.dom.setAttribute(t, "");
    }, this._onPopState = function() {
      if (S._destroyed || !S.queryEnabled) return;
      const A = It(S.queryParam) || "", C = S.dom.getAttribute(t) || "";
      A !== C && S.dom.setAttribute(t, A);
    }, this.hashEnabled && window.addEventListener("hashchange", this._onHashChange), this.queryEnabled && window.addEventListener("popstate", this._onPopState), ut(function() {
      if (!S._destroyed) {
        if (S.hashEnabled) {
          const A = at(S.nsKey);
          if (A !== null && A !== S.term) {
            S.term = A, S.dom.setAttribute(t, A), g(S.dom, A), S._apply();
            return;
          }
        } else if (S.queryEnabled) {
          const A = It(S.queryParam);
          if (A !== null && A !== S.term) {
            S.term = A, S.dom.setAttribute(t, A), g(S.dom, A), S._apply();
            return;
          }
        }
        Wt(S.term) && (g(S.dom, S.term), S._apply());
      }
    }), this;
  }
  r.prototype._apply = function() {
    const E = this.dom, S = Wt(this.term), A = Ne(S);
    this.hashEnabled ? mt(this.nsKey, this.term ? this.term : null) : this.queryEnabled && be(this.queryParam, this.term ? this.term : null);
    const C = ar(E.getAttribute(m)), T = W(E, "ln-search:change", {
      term: S,
      tokens: A,
      targetId: E.id,
      fields: C
    });
    this._delegated = T.defaultPrevented, !T.defaultPrevented && this._applyDomFilter(A);
  }, r.prototype._applyDomFilter = function(E) {
    const S = this.dom, A = E !== void 0 ? E : Ne(Wt(this.term)), C = S.getAttribute(p), T = C ? S.querySelectorAll(C) : S.children;
    for (let x = 0; x < T.length; x++) {
      const I = T[x];
      if (I.hasAttribute(c)) {
        I.hasAttribute(u) && I.removeAttribute(u);
        continue;
      }
      const q = A.length > 0 && !ai(i(I), A), D = I.hasAttribute(u);
      q && !D ? I.setAttribute(u, "true") : !q && D && I.removeAttribute(u);
    }
  }, r.prototype.destroy = function() {
    this.dom[e] && (this._destroyed = !0, this.hashEnabled && this._onHashChange && window.removeEventListener("hashchange", this._onHashChange), this.queryEnabled && this._onPopState && window.removeEventListener("popstate", this._onPopState), delete this.dom[e]);
  };
  function y(E) {
    if (this.dom = E, X(this, E, v), this.input = o(E), this._attachHandler(), this.input && this.input.value.trim()) {
      const S = this;
      ut(function() {
        const A = document.getElementById(S.targetId);
        A && ((A.getAttribute(t) || "").trim() || S._write(S.input.value));
      });
    }
    return this;
  }
  y.prototype._write = function(E) {
    const S = document.getElementById(this.targetId);
    S && S.getAttribute(t) !== E && S.setAttribute(t, E);
  }, y.prototype._attachHandler = function() {
    if (!this.input) return;
    const E = this;
    this._onInput = function() {
      E._write(E.input.value);
    }, this.input.addEventListener("input", this._onInput);
  }, y.prototype.destroy = function() {
    this.dom[d] && (this.input && this._onInput && this.input.removeEventListener("input", this._onInput), delete this.dom[d]);
  };
  function a(E) {
    const S = E.getAttribute("data-ln-search-clear-for");
    if (S) {
      const I = document.getElementById(S), q = document.querySelector("[" + n + '="' + S + '"]'), D = q ? o(q) : null;
      return { target: I, input: D };
    }
    const A = E.closest("[" + t + "]");
    if (A) {
      const I = A.id ? document.querySelector("[" + n + '="' + A.id + '"]') : null, q = I ? o(I) : null;
      return { target: A, input: q };
    }
    const C = E.closest("[data-ln-table-source], [data-ln-list-source]");
    if (C) {
      const I = C.getAttribute("data-ln-table-source") || C.getAttribute("data-ln-list-source"), q = I ? document.getElementById(I) : null;
      if (q && q.hasAttribute(t)) {
        const D = document.querySelector("[" + n + '="' + I + '"]'), N = D ? o(D) : null;
        return { target: q, input: N };
      }
    }
    const T = E.closest("[" + n + "]");
    if (T) {
      const I = T.getAttribute(n), q = I ? document.getElementById(I) : null, D = o(T);
      return { target: q, input: D };
    }
    const x = E.parentElement;
    if (x) {
      const I = x.querySelector("[" + n + "]");
      if (I) {
        const q = I.getAttribute(n), D = q ? document.getElementById(q) : null, N = o(I);
        return { target: D, input: N };
      }
    }
    return { target: null, input: null };
  }
  document.addEventListener("click", function(E) {
    const S = E.target.closest("[data-ln-search-clear], [data-ln-search-clear-for]");
    if (!S) return;
    const A = a(S);
    !A.target && !A.input || (E.preventDefault(), A.input && (A.input.value = "", A.input.focus()), A.target && A.target.setAttribute(t, ""));
  });
  function w(E, S) {
    const A = E[e];
    if (!A || A._destroyed) return;
    if (S === h) {
      A._onHashChange && window.removeEventListener("hashchange", A._onHashChange), A.nsKey = b(E), A.hashEnabled = !!A.nsKey, A.hashEnabled && window.addEventListener("hashchange", A._onHashChange);
      return;
    }
    if (S === l) {
      A._onPopState && window.removeEventListener("popstate", A._onPopState), A.queryParam = f(E), A.queryEnabled = !!A.queryParam, A.queryEnabled && window.addEventListener("popstate", A._onPopState);
      return;
    }
    const C = E.getAttribute(t) || "";
    C !== A.term && (A.term = C, g(E, C), A._apply());
  }
  B(t, e, r, "ln-search", {
    attributes: _,
    onSubtreeChange: function(E, S) {
      const A = S.target;
      A && A._lnSearchText !== void 0 && delete A._lnSearchText, A && A.parentElement && A.parentElement._lnSearchText !== void 0 && delete A.parentElement._lnSearchText;
      const C = E[e];
      if (C && !C._destroyed && !C._delegated && Wt(C.term) && (S.addedNodes.length > 0 || S.removedNodes.length > 0)) {
        for (let T = 0; T < S.addedNodes.length; T++) {
          const x = S.addedNodes[T];
          x._lnSearchText !== void 0 && delete x._lnSearchText;
        }
        C._queueDomFilter();
      }
    },
    persist: {
      attr: t,
      hashActive: function(E) {
        return !!b(E) || !!f(E);
      }
    }
  }), B(n, d, y, "ln-search-control");
})();
function Et(t) {
  const e = String(t || "").trim().toLowerCase();
  return e === "asc" || e === "ascending" ? "asc" : e === "desc" || e === "descending" ? "desc" : "none";
}
function Br(t) {
  const e = Et(t);
  return e === "asc" ? "ascending" : e === "desc" ? "descending" : "none";
}
function Hr(t, e) {
  return !t || !e ? !1 : t.field !== null && t.field !== void 0 && e.field !== null && e.field !== void 0 ? t.field === e.field : t.column !== null && t.column !== void 0 && e.column !== null && e.column !== void 0 ? String(t.column) === String(e.column) : !1;
}
function Ur(t, e, n, d) {
  const p = Et(t);
  if (p === "none") return () => 0;
  const m = p === "desc" ? -1 : 1, c = typeof d == "function" ? d : (u) => u;
  return function(u, h) {
    const l = c(u), _ = c(h);
    return _e(l, _, e, n) * m;
  };
}
function Te(t) {
  return !!(!t || typeof t != "object" || t.nodeType !== 1 || t.tagName === "TEMPLATE" || typeof t.hasAttribute == "function" && (t.hasAttribute("data-ln-sort-exclude") || t.hasAttribute("data-ln-table-empty") || t.hasAttribute("hidden")) || t.classList && t.classList.contains("hidden") || t.style && t.style.display === "none");
}
function zr(t, e) {
  if (!t || typeof t != "object" || t.nodeType !== 1) return [];
  const n = e || (typeof t.getAttribute == "function" ? t.getAttribute("data-ln-sort-items") : null) || null;
  if (n && typeof t.querySelectorAll == "function")
    return Array.from(t.querySelectorAll(n));
  if (t.tagName === "TABLE") {
    const d = t.tBodies && t.tBodies.length ? t.tBodies[0] : typeof t.querySelector == "function" ? t.querySelector("tbody") : null;
    if (d)
      return Array.from(d.children || []);
    if (typeof t.querySelectorAll == "function")
      return Array.from(t.querySelectorAll("tbody tr, tr"));
  }
  return Array.from(t.children || []);
}
(function() {
  const t = "data-ln-sort", e = "lnSort", n = "data-ln-sort-field", d = "data-ln-sort-state", p = "data-ln-sort-dir", m = "data-ln-hash", c = "data-ln-query";
  if (window[e] !== void 0) return;
  function u(o, s) {
    return o.getAttribute(s) || null;
  }
  const h = {
    "data-ln-sort": { prop: "targetId", type: "string", read: K, fallback: null, description: "Target table or list element ID to sort" },
    "data-ln-sort-field": { prop: "field", type: "string", read: u, effect: f, description: "Field name or column key to sort by" },
    "data-ln-sort-dir": { type: "enum", values: ["asc", "desc"], fallback: "asc", description: "Default or requested sort direction" },
    "data-ln-sort-items": { prop: "itemsSelector", type: "string", read: u, description: "CSS selector matching sortable child items" },
    "data-ln-sort-state": { type: "enum", values: ["asc", "desc", "none"], fallback: "none", effect: f, description: "Active sort state applied to column or control" },
    "data-ln-hash": { type: "string", effect: f, description: "URL hash routing key for sort state persistence" },
    "data-ln-query": { type: "string", effect: f, description: "URL query parameter name for sort state persistence" }
  }, l = Y(h), _ = /* @__PURE__ */ new WeakMap();
  function v(o, s, i) {
    if (s) {
      const g = o.querySelector('[data-ln-field="' + s + '"]');
      return g ? yt(g) : "";
    }
    return i != null && o.cells && o.cells[i] ? yt(o.cells[i]) : yt(o);
  }
  function b(o) {
    this.dom = o, X(this, o, l);
    const s = o.closest("th");
    this.column = !this.field && s ? s.cellIndex : null, this._state = Et(o.getAttribute(d)), o.hasAttribute(d) || o.setAttribute(d, this._state), this._destroyed = !1, this.nsKey = vt(o, "sort"), this.hashEnabled = !!this.nsKey, this.queryParam = kt(o, "sort"), this.queryEnabled = !!this.queryParam;
    const i = this;
    this._onClick = function(r) {
      const y = r.target.closest("[" + p + "]");
      if (!y) return;
      const a = Et(y.getAttribute(p));
      i._apply(a);
    }, o.addEventListener("click", this._onClick), this._onSortChange = function(r) {
      if (i._destroyed || !r.detail) return;
      const y = i._resolveTarget();
      if (!(y && (r.target === y || y.contains(r.target)) || r.detail.targetId && r.detail.targetId === i.targetId)) return;
      if (Hr(
        { field: i.field, column: i.column },
        { field: r.detail.field, column: r.detail.column }
      )) {
        const E = Et(r.detail.direction);
        E && o.getAttribute(d) !== E && (i._state = E, o.setAttribute(d, E), i._updateAriaSort(E));
        return;
      }
      o.getAttribute(d) !== "none" && (i._state = "none", o.setAttribute(d, "none"), i._updateAriaSort("none"));
    }, document.addEventListener("ln-sort:change", this._onSortChange), this._onHashChange = function() {
      if (i._destroyed || !i.hashEnabled) return;
      const r = at(i.nsKey), y = xe(r);
      if (y)
        i.field !== null && y.fieldOrColumn === i.field || i.column !== null && String(i.column) === y.fieldOrColumn ? i._state !== y.direction && i._apply(y.direction, !0) : i._state !== "none" && (i._state = "none", o.setAttribute(d, "none"), i._updateAriaSort("none"));
      else if (i._state !== "none") {
        i._state = "none", o.setAttribute(d, "none"), i._updateAriaSort("none");
        const a = i._resolveTarget();
        a && (W(a, "ln-sort:change", {
          field: i.field,
          column: i.column,
          direction: "none",
          targetId: i.targetId
        }).defaultPrevented || i._defaultSort(a, "none"));
      }
    }, this._onPopState = function() {
      if (i._destroyed || !i.queryEnabled) return;
      const r = It(i.queryParam), y = qe(), a = Re(r, y);
      if (a)
        i.field !== null && a.fieldOrColumn === i.field || i.column !== null && String(i.column) === a.fieldOrColumn ? i._state !== a.direction && i._apply(a.direction, !0) : i._state !== "none" && (i._state = "none", o.setAttribute(d, "none"), i._updateAriaSort("none"));
      else if (i._state !== "none") {
        i._state = "none", o.setAttribute(d, "none"), i._updateAriaSort("none");
        const w = i._resolveTarget();
        w && (W(w, "ln-sort:change", {
          field: i.field,
          column: i.column,
          direction: "none",
          targetId: i.targetId
        }).defaultPrevented || i._defaultSort(w, "none"));
      }
    }, this.hashEnabled && window.addEventListener("hashchange", this._onHashChange), this.queryEnabled && window.addEventListener("popstate", this._onPopState);
    let g = !1;
    if (this.hashEnabled) {
      const r = at(this.nsKey), y = xe(r);
      y && ((i.field !== null && y.fieldOrColumn === i.field || i.column !== null && String(i.column) === y.fieldOrColumn) && ut(function() {
        i._destroyed || i._apply(y.direction, !0);
      }), g = !0);
    } else if (this.queryEnabled) {
      const r = It(this.queryParam), y = qe(), a = Re(r, y);
      a && ((i.field !== null && a.fieldOrColumn === i.field || i.column !== null && String(i.column) === a.fieldOrColumn) && ut(function() {
        i._destroyed || i._apply(a.direction, !0);
      }), g = !0);
    }
    if (!g) {
      const r = Et(o.getAttribute(d));
      r && r !== "none" && ut(function() {
        i._destroyed || i._apply(r, !0);
      });
    }
    return this;
  }
  b.prototype._resolveTarget = function() {
    return document.getElementById(this.targetId);
  }, b.prototype._updateAriaSort = function(o) {
    const s = this.dom.closest("th");
    s && s.setAttribute("aria-sort", Br(o));
  }, b.prototype._apply = function(o, s) {
    if (this._destroyed) return;
    if (!this.field && this.column === null) {
      const a = this.dom.closest("th");
      a && a.cellIndex !== void 0 && (this.column = a.cellIndex);
    }
    const i = Et(o);
    this._state = i, this.dom.getAttribute(d) !== i && this.dom.setAttribute(d, i), this._updateAriaSort(i);
    const g = this._resolveTarget();
    if (!g) return;
    const r = {
      field: this.field,
      column: this.column,
      direction: i,
      targetId: this.targetId
    };
    if (!s) {
      if (this.hashEnabled) {
        const a = ti(this.field !== null ? this.field : this.column, i);
        mt(this.nsKey, a);
      } else if (this.queryEnabled) {
        const a = ni(this.field !== null ? this.field : this.column, i);
        be(this.queryParam, a);
      }
    }
    W(g, "ln-sort:change", r).defaultPrevented || this._defaultSort(g, i);
  }, b.prototype._defaultSort = function(o, s) {
    const i = zr(o, this.itemsSelector);
    if (!i.length) return;
    const g = i[0].parentNode, r = i.filter(function(a) {
      return !Te(a);
    });
    if (!r.length) return;
    _.has(o) || _.set(o, r.slice());
    let y;
    if (s === "none") {
      const a = _.get(o) || r;
      _.delete(o), y = a.filter(function(w) {
        return w.parentNode === g && !Te(w);
      });
    } else {
      const a = this.field, w = this.column, E = r.map(function(T) {
        return { el: T, val: v(T, a, w) };
      }), S = ge(E.map(function(T) {
        return T.val;
      })), A = typeof Intl < "u" ? new Intl.Collator(J(this.dom), { sensitivity: "base", numeric: !0 }) : null, C = Ur(s, S, A, function(T) {
        return T.val;
      });
      E.sort(C), y = E.map(function(T) {
        return T.el;
      });
    }
    Yn(function() {
      const a = document.createDocumentFragment();
      let w = 0;
      for (let E = 0; E < i.length; E++) {
        const S = i[E];
        Te(S) ? a.appendChild(S) : w < y.length && a.appendChild(y[w++]);
      }
      g.appendChild(a);
    });
  }, b.prototype.destroy = function() {
    this._destroyed || (this._destroyed = !0, this.dom.removeEventListener("click", this._onClick), document.removeEventListener("ln-sort:change", this._onSortChange), this.hashEnabled && this._onHashChange && window.removeEventListener("hashchange", this._onHashChange), this.queryEnabled && this._onPopState && window.removeEventListener("popstate", this._onPopState), delete this.dom[e]);
  };
  function f(o, s) {
    const i = o[e];
    if (!(!i || i._destroyed))
      if (s === n) {
        const g = o.closest("th");
        i.column = !i.field && g ? g.cellIndex : null;
      } else if (s === d) {
        const g = Et(o.getAttribute(d));
        g !== i._state && i._apply(g);
      } else s === m ? (i.hashEnabled && i._onHashChange && window.removeEventListener("hashchange", i._onHashChange), i.nsKey = vt(o, "sort"), i.hashEnabled = !!i.nsKey, i.hashEnabled && window.addEventListener("hashchange", i._onHashChange)) : s === c && (i.queryEnabled && i._onPopState && window.removeEventListener("popstate", i._onPopState), i.queryParam = kt(o, "sort"), i.queryEnabled = !!i.queryParam, i.queryEnabled && window.addEventListener("popstate", i._onPopState));
  }
  B(t, e, b, "ln-sort", {
    attributes: h,
    persist: {
      attr: d,
      hashActive: function(o) {
        return !!vt(o, "sort") || !!kt(o, "sort");
      }
    }
  });
})();
function An(t, e, n, d, p = 15) {
  if (d <= 0 || n <= 0)
    return { start: 0, end: 0, topPadding: 0, bottomPadding: 0 };
  const m = Math.max(0, t || 0), c = Math.max(0, e || 0), u = Math.floor(m / n), h = Math.ceil(c / n), l = Math.max(0, u - p), _ = Math.min(d, u + h + p), v = l * n, b = Math.max(0, (d - _) * n);
  return { start: l, end: _, topPadding: v, bottomPadding: b };
}
function Kr(t, e) {
  const n = Array.isArray(t) ? t.length : 0, d = e instanceof Set ? e : new Set(e || []);
  let p = 0;
  if (Array.isArray(t))
    for (let u = 0; u < t.length; u++)
      d.has(t[u]) && p++;
  else
    p = d.size;
  const m = n > 0 && p === n, c = p > 0 && p < n;
  return { totalCount: n, selectedCount: p, isAllSelected: m, isIndeterminate: c };
}
function Sn(t, e, n) {
  const d = new Set(t);
  return e == null || ((n !== void 0 ? n : !d.has(e)) ? d.add(e) : d.delete(e)), d;
}
function Cn(t, e, n) {
  const d = new Set(t);
  if (!Array.isArray(e)) return d;
  if (n)
    for (let p = 0; p < e.length; p++)
      e[p] != null && d.add(e[p]);
  else
    for (let p = 0; p < e.length; p++)
      d.delete(e[p]);
  return d;
}
(function() {
  const t = "data-ln-table", e = "lnTable";
  if (window[e] !== void 0) return;
  function h(r) {
    const y = r[e];
    if (!y || !y.isDataDriven) return;
    const a = r.hasAttribute("data-ln-table-window");
    a && !y._windowed ? (y._enterWindowedMode(), y._kickWindowInitial()) : !a && y._windowed ? y._exitWindowedMode() : a && y._cache.configure({ windowSize: y._windowSize });
  }
  function l(r) {
    const y = r[e];
    !y || !y._windowed || y._cache.configure({ pageSize: y._windowPage });
  }
  function _(r) {
    const y = r[e];
    !y || !y._windowed || y._cache.configure({ threshold: y._windowThreshold });
  }
  function v(r) {
    const y = r[e];
    !y || !y._windowed || !(y._declaredTotal >= 0) || y._cache.setGrandTotal(y._declaredTotal);
  }
  const b = {
    "data-ln-table": { prop: "name", type: "string", read: K, fallback: "", description: "Table instance name or identifier" },
    "data-ln-table-source": { prop: "source", type: "string", read: K, fallback: "", description: "Source store or coordinator addressing" },
    "data-ln-table-selectable": { prop: "_selectable", type: "boolean", read: At, description: "Enables row selection check controls" },
    "data-ln-table-row": { type: "marker", description: "Table row template element" },
    "data-ln-table-row-id": { type: "string", description: "Record identifier on row element" },
    "data-ln-table-row-action": { type: "trigger", description: "Action trigger inside a table row" },
    "data-ln-table-row-select": { type: "trigger", description: "Row selection checkbox trigger" },
    "data-ln-table-col": { type: "string", description: "Column header identifier or field mapping" },
    "data-ln-table-col-select": { type: "trigger", description: "Header select-all checkbox trigger" },
    "data-ln-table-cell-attr": { type: "string", description: "Cell attribute template mapping" },
    "data-ln-table-select-all-label": { type: "string", description: "Accessibility label for select-all header trigger" },
    "data-ln-table-window": { prop: "_windowSize", type: "integer", fallback: 1e3, min: 10, effect: h, description: "Opt-in server-side sliding window (data-driven mode); value is the resident-row cap" },
    "data-ln-table-window-page": { prop: "_windowPage", type: "integer", fallback: 200, min: 5, effect: l, description: "Rows requested per page in windowed mode" },
    "data-ln-table-window-threshold": { prop: "_windowThreshold", type: "integer", fallback: 25, min: 0, effect: _, description: "Prefetch margin in rows before an unloaded page boundary in windowed mode" },
    "data-ln-table-count": { prop: "_declaredTotal", type: "integer", min: 0, effect: v, description: "Declared unfiltered grand total for a windowed table" }
  }, f = Y(b), o = typeof Intl < "u" ? new Intl.Collator(document.documentElement.lang || void 0, { sensitivity: "base" }) : null;
  function s(r, y) {
    if (!r) return;
    if (y == null || isNaN(y)) {
      r.removeAttribute("data-ln-value"), "value" in r && r.tagName === "DATA" && (r.value = ""), r.lnNumber ? r.lnNumber.value = NaN : r.textContent = "";
      return;
    }
    const a = String(y);
    r.setAttribute("data-ln-value", a), "value" in r && r.tagName === "DATA" && (r.value = a), r.lnNumber ? r.lnNumber.value = y : r.textContent = a;
  }
  function i(r, y) {
    let a = y ? y.parentElement : r;
    for (; a && a !== document.body && a !== document.documentElement; ) {
      const E = getComputedStyle(a).overflowY;
      if (E === "auto" || E === "scroll") return a;
      a = a.parentElement;
    }
    return null;
  }
  function g(r) {
    this.dom = r, X(this, r, f), this.table = r.querySelector("table"), this.tbody = r.querySelector("[data-ln-table-body]") || r.querySelector("tbody"), this.thead = r.querySelector("thead");
    const y = this.thead ? this.thead.querySelector("tr:last-child") : null;
    this.ths = y ? Array.from(y.querySelectorAll("th")) : [], this._totalSpan = r.querySelector("[data-ln-table-total]"), this._filteredSpan = r.querySelector("[data-ln-table-filtered]"), this._filteredSpan && (this._filteredWrap = this._filteredSpan.parentElement !== r ? this._filteredSpan.parentElement : null), this._selectedSpan = r.querySelector("[data-ln-table-selected]"), this._selectedSpan && (this._selectedWrap = this._selectedSpan.parentElement !== r ? this._selectedSpan.parentElement : null), this._loadingIndicator = r.querySelector("[data-ln-table-loading]"), this._loadingIndicator && this._loadingIndicator.classList.add("hidden"), this.isDataDriven = r.hasAttribute("data-ln-table-source"), this._data = [], this._filteredData = [], this._searchTerm = "", this._sortCol = -1, this._sortDir = null, this._columnFilters = {}, this.selectedIds = /* @__PURE__ */ new Set(), this._virtual = !1, this._rowHeight = 0, this._vStart = -1, this._vEnd = -1, this._rafId = null, this._scrollHandler = null, this._resizeHandler = null, this._vResized = !1, this._vTop = 0, this._scrollContainer = null, this._colgroup = null, this._rowPool = null, this._topSpacer = null, this._topTd = null, this._bottomSpacer = null, this._bottomTd = null;
    const a = this;
    return this._onSetSearch = function(w) {
      const E = (w.detail && w.detail.query != null ? w.detail.query : w.detail && w.detail.term != null ? w.detail.term : "").trim();
      if (a.isDataDriven)
        a.currentSearch = E, L(r, "ln-table:search", {
          table: a.name,
          query: a.currentSearch
        }), a._requestData();
      else {
        const S = E.toLowerCase();
        if (S === a._searchTerm) return;
        a._searchTerm = S, a._applyFilterAndSort(), a._vStart = -1, a._vEnd = -1, a._render(), a._updateFooter(), L(r, "ln-table:filter", {
          term: a._searchTerm,
          matched: a._filteredData.length,
          total: a._data.length
        });
      }
    }, r.addEventListener("ln-table:set-search", this._onSetSearch), this._onSearchChange = function(w) {
      w.preventDefault(), a._onSetSearch(w);
    }, r.addEventListener("ln-search:change", this._onSearchChange), this._onRequestClearFilters = function() {
      a.isDataDriven ? (a.currentFilters = {}, a.currentSearch = "", L(r, "ln-table:clear-filters", { table: a.name }), a._requestData()) : (a._searchTerm = "", a._columnFilters = {}, a._applyFilterAndSort(), a._vStart = -1, a._vEnd = -1, a._render(), a._updateFooter(), L(r, "ln-table:filter", {
        term: "",
        matched: a._filteredData.length,
        total: a._data.length
      }));
    }, r.addEventListener("ln-table:request-clear-filters", this._onRequestClearFilters), this._selectableActive = !1, this._selectable && this._enableSelection(), this.isDataDriven ? (this.isLoaded = !1, this._initialLoaded = !1, this.totalCount = 0, this.visibleCount = 0, this.currentSort = null, this.currentFilters = {}, this.currentSearch = "", this._lastTotal = 0, this._lastFiltered = 0, this._hasInitialSeed = !1, this._windowed = !1, this._cache = null, r.hasAttribute("data-ln-table-window") && this._enterWindowedMode(), this._onSetData = function(w) {
      const E = w.detail || {}, S = E.data || [], A = E.total != null ? E.total : S.length;
      if (!(a._hasInitialSeed && !a.isLoaded && S.length === 0 && A === 0)) {
        if (a._windowed) {
          a._cache.ingest(E) && (r.classList.remove("ln-table--loading"), r.setAttribute("aria-busy", "false"), a._loadingIndicator && a._loadingIndicator.classList.add("hidden"));
          return;
        }
        a._data = S, a._lastTotal = A, a._lastFiltered = E.filtered != null ? E.filtered : a._data.length, a.totalCount = a._lastTotal, a.visibleCount = a._lastFiltered, a.isLoaded = !0, a._initialLoaded = !0, a._hasInitialSeed = !1, r.classList.remove("ln-table--loading"), r.setAttribute("aria-busy", "false"), a._loadingIndicator && a._loadingIndicator.classList.add("hidden"), a._vStart = -1, a._vEnd = -1, a._applyFilterAndSort(), a._render(), a._updateFooter(), L(r, "ln-table:rendered", {
          table: a.name,
          total: a.totalCount,
          visible: a.visibleCount
        });
      }
    }, r.addEventListener("ln-table:set-data", this._onSetData), this._onSetLoading = function(w) {
      const E = !!(w.detail && w.detail.loading);
      E && a._windowed && a._initialLoaded || (r.classList.toggle("ln-table--loading", E), r.setAttribute("aria-busy", E ? "true" : "false"), E && !a._initialLoaded && (a.isLoaded = !1, a._showLoadingState()), a._loadingIndicator && a._loadingIndicator.classList.toggle("hidden", !(E && a._initialLoaded)));
    }, r.addEventListener("ln-table:set-loading", this._onSetLoading), this._onRequestRevalidate = function() {
      a._windowed && a._cache.revalidate();
    }, r.addEventListener("ln-table:request-revalidate", this._onRequestRevalidate), this._onPageFailed = function(w) {
      a._windowed && a._cache.release(w.detail && w.detail.offset);
    }, r.addEventListener("ln-table:page-failed", this._onPageFailed), this._onRequestInvalidate = function() {
      a._windowed && a._requestData();
    }, r.addEventListener("ln-table:request-invalidate", this._onRequestInvalidate), this._onSort = function(w) {
      !w.detail || w.detail.field == null || (w.preventDefault(), a.currentSort = w.detail.direction === "none" ? null : { field: w.detail.field, direction: w.detail.direction }, a._requestData());
    }, r.addEventListener("ln-sort:change", this._onSort), this._onRowClick = function(w) {
      if (w.target.closest("[data-ln-table-row-select]") || w.target.closest("[data-ln-table-row-action]") || w.target.closest("a") || w.target.closest("button") || w.ctrlKey || w.metaKey || w.button === 1) return;
      const E = w.target.closest("[data-ln-table-row]");
      if (!E) return;
      const S = E.getAttribute("data-ln-table-row-id"), A = E._lnRecord || {};
      L(r, "ln-table:row-click", {
        table: a.name,
        id: S,
        record: A
      });
    }, this.tbody && this.tbody.addEventListener("click", this._onRowClick), this._onRowAction = function(w) {
      const E = w.target.closest("[data-ln-table-row-action]");
      if (!E) return;
      const S = E.closest("[data-ln-table-row]");
      if (!S) return;
      const A = E.getAttribute("data-ln-table-row-action"), C = S.getAttribute("data-ln-table-row-id"), T = S._lnRecord || {};
      L(r, "ln-table:row-action", {
        table: a.name,
        id: C,
        action: A,
        record: T
      });
    }, this.tbody && this.tbody.addEventListener("click", this._onRowAction), this.tbody && this.tbody.rows.length > 0 ? this._parseRows() : (this._showLoadingState(), r.setAttribute("aria-busy", "true")), setTimeout(function() {
      if (!(!a.dom || !document.contains(a.dom))) {
        if (a._windowed) {
          a._kickWindowInitial();
          return;
        }
        L(r, "ln-table:request-data", {
          table: a.name,
          sort: a.currentSort,
          filters: a.currentFilters,
          search: a.currentSearch
        });
      }
    }, 0)) : (this._emptyTbodyObserver = null, this.tbody && this.tbody.rows.length > 0 ? this._parseRows() : this.tbody && (this._emptyTbodyObserver = new MutationObserver(function() {
      a.tbody.rows.length > 0 && (a._emptyTbodyObserver.disconnect(), a._emptyTbodyObserver = null, a._parseRows());
    }), this._emptyTbodyObserver.observe(this.tbody, { childList: !0 })), this._onSort = function(w) {
      if (!w.detail || w.detail.column == null && w.detail.field == null) return;
      w.preventDefault();
      const E = w.detail.direction === "none" ? null : w.detail.direction;
      let S = w.detail.column;
      if (S == null && w.detail.field != null) {
        for (let A = 0; A < a.ths.length; A++)
          if (a.ths[A].getAttribute("data-ln-table-col") === w.detail.field) {
            S = A;
            break;
          }
      }
      a._sortCol = E === null || S == null ? -1 : S, a._sortDir = E, a._applyFilterAndSort(), a._vStart = -1, a._vEnd = -1, a._render(), L(r, "ln-table:sorted", {
        column: S,
        direction: w.detail.direction,
        matched: a._filteredData.length,
        total: a._data.length
      });
    }, r.addEventListener("ln-sort:change", this._onSort), this._onFilterChange = function(w) {
      if (w.preventDefault(), !w.detail) return;
      const E = w.detail.key, S = w.detail.values || [];
      if (E) {
        if (S.length === 0)
          delete a._columnFilters[E];
        else {
          const A = [];
          for (let C = 0; C < S.length; C++)
            A.push(S[C].toLowerCase());
          a._columnFilters[E] = A;
        }
        a._applyFilterAndSort(), a._vStart = -1, a._vEnd = -1, a._render(), a._updateFooter(), L(r, "ln-table:filter", {
          term: a._searchTerm,
          matched: a._filteredData.length,
          total: a._data.length
        });
      }
    }, r.addEventListener("ln-filter:change", this._onFilterChange)), this;
  }
  g.prototype._parseRows = function() {
    const r = this.tbody.rows, y = this.ths;
    this._data = [], r.length > 0 && (this._rowHeight = r[0].offsetHeight || 40), this._lockColumnWidths();
    for (let a = 0; a < r.length; a++) {
      const w = r[a], E = [], S = [], A = [];
      for (let x = 0; x < w.cells.length; x++) {
        const I = w.cells[x], q = I.textContent.trim();
        E[x] = yt(I), S[x] = q.toLowerCase(), I.querySelector("[data-ln-table-row-action]") || A.push(q.toLowerCase());
      }
      let C = null;
      if (this.isDataDriven) {
        C = {};
        const x = w.getAttribute("data-ln-table-row-id");
        x != null && (C.id = x);
        for (let I = 0; I < y.length; I++) {
          const q = y[I].getAttribute("data-ln-table-col");
          if (q) {
            const D = I;
            if (D < w.cells.length) {
              const N = w.cells[D];
              C[q] = yt(N);
            }
          }
        }
      }
      const T = {};
      for (let x = 0; x < w.attributes.length; x++) {
        const I = w.attributes[x];
        if (I.name.startsWith("data-") && !I.name.startsWith("data-ln-")) {
          const q = I.name.slice(5);
          q && (T[q] = I.value.toLowerCase());
        }
      }
      this._data.push({
        values: E,
        rawTexts: S,
        attrs: T,
        html: w.outerHTML,
        searchText: A.join(" "),
        id: this.isDataDriven && C ? C.id : void 0,
        ...C
      });
    }
    this._filteredData = this._data.slice(), this._data.length > 0 && (this._hasInitialSeed = !0), this.isDataDriven && (this._lastTotal = this._data.length, this._lastFiltered = this._data.length, this.totalCount = this._data.length, this.visibleCount = this._data.length, this._updateFooter()), this._render(), L(this.dom, "ln-table:ready", {
      total: this._data.length
    });
  }, g.prototype._applyFilterAndSort = function() {
    if (this.isDataDriven) {
      this._filteredData = this._data ? this._data.slice() : [], this.visibleCount = this._lastFiltered != null ? this._lastFiltered : this._filteredData.length;
      return;
    }
    const r = this._data || [], y = this._searchTerm, a = y ? y.split(/\s+/).filter(Boolean) : [], w = this._columnFilters || {}, E = Object.keys(w), S = E.length > 0, A = {};
    if (S)
      for (let C = 0; C < E.length; C++) {
        const T = E[C];
        let x = -1;
        for (let I = 0; I < this.ths.length; I++) {
          const q = this.ths[I];
          if ((q.getAttribute("data-ln-table-filter-col") || q.getAttribute("data-ln-filter-col") || q.getAttribute("data-ln-filter-key") || q.getAttribute("data-ln-table-col")) === T) {
            x = I;
            break;
          }
        }
        A[T] = x;
      }
    if (a.length === 0 && !S ? this._filteredData = r.slice() : this._filteredData = r.filter(function(C) {
      if (a.length > 0) {
        for (let T = 0; T < a.length; T++)
          if (!C.searchText || C.searchText.indexOf(a[T]) === -1) return !1;
      }
      if (S)
        for (let T = 0; T < E.length; T++) {
          const x = E[T], I = w[x];
          if (!I || I.length === 0) continue;
          const q = A[x];
          let D = !1;
          if (q !== -1) {
            const N = C.rawTexts && C.rawTexts[q] != null ? C.rawTexts[q] : "", F = C.values && C.values[q] != null ? String(C.values[q]).toLowerCase() : "";
            (I.indexOf(N) !== -1 || I.indexOf(F) !== -1) && (D = !0);
          }
          if (!D && C.attrs && C.attrs[x] !== void 0 && I.indexOf(C.attrs[x]) !== -1 && (D = !0), !D) return !1;
        }
      return !0;
    }), this._sortCol >= 0 && this._sortDir) {
      const C = this._sortCol, T = this._sortDir === "desc" ? -1 : 1, x = this._filteredData.map(function(q) {
        return q.values ? q.values[C] : void 0;
      }), I = ge(x);
      this._filteredData.sort(function(q, D) {
        const N = q.values ? q.values[C] : void 0, F = D.values ? D.values[C] : void 0;
        return _e(N, F, I, o) * T;
      });
    }
    this.visibleCount = this._filteredData.length;
  }, g.prototype._lockColumnWidths = function() {
    if (!this.table || !this.thead || this._colgroup) return;
    const r = this.table.querySelector(":scope > colgroup");
    if (r) {
      this._colgroup = r;
      return;
    }
    if (getComputedStyle(this.table).tableLayout === "fixed" || this.ths.length && !this.ths[0].offsetWidth) return;
    const y = this.dom ? this.dom.clientWidth : 0, a = this.ths.map(function(A) {
      return A.offsetWidth;
    }), w = a.reduce(function(A, C) {
      return A + C;
    }, 0), E = y > 0 && w > 0 && w <= y + 1, S = document.createElement("colgroup");
    this.ths.forEach(function(A, C) {
      const T = document.createElement("col");
      T.style.width = E ? (a[C] / w * 100).toFixed(3) + "%" : a[C] + "px", S.appendChild(T);
    }), this.table.insertBefore(S, this.table.firstChild), this.table.style.tableLayout = "fixed", this._colgroup = S, this._colgroupOwned = !0;
  }, g.prototype._render = function() {
    if (this.tbody) {
      if (this._windowed) {
        this._renderWindowed();
        return;
      }
      if (this.isDataDriven) {
        const r = this._lastTotal, y = this.visibleCount;
        if (r === 0) {
          if (this._disableVirtualScroll(), !this.isLoaded) {
            this._showLoadingState();
            return;
          }
          this._showEmptyState();
          return;
        }
        if (this._filteredData.length === 0 || y === 0) {
          if (this._disableVirtualScroll(), !this.isLoaded) {
            this._showLoadingState();
            return;
          }
          this._showEmptyState();
          return;
        }
        this._filteredData.length > 200 ? (this._enableVirtualScroll(), this._renderVirtual()) : (this._disableVirtualScroll(), this._renderAll());
      } else {
        const r = this._filteredData.length;
        r === 0 && (this._searchTerm || Object.keys(this._columnFilters).length > 0) ? (this._disableVirtualScroll(), this._showEmptyState()) : r > 200 ? (this._enableVirtualScroll(), this._renderVirtual()) : (this._disableVirtualScroll(), this._renderAll());
      }
    }
  }, g.prototype._renderAll = function() {
    this._rowPool = null, this._topSpacer = null, this._topTd = null, this._bottomSpacer = null, this._bottomTd = null;
    const r = this._filteredData;
    if (this.isDataDriven || r.length > 0 && !r[0].html) {
      const y = document.createDocumentFragment();
      for (let a = 0; a < r.length; a++) {
        const w = this._buildRow(r[a]);
        if (!w) break;
        y.appendChild(w);
      }
      this.tbody.replaceChildren(y), this._selectable && this._updateSelectAll();
    } else {
      const y = [];
      for (let a = 0; a < r.length; a++) y.push(r[a].html);
      this.tbody.innerHTML = y.join(""), this._selectable && this._restoreSelection();
    }
  }, g.prototype._enableVirtualScroll = function() {
    if (this._virtual) return;
    this._virtual = !0, this._vStart = -1, this._vEnd = -1;
    const r = this;
    if (!this._rowHeight)
      if (this._windowed)
        this._rowHeight = this._measureWindowedRow();
      else if (this.tbody && this.tbody.rows.length > 0)
        this._rowHeight = this.tbody.rows[0].offsetHeight || 40;
      else {
        let a = null;
        this.isDataDriven && this._data.length > 0 && (a = this._buildRow(this._data[0])), a && this.tbody && (this.tbody.appendChild(a), this._rowHeight = a.offsetHeight || 40, a.remove());
      }
    this._scrollContainer = i(this.dom, this.table);
    const y = this._scrollContainer || window;
    this.dom && (this.dom.style.overflowAnchor = "none"), this.table && (this.table.style.overflowAnchor = "none"), this.tbody && (this.tbody.style.overflowAnchor = "none"), this._scrollContainer && (this._scrollContainer.style.overflowAnchor = "none"), this._scrollHandler = function() {
      r._rafId || (r._rafId = requestAnimationFrame(function() {
        r._rafId = null, r._windowed ? r._renderWindowed() : r._renderVirtual();
      }));
    }, this._resizeHandler = function() {
      const a = i(r.dom, r.table);
      a !== r._scrollContainer && ((r._scrollContainer || window).removeEventListener("scroll", r._scrollHandler), r._scrollContainer && (r._scrollContainer.style.overflowAnchor = ""), r._scrollContainer = a, r._scrollContainer && (r._scrollContainer.style.overflowAnchor = "none"), (r._scrollContainer || window).addEventListener("scroll", r._scrollHandler, { passive: !0 })), r._lockColumnWidths(), r._vResized = !0, r._scrollHandler();
    }, y.addEventListener("scroll", this._scrollHandler, { passive: !0 }), window.addEventListener("resize", this._resizeHandler, { passive: !0 });
  }, g.prototype._disableVirtualScroll = function() {
    this._virtual && (this._virtual = !1, this._scrollHandler && ((this._scrollContainer || window).removeEventListener("scroll", this._scrollHandler), window.removeEventListener("resize", this._resizeHandler), this._scrollHandler = null, this._resizeHandler = null), this.dom && (this.dom.style.overflowAnchor = ""), this.table && (this.table.style.overflowAnchor = ""), this.tbody && (this.tbody.style.overflowAnchor = ""), this._scrollContainer && (this._scrollContainer.style.overflowAnchor = ""), this._scrollContainer = null, this._rafId && (cancelAnimationFrame(this._rafId), this._rafId = null), this._vStart = -1, this._vEnd = -1, this._rowPool = null, this._topSpacer = null, this._topTd = null, this._bottomSpacer = null, this._bottomTd = null);
  }, g.prototype._compileRowBindings = function(r) {
    const y = {
      textNodes: [],
      attrs: [],
      cellAttrs: []
    }, a = document.createTreeWalker(r, NodeFilter.SHOW_TEXT);
    for (; a.nextNode(); ) {
      const E = a.currentNode;
      if (E.textContent.indexOf("{{") !== -1) {
        const S = E.parentElement;
        y.textNodes.push({
          node: E,
          raw: E.textContent,
          el: S,
          isLeaf: !!(S && S.children.length === 0)
        });
      }
    }
    const w = Array.from(r.querySelectorAll("*"));
    r.nodeType === 1 && w.push(r);
    for (let E = 0; E < w.length; E++) {
      const S = w[E];
      if (S.hasAttribute("data-ln-table-cell-attr")) {
        const C = S.getAttribute("data-ln-table-cell-attr").split(",");
        for (let T = 0; T < C.length; T++) {
          const x = C[T].trim().split(":");
          x.length === 2 && y.cellAttrs.push({
            el: S,
            field: x[0].trim(),
            attr: x[1].trim()
          });
        }
      }
      const A = S.attributes;
      for (let C = 0; C < A.length; C++) {
        const T = A[C];
        T.value.indexOf("{{") !== -1 && y.attrs.push({
          el: S,
          name: T.name,
          raw: T.value
        });
      }
    }
    return r._lnBindings = y, y;
  }, g.prototype._createTemplateRow = function() {
    let r = et(this.dom, this.name + "-row", "ln-table");
    if (!r) {
      const a = this.dom.querySelector("template[data-ln-table-row]");
      a && (r = document.importNode(a.content, !0));
    }
    let y = r ? r.querySelector("[data-ln-table-row]") || r.firstElementChild : null;
    return y ? (this._compileRowBindings(y), y) : ((window.lnDebug || typeof document < "u" && document.body && document.body.hasAttribute("data-ln-debug")) && console.warn(`[ln-table] Missing row template: <template data-ln-template="${this.name}-row">`), null);
  }, g.prototype._updateRow = function(r, y) {
    if (!y) return;
    r._lnRecord = y, y.id != null && r.setAttribute("data-ln-table-row-id", y.id);
    const a = r._lnBindings || this._compileRowBindings(r), w = a.textNodes;
    for (let A = 0; A < w.length; A++) {
      const C = w[A], T = C.raw.replace(
        /\{\{\s*(\w+)\s*\}\}/g,
        function(x, I) {
          return y[I] !== void 0 && y[I] !== null ? y[I] : "";
        }
      );
      C.isLeaf && C.el ? C.el.textContent = T : C.node && C.node.parentNode ? C.node.textContent = T : C.el && (C.el.textContent = T);
    }
    const E = a.attrs;
    for (let A = 0; A < E.length; A++) {
      const C = E[A];
      C.el.setAttribute(
        C.name,
        C.raw.replace(
          /\{\{\s*(\w+)\s*\}\}/g,
          function(T, x) {
            return y[x] !== void 0 && y[x] !== null ? y[x] : "";
          }
        )
      );
    }
    const S = a.cellAttrs;
    for (let A = 0; A < S.length; A++) {
      const C = S[A], T = y[C.field];
      T != null && C.el.setAttribute(C.attr, T);
    }
    if (a.textNodes.length === 0 && a.attrs.length === 0 && this.ths.length > 0)
      for (let A = 0; A < this.ths.length; A++) {
        const C = this.ths[A].getAttribute("data-ln-table-col");
        C && A < r.cells.length && y[C] != null && (r.cells[A].textContent = String(y[C]));
      }
    if (this._selectable) {
      const A = y.id != null ? String(y.id) : null, C = A != null && this.selectedIds.has(A);
      r.classList.toggle("ln-row-selected", C);
      const T = r.querySelector("[data-ln-table-row-select]");
      T && (T.checked = C);
    }
  }, g.prototype._ensureRowPool = function(r, y) {
    for (this._rowPool ? this._topTd && this._topTd.getAttribute("colspan") !== String(y) && (this._topTd.setAttribute("colspan", y), this._bottomTd.setAttribute("colspan", y)) : (this._rowPool = [], this._topSpacer = document.createElement("tr"), this._topSpacer.className = "ln-table__spacer", this._topSpacer.setAttribute("aria-hidden", "true"), this._topSpacer.style.overflowAnchor = "none", this._topTd = document.createElement("td"), this._topTd.setAttribute("colspan", y), this._topTd.style.padding = "0", this._topTd.style.border = "none", this._topTd.style.overflowAnchor = "none", this._topSpacer.appendChild(this._topTd), this._bottomSpacer = document.createElement("tr"), this._bottomSpacer.className = "ln-table__spacer", this._bottomSpacer.setAttribute("aria-hidden", "true"), this._bottomSpacer.style.overflowAnchor = "none", this._bottomTd = document.createElement("td"), this._bottomTd.setAttribute("colspan", y), this._bottomTd.style.padding = "0", this._bottomTd.style.border = "none", this._bottomTd.style.overflowAnchor = "none", this._bottomSpacer.appendChild(this._bottomTd), this.tbody.replaceChildren(this._topSpacer, this._bottomSpacer)); this._rowPool.length < r; ) {
      const a = this._createTemplateRow();
      if (!a) break;
      this._rowPool.push(a), this.tbody.insertBefore(a, this._bottomSpacer);
    }
  }, g.prototype._scrollMetrics = function() {
    const r = this.thead ? this.thead.offsetHeight : 0, y = this._scrollContainer, a = this.table.getBoundingClientRect();
    if (y) {
      const S = y.getBoundingClientRect(), A = a.top - S.top + y.scrollTop + r;
      return { scrollIntoData: y.scrollTop - A, viewportH: y.clientHeight };
    }
    const E = a.top + window.scrollY + r;
    return { scrollIntoData: window.scrollY - E, viewportH: window.innerHeight };
  }, g.prototype._renderVirtual = function() {
    const r = this._filteredData, y = r.length;
    if (!this._rowHeight || !y) return;
    const a = this._scrollContainer, w = this._scrollMetrics(), E = w.scrollIntoData, S = w.viewportH;
    let A = E;
    if (this._vResized) {
      this._vResized = !1;
      const N = this._vEnd - this._vStart, F = this._rowPool && this._rowPool[N - 1], H = F ? (F.getBoundingClientRect().bottom - this._rowPool[0].getBoundingClientRect().top) / N : 0;
      H && H !== this._rowHeight && (this._rowHeight = H, this._vStart = -1, this._vTop > 0 && (A = this._vTop * H));
    }
    const C = this._rowHeight;
    this._vTop = A / C;
    const T = An(A, S, C, y, 15), x = T.start, I = T.end;
    if (x === this._vStart && I === this._vEnd) return;
    this._vStart = x, this._vEnd = I;
    const q = this.ths.length || 1, D = I - x;
    this._ensureRowPool(D, q), T.topPadding > 0 ? (this._topTd.style.height = T.topPadding + "px", this._topSpacer.style.display = "") : (this._topTd.style.height = "0px", this._topSpacer.style.display = "none"), T.bottomPadding > 0 ? (this._bottomTd.style.height = T.bottomPadding + "px", this._bottomSpacer.style.display = "") : (this._bottomTd.style.height = "0px", this._bottomSpacer.style.display = "none");
    for (let N = 0; N < this._rowPool.length; N++) {
      const F = this._rowPool[N], H = x + N;
      if (N < D && H < y) {
        F.style.display = "";
        const U = r[H];
        if (U && U.html) {
          const G = document.createElement("tbody");
          G.innerHTML = U.html;
          const Z = G.firstElementChild;
          Z && (F.innerHTML = Z.innerHTML, F.className = Z.className, F._lnRecord = U, U.id != null && F.setAttribute("data-ln-table-row-id", U.id));
        } else
          this._updateRow(F, U);
      } else
        F.style.display = "none";
    }
    this._selectable && this._updateSelectAll(), A !== E && (a ? a.scrollTop += A - E : window.scrollTo(window.scrollX, window.scrollY + A - E));
  }, g.prototype._showLoadingState = function() {
    this._rowPool = null, this._topSpacer = null, this._topTd = null, this._bottomSpacer = null, this._bottomTd = null;
    const r = this.ths.length || 1;
    let y = null, a = et(this.dom, this.name + "-loading", "ln-table") || et(this.dom, "table-loading", "ln-table");
    if (!a) {
      const w = this.dom.querySelector("template[data-ln-table-loading]");
      w && (a = document.importNode(w.content, !0));
    }
    if (a)
      if (a.tagName === "TR")
        y = a;
      else {
        const w = document.createElement("td");
        w.setAttribute("colspan", String(r)), w.appendChild(a);
        const E = document.createElement("tr");
        E.appendChild(w), y = E;
      }
    y ? (y.setAttribute("data-ln-table-empty", ""), this.tbody.replaceChildren(y)) : this.tbody.replaceChildren();
  }, g.prototype._showEmptyState = function() {
    this._rowPool = null, this._topSpacer = null, this._topTd = null, this._bottomSpacer = null, this._bottomTd = null;
    const r = this.ths.length || 1;
    let y = null, a = null;
    if (this.isDataDriven) {
      const w = this._lastTotal != null ? this._lastTotal : this._data.length, S = this.visibleCount === 0 && w > 0, A = S ? this.name + "-empty-filtered" : this.name + "-empty";
      if (a = et(this.dom, A, "ln-table") || et(this.dom, S ? "table-empty-filtered" : "table-empty", "ln-table"), !a) {
        const C = this.dom.querySelector("template[data-ln-table-empty]");
        if (C) {
          const T = S ? "search" : "initial", x = C.content.querySelector('[data-ln-table-empty-when="' + T + '"]') || C.content.firstElementChild;
          x && (a = document.importNode(x, !0));
        }
      }
    } else if (a = et(this.dom, this.name + "-empty", "ln-table") || et(this.dom, "table-empty", "ln-table"), !a) {
      const w = this.dom.querySelector("template[data-ln-table-empty]");
      w && (a = document.importNode(w.content, !0));
    }
    if (a)
      if (a.tagName === "TR")
        y = a;
      else {
        const w = document.createElement("td");
        w.setAttribute("colspan", String(r)), w.appendChild(a);
        const E = document.createElement("tr");
        E.appendChild(w), y = E;
      }
    y ? (y.setAttribute("data-ln-table-empty", ""), this.tbody.replaceChildren(y)) : this.tbody.replaceChildren(), L(this.dom, "ln-table:empty", {
      term: this.isDataDriven ? this.currentSearch || "" : this._searchTerm,
      total: this.isDataDriven ? this._lastTotal != null ? this._lastTotal : this._data.length : this._data.length
    });
  }, g.prototype._fillRow = function(r, y) {
    Jt(r, y);
    const a = r.querySelectorAll("[data-ln-table-cell-attr]");
    for (let w = 0; w < a.length; w++) {
      const E = a[w], S = E.getAttribute("data-ln-table-cell-attr").split(",");
      for (let A = 0; A < S.length; A++) {
        const C = S[A].trim().split(":");
        if (C.length !== 2) continue;
        const T = C[0].trim(), x = C[1].trim();
        y[T] != null && E.setAttribute(x, y[T]);
      }
    }
  }, g.prototype._buildRow = function(r) {
    let y = et(this.dom, this.name + "-row", "ln-table");
    if (!y) {
      const w = this.dom.querySelector("template[data-ln-table-row]");
      w && (y = document.importNode(w.content, !0));
    }
    let a = y ? y.querySelector("[data-ln-table-row]") || y.firstElementChild : null;
    if (a)
      this._fillRow(a, r);
    else if (r && r.html) {
      const w = document.createElement("tbody");
      w.innerHTML = r.html, a = w.firstElementChild;
    } else
      return (window.lnDebug || typeof document < "u" && document.body && document.body.hasAttribute("data-ln-debug")) && console.warn(`[ln-table] Missing row template: <template data-ln-template="${this.name}-row">`), null;
    if (a._lnRecord = r, r.id != null && a.setAttribute("data-ln-table-row-id", r.id), this._selectable && r.id != null && this.selectedIds.has(String(r.id))) {
      a.classList.add("ln-row-selected");
      const w = a.querySelector("[data-ln-table-row-select]");
      w && (w.checked = !0);
    }
    return a;
  }, g.prototype._requestData = function() {
    if (this._windowed) {
      this.dom.classList.add("ln-table--loading"), this.dom.setAttribute("aria-busy", "true"), this._cache.invalidate({
        sort: this.currentSort,
        filters: this.currentFilters,
        search: this.currentSearch
      });
      return;
    }
    On(this, "ln-table:request-data", "table");
  }, g.prototype._enterWindowedMode = function() {
    const r = this, y = this.dom;
    this._onCacheChange = function() {
      !r._windowed || !r._cache || (r.totalCount = r._cache.grandTotal, r.visibleCount = r._cache.logicalTotal, r._lastTotal = r._cache.grandTotal, r.isLoaded = !0, r._initialLoaded = !0, r._vStart = -1, r._vEnd = -1, r._render(), r._updateFooter(), L(y, "ln-table:rendered", {
        table: r.name,
        total: r.totalCount,
        visible: r.visibleCount
      }));
    }, this._renderBatch = Ut(this._onCacheChange), this._cache = Jn({
      windowSize: this._windowSize,
      pageSize: this._windowPage,
      threshold: this._windowThreshold,
      fetchDebounce: 120,
      requestPage: function(a, w, E) {
        L(y, "ln-table:request-data", {
          table: r.name,
          sort: a.sort,
          filters: a.filters,
          search: a.search,
          offset: w,
          limit: E,
          queryGen: r._cache.queryGen
        });
      },
      onChange: this._renderBatch
    }), this._windowed = !0, this._selectAllCheckbox && (this._selectAllCheckbox.hidden = !0);
  }, g.prototype._kickWindowInitial = function() {
    if (this._data.length > 0) {
      const r = this._declaredTotal > 0 ? this._declaredTotal : this._data.length;
      this._cache.ingest({ data: this._data, offset: 0, total: r, filtered: r });
    } else
      this._cache.requestInitial({
        sort: this.currentSort,
        filters: this.currentFilters,
        search: this.currentSearch
      });
  }, g.prototype._teardownWindow = function() {
    this._disableVirtualScroll(), this._cache && this._cache.destroy(), this._cache = null, this._windowed = !1, this._renderBatch = null, this._onCacheChange = null, this._selectAllCheckbox && (this._selectAllCheckbox.hidden = !1);
  }, g.prototype._exitWindowedMode = function() {
    this._teardownWindow(), this._data = [], this._filteredData = [], this._lastTotal = 0, this._lastFiltered = 0, this.isLoaded = !1, this._vStart = -1, this._vEnd = -1, this._requestData();
  }, g.prototype._measureWindowedRow = function() {
    const r = this._cache.peek(), y = r ? this._buildRow(r) : null;
    if (!y || !this.tbody) return 0;
    this.tbody.appendChild(y);
    const a = y.offsetHeight || 40;
    return y.remove(), a;
  }, g.prototype._buildPlaceholderRow = function(r) {
    const y = document.createElement("tr");
    y.className = "ln-table__placeholder", y.setAttribute("aria-hidden", "true"), y.style.height = this._rowHeight + "px";
    const a = document.createElement("td");
    return a.setAttribute("colspan", r), y.appendChild(a), y;
  }, g.prototype._buildSpacerRow = function(r, y) {
    const a = document.createElement("tr");
    a.className = "ln-table__spacer", a.setAttribute("aria-hidden", "true");
    const w = document.createElement("td");
    return w.setAttribute("colspan", r), w.style.height = y + "px", a.appendChild(w), a;
  }, g.prototype._renderWindowed = function() {
    const r = this._cache;
    if (this.isLoaded && r.logicalTotal === 0) {
      this._disableVirtualScroll(), this._showEmptyState();
      return;
    }
    if (this._virtual || this._enableVirtualScroll(), this._vResized) {
      this._vResized = !1;
      const A = this._measureWindowedRow();
      A && A !== this._rowHeight && (this._rowHeight = A, this._vStart = -1);
    }
    const y = r.logicalTotal;
    if (!this._rowHeight || !y) return;
    const a = this._scrollMetrics(), w = An(a.scrollIntoData, a.viewportH, this._rowHeight, y, 15);
    if (w.start === this._vStart && w.end === this._vEnd) return;
    this._vStart = w.start, this._vEnd = w.end;
    const E = this.ths.length || 1, S = document.createDocumentFragment();
    w.topPadding > 0 && S.appendChild(this._buildSpacerRow(E, w.topPadding));
    for (let A = w.start; A < w.end; A++) {
      const C = r.has(A) ? this._buildRow(r.get(A)) : this._buildPlaceholderRow(E);
      C && S.appendChild(C);
    }
    w.bottomPadding > 0 && S.appendChild(this._buildSpacerRow(E, w.bottomPadding)), this.tbody.replaceChildren(S), this._lockColumnWidths(), r.ensure(w.start, w.end);
  }, g.prototype._updateSelectAll = function() {
    if (!this._selectAllCheckbox || !this.tbody) return;
    const r = this.tbody.querySelectorAll("[data-ln-table-row]"), y = [];
    for (let w = 0; w < r.length; w++) {
      const E = r[w].getAttribute("data-ln-table-row-id");
      E != null && y.push(E);
    }
    const a = Kr(y, this.selectedIds);
    this._selectAllCheckbox.checked = a.isAllSelected, this._selectAllCheckbox.indeterminate = a.isIndeterminate;
  }, g.prototype._restoreSelection = function() {
    if (!this.tbody) return;
    const r = this.tbody.querySelectorAll("[data-ln-table-row]");
    for (let y = 0; y < r.length; y++) {
      const a = r[y].getAttribute("data-ln-table-row-id"), w = a != null && this.selectedIds.has(a);
      r[y].classList.toggle("ln-row-selected", w);
      const E = r[y].querySelector("[data-ln-table-row-select]");
      E && (E.checked = w);
    }
    this._updateSelectAll();
  }, Object.defineProperty(g.prototype, "selectedCount", {
    get: function() {
      return this.selectedIds.size;
    },
    set: function() {
    }
  }), g.prototype._enableSelection = function() {
    if (this._selectableActive) return;
    this._selectableActive = !0;
    const r = this;
    if (this._onSelectionChange = function(y) {
      const a = y.target.closest("[data-ln-table-row-select]");
      if (!a) return;
      const w = a.closest("[data-ln-table-row]");
      if (!w) return;
      const E = w.getAttribute("data-ln-table-row-id");
      E != null && (r.selectedIds = Sn(r.selectedIds, E, a.checked), w.classList.toggle("ln-row-selected", a.checked), r.selectedCount = r.selectedIds.size, r._updateSelectAll(), r._updateFooter(), L(r.dom, "ln-table:select", {
        table: r.name,
        selectedIds: r.selectedIds,
        count: r.selectedCount
      }));
    }, this.tbody && this.tbody.addEventListener("change", this._onSelectionChange), this._selectAllCheckbox = this.dom.querySelector('[data-ln-table-col-select] input[type="checkbox"]') || this.dom.querySelector("[data-ln-table-col-select]"), this._selectAllCheckbox && this._selectAllCheckbox.tagName === "TH") {
      const y = document.createElement("input");
      y.type = "checkbox";
      const a = r.dom.querySelector('[data-ln-table-dict="select-all"]'), w = r.dom.getAttribute("data-ln-table-select-all-label") || (a ? a.textContent.trim() : null) || "Select all";
      y.setAttribute("aria-label", w), this._selectAllCheckbox.appendChild(y), this._selectAllCheckbox = y;
    }
    if (this._selectAllCheckbox && (this._onSelectAll = function() {
      const y = r._selectAllCheckbox.checked, a = r.tbody ? r.tbody.querySelectorAll("[data-ln-table-row]") : [], w = [];
      for (let E = 0; E < a.length; E++) {
        const S = a[E].getAttribute("data-ln-table-row-id"), A = a[E].querySelector("[data-ln-table-row-select]");
        S != null && (w.push(S), a[E].classList.toggle("ln-row-selected", y), A && (A.checked = y));
      }
      r.selectedIds = Cn(r.selectedIds, w, y), r.selectedCount = r.selectedIds.size, L(r.dom, "ln-table:select-all", {
        table: r.name,
        selected: y
      }), L(r.dom, "ln-table:select", {
        table: r.name,
        selectedIds: r.selectedIds,
        count: r.selectedCount
      }), r._updateFooter();
    }, this._selectAllCheckbox.addEventListener("change", this._onSelectAll)), this.tbody) {
      const y = this.tbody.querySelectorAll("[data-ln-table-row]");
      for (let a = 0; a < y.length; a++) {
        const w = y[a].querySelector("[data-ln-table-row-select]"), E = y[a].getAttribute("data-ln-table-row-id");
        w && w.checked && E != null && (r.selectedIds = Sn(r.selectedIds, E, !0), y[a].classList.add("ln-row-selected"));
      }
      this.selectedCount = this.selectedIds.size, this.selectedCount > 0 && this._updateSelectAll();
    }
  }, g.prototype._disableSelection = function() {
    if (!this._selectableActive) return;
    this._selectableActive = !1, this.tbody && this._onSelectionChange && this.tbody.removeEventListener("change", this._onSelectionChange), this._selectAllCheckbox && this._onSelectAll && this._selectAllCheckbox.removeEventListener("change", this._onSelectAll);
    const r = this.dom.querySelector("[data-ln-table-col-select]");
    if (r) {
      const y = r.querySelector('input[type="checkbox"]');
      y && y.remove();
    }
    if (this._selectAllCheckbox = null, this.selectedIds = Cn(this.selectedIds, Array.from(this.selectedIds), !1), this.selectedCount = 0, this.tbody) {
      const y = this.tbody.querySelectorAll("[data-ln-table-row]");
      for (let a = 0; a < y.length; a++) {
        y[a].classList.remove("ln-row-selected");
        const w = y[a].querySelector("[data-ln-table-row-select]");
        w && (w.checked = !1);
      }
    }
    this._updateFooter();
  }, g.prototype._updateFooter = function() {
    let r = 0, y = 0;
    this.isDataDriven ? (r = this._lastTotal != null ? this._lastTotal : this._data.length, y = this.visibleCount) : (r = this._data.length, y = this._filteredData.length);
    const a = y < r;
    if (this._totalSpan && s(this._totalSpan, r), this._filteredSpan && s(this._filteredSpan, a ? y : null), this._filteredWrap && this._filteredWrap.classList.toggle("hidden", !a), this._selectedSpan) {
      const w = this.selectedIds ? this.selectedIds.size : 0;
      s(this._selectedSpan, w > 0 ? w : null), this._selectedWrap && this._selectedWrap.classList.toggle("hidden", w === 0);
    }
  }, g.prototype.destroy = function() {
    this.dom[e] && (this._disableVirtualScroll(), this.dom.removeEventListener("ln-table:set-search", this._onSetSearch), this.dom.removeEventListener("ln-search:change", this._onSearchChange), this.dom.removeEventListener("ln-table:request-clear-filters", this._onRequestClearFilters), this.isDataDriven ? (this.dom.removeEventListener("ln-table:set-data", this._onSetData), this.dom.removeEventListener("ln-table:set-loading", this._onSetLoading), this.dom.removeEventListener("ln-table:request-revalidate", this._onRequestRevalidate), this.dom.removeEventListener("ln-table:page-failed", this._onPageFailed), this.dom.removeEventListener("ln-table:request-invalidate", this._onRequestInvalidate), this.dom.removeEventListener("ln-sort:change", this._onSort), this.tbody && (this.tbody.removeEventListener("click", this._onRowClick), this.tbody.removeEventListener("click", this._onRowAction))) : (this._emptyTbodyObserver && (this._emptyTbodyObserver.disconnect(), this._emptyTbodyObserver = null), this.dom.removeEventListener("ln-sort:change", this._onSort), this.dom.removeEventListener("ln-filter:change", this._onFilterChange)), this._onSelectionChange && this.tbody && this.tbody.removeEventListener("change", this._onSelectionChange), this._selectAllCheckbox && this._onSelectAll && this._selectAllCheckbox.removeEventListener("change", this._onSelectAll), this._colgroup && (this._colgroupOwned && this._colgroup.remove(), this._colgroup = null, this._colgroupOwned = !1), this.table && (this.table.style.tableLayout = ""), this._windowed && this._teardownWindow(), this.dom.classList.remove("ln-table--loading"), this.dom.removeAttribute("aria-busy"), this._loadingIndicator = null, this._data = [], this._filteredData = [], delete this.dom[e]);
  }, B(t, e, g, "ln-table", {
    attributes: b
  });
})();
(function() {
  const t = "data-ln-table-coordinator", e = "lnTableCoordinator";
  if (window[e] !== void 0) return;
  const n = {
    "data-ln-table-coordinator": { type: "marker", description: "Mounts table coordinator mediating between table, search, filter, and pagination" }
  };
  document.addEventListener("keydown", function(v) {
    if (v.key !== "/" || v.defaultPrevented || document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA" || document.activeElement.isContentEditable)) return;
    const b = document.querySelector("[" + t + "] [data-ln-search-for]") || document.querySelector("[data-ln-search-for]");
    if (!b) return;
    const f = b.tagName === "INPUT" || b.tagName === "TEXTAREA" ? b : b.querySelector('input[type="search"], input[type="text"], input');
    f && (v.preventDefault(), f.focus());
  });
  function d(v) {
    return !(v.hasAttribute("data-ln-search-hide") || v.hasAttribute("data-ln-filter-hide") || v.hidden || v.classList && v.classList.contains("hidden") || v.style && v.style.display === "none");
  }
  function p(v) {
    if (v._emptyEl) return v._emptyEl;
    const b = v.dom.querySelector("template[data-ln-table-empty]");
    if (!b) return null;
    const f = b.content.firstElementChild;
    if (!f) return null;
    const o = document.importNode(f, !0);
    o.setAttribute("data-ln-table-empty", ""), o.classList.add("hidden"), o.hidden = !0;
    const s = v.dom.querySelector("table");
    return s ? ((s.closest(".table-container") || s).insertAdjacentElement("afterend", o), v._emptyEl = o, o) : null;
  }
  function m(v) {
    const b = v.dom.querySelector("table");
    if (!b || b.hasAttribute("data-ln-table") || b.parentElement && b.parentElement.hasAttribute("data-ln-table") || !v.dom.querySelector("template[data-ln-table-empty]")) return;
    const o = p(v);
    if (!o) return;
    const s = b.querySelectorAll("tbody tr");
    let i = !1;
    for (let r = 0; r < s.length; r++) {
      const y = s[r];
      if (!y.hasAttribute("data-ln-table-empty") && d(y)) {
        i = !0;
        break;
      }
    }
    s.length > 0 && !i ? (o.classList.remove("hidden"), o.hidden = !1) : (o.classList.add("hidden"), o.hidden = !0);
  }
  function c(v) {
    const b = v.dom.querySelector("table");
    if (!b || b.hasAttribute("data-ln-table") || b.parentElement && b.parentElement.hasAttribute("data-ln-table") || !v.dom.querySelector("template[data-ln-table-empty]")) return;
    const o = b.querySelector("tbody") || b, s = new MutationObserver(function() {
      m(v);
    });
    s.observe(o, {
      attributes: !0,
      attributeFilter: ["data-ln-search-hide", "data-ln-filter-hide", "hidden", "class", "style"],
      subtree: !0,
      childList: !0
    }), v._emptyObserver = s, m(v);
  }
  function u(v) {
    return this.dom = v, this._emptyEl = null, this._emptyObserver = null, _(this), c(this), this;
  }
  function h(v, b) {
    const f = b ? '[data-ln-search-for="' + b + '"]' : "[data-ln-search-for]", o = v.querySelector(f) || document.querySelector(f);
    return o ? o.tagName === "INPUT" || o.tagName === "TEXTAREA" ? o : o.querySelector("input, textarea") : null;
  }
  function l(v, b) {
    if (b) {
      const o = v.querySelectorAll('[data-ln-filter="' + b + '"]');
      if (o.length > 0) return o;
      const s = document.querySelectorAll('[data-ln-filter="' + b + '"]');
      if (s.length > 0) return s;
    }
    const f = v.querySelectorAll("[data-ln-filter]");
    return f.length > 0 ? f : document.querySelectorAll("[data-ln-filter]");
  }
  function _(v) {
    const b = v.dom;
    function f(o) {
      const s = o.target;
      if (s && s.hasAttribute && (s.hasAttribute("data-ln-table") || s.tagName === "TABLE")) return s;
      const i = o.detail && o.detail.targetId || s && s.id;
      if (!i) return null;
      const g = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(i) : i.replace(/(["\\])/g, "\\$1");
      return b.querySelector('[data-ln-table-source="' + g + '"]') || b.querySelector('[data-ln-table="' + g + '"]') || (b.id === i ? b : null) || document.getElementById(i);
    }
    v._handlers = {
      // Query state is not forwarded here. The source owns search/filter/sort
      // (docs/architecture/shared-query.md) and ln-data-coordinator re-serves
      // every view bound to it — a second forwarder would fetch twice for one
      // user change. What is left is the header indicator, which is Layer 2
      // policy: ln-table never sets this class itself.
      filter: function(o) {
        if (!o.detail) return;
        const s = f(o);
        if (!s) return;
        const i = o.detail.key, g = o.detail.values || [], r = s.querySelectorAll("th");
        for (let y = 0; y < r.length; y++)
          if ((r[y].getAttribute("data-ln-table-filter-col") || r[y].getAttribute("data-ln-filter-col") || r[y].getAttribute("data-ln-filter-key") || r[y].getAttribute("data-ln-field")) === i) {
            const w = r[y].querySelector("[data-ln-table-col-filter]");
            w && w.classList.toggle("ln-filter-active", g.length > 0);
            break;
          }
        m(v);
      },
      // Clear-all has no ID binding of its own — resolve structurally,
      // scoped to this host only (never document-wide).
      clear: function(o) {
        const s = o.target.closest("[data-ln-table-clear], [data-ln-table-clear-all]");
        if (!s) return;
        const i = s.closest("[data-ln-table], table") || b.querySelector("[data-ln-table], table");
        if (!i) return;
        const g = i.lnTable && i.lnTable.name || i.id, r = i.querySelectorAll("th");
        for (let S = 0; S < r.length; S++) {
          const A = r[S].querySelector("[data-ln-table-col-filter]");
          A && A.classList.remove("ln-filter-active");
        }
        const y = i.getAttribute("data-ln-table-source") || i.id, a = y ? document.getElementById(y) || b.querySelector('[data-ln-data-coordinator="' + y + '"]') : null;
        if (a && a.hasAttribute("data-ln-search"))
          a.setAttribute("data-ln-search", "");
        else {
          const S = h(b, y);
          S && S.value !== "" && (S.value = "", S.dispatchEvent(new Event("input", { bubbles: !0 })));
        }
        const w = a && a.hasAttribute("data-ln-data-coordinator") ? a : a && a.closest ? a.closest("[data-ln-data-coordinator]") : null;
        w && w.getAttribute("data-ln-data-coordinator-search") && w.setAttribute("data-ln-data-coordinator-search", "");
        const E = l(b, y);
        for (let S = 0; S < E.length; S++) {
          const A = E[S].querySelector("[data-ln-filter-reset]");
          if (!A) continue;
          const C = E[S].querySelectorAll("input:not([data-ln-filter-reset]):checked").length > 0;
          (!A.checked || C) && (A.checked = !0, A.dispatchEvent(new Event("change", { bubbles: !0 })));
        }
        i.lnTable && !i.hasAttribute("data-ln-table-source") && L(i, "ln-table:request-clear-filters", { table: g }), m(v);
      }
    }, b.addEventListener("ln-filter:change", v._handlers.filter), b.addEventListener("click", v._handlers.clear);
  }
  u.prototype.destroy = function() {
    this.dom[e] && (this._emptyObserver && (this._emptyObserver.disconnect(), this._emptyObserver = null), this._emptyEl && (this._emptyEl.parentNode && this._emptyEl.remove(), this._emptyEl = null), this._handlers && (this.dom.removeEventListener("ln-filter:change", this._handlers.filter), this.dom.removeEventListener("click", this._handlers.clear), this._handlers = null), delete this.dom[e]);
  }, B(t, e, u, "ln-table-coordinator", {
    attributes: n
  });
})();
(function() {
  const t = "data-ln-list", e = "lnList", n = "data-ln-list-empty";
  if (window[e] !== void 0) return;
  function h(a) {
    const w = a[e];
    if (!w || !w.isDataDriven) return;
    const E = a.hasAttribute("data-ln-list-window");
    E && !w._windowed ? (w._enterWindowedMode(), w._kickWindowInitial()) : !E && w._windowed ? w._exitWindowedMode() : E && w._windowed && w._cache.configure({ windowSize: w._windowSize });
  }
  function l(a) {
    const w = a[e];
    !w || !w.isDataDriven || !w._windowed || !w._cache || w._cache.configure({ pageSize: w._windowPage });
  }
  function _(a) {
    const w = a[e];
    !w || !w.isDataDriven || !w._windowed || !w._cache || w._cache.configure({ threshold: w._windowThreshold });
  }
  function v(a) {
    const w = a[e];
    !w || !w.isDataDriven || !w._windowed || !w._cache || !(w._declaredTotal >= 0) || w._cache.setGrandTotal(w._declaredTotal);
  }
  const b = {
    "data-ln-list": { prop: "name", type: "string", read: K, fallback: "", description: "List instance name or identifier" },
    "data-ln-list-source": { prop: "source", type: "string", read: K, fallback: "", description: "Source store or coordinator addressing" },
    "data-ln-list-selectable": { prop: "_selectable", type: "boolean", read: At, description: "Enables item selection controls" },
    "data-ln-list-window": { prop: "_windowSize", type: "integer", fallback: 1e3, min: 10, effect: h, description: "Virtual scrolling window size in items" },
    "data-ln-list-window-page": { prop: "_windowPage", type: "integer", fallback: 200, min: 5, effect: l, description: "Virtual scrolling slice page size" },
    "data-ln-list-window-threshold": { prop: "_windowThreshold", type: "integer", fallback: 25, min: 0, effect: _, description: "Scroll threshold margin in items to trigger page fetch" },
    "data-ln-list-count": { prop: "_declaredTotal", type: "integer", min: 0, effect: v, description: "Total item count override for virtual scrollbar calculation" },
    "data-ln-list-empty": { type: "marker", description: "Container for list empty state" },
    "data-ln-list-field": { type: "string", description: "Field name mapping for list item binding" }
  }, f = Y(b);
  function o(a, w) {
    if (a == null || isNaN(a)) return "";
    try {
      return new Intl.NumberFormat(J(w)).format(a);
    } catch {
      return String(a);
    }
  }
  function s(a) {
    let w = a;
    for (; w && w !== document.body && w !== document.documentElement; ) {
      const S = getComputedStyle(w).overflowY;
      if (S === "auto" || S === "scroll") return w;
      w = w.parentElement;
    }
    return null;
  }
  function i(a) {
    const w = a._scrollContainer || s(a.dom);
    return {
      container: w,
      top: w ? w.scrollTop : window.scrollY
    };
  }
  function g(a) {
    a.container ? a.container.scrollTop = a.top : window.scrollTo(window.scrollX, a.top);
  }
  function r(a) {
    if (!a) return 0;
    const w = getComputedStyle(a), E = parseFloat(w.marginTop) || 0, S = parseFloat(w.marginBottom) || 0;
    return a.offsetHeight + E + S;
  }
  function y(a) {
    this.dom = a, X(this, a, f), this.tbody = a.querySelector("[data-ln-list-body]") || a, this.isDataDriven = a.hasAttribute("data-ln-list-source"), this._totalSpan = a.querySelector("[data-ln-list-total]"), this._filteredSpan = a.querySelector("[data-ln-list-filtered]"), this._filteredSpan && (this._filteredWrap = this._filteredSpan.parentElement !== a ? this._filteredSpan.parentElement : null), this._selectedSpan = a.querySelector("[data-ln-list-selected]"), this._selectedSpan && (this._selectedWrap = this._selectedSpan.parentElement !== a ? this._selectedSpan.parentElement : null), this._data = [], this._filteredData = [], this.selectedIds = /* @__PURE__ */ new Set(), this._searchTerm = "", this._filters = {}, this._sortField = null, this._sortDir = null, this._virtual = !1, this._itemHeight = 0, this._vStart = -1, this._vEnd = -1, this._rafId = null, this._scrollHandler = null, this._resizeHandler = null, this._scrollContainer = null, this.isUl = this.tbody.tagName === "UL" || this.tbody.tagName === "OL";
    const w = this;
    return this._onSetSearch = function(E) {
      const S = (E.detail && E.detail.query != null ? E.detail.query : E.detail && E.detail.term != null ? E.detail.term : "").trim();
      if (w.isDataDriven)
        w.currentSearch = S, L(a, "ln-list:search", {
          list: w.name,
          query: w.currentSearch
        }), w._requestData();
      else {
        const A = S.toLowerCase();
        if (A === w._searchTerm) return;
        w._searchTerm = A, w._applyFilterAndSort(), w._vStart = -1, w._vEnd = -1, w._render(), w._updateFooter(), L(a, "ln-list:filter", {
          term: w._searchTerm,
          matched: w._filteredData.length,
          total: w._data.length
        });
      }
    }, a.addEventListener("ln-list:set-search", this._onSetSearch), this._onSearchChange = function(E) {
      E.preventDefault(), w._onSetSearch(E);
    }, a.addEventListener("ln-search:change", this._onSearchChange), this._onRequestClearFilters = function() {
      w.isDataDriven ? (w.currentFilters = {}, w.currentSearch = "", L(a, "ln-list:clear-filters", { list: w.name }), w._requestData()) : (w._searchTerm = "", w._filters = {}, w._sortField = null, w._sortDir = null, w._applyFilterAndSort(), w._vStart = -1, w._vEnd = -1, w._render(), w._updateFooter(), L(a, "ln-list:filter", {
        term: "",
        matched: w._filteredData.length,
        total: w._data.length
      }));
    }, a.addEventListener("ln-list:request-clear-filters", this._onRequestClearFilters), this._selectableActive = !1, this._selectable && this._enableSelection(), this.isDataDriven ? (this.isLoaded = !1, this.totalCount = 0, this.visibleCount = 0, this.currentSort = null, this.currentFilters = {}, this.currentSearch = "", this._lastTotal = 0, this._lastFiltered = 0, this._hasInitialSeed = !1, this._windowed = !1, this._cache = null, a.hasAttribute("data-ln-list-window") && this._enterWindowedMode(), this._onSetData = function(E) {
      const S = E.detail || {}, A = S.data || [], C = S.total != null ? S.total : A.length;
      if (!(w._hasInitialSeed && !w.isLoaded && A.length === 0 && C === 0)) {
        if (w._windowed) {
          w._cache.ingest(S) && a.classList.remove("ln-list--loading");
          return;
        }
        w._data = A, w._lastTotal = C, w._lastFiltered = S.filtered != null ? S.filtered : w._data.length, w.totalCount = w._lastTotal, w.visibleCount = w._lastFiltered, w.isLoaded = !0, w._hasInitialSeed = !1, a.classList.remove("ln-list--loading"), w._vStart = -1, w._vEnd = -1, w._applyFilterAndSort(), w._render(), w._updateFooter(), L(a, "ln-list:rendered", {
          list: w.name,
          total: w.totalCount,
          visible: w.visibleCount
        });
      }
    }, a.addEventListener("ln-list:set-data", this._onSetData), this._onSetLoading = function(E) {
      const S = E.detail && E.detail.loading;
      a.classList.toggle("ln-list--loading", !!S), S && (w.isLoaded = !1);
    }, a.addEventListener("ln-list:set-loading", this._onSetLoading), this._onPageFailed = function(E) {
      !w._windowed || !w._cache || w._cache.release(E.detail && E.detail.offset);
    }, a.addEventListener("ln-list:page-failed", this._onPageFailed), this._onRequestRevalidate = function() {
      !w._windowed || !w._cache || w._cache.revalidate();
    }, a.addEventListener("ln-list:request-revalidate", this._onRequestRevalidate), this._onRequestInvalidate = function() {
      !w._windowed || !w._cache || w._requestData();
    }, a.addEventListener("ln-list:request-invalidate", this._onRequestInvalidate), this._onSort = function(E) {
      !E.detail || E.detail.field == null || (E.preventDefault(), w.currentSort = E.detail.direction === "none" ? null : { field: E.detail.field, direction: E.detail.direction }, w._requestData());
    }, a.addEventListener("ln-sort:change", this._onSort), this._onItemClick = function(E) {
      if (E.target.closest("[data-ln-item-select]") || E.target.closest("[data-ln-item-action]") || E.target.closest("a") || E.target.closest("button") || E.ctrlKey || E.metaKey || E.button === 1) return;
      const S = E.target.closest("[data-ln-item]");
      if (!S) return;
      const A = S.getAttribute("data-ln-item-id"), C = S._lnRecord || {};
      L(a, "ln-list:item-click", {
        list: w.name,
        id: A,
        record: C
      });
    }, this.tbody && this.tbody.addEventListener("click", this._onItemClick), this._onItemAction = function(E) {
      const S = E.target.closest("[data-ln-item-action]");
      if (!S) return;
      const A = S.closest("[data-ln-item]");
      if (!A) return;
      const C = S.getAttribute("data-ln-item-action"), T = A.getAttribute("data-ln-item-id"), x = A._lnRecord || {};
      L(a, "ln-list:item-action", {
        list: w.name,
        id: T,
        action: C,
        record: x
      });
    }, this.tbody && this.tbody.addEventListener("click", this._onItemAction), this.tbody && this.tbody.children.length > 0 && this._parseChildren(), this._windowed ? this._kickWindowInitial() : L(a, "ln-list:request-data", {
      list: this.name,
      sort: this.currentSort,
      filters: this.currentFilters,
      search: this.currentSearch
    })) : (this._emptyObserver = null, this.tbody && this.tbody.children.length > 0 ? this._parseChildren() : this.tbody && (this._emptyObserver = new MutationObserver(function() {
      w.tbody.children.length > 0 && (w._emptyObserver.disconnect(), w._emptyObserver = null, w._parseChildren());
    }), this._emptyObserver.observe(this.tbody, { childList: !0 })), this._onFilterChange = function(E) {
      if (E.preventDefault(), !E.detail) return;
      const S = E.detail.key, A = E.detail.values || [];
      if (S) {
        if (A.length === 0)
          delete w._filters[S];
        else {
          const C = [];
          for (let T = 0; T < A.length; T++)
            C.push(A[T].toLowerCase());
          w._filters[S] = C;
        }
        w._applyFilterAndSort(), w._vStart = -1, w._vEnd = -1, w._render(), w._updateFooter(), L(a, "ln-list:filter", {
          term: w._searchTerm,
          matched: w._filteredData.length,
          total: w._data.length
        });
      }
    }, a.addEventListener("ln-filter:change", this._onFilterChange), this._onSort = function(E) {
      if (!E.detail || E.detail.field == null) return;
      E.preventDefault();
      const S = E.detail.direction === "none" ? null : E.detail.direction;
      w._sortField = S === null ? null : E.detail.field, w._sortDir = S, w._applyFilterAndSort(), w._vStart = -1, w._vEnd = -1, w._render(), w._updateFooter(), L(a, "ln-list:sorted", {
        field: w._sortField,
        direction: E.detail && E.detail.direction,
        matched: w._filteredData.length,
        total: w._data.length
      });
    }, a.addEventListener("ln-sort:change", this._onSort)), this;
  }
  y.prototype._parseChildren = function() {
    const a = Array.from(this.tbody.children).filter((w) => !w.classList.contains("ln-list__spacer"));
    this._data = [], a.length > 0 && (this._itemHeight = r(a[0]) || 50);
    for (let w = 0; w < a.length; w++) {
      const E = a[w], S = E.getAttribute("data-ln-item-id") || E.getAttribute("id"), A = E.textContent.trim().toLowerCase();
      let C = null;
      if (this.isDataDriven) {
        C = {}, S != null && (C.id = S);
        const I = E.querySelectorAll("[data-ln-list-field]");
        for (let q = 0; q < I.length; q++) {
          const D = I[q], N = D.getAttribute("data-ln-list-field");
          N && (C[N] = yt(D));
        }
      }
      const T = {}, x = E.querySelectorAll("[data-ln-list-field], [data-ln-field]");
      for (let I = 0; I < x.length; I++) {
        const q = x[I], D = q.getAttribute("data-ln-list-field") || q.getAttribute("data-ln-field");
        D && (T[D] = yt(q));
      }
      for (let I = 0; I < E.attributes.length; I++) {
        const q = E.attributes[I];
        if (q.name.startsWith("data-") && !q.name.startsWith("data-ln-")) {
          const D = q.name.slice(5);
          D && (T[D] = q.value);
        }
      }
      this._data.push({
        html: E.outerHTML,
        id: S,
        searchText: A,
        fields: T,
        ...C || {}
      });
    }
    this._filteredData = this._data.slice(), this._data.length > 0 && (this._hasInitialSeed = !0), this.isDataDriven && (this._lastTotal = this._data.length, this._lastFiltered = this._data.length, this.totalCount = this._data.length, this.visibleCount = this._data.length, this._updateFooter()), this._render(), L(this.dom, "ln-list:ready", {
      total: this._data.length
    });
  }, y.prototype._applyFilterAndSort = function() {
    if (this.isDataDriven)
      this._filteredData = this._data ? this._data.slice() : [], this.visibleCount = this.isDataDriven && this._lastFiltered != null ? this._lastFiltered : this._filteredData.length;
    else {
      const a = this._searchTerm, w = a ? a.split(/\s+/).filter(Boolean) : [], E = this._filters || {}, S = Object.keys(E).length > 0;
      if (w.length === 0 && !S ? this._filteredData = this._data.slice() : this._filteredData = this._data.filter(function(A) {
        if (w.length > 0 && !w.every(function(T) {
          return A.searchText && A.searchText.indexOf(T) !== -1;
        }))
          return !1;
        if (S)
          for (const C in E) {
            const T = E[C];
            if (T && T.length > 0) {
              const x = A.fields && A.fields[C] !== void 0 ? A.fields[C] : A[C] !== void 0 ? A[C] : null, I = x != null ? String(x).toLowerCase() : "";
              if (T.indexOf(I) === -1) return !1;
            }
          }
        return !0;
      }), this._sortField && this._sortDir) {
        const A = this._sortField, C = this._sortDir === "desc" ? -1 : 1, T = typeof Intl < "u" ? new Intl.Collator(J(this.dom), { sensitivity: "base" }) : null, x = this._filteredData.map(function(q) {
          return q.fields && q.fields[A] !== void 0 ? q.fields[A] : q[A];
        }), I = ge(x);
        this._filteredData.sort(function(q, D) {
          const N = q.fields && q.fields[A] !== void 0 ? q.fields[A] : q[A], F = D.fields && D.fields[A] !== void 0 ? D.fields[A] : D[A];
          return _e(N, F, I, T) * C;
        });
      }
    }
  }, y.prototype._render = function() {
    if (this.tbody)
      if (this.isDataDriven) {
        if (this._windowed) {
          this._renderWindowed();
          return;
        }
        const a = this._lastTotal, w = this.visibleCount;
        if (a === 0 || this._filteredData.length === 0 || w === 0) {
          this._disableVirtualScroll(), this._showEmptyState();
          return;
        }
        this._filteredData.length > 200 ? (this._enableVirtualScroll(), this._renderVirtual()) : (this._disableVirtualScroll(), this._renderAll());
      } else {
        const a = this._filteredData.length;
        a === 0 && (this._searchTerm || Object.keys(this._filters || {}).length > 0) ? (this._disableVirtualScroll(), this._showEmptyState()) : a > 200 ? (this._enableVirtualScroll(), this._renderVirtual()) : (this._disableVirtualScroll(), this._renderAll());
      }
  }, y.prototype._renderAll = function() {
    if (this.isDataDriven) {
      const a = this._filteredData, w = document.createDocumentFragment();
      for (let S = 0; S < a.length; S++) {
        const A = this._buildItem(a[S]);
        A && w.appendChild(A);
      }
      const E = i(this);
      this.tbody.replaceChildren(w), g(E), this._selectable && this._updateSelectAll();
    } else {
      const a = [], w = this._filteredData;
      for (let S = 0; S < w.length; S++) a.push(w[S].html);
      const E = i(this);
      this.tbody.innerHTML = a.join(""), g(E), this._selectable && this._restoreSelection();
    }
  }, y.prototype._readGridLayout = function() {
    const a = getComputedStyle(this.tbody), w = a.gridTemplateColumns;
    let E = 1;
    if (w && w !== "none") {
      const A = w.trim().split(/\s+/).filter(Boolean);
      A.length > 0 && (E = A.length);
    }
    const S = parseFloat(a.rowGap);
    return { columns: E, rowGap: isNaN(S) ? 0 : S };
  }, y.prototype._measureItemHeight = function() {
    if (this._windowed) {
      const a = this._cache.peek(), w = a ? this._buildItem(a) : this._buildPlaceholderItem();
      w && (this.tbody.textContent = "", this.tbody.appendChild(w), this._itemHeight = r(w) || 50, this.tbody.textContent = "");
    } else if (this.isDataDriven) {
      if (this._data.length > 0) {
        const a = this._buildItem(this._data[0]);
        a && (this.tbody.textContent = "", this.tbody.appendChild(a), this._itemHeight = r(a) || 50, this.tbody.textContent = "");
      }
    } else {
      const a = this.tbody.children;
      a.length > 0 && (this._itemHeight = r(a[0]) || 50);
    }
  }, y.prototype._enableVirtualScroll = function() {
    if (this._virtual) return;
    this._virtual = !0, this._vStart = -1, this._vEnd = -1;
    const a = this;
    this._itemHeight || this._measureItemHeight(), this._scrollContainer = s(this.dom);
    const w = this._scrollContainer || window;
    this._scrollHandler = function() {
      a._rafId || (a._rafId = requestAnimationFrame(function() {
        a._rafId = null, a._windowed ? a._renderWindowed() : a._renderVirtual();
      }));
    }, this._resizeRafId = null, this._resizeHandler = function() {
      a._resizeRafId || (a._resizeRafId = requestAnimationFrame(function() {
        a._resizeRafId = null, a._itemHeight = 0, a._measureItemHeight(), a._vStart = -1, a._vEnd = -1, a._windowed ? a._renderWindowed() : a._renderVirtual();
      }));
    }, w.addEventListener("scroll", this._scrollHandler, { passive: !0 }), window.addEventListener("resize", this._resizeHandler, { passive: !0 });
  }, y.prototype._disableVirtualScroll = function() {
    this._virtual && (this._virtual = !1, this._scrollHandler && ((this._scrollContainer || window).removeEventListener("scroll", this._scrollHandler), this._scrollHandler = null), this._resizeHandler && (window.removeEventListener("resize", this._resizeHandler), this._resizeHandler = null), this._resizeRafId && (cancelAnimationFrame(this._resizeRafId), this._resizeRafId = null), this._scrollContainer = null, this._rafId && (cancelAnimationFrame(this._rafId), this._rafId = null), this._vStart = -1, this._vEnd = -1);
  }, y.prototype._renderVirtual = function() {
    const a = this._filteredData, w = a.length, E = this._itemHeight;
    if (!E || !w) return;
    const S = this._scrollContainer;
    let A, C;
    if (S) {
      const nt = this.tbody.getBoundingClientRect(), V = S.getBoundingClientRect(), j = S === this.tbody ? 0 : nt.top - V.top + S.scrollTop;
      A = S.scrollTop - j, C = S.clientHeight;
    } else {
      const V = this.tbody.getBoundingClientRect().top + window.scrollY;
      A = window.scrollY - V, C = window.innerHeight;
    }
    const T = this._readGridLayout(), x = T.columns, I = T.rowGap, q = E + I, D = Math.ceil(w / x);
    let N = Math.max(0, Math.floor(A / q) - 15);
    N = Math.min(N, D);
    const F = Math.ceil(C / q) + 30, H = Math.min(N + F, D), U = Math.min(N * x, w), G = Math.min(H * x, w);
    if (U === this._vStart && G === this._vEnd) return;
    this._vStart = U, this._vEnd = G;
    const Z = N * q, lt = (D - H) * q;
    if (this.isDataDriven) {
      const nt = document.createDocumentFragment();
      if (Z > 0) {
        const j = document.createElement(this.isUl ? "li" : "div");
        j.className = "ln-list__spacer", j.setAttribute("aria-hidden", "true"), j.style.height = Z + "px", nt.appendChild(j);
      }
      for (let j = U; j < G; j++) {
        const St = this._buildItem(a[j]);
        St && nt.appendChild(St);
      }
      if (lt > 0) {
        const j = document.createElement(this.isUl ? "li" : "div");
        j.className = "ln-list__spacer", j.setAttribute("aria-hidden", "true"), j.style.height = lt + "px", nt.appendChild(j);
      }
      const V = i(this);
      this.tbody.replaceChildren(nt), g(V), this._selectable && this._updateSelectAll();
    } else {
      let nt = "";
      Z > 0 && (nt += `<${this.isUl ? "li" : "div"} class="ln-list__spacer" aria-hidden="true" style="height:${Z}px"></${this.isUl ? "li" : "div"}>`);
      for (let j = U; j < G; j++)
        nt += a[j].html;
      lt > 0 && (nt += `<${this.isUl ? "li" : "div"} class="ln-list__spacer" aria-hidden="true" style="height:${lt}px"></${this.isUl ? "li" : "div"}>`);
      const V = i(this);
      this.tbody.innerHTML = nt, g(V), this._selectable && this._restoreSelection();
    }
  }, y.prototype._buildPlaceholderItem = function() {
    const a = document.createElement(this.isUl ? "li" : "div");
    return a.className = "ln-list__placeholder", a.setAttribute("aria-hidden", "true"), a.style.height = this._itemHeight + "px", a;
  }, y.prototype._renderWindowed = function() {
    if (this.isLoaded && this._cache.logicalTotal === 0) {
      this._disableVirtualScroll(), this._showEmptyState();
      return;
    }
    this._virtual || this._enableVirtualScroll();
    const a = this._itemHeight;
    if (!a) return;
    const w = this._scrollContainer;
    let E, S;
    if (w) {
      const V = this.tbody.getBoundingClientRect(), j = w.getBoundingClientRect(), St = w === this.tbody ? 0 : V.top - j.top + w.scrollTop;
      E = w.scrollTop - St, S = w.clientHeight;
    } else {
      const j = this.tbody.getBoundingClientRect().top + window.scrollY;
      E = window.scrollY - j, S = window.innerHeight;
    }
    const A = this._readGridLayout(), C = A.columns, T = A.rowGap, x = a + T, I = this._cache.logicalTotal, q = Math.ceil(I / C);
    let D = Math.max(0, Math.floor(E / x) - 15);
    D = Math.min(D, q);
    const N = Math.ceil(S / x) + 30, F = Math.min(D + N, q), H = Math.min(D * C, I), U = Math.min(F * C, I), G = D * x, Z = (q - F) * x, lt = document.createDocumentFragment();
    if (G > 0) {
      const V = document.createElement(this.isUl ? "li" : "div");
      V.className = "ln-list__spacer", V.setAttribute("aria-hidden", "true"), V.style.height = G + "px", lt.appendChild(V);
    }
    for (let V = H; V < U; V++)
      if (this._cache.has(V)) {
        const j = this._buildItem(this._cache.get(V));
        j && lt.appendChild(j);
      } else
        lt.appendChild(this._buildPlaceholderItem());
    if (Z > 0) {
      const V = document.createElement(this.isUl ? "li" : "div");
      V.className = "ln-list__spacer", V.setAttribute("aria-hidden", "true"), V.style.height = Z + "px", lt.appendChild(V);
    }
    const nt = i(this);
    this.tbody.replaceChildren(lt), g(nt), this._vStart = H, this._vEnd = U, this._cache.ensure(H, U);
  }, y.prototype._showEmptyState = function() {
    let a = null;
    if (this.isDataDriven) {
      const w = this._lastTotal != null ? this._lastTotal : this._data.length, S = this.visibleCount === 0 && w > 0, A = S ? this.name + "-empty-filtered" : this.name + "-empty";
      if (a = et(this.dom, A, "ln-list"), !a) {
        const C = this.dom.querySelector("template[data-ln-empty], template[data-ln-list-empty]");
        if (C) {
          const T = S ? "search" : "initial", x = C.content.querySelector(`[data-ln-empty-when="${T}"]`) || C.content.firstElementChild;
          x && (a = document.importNode(x, !0));
        }
      }
    } else {
      const w = this.dom.querySelector(`template[${n}]`);
      if (w) {
        const E = w.content.firstElementChild;
        E && (a = document.importNode(E, !0));
      }
    }
    if (a)
      if (a.tagName === "LI" || a.tagName === "TR")
        this.tbody.replaceChildren(a);
      else {
        const w = document.createElement(this.isUl ? "li" : "div");
        w.appendChild(a), this.tbody.replaceChildren(w);
      }
    else
      this.tbody.replaceChildren();
    L(this.dom, "ln-list:empty", {
      term: this.isDataDriven ? this.currentSearch || "" : this._searchTerm,
      total: this.isDataDriven ? this._lastTotal != null ? this._lastTotal : this._data.length : this._data.length
    });
  }, y.prototype._buildItem = function(a) {
    let w = et(this.dom, this.name + "-row", "ln-list");
    if (!w) {
      const S = this.dom.querySelector("template[data-ln-item]");
      S && (w = document.importNode(S.content, !0));
    }
    let E = w ? w.querySelector("[data-ln-item]") || w.firstElementChild : null;
    if (E)
      Jt(E, a), dt(E, a);
    else if (a && a.html) {
      const S = document.createElement(this.isUl ? "ul" : "div");
      S.innerHTML = a.html, E = S.firstElementChild;
    } else if (E = document.createElement(this.isUl ? "li" : "div"), E.setAttribute("data-ln-item", ""), a && typeof a == "object") {
      for (const S in a)
        if (S !== "html" && a[S] != null) {
          const A = document.createElement("span");
          A.setAttribute("data-ln-field", S), A.textContent = String(a[S]), E.appendChild(A);
        }
    }
    if (E._lnRecord = a, a && a.id != null && (E.setAttribute("data-ln-item-id", a.id), this._selectable && this.selectedIds.has(String(a.id)))) {
      E.classList.add("ln-item-selected");
      const S = E.querySelector("[data-ln-item-select]");
      S && (S.checked = !0);
    }
    return E;
  }, y.prototype._restoreSelection = function() {
    if (!this.tbody) return;
    const a = this.tbody.querySelectorAll("[data-ln-item]");
    for (let w = 0; w < a.length; w++) {
      const E = a[w].getAttribute("data-ln-item-id"), S = E != null && this.selectedIds.has(String(E));
      a[w].classList.toggle("ln-item-selected", S);
      const A = a[w].querySelector("[data-ln-item-select]");
      A && (A.checked = S);
    }
    this._updateSelectAll();
  }, y.prototype._enableSelection = function() {
    if (this._selectableActive) return;
    this._selectableActive = !0;
    const a = this;
    this._onSelectionChange = function(w) {
      const E = w.target.closest("[data-ln-item-select]");
      if (!E) return;
      const S = E.closest("[data-ln-item]");
      if (!S) return;
      const A = S.getAttribute("data-ln-item-id");
      A != null && (E.checked ? (a.selectedIds.add(String(A)), S.classList.add("ln-item-selected")) : (a.selectedIds.delete(String(A)), S.classList.remove("ln-item-selected")), a._updateSelectAll(), a._updateFooter(), L(a.dom, "ln-list:select", {
        list: a.name,
        selectedIds: a.selectedIds,
        count: a.selectedIds.size
      }));
    }, this.tbody.addEventListener("change", this._onSelectionChange), this._selectAllCheckbox = this.dom.querySelector("[data-ln-list-select-all]"), this._selectAllCheckbox && (this._onSelectAll = function() {
      const w = a._selectAllCheckbox.checked, E = a.tbody.querySelectorAll("[data-ln-item]");
      for (let S = 0; S < E.length; S++) {
        const A = E[S], C = A.getAttribute("data-ln-item-id"), T = A.querySelector("[data-ln-item-select]");
        C != null && (w ? (a.selectedIds.add(String(C)), A.classList.add("ln-item-selected")) : (a.selectedIds.delete(String(C)), A.classList.remove("ln-item-selected")), T && (T.checked = w));
      }
      L(a.dom, "ln-list:select-all", { list: a.name, selected: w }), L(a.dom, "ln-list:select", {
        list: a.name,
        selectedIds: a.selectedIds,
        count: a.selectedIds.size
      }), a._updateFooter();
    }, this._selectAllCheckbox.addEventListener("change", this._onSelectAll));
  }, y.prototype._updateSelectAll = function() {
    if (!this._selectAllCheckbox) return;
    const a = this.tbody.querySelectorAll("[data-ln-item]");
    let w = a.length > 0;
    for (let E = 0; E < a.length; E++) {
      const S = a[E].getAttribute("data-ln-item-id");
      if (S != null && !this.selectedIds.has(String(S))) {
        w = !1;
        break;
      }
    }
    this._selectAllCheckbox.checked = w;
  }, y.prototype._requestData = function() {
    if (this._windowed) {
      this.dom.classList.add("ln-list--loading"), this._cache.invalidate({
        sort: this.currentSort,
        filters: this.currentFilters,
        search: this.currentSearch
      });
      return;
    }
    On(this, "ln-list:request-data", "list");
  }, y.prototype._enterWindowedMode = function() {
    const a = this, w = this.dom, E = parseInt(w.getAttribute("data-ln-list-window"), 10), S = parseInt(w.getAttribute("data-ln-list-window-page"), 10), A = parseInt(w.getAttribute("data-ln-list-window-threshold"), 10);
    this._onCacheChange = function() {
      !a._windowed || !a._cache || (a.totalCount = a._cache.grandTotal, a.visibleCount = a._cache.logicalTotal, a._lastTotal = a._cache.grandTotal, a.isLoaded = !0, a._vStart = -1, a._vEnd = -1, a._render(), a._updateFooter(), L(w, "ln-list:rendered", {
        list: a.name,
        total: a.totalCount,
        visible: a.visibleCount
      }));
    }, this._renderBatch = Ut(this._onCacheChange), this._cache = Jn({
      windowSize: E > 0 ? E : 1e3,
      pageSize: S > 0 ? S : 200,
      threshold: A >= 0 ? A : 25,
      fetchDebounce: 120,
      requestPage: function(C, T, x) {
        L(w, "ln-list:request-data", {
          list: a.name,
          sort: C.sort,
          filters: C.filters,
          search: C.search,
          offset: T,
          limit: x,
          queryGen: a._cache.queryGen
        });
      },
      onChange: this._renderBatch
    }), this._windowed = !0, this._selectable && this._selectAllCheckbox && this._selectAllCheckbox.classList.add("hidden");
  }, y.prototype._kickWindowInitial = function() {
    if (this._data.length > 0) {
      const a = parseInt(this.dom.getAttribute("data-ln-list-count"), 10), w = a > 0 ? a : this._data.length;
      this._cache.ingest({
        data: this._data,
        offset: 0,
        total: w,
        filtered: w
      });
    } else
      this.dom.classList.add("ln-list--loading"), this._cache.requestInitial({
        sort: this.currentSort,
        filters: this.currentFilters,
        search: this.currentSearch
      });
  }, y.prototype._exitWindowedMode = function() {
    this._disableVirtualScroll(), this._cache && this._cache.destroy(), this._cache = null, this._windowed = !1, this._renderBatch = null, this._onCacheChange = null, this._selectAllCheckbox && this._selectAllCheckbox.classList.remove("hidden"), this._itemHeight = 0, this._vStart = -1, this._vEnd = -1, this._data = [], this._filteredData = [], this.dom.classList.add("ln-list--loading"), this._requestData();
  }, y.prototype._updateFooter = function() {
    let a = 0, w = 0;
    this.isDataDriven ? (a = this._lastTotal != null ? this._lastTotal : this._data.length, w = this.visibleCount) : (a = this._data.length, w = this._filteredData.length);
    const E = w < a;
    if (this._totalSpan && (this._totalSpan.textContent = o(a, this.dom)), this._filteredSpan && (this._filteredSpan.textContent = E ? o(w, this.dom) : ""), this._filteredWrap && this._filteredWrap.classList.toggle("hidden", !E), this._selectedSpan) {
      const S = this.selectedIds ? this.selectedIds.size : 0;
      this._selectedSpan.textContent = S > 0 ? o(S, this.dom) : "", this._selectedWrap && this._selectedWrap.classList.toggle("hidden", S === 0);
    }
  }, y.prototype.destroy = function() {
    this.dom[e] && (this._disableVirtualScroll(), this.dom.removeEventListener("ln-list:set-search", this._onSetSearch), this.dom.removeEventListener("ln-search:change", this._onSearchChange), this.dom.removeEventListener("ln-list:request-clear-filters", this._onRequestClearFilters), this.isDataDriven ? (this._cache && this._cache.destroy(), this.dom.removeEventListener("ln-list:set-data", this._onSetData), this.dom.removeEventListener("ln-list:set-loading", this._onSetLoading), this.dom.removeEventListener("ln-list:page-failed", this._onPageFailed), this.dom.removeEventListener("ln-list:request-revalidate", this._onRequestRevalidate), this.dom.removeEventListener("ln-list:request-invalidate", this._onRequestInvalidate), this.dom.removeEventListener("ln-sort:change", this._onSort), this.tbody && (this.tbody.removeEventListener("click", this._onItemClick), this.tbody.removeEventListener("click", this._onItemAction))) : (this._emptyObserver && (this._emptyObserver.disconnect(), this._emptyObserver = null), this._onFilterChange && this.dom.removeEventListener("ln-filter:change", this._onFilterChange), this._onSort && this.dom.removeEventListener("ln-sort:change", this._onSort)), this._onSelectionChange && this.tbody && this.tbody.removeEventListener("change", this._onSelectionChange), this._selectAllCheckbox && this._onSelectAll && this._selectAllCheckbox.removeEventListener("change", this._onSelectAll), this._data = [], this._filteredData = [], delete this.dom[e]);
  }, B(t, e, y, "ln-list", {
    attributes: b
  });
})();
(function() {
  const t = "data-ln-circular-progress", e = "lnCircularProgress";
  if (window[e] !== void 0) return;
  function n(b) {
    const f = b[e];
    f && v.call(f);
  }
  const d = {
    "data-ln-circular-progress": { type: "float", fallback: 0, min: 0, effect: n, description: "Current circular progress value" },
    "data-ln-circular-progress-max": { type: "float", fallback: 100, min: 0, effect: n, description: "Maximum circular progress scale value" },
    "data-ln-circular-progress-label": { type: "string", effect: n, description: "Text label format or template inside circular progress" }
  }, p = "http://www.w3.org/2000/svg", m = 36, c = 16, u = 2 * Math.PI * c;
  function h(b) {
    return this.dom = b, this.svg = null, this.trackCircle = null, this.progressCircle = null, this.labelEl = null, _.call(this), v.call(this), this;
  }
  h.prototype.destroy = function() {
    this.dom[e] && (this.svg && this.svg.remove(), this.labelEl && this.labelEl.remove(), delete this.dom[e]);
  };
  function l(b, f) {
    const o = document.createElementNS(p, b);
    for (const [s, i] of Object.entries(f))
      o.setAttribute(s, i);
    return o;
  }
  function _() {
    this.svg = l("svg", {
      viewBox: "0 0 " + m + " " + m,
      width: m,
      height: m
    }), this.svg.classList.add("ln-circular-progress__svg"), this.trackCircle = l("circle", {
      cx: m / 2,
      cy: m / 2,
      r: c,
      fill: "none",
      "stroke-width": "3"
    }), this.trackCircle.classList.add("ln-circular-progress__track"), this.progressCircle = l("circle", {
      cx: m / 2,
      cy: m / 2,
      r: c,
      fill: "none",
      "stroke-width": "3",
      "stroke-linecap": "round",
      "stroke-dasharray": u,
      "stroke-dashoffset": u,
      transform: "rotate(-90 " + m / 2 + " " + m / 2 + ")"
    }), this.progressCircle.classList.add("ln-circular-progress__fill"), this.svg.appendChild(this.trackCircle), this.svg.appendChild(this.progressCircle), this.labelEl = document.createElement("strong"), this.labelEl.classList.add("ln-circular-progress__label"), this.dom.appendChild(this.svg), this.dom.appendChild(this.labelEl);
  }
  function v() {
    const b = this.dom.getAttribute("data-ln-circular-progress"), f = this.dom.getAttribute("data-ln-circular-progress-max"), o = oi(b, f || 100), s = u - o.percentage / 100 * u;
    this.progressCircle.setAttribute("stroke-dashoffset", s);
    const i = this.dom.getAttribute("data-ln-circular-progress-label"), g = i !== null ? i : Math.round(o.percentage) + "%";
    this.labelEl.textContent = g, this.dom.setAttribute("role", "progressbar"), this.dom.setAttribute("aria-valuemin", String(o.min)), this.dom.setAttribute("aria-valuemax", String(o.max)), this.dom.setAttribute("aria-valuenow", String(o.clampedValue)), this.dom.setAttribute("aria-valuetext", g), L(this.dom, "ln-circular-progress:change", {
      target: this.dom,
      value: o.value,
      max: o.max,
      percentage: o.percentage
    });
  }
  B(t, e, h, "ln-circular-progress", {
    attributes: d
  });
})();
(function() {
  const t = "data-ln-sortable", e = "lnSortable", n = "data-ln-sortable-handle";
  if (window[e] !== void 0) return;
  const d = {
    "data-ln-sortable": { effect: m, type: "enum", values: ["enabled", "disabled"], fallback: "enabled", description: "Enables drag-and-drop item reordering or disables when set to disabled" },
    "data-ln-sortable-handle": { type: "marker", description: "Designates an element as the drag handle for its parent sortable item" }
  };
  function p(c) {
    this.dom = c, this.isEnabled = c.getAttribute(t) !== "disabled", this._dragging = null, c.setAttribute("aria-roledescription", "sortable list");
    const u = this;
    return this._onPointerDown = function(h) {
      u.isEnabled && u._handlePointerDown(h);
    }, c.addEventListener("pointerdown", this._onPointerDown), this._onHandleClick = function(h) {
      const l = h.target.closest("[" + n + "]");
      !l || !c.contains(l) || (h.preventDefault(), h.stopPropagation());
    }, c.addEventListener("click", this._onHandleClick, !0), this;
  }
  p.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("pointerdown", this._onPointerDown), this.dom.removeEventListener("click", this._onHandleClick, !0), delete this.dom[e]);
  }, p.prototype._handlePointerDown = function(c) {
    let u = c.target.closest("[" + n + "]"), h;
    if (u) {
      for (h = u; h && h.parentElement !== this.dom; )
        h = h.parentElement;
      if (!h || h.parentElement !== this.dom) return;
    } else {
      if (this.dom.querySelector("[" + n + "]")) return;
      for (h = c.target; h && h.parentElement !== this.dom; )
        h = h.parentElement;
      if (!h || h.parentElement !== this.dom) return;
      u = h;
    }
    const _ = Array.from(this.dom.children).indexOf(h);
    if (W(this.dom, "ln-sortable:before-drag", {
      item: h,
      index: _
    }).defaultPrevented) return;
    c.preventDefault(), c.stopPropagation(), c.stopImmediatePropagation(), u.setPointerCapture(c.pointerId), this._dragging = h, h.classList.add("ln-sortable--dragging"), h.setAttribute("aria-grabbed", "true"), this.dom.classList.add("ln-sortable--active"), L(this.dom, "ln-sortable:drag-start", {
      item: h,
      index: _
    });
    const b = this;
    let f = null, o = null;
    const s = function(g) {
      o = g, !f && (f = requestAnimationFrame(function() {
        f = null, o && b._handlePointerMove(o);
      }));
    }, i = function(g) {
      f && (cancelAnimationFrame(f), f = null), b._handlePointerEnd(g), u.removeEventListener("pointermove", s), u.removeEventListener("pointerup", i), u.removeEventListener("pointercancel", i);
    };
    u.addEventListener("pointermove", s), u.addEventListener("pointerup", i), u.addEventListener("pointercancel", i);
  }, p.prototype._handlePointerMove = function(c) {
    if (!this._dragging) return;
    c && (c.preventDefault(), c.stopPropagation(), c.stopImmediatePropagation());
    const u = Array.from(this.dom.children), h = this._dragging;
    let l = null, _ = null;
    for (let v = 0; v < u.length; v++) {
      const b = u[v];
      if (b === h) continue;
      const f = b.getBoundingClientRect(), o = f.top + f.height / 2;
      if (c.clientY >= f.top && c.clientY < o) {
        l = b, _ = "before";
        break;
      } else if (c.clientY >= o && c.clientY <= f.bottom) {
        l = b, _ = "after";
        break;
      }
    }
    if (!(this._lastDropTarget === l && this._lastDropPos === _)) {
      this._lastDropTarget && this._lastDropTarget !== l && this._lastDropTarget.classList.remove("ln-sortable--drop-before", "ln-sortable--drop-after"), this._lastDropTarget = l, this._lastDropPos = _;
      for (let v = 0; v < u.length; v++) {
        const b = u[v];
        b !== l && (b.classList.contains("ln-sortable--drop-before") && b.classList.remove("ln-sortable--drop-before"), b.classList.contains("ln-sortable--drop-after") && b.classList.remove("ln-sortable--drop-after"));
      }
      if (l) {
        const v = _ === "before" ? "ln-sortable--drop-before" : "ln-sortable--drop-after", b = _ === "before" ? "ln-sortable--drop-after" : "ln-sortable--drop-before";
        l.classList.contains(b) && l.classList.remove(b), l.classList.contains(v) || l.classList.add(v);
      }
    }
  }, p.prototype._handlePointerEnd = function(c) {
    if (!this._dragging) return;
    c && (c.preventDefault(), c.stopPropagation(), c.stopImmediatePropagation());
    const u = this._dragging, h = Array.from(this.dom.children), l = h.indexOf(u);
    let _ = null, v = null;
    for (const b of h) {
      if (b.classList.contains("ln-sortable--drop-before")) {
        _ = b, v = "before";
        break;
      }
      if (b.classList.contains("ln-sortable--drop-after")) {
        _ = b, v = "after";
        break;
      }
    }
    this._lastDropTarget = null, this._lastDropPos = null;
    for (const b of h)
      b.classList.remove("ln-sortable--drop-before", "ln-sortable--drop-after");
    if (u.classList.remove("ln-sortable--dragging"), u.removeAttribute("aria-grabbed"), this.dom.classList.remove("ln-sortable--active"), _ && _ !== u) {
      v === "before" ? this.dom.insertBefore(u, _) : this.dom.insertBefore(u, _.nextElementSibling);
      const f = Array.from(this.dom.children).indexOf(u);
      L(this.dom, "ln-sortable:reordered", {
        item: u,
        oldIndex: l,
        newIndex: f
      });
    }
    this._dragging = null;
  };
  function m(c) {
    const u = c[e];
    if (!u) return;
    const h = c.getAttribute(t) !== "disabled";
    h !== u.isEnabled && (u.isEnabled = h, L(c, h ? "ln-sortable:enabled" : "ln-sortable:disabled", { target: c }));
  }
  B(t, e, p, "ln-sortable", {
    attributes: d
  });
})();
(function() {
  const t = "data-ln-picklist", e = "lnPicklist", n = "data-ln-picklist-list", d = "data-ln-picklist-max";
  if (window[e] !== void 0) return;
  const p = {
    "data-ln-picklist": { type: "enum", values: ["enabled", "disabled"], fallback: "enabled", effect: u, description: "Controls enabled/disabled state of the dual-list picklist" },
    "data-ln-picklist-max": { type: "integer", fallback: 1 / 0, min: 1, effect: h, description: "Maximum selectable items in the selected list" },
    "data-ln-picklist-list": { type: "enum", values: ["available", "selected"], description: "Role marker for available or selected picklist columns" }
  };
  function m(l) {
    if (this.dom = l, this.isEnabled = l.getAttribute(t) !== "disabled", this.max = c(l), this.available = l.querySelector("[" + n + '="available"]'), this.selected = l.querySelector("[" + n + '="selected"]'), !this.available || !this.selected)
      return console.warn("[ln-picklist] requires both [" + n + '="available"] and [' + n + '="selected"]', l), this;
    this._onChange = this._onChange.bind(this), l.addEventListener("change", this._onChange), this._initial = [];
    for (const _ of [this.available, this.selected])
      for (const v of _.children)
        this._initial.push(v);
    return this.sync(), this._form = l.closest("form"), this._form && (this._onFormReset = this._onFormReset.bind(this), this._form.addEventListener("reset", this._onFormReset)), this;
  }
  m.prototype.destroy = function() {
    this.dom[e] && (this._destroyed = !0, this._onChange && this.dom.removeEventListener("change", this._onChange), this._form && this._form.removeEventListener("reset", this._onFormReset), delete this.dom[e]);
  }, m.prototype.enable = function() {
    this.dom.setAttribute(t, "");
  }, m.prototype.disable = function() {
    this.dom.setAttribute(t, "disabled");
  }, m.prototype.sync = function() {
    if (!this.available || !this.selected) return;
    const l = Array.from(this.available.children).concat(Array.from(this.selected.children));
    for (let v = 0; v < l.length; v++)
      this._initial.includes(l[v]) || this._initial.push(l[v]);
    let _ = 0;
    for (let v = 0; v < this._initial.length; v++) {
      const b = this._initial[v];
      if (!b.isConnected) continue;
      const f = b.querySelector('input[type="checkbox"]');
      if (!f) continue;
      let o;
      f.checked ? this.max === null || _ < this.max ? (o = this.selected, _++) : (f.checked = !1, o = this.available) : o = this.available, o.appendChild(b);
    }
  }, m.prototype._onFormReset = function(l) {
    const _ = this;
    setTimeout(function() {
      _._destroyed || l.defaultPrevented || _.sync();
    }, 0);
  }, m.prototype._onChange = function(l) {
    const _ = l.target.closest('input[type="checkbox"]');
    if (!_) return;
    const v = _.closest("li");
    if (!v) return;
    const b = v.parentElement;
    if (b !== this.available && b !== this.selected) return;
    if (!this.isEnabled) {
      _.checked = !_.checked;
      return;
    }
    const f = _.checked ? this.selected : this.available;
    if (b === f) return;
    if (f === this.selected && this.max !== null && this.selected.children.length >= this.max) {
      _.checked = !_.checked, L(this.dom, "ln-picklist:max-reached", {
        max: this.max,
        item: v,
        checkbox: _,
        count: this.selected.children.length
      });
      return;
    }
    const o = { item: v, from: b, to: f, checkbox: _ };
    if (W(this.dom, "ln-picklist:before-move", o).defaultPrevented) {
      _.checked = !_.checked;
      return;
    }
    const s = document.activeElement === _;
    f.appendChild(v), s && _.focus(), L(this.dom, "ln-picklist:move", o);
  };
  function c(l) {
    const _ = l.getAttribute(d);
    if (_ === null || _ === "") return null;
    const v = parseInt(_, 10);
    return isNaN(v) || v < 0 ? null : v;
  }
  function u(l) {
    const _ = l[e];
    if (!_) return;
    const v = l.getAttribute(t) !== "disabled";
    v !== _.isEnabled && (_.isEnabled = v, L(l, v ? "ln-picklist:enabled" : "ln-picklist:disabled", { target: l }));
  }
  function h(l) {
    const _ = l[e];
    _ && (_.max = c(l));
  }
  B(t, e, m, "ln-picklist", {
    attributes: p
  });
})();
(function() {
  const t = "data-ln-confirm", e = "lnConfirm", n = "data-ln-confirm-state", d = "data-ln-confirm-announcer";
  if (window[e] !== void 0) return;
  function m(v, b, f) {
    return v.getAttribute(b) || f;
  }
  function c(v, b, f) {
    const o = parseFloat(v.getAttribute(b));
    return isNaN(o) || o <= 0 ? f : o;
  }
  function u(v) {
    const b = document.createElement("span");
    return b.setAttribute(d, ""), b.setAttribute("role", "alert"), b.textContent = v, b;
  }
  const h = {
    "data-ln-confirm": { prop: "confirmText", type: "string", read: m, fallback: "Confirm?", description: "Prompt text or confirmation action trigger" },
    "data-ln-confirm-timeout": { prop: "timeout", type: "float", read: c, fallback: 3, min: 0.1, description: "Confirmation timeout in seconds before reverting" },
    "data-ln-confirm-state": { prop: "confirming", type: "enum", values: ["confirming"], read: (v, b) => v.getAttribute(b) === "confirming", description: 'Active confirmation state marker on button ("confirming")' }
  }, l = Y(h);
  function _(v) {
    this.dom = v, X(this, v, l), this.revertTimer = null, this._submitted = !1, this.idleEl = v.querySelector("[data-ln-confirm-idle]"), this.activeEl = v.querySelector("[data-ln-confirm-active]"), this.isTwoElementMode = !!(this.idleEl || this.activeEl), this.originalText = this.isTwoElementMode ? "" : v.textContent.trim();
    const b = this;
    return this._onClick = function(f) {
      if (!xt(f))
        if (!b.confirming)
          f.preventDefault(), f.stopImmediatePropagation(), b._enterConfirm();
        else {
          if (b._submitted) return;
          b._submitted = !0, b._reset();
        }
    }, v.addEventListener("click", this._onClick), this;
  }
  _.prototype._enterConfirm = function() {
    if (this.dom.setAttribute(n, "confirming"), this.originalAriaLabel = this.dom.getAttribute("aria-label"), this.originalAriaLive = this.dom.getAttribute("aria-live"), this.isTwoElementMode) {
      this.idleEl && this.idleEl.setAttribute("hidden", "true"), this.activeEl && this.activeEl.removeAttribute("hidden");
      const v = this.activeEl ? this.activeEl.textContent.trim() : "";
      v && (this.dom.setAttribute("aria-label", v), this.dom.setAttribute("aria-live", "polite"));
    } else {
      const v = this.dom.querySelector("svg.ln-icon use");
      v && this.originalText === "" ? (this.isIconButton = !0, this.originalIconHref = v.getAttribute("href"), v.setAttribute("href", "#ln-icon-check"), this.dom.setAttribute("aria-label", this.confirmText), this.dom.appendChild(u(this.confirmText))) : this.dom.textContent = this.confirmText;
    }
    this._startTimer(), L(this.dom, "ln-confirm:waiting", { target: this.dom });
  }, _.prototype._startTimer = function() {
    this.revertTimer && clearTimeout(this.revertTimer);
    const v = this, b = this.timeout * 1e3;
    this.revertTimer = setTimeout(function() {
      v._reset();
    }, b);
  }, _.prototype._reset = function() {
    if (this._submitted = !1, this.dom.removeAttribute(n), this.isTwoElementMode)
      this.idleEl && this.idleEl.removeAttribute("hidden"), this.activeEl && this.activeEl.setAttribute("hidden", "true");
    else if (this.isIconButton) {
      const v = this.dom.querySelector("svg.ln-icon use");
      v && this.originalIconHref && v.setAttribute("href", this.originalIconHref);
      const b = this.dom.querySelector("[" + d + "]");
      b && b.remove(), this.isIconButton = !1, this.originalIconHref = null;
    } else
      this.dom.textContent = this.originalText;
    this.originalAriaLabel !== null && this.originalAriaLabel !== void 0 ? this.dom.setAttribute("aria-label", this.originalAriaLabel) : this.dom.removeAttribute("aria-label"), this.originalAriaLabel = null, this.originalAriaLive !== null && this.originalAriaLive !== void 0 ? this.dom.setAttribute("aria-live", this.originalAriaLive) : this.dom.removeAttribute("aria-live"), this.originalAriaLive = null, this.revertTimer && (clearTimeout(this.revertTimer), this.revertTimer = null);
  }, _.prototype.destroy = function() {
    this.dom[e] && (this.confirming && this._reset(), this.dom.removeEventListener("click", this._onClick), delete this.dom[e]);
  }, B(t, e, _, "ln-confirm", {
    attributes: h
  });
})();
function Tn(t) {
  return typeof t == "string" && (t.indexOf("{index}") !== -1 || t.indexOf("{index1}") !== -1);
}
function re(t, e) {
  if (typeof t != "string") return "";
  const n = Math.max(0, Math.floor(Number(e) || 0));
  return t.replaceAll("{index1}", String(n + 1)).replaceAll("{index}", String(n));
}
function jr(t, e) {
  const n = typeof t == "number" && Number.isFinite(t) && t >= 0 ? Math.floor(t) : 0;
  let d = typeof e == "number" && Number.isFinite(e) && e >= 1 ? Math.floor(e) : 1 / 0;
  return Number.isFinite(d) && d < n && (d = n), { min: n, max: d };
}
function kn(t, e) {
  return t < e;
}
function Ln(t, e) {
  return t > e;
}
function Wr(t, e = 0) {
  let n = -1;
  if (Array.isArray(t)) {
    const p = /\[(\d+)\]/g;
    for (let m = 0; m < t.length; m++) {
      const c = t[m];
      if (typeof c != "string") continue;
      p.lastIndex = 0;
      let u;
      for (; (u = p.exec(c)) !== null; ) {
        const h = parseInt(u[1], 10);
        h > n && (n = h);
      }
    }
  }
  const d = Math.max(0, Math.floor(Number(e) || 0));
  return n >= 0 ? Math.max(n + 1, d) : d;
}
function Vr(t) {
  if (Array.isArray(t)) return t;
  if (typeof t == "string" && t.trim() !== "")
    try {
      const e = JSON.parse(t);
      if (Array.isArray(e)) return e;
    } catch {
      return null;
    }
  return null;
}
function $r(t) {
  if (typeof t != "string" || !t) return "";
  const e = t.match(/\[([^\]]*)\]/g);
  if (!e || e.length === 0) return t;
  for (let d = e.length - 1; d >= 0; d--) {
    const p = e[d].slice(1, -1);
    if (p !== "" && !/^\d+$/.test(p))
      return p;
  }
  const n = t.indexOf("[");
  return n > 0 ? t.slice(0, n) : t;
}
function Gr(t, e, n) {
  if (typeof t != "string" || e === n) return t || "";
  const d = "[" + e + "]", p = t.indexOf(d);
  return p === -1 ? t : t.slice(0, p) + "[" + n + "]" + t.slice(p + d.length);
}
(function() {
  const t = "data-ln-repeater", e = "lnRepeater", n = "data-ln-repeater-list", d = "data-ln-repeater-item", p = "data-ln-repeater-add", m = "data-ln-repeater-add-for", c = "data-ln-repeater-remove";
  if (window[e] !== void 0) return;
  const u = {
    "data-ln-repeater": { prop: "templateName", type: "string", fallback: "", description: "Mounts dynamic row repeater on container; optional value names the template and ln-fill array field key" },
    "data-ln-repeater-min": { prop: "_minRaw", type: "integer", fallback: 0, min: 0, effect: v, description: "Minimum number of rows; blocks removal below this count and auto-seeds rows on init when empty" },
    "data-ln-repeater-max": { prop: "_maxRaw", type: "integer", fallback: 1 / 0, min: 1, effect: v, description: "Maximum number of rows allowed; disables add triggers once reached" },
    "data-ln-repeater-reindex": { prop: "reindex", type: "boolean", fallback: !1, description: "When enabled, sequentially re-numbers indexed field attributes after remove or reorder" },
    "data-ln-repeater-list": { type: "marker", description: "List container element (e.g. <ul> or <ol>) where repeated items are appended" },
    "data-ln-repeater-item": { type: "marker", description: "Marks an individual repeated row element inside the repeater list" },
    "data-ln-repeater-add": { type: "trigger", description: "Button trigger inside the repeater root that appends a new row from the template" },
    "data-ln-repeater-add-for": { type: "string", description: "External button trigger referencing a repeater container by element ID" },
    "data-ln-repeater-remove": { type: "trigger", description: "Button trigger inside a repeated row that removes its owning item" }
  }, h = Y(u), l = 'input:not([type="hidden"]):not(:disabled), textarea:not(:disabled), select:not(:disabled)';
  function _(b) {
    this.dom = b, X(this, b, h), this._destroyed = !1, this._attrTemplates = /* @__PURE__ */ new WeakMap(), this._textTemplates = /* @__PURE__ */ new WeakMap(), this._itemIndices = /* @__PURE__ */ new WeakMap(), this._triggerSnapshots = /* @__PURE__ */ new Map(), this.listEl = this._resolveList(), this._nextIndex = this._detectInitialNextIndex();
    const f = this;
    return this._onClick = function(o) {
      if (xt(o)) return;
      const s = o.target.closest("[" + p + "]");
      if (s && f._ownsElement(s)) {
        if (s.disabled) return;
        o.preventDefault(), f.add(null, { focus: !0 });
        return;
      }
      const i = o.target.closest("[" + c + "]");
      if (i && f._ownsElement(i)) {
        if (i.disabled) return;
        o.preventDefault();
        const g = f._resolveItemFromDescendant(i);
        g && f.remove(g, { focusNeighbor: !0 });
      }
    }, b.addEventListener("click", this._onClick), this._onRequestAdd = function(o) {
      if (o.target !== f.dom) return;
      const s = o.detail || {};
      f.add(s.values !== void 0 ? s.values : null, {
        focus: !!s.focus
      });
    }, this._onRequestRemove = function(o) {
      if (o.target !== f.dom || !o.detail) return;
      const s = o.detail.item !== void 0 ? o.detail.item : o.detail.index;
      s != null && f.remove(s, { focusNeighbor: !!o.detail.focusNeighbor });
    }, b.addEventListener("ln-repeater:request-add", this._onRequestAdd), b.addEventListener("ln-repeater:request-remove", this._onRequestRemove), this._onReordered = function(o) {
      o.target === f.listEl && (f.reindex && f._reindexItems(), f._syncControls());
    }, this.listEl.addEventListener("ln-sortable:reordered", this._onReordered), this._onFill = function(o) {
      if (o.target === f.dom) {
        f._handleFill(o.detail);
        return;
      }
      f._form && o.target === f._form && !f.dom.hasAttribute("data-ln-fillable") && f._handleFill(o.detail);
    }, b.addEventListener("ln-fill", this._onFill), this._form = b.closest("form"), this._form && this._form !== b && this._form.addEventListener("ln-fill", this._onFill), this._ensureMin(), this._syncControls(), this;
  }
  Object.defineProperty(_.prototype, "items", {
    get: function() {
      return this._getItems();
    },
    enumerable: !0,
    configurable: !0
  }), Object.defineProperty(_.prototype, "count", {
    get: function() {
      return this._getItems().length;
    },
    enumerable: !0,
    configurable: !0
  }), _.prototype._ownsElement = function(b) {
    return !!b && b.closest("[" + t + "]") === this.dom;
  }, _.prototype._getBounds = function() {
    return jr(this._minRaw, this._maxRaw);
  }, _.prototype._resolveList = function() {
    const b = this.dom.querySelectorAll("[" + n + "]");
    for (let f = 0; f < b.length; f++)
      if (this._ownsElement(b[f])) return b[f];
    return this.dom;
  }, _.prototype._getItems = function() {
    const b = this.listEl.children, f = [], o = this.listEl === this.dom;
    for (let s = 0; s < b.length; s++) {
      const i = b[s];
      i.tagName !== "TEMPLATE" && (o && !i.hasAttribute(d) || f.push(i));
    }
    return f;
  }, _.prototype._resolveItemFromDescendant = function(b) {
    let f = b;
    for (; f && f.parentElement !== this.listEl; )
      f = f.parentElement;
    return !f || f.parentElement !== this.listEl || f.tagName === "TEMPLATE" || this.listEl === this.dom && !f.hasAttribute(d) ? null : f;
  }, _.prototype._detectInitialNextIndex = function() {
    const b = this._getItems(), f = [];
    for (let o = 0; o < b.length; o++) {
      const s = b[o];
      s.hasAttribute(d) || s.setAttribute(d, "");
      const i = s.querySelectorAll("[name]");
      for (let g = 0; g < i.length; g++) {
        const r = i[g].getAttribute("name");
        r && f.push(r);
      }
      this._itemIndices.set(s, o);
    }
    return Wr(f, b.length);
  }, _.prototype._cloneRow = function() {
    const b = this.templateName;
    if (b) {
      const o = this.dom.querySelectorAll('template[data-ln-template="' + b + '"]');
      for (let s = 0; s < o.length; s++)
        if (this._ownsElement(o[s]))
          return o[s].content.cloneNode(!0);
      return et(this.dom, b, "ln-repeater");
    }
    const f = this.dom.querySelectorAll("template");
    for (let o = 0; o < f.length; o++)
      if (this._ownsElement(f[o]))
        return f[o].content.cloneNode(!0);
    return pe() && console.warn("[ln-repeater] No <template> found for repeater", this.dom), null;
  }, _.prototype._applyTokens = function(b, f) {
    const o = Array.from(b.querySelectorAll("*"));
    o.unshift(b);
    for (let s = 0; s < o.length; s++) {
      const i = o[s], g = i.attributes;
      let r = null;
      for (let y = 0; y < g.length; y++) {
        const a = g[y];
        Tn(a.value) && (r || (r = /* @__PURE__ */ new Map()), r.set(a.name, a.value), i.setAttribute(a.name, re(a.value, f)));
      }
      r && this._attrTemplates.set(i, r), i.id && (!r || !r.has("id")) && document.getElementById(i.id) && i.removeAttribute("id");
    }
    if (typeof document.createTreeWalker == "function") {
      const s = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
      for (; s.nextNode(); ) {
        const i = s.currentNode;
        Tn(i.textContent) && (this._textTemplates.set(i, i.textContent), i.textContent = re(i.textContent, f));
      }
    }
    this._itemIndices.set(b, f);
  }, _.prototype._populateRow = function(b, f) {
    if (f == null) return;
    const o = b.querySelectorAll("input, textarea, select");
    if (typeof f != "object") {
      for (let s = 0; s < o.length; s++) {
        const i = o[s];
        if (!(i.type === "hidden" || i.type === "button" || i.type === "submit" || i.type === "file")) {
          i.type === "checkbox" ? i.checked = le(f) : i.value = String(f);
          break;
        }
      }
      return;
    }
    for (let s = 0; s < o.length; s++) {
      const i = o[s];
      if (i.type === "button" || i.type === "submit" || i.type === "file") continue;
      const g = i.getAttribute("data-ln-fill-as");
      let r = null;
      if (g && g in f)
        r = g;
      else if (i.name && i.name in f)
        r = i.name;
      else if (i.name) {
        const a = $r(i.name);
        a && a in f && (r = a);
      }
      if (r === null) continue;
      const y = f[r];
      if (i.type === "checkbox")
        Array.isArray(y) ? i.checked = y.indexOf(i.value) !== -1 : i.checked = le(y);
      else if (i.type === "radio")
        i.checked = i.value === String(y);
      else if (i.type === "select-multiple" && Array.isArray(y))
        for (let a = 0; a < i.options.length; a++)
          i.options[a].selected = y.indexOf(i.options[a].value) !== -1;
      else
        i.value = y == null ? "" : String(y), i.tagName === "SELECT" && y != null && i.setAttribute("data-ln-value", String(y));
    }
    dt(b, f);
  }, _.prototype._reindexItems = function() {
    const b = this._getItems();
    for (let f = 0; f < b.length; f++) {
      const o = b[f], s = this._itemIndices.has(o) ? this._itemIndices.get(o) : f, i = Array.from(o.querySelectorAll("*"));
      i.unshift(o);
      for (let g = 0; g < i.length; g++) {
        const r = i[g], y = this._attrTemplates.get(r);
        if (y)
          y.forEach(function(a, w) {
            r.setAttribute(w, re(a, f));
          });
        else if (s !== f) {
          const a = r.getAttribute("name");
          a && a.indexOf("[" + s + "]") !== -1 && r.setAttribute("name", Gr(a, s, f));
        }
      }
      if (typeof document.createTreeWalker == "function") {
        const g = document.createTreeWalker(o, NodeFilter.SHOW_TEXT);
        for (; g.nextNode(); ) {
          const r = g.currentNode, y = this._textTemplates.get(r);
          y !== void 0 && (r.textContent = re(y, f));
        }
      }
      this._itemIndices.set(o, f);
    }
    this._nextIndex = b.length, L(this.dom, "ln-repeater:reindexed", {
      target: this.dom,
      count: b.length
    });
  }, _.prototype._getAddTriggers = function() {
    const b = [], f = this.dom.querySelectorAll("[" + p + "]");
    for (let o = 0; o < f.length; o++)
      this._ownsElement(f[o]) && b.push(f[o]);
    if (this.dom.id) {
      const o = window.CSS && CSS.escape ? CSS.escape(this.dom.id) : this.dom.id, s = document.querySelectorAll("[" + m + '="' + o + '"]');
      for (let i = 0; i < s.length; i++)
        b.push(s[i]);
    }
    return b;
  }, _.prototype._snapshotTrigger = function(b) {
    this._triggerSnapshots.has(b) || this._triggerSnapshots.set(b, {
      disabled: b.disabled,
      ariaDisabled: b.getAttribute("aria-disabled")
    });
  }, _.prototype._restoreTrigger = function(b) {
    const f = this._triggerSnapshots.get(b);
    f && (b.disabled = f.disabled, f.ariaDisabled !== null ? b.setAttribute("aria-disabled", f.ariaDisabled) : b.removeAttribute("aria-disabled"), this._triggerSnapshots.delete(b));
  }, _.prototype._syncControls = function() {
    const b = this._getBounds(), f = this._getItems(), o = f.length, s = kn(o, b.max), i = Ln(o, b.min), g = this._getAddTriggers();
    for (let r = 0; r < g.length; r++) {
      const y = g[r];
      this._snapshotTrigger(y), y.disabled = !s, s ? y.removeAttribute("aria-disabled") : y.setAttribute("aria-disabled", "true");
    }
    for (let r = 0; r < f.length; r++) {
      const y = f[r].querySelectorAll("[" + c + "]");
      for (let a = 0; a < y.length; a++) {
        const w = y[a];
        this._ownsElement(w) && (this._snapshotTrigger(w), w.disabled = !i, i ? w.removeAttribute("aria-disabled") : w.setAttribute("aria-disabled", "true"));
      }
    }
  }, _.prototype._ensureMin = function() {
    const b = this._getBounds();
    let f = b.min;
    for (; this._getItems().length < b.min && f-- > 0 && this.add(null, { focus: !1, _silent: !0 }); )
      ;
  }, _.prototype._handleFill = function(b) {
    if (b == null) {
      this.clear({ force: !0, _silent: !0 }), this._nextIndex = 0, this._ensureMin(), this._syncControls();
      return;
    }
    const f = this.templateName;
    if (!f || !(f in b)) return;
    const o = Vr(b[f]);
    if (o === null) return;
    this.clear({ force: !0, _silent: !0 }), this._nextIndex = 0;
    const s = this._getBounds(), i = Math.min(o.length, s.max);
    for (let g = 0; g < i; g++)
      this.add(o[g], { focus: !1 });
    this._ensureMin(), this._syncControls();
  }, _.prototype._focusFirstControl = function(b) {
    if (!b) return;
    const f = b.querySelector(l);
    f && typeof f.focus == "function" && f.focus();
  }, _.prototype._focusAfterRemove = function(b) {
    const f = this._getItems();
    if (f.length > 0) {
      const s = f[Math.min(b, f.length - 1)], i = s.querySelector(l) || s.querySelector("[" + c + "]:not(:disabled)");
      if (i && typeof i.focus == "function") {
        i.focus();
        return;
      }
    }
    const o = this._getAddTriggers();
    for (let s = 0; s < o.length; s++)
      if (!o[s].disabled && typeof o[s].focus == "function") {
        o[s].focus();
        return;
      }
  }, _.prototype.add = function(b, f) {
    if (this._destroyed) return null;
    const o = f || {}, s = this._getBounds(), i = this._getItems().length;
    if (!kn(i, s.max))
      return L(this.dom, "ln-repeater:max-reached", {
        target: this.dom,
        max: s.max,
        count: i
      }), null;
    const g = this.reindex ? i : this._nextIndex;
    if (!o._silent && W(this.dom, "ln-repeater:before-add", {
      target: this.dom,
      index: g,
      count: i
    }).defaultPrevented)
      return null;
    const r = this._cloneRow();
    if (!r) return null;
    const y = r.firstElementChild;
    return y ? (y.hasAttribute(d) || y.setAttribute(d, ""), this._applyTokens(y, g), this._populateRow(y, b), this.listEl.appendChild(y), this._nextIndex = Math.max(this._nextIndex + 1, g + 1), this._syncControls(), o.focus && this._focusFirstControl(y), o._silent || L(this.dom, "ln-repeater:added", {
      target: this.dom,
      item: y,
      index: g,
      count: this._getItems().length
    }), y) : null;
  }, _.prototype.remove = function(b, f) {
    if (this._destroyed) return !1;
    const o = f || {}, s = this._getBounds(), i = this._getItems();
    let g = null, r = -1;
    if (typeof b == "number" ? (r = b, g = i[r] || null) : (g = b, r = i.indexOf(g)), !g || r === -1) return !1;
    if (!o.force && !Ln(i.length, s.min))
      return L(this.dom, "ln-repeater:min-reached", {
        target: this.dom,
        min: s.min,
        count: i.length
      }), !1;
    const y = this._itemIndices.has(g) ? this._itemIndices.get(g) : r;
    if (!o._silent && W(this.dom, "ln-repeater:before-remove", {
      target: this.dom,
      item: g,
      index: y,
      count: i.length
    }).defaultPrevented)
      return !1;
    const a = !!(document.activeElement && g.contains(document.activeElement));
    return g.parentNode && g.parentNode.removeChild(g), this.reindex && !o._skipReindex && this._reindexItems(), this._syncControls(), o.focusNeighbor && a && this._focusAfterRemove(r), o._silent || L(this.dom, "ln-repeater:removed", {
      target: this.dom,
      item: g,
      index: y,
      count: this._getItems().length
    }), !0;
  }, _.prototype.clear = function(b) {
    if (this._destroyed) return;
    const f = b || {}, o = this._getItems();
    for (let s = o.length - 1; s >= 0 && this.remove(o[s], {
      force: !!f.force,
      _silent: !!f._silent,
      _skipReindex: !0
    }); s--)
      ;
    this.reindex && !f._silent && this._reindexItems(), this._syncControls();
  }, _.prototype.destroy = function() {
    if (this.dom[e]) {
      this._destroyed = !0, this.dom.removeEventListener("click", this._onClick), this.dom.removeEventListener("ln-repeater:request-add", this._onRequestAdd), this.dom.removeEventListener("ln-repeater:request-remove", this._onRequestRemove), this.dom.removeEventListener("ln-fill", this._onFill), this.listEl.removeEventListener("ln-sortable:reordered", this._onReordered), this._form && this._form !== this.dom && this._form.removeEventListener("ln-fill", this._onFill);
      for (const b of Array.from(this._triggerSnapshots.keys()))
        this._restoreTrigger(b);
      this._triggerSnapshots.clear(), delete this.dom[e];
    }
  };
  function v(b) {
    const f = b[e];
    f && (f._ensureMin(), f._syncControls());
  }
  typeof document < "u" && document.addEventListener("click", function(b) {
    if (xt(b)) return;
    const f = b.target.closest("[" + m + "]");
    if (!f || f.disabled) return;
    const o = f.getAttribute(m);
    if (!o) return;
    const s = document.getElementById(o);
    s && (b.preventDefault(), L(s, "ln-repeater:request-add", { focus: !0 }));
  }), B(t, e, _, "ln-repeater", {
    attributes: u
  });
})();
function Qr(t, e, n = "") {
  return !t || !e ? "" : n ? `${n}[trans][${e}][${t}]` : `trans[${e}][${t}]`;
}
function Xr(t, e) {
  return (t || "{lang} translation").replaceAll("{lang}", e || "");
}
function Yr(t, e) {
  return (t || "Remove {lang}").replaceAll("{lang}", e || "");
}
function xn(t, e = {}) {
  if (!t) return { ...e };
  if (typeof t == "object" && t !== null && !Array.isArray(t))
    return { ...t };
  if (typeof t == "string")
    try {
      const n = JSON.parse(t);
      if (typeof n == "object" && n !== null && !Array.isArray(n))
        return n;
    } catch {
    }
  return { ...e };
}
function ke(t, e = {}, n = "") {
  if (!t) return "";
  if (e && e[t])
    return e[t];
  if (typeof Intl < "u" && typeof Intl.DisplayNames == "function")
    try {
      const p = new Intl.DisplayNames(n ? [n] : void 0, {
        type: "language",
        fallback: "none"
      }).of(t);
      if (p) return p;
    } catch {
    }
  return t;
}
function Jr(t, e, n = "") {
  if (!t || typeof t != "object") return [];
  const d = e instanceof Set ? e : new Set(e || []), p = (n || "").toLowerCase().trim(), m = [];
  for (const [c, u] of Object.entries(t)) {
    const h = c.toLowerCase().trim();
    !d.has(c) && !d.has(h) && (!p || h !== p) && m.push([c, u]);
  }
  return m;
}
function Zr(t, e, n = "") {
  if (!t || typeof t != "object" || !e) return "";
  if (n) {
    const d = n.replace(/\]/g, "").split("[").filter(Boolean);
    let p = t;
    for (let u = 0; u < d.length; u++) {
      if (p == null || typeof p != "object") {
        p = void 0;
        break;
      }
      p = p[d[u]];
    }
    if (p && typeof p == "object" && p[e] !== void 0 && p[e] !== null)
      return String(p[e]);
    const m = `${n}[${e}]`;
    if (t[m] !== void 0 && t[m] !== null)
      return String(t[m]);
    const c = `${n}.${e}`;
    return t[c] !== void 0 && t[c] !== null ? String(t[c]) : "";
  }
  return t[e] !== void 0 && t[e] !== null ? String(t[e]) : "";
}
(function() {
  const t = "data-ln-translations", e = "lnTranslations";
  if (window[e] !== void 0) return;
  const n = {
    "data-ln-translations": { type: "marker", description: "Mounts multi-language translation coordinator on form container" },
    "data-ln-translations-default": { prop: "defaultLang", read: K, type: "string", fallback: "", description: "Default primary language code (e.g. en)" },
    "data-ln-translations-placeholder": { prop: "placeholderLabel", read: K, type: "string", fallback: "{lang} translation", description: "Placeholder label pattern for cloned translation inputs" },
    "data-ln-translations-remove-label": { prop: "removeLabel", read: K, type: "string", fallback: "Remove {lang}", description: "Accessible label template for translation removal buttons" },
    "data-ln-translations-locales": { prop: "_localesRaw", read: Xe, type: "json", fallback: null, description: "JSON dictionary of supported locale codes and display labels" },
    "data-ln-translations-dict": { type: "string", description: "Dictionary key prefix mapping for translatable labels" },
    "data-ln-translations-menu": { type: "marker", description: "Menu container holding available language items" },
    "data-ln-translations-active": { type: "marker", description: "Container holding active language badge tags" },
    "data-ln-translations-add": { type: "trigger", description: "Trigger button to open translation language menu" },
    "data-ln-translations-lang": { type: "string", description: "Language code associated with active language badge or menu item" },
    "data-ln-translations-prefix": { type: "string", description: "Prefix format pattern for nested translatable field names" },
    "data-ln-translatable": { type: "string", description: "Marks form control container as translatable, value is field name" },
    "data-ln-translatable-lang": { type: "string", description: "Language code assigned to specific translatable input instance" }
  }, d = Y(n);
  function p(m) {
    this.dom = m, X(this, m, d), this.dict = Ge(m, "data-ln-translations-dict"), this.locale = J(m), this.activeLanguages = /* @__PURE__ */ new Set(), this._clonedFields = /* @__PURE__ */ new Set(), this._flaggedOriginals = /* @__PURE__ */ new Set(), this._triggerHiddenSnapshots = /* @__PURE__ */ new WeakMap(), this.badgesEl = m.querySelector("[data-ln-translations-active]"), this.menuEl = m.querySelector("[data-ln-translations-menu]") || m.querySelector("[data-ln-dropdown] > [data-ln-toggle]"), this.locales = xn(this._localesRaw, {}), this._applyDefaultLang();
    const c = this;
    return this.menuEl && (this._boundMenuClick = function(u) {
      if (xt(u)) return;
      const h = u.target.closest("button[data-ln-translations-lang]");
      if (!h || !c.menuEl.contains(h)) return;
      u.preventDefault(), u.stopPropagation();
      const l = h.getAttribute("data-ln-translations-lang");
      c.menuEl.getAttribute("data-ln-toggle") === "open" && c.menuEl.setAttribute("data-ln-toggle", "close"), l && c.addLanguage(l);
    }, this.menuEl.addEventListener("click", this._boundMenuClick)), this.badgesEl && (this._boundBadgesClick = function(u) {
      if (xt(u)) return;
      const h = u.target.closest("button");
      if (!h || !c.badgesEl.contains(h)) return;
      const l = h.closest("[data-ln-translations-lang]"), _ = l ? l.getAttribute("data-ln-translations-lang") : null;
      _ && (u.preventDefault(), u.stopPropagation(), c.removeLanguage(_));
    }, this.badgesEl.addEventListener("click", this._boundBadgesClick)), this._updateDropdown(), this._onRequestAdd = function(u) {
      u.detail && u.detail.lang && c.addLanguage(u.detail.lang, u.detail.values);
    }, this._onRequestRemove = function(u) {
      u.detail && u.detail.lang && c.removeLanguage(u.detail.lang);
    }, m.addEventListener("ln-translations:request-add", this._onRequestAdd), m.addEventListener("ln-translations:request-remove", this._onRequestRemove), this._onFill = function(u) {
      if (u.target !== c.dom || (c._clearLanguages(), !u.detail)) return;
      const h = xn(u.detail.trans);
      for (const l of Object.keys(h))
        c.addLanguage(l, h[l]);
    }, m.addEventListener("ln-fill", this._onFill), this._detectExisting(), this;
  }
  p.prototype._applyDefaultLangToWrapper = function(m) {
    if (!this.defaultLang || !m) return;
    const c = m.querySelectorAll("input:not([data-ln-translatable-lang]), textarea:not([data-ln-translatable-lang]), select:not([data-ln-translatable-lang])");
    for (const u of c)
      u.setAttribute("data-ln-translatable-lang", this.defaultLang), this._flaggedOriginals.add(u);
  }, p.prototype._applyDefaultLang = function() {
    if (!this.defaultLang) return;
    const m = this.dom.querySelectorAll("[data-ln-translatable]");
    for (const c of m)
      this._applyDefaultLangToWrapper(c);
  }, p.prototype._cloneForWrapper = function(m, c, u) {
    if (!m || !c || m.querySelector('[data-ln-translatable-lang="' + c + '"]')) return;
    const h = m.getAttribute("data-ln-translatable"), l = m.getAttribute("data-ln-translations-prefix") || "", _ = m.querySelector('[data-ln-translatable-lang="' + this.defaultLang + '"]') || m.querySelector("input, textarea, select");
    if (!_) return;
    const v = ke(c, this.locales, this.locale), b = this.dict && this.dict.placeholder || this.placeholderLabel, f = Xr(b, v), o = _.cloneNode(_.tagName === "SELECT");
    o.name = Qr(h, c, l), o.value = u ? Zr(u, h, l) : "", o.removeAttribute("id"), "placeholder" in o && (o.placeholder = f), o.setAttribute("aria-label", f), o.setAttribute("data-ln-translatable-lang", c);
    const s = m.querySelectorAll("[data-ln-translatable-lang]"), i = s.length > 0 ? s[s.length - 1] : _;
    i.parentNode.insertBefore(o, i.nextSibling), this._clonedFields.add(o);
  }, p.prototype._syncWrapper = function(m) {
    if (m) {
      this._applyDefaultLangToWrapper(m);
      for (const c of this.activeLanguages)
        this._cloneForWrapper(m, c, null);
    }
  }, p.prototype._onSubtreeChange = function(m) {
    if (!(!m || !m.addedNodes || !m.addedNodes.length))
      for (let c = 0; c < m.addedNodes.length; c++) {
        const u = m.addedNodes[c];
        if (u.nodeType === 1 && (u.matches && u.matches("[data-ln-translatable]") && this._syncWrapper(u), u.querySelectorAll)) {
          const h = u.querySelectorAll("[data-ln-translatable]");
          for (let l = 0; l < h.length; l++)
            this._syncWrapper(h[l]);
        }
      }
  }, p.prototype._detectExisting = function() {
    const m = this.dom.querySelectorAll("[data-ln-translatable-lang]");
    for (const c of m) {
      const u = c.getAttribute("data-ln-translatable-lang");
      u && u !== this.defaultLang && this.activeLanguages.add(u);
    }
    this.activeLanguages.size > 0 && (this._updateBadges(), this._updateDropdown());
  }, p.prototype._updateDropdown = function() {
    if (!this.menuEl) return;
    this.menuEl.textContent = "";
    const m = Jr(this.locales, this.activeLanguages, this.defaultLang);
    for (let u = 0; u < m.length; u++) {
      const [h, l] = m[u], _ = et(this.dom, "ln-translations-menu-item") || ce("ln-translations-menu-item", "ln-translations");
      if (!_) return;
      const v = _.querySelector("[data-ln-translations-lang]");
      v && (v.setAttribute("data-ln-translations-lang", h), v.textContent = l, this.menuEl.appendChild(_));
    }
    const c = this.dom.querySelector("[data-ln-translations-add]");
    c && (this._triggerHiddenSnapshots.has(c) || this._triggerHiddenSnapshots.set(c, c.hidden), c.hidden = m.length === 0);
  }, p.prototype._updateBadges = function() {
    if (!this.badgesEl) return;
    this.badgesEl.textContent = "";
    const m = this, c = this.dict && this.dict["remove-label"] || this.removeLabel;
    this.activeLanguages.forEach(function(u) {
      const h = et(m.dom, "ln-translations-badge") || ce("ln-translations-badge", "ln-translations");
      if (!h) return;
      const l = h.querySelector("[data-ln-translations-lang]");
      if (!l) return;
      l.setAttribute("data-ln-translations-lang", u);
      const _ = ke(u, m.locales, m.locale), v = l.querySelector("span");
      v && (v.textContent = _);
      const b = l.querySelector("button");
      b && b.setAttribute("aria-label", Yr(c, _)), m.badgesEl.appendChild(h);
    });
  }, p.prototype._removeLanguageFields = function(m) {
    const c = this.dom.querySelectorAll('[data-ln-translatable-lang="' + m + '"]');
    for (const u of c)
      this._clonedFields.delete(u), u.parentNode.removeChild(u);
    this.activeLanguages.delete(m);
  }, p.prototype._clearLanguages = function() {
    for (const m of Array.from(this.activeLanguages))
      this._removeLanguageFields(m);
    this._updateDropdown(), this._updateBadges();
  }, p.prototype.addLanguage = function(m, c) {
    if (!m || m === this.defaultLang || this.activeLanguages.has(m)) return;
    const u = ke(m, this.locales, this.locale);
    if (W(this.dom, "ln-translations:before-add", {
      target: this.dom,
      lang: m,
      langName: u
    }).defaultPrevented) return;
    this.activeLanguages.add(m), c = c || {};
    const l = this.dom.querySelectorAll("[data-ln-translatable]");
    for (const _ of l)
      this._cloneForWrapper(_, m, c);
    this._updateDropdown(), this._updateBadges(), L(this.dom, "ln-translations:added", {
      target: this.dom,
      lang: m,
      langName: u
    });
  }, p.prototype.sync = function() {
    const m = this.dom.querySelectorAll("[data-ln-translatable]");
    for (const c of m)
      this._syncWrapper(c);
  }, p.prototype.removeLanguage = function(m) {
    !m || m === this.defaultLang || !this.activeLanguages.has(m) || W(this.dom, "ln-translations:before-remove", {
      target: this.dom,
      lang: m
    }).defaultPrevented || (this._removeLanguageFields(m), this._updateDropdown(), this._updateBadges(), L(this.dom, "ln-translations:removed", {
      target: this.dom,
      lang: m
    }));
  }, p.prototype.getActiveLanguages = function() {
    return new Set(this.activeLanguages);
  }, p.prototype.hasLanguage = function(m) {
    return this.activeLanguages.has(m);
  }, p.prototype.destroy = function() {
    if (!this.dom[e]) return;
    for (const c of this._clonedFields)
      c.parentNode && c.parentNode.removeChild(c);
    this._clonedFields.clear();
    for (const c of this._flaggedOriginals)
      c.removeAttribute("data-ln-translatable-lang");
    this._flaggedOriginals.clear(), this.badgesEl && (this.badgesEl.textContent = "", this._boundBadgesClick && (this.badgesEl.removeEventListener("click", this._boundBadgesClick), this._boundBadgesClick = null)), this.menuEl && (this.menuEl.textContent = "", this._boundMenuClick && (this.menuEl.removeEventListener("click", this._boundMenuClick), this._boundMenuClick = null));
    const m = this.dom.querySelector("[data-ln-translations-add]");
    m && this._triggerHiddenSnapshots.has(m) && (m.hidden = this._triggerHiddenSnapshots.get(m), this._triggerHiddenSnapshots.delete(m)), this.dom.removeEventListener("ln-translations:request-add", this._onRequestAdd), this.dom.removeEventListener("ln-translations:request-remove", this._onRequestRemove), this.dom.removeEventListener("ln-fill", this._onFill), this.activeLanguages.clear(), delete this.dom[e];
  }, B(t, e, p, "ln-translations", {
    attributes: n,
    onSubtreeChange: function(m, c) {
      m[e] && m[e]._onSubtreeChange(c);
    }
  });
})();
const to = "ln-autosave:", eo = 1e3;
function no(t, e) {
  return e ? to + (t || "") + ":" + e : null;
}
function io(t, e = eo) {
  if (t == null) return 0;
  if (t === "") return e;
  const n = parseInt(String(t), 10);
  return isNaN(n) || n < 0 ? e : n;
}
(function() {
  const t = "data-ln-autosave", e = "lnAutosave", n = "data-ln-autosave-clear", d = "data-ln-autosave-debounce-input", p = '[data-ln-autosave-exclude], input[type="password"]';
  if (window[e] !== void 0) return;
  const m = {
    "data-ln-autosave": { type: "string", description: "Form autosave storage key identifier" },
    "data-ln-autosave-debounce-input": { type: "integer", fallback: 500, min: 0, description: "Debounce delay in milliseconds before saving on input events" },
    "data-ln-autosave-clear": { type: "marker", description: "Designates a button that clears saved form data from localStorage" },
    "data-ln-autosave-exclude": { type: "marker", description: "Excludes form control from autosave serialization" }
  };
  function c(h) {
    const l = h.tagName;
    return l === "INPUT" || l === "TEXTAREA" || l === "SELECT";
  }
  function u(h) {
    const _ = h.getAttribute(t) || h.id, v = no(window.location.pathname, _);
    if (!v) {
      console.warn("ln-autosave: form needs an id or data-ln-autosave value", h);
      return;
    }
    this.dom = h, this.key = v;
    let b = null;
    function f() {
      const g = We(h, { exclude: p });
      try {
        localStorage.setItem(v, JSON.stringify(g));
      } catch {
        return;
      }
      L(h, "ln-autosave:saved", { target: h, data: g });
    }
    function o() {
      let g;
      try {
        g = localStorage.getItem(v);
      } catch {
        return;
      }
      if (!g) return;
      let r;
      try {
        r = JSON.parse(g);
      } catch {
        return;
      }
      if (W(h, "ln-autosave:before-restore", { target: h, data: r }).defaultPrevented) return;
      const a = Ve(h, r);
      for (let w = 0; w < a.length; w++)
        a[w].dispatchEvent(new Event("input", { bubbles: !0 })), a[w].dispatchEvent(new Event("change", { bubbles: !0 }));
      L(h, "ln-autosave:restored", { target: h, data: r });
    }
    function s() {
      try {
        localStorage.removeItem(v);
      } catch {
        return;
      }
      L(h, "ln-autosave:cleared", { target: h });
    }
    this._onFocusout = function(g) {
      const r = g.target;
      c(r) && r.name && !r.matches(p) && f();
    }, this._onChange = function(g) {
      const r = g.target;
      c(r) && r.name && !r.matches(p) && f();
    }, this._onSubmit = function() {
      s();
    }, this._onReset = function() {
      s();
    }, this._onClearClick = function(g) {
      g.target.closest("[" + n + "]") && s();
    }, h.addEventListener("focusout", this._onFocusout), h.addEventListener("change", this._onChange), h.addEventListener("submit", this._onSubmit), h.addEventListener("reset", this._onReset), h.addEventListener("click", this._onClearClick);
    const i = io(h.getAttribute(d));
    return i > 0 && (this._onInput = function(g) {
      const r = g.target;
      !c(r) || !r.name || r.matches(p) || (b !== null && clearTimeout(b), b = setTimeout(f, i));
    }, h.addEventListener("input", this._onInput)), this._getInputTimer = function() {
      return b;
    }, o(), this;
  }
  u.prototype.destroy = function() {
    if (this.dom[e]) {
      if (this.dom.removeEventListener("focusout", this._onFocusout), this.dom.removeEventListener("change", this._onChange), this.dom.removeEventListener("submit", this._onSubmit), this.dom.removeEventListener("reset", this._onReset), this.dom.removeEventListener("click", this._onClearClick), this._onInput) {
        this.dom.removeEventListener("input", this._onInput);
        const h = this._getInputTimer();
        h !== null && clearTimeout(h);
      }
      delete this.dom[e];
    }
  }, B(t, e, u, "ln-autosave", {
    attributes: m
  });
})();
(function() {
  const t = "data-ln-editor", e = "lnEditor";
  if (window[e] !== void 0) return;
  const n = {
    "data-ln-editor": { type: "marker", description: "Mounts rich text editor instance on container" },
    "data-ln-editor-action": { type: "enum", values: ["bold", "italic", "underline", "strikethrough", "heading-2", "heading-3", "heading-4", "blockquote", "code", "paragraph", "ordered-list", "unordered-list", "link", "unlink", "clear", "confirm-link", "cancel-link"], description: "Rich text toolbar formatting action" },
    "data-ln-editor-source": { type: "string", description: "Selector or ID of backing textarea synchronized with editor content" }
  }, d = {
    P: !0,
    BR: !0,
    STRONG: !0,
    B: !0,
    EM: !0,
    I: !0,
    U: !0,
    S: !0,
    A: !0,
    UL: !0,
    OL: !0,
    LI: !0,
    H2: !0,
    H3: !0,
    H4: !0,
    BLOCKQUOTE: !0,
    PRE: !0,
    CODE: !0,
    DIV: !0
  }, p = {
    bold: "bold",
    italic: "italic",
    underline: "underline",
    strikethrough: "strikeThrough"
  }, m = {
    "heading-2": "h2",
    "heading-3": "h3",
    "heading-4": "h4",
    blockquote: "blockquote",
    code: "pre",
    paragraph: "p"
  }, c = {
    "ordered-list": "insertOrderedList",
    "unordered-list": "insertUnorderedList"
  };
  let u = 0;
  function h(g) {
    return !!(p[g] || m[g] || c[g] || g === "link");
  }
  function l(g) {
    this.dom = g;
    const r = this;
    if (this._textarea = g.querySelector("textarea"), !this._textarea)
      return console.warn("[ln-editor] No <textarea> found inside", g), this;
    const y = this._textarea.getAttribute("placeholder") || "";
    this._textarea.setAttribute("data-ln-editor-source", ""), this._surface = document.createElement("div"), this._surface.className = "ln-editor__surface", this._surface.setAttribute("contenteditable", "true"), this._surface.setAttribute("role", "textbox"), this._surface.setAttribute("aria-multiline", "true"), y && this._surface.setAttribute("data-placeholder", y);
    const a = this._textarea.id;
    if (a) {
      const A = g.querySelector('label[for="' + a + '"]');
      A && (A.id || (A.id = a + "-label"), this._surface.setAttribute("aria-labelledby", A.id));
    }
    this._surface.id = a ? a + "-surface" : "ln-editor-surface-" + ++u;
    const w = this._textarea.value.trim();
    w && (this._surface.innerHTML = w);
    const E = g.querySelector('[role="toolbar"]');
    if (E && E.nextSibling ? g.insertBefore(this._surface, E.nextSibling) : g.appendChild(this._surface), E) {
      E.setAttribute("aria-controls", this._surface.id);
      const A = E.querySelectorAll("[data-ln-editor-action]");
      for (let C = 0; C < A.length; C++) {
        const T = A[C].getAttribute("data-ln-editor-action");
        h(T) && A[C].setAttribute("aria-pressed", "false");
      }
    }
    this._onInput = function() {
      r._syncToTextarea(), L(r.dom, "ln-editor:changed", {
        html: r._textarea.value,
        target: r.dom
      });
    }, this._onMousedownToolbar = function(A) {
      A.target.closest("[data-ln-editor-action]") && A.preventDefault();
    }, this._onClickToolbar = function(A) {
      const C = A.target.closest("[data-ln-editor-action]");
      if (!C) return;
      const T = C.getAttribute("data-ln-editor-action");
      r._execAction(T);
    }, this._onPaste = function(A) {
      b(r, A);
    }, this._onKeydown = function(A) {
      s(r, A);
    }, this._listeningSelection = !1, this._rafSelection = null, this._onSelectionChange = function() {
      r._rafSelection || (r._rafSelection = requestAnimationFrame(function() {
        r._rafSelection = null, document.contains(r._surface) && r._updateActiveStates();
      }));
    }, this._attachSelection = function() {
      r._listeningSelection || (r._listeningSelection = !0, document.addEventListener("selectionchange", r._onSelectionChange));
    }, this._detachSelection = function() {
      r._listeningSelection && (r._listeningSelection = !1, document.removeEventListener("selectionchange", r._onSelectionChange)), r._rafSelection && (cancelAnimationFrame(r._rafSelection), r._rafSelection = null);
    }, this._onFocus = function() {
      r._attachSelection(), r._updateActiveStates(), L(r.dom, "ln-editor:focus", { target: r.dom });
    }, this._onBlur = function() {
      r._detachSelection(), r._syncToTextarea(), L(r.dom, "ln-editor:blur", { target: r.dom });
    }, this._onTextareaInput = function() {
      r._surface.innerHTML !== r._textarea.value && (r._surface.innerHTML = r._textarea.value, L(r.dom, "ln-editor:changed", {
        html: r._textarea.value,
        target: r.dom
      }));
    }, this._surface.addEventListener("input", this._onInput), this._surface.addEventListener("paste", this._onPaste), this._surface.addEventListener("keydown", this._onKeydown), this._surface.addEventListener("focus", this._onFocus), this._surface.addEventListener("blur", this._onBlur), this._textarea.addEventListener("input", this._onTextareaInput), E && (E.addEventListener("mousedown", this._onMousedownToolbar), E.addEventListener("click", this._onClickToolbar)), this._onSetContent = function(A) {
      const C = A.detail && A.detail.html;
      C !== void 0 && (r._surface.innerHTML = C, r._syncToTextarea(), L(r.dom, "ln-editor:changed", {
        html: r._textarea.value,
        target: r.dom
      }));
    }, g.addEventListener("ln-editor:set-content", this._onSetContent);
    const S = this._textarea.form;
    return S && (this._onFormReset = function() {
      setTimeout(function() {
        r._surface.innerHTML = r._textarea.value, L(g, "ln-editor:changed", {
          html: r._textarea.value,
          target: g
        });
      }, 0);
    }, S.addEventListener("reset", this._onFormReset)), this;
  }
  l.prototype._syncToTextarea = function() {
    this._textarea && (this._textarea.value = this._surface.innerHTML);
  }, l.prototype._execAction = function(g) {
    if (!(!g || W(this.dom, "ln-editor:before-change", {
      action: g,
      target: this.dom
    }).defaultPrevented)) {
      if (this._surface.focus(), p[g])
        document.execCommand(p[g], !1, null);
      else if (m[g]) {
        const y = m[g], a = _(this._surface);
        a && a.toLowerCase() === y ? document.execCommand("formatBlock", !1, "<p>") : document.execCommand("formatBlock", !1, "<" + y + ">");
      } else c[g] ? document.execCommand(c[g], !1, null) : g === "link" ? i(this) : g === "unlink" ? document.execCommand("unlink", !1, null) : g === "clear" && (document.execCommand("removeFormat", !1, null), document.execCommand("formatBlock", !1, "<p>"));
      this._syncToTextarea(), this._updateActiveStates();
    }
  }, l.prototype._updateActiveStates = function() {
    const g = this.dom.querySelector('[role="toolbar"]');
    if (!g) return;
    const r = window.getSelection();
    if (!r || r.rangeCount === 0) return;
    const y = r.anchorNode;
    if (!y || !this._surface.contains(y)) return;
    const a = g.querySelectorAll("[data-ln-editor-action]");
    for (let w = 0; w < a.length; w++) {
      const E = a[w], S = E.getAttribute("data-ln-editor-action");
      let A = !1;
      if (p[S])
        try {
          A = document.queryCommandState(p[S]);
        } catch {
        }
      else if (m[S]) {
        const C = _(this._surface);
        A = C && C.toLowerCase() === m[S];
      } else if (c[S])
        try {
          A = document.queryCommandState(c[S]);
        } catch {
        }
      else S === "link" && (A = !!v(r.anchorNode, "A", this._surface));
      if (h(S)) {
        const C = String(A);
        E.getAttribute("aria-pressed") !== C && E.setAttribute("aria-pressed", C);
      }
      A ? E.classList.contains("ln-editor-active") || E.classList.add("ln-editor-active") : E.classList.contains("ln-editor-active") && E.classList.remove("ln-editor-active");
    }
  }, l.prototype.getHTML = function() {
    return this._surface ? this._surface.innerHTML : "";
  }, l.prototype.setHTML = function(g) {
    this._surface && (this._surface.innerHTML = g, this._syncToTextarea(), L(this.dom, "ln-editor:changed", {
      html: this._textarea.value,
      target: this.dom
    }));
  }, l.prototype.destroy = function() {
    if (!this.dom[e]) return;
    this._surface && (this._surface.removeEventListener("input", this._onInput), this._surface.removeEventListener("paste", this._onPaste), this._surface.removeEventListener("keydown", this._onKeydown), this._surface.removeEventListener("focus", this._onFocus), this._surface.removeEventListener("blur", this._onBlur), this._surface.remove());
    const g = this.dom.querySelector('[role="toolbar"]');
    g && (g.removeEventListener("mousedown", this._onMousedownToolbar), g.removeEventListener("click", this._onClickToolbar)), this._detachSelection ? this._detachSelection() : document.removeEventListener("selectionchange", this._onSelectionChange), this.dom.removeEventListener("ln-editor:set-content", this._onSetContent);
    const r = this._textarea ? this._textarea.form : null;
    if (r && this._onFormReset && r.removeEventListener("reset", this._onFormReset), this._textarea && (this._onTextareaInput && this._textarea.removeEventListener("input", this._onTextareaInput), this._textarea.removeAttribute("data-ln-editor-source")), this._closeLinkPopover)
      this._closeLinkPopover();
    else {
      const y = this.dom.querySelector(".ln-editor__link-popover");
      y && y.remove();
    }
    delete this.dom[e];
  };
  function _(g) {
    const r = window.getSelection();
    if (!r || r.rangeCount === 0) return null;
    let y = r.anchorNode;
    if (!y) return null;
    for (; y && y !== g; ) {
      if (y.nodeType === 1) {
        const a = y.tagName;
        if (a === "H2" || a === "H3" || a === "H4" || a === "BLOCKQUOTE" || a === "PRE" || a === "P")
          return a;
      }
      y = y.parentNode;
    }
    return null;
  }
  function v(g, r, y) {
    for (; g && g !== y; ) {
      if (g.nodeType === 1 && g.tagName === r)
        return g;
      g = g.parentNode;
    }
    return null;
  }
  function b(g, r) {
    r.preventDefault();
    let y = "";
    if (r.clipboardData && (y = r.clipboardData.getData("text/html"), !y)) {
      const w = r.clipboardData.getData("text/plain");
      w && (y = w.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n\n/g, "</p><p>").replace(/\n/g, "<br>"), y = "<p>" + y + "</p>");
    }
    if (!y) return;
    const a = f(y);
    a && document.execCommand("insertHTML", !1, a);
  }
  function f(g) {
    const r = document.createElement("div");
    return r.innerHTML = g, o(r), r.innerHTML;
  }
  function o(g) {
    const r = Array.from(g.childNodes);
    for (let y = 0; y < r.length; y++) {
      const a = r[y];
      if (a.nodeType !== 3) {
        if (a.nodeType !== 1) {
          g.removeChild(a);
          continue;
        }
        if (d[a.tagName]) {
          const w = Array.from(a.attributes);
          for (let E = 0; E < w.length; E++) {
            const S = w[E].name;
            if (a.tagName === "A" && S === "href") {
              const A = a.getAttribute("href") || "";
              /^(https?:|mailto:|\/|#)/.test(A) || a.removeAttribute("href");
            } else
              a.removeAttribute(S);
          }
          a.tagName === "A" && a.setAttribute("rel", "noopener noreferrer"), o(a);
        } else {
          for (; a.firstChild; )
            g.insertBefore(a.firstChild, a);
          g.removeChild(a);
        }
      }
    }
  }
  function s(g, r) {
    if (!(r.ctrlKey || r.metaKey)) return;
    let y = null;
    switch (r.key.toLowerCase()) {
      case "b":
        y = "bold";
        break;
      case "i":
        y = "italic";
        break;
      case "u":
        y = "underline";
        break;
      case "k":
        y = "link";
        break;
    }
    y && (r.preventDefault(), g._execAction(y));
  }
  function i(g) {
    const r = window.getSelection();
    if (!r || r.rangeCount === 0) return;
    const y = v(r.anchorNode, "A", g._surface), a = r.getRangeAt(0).cloneRange();
    g._closeLinkPopover && g._closeLinkPopover();
    const w = et(g.dom, "ln-editor-link-popover", "ln-editor");
    if (!w) return;
    const E = w.firstElementChild;
    if (!E) return;
    const S = E.querySelector('input[type="url"]'), A = E.querySelector('[data-ln-editor-action="confirm-link"]'), C = E.querySelector('[data-ln-editor-action="cancel-link"]');
    y && (S.value = y.getAttribute("href") || "");
    const T = g.dom.querySelector('[role="toolbar"]');
    T ? T.after(E) : g.dom.insertBefore(E, g._surface), S.focus();
    function x() {
      const H = window.getSelection();
      H.removeAllRanges(), H.addRange(a);
    }
    function I() {
      document.removeEventListener("mousedown", F), g._closeLinkPopover = null, E.remove();
    }
    function q() {
      const H = S.value.trim();
      if (I(), x(), g._surface.focus(), H)
        if (y)
          y.setAttribute("href", H), y.setAttribute("rel", "noopener noreferrer"), g._syncToTextarea(), L(g.dom, "ln-editor:changed", {
            html: g._textarea.value,
            target: g.dom
          });
        else {
          document.execCommand("createLink", !1, H);
          const U = window.getSelection();
          if (U && U.anchorNode) {
            const G = v(U.anchorNode, "A", g._surface);
            G && (G.setAttribute("rel", "noopener noreferrer"), g._syncToTextarea());
          }
        }
      else y && document.execCommand("unlink", !1, null);
    }
    function D() {
      I(), x(), g._surface.focus();
    }
    function N() {
      I();
    }
    function F(H) {
      const U = g.dom.contains(H.target) && H.target.closest('[data-ln-editor-action="link"]');
      !E.contains(H.target) && !U && N();
    }
    g._closeLinkPopover = I, A.addEventListener("click", q), C.addEventListener("click", D), S.addEventListener("keydown", function(H) {
      H.key === "Enter" ? (H.preventDefault(), q()) : H.key === "Escape" && (H.preventDefault(), D());
    }), document.addEventListener("mousedown", F);
  }
  B(t, e, l, "ln-editor", {
    attributes: n
  });
})();
(function() {
  const t = "lnFill";
  if (window[t] !== void 0) return;
  const e = { lnFillForm: !0, lnFillStore: !0 };
  function n(p) {
    const m = {}, c = p.dataset;
    for (const u in c) {
      if (!u.startsWith("lnFill") || e[u]) continue;
      const h = u.slice(6);
      h && (m[h.charAt(0).toLowerCase() + h.slice(1)] = c[u]);
    }
    return m;
  }
  function d(p, m) {
    const c = window.CSS && CSS.escape ? CSS.escape(m) : m, u = document.querySelectorAll('[data-ln-fill-id="' + c + '"]');
    if (u.length === 0) return null;
    for (let h = 0; h < u.length; h++) {
      const l = u[h].getAttribute("data-ln-fill-form");
      if (l) {
        const _ = document.getElementById(l);
        if (_ && p.contains(_)) return u[h];
      }
    }
    return u[0];
  }
  document.addEventListener("click", function(p) {
    if (p.ctrlKey || p.metaKey || p.button === 1) return;
    const m = p.target.closest("[data-ln-fill-form]");
    if (!m) return;
    const c = m.getAttribute("data-ln-fill-form"), u = document.getElementById(c);
    if (!u) return;
    const h = n(m), l = Object.keys(h).length > 0;
    window.lnCore.lnFill(u, l ? h : null);
  }), document.addEventListener("ln-fill:request", function(p) {
    const m = p.detail;
    if (!m) return;
    const c = p.target, u = m.id;
    if (u == null) {
      window.lnCore.lnFill(c, null);
      return;
    }
    const h = d(c, u);
    if (!h) return;
    const l = n(h);
    window.lnCore.lnFill(c, l);
  }), window[t] = !0;
})();
function ro(t, e = "-") {
  if (t == null) return "";
  const n = e || "-", d = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, n).replace(new RegExp(`${d}+`, "g"), n).replace(new RegExp(`^${d}+|${d}+$`, "g"), "");
}
(function() {
  const t = "data-ln-slug-from", e = "lnSlug";
  if (window[e] !== void 0) return;
  const n = {
    "data-ln-slug-from": { prop: "sourceName", type: "string", read: K, fallback: "", description: "Name of the source input field to derive URL slug from" }
  }, d = Y(n), p = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
  function m(c) {
    if (c.tagName !== "INPUT")
      return console.warn("[ln-slug] Can only be applied to <input>, got:", c.tagName), this;
    const u = c.form;
    if (!u)
      return console.warn("[ln-slug] Slug input is not inside a <form>:", c), this;
    X(this, c, d);
    const h = u.elements[this.sourceName];
    if (!h)
      return console.warn('[ln-slug] Source field "' + this.sourceName + '" not found in form:', c), this;
    if (typeof h.addEventListener != "function")
      return console.warn('[ln-slug] Source field "' + this.sourceName + '" is a RadioNodeList (same-name group) — single source field required:', c), this;
    this.dom = c, this.form = u, this.source = h, this._pristine = c.value === "", this._mirroring = !1;
    const l = this;
    return $e(c, p, {
      get: function() {
        return p.get.call(c);
      },
      set: function(_) {
        p.set.call(c, _), l._mirroring || (l._pristine = _ === "" || _ === null || _ === void 0);
      }
    }), this._onSource = function() {
      l._pristine && l._mirror();
    }, this._onSlug = function() {
      l._mirroring || (l._pristine = l.dom.value === "");
    }, this._onFormReset = function() {
      setTimeout(function() {
        l._pristine = l.dom.value === "";
      }, 0);
    }, h.addEventListener("input", this._onSource), c.addEventListener("input", this._onSlug), u.addEventListener("reset", this._onFormReset), this._pristine && h.value && h.value.trim() !== "" && this._mirror(), this;
  }
  m.prototype._mirror = function() {
    this._mirroring = !0, this.dom.value = ro(this.source.value), this.dom.dispatchEvent(new Event("input", { bubbles: !0 })), this._mirroring = !1;
  }, m.prototype.destroy = function() {
    this.dom[e] && (this.source.removeEventListener("input", this._onSource), this.dom.removeEventListener("input", this._onSlug), this._onFormReset && this.form && this.form.removeEventListener("reset", this._onFormReset), Object.defineProperty(this.dom, "value", p), delete this.dom[e]);
  }, B(t, e, m, "ln-slug", {
    attributes: n
  });
})();
function oo(t, e = Date.now()) {
  if (!t)
    return { value: 0, unit: "second", isOlderThanMonth: !1 };
  const n = typeof e == "number" ? e : e.getTime(), d = t.getTime(), p = Math.floor((d - n) / 1e3), m = Math.abs(p);
  return m < 10 ? { value: 0, unit: "second", isOlderThanMonth: !1 } : m < 60 ? { value: p, unit: "second", isOlderThanMonth: !1 } : m < 3600 ? { value: Math.round(p / 60), unit: "minute", isOlderThanMonth: !1 } : m < 86400 ? { value: Math.round(p / 3600), unit: "hour", isOlderThanMonth: !1 } : m < 604800 ? { value: Math.round(p / 86400), unit: "day", isOlderThanMonth: !1 } : m < 2592e3 ? { value: Math.round(p / 604800), unit: "week", isOlderThanMonth: !1 } : { value: Math.round(p / 2592e3), unit: "month", isOlderThanMonth: !0 };
}
function oe(t, e, n = /* @__PURE__ */ new Date()) {
  switch (t) {
    case "full":
      return { dateStyle: "long", timeStyle: "short" };
    case "date":
      return { dateStyle: "medium" };
    case "time":
      return { timeStyle: "short" };
    case "short":
    default: {
      const d = { month: "short", day: "numeric" };
      return e && e.getFullYear() !== n.getFullYear() && (d.year = "numeric"), d;
    }
  }
}
(function() {
  const t = "data-ln-time", e = "lnTime";
  if (window[e] !== void 0) return;
  const n = {
    "data-ln-time": { type: "enum", values: ["relative", "short", "medium", "long", "iso"], fallback: "relative", effect: S, description: "Time format style preset or activator" },
    "data-ln-time-locale": { type: "string", effect: S, description: "BCP 47 language tag override for time formatting" }
  }, d = {}, p = {};
  function m(T) {
    return T.getAttribute("data-ln-time-locale") || J(T);
  }
  function c(T, x) {
    const I = (T || "") + "|" + JSON.stringify(x);
    return d[I] || (d[I] = new Intl.DateTimeFormat(T, x)), d[I];
  }
  function u(T) {
    const x = T || "";
    return p[x] || (p[x] = new Intl.RelativeTimeFormat(T, { numeric: "auto", style: "narrow" })), p[x];
  }
  const h = /* @__PURE__ */ new Set();
  let l = null;
  function _() {
    l || (l = setInterval(b, 6e4));
  }
  function v() {
    l && (clearInterval(l), l = null);
  }
  function b() {
    for (const T of h) {
      if (!document.body.contains(T.dom)) {
        h.delete(T);
        continue;
      }
      r(T);
    }
    h.size === 0 && v();
  }
  function f(T, x) {
    const I = Tt(x), q = (x || "").toLowerCase().split("-")[0], D = c(x, oe("full", T)), N = D.resolvedOptions().locale.toLowerCase().split("-")[0];
    if (I && N !== q && I.monthsLong) {
      const F = I.monthsLong[T.getMonth()], H = T.getDate(), U = T.getFullYear(), G = String(T.getHours()).padStart(2, "0"), Z = String(T.getMinutes()).padStart(2, "0");
      return `${H} ${F} ${U}, ${G}:${Z}`;
    }
    return D.format(T);
  }
  function o(T, x) {
    const I = oe("short", T), q = Tt(x), D = (x || "").toLowerCase().split("-")[0], N = c(x, I), F = N.resolvedOptions().locale.toLowerCase().split("-")[0];
    if (q && F !== D && q.monthsShort) {
      const H = q.monthsShort[T.getMonth()], U = T.getDate(), G = I.year ? " " + T.getFullYear() : "";
      return `${U} ${H}${G}`;
    }
    return N.format(T);
  }
  function s(T, x) {
    return c(x, oe("date", T)).format(T);
  }
  function i(T, x) {
    return c(x, oe("time", T)).format(T);
  }
  function g(T, x) {
    const I = oo(T);
    return I.isOlderThanMonth ? o(T, x) : u(x).format(I.value, I.unit);
  }
  function r(T) {
    const x = T.dom.getAttribute("datetime");
    if (!x) return;
    const I = it(x);
    if (!I) return;
    const q = T.dom.getAttribute(t) || "short", D = m(T.dom);
    let N;
    switch (q) {
      case "relative":
        N = g(I, D);
        break;
      case "full":
        N = f(I, D);
        break;
      case "date":
        N = s(I, D);
        break;
      case "time":
        N = i(I, D);
        break;
      default:
        N = o(I, D);
        break;
    }
    T._formattedText = N, T.dom.textContent !== N && (T.dom.textContent = N), q !== "full" && (T.dom.title = f(I, D));
  }
  const y = /* @__PURE__ */ new Set();
  let a = !1;
  function w() {
    me(), !a && (a = !0, document.addEventListener("ln-core:locale-change", function() {
      y.forEach(function(T) {
        r(T);
      });
    }));
  }
  function E(T) {
    return this.dom = T, y.add(this), w(), r(this), T.getAttribute(t) === "relative" && (h.add(this), _()), this;
  }
  E.prototype.render = function() {
    r(this);
  }, E.prototype.destroy = function() {
    y.delete(this), this._onLocaleChange && document.removeEventListener("ln-core:locale-change", this._onLocaleChange), h.delete(this), h.size === 0 && v(), delete this.dom[e];
  };
  function S(T) {
    const x = T[e];
    if (!x) return;
    T.getAttribute(t) === "relative" ? (h.add(x), _()) : (h.delete(x), h.size === 0 && v()), r(x);
  }
  function A(T) {
    T.nodeType === 1 && T.hasAttribute && T.hasAttribute(t) && T[e] && r(T[e]);
  }
  function C(T) {
    const x = T[e];
    x && T.textContent !== x._formattedText && r(x);
  }
  B(t, e, E, "ln-time", {
    attributes: n,
    extraAttributes: ["datetime", "lang"],
    onAttributeChange: S,
    onSubtreeChange: C,
    onInit: A
  });
})();
function so(t, e, n) {
  if (!Array.isArray(t) || !e || !e.field) return t;
  const { field: d, direction: p } = e, m = p === "desc", c = t.map((h) => h ? h[d] : void 0), u = ge(c);
  return [...t].sort((h, l) => {
    const _ = h ? h[d] : void 0, v = l ? l[d] : void 0, b = _e(_, v, u, n);
    return m ? -b : b;
  });
}
function He(t, e) {
  if (!Array.isArray(t) || !e || typeof e != "object") return t;
  const n = Object.keys(e).filter((d) => Array.isArray(e[d]) && e[d].length > 0);
  return n.length ? t.filter((d) => d ? n.every((p) => tn(d[p], e[p])) : !1) : t;
}
function ao(t, e, n) {
  if (!Array.isArray(t) || !e || !n || !n.length) return t;
  const d = Ne(e);
  return d.length ? t.filter((p) => p ? d.every(
    (m) => n.some((c) => {
      const u = p[c];
      return u != null && ai(String(u), [m]);
    })
  ) : !1) : t;
}
function lo(t, e, n) {
  if (!Array.isArray(t) || !t.length) return 0;
  if (n === "count") return t.length;
  const d = t.map((m) => m && m[e] != null ? parseFloat(m[e]) : NaN).filter((m) => Number.isFinite(m)), p = d.reduce((m, c) => m + c, 0);
  return n === "sum" ? p : n === "avg" && d.length ? p / d.length : 0;
}
function co(t, e = {}, n = [], d) {
  if (!Array.isArray(t))
    return { records: [], total: 0, filtered: 0 };
  const p = t.length;
  let m = t;
  e.filters && (m = He(m, e.filters)), e.search && (m = ao(m, e.search, n));
  const c = m.length;
  if (e.sort && (m = so(m, e.sort, d)), e.offset || e.limit) {
    const u = e.offset || 0, h = e.limit || m.length;
    m = m.slice(u, u + h);
  }
  return { records: m, total: p, filtered: c };
}
function uo(t, e) {
  return !Array.isArray(t) || !e || typeof e != "object" ? t : t.map((n) => {
    if (!n) return null;
    const d = { ...n };
    for (const [p, m] of Object.entries(e))
      if (typeof m == "function")
        try {
          d[p] = m(n);
        } catch {
          d[p] = void 0;
        }
    return d;
  });
}
function fo(t, e, n, d = "_meta") {
  if (!Array.isArray(t) || !t.includes(d)) return !0;
  for (const p of Object.keys(e || {})) {
    if (!t.includes(p)) return !0;
    const m = e[p] && e[p].indexes || [], c = n && n[p] || [];
    if (m.some((u) => !c.includes(u))) return !0;
  }
  return !1;
}
function ho(t) {
  return { ok: !1, error: t && t.message ? t.message : String(t) };
}
function po(t) {
  if (!t || typeof t != "string") return null;
  const e = t.trim();
  if (!e) return null;
  try {
    const n = JSON.parse(e);
    return Array.isArray(n) ? n : null;
  } catch {
    return null;
  }
}
(function() {
  const t = "data-ln-data-store", e = "lnDataStore";
  if (window[e] !== void 0) return;
  function n(k, R, O) {
    const P = k.getAttribute(R);
    if (P === "never" || P === "-1") return -1;
    const M = parseInt(P, 10);
    return isNaN(M) ? O : M;
  }
  const d = {
    "data-ln-data-store": { type: "marker", effect: sn, description: "Identifies the element as a data-store definition container" },
    "data-ln-data-store-indexes": { type: "list", effect: sn, description: "Comma-separated index field names for the IndexedDB store" },
    "data-ln-data-store-seed": { type: "string", description: "Selector or element ID of an external seed script block" },
    "data-ln-data-store-stale": { prop: "_staleThreshold", type: "integer", read: n, fallback: 300, description: "Cache staleness threshold in seconds, or -1/never" },
    "data-ln-data-store-search-fields": { prop: "_searchFields", type: "list", read: Qe, description: "Record fields to index for client-side search" },
    "data-ln-data-store-no-local-query": { prop: "noLocalQuery", type: "boolean", read: At, description: "Bypasses local IndexedDB query resolution, forcing remote fetching" },
    "data-ln-data-store-frozen": { type: "marker", description: "Applied at runtime to indicate store schema is locked in IndexedDB" }
  }, p = Y(d), m = "ln_app_cache", c = "_meta", u = "1.0";
  let h = null, l = null;
  const _ = {};
  function v(k) {
    k && k.name === "QuotaExceededError" && L(document, "ln-data-store:quota-exceeded", { error: k });
  }
  function b() {
    const k = {};
    for (const R of document.querySelectorAll(`[${t}]`)) {
      const O = R.id;
      if (O) {
        const P = R.getAttribute("data-ln-data-store-indexes") || "";
        k[O] = {
          indexes: P.split(",").map((M) => M.trim()).filter(Boolean)
        };
      }
    }
    return k;
  }
  function f() {
    return l || (l = new Promise((k) => {
      if (typeof indexedDB > "u")
        return console.warn("[ln-data-store] IndexedDB is not available in this environment"), k(null);
      const R = b(), O = Object.keys(R), P = indexedDB.open(m);
      P.onerror = () => {
        console.warn("[ln-data-store] IndexedDB open failed"), k(null);
      }, P.onsuccess = (M) => {
        const z = M.target.result, $ = Array.from(z.objectStoreNames), Q = O.filter((pt) => $.includes(pt));
        let ot = {};
        if (Q.length > 0) {
          const pt = z.transaction(Q, "readonly");
          for (const ht of Q)
            ot[ht] = Array.from(pt.objectStore(ht).indexNames);
        }
        if (!fo($, R, ot, c))
          return o(z), h = z, k(z);
        const Ui = z.version;
        z.close();
        const ee = indexedDB.open(m, Ui + 1);
        let Dt = !1, Ot = null;
        ee.onblocked = () => {
          console.warn("[ln-data-store] Database upgrade blocked — waiting for other tabs to close connection"), L(document, "ln-data-store:blocked", { db: m }), Ot || (Ot = setTimeout(() => {
            Dt || (console.warn("[ln-data-store] Database upgrade timed out while blocked"), Dt = !0, l = null, k(null));
          }, 5e3));
        }, ee.onerror = () => {
          Dt || (Ot && clearTimeout(Ot), Dt = !0, l = null, console.warn("[ln-data-store] Database upgrade failed"), k(null));
        }, ee.onupgradeneeded = (pt) => {
          const ht = pt.target.result, zi = pt.target.transaction;
          ht.objectStoreNames.contains(c) || ht.createObjectStore(c, { keyPath: "key" });
          for (const zt of O)
            if (ht.objectStoreNames.contains(zt)) {
              const ne = zi.objectStore(zt);
              for (const Nt of R[zt].indexes)
                ne.indexNames.contains(Nt) || ne.createIndex(Nt, Nt, { unique: !1 });
            } else {
              const ne = ht.createObjectStore(zt, { keyPath: "id" });
              for (const Nt of R[zt].indexes)
                ne.createIndex(Nt, Nt, { unique: !1 });
            }
        }, ee.onsuccess = (pt) => {
          if (Dt) {
            pt.target.result && pt.target.result.close();
            return;
          }
          Ot && clearTimeout(Ot), Dt = !0;
          const ht = pt.target.result;
          o(ht), h = ht, k(ht);
        };
      };
    }), l);
  }
  function o(k) {
    k.onversionchange = () => {
      k.close(), h = null, l = null;
    };
  }
  function s() {
    return h ? Promise.resolve(h) : (l = null, f());
  }
  async function i(k) {
    if (!Mt() || !k) return k;
    const R = { ...k }, O = R.id, P = await rr(R);
    return !P || !P.encrypted ? k : {
      ...P,
      id: O
    };
  }
  async function g(k) {
    return !k || !k.encrypted || !Mt() ? k : or(k, { silent: !0 });
  }
  const r = (k, R) => s().then((O) => O ? O.transaction(k, R).objectStore(k) : null);
  function y(k) {
    return new Promise((R, O) => {
      k.onsuccess = () => R(k.result), k.onerror = () => {
        v(k.error), O(k.error);
      };
    });
  }
  const a = (k) => r(k, "readonly").then((R) => R ? y(R.getAll()) : []).then((R) => Mt() ? Promise.all(R.map((O) => g(O))) : R), w = (k, R) => r(k, "readonly").then((O) => O ? y(O.get(R)).then((P) => P !== void 0 ? P : typeof R == "string" && R.trim() !== "" && !isNaN(Number(R)) ? y(O.get(Number(R))) : typeof R == "number" ? y(O.get(String(R))) : null) : null).then((O) => O ? g(O) : null), E = (k, R) => (Mt() ? i(R) : Promise.resolve(R)).then((P) => r(k, "readwrite").then((M) => M ? y(M.put(P)) : null)), S = (k, R) => r(k, "readwrite").then((O) => O ? y(O.delete(R)).then(() => {
    if (typeof R == "string" && R.trim() !== "" && !isNaN(Number(R)))
      return y(O.delete(Number(R)));
    if (typeof R == "number")
      return y(O.delete(String(R)));
  }) : null), A = (k) => r(k, "readwrite").then((R) => R ? y(R.clear()) : null), C = (k) => r(k, "readonly").then((R) => R ? y(R.count()) : 0), T = (k) => r(c, "readonly").then((R) => R ? y(R.get(k)) : null), x = (k, R) => r(c, "readwrite").then((O) => {
    if (O)
      return R.key = k, y(O.put(R));
  });
  function I(k) {
    return this.dom = k, this._name = k.id, this._name || console.warn("[ln-data-store] missing id — the store cannot be addressed", k), X(this, k, p), this._handlers = null, this.isLoaded = !1, this.canServe = !1, this.isInitialized = !1, this.initializationError = null, this.hasCache = !1, this.isSyncing = !1, this.lastSyncedAt = null, this.totalCount = 0, this.presenters = null, this._mutationChain = Promise.resolve(), _[this._name] = this, q(this), this.ready = nt(this), this;
  }
  function q(k) {
    k._handlers = {
      create: (R) => D(k, "create", R.detail, () => F(k, R.detail)),
      update: (R) => D(k, "update", R.detail, () => H(k, R.detail)),
      delete: (R) => D(k, "delete", R.detail, () => U(k, R.detail)),
      "bulk-delete": (R) => D(k, "bulk-delete", R.detail, () => G(k, R.detail)),
      "sync-failed": (R) => {
        k.isSyncing = !1, L(k.dom, "ln-data-store:sync-error", {
          store: k._name,
          error: R.detail && R.detail.error,
          status: R.detail && R.detail.status
        });
      }
    };
    for (const [R, O] of Object.entries(k._handlers))
      k.dom.addEventListener(`ln-data-store:request-${R}`, O);
  }
  function D(k, R, O, P) {
    const M = O && O.requestId;
    return k._mutationChain = k._mutationChain.then(() => k.ready).then(() => {
      if (k.initializationError) throw k.initializationError;
      return P();
    }).catch((z) => Z(k, R, M, z)), k._mutationChain;
  }
  function N(k) {
    return C(k._name).then((R) => (k.totalCount = R, k.hasCache = !0, k.isLoaded = !0, k.canServe = !0, x(k._name, {
      schema_version: u,
      last_synced_at: k.lastSyncedAt,
      has_cache: !0,
      record_count: k.totalCount
    })));
  }
  function F(k, { tempId: R, data: O = {}, requestId: P } = {}) {
    const M = { ...O, id: R };
    return E(k._name, M).then(() => N(k)).then(() => {
      L(k.dom, "ln-data-store:created", { store: k._name, record: M, tempId: R, requestId: P });
    });
  }
  function H(k, { id: R, data: O = {}, requestId: P } = {}) {
    return w(k._name, R).then((M) => {
      if (!M) throw new Error(`Record not found: ${R}`);
      const z = M.id, $ = { ...M, ...O, id: z }, Q = O.id, ot = Q !== void 0 && Q !== z;
      return (ot ? Mi(k._name, z, { ...$, id: Q }) : E(k._name, $)).then(() => N(k)).then(() => {
        L(k.dom, "ln-data-store:updated", { store: k._name, record: ot ? { ...$, id: Q } : $, previous: M, requestId: P });
      });
    });
  }
  function U(k, { id: R, requestId: O } = {}) {
    return w(k._name, R).then((P) => {
      if (!P) {
        L(k.dom, "ln-data-store:deleted", { store: k._name, id: R, requestId: O, missing: !0 });
        return;
      }
      const M = P.id;
      return S(k._name, M).then(() => N(k)).then(() => {
        L(k.dom, "ln-data-store:deleted", { store: k._name, id: M, requestId: O });
      });
    });
  }
  function G(k, { ids: R = [], requestId: O } = {}) {
    return R.length ? Promise.all(R.map((P) => w(k._name, P))).then((P) => {
      const M = P.filter(Boolean).map((z) => z.id);
      return St(k._name, M).then(() => N(k)).then(() => {
        L(k.dom, "ln-data-store:deleted", { store: k._name, ids: M, requestId: O });
      });
    }) : (L(k.dom, "ln-data-store:deleted", { store: k._name, ids: [], requestId: O }), Promise.resolve());
  }
  function Z(k, R, O, P) {
    console.error("[ln-data-store] " + R + " failed:", P), L(k.dom, "ln-data-store:mutation-error", {
      store: k._name,
      action: R,
      requestId: O,
      error: P
    });
  }
  function lt(k) {
    let R = null;
    const O = k.dom.getAttribute("data-ln-data-store-seed");
    if (O && (R = document.getElementById(O), !R))
      try {
        R = document.querySelector(O);
      } catch {
      }
    return R || (R = k.dom.querySelector('script[type="application/json"]') || k.dom.querySelector("script")), R && R.textContent ? po(R.textContent) : null;
  }
  function nt(k) {
    const R = lt(k);
    return k._seedRecords = R, R ? (k.lastSyncedAt = Math.floor(Date.now() / 1e3), k.totalCount = R.length, k.hasCache = !0, k.isLoaded = !0, k.canServe = !0, k.isInitialized = !0, setTimeout(() => {
      L(k.dom, "ln-data-store:ready", { store: k._name, count: k.totalCount, source: "seed" }), L(k.dom, "ln-data-store:initialized", { store: k._name, hasCache: !0, lastSyncedAt: k.lastSyncedAt, count: k.totalCount, source: "seed" });
    }, 0), f().then((O) => {
      if (O)
        return A(k._name).then(() => j(k._name, R)).then(() => x(k._name, {
          schema_version: u,
          last_synced_at: k.lastSyncedAt,
          has_cache: !0,
          record_count: k.totalCount
        }));
    }).catch(() => {
    }), Promise.resolve({ ok: !0, source: "seed" })) : f().then((O) => {
      if (!O) throw new Error("IndexedDB is unavailable");
      return T(k._name);
    }).then((O) => {
      if (!R)
        if (k.initializationError = null, O && O.schema_version === u)
          k.lastSyncedAt = O.last_synced_at || null, k.totalCount = O.record_count || 0, k.hasCache = O.has_cache === !0 || k.totalCount > 0, k.hasCache && (k.isLoaded = !0, k.canServe = !0, L(k.dom, "ln-data-store:ready", { store: k._name, count: k.totalCount, source: "cache" })), k.isInitialized = !0, L(k.dom, "ln-data-store:initialized", { store: k._name, hasCache: k.hasCache, lastSyncedAt: k.lastSyncedAt, count: k.totalCount });
        else {
          if (O && O.schema_version !== u)
            return A(k._name).then(() => x(k._name, { schema_version: u, last_synced_at: null, has_cache: !1, record_count: 0 })).then(() => {
              k.isInitialized = !0, k.hasCache = !1, L(k.dom, "ln-data-store:initialized", { store: k._name, hasCache: !1, lastSyncedAt: null, count: 0 });
            });
          k.isInitialized = !0, k.hasCache = !1, L(k.dom, "ln-data-store:initialized", { store: k._name, hasCache: !1, lastSyncedAt: null, count: 0 });
        }
    }).catch((O) => R ? (k.lastSyncedAt = Math.floor(Date.now() / 1e3), k.totalCount = R.length, k.hasCache = !0, k.isLoaded = !0, k.canServe = !0, k.isInitialized = !0, L(k.dom, "ln-data-store:ready", { store: k._name, count: k.totalCount, source: "seed" }), L(k.dom, "ln-data-store:initialized", { store: k._name, hasCache: !0, lastSyncedAt: k.lastSyncedAt, count: k.totalCount, source: "seed" }), { ok: !0, source: "seed" }) : (k.isInitialized = !0, k.isLoaded = !1, k.canServe = !1, k.hasCache = !1, k.isSyncing = !1, k.initializationError = O, L(k.dom, "ln-data-store:initialization-error", { store: k._name, error: O }), { ok: !1, error: O }));
  }
  function V(k) {
    k.isSyncing = !0, L(k.dom, "ln-data-store:request-remote-sync", { since: k.lastSyncedAt });
  }
  function j(k, R) {
    return s().then((O) => O ? (Mt() ? Promise.all(R.map((M) => i(M))) : Promise.resolve(R)).then((M) => new Promise((z, $) => {
      const Q = O.transaction(k, "readwrite"), ot = Q.objectStore(k);
      M.forEach((Rt) => ot.put(Rt)), Q.oncomplete = () => z(), Q.onerror = () => {
        v(Q.error), $(Q.error);
      };
    })) : void 0);
  }
  function St(k, R) {
    return s().then((O) => {
      if (O)
        return new Promise((P, M) => {
          const z = O.transaction(k, "readwrite"), $ = z.objectStore(k);
          R.forEach((Q) => {
            $.delete(Q), typeof Q == "string" && Q.trim() !== "" && !isNaN(Number(Q)) ? $.delete(Number(Q)) : typeof Q == "number" && $.delete(String(Q));
          }), z.oncomplete = () => P(), z.onerror = () => M(z.error);
        });
    });
  }
  function Mi(k, R, O) {
    return (Mt() ? i(O) : Promise.resolve(O)).then((M) => s().then((z) => {
      if (z)
        return new Promise(($, Q) => {
          const ot = z.transaction(k, "readwrite"), Rt = ot.objectStore(k);
          Rt.put(M), Rt.delete(R), ot.oncomplete = () => $(), ot.onerror = () => {
            v(ot.error), Q(ot.error);
          };
        });
    }));
  }
  const Fi = new Intl.Collator(void 0, { numeric: !0, sensitivity: "base" });
  function Pi(k, R, O) {
    return lo(k, R, O);
  }
  function te(k, R) {
    return uo(R, k.presenters && k.presenters.computed);
  }
  function on(k, R, O) {
    return co(R, O, k._searchFields, Fi);
  }
  I.prototype.getAll = function(k = {}) {
    const R = this;
    if (R._seedRecords) {
      const O = on(R, R._seedRecords, k);
      return Promise.resolve({
        data: te(R, O.records),
        total: O.total,
        filtered: O.filtered
      });
    }
    return a(R._name).then((O) => {
      const P = on(R, O, k);
      return {
        data: te(R, P.records),
        total: P.total,
        filtered: P.filtered
      };
    });
  }, I.prototype.getById = function(k) {
    return w(this._name, k).then((R) => R ? te(this, [R])[0] : null);
  }, I.prototype.count = function(k) {
    if (this._seedRecords) {
      const O = k && Object.keys(k).length > 0;
      return Promise.resolve(O ? He(this._seedRecords, k).length : this._seedRecords.length);
    }
    return k && Object.keys(k).length > 0 ? a(this._name).then((O) => He(O, k).length) : C(this._name);
  }, I.prototype.aggregate = function(k, R) {
    return a(this._name).then((O) => Pi(O, k, R));
  }, I.prototype.setPresenters = function(k) {
    this.presenters = k;
  }, I.prototype.applySync = function(k, R, O, P) {
    P = P || {};
    const M = this;
    let z = s().then(($) => {
      if (!$) throw new Error("IndexedDB unavailable");
    });
    return k.length > 0 && (z = z.then(() => j(M._name, k))), R.length > 0 && (z = z.then(() => St(M._name, R))), z.then(() => C(M._name)).then(($) => (M.totalCount = P.total !== void 0 ? P.total : $, M.hasCache = !0, x(M._name, {
      schema_version: u,
      last_synced_at: O,
      has_cache: !0,
      record_count: M.totalCount
    }))).then(() => {
      const $ = !M.isLoaded;
      return M.isLoaded = !0, M.canServe = !0, M.isSyncing = !1, M.lastSyncedAt = O, $ ? (L(M.dom, "ln-data-store:loaded", { store: M._name, count: M.totalCount, meta: P }), L(M.dom, "ln-data-store:ready", { store: M._name, count: M.totalCount, source: "server", meta: P })) : L(M.dom, "ln-data-store:synced", {
        store: M._name,
        added: k.length,
        deleted: R.length,
        changed: !0,
        meta: P
      }), { ok: !0 };
    }).catch(($) => {
      M.isSyncing = !1;
      const Q = $ && $.message ? $.message : String($);
      return console.error("[ln-data-store] applySync failed:", $), L(M.dom, "ln-data-store:sync-error", {
        store: M._name,
        error: Q
      }), ho($);
    });
  }, I.prototype.applyQuery = function(k, R) {
    R = R || {};
    const O = this;
    let P = Promise.resolve();
    return k.length > 0 && (P = P.then(() => j(O._name, k))), P.then(() => C(O._name)).then((M) => (O.totalCount = R.total !== void 0 ? R.total : M, k.length > 0 && (O.canServe = !0), te(O, k))).catch((M) => (console.error("[ln-data-store] applyQuery failed:", M), []));
  }, I.prototype.forceSync = function() {
    this.isSyncing || V(this);
  }, I.prototype.fullReload = function() {
    const k = this;
    return A(k._name).then(() => x(k._name, {
      schema_version: u,
      last_synced_at: null,
      has_cache: !1,
      record_count: 0
    })).then(() => {
      k.isLoaded = !1, k.hasCache = !1, k.lastSyncedAt = null, k.totalCount = 0, V(k);
    });
  }, I.prototype.destroy = function() {
    if (this._handlers) {
      for (const [k, R] of Object.entries(this._handlers))
        this.dom.removeEventListener(`ln-data-store:request-${k}`, R);
      this._handlers = null;
    }
    delete _[this._name], delete this.dom[e];
  };
  function Bi() {
    return s().then((k) => {
      if (!k) return;
      const R = Array.from(k.objectStoreNames);
      return new Promise((O, P) => {
        const M = k.transaction(R, "readwrite");
        R.forEach((z) => M.objectStore(z).clear()), M.oncomplete = () => O(), M.onerror = () => P(M.error);
      });
    }).then(() => {
      Object.values(_).forEach((k) => {
        k.isLoaded = !1, k.canServe = !1, k.isInitialized = !1, k.initializationError = null, k.hasCache = !1, k.isSyncing = !1, k.lastSyncedAt = null, k.totalCount = 0;
      });
    });
  }
  const Hi = "data-ln-data-store-frozen";
  function sn(k, R) {
    k.setAttribute(Hi, R);
  }
  B(t, e, I, "ln-data-store", {
    attributes: d
  }), window[e].clearAll = Bi, window[e].init = window[e], window[e].setStorageKey = fn, typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.setStorageKey = fn);
})();
const mo = {
  offset: "offset",
  limit: "limit",
  search: "search",
  sortField: "sort_field",
  sortDir: "sort_dir"
};
function Ct(...t) {
  return t.filter((e) => e != null && e !== "").map((e, n) => {
    const d = String(e);
    return n === 0 ? d.replace(/\/+$/, "") : d.replace(/^\/+/, "").replace(/\/+$/, "");
  }).filter(Boolean).join("/");
}
function go(t, e) {
  if (!t || typeof t != "object") return "";
  const n = Object.assign({}, mo);
  if (e && typeof e == "object")
    for (const p in e)
      e[p] !== void 0 && e[p] !== null && e[p] !== "" && (n[p] = e[p]);
  const d = new URLSearchParams();
  return t.search && d.append(n.search, t.search), t.offset != null && d.append(n.offset, t.offset), t.limit != null && d.append(n.limit, t.limit), t.sort && t.sort.field && t.sort.direction && (d.append(n.sortField, t.sort.field), d.append(n.sortDir, t.sort.direction)), t.filters && typeof t.filters == "object" && Object.keys(t.filters).forEach((p) => {
    const m = t.filters[p];
    Array.isArray(m) && m.length > 0 && d.append(p, m.join(","));
  }), d.toString();
}
function _o(t, e, n) {
  let d = Ct(t, e);
  return n && (d += (d.indexOf("?") !== -1 ? "&" : "?") + n), d;
}
function In(t) {
  const e = t && t.content !== void 0 ? t.content : t, n = t && t.message ? t.message : null;
  return { record: e, message: n };
}
(function() {
  const t = "data-ln-api-connector", e = "lnApiConnector", n = "lnConnector";
  if (window[e] !== void 0) return;
  function d(f) {
    const o = f[e];
    o && o.refreshConfig();
  }
  function p(f) {
    return f.getAttribute("data-ln-api-path") || f.getAttribute("data-ln-api-endpoint") || "";
  }
  const m = {
    "data-ln-api-connector": { type: "marker", description: "Mounts API connector bridging REST backend and ln-ashlar data coordinators" },
    "data-ln-api-base-url": { prop: "baseUrl", read: K, type: "string", fallback: "", effect: d, description: "Base URL endpoint for API requests" },
    "data-ln-api-path": { prop: "path", read: p, type: "string", fallback: "", effect: d, description: "Resource path appended to base URL" },
    "data-ln-api-endpoint": { read: p, type: "string", fallback: "", effect: d, description: "Alias for data-ln-api-path" },
    "data-ln-api-headers": { prop: "rawHeaders", read: K, type: "json", fallback: null, effect: d, description: "Custom HTTP headers in JSON format or semicolon-separated pairs" },
    "data-ln-api-param-offset": { effect: d, type: "string", fallback: "offset", description: "Query parameter name for pagination offset" },
    "data-ln-api-param-limit": { effect: d, type: "string", fallback: "limit", description: "Query parameter name for pagination page size" },
    "data-ln-api-param-search": { effect: d, type: "string", fallback: "search", description: "Query parameter name for text search filter" },
    "data-ln-api-param-sort-field": { effect: d, type: "string", fallback: "sort_field", description: "Query parameter name for sort field" },
    "data-ln-api-param-sort-dir": { effect: d, type: "string", fallback: "sort_dir", description: "Query parameter name for sort direction" },
    "data-ln-api-connector-query-debounce": { effect: d, type: "integer", fallback: 200, min: 0, description: "Debounce delay in milliseconds before dispatching query requests" }
  }, c = Y(m);
  function u(f) {
    return f.ok ? f.status === 204 ? null : f.json() : f.json().catch(() => null).then((o) => {
      const s = new Error("HTTP " + f.status + ": " + f.statusText);
      throw s.status = f.status, s.data = o, s;
    });
  }
  const h = /* @__PURE__ */ new WeakMap();
  let l = 0;
  function _(f, o) {
    return !f || o == null ? f || "query" : (h.has(f) || h.set(f, ++l), "page:" + h.get(f) + ":" + o);
  }
  function v(f) {
    return this.dom = f, X(this, f, c), f[e] = this, f[n] = this, this.namespace = "ln-api-connector", this._inflight = /* @__PURE__ */ new Map(), this._queryTimers = /* @__PURE__ */ new Map(), this.refreshConfig(), this._handlers = null, b(this), this;
  }
  v.prototype.refreshConfig = function() {
    const f = this.dom;
    this.credentials = "same-origin", this.headers = Fn(this.rawHeaders);
    const o = {}, s = f.getAttribute("data-ln-api-param-offset");
    s && (o.offset = s);
    const i = f.getAttribute("data-ln-api-param-limit");
    i && (o.limit = i);
    const g = f.getAttribute("data-ln-api-param-search");
    g && (o.search = g);
    const r = f.getAttribute("data-ln-api-param-sort-field");
    r && (o.sortField = r);
    const y = f.getAttribute("data-ln-api-param-sort-dir");
    y && (o.sortDir = y), this.paramKeys = o;
    const a = f.getAttribute("data-ln-api-connector-query-debounce");
    this.queryDebounce = a !== null ? +a : 200, L(this.dom, "ln-api-connector:config-changed", {
      baseUrl: this.baseUrl,
      path: this.path,
      headers: this.headers,
      paramKeys: this.paramKeys
    });
  }, v.prototype._reqHeaders = function(f) {
    const o = Object.assign({}, this.headers);
    return !o.Accept && !o.accept && (o.Accept = "application/json"), !o["Content-Type"] && !o["content-type"] && (o["Content-Type"] = "application/json"), f && (o["X-Idempotency-Key"] = f), o;
  }, v.prototype.cancel = function(f) {
    return f && this._inflight.has(f) ? (this._inflight.get(f).abort(), this._inflight.delete(f), !0) : !1;
  }, v.prototype.fetchDelta = function(f, o) {
    const s = this;
    let i = Ct(s.baseUrl, s.path);
    f != null && f !== "" && (i += (i.indexOf("?") !== -1 ? "&" : "?") + "since=" + encodeURIComponent(f));
    const g = o || "sync";
    s._inflight.has(g) && s._inflight.get(g).abort();
    const r = new AbortController();
    return s._inflight.set(g, r), window.fetch(i, {
      method: "GET",
      headers: s._reqHeaders(),
      credentials: s.credentials,
      signal: r.signal
    }).then(u).finally(function() {
      s._inflight.get(g) === r && s._inflight.delete(g);
    });
  }, v.prototype.query = function(f, o) {
    const s = this, i = go(f, s.paramKeys), g = _o(s.baseUrl, s.path, i), r = _(o, f && f.offset);
    s._inflight.has(r) && s._inflight.get(r).abort();
    const y = new AbortController();
    return s._inflight.set(r, y), window.fetch(g, {
      method: "GET",
      headers: s._reqHeaders(),
      credentials: s.credentials,
      signal: y.signal
    }).then(u).finally(function() {
      s._inflight.get(r) === y && s._inflight.delete(r);
    });
  }, v.prototype.create = function(f, o, s) {
    const i = this;
    return window.fetch(Ct(i.baseUrl, o || i.path), {
      method: "POST",
      headers: i._reqHeaders(s),
      credentials: i.credentials,
      body: JSON.stringify(f)
    }).then(u);
  }, v.prototype.update = function(f, o, s, i, g) {
    const r = this;
    s != null && (o = Object.assign({}, o, { expected_version: s }));
    const y = i ? Ct(r.baseUrl, i) : Ct(r.baseUrl, r.path, f);
    return window.fetch(y, {
      method: "PUT",
      headers: r._reqHeaders(g),
      credentials: r.credentials,
      body: JSON.stringify(o)
    }).then(u);
  }, v.prototype.delete = function(f, o, s) {
    const i = this;
    return window.fetch(Ct(i.baseUrl, o || i.path, f), {
      method: "DELETE",
      headers: i._reqHeaders(s),
      credentials: i.credentials
    }).then(u);
  }, v.prototype.bulkDelete = function(f, o, s) {
    const i = this;
    return window.fetch(Ct(i.baseUrl, o || i.path, "bulk-delete"), {
      method: "DELETE",
      headers: i._reqHeaders(s),
      credentials: i.credentials,
      body: JSON.stringify({ ids: f })
    }).then(u);
  };
  function b(f) {
    f._handlers = {
      sync: function(o) {
        const s = o.detail || {}, i = s.meta && s.meta.targetEl ? s.meta.targetEl : null;
        f.fetchDelta(s.since, i).then(function(g) {
          L(f.dom, "ln-api-connector:fetched", { data: g, since: s.since, meta: s.meta || null });
        }).catch(function(g) {
          g && g.name === "AbortError" || L(f.dom, "ln-api-connector:error", {
            action: "sync",
            error: g.message,
            status: g.status || 0,
            data: g.data || null,
            since: s.since,
            meta: s.meta || null
          });
        });
      },
      query: function(o) {
        const s = o.detail || {}, i = s.query || s, g = s.meta && s.meta.targetEl ? s.meta.targetEl : null, r = _(g, i.offset), y = f.queryDebounce;
        function a(E, S, A) {
          f.query(S, A).then(function(C) {
            const T = C || {};
            L(f.dom, "ln-api-connector:fetched", {
              data: T.data || (Array.isArray(T) ? T : []),
              total: T.total,
              filtered: T.filtered,
              offset: S.offset,
              queryGen: S.queryGen,
              meta: E.meta || null
            });
          }).catch(function(C) {
            C && C.name === "AbortError" || L(f.dom, "ln-api-connector:error", {
              action: "query",
              error: C.message,
              status: C.status || 0,
              data: C.data || null,
              meta: E.meta || null
            });
          });
        }
        if (y === 0) {
          a(s, i, g);
          return;
        }
        f._queryTimers.has(r) && clearTimeout(f._queryTimers.get(r));
        const w = setTimeout(function() {
          f._queryTimers.delete(r), a(s, i, g);
        }, y);
        f._queryTimers.set(r, w);
      },
      cancel: function(o) {
        const s = o.detail || {}, i = s.meta && s.meta.targetEl ? s.meta.targetEl : s.targetEl || s.key;
        i && f.cancel(i);
      },
      create: function(o) {
        const s = o.detail || {};
        f.create(s.data, s.url, s.idempotencyKey).then(function(i) {
          const g = In(i);
          L(f.dom, "ln-api-connector:created", {
            record: g.record,
            tempId: s.tempId,
            message: g.message,
            meta: s.meta || null
          });
        }).catch(function(i) {
          i && i.name === "AbortError" || L(f.dom, "ln-api-connector:error", {
            action: "create",
            error: i.message,
            status: i.status || 0,
            data: i.data || null,
            tempId: s.tempId,
            meta: s.meta || null
          });
        });
      },
      update: function(o) {
        const s = o.detail || {};
        f.update(s.id, s.data, s.expected_version, s.url, s.idempotencyKey).then(function(i) {
          const g = In(i);
          L(f.dom, "ln-api-connector:updated", {
            record: g.record,
            id: s.id,
            message: g.message,
            meta: s.meta || null
          });
        }).catch(function(i) {
          i && i.name === "AbortError" || L(f.dom, "ln-api-connector:error", {
            action: "update",
            error: i.message,
            status: i.status || 0,
            data: i.data || null,
            id: s.id,
            conflictData: i.status === 409 ? i.data : null,
            meta: s.meta || null
          });
        });
      },
      delete: function(o) {
        const s = o.detail || {};
        f.delete(s.id, s.url, s.idempotencyKey).then(function(i) {
          const g = i && i.message ? i.message : null;
          L(f.dom, "ln-api-connector:deleted", {
            response: i,
            id: s.id,
            message: g,
            meta: s.meta || null
          });
        }).catch(function(i) {
          i && i.name === "AbortError" || L(f.dom, "ln-api-connector:error", {
            action: "delete",
            error: i.message,
            status: i.status || 0,
            data: i.data || null,
            id: s.id,
            meta: s.meta || null
          });
        });
      },
      bulkDelete: function(o) {
        const s = o.detail || {};
        f.bulkDelete(s.ids, s.url, s.idempotencyKey).then(function(i) {
          const g = i && i.message ? i.message : null;
          L(f.dom, "ln-api-connector:bulk-deleted", {
            response: i,
            ids: s.ids,
            message: g,
            meta: s.meta || null
          });
        }).catch(function(i) {
          i && i.name === "AbortError" || L(f.dom, "ln-api-connector:error", {
            action: "bulk-delete",
            error: i.message,
            status: i.status || 0,
            data: i.data || null,
            ids: s.ids,
            meta: s.meta || null
          });
        });
      }
    }, f.dom.addEventListener("ln-api-connector:request-sync", f._handlers.sync), f.dom.addEventListener("ln-api-connector:request-query", f._handlers.query), f.dom.addEventListener("ln-api-connector:request-cancel", f._handlers.cancel), f.dom.addEventListener("ln-api-connector:request-create", f._handlers.create), f.dom.addEventListener("ln-api-connector:request-update", f._handlers.update), f.dom.addEventListener("ln-api-connector:request-delete", f._handlers.delete), f.dom.addEventListener("ln-api-connector:request-bulk-delete", f._handlers.bulkDelete);
  }
  v.prototype.destroy = function() {
    if (!this.dom[e]) return;
    const f = this;
    f._inflight && (f._inflight.forEach(function(o) {
      o.abort();
    }), f._inflight.clear()), this._queryTimers && (this._queryTimers.forEach(function(o) {
      o && clearTimeout(o);
    }), this._queryTimers.clear()), this._handlers && (f.dom.removeEventListener("ln-api-connector:request-sync", f._handlers.sync), f.dom.removeEventListener("ln-api-connector:request-query", f._handlers.query), f.dom.removeEventListener("ln-api-connector:request-cancel", f._handlers.cancel), f.dom.removeEventListener("ln-api-connector:request-create", f._handlers.create), f.dom.removeEventListener("ln-api-connector:request-update", f._handlers.update), f.dom.removeEventListener("ln-api-connector:request-delete", f._handlers.delete), f.dom.removeEventListener("ln-api-connector:request-bulk-delete", f._handlers.bulkDelete), f._handlers = null), delete this.dom[e], delete this.dom[n];
  }, B(t, e, v, "ln-api-connector", {
    attributes: m
  });
})();
(function() {
  const t = "data-ln-couchdb-connector", e = "lnCouchDbConnector", n = "lnConnector";
  if (window[e] !== void 0) return;
  function d(o) {
    const s = o[e];
    s && s.refreshConfig();
  }
  const p = {
    "data-ln-couchdb-connector": { type: "marker", description: "Mounts CouchDB/PouchDB connector bridging database and ln-ashlar data coordinators" },
    "data-ln-couchdb-url": { prop: "url", read: K, type: "string", fallback: "", effect: d, description: "CouchDB server base endpoint URL" },
    "data-ln-couchdb-db": { prop: "db", read: K, type: "string", fallback: "", effect: d, description: "Target CouchDB database name" },
    "data-ln-couchdb-auth": { prop: "auth", read: K, type: "string", fallback: "", effect: d, description: "Authentication credentials for CouchDB requests" },
    "data-ln-couchdb-headers": { effect: d, type: "json", fallback: null, description: "Custom HTTP headers in JSON or semicolon-separated format" }
  }, m = Y(p);
  function c(o) {
    const s = o && o.content !== void 0 ? o.content : o, i = o && o.message ? o.message : null;
    return { content: s, message: i };
  }
  function u(o) {
    return this.dom = o, X(this, o, m), o[e] = this, o[n] = this, this.namespace = "ln-couchdb-connector", this.refreshConfig(), this._deltaController = null, this._handlers = null, f(this), this;
  }
  u.prototype.refreshConfig = function() {
    const o = this.dom;
    this.credentials = "same-origin";
    const s = o.getAttribute("data-ln-couchdb-headers") || "";
    this.headers = Fn(s, "ln-couchdb-connector"), this.auth && console.warn("[ln-couchdb-connector] Security Warning: Sensitive authorization credentials detected in data-ln-couchdb-auth attribute. Storing basic authentication credentials in HTML DOM attributes is highly discouraged and vulnerable to XSS credential extraction. Please use HttpOnly session cookies or a Backend Proxy Gateway instead."), s.toLowerCase().includes("authorization") && console.warn("[ln-couchdb-connector] Security Warning: Sensitive authorization credentials detected in data-ln-couchdb-headers attribute. Please use HttpOnly session cookies or a Backend Proxy Gateway instead."), L(o, "ln-couchdb-connector:config-changed", {
      url: this.url,
      db: this.db,
      auth: this.auth ? "[REDACTED]" : "",
      headers: this.headers
    });
  };
  function h(o, s, i) {
    const g = Object.assign({}, Kt(o.headers, o.auth), i || {});
    return s && (g["Idempotency-Key"] = s), g;
  }
  u.prototype.fetchDelta = function(o) {
    const s = this;
    this._deltaController && this._deltaController.abort(), this._deltaController = new AbortController();
    const i = this._deltaController.signal, g = ["include_docs=true", "feed=normal"];
    o && g.push("since=" + encodeURIComponent(o));
    const r = wt(s.url, s.db, "_changes") + "?" + g.join("&");
    return window.fetch(r, { method: "GET", headers: Kt(s.headers, s.auth), credentials: s.credentials, signal: i }).then((y) => {
      if (!y.ok) throw new Error("HTTP " + y.status + ": " + y.statusText);
      return y.json();
    }).then((y) => {
      const a = y.results || [];
      return {
        data: a.filter((w) => !w.deleted && w.doc).map((w) => Object.assign({}, w.doc, { id: w.doc._id })),
        deleted: a.filter((w) => w.deleted).map((w) => w.id),
        synced_at: y.last_seq || o || ""
      };
    }).finally(() => {
      s._deltaController && s._deltaController.signal === i && (s._deltaController = null);
    });
  };
  function l(o, s, i) {
    const g = Object.assign({ _id: s.id }, s);
    return g._id || delete g._id, window.fetch(wt(o.url, o.db), {
      method: "POST",
      headers: h(o, i),
      credentials: o.credentials,
      body: JSON.stringify(g)
    }).then((r) => {
      if (!r.ok) throw new Error("HTTP " + r.status + ": " + r.statusText);
      return r.json();
    }).then((r) => {
      const y = c(r), a = y.content;
      return { record: Object.assign({}, g, { id: a.id, _id: a.id, _rev: a.rev }), message: y.message };
    });
  }
  u.prototype.create = function(o, s) {
    return l(this, o, s).then((i) => i.record);
  };
  function _(o, s, i, g) {
    const r = Object.assign({ id: String(s), _id: String(s) }, i), y = r._rev || r.rev;
    return (y ? Promise.resolve(y) : window.fetch(wt(o.url, o.db, null, s), { method: "GET", headers: Kt(o.headers, o.auth), credentials: o.credentials }).then((w) => {
      if (!w.ok) throw new Error("Could not retrieve document for revision mapping");
      return w.json().then((E) => E._rev);
    })).then((w) => {
      const E = Object.assign({}, r, { _rev: w });
      delete E.rev;
      const S = h(o, g, { "If-Match": w });
      return window.fetch(wt(o.url, o.db, null, s), {
        method: "PUT",
        headers: S,
        credentials: o.credentials,
        body: JSON.stringify(E)
      }).then((A) => {
        if (A.ok) return A.json().then((C) => {
          const T = c(C);
          return { record: Object.assign({}, E, { _rev: T.content.rev }), message: T.message };
        });
        if (A.status === 409) return A.json().then((C) => {
          const T = new Error("Conflict");
          throw T.status = 409, T.data = C, T;
        });
        throw new Error("HTTP " + A.status + ": " + A.statusText);
      });
    });
  }
  u.prototype.update = function(o, s, i) {
    return _(this, o, s, i).then((g) => g.record);
  };
  function v(o, s, i, g) {
    return (i ? Promise.resolve(i) : window.fetch(wt(o.url, o.db, null, s), { method: "GET", headers: Kt(o.headers, o.auth), credentials: o.credentials }).then((y) => {
      if (!y.ok) throw new Error("Could not retrieve document for revision delete");
      return y.json().then((a) => a._rev);
    })).then((y) => {
      const a = wt(o.url, o.db, null, s) + "?rev=" + encodeURIComponent(y);
      return window.fetch(a, { method: "DELETE", headers: h(o, g), credentials: o.credentials }).then((w) => {
        if (!w.ok) throw new Error("HTTP " + w.status + ": " + w.statusText);
        return w.json();
      }).then((w) => {
        const E = c(w);
        return { response: E.content, message: E.message };
      });
    });
  }
  u.prototype.delete = function(o, s, i) {
    return v(this, o, s, i).then((g) => g.response);
  };
  function b(o, s, i) {
    return !s || s.length === 0 ? Promise.resolve({ response: { ok: !0, deletedCount: 0 }, message: null }) : window.fetch(wt(o.url, o.db, "_all_docs"), {
      method: "POST",
      headers: Kt(o.headers, o.auth),
      credentials: o.credentials,
      body: JSON.stringify({ keys: s })
    }).then((g) => {
      if (!g.ok) throw new Error("HTTP " + g.status + ": " + g.statusText);
      return g.json();
    }).then((g) => {
      const y = (g.rows || []).filter((a) => !a.error && a.value && a.value.rev).map((a) => ({ _id: a.id, _rev: a.value.rev, _deleted: !0 }));
      return y.length === 0 ? { response: { ok: !0, deletedCount: 0 }, message: null } : window.fetch(wt(o.url, o.db, "_bulk_docs"), {
        method: "POST",
        headers: h(o, i),
        credentials: o.credentials,
        body: JSON.stringify({ docs: y })
      }).then((a) => {
        if (!a.ok) throw new Error("HTTP " + a.status + ": " + a.statusText);
        return a.json();
      }).then((a) => {
        const w = c(a);
        return { response: { ok: !0, results: w.content, deletedCount: y.length }, message: w.message };
      });
    });
  }
  u.prototype.bulkDelete = function(o, s) {
    return b(this, o, s).then((i) => i.response);
  };
  function f(o) {
    o._handlers = {
      sync: function(s) {
        const i = s.detail || {};
        o.fetchDelta(i.since).then(function(g) {
          L(o.dom, "ln-couchdb-connector:fetched", { data: g, since: i.since, meta: i.meta || null });
        }).catch(function(g) {
          g && g.name === "AbortError" || L(o.dom, "ln-couchdb-connector:error", {
            action: "sync",
            error: g.message,
            status: g.status || 0,
            since: i.since,
            meta: i.meta || null
          });
        });
      },
      create: function(s) {
        const i = s.detail || {};
        l(o, i.data, i.idempotencyKey).then(function(g) {
          L(o.dom, "ln-couchdb-connector:created", { record: g.record, tempId: i.tempId, message: g.message, meta: i.meta || null });
        }).catch(function(g) {
          L(o.dom, "ln-couchdb-connector:error", {
            action: "create",
            error: g.message,
            status: g.status || 0,
            tempId: i.tempId,
            meta: i.meta || null
          });
        });
      },
      update: function(s) {
        const i = s.detail || {}, g = Object.assign({}, i.data);
        i.expected_version !== void 0 && (g._rev = i.expected_version), _(o, i.id, g, i.idempotencyKey).then(function(r) {
          L(o.dom, "ln-couchdb-connector:updated", { record: r.record, id: i.id, message: r.message, meta: i.meta || null });
        }).catch(function(r) {
          L(o.dom, "ln-couchdb-connector:error", {
            action: "update",
            error: r.message,
            status: r.status || 0,
            id: i.id,
            data: r.status === 409 ? r.data : null,
            conflictData: r.status === 409 ? r.data : null,
            meta: i.meta || null
          });
        });
      },
      delete: function(s) {
        const i = s.detail || {};
        v(o, i.id, i.rev, i.idempotencyKey).then(function(g) {
          L(o.dom, "ln-couchdb-connector:deleted", { response: g.response, id: i.id, message: g.message, meta: i.meta || null });
        }).catch(function(g) {
          L(o.dom, "ln-couchdb-connector:error", {
            action: "delete",
            error: g.message,
            status: g.status || 0,
            id: i.id,
            meta: i.meta || null
          });
        });
      },
      bulkDelete: function(s) {
        const i = s.detail || {};
        b(o, i.ids, i.idempotencyKey).then(function(g) {
          L(o.dom, "ln-couchdb-connector:bulk-deleted", { response: g.response, ids: i.ids, message: g.message, meta: i.meta || null });
        }).catch(function(g) {
          L(o.dom, "ln-couchdb-connector:error", {
            action: "bulk-delete",
            error: g.message,
            status: g.status || 0,
            ids: i.ids,
            meta: i.meta || null
          });
        });
      }
    }, o.dom.addEventListener("ln-couchdb-connector:request-sync", o._handlers.sync), o.dom.addEventListener("ln-couchdb-connector:request-create", o._handlers.create), o.dom.addEventListener("ln-couchdb-connector:request-update", o._handlers.update), o.dom.addEventListener("ln-couchdb-connector:request-delete", o._handlers.delete), o.dom.addEventListener("ln-couchdb-connector:request-bulk-delete", o._handlers.bulkDelete);
  }
  u.prototype.destroy = function() {
    if (!this.dom[e]) return;
    const o = this;
    o._deltaController && (o._deltaController.abort(), o._deltaController = null), o._handlers && (o.dom.removeEventListener("ln-couchdb-connector:request-sync", o._handlers.sync), o.dom.removeEventListener("ln-couchdb-connector:request-create", o._handlers.create), o.dom.removeEventListener("ln-couchdb-connector:request-update", o._handlers.update), o.dom.removeEventListener("ln-couchdb-connector:request-delete", o._handlers.delete), o.dom.removeEventListener("ln-couchdb-connector:request-bulk-delete", o._handlers.bulkDelete), o._handlers = null), delete this.dom[e], delete this.dom[n];
  }, B(t, e, u, "ln-couchdb-connector", {
    attributes: p
  });
})();
(function() {
  const t = "data-ln-websocket-connector", e = "lnWebsocketConnector", n = "lnConnector";
  if (window[e] !== void 0) return;
  const d = 1e3, p = 3e4;
  function m(b) {
    const f = b[e];
    f && (f.command === "connect" ? f._open() : f._disconnect());
  }
  function c(b) {
    const f = b[e];
    !f || f.command !== "connect" || (f._drop("url-changed"), f._open());
  }
  const u = {
    "data-ln-websocket-connector": { prop: "command", type: "enum", values: ["connect", "disconnect"], fallback: "connect", effect: m, description: "Connection command set from outside: connect or disconnect" },
    "data-ln-websocket-connector-url": { prop: "url", read: K, type: "string", fallback: "", effect: c, description: "WebSocket endpoint URL (ws:// or wss://)" }
  }, h = Y(u), l = {
    "ln-websocket-connector:request-sync": "sync",
    "ln-websocket-connector:request-query": "query",
    "ln-websocket-connector:request-create": "create",
    "ln-websocket-connector:request-update": "update",
    "ln-websocket-connector:request-delete": "delete",
    "ln-websocket-connector:request-bulk-delete": "bulk-delete"
  };
  function _(b, f) {
    return b === "sync" ? { since: f.since } : b === "query" ? { query: f.query || {} } : b === "create" ? { data: f.data, idempotencyKey: f.idempotencyKey } : b === "update" ? { id: f.id, data: f.data, expected_version: f.expected_version, idempotencyKey: f.idempotencyKey } : b === "delete" ? { id: f.id, idempotencyKey: f.idempotencyKey } : { ids: f.ids, idempotencyKey: f.idempotencyKey };
  }
  function v(b) {
    this.dom = b, X(this, b, h), b[e] = this, b[n] = this, this.namespace = "ln-websocket-connector", this._socket = null, this._status = "disconnected", this._attempt = 0, this._timer = null, this._seq = 0, this._pending = /* @__PURE__ */ new Map(), this._held = [];
    const f = this;
    this._onRequest = function(o) {
      f._request(l[o.type], o.detail || {});
    };
    for (const o in l) b.addEventListener(o, this._onRequest);
    return this.command === "connect" && this._open(), this;
  }
  v.prototype._open = function() {
    if (this._socket || this._timer) return;
    const b = this, f = this.url;
    this._attempt++, this._status = "connecting", L(this.dom, "ln-websocket-connector:connecting", { url: f, attempt: this._attempt });
    let o;
    try {
      o = new WebSocket(f);
    } catch (s) {
      this._status = "disconnected", this._attempt = 0, this._failAll(this._held, s.message), this._held = [], L(this.dom, "ln-websocket-connector:disconnected", { url: f, code: 0, reason: s.message, willReconnect: !1 });
      return;
    }
    this._socket = o, o.onopen = function() {
      b._status = "connected", b._attempt = 0, L(b.dom, "ln-websocket-connector:connected", { url: f });
      const s = b._held;
      b._held = [];
      for (let i = 0; i < s.length; i++) b._send(s[i]);
    }, o.onmessage = function(s) {
      b._receive(s.data);
    }, o.onclose = function(s) {
      b._socket = null, b._status = "disconnected", b._failPending("connection closed");
      const i = b.command === "connect";
      L(b.dom, "ln-websocket-connector:disconnected", { url: f, code: s.code, reason: s.reason, willReconnect: i }), i && b._scheduleReconnect();
    };
  }, v.prototype._scheduleReconnect = function() {
    const b = this, f = Math.min(d * Math.pow(2, Math.max(0, this._attempt - 1)), p);
    this._timer = setTimeout(function() {
      b._timer = null, b._open();
    }, f);
  }, v.prototype._drop = function(b) {
    const f = !!(this._socket || this._timer);
    clearTimeout(this._timer), this._timer = null, this._attempt = 0, this._socket && (this._socket.onopen = this._socket.onmessage = this._socket.onclose = null, this._socket.close(1e3, b), this._socket = null), f && (this._status = "disconnected", this._failPending("connection closed"), L(this.dom, "ln-websocket-connector:disconnected", { url: this.url, code: 1e3, reason: b, willReconnect: !1 }));
  }, v.prototype._disconnect = function() {
    this._drop("disconnect"), this._failAll(this._held, "disconnected"), this._held = [];
  }, v.prototype._request = function(b, f) {
    const o = { ref: String(++this._seq), type: b, detail: f };
    this._status === "connected" ? this._send(o) : this.command === "connect" ? this._held.push(o) : this._fail(o, 0, "disconnected", null);
  }, v.prototype._send = function(b) {
    this._pending.set(b.ref, b), this._socket.send(JSON.stringify(Object.assign({ ref: b.ref, type: b.type }, _(b.type, b.detail))));
  }, v.prototype._receive = function(b) {
    let f;
    try {
      f = JSON.parse(b);
    } catch {
      console.warn("[ln-websocket-connector] Ignored a frame that is not JSON:", b);
      return;
    }
    if (f.ref !== void 0) {
      const o = this._pending.get(String(f.ref));
      if (!o) return;
      this._pending.delete(o.ref), f.ok ? this._resolve(o, f.content, f.message || null) : this._fail(o, f.status || 0, f.error, f.data);
      return;
    }
    f.type === "changes" && L(this.dom, "ln-websocket-connector:fetched", {
      data: { data: f.data || [], deleted: f.deleted || [], synced_at: f.synced_at },
      since: null,
      meta: null
    });
  }, v.prototype._resolve = function(b, f, o) {
    const s = b.detail, i = s.meta || null, g = this.dom;
    if (b.type === "sync")
      L(g, "ln-websocket-connector:fetched", { data: f, since: s.since, meta: i });
    else if (b.type === "query") {
      const r = s.query || {}, y = f || {};
      L(g, "ln-websocket-connector:fetched", {
        data: y.data || [],
        total: y.total,
        filtered: y.filtered,
        offset: r.offset,
        queryGen: r.queryGen,
        meta: i
      });
    } else b.type === "create" ? L(g, "ln-websocket-connector:created", { record: f, tempId: s.tempId, message: o, meta: i }) : b.type === "update" ? L(g, "ln-websocket-connector:updated", { record: f, id: s.id, message: o, meta: i }) : b.type === "delete" ? L(g, "ln-websocket-connector:deleted", { response: f, id: s.id, message: o, meta: i }) : L(g, "ln-websocket-connector:bulk-deleted", { response: f, ids: s.ids, message: o, meta: i });
  }, v.prototype._fail = function(b, f, o, s) {
    const i = b.detail;
    L(this.dom, "ln-websocket-connector:error", {
      action: b.type,
      error: o,
      status: f,
      data: s || null,
      conflictData: f === 409 && s || null,
      since: i.since,
      id: i.id,
      ids: i.ids,
      tempId: i.tempId,
      meta: i.meta || null
    });
  }, v.prototype._failAll = function(b, f) {
    for (let o = 0; o < b.length; o++) this._fail(b[o], 0, f, null);
  }, v.prototype._failPending = function(b) {
    const f = Array.from(this._pending.values());
    this._pending.clear(), this._failAll(f, b);
  }, v.prototype.destroy = function() {
    if (this.dom[e]) {
      for (const b in l) this.dom.removeEventListener(b, this._onRequest);
      clearTimeout(this._timer), this._timer = null, this._socket && (this._socket.onopen = this._socket.onmessage = this._socket.onclose = null, this._socket.close(1e3, "destroy"), this._socket = null), this._pending.clear(), this._held = [], delete this.dom[e], delete this.dom[n];
    }
  }, B(t, e, v, "ln-websocket-connector", {
    attributes: u
  });
})();
function bo(t) {
  return t = t || {}, {
    sort: t.sort,
    filters: t.filters,
    search: t.search,
    offset: t.offset,
    limit: t.limit,
    queryGen: t.queryGen
  };
}
function yo(t, e) {
  const n = !t || !!t.initializationError, d = !!(t && t.noLocalQuery);
  return e && (n || !t.canServe || d) ? "remote" : t && !t.initializationError ? "store" : "none";
}
function vo(t, e) {
  const n = t || {}, d = e || {}, p = n.filters && typeof n.filters == "object" ? n.filters : {}, m = d.filters && typeof d.filters == "object" ? d.filters : {};
  return {
    offset: n.offset,
    limit: n.limit,
    queryGen: n.queryGen,
    filters: Object.assign({}, p, m),
    search: d.search || n.search || "",
    sort: d.sort || n.sort || null
  };
}
class wo {
  constructor() {
    this._pending = /* @__PURE__ */ new Map();
  }
  wait(e) {
    return new Promise((n, d) => {
      this._pending.set(e, { resolve: n, reject: d });
    });
  }
  resolve(e) {
    return this._settle(e, !1);
  }
  reject(e) {
    return this._settle(e, !0);
  }
  close(e) {
    const n = e || new Error("Mutation receipt registry closed");
    for (const d of this._pending.values()) d.reject(n);
    this._pending.clear();
  }
  _settle(e, n) {
    const d = e && e.requestId;
    if (!d) return !1;
    const p = this._pending.get(d);
    return p ? (this._pending.delete(d), n ? p.reject(e.error || new Error("Store mutation failed")) : p.resolve(e), !0) : !1;
  }
}
(function() {
  const t = "data-ln-data-coordinator", e = "lnDataCoordinator", n = "data-ln-data-coordinator-scope";
  if (window[e] !== void 0) return;
  const d = "data-ln-data-coordinator-search", p = "data-ln-data-coordinator-filters", m = "data-ln-data-coordinator-sort-field", c = "data-ln-data-coordinator-sort-direction", u = {
    "data-ln-data-coordinator": { prop: "_name", type: "string", description: "Coordinator name or identifier for data routing" },
    "data-ln-data-coordinator-scope": { type: "string", description: "Scope name addressing the bound data store and connector" },
    "data-ln-data-coordinator-connector": { type: "string", description: "Selector, identifier, or namespace of the bound connector" },
    "data-ln-data-coordinator-mapper": { type: "string", effect: o, description: "Name of the registered data mapper transform" },
    "data-ln-data-coordinator-search": { prop: "_searchAttr", type: "string", effect: o, description: "Active search query term" },
    "data-ln-data-coordinator-filters": { prop: "_filtersAttr", type: "string", effect: o, description: "Active encoded filter parameters" },
    "data-ln-data-coordinator-sort-field": { prop: "_sortFieldAttr", type: "string", effect: o, description: "Sort field name" },
    "data-ln-data-coordinator-sort-direction": { prop: "_sortDirAttr", type: "enum", values: ["asc", "desc"], fallback: "asc", effect: o, description: "Sort direction" },
    "data-ln-data-coordinator-stale": { type: "string", description: "Staleness threshold in seconds, or never/-1" },
    "data-ln-data-coordinator-no-autosync": { type: "boolean", description: "Disables automatic synchronization upon state changes" }
  }, h = Y(u), l = [
    ["[data-ln-table-source]", "data-ln-table-source", "table"],
    ["[data-ln-list-source]", "data-ln-list-source", "list"],
    ["[data-ln-chart-source]", "data-ln-chart-source", "chart"],
    ["[data-ln-options]", "data-ln-options", "options"],
    ["[data-ln-stat]", "data-ln-stat", "stat"]
  ];
  function _(s) {
    const i = s.getAttribute("data-ln-data-coordinator-connector");
    if (i) return s.querySelector(i) || document.querySelector(i) || document.getElementById(i);
    const g = s.querySelector("[data-ln-connector], [data-ln-api-connector], [data-ln-couchdb-connector], [data-ln-websocket-connector]");
    if (g) return g;
    for (const r of s.querySelectorAll("*")) {
      if (r.lnConnector) return r;
      for (const y of r.attributes) if (y.name.startsWith("data-ln-") && y.name.endsWith("-connector")) return r;
    }
    return null;
  }
  function v(s) {
    var g;
    if (!s) return "ln-connector";
    if ((g = s.lnConnector) != null && g.namespace) return s.lnConnector.namespace;
    const i = s.getAttribute("data-ln-connector");
    if (i && i !== "true") return i.startsWith("ln-") ? i : "ln-" + i + (i.endsWith("-connector") ? "" : "-connector");
    for (const r of s.attributes) if (r.name.startsWith("data-ln-") && r.name.endsWith("-connector")) return r.name.replace(/^data-/, "");
    return "ln-connector";
  }
  function b(s) {
    const i = this;
    return this.dom = s, X(this, s, h), this._name || console.warn("[ln-data-coordinator] missing id — the coordinator cannot be addressed", s), s[e] = this, this._destroyed = !1, this.mapper = null, this._unsubs = [], this._boundQueries = /* @__PURE__ */ new WeakMap(), this._boundDelivered = /* @__PURE__ */ new WeakMap(), this._mutationReceipts = new wo(), this._queueQueryRefresh = Ut(() => {
      i._destroyed || i._refreshAll(null, !0);
    }), this.refreshMapper(), f(this), this._checkInitialSync(), this;
  }
  b.prototype._noAutosync = function(s) {
    var i;
    return this.dom.hasAttribute("data-ln-data-coordinator-no-autosync") || !!((i = s.storeEl) != null && i.hasAttribute("data-ln-data-store-no-autosync"));
  }, b.prototype._isStale = function(s) {
    var g, r;
    const i = this.dom.getAttribute("data-ln-data-coordinator-stale") || ((g = s.storeEl) == null ? void 0 : g.getAttribute("data-ln-data-store-stale"));
    return i === "never" || i === "-1" ? !1 : !((r = s.store) != null && r.lastSyncedAt) || Date.now() / 1e3 - s.store.lastSyncedAt > (parseInt(i, 10) || 300);
  }, b.prototype._checkInitialSync = function() {
    const s = this, i = this.findChildren();
    i.store && Promise.resolve(i.store.ready).then(() => {
      if (s._destroyed) return;
      const g = s.findChildren();
      g.store && g.connector && !s._noAutosync(g) && !g.store.isSyncing && (!g.store.hasCache || s._isStale(g)) && g.store.forceSync();
    }).catch((g) => s._reportError("store-initialize", g, null));
  }, b.prototype.refreshMapper = function() {
    var g, r;
    const s = this.dom.getAttribute("data-ln-data-coordinator-mapper") || this.dom.id, i = s && ((r = (g = window.lnCore) == null ? void 0 : g.getDataMapper) == null ? void 0 : r.call(g, s)) || null;
    this.mapper = { ingress: (i == null ? void 0 : i.ingress) || ((y) => y), egress: (i == null ? void 0 : i.egress) || ((y) => y) };
  }, b.prototype.findChildren = function() {
    const s = this.dom.querySelector("[data-ln-data-store]"), i = _(this.dom), g = this.dom.querySelector("[data-ln-api-queue]");
    return { storeEl: s, connectorEl: i, queueEl: g, store: (s == null ? void 0 : s.lnDataStore) || null, connector: (i == null ? void 0 : i.lnConnector) || (i == null ? void 0 : i.lnApiConnector) || (i == null ? void 0 : i.lnCouchDbConnector) || (i == null ? void 0 : i.lnWebsocketConnector) || null, queue: (g == null ? void 0 : g.lnApiQueue) || null };
  }, b.prototype._fanOutRemote = function(s, i, g, r) {
    this.refreshMapper(), s.queue ? L(s.queueEl, "ln-api-queue:request-enqueue", g) : s.connector && L(s.connectorEl, v(s.connectorEl) + ":request-" + i, r);
  }, b.prototype._fanOutCreate = function(s, i, g) {
    const r = "_temp_" + _t(), y = this.mapper.egress(i);
    s.storeEl && L(s.storeEl, "ln-data-store:request-create", { tempId: r, data: y }), this._fanOutRemote(s, "create", { chainKey: r, op: "create", targetId: null, payload: y, expectedVersion: null, meta: { tempId: r, action: g } }, { data: y, url: g, meta: { entryId: _t(), queued: !1, op: "create", tempId: r } });
  }, b.prototype._fanOutUpdate = function(s, i, g, r, y) {
    const a = this, w = (E) => {
      const S = a.mapper.egress(g);
      s.storeEl && L(s.storeEl, "ln-data-store:request-update", { id: i, data: S }), a._fanOutRemote(s, "update", { chainKey: i, op: "update", targetId: i, payload: S, expectedVersion: r, meta: { id: i, action: y, snapshot: E } }, { id: i, data: S, expected_version: r, url: y, meta: { entryId: _t(), queued: !1, op: "update", id: i, snapshot: E } });
    };
    s.store && typeof s.store.getById == "function" ? s.store.getById(i).then((E) => w(E ? Object.assign({}, E) : null)).catch(() => w(null)) : w(null);
  }, b.prototype._fanOutDelete = function(s, i) {
    const g = this, r = (y) => {
      s.storeEl && L(s.storeEl, "ln-data-store:request-delete", { id: i }), g._fanOutRemote(s, "delete", { chainKey: i, op: "delete", targetId: i, payload: null, expectedVersion: null, meta: { id: i, snapshot: y } }, { id: i, meta: { entryId: _t(), queued: !1, op: "delete", id: i, snapshot: y } });
    };
    s.store && typeof s.store.getById == "function" ? s.store.getById(i).then((y) => r(y ? Object.assign({}, y) : null)).catch(() => r(null)) : r(null);
  }, b.prototype._fanOutBulkDelete = function(s, i) {
    const g = i.join(",");
    s.storeEl && L(s.storeEl, "ln-data-store:request-bulk-delete", { ids: i }), this._fanOutRemote(s, "bulk-delete", { chainKey: g, op: "bulk-delete", targetId: null, payload: { ids: i }, expectedVersion: null, meta: { bulkKey: g, ids: i } }, { ids: i, meta: { entryId: _t(), queued: !1, op: "bulk-delete", bulkKey: g } });
  }, b.prototype._requestStoreMutation = function(s, i, g) {
    if (!s.storeEl) return Promise.reject(new Error("Store element not found"));
    const r = _t(), y = this._mutationReceipts.wait(r);
    return L(s.storeEl, "ln-data-store:request-" + i, Object.assign({}, g, { requestId: r })), y;
  }, b.prototype._reportError = function(s, i, g) {
    this._destroyed || L(this.dom, "ln-data-coordinator:error", { operation: s, error: i, meta: g || null });
  }, b.prototype._owns = function(s) {
    var g;
    const i = this._name || ((g = this.findChildren().storeEl) == null ? void 0 : g.id);
    return !!s && s === i;
  }, b.prototype._currentQuery = function() {
    const s = this.dom.getAttribute(m), i = this.dom.getAttribute(c), g = new URLSearchParams(this.dom.getAttribute(p) || ""), r = {};
    for (const y of new Set(g.keys())) r[y] = g.getAll(y);
    return { search: this.dom.getAttribute(d) || "", filters: r, sort: s && i ? { field: s, direction: i } : null };
  }, b.prototype._refreshAll = function(s, i) {
    for (const [g, r, y] of l)
      for (const a of this.dom.ownerDocument.querySelectorAll(g))
        if (this._owns(a.getAttribute(r))) {
          if ((y === "table" || y === "list") && a.hasAttribute(y === "table" ? "data-ln-table-window" : "data-ln-list-window")) {
            L(a, "ln-" + y + (i ? ":request-invalidate" : ":request-revalidate"), { query: this._currentQuery() });
            continue;
          }
          this._serveElement(a, y, null, s);
        }
  }, b.prototype._serveElement = function(s, i, g, r) {
    const y = this.findChildren(), a = y.store;
    g && this._boundQueries.set(s, g);
    const w = this._boundQueries.get(s) || { sort: null, filters: {}, search: "" }, E = vo(w, this._currentQuery()), S = this;
    return Promise.resolve(a == null ? void 0 : a.ready).then(() => {
      if (S._destroyed) return;
      const A = yo(a, y.connector);
      if (i === "table" || i === "list" || i === "chart")
        return A === "remote" ? (L(s, "ln-" + i + ":set-loading", { loading: !0 }), L(y.connectorEl, v(y.connectorEl) + ":request-query", { query: E, meta: { targetEl: s, kind: i, offset: E.offset, limit: E.limit, queryGen: w.queryGen } })) : A !== "store" ? L(s, "ln-" + i + ":set-loading", { loading: !1 }) : a.getAll(E).then((C) => {
          S._destroyed || !S._boundDelivered || (L(s, "ln-" + i + ":set-loading", { loading: !1 }), L(s, "ln-" + i + ":set-data", { data: C.data, total: (r == null ? void 0 : r.total) ?? C.total, filtered: (r == null ? void 0 : r.filtered) ?? C.filtered, offset: w.offset, queryGen: w.queryGen }), S._boundDelivered.set(s, !0));
        });
      if (i === "options") {
        if (A === "remote") return L(y.connectorEl, v(y.connectorEl) + ":request-query", { query: {}, meta: { targetEl: s, kind: i } });
        if (A === "store") return a.getAll({}).then((C) => !S._destroyed && L(s, "ln-options:set-data", { data: C.data }));
      }
      if (i === "stat") {
        let C = g == null ? void 0 : g.filters;
        if (!C) {
          const T = s.getAttribute("data-ln-stat-filter");
          if (T != null && T.includes(":")) {
            const x = T.split(":");
            C = { [x[0].trim()]: [x.slice(1).join(":").trim()] };
          }
        }
        if (A === "remote") return L(y.connectorEl, v(y.connectorEl) + ":request-query", { query: { filters: C }, meta: { targetEl: s, kind: i } });
        if (A === "store") return a.count(C).then((T) => !S._destroyed && L(s, "ln-stat:set-count", { count: T }));
      }
    }).catch((A) => {
      S._destroyed || ((i === "table" || i === "list" || i === "chart") && L(s, "ln-" + i + ":set-loading", { loading: !1 }), S._reportError(i + "-query", A, { targetEl: s, kind: i }));
    });
  };
  function f(s) {
    const i = s._unsubs = [], g = (A, C, T) => {
      A.addEventListener(C, T), i.push(() => A.removeEventListener(C, T));
    };
    g(s.dom, "ln-data-store:request-remote-sync", (A) => {
      s.refreshMapper();
      const C = s.findChildren();
      C.store && C.connector && L(C.connectorEl, v(C.connectorEl) + ":request-sync", { since: A.detail.since, meta: { op: "sync" } });
    }), g(s.dom, "ln-data-coordinator:request-create", (A) => s._fanOutCreate(s.findChildren(), A.detail.data || {}, A.detail.action)), g(s.dom, "ln-data-coordinator:request-update", (A) => s._fanOutUpdate(s.findChildren(), A.detail.id, A.detail.data || {}, A.detail.expected_version, A.detail.action)), g(s.dom, "ln-data-coordinator:request-delete", (A) => s._fanOutDelete(s.findChildren(), A.detail.id)), g(s.dom, "ln-data-coordinator:request-bulk-delete", (A) => s._fanOutBulkDelete(s.findChildren(), A.detail.ids || [])), g(s.dom, "ln-api-queue:send", (A) => s._onQueueSend(A.detail || {})), g(s.dom, "ln-api-queue:failed", (A) => {
      var C;
      return s._reportError("queue-failed", ((C = A == null ? void 0 : A.detail) == null ? void 0 : C.error) || new Error("Queue failed"), (A == null ? void 0 : A.detail) || null);
    }), g(s.dom, "ln-data-store:initialized", (A) => {
      var T;
      const C = s.findChildren();
      C.store && !C.store.initializationError && C.connector && !s._noAutosync(C) && !C.store.isSyncing && (!((T = A.detail) != null && T.hasCache) || s._isStale(C)) && C.store.forceSync();
    });
    const r = () => {
      const A = s.findChildren();
      A.store && !A.store.initializationError && A.connector && !s._noAutosync(A) && A.store.isInitialized && !A.store.isSyncing && A.store.forceSync();
    };
    g(s.dom, "ln-websocket-connector:connected", r), g(document, "submit", (A) => s._onFormSubmit(A));
    const y = (A, C, T) => {
      var x;
      s._owns(A.target.getAttribute(T)) && s._serveElement(A.target, C, C === "stat" ? { filters: ((x = A.detail) == null ? void 0 : x.filters) || null } : C === "options" ? null : bo(A.detail || {}), null);
    };
    g(document, "ln-table:request-data", (A) => y(A, "table", "data-ln-table-source")), g(document, "ln-list:request-data", (A) => y(A, "list", "data-ln-list-source")), g(document, "ln-chart:request-data", (A) => y(A, "chart", "data-ln-chart-source")), g(document, "ln-options:request-data", (A) => y(A, "options", "data-ln-options")), g(document, "ln-stat:request-count", (A) => y(A, "stat", "data-ln-stat"));
    const a = (A) => {
      s._mutationReceipts.resolve(A.detail), s._refreshAll(null, !1);
    };
    g(s.dom, "ln-data-store:ready", a), g(s.dom, "ln-data-store:created", a), g(s.dom, "ln-data-store:updated", a), g(s.dom, "ln-data-store:deleted", a), g(s.dom, "ln-data-store:mutation-error", (A) => s._mutationReceipts.reject(A.detail)), g(s.dom, "ln-data-store:synced", (A) => {
      var C;
      (C = A.detail) != null && C.changed && s._refreshAll(A.detail.meta, !1);
    }), g(s.dom, "ln-search:change", (A) => {
      var T;
      A.preventDefault();
      const C = ((T = A.detail) == null ? void 0 : T.term) != null ? A.detail.term : "";
      C !== (s.dom.getAttribute(d) || "") && s.dom.setAttribute(d, C);
    }), g(s.dom, "ln-filter:change", (A) => {
      var N;
      A.preventDefault();
      const C = (N = A.detail) == null ? void 0 : N.key;
      if (!C) return;
      const T = (A.detail.values || []).slice(), x = s._currentQuery().filters, I = x[C];
      if (I ? I.length === T.length && I.every((F, H) => F === T[H]) : !T.length) return;
      T.length ? x[C] = T : delete x[C];
      const q = new URLSearchParams();
      Object.keys(x).forEach((F) => x[F].forEach((H) => q.append(F, H)));
      const D = q.toString();
      D ? s.dom.setAttribute(p, D) : s.dom.removeAttribute(p);
    }), g(s.dom, "ln-sort:change", (A) => {
      var q, D;
      A.preventDefault();
      const C = (q = A.detail) == null ? void 0 : q.field, T = (D = A.detail) == null ? void 0 : D.direction, x = C && T && T !== "none" ? { field: C, direction: T } : null, I = s._currentQuery().sort;
      !I && !x || I && x && I.field === x.field && I.direction === x.direction || (x ? (s.dom.setAttribute(m, x.field), s.dom.setAttribute(c, x.direction)) : (s.dom.removeAttribute(m), s.dom.removeAttribute(c)));
    });
    const w = /* @__PURE__ */ new Set(["ln-api-connector", "ln-couchdb-connector", "ln-websocket-connector", "ln-connector"]), E = s.findChildren().connectorEl;
    if (E) {
      const A = v(E);
      w.add(A), g(s.dom, A + ":connected", r);
    }
    const S = () => {
      const A = s.findChildren().store;
      (!A || A.initializationError) && s._refreshAll(null, !1);
    };
    w.forEach((A) => {
      g(s.dom, A + ":fetched", (C) => s._reconcileServerFetch(C.detail)), g(s.dom, A + ":created", (C) => s._reconcileServerMutation("create", C.detail)), g(s.dom, A + ":updated", (C) => s._reconcileServerMutation("update", C.detail)), g(s.dom, A + ":deleted", (C) => s._reconcileServerMutation("ack", C.detail)), g(s.dom, A + ":bulk-deleted", (C) => s._reconcileServerMutation("ack", C.detail)), g(s.dom, A + ":created", S), g(s.dom, A + ":updated", S), g(s.dom, A + ":deleted", S), g(s.dom, A + ":bulk-deleted", S), g(s.dom, A + ":error", (C) => s._reconcileServerMutation("error", C.detail));
    });
  }
  b.prototype._onQueueSend = function(s) {
    this.refreshMapper();
    const i = this.findChildren();
    if (!i.connector || !i.queue) return;
    const g = s.meta || {}, r = v(i.connectorEl), y = s.idempotencyKey || s.entryId, a = {
      create: () => L(i.connectorEl, r + ":request-create", { data: s.payload, url: g.action || null, idempotencyKey: y, meta: { entryId: s.entryId, queued: !0, op: "create", tempId: g.tempId } }),
      update: () => L(i.connectorEl, r + ":request-update", { id: s.targetId, data: s.payload, expected_version: s.expectedVersion, url: g.action || null, idempotencyKey: y, meta: { entryId: s.entryId, queued: !0, op: "update", id: s.targetId } }),
      delete: () => L(i.connectorEl, r + ":request-delete", { id: s.targetId, idempotencyKey: y, meta: { entryId: s.entryId, queued: !0, op: "delete", id: s.targetId } }),
      "bulk-delete": () => {
        var w;
        return L(i.connectorEl, r + ":request-bulk-delete", { ids: ((w = s.payload) == null ? void 0 : w.ids) || [], idempotencyKey: y, meta: { entryId: s.entryId, queued: !0, op: "bulk-delete", bulkKey: g.bulkKey } });
      }
    };
    a[s.op] && a[s.op]();
  }, b.prototype._onFormSubmit = function(s) {
    const i = s.target;
    if (s.defaultPrevented) return;
    const g = i.hasAttribute(n) ? i.getAttribute(n) : null;
    if (g === null || (g ? !this._owns(g) : i.closest("[" + t + "]") !== this.dom)) return;
    const r = Mn(i);
    if (r !== "POST" && r !== "PUT" && r !== "PATCH") return;
    s.preventDefault();
    const y = We(i);
    delete y._method, delete y._token;
    const a = y.id, w = y.expected_version, E = i.getAttribute("action") || "", S = this.findChildren();
    delete y.id, delete y.expected_version, r === "POST" ? this._fanOutCreate(S, y, E) : this._fanOutUpdate(S, a, y, w, E);
  }, b.prototype._reconcileServerFetch = function(s) {
    if (!s) return;
    const i = s.meta || {}, g = this.findChildren(), r = s.data;
    this.refreshMapper();
    const y = Array.isArray(r) ? r : (r == null ? void 0 : r.data) || [], a = Array.isArray(r == null ? void 0 : r.deleted) ? r.deleted : [], w = Array.isArray(r) ? Math.floor(Date.now() / 1e3) : (r == null ? void 0 : r.synced_at) ?? (r == null ? void 0 : r.since) ?? Math.floor(Date.now() / 1e3), E = y.map((A) => this.mapper.ingress(A)), S = !g.store || g.store.initializationError;
    if (!(S && !i.kind)) {
      if (!i.kind) return g.store.applySync(E, a, w, { total: s.total, filtered: s.filtered });
      (S ? Promise.resolve(E) : g.store.applyQuery(E, { total: s.total })).then((A) => {
        const C = i.kind;
        C === "table" || C === "list" || C === "chart" ? (L(i.targetEl, "ln-" + C + ":set-loading", { loading: !1 }), L(i.targetEl, "ln-" + C + ":set-data", { data: A, total: s.total ?? A.length, filtered: s.filtered ?? A.length, offset: s.offset, queryGen: i.queryGen }), this._boundDelivered.set(i.targetEl, !0)) : C === "options" ? S ? L(i.targetEl, "ln-options:set-data", { data: A }) : g.store.getAll({}).then((T) => L(i.targetEl, "ln-options:set-data", { data: T.data })) : C === "stat" && L(i.targetEl, "ln-stat:set-count", { count: s.filtered ?? s.total ?? E.length });
      });
    }
  }, b.prototype._reconcileServerMutation = function(s, i) {
    var y;
    if (!i) return;
    const g = this.findChildren(), r = i.meta || {};
    if (s === "create") {
      if (!i.record) return this._reportError("create-empty-response", new Error("Create response missing record payload"), r);
      const a = this.mapper.ingress(i.record);
      (g.storeEl ? this._requestStoreMutation(g, "update", { id: r.tempId, data: a }) : Promise.resolve()).then(() => {
        r.queued && g.queue && L(g.queueEl, "ln-api-queue:resolve-create", { entryId: r.entryId, oldKey: r.tempId, newId: a.id });
      }).catch((w) => this._reportError("create-reconcile", w, r));
    } else if (s === "update") {
      const a = i.record ? this.mapper.ingress(i.record) : null;
      (g.storeEl && a ? this._requestStoreMutation(g, "update", { id: r.id, data: a }) : Promise.resolve()).then(() => {
        r.queued && g.queue && L(g.queueEl, "ln-api-queue:ack", { entryId: r.entryId });
      }).catch((w) => this._reportError("update-reconcile", w, r));
    } else if (s === "ack")
      r.queued && g.queue && L(g.queueEl, "ln-api-queue:ack", { entryId: r.entryId });
    else if (s === "error") {
      const a = i.status || ((y = i.error) == null ? void 0 : y.status) || 0;
      r.kind && r.offset != null && L(r.targetEl, "ln-" + r.kind + ":page-failed", { offset: r.offset }), r.queued && g.queue && L(g.queueEl, "ln-api-queue:nack", { entryId: r.entryId, reason: a === 401 || a === 419 ? "auth" : a === 0 || a >= 500 ? "retry" : "drop" }), g.storeEl && (L(g.storeEl, "ln-data-store:request-sync-failed", { error: i.error || i, status: a }), r.queued || (r.op === "update" && r.snapshot ? L(g.storeEl, "ln-data-store:request-update", { id: r.id, data: r.snapshot }) : r.op === "create" && r.tempId ? L(g.storeEl, "ln-data-store:request-delete", { id: r.tempId }) : r.op === "delete" && r.snapshot && L(g.storeEl, "ln-data-store:request-create", { tempId: r.id, data: r.snapshot }))), this._reportError("connector-error", i.error || i, r);
    }
  }, b.prototype.destroy = function() {
    var s;
    if (this.dom[e]) {
      for (this._destroyed = !0; (s = this._unsubs) != null && s.length; ) this._unsubs.pop()();
      this._unsubs = this._boundQueries = this._boundDelivered = this._queueQueryRefresh = null, this._mutationReceipts.close(new Error("Data coordinator destroyed")), this._mutationReceipts = null, delete this.dom[e];
    }
  };
  function o(s, i) {
    const g = s[e];
    if (g) {
      if (i === "data-ln-data-coordinator-mapper") g.refreshMapper();
      else if (i === d || i === p || i === m || i === c) {
        if (i === d) {
          const r = s.getAttribute(d) || "";
          s.hasAttribute("data-ln-search") && s.getAttribute("data-ln-search") !== r && s.setAttribute("data-ln-search", r);
        }
        g._queueQueryRefresh();
      }
    }
  }
  B(t, e, b, "ln-data-coordinator", {
    attributes: u
  }), window[e].init = window[e];
})();
const Eo = "ln_api_queue", Ao = 2, tt = "outbox", st = "_queue_meta";
function ct(t, e) {
  return t.error || new Error(e);
}
function Pt(t, e) {
  return t.bound([e, -1 / 0], [e, 1 / 0]);
}
function qn(t) {
  return "seq:" + t;
}
function se(t) {
  return "paused:" + t;
}
function Rn(t) {
  t.leaseOwner = null, t.leaseUntil = 0;
}
function So(t, e, n) {
  return typeof t != "string" || t.indexOf(e) === -1 ? t : t.split(e).join(n);
}
function Co(t, e, n, d) {
  const p = /* @__PURE__ */ new Map(), m = [], c = [];
  for (const u of t || [])
    p.has(u.chainKey) || p.set(u.chainKey, []), p.get(u.chainKey).push(u);
  return p.forEach((u, h) => {
    u.sort((_, v) => _.seq - v.seq);
    const l = u[0];
    if (!(!l || l.status === "failed")) {
      if (l.status === "inflight" && (l.leaseUntil || 0) > d) {
        c.push({ chainKey: h, at: l.leaseUntil });
        return;
      }
      if ((l.nextAttemptAt || 0) > d) {
        c.push({ chainKey: h, at: l.nextAttemptAt });
        return;
      }
      l.status = "inflight", l.leaseOwner = e, l.leaseUntil = d + n, l.updatedAt = d, m.push(l);
    }
  }), { entries: m, wakeups: c };
}
function To(t, e, n, d, p) {
  const m = [], c = [];
  for (const u of t || []) {
    if (u.entryId === e) {
      c.push(u.entryId);
      continue;
    }
    u.chainKey === n && (u.chainKey = d, u.targetId === n && (u.targetId = d), u.meta && u.meta.id === n && (u.meta.id = d), u.meta && typeof u.meta.action == "string" && (u.meta.action = So(u.meta.action, n, d)), u.updatedAt = p, m.push(u));
  }
  return { changed: m, deleted: c };
}
class ko {
  constructor(e) {
    e = e || {}, this.indexedDB = e.indexedDB || globalThis.indexedDB, this.keyRange = e.IDBKeyRange || globalThis.IDBKeyRange, this.dbName = e.dbName || Eo, this.now = e.now || (() => Date.now()), this.uuid = e.uuid || (() => crypto.randomUUID()), this._db = null, this._ready = null;
  }
  open() {
    return this._ready ? this._ready : !this.indexedDB || !this.keyRange ? Promise.resolve(null) : (this._ready = new Promise((e, n) => {
      const d = this.indexedDB.open(this.dbName, Ao);
      d.onupgradeneeded = (p) => {
        const m = p.target.result;
        let c;
        m.objectStoreNames.contains(tt) ? c = p.target.transaction.objectStore(tt) : c = m.createObjectStore(tt, { keyPath: "entryId" }), c.indexNames.contains("by_scope_chain") || c.createIndex("by_scope_chain", ["scope", "chainKey"], { unique: !1 }), c.indexNames.contains("by_scope_seq") || c.createIndex("by_scope_seq", ["scope", "seq"], { unique: !1 }), m.objectStoreNames.contains(st) || m.createObjectStore(st, { keyPath: "key" });
      }, d.onerror = () => n(ct(d, "Queue database open failed")), d.onsuccess = (p) => {
        this._db = p.target.result, this._db.onversionchange = () => this.close(), e(this._db);
      };
    }), this._ready);
  }
  close() {
    this._db && this._db.close(), this._db = null, this._ready = null;
  }
  deleteDatabase() {
    return this.close(), this.indexedDB ? new Promise((e, n) => {
      const d = this.indexedDB.deleteDatabase(this.dbName);
      d.onsuccess = () => e(), d.onerror = () => n(ct(d, "Queue database delete failed")), d.onblocked = () => n(new Error("Queue database delete blocked"));
    }) : Promise.resolve();
  }
  allForScope(e) {
    return this.open().then((n) => n ? new Promise((d, p) => {
      const c = n.transaction(tt, "readonly").objectStore(tt).index("by_scope_seq").getAll(Pt(this.keyRange, e));
      c.onsuccess = () => d(c.result || []), c.onerror = () => p(ct(c, "Queue scope read failed"));
    }) : []);
  }
  enqueue(e, n) {
    return n = n || {}, this.open().then((d) => d ? new Promise((p, m) => {
      const c = d.transaction([st, tt], "readwrite"), u = c.objectStore(st), h = c.objectStore(tt), l = qn(e);
      let _ = null;
      const v = (f) => {
        const o = f + 1;
        _ = {
          entryId: this.uuid(),
          scope: e,
          chainKey: n.chainKey,
          seq: o,
          op: n.op,
          targetId: n.targetId !== void 0 ? n.targetId : null,
          payload: n.payload,
          expectedVersion: n.expectedVersion !== void 0 ? n.expectedVersion : null,
          meta: n.meta || {},
          attempts: 0,
          nextAttemptAt: 0,
          status: "pending",
          leaseOwner: null,
          leaseUntil: 0,
          createdAt: this.now(),
          updatedAt: this.now()
        }, u.put({ key: l, value: o }), h.put(_);
      }, b = u.get(l);
      b.onerror = () => m(ct(b, "Queue sequence read failed")), b.onsuccess = () => {
        const f = b.result;
        if (f && typeof f.value == "number") {
          v(f.value);
          return;
        }
        const o = h.index("by_scope_seq").getAll(Pt(this.keyRange, e));
        o.onerror = () => m(ct(o, "Queue sequence migration failed")), o.onsuccess = () => {
          const s = (o.result || []).reduce((i, g) => Math.max(i, g.seq || 0), 0);
          v(s);
        };
      }, c.oncomplete = () => p(_), c.onerror = () => m(c.error || new Error("Queue enqueue transaction failed")), c.onabort = () => m(c.error || new Error("Queue enqueue transaction aborted"));
    }) : null);
  }
  claimReady(e, n, d) {
    return this.open().then((p) => p ? new Promise((m, c) => {
      const u = p.transaction(tt, "readwrite"), h = u.objectStore(tt), l = h.index("by_scope_seq").getAll(Pt(this.keyRange, e)), _ = this.now();
      let v = { entries: [], wakeups: [] };
      l.onerror = () => c(ct(l, "Queue claim read failed")), l.onsuccess = () => {
        v = Co(l.result || [], n, d, _);
        for (const b of v.entries) h.put(b);
      }, u.oncomplete = () => m(v), u.onerror = () => c(u.error || new Error("Queue claim transaction failed")), u.onabort = () => c(u.error || new Error("Queue claim transaction aborted"));
    }) : { entries: [], wakeups: [] });
  }
  ack(e, n) {
    return this._updateEntry(e, n, (d, p) => (p.delete(d.entryId), { status: "acked", entry: d }));
  }
  nack(e, n, d, p) {
    p = p || {};
    const m = p.maxAttempts || 8, c = p.backoff || [2e3, 5e3, 15e3, 6e4, 3e5];
    return this.open().then((u) => u ? new Promise((h, l) => {
      const _ = u.transaction([tt, st], "readwrite"), v = _.objectStore(tt), b = _.objectStore(st), f = v.get(n);
      let o = null;
      f.onerror = () => l(ct(f, "Queue nack read failed")), f.onsuccess = () => {
        const s = f.result;
        if (!(!s || s.scope !== e)) {
          if (d === "drop") {
            v.delete(s.entryId), o = { status: "dropped", entry: s };
            return;
          }
          if (Rn(s), s.updatedAt = this.now(), d === "auth") {
            s.status = "pending", v.put(s), b.put({ key: se(e), value: "auth" }), o = { status: "auth", entry: s };
            return;
          }
          if (d === "retry") {
            if (s.attempts = (s.attempts || 0) + 1, s.attempts >= m) {
              s.status = "failed", s.nextAttemptAt = 0, v.put(s), o = { status: "failed", entry: s };
              return;
            }
            const i = c[Math.min(s.attempts - 1, c.length - 1)];
            s.status = "pending", s.nextAttemptAt = this.now() + i, v.put(s), o = { status: "retry", entry: s, delay: i };
          }
        }
      }, _.oncomplete = () => h(o), _.onerror = () => l(_.error || new Error("Queue nack transaction failed")), _.onabort = () => l(_.error || new Error("Queue nack transaction aborted"));
    }) : null);
  }
  remap(e, n, d) {
    return this._remapTransaction(e, null, n, d);
  }
  resolveCreate(e, n, d, p) {
    return this._remapTransaction(e, n, d, p);
  }
  _remapTransaction(e, n, d, p) {
    return this.open().then((m) => m ? new Promise((c, u) => {
      const h = m.transaction(tt, "readwrite"), l = h.objectStore(tt), _ = l.index("by_scope_seq").getAll(Pt(this.keyRange, e));
      let v = { changed: [], deleted: [] };
      _.onerror = () => u(ct(_, "Queue remap read failed")), _.onsuccess = () => {
        v = To(_.result || [], n, d, p, this.now());
        for (const b of v.deleted) l.delete(b);
        for (const b of v.changed) l.put(b);
      }, h.oncomplete = () => c(v.changed), h.onerror = () => u(h.error || new Error("Queue remap transaction failed")), h.onabort = () => u(h.error || new Error("Queue remap transaction aborted"));
    }) : []);
  }
  resetFailed(e) {
    return this.open().then((n) => n ? new Promise((d, p) => {
      const m = n.transaction(tt, "readwrite"), c = m.objectStore(tt), u = c.index("by_scope_seq").getAll(Pt(this.keyRange, e));
      let h = 0;
      u.onerror = () => p(ct(u, "Queue failed-entry read failed")), u.onsuccess = () => {
        for (const l of u.result || [])
          l.status === "failed" && (l.status = "pending", l.attempts = 0, l.nextAttemptAt = 0, l.updatedAt = this.now(), Rn(l), c.put(l), h++);
      }, m.oncomplete = () => d(h), m.onerror = () => p(m.error || new Error("Queue failed-entry reset failed")), m.onabort = () => p(m.error || new Error("Queue failed-entry reset aborted"));
    }) : 0);
  }
  getPaused(e) {
    return this.open().then((n) => n ? new Promise((d, p) => {
      const c = n.transaction(st, "readonly").objectStore(st).get(se(e));
      c.onsuccess = () => {
        const u = c.result ? c.result.value : !1;
        d(u || !1);
      }, c.onerror = () => p(ct(c, "Queue pause-state read failed"));
    }) : !1);
  }
  setPaused(e, n) {
    return this.open().then((d) => {
      if (d)
        return new Promise((p, m) => {
          const c = d.transaction(st, "readwrite"), u = typeof n == "string" ? n : n ? "manual" : !1;
          c.objectStore(st).put({ key: se(e), value: u }), c.oncomplete = () => p(), c.onerror = () => m(c.error || new Error("Queue pause-state write failed")), c.onabort = () => m(c.error || new Error("Queue pause-state write aborted"));
        });
    });
  }
  clear(e) {
    return this.open().then((n) => {
      if (n)
        return new Promise((d, p) => {
          const m = n.transaction([tt, st], "readwrite"), u = m.objectStore(tt).index("by_scope_seq").openCursor(Pt(this.keyRange, e));
          u.onsuccess = (h) => {
            const l = h.target.result;
            l && (l.delete(), l.continue());
          }, u.onerror = () => p(ct(u, "Queue clear failed")), m.objectStore(st).delete(qn(e)), m.objectStore(st).delete(se(e)), m.oncomplete = () => d(), m.onerror = () => p(m.error || new Error("Queue clear transaction failed")), m.onabort = () => p(m.error || new Error("Queue clear transaction aborted"));
        });
    });
  }
  _updateEntry(e, n, d) {
    return this.open().then((p) => p ? new Promise((m, c) => {
      const u = p.transaction(tt, "readwrite"), h = u.objectStore(tt), l = h.get(n);
      let _ = null;
      l.onerror = () => c(ct(l, "Queue entry read failed")), l.onsuccess = () => {
        const v = l.result;
        !v || v.scope !== e || (_ = d(v, h));
      }, u.oncomplete = () => m(_), u.onerror = () => c(u.error || new Error("Queue entry transaction failed")), u.onabort = () => c(u.error || new Error("Queue entry transaction aborted"));
    }) : null);
  }
}
(function() {
  const t = "data-ln-api-queue", e = "lnApiQueue", n = [2e3, 5e3, 15e3, 6e4, 3e5], d = 8, p = 6e4;
  if (window[e] !== void 0) return;
  function m(l) {
    const _ = l[e];
    _ && _._drain();
  }
  const c = {
    "data-ln-api-queue": { type: "marker", description: "Mounts offline API synchronization queue backed by IndexedDB" },
    "data-ln-api-queue-online": { effect: m, type: "enum", values: ["true", "false"], fallback: "auto", description: "Network connectivity override (true/false, or auto-detect from navigator.onLine)" }
  }, u = new ko({
    indexedDB: window.indexedDB,
    IDBKeyRange: window.IDBKeyRange,
    uuid: _t
  });
  function h(l) {
    this.dom = l, l[e] = this;
    const _ = l.closest("[data-ln-data-coordinator]");
    this.scope = l.id || (_ ? _.id : null) || "default", this._paused = !1, this._timers = /* @__PURE__ */ new Map(), this._workerId = _t(), this._drainPromise = null, this._onlineHandler = () => this._drain(), this._bindEvents(), window.addEventListener("online", this._onlineHandler);
    const v = this;
    return u.open().then((b) => b ? u.getPaused(v.scope) : (console.warn("[ln-api-queue] IndexedDB not available — queue disabled"), !1)).then((b) => {
      if (v._paused = !!b, v._paused) {
        const f = typeof b == "string" ? b : "auth";
        L(v.dom, "ln-api-queue:paused", { reason: f, restored: !0 });
      }
      return v._emitPendingCount();
    }).then(() => v._drain()).catch((b) => {
      console.error("[ln-api-queue] Initialization failed:", b), L(v.dom, "ln-api-queue:error", { operation: "initialize", error: b });
    }), this;
  }
  h.prototype._isOnline = function() {
    const l = this.dom.getAttribute("data-ln-api-queue-online");
    return l === "true" ? !0 : l === "false" ? !1 : navigator.onLine;
  }, h.prototype._emitPendingCount = function() {
    const l = this;
    return u.allForScope(l.scope).then((_) => (L(l.dom, "ln-api-queue:pending-count", { count: _.length, scope: l.scope }), _.length === 0 && L(l.dom, "ln-api-queue:drained", { scope: l.scope }), _));
  }, h.prototype._clearTimer = function(l) {
    const _ = this._timers.get(l);
    _ && (clearTimeout(_), this._timers.delete(l));
  }, h.prototype._scheduleTimer = function(l, _) {
    const v = Math.max(0, _), b = this._timers.get(l);
    b && clearTimeout(b);
    const f = this, o = setTimeout(() => {
      f._timers.delete(l), f._drain();
    }, v);
    this._timers.set(l, o);
  }, h.prototype._drain = function() {
    const l = this;
    return l._paused || !l._isOnline() ? Promise.resolve() : (l._drainPromise || (l._drainPromise = u.claimReady(l.scope, l._workerId, p).then((_) => {
      for (const v of _.wakeups)
        l._scheduleTimer(v.chainKey, v.at - Date.now());
      for (const v of _.entries)
        l._clearTimer(v.chainKey), L(l.dom, "ln-api-queue:send", {
          entryId: v.entryId,
          chainKey: v.chainKey,
          op: v.op,
          targetId: v.targetId,
          payload: v.payload,
          expectedVersion: v.expectedVersion,
          idempotencyKey: v.entryId,
          meta: v.meta
        });
    }).catch((_) => {
      console.error("[ln-api-queue] Drain failed:", _), L(l.dom, "ln-api-queue:error", { operation: "drain", error: _ });
    }).finally(() => {
      l._drainPromise = null;
    })), l._drainPromise);
  }, h.prototype._onEnqueue = function(l) {
    const _ = this;
    return u.enqueue(_.scope, l.detail || {}).then((v) => {
      if (v)
        return _._emitPendingCount().then((b) => (L(_.dom, "ln-api-queue:enqueued", {
          entryId: v.entryId,
          chainKey: v.chainKey,
          count: b.length
        }), _._drain()));
    }).catch((v) => {
      L(_.dom, "ln-api-queue:error", { operation: "enqueue", error: v });
    });
  }, h.prototype._onAck = function(l) {
    const _ = this, v = l.detail || {};
    return u.ack(_.scope, v.entryId).then(() => _._emitPendingCount()).then(() => _._drain()).catch((b) => {
      L(_.dom, "ln-api-queue:error", { operation: "ack", entryId: v.entryId, error: b });
    });
  }, h.prototype._onNack = function(l) {
    const _ = this, v = l.detail || {};
    return u.nack(_.scope, v.entryId, v.reason, {
      maxAttempts: d,
      backoff: n
    }).then((b) => {
      if (b)
        return b.status === "failed" ? L(_.dom, "ln-api-queue:failed", {
          entryId: b.entry.entryId,
          chainKey: b.entry.chainKey,
          attempts: b.entry.attempts
        }) : b.status === "retry" ? _._scheduleTimer(b.entry.chainKey, b.delay) : b.status === "auth" && (_._paused = !0, L(_.dom, "ln-api-queue:paused", { reason: "auth" }), L(_.dom, "ln-api-queue:auth-required", {
          entryId: b.entry.entryId,
          chainKey: b.entry.chainKey
        })), _._emitPendingCount().then(() => {
          if (b.status === "dropped") return _._drain();
        });
    }).catch((b) => {
      L(_.dom, "ln-api-queue:error", { operation: "nack", entryId: v.entryId, error: b });
    });
  }, h.prototype._onRemap = function(l) {
    const _ = this, v = l.detail || {};
    return u.remap(_.scope, v.oldKey, v.newId).catch((b) => {
      L(_.dom, "ln-api-queue:error", { operation: "remap", error: b });
    });
  }, h.prototype._onResolveCreate = function(l) {
    const _ = this, v = l.detail || {};
    return u.resolveCreate(_.scope, v.entryId, v.oldKey, v.newId).then(() => _._emitPendingCount()).then(() => _._drain()).catch((b) => {
      L(_.dom, "ln-api-queue:error", {
        operation: "resolve-create",
        entryId: v.entryId,
        error: b
      });
    });
  }, h.prototype._onResume = function() {
    const l = this;
    return u.setPaused(l.scope, !1).then(() => (l._paused = !1, L(l.dom, "ln-api-queue:resumed", {}), l._drain())).catch((_) => {
      L(l.dom, "ln-api-queue:error", { operation: "resume", error: _ });
    });
  }, h.prototype._onPause = function() {
    const l = this;
    return u.setPaused(l.scope, "manual").then(() => {
      l._paused = !0, L(l.dom, "ln-api-queue:paused", { reason: "manual" });
    }).catch((_) => {
      L(l.dom, "ln-api-queue:error", { operation: "pause", error: _ });
    });
  }, h.prototype._onDrain = function() {
    const l = this;
    return u.resetFailed(l.scope).then(() => {
      const _ = l._drainPromise;
      return _ ? _.then(() => l._drain()) : l._drain();
    }).catch((_) => {
      L(l.dom, "ln-api-queue:error", { operation: "manual-drain", error: _ });
    });
  }, h.prototype._onClear = function() {
    const l = this;
    return l._timers.forEach((_) => clearTimeout(_)), l._timers.clear(), u.clear(l.scope).then(() => {
      l._paused = !1, L(l.dom, "ln-api-queue:pending-count", { count: 0, scope: l.scope }), L(l.dom, "ln-api-queue:drained", { scope: l.scope });
    }).catch((_) => {
      L(l.dom, "ln-api-queue:error", { operation: "clear", error: _ });
    });
  }, h.prototype._bindEvents = function() {
    const l = this;
    l._handlers = {
      enqueue: (_) => l._onEnqueue(_),
      ack: (_) => l._onAck(_),
      nack: (_) => l._onNack(_),
      remap: (_) => l._onRemap(_),
      resolveCreate: (_) => l._onResolveCreate(_),
      resume: () => l._onResume(),
      pause: () => l._onPause(),
      drain: () => l._onDrain(),
      clear: () => l._onClear()
    }, l.dom.addEventListener("ln-api-queue:request-enqueue", l._handlers.enqueue), l.dom.addEventListener("ln-api-queue:ack", l._handlers.ack), l.dom.addEventListener("ln-api-queue:nack", l._handlers.nack), l.dom.addEventListener("ln-api-queue:request-remap", l._handlers.remap), l.dom.addEventListener("ln-api-queue:resolve-create", l._handlers.resolveCreate), l.dom.addEventListener("ln-api-queue:request-resume", l._handlers.resume), l.dom.addEventListener("ln-api-queue:request-pause", l._handlers.pause), l.dom.addEventListener("ln-api-queue:request-drain", l._handlers.drain), l.dom.addEventListener("ln-api-queue:request-clear", l._handlers.clear);
  }, h.prototype.destroy = function() {
    if (!this.dom[e]) return;
    const l = this;
    l.dom.removeEventListener("ln-api-queue:request-enqueue", l._handlers.enqueue), l.dom.removeEventListener("ln-api-queue:ack", l._handlers.ack), l.dom.removeEventListener("ln-api-queue:nack", l._handlers.nack), l.dom.removeEventListener("ln-api-queue:request-remap", l._handlers.remap), l.dom.removeEventListener("ln-api-queue:resolve-create", l._handlers.resolveCreate), l.dom.removeEventListener("ln-api-queue:request-resume", l._handlers.resume), l.dom.removeEventListener("ln-api-queue:request-pause", l._handlers.pause), l.dom.removeEventListener("ln-api-queue:request-drain", l._handlers.drain), l.dom.removeEventListener("ln-api-queue:request-clear", l._handlers.clear), window.removeEventListener("online", l._onlineHandler), l._timers.forEach((_) => clearTimeout(_)), l._timers.clear(), delete l.dom[e];
  }, B(t, e, h, "ln-api-queue", {
    attributes: c
  });
})();
function Di(t) {
  if (t == null || t === "") return null;
  const e = Number(t);
  return Number.isFinite(e) ? e : null;
}
function Bt(t) {
  return String(Math.round(t * 1e3) / 1e3);
}
function Lo(t, e, n) {
  const d = Di(t);
  return d === null || d < 0 ? 0 : Math.min(d, Math.min(e, n) / 2);
}
function xo(t) {
  if (typeof t != "string") return null;
  const e = t.trim().split(/[\s,]+/).map(Number);
  return e.length !== 4 || e.some((n) => !Number.isFinite(n)) || e[2] <= 0 || e[3] <= 0 ? null : { x: e[0], y: e[1], width: e[2], height: e[3] };
}
function Io(t) {
  if (!t || typeof t != "string") return null;
  const e = t.split(":"), n = e[0].trim();
  return n ? {
    field: n,
    direction: e[1] && e[1].trim().toLowerCase() === "desc" ? "desc" : "asc"
  } : null;
}
function qo(t, e) {
  e = e || {};
  const n = e.viewBox || { x: 0, y: 0, width: 1e3, height: 320 }, d = e.xField || "label", p = e.yField || "value", m = e.includeZero !== !1, c = Lo(e.padding, n.width, n.height), u = Array.isArray(t) ? t : [], h = [];
  for (let a = 0; a < u.length; a++) {
    const w = u[a] || {}, E = Di(w[p]);
    E !== null && h.push({
      record: w,
      sourceIndex: a,
      label: w[d] == null ? String(a + 1) : String(w[d]),
      value: E
    });
  }
  if (h.length === 0)
    return {
      points: [],
      linePoints: "",
      areaPoints: "",
      count: 0,
      min: null,
      max: null,
      domainMin: 0,
      domainMax: 1,
      baselineY: n.y + n.height - c
    };
  let l = h[0].value, _ = h[0].value;
  for (let a = 1; a < h.length; a++)
    h[a].value < l && (l = h[a].value), h[a].value > _ && (_ = h[a].value);
  let v = l, b = _;
  m && (v = Math.min(0, v), b = Math.max(0, b)), v === b && (b === 0 ? b = 1 : b > 0 ? v = 0 : b = 0);
  const f = Math.max(1, n.width - c * 2), o = Math.max(1, n.height - c * 2), s = b - v, i = n.y + n.height - c - (0 - v) / s * o, g = [];
  for (let a = 0; a < h.length; a++) {
    const w = h[a], E = h.length === 1 ? 0.5 : a / (h.length - 1), S = n.x + c + E * f, A = n.y + n.height - c - (w.value - v) / s * o;
    g.push({
      record: w.record,
      sourceIndex: w.sourceIndex,
      label: w.label,
      value: w.value,
      x: S,
      y: A,
      pointString: Bt(S) + "," + Bt(A)
    });
  }
  const r = g.map((a) => a.pointString).join(" ");
  let y = "";
  if (g.length > 0) {
    const a = g[0], w = g[g.length - 1], E = Bt(a.x) + "," + Bt(i), S = Bt(w.x) + "," + Bt(i);
    y = E + " " + r + " " + S;
  }
  return {
    points: g,
    linePoints: r,
    areaPoints: y,
    count: g.length,
    min: l,
    max: _,
    domainMin: v,
    domainMax: b,
    baselineY: i
  };
}
(function() {
  const t = "data-ln-chart", e = "lnChart", n = { x: 0, y: 0, width: 1e3, height: 320 };
  if (window[e] !== void 0) return;
  function d(l) {
    const _ = l[e];
    _ && _.requestData();
  }
  function p(l) {
    const _ = l[e];
    _ && _._render();
  }
  const m = {
    "data-ln-chart": { prop: "name", type: "string", read: K, fallback: "", effect: p, description: "Chart instance name or identifier" },
    "data-ln-chart-source": { type: "string", effect: d, description: "Source store or coordinator identifier" },
    "data-ln-chart-sort": { type: "string", effect: d, description: "Field name to sort chart series data by" },
    "data-ln-chart-type": { type: "enum", values: ["line", "bar", "area", "scatter"], fallback: "line", effect: p, description: "Visual chart render type" },
    "data-ln-chart-x": { type: "string", effect: p, description: "Field name mapping to X axis" },
    "data-ln-chart-y": { type: "string", effect: p, description: "Field name mapping to Y axis" },
    "data-ln-chart-padding": { type: "integer", fallback: 20, min: 0, effect: p, description: "Internal plot padding in pixels" },
    "data-ln-chart-zero": { type: "boolean", effect: p, description: "Forces Y axis scale to start at zero" }
  }, c = Y(m);
  function u(l, _) {
    l && (l.textContent = _);
  }
  function h(l) {
    this.dom = l, X(this, l, c), this.source = l.getAttribute("data-ln-chart-source") || this.name, this.plot = l.querySelector("[data-ln-chart-plot]"), this.line = l.querySelector("[data-ln-chart-line]"), this.area = l.querySelector("[data-ln-chart-area]"), this.labels = l.querySelector("[data-ln-chart-labels]"), this.empty = l.querySelector("[data-ln-chart-empty]"), this.minimum = l.querySelector("[data-ln-chart-min]"), this.maximum = l.querySelector("[data-ln-chart-max]"), this.count = l.querySelector("[data-ln-chart-count]"), this._data = [], this.model = null, this.isLoaded = !1;
    const _ = this;
    return this._onSetData = function(v) {
      const b = v.detail || {};
      _._data = Array.isArray(b.data) ? b.data : [], _.isLoaded = !0, _._setLoading(!1), _._render();
    }, this._onSetLoading = function(v) {
      _._setLoading(!!(v.detail && v.detail.loading));
    }, this._onRefresh = function() {
      _.requestData();
    }, l.addEventListener("ln-chart:set-data", this._onSetData), l.addEventListener("ln-chart:set-loading", this._onSetLoading), l.addEventListener("ln-chart:request-refresh", this._onRefresh), this.requestData(), this;
  }
  h.prototype._readOptions = function() {
    const l = this.dom.getAttribute("data-ln-chart-padding"), _ = l === null ? NaN : Number(l), v = (this.dom.getAttribute("data-ln-chart-type") || "line").toLowerCase();
    return {
      xField: this.dom.getAttribute("data-ln-chart-x") || "label",
      yField: this.dom.getAttribute("data-ln-chart-y") || "value",
      includeZero: this.dom.getAttribute("data-ln-chart-zero") !== "false",
      padding: Number.isFinite(_) && _ >= 0 ? _ : 16,
      type: v === "area" || v === "polygon" ? "area" : "line",
      viewBox: this.plot && xo(this.plot.getAttribute("viewBox")) || n
    };
  }, h.prototype._setLoading = function(l) {
    this.dom.classList.toggle("ln-chart--loading", l), this.dom.setAttribute("aria-busy", l ? "true" : "false");
  }, h.prototype._renderLabels = function(l) {
    if (!this.labels || (this.labels.replaceChildren(), l.count === 0)) return;
    const _ = this.name + "-label", v = '[data-ln-template="' + _ + '"]';
    if (!this.dom.querySelector(v) && !document.querySelector(v)) return;
    const b = et(this.dom, _, "ln-chart");
    if (!b) return;
    const f = J(this.dom);
    for (const o of l.points) {
      const s = b.cloneNode(!0);
      Jt(s, {
        label: o.label,
        value: rt(o.value, f)
      }), this.labels.appendChild(s);
    }
  }, h.prototype._render = function() {
    const l = this._readOptions(), _ = qo(this._data, l);
    this.model = _, this.line && (this.line.setAttribute("points", _.linePoints), this.line.toggleAttribute("hidden", _.count === 0)), this.area && (this.area.setAttribute("points", _.areaPoints), this.area.toggleAttribute("hidden", _.count === 0 || l.type !== "area"));
    const v = _.count === 0;
    this.dom.classList.toggle("ln-chart--empty", v), this.empty && this.empty.toggleAttribute("hidden", !v);
    const b = J(this.dom);
    u(this.minimum, rt(_.min, b)), u(this.maximum, rt(_.max, b)), u(this.count, rt(_.count, b)), this._renderLabels(_), L(this.dom, "ln-chart:rendered", {
      chart: this.name,
      count: _.count,
      min: _.min,
      max: _.max
    });
  }, h.prototype.requestData = function() {
    this.source = this.dom.getAttribute("data-ln-chart-source") || this.name, L(this.dom, "ln-chart:request-data", {
      chart: this.name,
      source: this.source,
      sort: Io(this.dom.getAttribute("data-ln-chart-sort")),
      filters: {},
      search: ""
    });
  }, h.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-chart:set-data", this._onSetData), this.dom.removeEventListener("ln-chart:set-loading", this._onSetLoading), this.dom.removeEventListener("ln-chart:request-refresh", this._onRefresh), this._data = [], this.model = null, delete this.dom[e]);
  }, B(t, e, h, "ln-chart", {
    attributes: m
  });
})();
(function() {
  const t = "data-ln-options", e = "lnOptions";
  if (window[e] !== void 0) return;
  const n = {
    "data-ln-options": { prop: "_storeName", type: "string", read: K, fallback: "", description: "Store or coordinator addressing to populate options from" },
    "data-ln-options-value": { prop: "_valueField", type: "string", read: K, fallback: "id", description: "Field name used for option value attribute" },
    "data-ln-options-label": { prop: "_labelField", type: "string", read: K, fallback: "name", description: "Field name used for option visible label text" }
  }, d = Y(n);
  function p(m) {
    this.dom = m, X(this, m, d);
    const c = this;
    return this._onSetData = function(u) {
      u.detail && c._rebuild(u.detail.data || []);
    }, m.addEventListener("ln-options:set-data", this._onSetData), L(m, "ln-options:request-data", { options: this._storeName }), this;
  }
  p.prototype._rebuild = function(m) {
    const c = this.dom, u = this._valueField, h = this._labelField, l = c.getAttribute("data-ln-value") || c.value, _ = c.querySelectorAll("option");
    for (let b = _.length - 1; b >= 0; b--)
      _[b].value !== "" && c.removeChild(_[b]);
    for (let b = 0; b < m.length; b++) {
      const f = m[b], o = document.createElement("option");
      o.value = String(f[u]), o.textContent = f[h] != null ? f[h] : "", c.appendChild(o);
    }
    const v = c.options;
    for (let b = 0; b < v.length; b++)
      if (v[b].value === String(l)) {
        c.value = String(l);
        break;
      }
  }, p.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-options:set-data", this._onSetData), delete this.dom[e]);
  }, B(t, e, p, "ln-options", {
    attributes: n
  });
})();
function Ro(t) {
  if (!t || typeof t != "string") return null;
  const e = t.indexOf(":");
  if (e === -1) return null;
  const n = t.slice(0, e).trim(), d = t.slice(e + 1).trim();
  if (!n) return null;
  const p = {};
  return p[n] = [d], p;
}
function Do(t) {
  return t == null ? "" : String(t);
}
(function() {
  const t = "data-ln-stat", e = "lnStat";
  if (window[e] !== void 0) return;
  const n = {
    "data-ln-stat": { prop: "_storeName", type: "string", read: K, fallback: "", description: "Store or entity name to count" },
    "data-ln-stat-filter": { prop: "_filterRaw", type: "string", read: K, fallback: "", description: "JSON or key:value filter criteria for record counting" }
  }, d = Y(n);
  function p(m) {
    return this.dom = m, X(this, m, d), this._onSetCount = function(c) {
      m.textContent = Do(c.detail && c.detail.count), m.classList.remove("is-loading");
    }, m.addEventListener("ln-stat:set-count", this._onSetCount), L(m, "ln-stat:request-count", {
      stat: this._storeName,
      filters: Ro(this._filterRaw)
    }), this;
  }
  p.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-stat:set-count", this._onSetCount), delete this.dom[e]);
  }, B(t, e, p, "ln-stat", {
    attributes: n
  });
})();
(function() {
  const t = "ln-icon-sprite", e = "#ln-icon-", n = "#ln-icon-custom-", d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let m = null;
  const c = (window.LN_ICON_CDN || "https://cdn.jsdelivr.net/npm/@tabler/icons@3.31.0/icons/outline").replace(/\/$/, ""), u = (window.LN_ICON_CUSTOM_CDN || "").replace(/\/$/, ""), h = "lni:", l = "lni:v", _ = "1";
  function v() {
    try {
      if (localStorage.getItem(l) !== _) {
        for (let r = localStorage.length - 1; r >= 0; r--) {
          const y = localStorage.key(r);
          y && y.indexOf(h) === 0 && localStorage.removeItem(y);
        }
        localStorage.setItem(l, _);
      }
    } catch {
    }
  }
  v();
  function b() {
    return m || (m = document.getElementById(t), m || (m = document.createElementNS("http://www.w3.org/2000/svg", "svg"), m.id = t, m.setAttribute("hidden", ""), m.setAttribute("aria-hidden", "true"), m.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "defs")), document.body.insertBefore(m, document.body.firstChild))), m;
  }
  function f(r) {
    return r.indexOf(n) === 0 ? u + "/" + r.slice(n.length) + ".svg" : c + "/" + r.slice(e.length) + ".svg";
  }
  function o(r, y) {
    const a = y.match(/viewBox="([^"]+)"/), w = a ? a[1] : "0 0 24 24", E = y.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i), S = E ? E[1].trim() : "", A = y.match(/<svg([^>]*)>/i), C = A ? A[1] : "", T = document.createElementNS("http://www.w3.org/2000/svg", "symbol");
    T.id = r, T.setAttribute("viewBox", w), ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin"].forEach(function(x) {
      const I = C.match(new RegExp(x + '="([^"]*)"'));
      I && T.setAttribute(x, I[1]);
    }), T.innerHTML = S, b().querySelector("defs").appendChild(T);
  }
  function s(r) {
    if (d.has(r) || p.has(r)) return;
    if (r.indexOf(n) === 0 && !u) {
      console.warn("[ln-icon] Custom icon requested but no CUSTOM_CDN configured:", r);
      return;
    }
    const y = r.slice(1);
    try {
      const w = localStorage.getItem(h + y);
      if (w) {
        o(y, w), d.add(r);
        return;
      }
    } catch {
    }
    p.add(r);
    const a = f(r);
    fetch(a).then(function(w) {
      if (!w.ok) throw new Error(w.status);
      return w.text();
    }).then(function(w) {
      o(y, w), d.add(r), p.delete(r);
      try {
        localStorage.setItem(h + y, w);
      } catch {
      }
    }).catch(function(w) {
      console.error("[ln-icon] Fetch failed for:", y, w), p.delete(r);
    });
  }
  function i(r) {
    const y = 'use[href^="' + e + '"], use[href^="' + n + '"]', a = r.querySelectorAll ? r.querySelectorAll(y) : [];
    if (r.matches && r.matches(y)) {
      const w = r.getAttribute("href");
      w && s(w);
    }
    Array.prototype.forEach.call(a, function(w) {
      const E = w.getAttribute("href");
      E && s(E);
    });
  }
  function g() {
    i(document), ft(function() {
      Zt({
        query: 'use[href^="#ln-icon-"]',
        onInit: function(r) {
          i(r);
        }
      }), qt(["href"], function(r) {
        if ((r.tagName ? r.tagName.toLowerCase() : "") === "use") {
          const a = r.getAttribute("href");
          a && (a.indexOf(e) === 0 || a.indexOf(n) === 0) && s(a);
        }
      });
    }, "ln-icon");
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", g) : g();
})();
const rn = /* @__PURE__ */ new Set([
  "data-ln-accordion",
  "data-ln-ajax",
  "data-ln-api-base-url",
  "data-ln-api-connector",
  "data-ln-api-connector-query-debounce",
  "data-ln-api-endpoint",
  "data-ln-api-headers",
  "data-ln-api-param-limit",
  "data-ln-api-param-offset",
  "data-ln-api-param-search",
  "data-ln-api-param-sort-dir",
  "data-ln-api-param-sort-field",
  "data-ln-api-path",
  "data-ln-api-queue",
  "data-ln-api-queue-online",
  "data-ln-attr",
  "data-ln-autoresize",
  "data-ln-autosave",
  "data-ln-autosave-clear",
  "data-ln-autosave-debounce-input",
  "data-ln-autosave-exclude",
  "data-ln-chart",
  "data-ln-chart-area",
  "data-ln-chart-count",
  "data-ln-chart-empty",
  "data-ln-chart-labels",
  "data-ln-chart-line",
  "data-ln-chart-max",
  "data-ln-chart-min",
  "data-ln-chart-padding",
  "data-ln-chart-plot",
  "data-ln-chart-sort",
  "data-ln-chart-source",
  "data-ln-chart-type",
  "data-ln-chart-x",
  "data-ln-chart-y",
  "data-ln-chart-zero",
  "data-ln-circular-progress",
  "data-ln-circular-progress-label",
  "data-ln-circular-progress-max",
  "data-ln-class",
  "data-ln-col",
  "data-ln-confirm",
  "data-ln-confirm-active",
  "data-ln-confirm-announcer",
  "data-ln-confirm-idle",
  "data-ln-confirm-state",
  "data-ln-confirm-timeout",
  "data-ln-connector",
  "data-ln-couchdb-auth",
  "data-ln-couchdb-connector",
  "data-ln-couchdb-db",
  "data-ln-couchdb-headers",
  "data-ln-couchdb-url",
  "data-ln-data-coordinator",
  "data-ln-data-coordinator-connector",
  "data-ln-data-coordinator-filters",
  "data-ln-data-coordinator-mapper",
  "data-ln-data-coordinator-no-autosync",
  "data-ln-data-coordinator-scope",
  "data-ln-data-coordinator-search",
  "data-ln-data-coordinator-sort-direction",
  "data-ln-data-coordinator-sort-field",
  "data-ln-data-coordinator-stale",
  "data-ln-data-store",
  "data-ln-data-store-frozen",
  "data-ln-data-store-indexes",
  "data-ln-data-store-no-autosync",
  "data-ln-data-store-no-local-query",
  "data-ln-data-store-search-fields",
  "data-ln-data-store-seed",
  "data-ln-data-store-stale",
  "data-ln-date",
  "data-ln-date-dict",
  "data-ln-date-dict-key",
  "data-ln-date-field",
  "data-ln-date-format",
  "data-ln-date-label",
  "data-ln-date-locale",
  "data-ln-debug",
  "data-ln-dropdown",
  "data-ln-dropdown-menu",
  "data-ln-dropdown-placement",
  "data-ln-dropdown-position",
  "data-ln-editor",
  "data-ln-editor-action",
  "data-ln-editor-source",
  "data-ln-empty",
  "data-ln-empty-state",
  "data-ln-empty-when",
  "data-ln-error",
  "data-ln-external-link",
  "data-ln-external-links-hint",
  "data-ln-field",
  "data-ln-fill-as",
  "data-ln-fill-form",
  "data-ln-fill-id",
  "data-ln-fillable",
  "data-ln-filter",
  "data-ln-filter-col",
  "data-ln-filter-hide",
  "data-ln-filter-key",
  "data-ln-filter-options",
  "data-ln-filter-reset",
  "data-ln-filter-search",
  "data-ln-filter-target",
  "data-ln-filter-value",
  "data-ln-filter-values",
  "data-ln-fluid",
  "data-ln-form",
  "data-ln-form-action-edit",
  "data-ln-form-action-method",
  "data-ln-hash",
  "data-ln-include",
  "data-ln-initial-value",
  "data-ln-item",
  "data-ln-item-action",
  "data-ln-item-id",
  "data-ln-item-select",
  "data-ln-key",
  "data-ln-key-allow-input",
  "data-ln-key-for",
  "data-ln-key-map",
  "data-ln-key-modifier",
  "data-ln-key-target",
  "data-ln-link",
  "data-ln-list",
  "data-ln-list-body",
  "data-ln-list-count",
  "data-ln-list-empty",
  "data-ln-list-field",
  "data-ln-list-filtered",
  "data-ln-list-select-all",
  "data-ln-list-selectable",
  "data-ln-list-selected",
  "data-ln-list-source",
  "data-ln-list-total",
  "data-ln-list-window",
  "data-ln-list-window-page",
  "data-ln-list-window-threshold",
  "data-ln-modal",
  "data-ln-modal-close",
  "data-ln-modal-for",
  "data-ln-modal-mode",
  "data-ln-modal-when",
  "data-ln-nav",
  "data-ln-nav-exact",
  "data-ln-number",
  "data-ln-number-decimals",
  "data-ln-number-max",
  "data-ln-number-min",
  "data-ln-obfuscator",
  "data-ln-obfuscator-codec",
  "data-ln-obfuscator-key",
  "data-ln-options",
  "data-ln-options-label",
  "data-ln-options-value",
  "data-ln-outlet",
  "data-ln-panel",
  "data-ln-persist",
  "data-ln-persist-scope",
  "data-ln-picklist",
  "data-ln-picklist-list",
  "data-ln-picklist-max",
  "data-ln-popover",
  "data-ln-popover-for",
  "data-ln-popover-placement",
  "data-ln-popover-position",
  "data-ln-progress",
  "data-ln-progress-max",
  "data-ln-query",
  "data-ln-render-key",
  "data-ln-repeater",
  "data-ln-repeater-add",
  "data-ln-repeater-add-for",
  "data-ln-repeater-item",
  "data-ln-repeater-list",
  "data-ln-repeater-max",
  "data-ln-repeater-min",
  "data-ln-repeater-reindex",
  "data-ln-repeater-remove",
  "data-ln-route",
  "data-ln-route-keep",
  "data-ln-route-target",
  "data-ln-route-title",
  "data-ln-router-base",
  "data-ln-router-hydrate",
  "data-ln-scroll",
  "data-ln-scroll-behavior",
  "data-ln-scroll-block",
  "data-ln-scroll-delay",
  "data-ln-scroll-focus",
  "data-ln-scroll-set",
  "data-ln-scroll-update-hash",
  "data-ln-search",
  "data-ln-search-clear",
  "data-ln-search-clear-for",
  "data-ln-search-exclude",
  "data-ln-search-fields",
  "data-ln-search-for",
  "data-ln-search-hide",
  "data-ln-search-items",
  "data-ln-show",
  "data-ln-slug-from",
  "data-ln-sort",
  "data-ln-sort-dir",
  "data-ln-sort-exclude",
  "data-ln-sort-field",
  "data-ln-sort-icon",
  "data-ln-sort-items",
  "data-ln-sort-state",
  "data-ln-sortable",
  "data-ln-sortable-handle",
  "data-ln-stat",
  "data-ln-stat-card",
  "data-ln-stat-filter",
  "data-ln-stat-label",
  "data-ln-stat-trend",
  "data-ln-stat-value",
  "data-ln-step",
  "data-ln-step-label",
  "data-ln-stepper",
  "data-ln-store",
  "data-ln-tab",
  "data-ln-table",
  "data-ln-table-body",
  "data-ln-table-cell-attr",
  "data-ln-table-clear",
  "data-ln-table-clear-all",
  "data-ln-table-col",
  "data-ln-table-col-filter",
  "data-ln-table-col-select",
  "data-ln-table-col-sort",
  "data-ln-table-coordinator",
  "data-ln-table-count",
  "data-ln-table-dict",
  "data-ln-table-empty",
  "data-ln-table-empty-when",
  "data-ln-table-filter-col",
  "data-ln-table-filtered",
  "data-ln-table-loading",
  "data-ln-table-row",
  "data-ln-table-row-action",
  "data-ln-table-row-id",
  "data-ln-table-row-select",
  "data-ln-table-select-all-label",
  "data-ln-table-selectable",
  "data-ln-table-selected",
  "data-ln-table-sort",
  "data-ln-table-source",
  "data-ln-table-total",
  "data-ln-table-window",
  "data-ln-table-window-page",
  "data-ln-table-window-threshold",
  "data-ln-tabs",
  "data-ln-tabs-active",
  "data-ln-tabs-default",
  "data-ln-tabs-focus",
  "data-ln-tabs-key",
  "data-ln-template",
  "data-ln-time",
  "data-ln-time-locale",
  "data-ln-toast",
  "data-ln-toast-close",
  "data-ln-toast-item",
  "data-ln-toast-max",
  "data-ln-toast-timeout",
  "data-ln-toast-when",
  "data-ln-toggle",
  "data-ln-toggle-action",
  "data-ln-toggle-for",
  "data-ln-tooltip",
  "data-ln-tooltip-enhance",
  "data-ln-tooltip-enhanced",
  "data-ln-tooltip-placement",
  "data-ln-tooltip-position",
  "data-ln-translatable",
  "data-ln-translatable-lang",
  "data-ln-translations",
  "data-ln-translations-active",
  "data-ln-translations-add",
  "data-ln-translations-default",
  "data-ln-translations-dict",
  "data-ln-translations-lang",
  "data-ln-translations-locales",
  "data-ln-translations-menu",
  "data-ln-translations-placeholder",
  "data-ln-translations-prefix",
  "data-ln-translations-remove-label",
  "data-ln-ui-coordinator",
  "data-ln-upload",
  "data-ln-upload-accept",
  "data-ln-upload-action",
  "data-ln-upload-delete",
  "data-ln-upload-dict",
  "data-ln-upload-ext",
  "data-ln-upload-file-field",
  "data-ln-upload-id",
  "data-ln-upload-ids-field",
  "data-ln-upload-item",
  "data-ln-upload-list",
  "data-ln-upload-local-id",
  "data-ln-upload-max-files",
  "data-ln-upload-max-size",
  "data-ln-upload-progress",
  "data-ln-upload-size",
  "data-ln-upload-state",
  "data-ln-upload-zone",
  "data-ln-validate",
  "data-ln-validate-error",
  "data-ln-validate-errors",
  "data-ln-value",
  "data-ln-websocket-connector",
  "data-ln-websocket-connector-url"
]);
function Oo(t, e) {
  if (t === e) return 0;
  if (!t.length) return e.length;
  if (!e.length) return t.length;
  const n = [];
  for (let d = 0; d <= e.length; d++) n[d] = [d];
  for (let d = 0; d <= t.length; d++) n[0][d] = d;
  for (let d = 1; d <= e.length; d++)
    for (let p = 1; p <= t.length; p++)
      e.charAt(d - 1) === t.charAt(p - 1) ? n[d][p] = n[d - 1][p - 1] : n[d][p] = Math.min(
        n[d - 1][p - 1] + 1,
        n[d][p - 1] + 1,
        n[d - 1][p] + 1
      );
  return n[e.length][t.length];
}
function No(t, e = rn) {
  if (e.has(t)) return null;
  let n = null, d = 1 / 0;
  const p = Math.max(3, Math.floor(t.length * 0.4));
  for (const m of e) {
    if (Math.abs(t.length - m.length) > 3 || Math.abs(t.length - m.length) >= d) continue;
    const c = Oo(t, m);
    c < d && (d = c, n = m);
  }
  return d <= p ? n : null;
}
function Oi(t) {
  return typeof CSS < "u" && CSS.escape ? CSS.escape(t) : t.replace(/([!"#$%&'()*+,.\/:;<=>?@[\\\]^`{|}~])/g, "\\$1");
}
function Mo(t = document) {
  const e = t.ownerDocument || t, n = t.nodeType === 9 ? t.body || t.documentElement : t;
  if (!n) return [];
  const d = [], p = [n, ...n.querySelectorAll("*")];
  for (let m = 0; m < p.length; m++) {
    const c = p[m];
    if (c.attributes)
      for (let u = 0; u < c.attributes.length; u++) {
        const h = c.attributes[u];
        if (h.name.startsWith("data-ln-") && h.name.endsWith("-for")) {
          const l = (h.value || "").trim();
          if (!l) {
            d.push({
              type: "id-empty",
              element: c,
              attribute: h.name,
              targetId: "",
              message: `[ln-debug] Empty ID reference in <${c.tagName.toLowerCase()} ${h.name}="">.`
            });
            continue;
          }
          e.getElementById(l) || e.querySelector("#" + Oi(l)) || d.push({
            type: "id-unresolved",
            element: c,
            attribute: h.name,
            targetId: l,
            message: `[ln-debug] Unresolved ID reference: <${c.tagName.toLowerCase()} ${h.name}="${l}"> targets "#${l}", but no element with id="${l}" exists in the document.`
          });
        }
      }
  }
  return d;
}
function Fo(t = document) {
  const e = t.ownerDocument || t, n = t.nodeType === 9 ? t.body || t.documentElement : t;
  if (!n) return [];
  const d = [], p = [n, ...n.querySelectorAll("*")];
  for (let m = 0; m < p.length; m++) {
    const c = p[m];
    if (c.attributes)
      for (let u = 0; u < c.attributes.length; u++) {
        const h = c.attributes[u];
        if (h.name.startsWith("data-ln-") && (h.name.endsWith("-source") || h.name.endsWith("-store")) && h.name !== "data-ln-data-store") {
          const _ = (h.value || "").trim();
          if (!_) {
            d.push({
              type: "store-empty",
              element: c,
              attribute: h.name,
              storeName: "",
              message: `[ln-debug] Empty store reference in <${c.tagName.toLowerCase()} ${h.name}="">.`
            });
            continue;
          }
          const v = Oi(_), b = e.querySelector(`[data-ln-data-store="${v}"], [data-ln-store="${v}"]`), f = typeof window < "u" && window.lnDataStore && typeof window.lnDataStore.getStore == "function" && window.lnDataStore.getStore(_);
          !b && !f && d.push({
            type: "store-unresolved",
            element: c,
            attribute: h.name,
            storeName: _,
            message: `[ln-debug] Unresolved store reference: <${c.tagName.toLowerCase()} ${h.name}="${_}"> targets store "${_}", but no [data-ln-data-store="${_}"] exists in the document.`
          });
        }
      }
  }
  return d;
}
function Po(t = document) {
  t.ownerDocument;
  const e = t.nodeType === 9 ? t.body || t.documentElement : t;
  if (!e) return [];
  const n = [], d = Array.from(e.querySelectorAll("[data-ln-data-store]"));
  e.hasAttribute && e.hasAttribute("data-ln-data-store") && d.unshift(e);
  const p = /* @__PURE__ */ new Map();
  for (let m = 0; m < d.length; m++) {
    const c = d[m], u = (c.getAttribute("data-ln-data-store") || "").trim();
    u && (p.has(u) || p.set(u, []), p.get(u).push(c));
  }
  for (const [m, c] of p.entries())
    c.length > 1 && n.push({
      type: "store-duplicate",
      storeName: m,
      elements: c,
      message: `[ln-debug] Duplicate store name: Multiple elements declare data-ln-data-store="${m}". Store names must be unique across the document.`
    });
  return n;
}
function Bo(t = typeof document < "u" ? document : null, e = rn) {
  const n = t && (t.nodeType === 9 ? t.body || t.documentElement : t);
  if (!n) return [];
  const d = [], p = [n, ...n.querySelectorAll("*")];
  for (let m = 0; m < p.length; m++) {
    const c = p[m];
    if (c.attributes)
      for (let u = 0; u < c.attributes.length; u++) {
        const h = c.attributes[u];
        if (!h.name.startsWith("data-ln-") || e.has(h.name)) continue;
        const l = No(h.name, e);
        d.push({
          type: "attribute-unknown",
          element: c,
          attribute: h.name,
          suggestion: l,
          message: `[ln-debug] Unknown attribute "${h.name}" on <${c.tagName.toLowerCase()}>.${l ? ` Did you mean "${l}"?` : ""}`
        });
      }
  }
  return d;
}
function Ue(t = typeof document < "u" ? document : null, e = {}) {
  if (!t)
    return { idIssues: [], storeIssues: [], uniquenessIssues: [], spellingIssues: [], total: 0 };
  const n = e.validAttributes || rn, d = Mo(t), p = Fo(t), m = Po(t), c = Bo(t, n), u = [
    ...d,
    ...p,
    ...m,
    ...c
  ];
  if (!e.silent)
    for (let h = 0; h < u.length; h++)
      console.warn(u[h].message);
  return {
    idIssues: d,
    storeIssues: p,
    uniquenessIssues: m,
    spellingIssues: c,
    total: u.length
  };
}
let Le = null;
function ae(t = typeof document < "u" ? document : null, e = 50, n = null) {
  if (!t || !pe()) return;
  clearTimeout(Le);
  const d = () => {
    Le = setTimeout(() => {
      Le = null;
      const p = Ue(t);
      n && n(p);
    }, e);
  };
  if (Wn() > 0) return ut(d);
  d();
}
function Ho(t, e, n, d) {
  t === "event" ? (console.groupCollapsed("[ln-debug] event", e), console.log("target", n), console.log("detail", d), console.groupEnd()) : t === "attr" && (console.groupCollapsed("[ln-debug] attr", e), console.log("target", n), console.log("old → new", d.oldValue, "→", d.newValue), console.groupEnd());
}
let Lt = [];
function Uo() {
  Lt = Array.from(document.body.querySelectorAll("[data-ln-debug]")), document.body.hasAttribute("data-ln-debug") && Lt.push(document.body);
}
function Ni(t) {
  if (t === window || t === document)
    return Lt.indexOf(document.body) !== -1;
  for (let e = 0; e < Lt.length; e++)
    if (Lt[e].contains(t)) return !0;
  return !1;
}
function zo(t, e, n, d) {
  Ni(n) && Ho(t, e, n, d);
}
function ze() {
  Uo(), Ki(Lt.length > 0 ? zo : null, Lt.length > 0 ? Ni : null);
}
function Dn() {
  ze();
}
function Ko() {
  typeof window > "u" || (window.lnCore = window.lnCore || {}, !window.lnCore._debugGateBound && (window.lnCore._debugGateBound = !0, ft(function() {
    ze(), qt(["data-ln-debug"], ze);
  }, "ln-debug")));
}
(function() {
  const t = "data-ln-debug", e = "lnDebug";
  if (typeof window < "u" && window[e] !== void 0) return;
  const n = {
    "data-ln-debug": { type: "marker", description: "Enables developer diagnostics overlay, live validation badges, and inspection logging" }
  };
  Ko();
  function d(m) {
    return this.dom = m, ae(m), Dn(), this;
  }
  d.prototype.verify = function(m, c) {
    return Ue(m || (this.dom ? this.dom.ownerDocument || this.dom : document), c);
  }, d.prototype.destroy = function() {
    delete this.dom[e], Dn();
  };
  const p = B(t, e, d, "ln-debug", {
    attributes: n,
    onInit: (m) => ae(m),
    onSubtreeChange: (m) => ae(m)
  });
  p.verify = function(m, c) {
    return Ue(m || document, c);
  }, p.schedule = function(m, c, u) {
    return ae(m || document, c, u);
  };
})();
