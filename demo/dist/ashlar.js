function me() {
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
      let u = null;
      for (let p = 1; p < e.length; p++)
        if (e[p] && e[p].nodeType === 1) {
          u = e[p];
          break;
        }
      if (!Ke(u))
        return;
    }
    t.apply(console, e);
  };
}
function ji(t, e) {
  window.lnCore = window.lnCore || {}, window.lnCore._debugSink = t, window.lnCore._debugIsContained = e || null;
}
function Wi(t) {
  window.lnCore = window.lnCore || {}, window.lnCore._persistSink = t;
}
function x(t, e, i) {
  const u = i || {};
  window.lnCore._debugSink && window.lnCore._debugSink("event", e, t, u), t.dispatchEvent(new CustomEvent(e, {
    bubbles: !0,
    detail: u
  }));
}
function U(t, e, i) {
  const u = i || {};
  window.lnCore._debugSink && window.lnCore._debugSink("event", e, t, u);
  const p = new CustomEvent(e, {
    bubbles: !0,
    cancelable: !0,
    detail: u
  });
  return t.dispatchEvent(p), p;
}
function Mn(t, e, i) {
  t._applyFilterAndSort(), t._vStart = -1, t._vEnd = -1, t._render(), t._updateFooter();
  const u = {
    sort: t.currentSort,
    filters: t.currentFilters,
    search: t.currentSearch
  };
  u[i] = t.name, x(t.dom, e, u);
}
function gt(t, e) {
  if (!document.body) {
    document.addEventListener("DOMContentLoaded", function() {
      gt(t, e);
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
function Vi(t) {
  if (!t) return !1;
  if (typeof t.closest == "function")
    return !!t.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])');
  const e = String(t.tagName || "").toLowerCase();
  return e === "input" || e === "textarea" || e === "select" || !!t.isContentEditable;
}
function je(t) {
  return !!(!t || t.disabled || typeof t.getAttribute == "function" && t.getAttribute("aria-disabled") === "true" || typeof t.closest == "function" && t.closest("[inert]"));
}
function $i(t, e) {
  return !t || !document.contains(t) || je(t) || e && typeof t[e] != "function" ? !1 : $t(t);
}
function Fn(t, e) {
  if (t.ctrlKey || t.metaKey || t.shiftKey || t.altKey || t.button !== 0 || !e) return !1;
  const i = e.getAttribute("href");
  return !(!i || e.getAttribute("target") === "_blank" || e.hasAttribute("download") || i.startsWith("mailto:") || i.startsWith("tel:") || i === "#" || i.startsWith("#") || e.hostname && e.hostname !== window.location.hostname);
}
function yt(t) {
  return t.hasAttribute("value") ? t.getAttribute("value") : t.hasAttribute("data-ln-value") ? t.getAttribute("data-ln-value") : t.tagName === "TIME" && t.hasAttribute("datetime") ? t.getAttribute("datetime") : t.textContent.trim();
}
function Pn(t) {
  const e = t.querySelector('input[name="_method"]');
  return ((e && e.value !== "" ? e.value : t.method) || "").toUpperCase();
}
function We(t, e) {
  const i = !!(e && e.typed), u = e && e.exclude, p = {}, f = t.elements, s = {};
  if (i)
    for (let l = 0; l < f.length; l++) {
      const a = f[l];
      a.name && a.type === "checkbox" && !a.disabled && (s[a.name] = (s[a.name] || 0) + 1);
    }
  for (let l = 0; l < f.length; l++) {
    const a = f[l];
    if (!(!a.name || a.disabled || a.type === "file" || a.type === "submit" || a.type === "button") && !(u && a.matches && a.matches(u)))
      if (a.type === "checkbox")
        i && s[a.name] === 1 ? p[a.name] = a.checked : (p[a.name] || (p[a.name] = []), a.checked && p[a.name].push(a.value));
      else if (a.type === "radio")
        a.checked && (p[a.name] = a.value);
      else if (a.type === "select-multiple") {
        p[a.name] = [];
        for (let o = 0; o < a.options.length; o++)
          a.options[o].selected && p[a.name].push(a.options[o].value);
      } else if (i && a.type === "hidden")
        p[a.name] = a.value;
      else if (i && (a.type === "number" || a.type === "range")) {
        const o = Number(a.value);
        p[a.name] = a.value === "" || isNaN(o) ? null : o;
      } else
        p[a.name] = a.value;
  }
  return p;
}
function de(t) {
  if (typeof t != "string") return !!t;
  const e = t.trim().toLowerCase();
  return e !== "false" && e !== "0" && e !== "" && e !== "off" && e !== "no";
}
function Ve(t, e) {
  const i = t.elements, u = [], p = {};
  for (let f = 0; f < i.length; f++) {
    const s = i[f];
    s.name && s.type === "checkbox" && (p[s.name] = (p[s.name] || 0) + 1);
  }
  for (let f = 0; f < i.length; f++) {
    const s = i[f];
    if (s.type === "file" || s.type === "submit" || s.type === "button") continue;
    const l = s.getAttribute("data-ln-fill-as") || s.name;
    if (!l || !(l in e)) continue;
    const a = e[l];
    if (s.type === "checkbox") {
      if (Array.isArray(a))
        s.checked = a.indexOf(s.value) !== -1;
      else if (p[s.name] > 1) {
        const o = String(a).split(",").map(function(m) {
          return m.trim();
        });
        s.checked = o.indexOf(s.value) !== -1;
      } else
        s.checked = de(a);
      u.push(s);
    } else if (s.type === "radio")
      s.checked = s.value === String(a), u.push(s);
    else if (s.type === "select-multiple") {
      if (Array.isArray(a))
        for (let o = 0; o < s.options.length; o++)
          s.options[o].selected = a.indexOf(s.options[o].value) !== -1;
      u.push(s);
    } else
      s.value = a, s.tagName === "SELECT" && a != null && s.setAttribute("data-ln-value", a), u.push(s);
  }
  return u;
}
function $e(t, e, { get: i, set: u }) {
  Object.defineProperty(t, "value", {
    get: function() {
      return i ? i.call(this) : e.get.call(this);
    },
    set: function(p) {
      u ? u.call(this, p, (f) => e.set.call(this, f)) : e.set.call(this, p);
    },
    configurable: !0
  });
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.coerceBool = de, window.lnCore.populateForm = Ve, window.lnCore.serializeForm = We, window.lnCore.resolveFormMethod = Pn);
function wt(...t) {
  return t.filter((e) => e != null && e !== "").map((e, i) => i === 0 ? e.replace(/\/+$/, "") : e.replace(/^\/+/, "").replace(/\/+$/, "")).filter(Boolean).join("/");
}
function Kt(t, e) {
  return Object.assign({
    "Content-Type": "application/json",
    Accept: "application/json"
  }, t, e ? { Authorization: e } : null);
}
function Bn(t, e = "ln-core") {
  try {
    return t ? JSON.parse(t) : {};
  } catch (i) {
    return console.error(`[${e}] Invalid headers JSON:`, i), {};
  }
}
const Hn = {};
function Gi(t, e) {
  Hn[t] = e;
}
function Qi(t) {
  return Hn[t] || { ingress: (e) => e, egress: (e) => e };
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.registerDataMapper = Gi, window.lnCore.getDataMapper = Qi);
function tt(t) {
  const e = t ? t.closest("[lang]") : null, i = (e ? e.getAttribute("lang") || e.lang : null) || (typeof document < "u" && document.documentElement ? document.documentElement.getAttribute("lang") || document.documentElement.lang : null) || (typeof navigator < "u" ? navigator.language : null);
  return i ? i.trim() : "en-US";
}
function Ut() {
  typeof window > "u" || (window.lnCore = window.lnCore || {}, !window.lnCore._localeObserverBound && (window.lnCore._localeObserverBound = !0, gt(function() {
    new MutationObserver(function() {
      x(document, "ln-core:locale-change", {});
    }).observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["lang"],
      subtree: !0
    });
  }, "ln-core")));
}
const Un = {};
function zn(t, e) {
  if (!t || typeof e != "object") return;
  const i = t.toLowerCase().split("-")[0];
  Un[i] = e;
}
function Tt(t) {
  if (!t) return null;
  const e = t.toLowerCase().split("-")[0];
  return Un[e] || null;
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.registerLocaleFallback = zn, window.lnCore.getLocaleFallback = Tt, window.lnCore.ensureLocaleObserver = Ut);
const ye = {};
function ue(t, e) {
  ye[t] || (ye[t] = document.querySelector('[data-ln-template="' + t + '"]'));
  const i = ye[t];
  return i ? i.content.cloneNode(!0) : (console.warn("[" + (e || "ln-core") + '] Template "' + t + '" not found'), null);
}
function it(t, e, i) {
  if (t) {
    const u = t.querySelector('[data-ln-template="' + e + '"]');
    if (u) return u.content.cloneNode(!0);
  }
  return ue(e, i);
}
function dt(t, e) {
  if (!t || !e) return t;
  const i = t.querySelectorAll("[data-ln-field]");
  for (let s = 0; s < i.length; s++) {
    const l = i[s], a = l.getAttribute("data-ln-field");
    e[a] != null && (l.textContent = e[a]);
  }
  const u = t.querySelectorAll("[data-ln-attr]");
  for (let s = 0; s < u.length; s++) {
    const l = u[s], a = l.getAttribute("data-ln-attr").split(",");
    for (let o = 0; o < a.length; o++) {
      const m = a[o].trim().split(":");
      if (m.length !== 2) continue;
      const b = m[0].trim(), _ = m[1].trim();
      e[_] != null && l.setAttribute(b, e[_]);
    }
  }
  const p = t.querySelectorAll("[data-ln-show]");
  for (let s = 0; s < p.length; s++) {
    const l = p[s], a = l.getAttribute("data-ln-show");
    a in e && l.classList.toggle("hidden", !e[a]);
  }
  const f = t.querySelectorAll("[data-ln-class]");
  for (let s = 0; s < f.length; s++) {
    const l = f[s], a = l.getAttribute("data-ln-class").split(",");
    for (let o = 0; o < a.length; o++) {
      const m = a[o].trim().split(":");
      if (m.length !== 2) continue;
      const b = m[0].trim(), _ = m[1].trim();
      _ in e && l.classList.toggle(b, !!e[_]);
    }
  }
  return t;
}
function Xi(t, e) {
  t.matches && t.matches("[data-ln-form], [data-ln-fillable]") && (window.lnCore._debugSink && window.lnCore._debugSink("event", "ln-fill", t, e ?? null), t.dispatchEvent(new CustomEvent("ln-fill", { detail: e ?? null, bubbles: !0 })));
  const i = t.querySelectorAll("[data-ln-form], [data-ln-fillable]");
  for (let u = 0; u < i.length; u++)
    window.lnCore._debugSink && window.lnCore._debugSink("event", "ln-fill", i[u], e ?? null), i[u].dispatchEvent(new CustomEvent("ln-fill", { detail: e ?? null, bubbles: !0 }));
  return t;
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore._fillBound || (window.lnCore._fillBound = !0, document.addEventListener("ln-fill", function(t) {
  if (!(!t.target.matches || !t.target.matches("[data-ln-fillable]")))
    if (t.detail)
      dt(t.target, t.detail);
    else {
      const e = t.target.querySelectorAll("[data-ln-field]");
      for (let i = 0; i < e.length; i++)
        e[i].textContent = "";
    }
})));
function te(t, e) {
  if (!t || !e) return t;
  const i = document.createTreeWalker(t, NodeFilter.SHOW_TEXT);
  for (; i.nextNode(); ) {
    const f = i.currentNode;
    f.textContent.indexOf("{{") !== -1 && (f.textContent = f.textContent.replace(
      /\{\{\s*(\w+)\s*\}\}/g,
      function(s, l) {
        return e[l] !== void 0 ? e[l] : "";
      }
    ));
  }
  const u = function(f, s) {
    return e[s] !== void 0 ? e[s] : "";
  }, p = Array.from(t.querySelectorAll("*"));
  t.nodeType === 1 && p.push(t);
  for (let f = 0; f < p.length; f++) {
    const s = p[f], l = s.attributes;
    for (let a = 0; a < l.length; a++) {
      const o = l[a];
      o.value.indexOf("{{") !== -1 && s.setAttribute(o.name, o.value.replace(/\{\{\s*(\w+)\s*\}\}/g, u));
    }
  }
  return t;
}
function Yi(t, e, i, u, p, f) {
  const s = {};
  for (let a = 0; a < t.children.length; a++) {
    const o = t.children[a], m = o.getAttribute("data-ln-render-key");
    m && (s[m] = o);
  }
  const l = document.createDocumentFragment();
  for (let a = 0; a < e.length; a++) {
    const o = e[a], m = String(u(o));
    let b = s[m];
    if (b)
      p(b, o, a);
    else {
      const _ = ue(i, f);
      if (!_ || (te(_, o), b = _.firstElementChild, !b)) continue;
      b.setAttribute("data-ln-render-key", m), p(b, o, a);
    }
    l.appendChild(b);
  }
  t.textContent = "", t.appendChild(l);
}
function Ge(t, e) {
  const i = {}, u = t.querySelectorAll("[" + e + "]");
  for (let p = 0; p < u.length; p++)
    i[u[p].getAttribute(e)] = u[p].textContent, u[p].remove();
  return i;
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.fillTemplate = te, window.lnCore.fill = dt, window.lnCore.lnFill = Xi, window.lnCore.renderList = Yi);
function V(t, e, i) {
  const u = t.getAttribute(e);
  return u === null ? i : u;
}
function Bt(t, e, i) {
  const u = parseInt(t.getAttribute(e), 10);
  return isNaN(u) ? i : u;
}
function Et(t, e, i = !1) {
  const u = t.getAttribute(e);
  if (u === null) return !!i;
  const p = u.trim().toLowerCase();
  return !(p === "false" || p === "0");
}
function Qe(t, e) {
  return (t.getAttribute(e) || "").split(",").map((i) => i.trim()).filter(Boolean);
}
const ve = /* @__PURE__ */ new Map();
function Kn(t, e) {
  const i = (t ? t.join("|") : "") + "::" + e;
  if (ve.has(i)) return ve.get(i);
  const u = new Set(t || []), p = function(f, s) {
    const l = f.getAttribute(s);
    return l !== null && u.has(l) ? l : e;
  };
  return ve.set(i, p), p;
}
function jn(t, e, i) {
  const u = parseFloat(t.getAttribute(e));
  return isNaN(u) ? i : u;
}
function Xe(t, e, i) {
  const u = t.getAttribute(e);
  if (!u) return i;
  try {
    return JSON.parse(u);
  } catch {
    return i;
  }
}
function Wn(t, e, i, u, p) {
  if (!t || e === null) return !0;
  const f = u || "ln-component", s = t.type;
  if (s === "trigger" || s === "marker" || s === "string" || s === "list" || !s || e === "" && t.fallback !== void 0)
    return !0;
  const l = (a) => {
    p ? console.warn(a, p) : console.warn(a);
  };
  if (s === "boolean") {
    const a = e.trim().toLowerCase();
    return a !== "" && a !== "true" && a !== "false" && a !== "1" && a !== "0" ? (l(`[${f}] Invalid value "${e}" for boolean attribute "${i}". Allowed: "true", "false", or presence-only.`), !1) : !0;
  }
  if (s === "enum") {
    const a = t.values || [];
    return a.includes(e) ? !0 : (l(`[${f}] Invalid value "${e}" for attribute "${i}". Allowed: ${a.join(", ")}. Fallback: "${t.fallback}".`), !1);
  }
  if (s === "integer") {
    if (!/^-?\d+$/.test(e))
      return l(`[${f}] Invalid integer "${e}" for attribute "${i}". Fallback: ${t.fallback}.`), !1;
    const a = parseInt(e, 10);
    return t.min !== void 0 && a < t.min ? (l(`[${f}] Value ${a} for attribute "${i}" is less than min (${t.min}).`), !1) : t.max !== void 0 && a > t.max ? (l(`[${f}] Value ${a} for attribute "${i}" is greater than max (${t.max}).`), !1) : !0;
  }
  if (s === "float")
    return isNaN(Number(e)) ? (l(`[${f}] Invalid float "${e}" for attribute "${i}". Fallback: ${t.fallback}.`), !1) : !0;
  if (s === "json")
    try {
      return JSON.parse(e), !0;
    } catch (a) {
      return l(`[${f}] Invalid JSON for attribute "${i}": ${a.message}. Fallback: ${t.fallback}.`), !1;
    }
  return !0;
}
function X(t, e, i) {
  for (const u in i) {
    const [p, f, s] = i[u];
    Object.defineProperty(t, u, {
      // Getter only, no setter — assignment throws in strict mode (ES
      // modules are strict). Deliberate: it forbids a drifting copy.
      get: function() {
        return p(e, f, s);
      },
      enumerable: !0,
      configurable: !0
    });
  }
  return t;
}
function Y(t) {
  const e = {};
  for (const i in t) {
    const u = t[i];
    if (!u || !u.prop) continue;
    let p = u.read;
    if (!p && u.type)
      switch (u.type) {
        case "enum":
          p = Kn(u.values, u.fallback);
          break;
        case "integer":
          p = Bt;
          break;
        case "float":
          p = jn;
          break;
        case "boolean":
          p = Et;
          break;
        case "list":
          p = Qe;
          break;
        case "json":
          p = Xe;
          break;
        case "string":
        default:
          p = V;
          break;
      }
    p || (p = V), e[u.prop] = [p, i, u.fallback];
  }
  return e;
}
function Ji(t) {
  const e = {};
  for (const i in t) {
    const u = t[i];
    u && u.effect && (e[i] = u.effect);
  }
  return Object.keys(e).length ? e : null;
}
function Zi(t) {
  if (t.onAttrChange && !t.declared) return null;
  const e = /* @__PURE__ */ new Set();
  if (t.effects) for (const i in t.effects) e.add(i);
  if (t.onAttrChange && t.declared) for (const i of t.declared) e.add(i);
  return e;
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.defineAttrs = X, window.lnCore.attrSpec = Y, window.lnCore.attrStr = V, window.lnCore.attrInt = Bt, window.lnCore.attrBool = Et, window.lnCore.attrList = Qe, window.lnCore.attrEnum = Kn, window.lnCore.attrFloat = jn, window.lnCore.attrJson = Xe);
function he(t, e) {
  if (!t[e.attribute]) {
    window.lnCore._persistSink && t.hasAttribute && t.hasAttribute("data-ln-persist") && window.lnCore._persistSink(t, e.selector);
    try {
      t[e.attribute] = new e.ComponentFn(t);
    } catch (i) {
      console.error("[" + e.attribute + "] init failed", t, i);
    }
  }
}
function Vn(t, e, i, u) {
  if (t.nodeType !== 1) return;
  const f = e.indexOf("[") !== -1 || e.indexOf(".") !== -1 || e.indexOf("#") !== -1 ? e : "[" + e + "]", s = { selector: e, attribute: i, ComponentFn: u };
  if (t.matches && t.matches(f) && he(t, s), t.querySelectorAll) {
    const l = t.querySelectorAll(f);
    for (let a = 0; a < l.length; a++)
      he(l[a], s);
  }
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore._bootHolds = window.lnCore._bootHolds || 0, window.lnCore._bootQueue = window.lnCore._bootQueue || []);
function tr() {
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
function $n() {
  return typeof window < "u" && window.lnCore && window.lnCore._bootHolds || 0;
}
function ut(t) {
  typeof window < "u" ? (window.lnCore = window.lnCore || {}, window.lnCore._bootHolds = window.lnCore._bootHolds || 0, window.lnCore._bootQueue = window.lnCore._bootQueue || [], window.lnCore._bootHolds > 0 ? window.lnCore._bootQueue.push(t) : setTimeout(t, 0)) : t();
}
function Gn() {
  window.lnCore = window.lnCore || {};
  const t = window.lnCore._attrRegistry = window.lnCore._attrRegistry || { byAttr: /* @__PURE__ */ new Map(), reactive: [], persist: [] };
  return t.byReactive = t.byReactive || /* @__PURE__ */ new Map(), t.reactiveWildcard = t.reactiveWildcard || [], t;
}
function Qn(t) {
  const e = Gn(), i = t.observed || [];
  for (let u = 0; u < i.length; u++) {
    const p = i[u];
    e.byAttr.has(p) || e.byAttr.set(p, []), e.byAttr.get(p).push(t);
  }
  if (e.byDeclaredAttr = e.byDeclaredAttr || /* @__PURE__ */ new Map(), t.attributes)
    for (const u in t.attributes) {
      e.byDeclaredAttr.has(u) || e.byDeclaredAttr.set(u, []);
      const p = e.byDeclaredAttr.get(u);
      p.some((f) => f.componentTag === t.componentTag) || p.push({
        spec: t.attributes[u],
        componentTag: t.componentTag
      });
    }
  if (t.onAttrChange || t.effects) {
    e.reactive.push(t);
    const u = Zi(t);
    if (u === null)
      e.reactiveWildcard.push(t);
    else
      for (const p of u)
        e.byReactive.has(p) || e.byReactive.set(p, []), e.byReactive.get(p).push(t);
  }
  t.persist && e.persist.push(t);
}
function cn(t, e, i, u) {
  for (let p = 0; p < t.length; p++) {
    const f = t[p];
    if (!e[f.attribute]) continue;
    const s = f.effects && f.effects[i];
    s ? s(e, i, u) : f.onAttrChange && (!f.declared || f.declared.has(i)) && f.onAttrChange(e, i, u);
  }
}
function er(t) {
  const e = t.attributeName, i = e.indexOf("data-ln-") === 0, u = Gn(), p = u.byAttr.get(e), f = me() && u.byDeclaredAttr && u.byDeclaredAttr.has(e);
  if (!i && !p && !f)
    return;
  const s = t.target;
  if (t.oldValue !== s.getAttribute(e)) {
    if (f && Ke(s)) {
      const l = u.byDeclaredAttr.get(e), a = s.getAttribute(e);
      for (let o = 0; o < l.length; o++)
        Wn(l[o].spec, a, e, l[o].componentTag, s);
    }
    if (window.lnCore._debugSink && (i || p) && window.lnCore._debugSink("attr", e, s, { oldValue: t.oldValue, newValue: s.getAttribute(e) }), i) {
      const l = u.byReactive.get(e);
      l && cn(l, s, e, t.oldValue), u.reactiveWildcard.length && cn(u.reactiveWildcard, s, e, t.oldValue);
    }
    if (p)
      for (let l = 0; l < p.length; l++) {
        const a = p[l];
        if (a.handler) {
          a.handler(s, e, t.oldValue);
          continue;
        }
        a.onAttributeChange && s[a.attribute] ? a.onAttributeChange(s, e) : (Vn(s, a.selector, a.attribute, a.ComponentFn), a.onInit && a.onInit(s));
      }
  }
}
function Xn() {
  window.lnCore = window.lnCore || {}, !window.lnCore._attrObserverBound && (window.lnCore._attrObserverBound = !0, gt(function() {
    new MutationObserver(function(e) {
      for (let i = 0; i < e.length; i++)
        try {
          er(e[i]);
        } catch (u) {
          console.error("[ln-core] mutation handler failed", e[i].target, u);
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
function dn(t, e) {
  if (!document.contains(t))
    if (e.attribute) {
      const i = t[e.attribute];
      if (i && typeof i.destroy == "function")
        try {
          i.destroy();
        } catch (u) {
          console.error("[" + e.attribute + "] destroy failed", t, u);
        }
      delete t[e.attribute];
    } else e.onDestroy && e.onDestroy(t);
}
function Yn(t) {
  const e = Ye();
  if (!e.length) return;
  const i = t.target;
  if (i) {
    const p = i.nodeType === 1 ? i : i.parentElement;
    if (p && (p.isContentEditable || p.closest && p.closest('[contenteditable]:not([contenteditable="false"])')))
      return;
  }
  const u = Je();
  if (t.target && u.length)
    for (let p = 0; p < u.length; p++) {
      const f = u[p], s = f.query, l = t.target.nodeType === 1 ? t.target.matches && t.target.matches(s) ? t.target : t.target.closest ? t.target.closest(s) : null : t.target.parentElement && t.target.parentElement.closest ? t.target.parentElement.closest(s) : null;
      l && f.onSubtreeChange(l, t);
    }
  for (let p = 0; p < t.addedNodes.length; p++) {
    const f = t.addedNodes[p];
    if (f.nodeType !== 1) continue;
    const s = !!(f.firstElementChild || f.children && f.children.length);
    for (let l = 0; l < e.length; l++) {
      const a = e[l], o = a.query;
      if (o && (f.matches && f.matches(o) && (a.ComponentFn && he(f, a), a.onInit && a.onInit(f)), s && f.querySelectorAll)) {
        const m = f.querySelectorAll(o);
        for (let b = 0; b < m.length; b++)
          a.ComponentFn && he(m[b], a), a.onInit && a.onInit(m[b]);
      }
    }
  }
  for (let p = 0; p < t.removedNodes.length; p++) {
    const f = t.removedNodes[p];
    if (f.nodeType !== 1 || document.contains(f)) continue;
    const s = !!(f.firstElementChild || f.children && f.children.length);
    for (let l = 0; l < e.length; l++) {
      const a = e[l], o = a.query;
      if (o && (f.matches && f.matches(o) && dn(f, a), s && f.querySelectorAll)) {
        const m = f.querySelectorAll(o);
        for (let b = 0; b < m.length; b++) dn(m[b], a);
      }
    }
  }
}
function Jn() {
  window.lnCore = window.lnCore || {}, !window.lnCore._lifecycleObserverBound && (window.lnCore._lifecycleObserverBound = !0, gt(function() {
    const t = new MutationObserver(function(e) {
      for (let i = 0; i < e.length; i++) {
        const u = e[i];
        if (u.type === "childList")
          try {
            Yn(u);
          } catch (p) {
            console.error("[ln-core] lifecycle handler failed", u.target, p);
          }
      }
    });
    window.lnCore._lifecycleObserver = t, t.observe(document.body, {
      childList: !0,
      subtree: !0
    });
  }, "ln-core"));
}
function Zn(t) {
  if (typeof window > "u") return t();
  window.lnCore = window.lnCore || {};
  const e = window.lnCore._lifecycleObserver;
  if (!e) return t();
  const i = e.takeRecords();
  for (let u = 0; u < i.length; u++) {
    const p = i[u];
    if (p.type === "childList")
      try {
        Yn(p);
      } catch (f) {
        console.error("[ln-core] lifecycle handler failed", p.target, f);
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
function ee(t, e) {
  Qn({ observed: t, handler: e }), Xn();
}
function Ze(t) {
  if (!t || !t.query) throw new Error('[ln-core] observeLifecycle requires a "query" selector');
  Ye().push(t), t.onSubtreeChange && Je().push(t), Jn();
}
function P(t, e, i, u, p = {}) {
  const f = p.extraAttributes || [], s = p.onAttributeChange || null, l = p.onSubtreeChange || null, a = p.onInit || null, o = p.onAttrChange || null, m = p.effects || null, b = p.attributes || null, _ = b ? Ji(b) : m, g = b ? new Set(Object.keys(b)) : null, c = p.persist || null;
  function r(v) {
    const h = v || document.body;
    if (Vn(h, t, e, i), b && me())
      for (const E in b) {
        const A = b[E], C = Array.from(h.querySelectorAll("[" + E + "]"));
        h.matches && h.matches("[" + E + "]") && C.push(h);
        for (let T = 0; T < C.length; T++) {
          const k = C[T];
          Ke(k) && Wn(A, k.getAttribute(E), E, u, k);
        }
      }
    a && a(h);
  }
  const n = [];
  if (t.indexOf("[") !== -1) {
    const v = /\[([\w-]+)/g;
    let h;
    for (; (h = v.exec(t)) !== null; )
      n.push(h[1]);
  } else
    n.push(t);
  Qn({
    selector: t,
    attribute: e,
    componentTag: u,
    attributes: b,
    ComponentFn: i,
    onInit: a,
    observed: n.concat(f),
    onAttributeChange: s,
    onAttrChange: o,
    effects: _,
    declared: g,
    persist: c
  }), Xn();
  const y = t.indexOf("[") !== -1 || t.indexOf(".") !== -1 || t.indexOf("#") !== -1, w = p.subtreeQuery || (y ? t : "[" + t + "]"), S = {
    selector: t,
    attribute: e,
    ComponentFn: i,
    onInit: a,
    onSubtreeChange: l,
    query: w
  };
  Ye().push(S), l && w && Je().push(S), Jn(), window[e] = r, typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.registerComponent = P, window.lnCore.observeLifecycle = Ze, window.lnCore.withoutLifecycle = Zn);
  function d() {
    $n() > 0 ? ut(function() {
      r(document.body);
    }) : r(document.body);
  }
  return document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", d) : d(), r;
}
function ge(t) {
  let e = !1;
  for (let i = 0; i < t.length; i++) {
    const u = t[i];
    if (!(u === "" || u == null) && (e = !0, !Number.isFinite(Number(u))))
      return "string";
  }
  return e ? "number" : "string";
}
function _e(t, e, i, u) {
  if (i === "number") {
    const s = parseFloat(t), l = parseFloat(e);
    return (isNaN(s) ? 0 : s) - (isNaN(l) ? 0 : l);
  }
  const p = t != null ? String(t) : "", f = e != null ? String(e) : "";
  return u ? u.compare(p, f) : p < f ? -1 : p > f ? 1 : 0;
}
function Ht(t, e) {
  let i = !1;
  return function() {
    i || (i = !0, queueMicrotask(function() {
      i = !1, t();
    }));
  };
}
function ti(t) {
  t = t || {};
  let e = t.windowSize > 0 ? t.windowSize : 1e3, i = t.pageSize > 0 ? t.pageSize : 200, u = t.threshold != null ? t.threshold : 25, p = t.fetchDebounce != null ? t.fetchDebounce : 120;
  const f = typeof t.requestPage == "function" ? t.requestPage : function() {
  }, s = typeof t.onChange == "function" ? t.onChange : function() {
  }, l = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let m = 0, b = 0, _ = 0, g = { sort: null, filters: {}, search: "" }, c = null, r = 0, n = 0, y = !1;
  function w(h) {
    a.set(h, ++r);
  }
  function S() {
    return !!(g && (g.search || g.filters && Object.keys(g.filters).length));
  }
  function d() {
    if (l.size <= e) return;
    const h = Array.from(l.keys()).sort(function(A, C) {
      return (a.get(A) || 0) - (a.get(C) || 0);
    });
    let E = 0;
    for (; l.size > e && E < h.length; )
      l.delete(h[E]), a.delete(h[E]), E++;
  }
  function v(h, E) {
    o.add(h), f(g, h, E);
  }
  return {
    get: function(h) {
      return l.get(h);
    },
    has: function(h) {
      return l.has(h);
    },
    peek: function() {
      return l.size ? l.values().next().value : void 0;
    },
    get logicalTotal() {
      return m;
    },
    get grandTotal() {
      return b;
    },
    get queryGen() {
      return _;
    },
    get size() {
      return l.size;
    },
    // Render client hands its visible logical range; stamps in-range resident
    // rows as freshly used, then checks if any page in range (padded by threshold)
    // is missing from cache and needs to be fetched (page-aligned).
    ensure: function(h, E) {
      clearTimeout(c), n = h;
      for (let q = h; q < E; q++)
        l.has(q) && w(q);
      if (m <= 0) return;
      const A = Math.max(0, h - u), C = Math.min(m, E + u), T = Math.floor(A / i), k = Math.floor(Math.max(0, C - 1) / i);
      let I = -1;
      for (let q = T; q <= k; q++) {
        const D = q * i, N = Math.min(i, m - D);
        let M = !1;
        const H = Math.max(D, A), j = Math.min(D + N, C);
        for (let W = H; W < j; W++)
          if (!l.has(W)) {
            M = !0;
            break;
          }
        if (M && !o.has(D)) {
          I = D;
          break;
        }
      }
      I !== -1 && (c = setTimeout(function() {
        v(I, i);
      }, p));
    },
    // Splice a fetched page. Stale (superseded-query) responses are dropped.
    // Out-of-order pages splice at their own offset, so order is irrelevant.
    // Returns whether the page counted as an answer — the render client keys
    // its loading affordance off that.
    ingest: function(h) {
      if (h = h || {}, h.queryGen != null && h.queryGen !== _) return !1;
      const E = h.offset || 0, A = h.data || [];
      let C = 0;
      for (let T = 0; T < A.length; T++)
        A[T] != null && C++;
      if (C === 0 && h.filtered > 0)
        return o.delete(E), !1;
      y && (l.clear(), a.clear(), y = !1), b = h.total != null ? h.total : b, m = h.filtered != null ? h.filtered : h.data ? h.data.length : m;
      for (let T = 0; T < A.length; T++)
        A[T] != null && (l.set(E + T, A[T]), w(E + T));
      return o.delete(E), d(), s(), !0;
    },
    // First load: fetch page 0 at the current generation (no bump).
    requestInitial: function(h) {
      h && (g = h), v(0, i);
    },
    // Query change: new generation, stale rows stay visible until the first
    // response of the new generation lands in ingest() — no blanking, no
    // placeholder flash (ln-table--loading is the refresh affordance).
    invalidate: function(h) {
      _++, o.clear(), clearTimeout(c), h && (g = h), y = !0, v(0, i);
    },
    // Post-mutation refresh of a windowed view: same stale-while-revalidate
    // swap as invalidate(), but re-requests the page at the CURRENT scroll
    // position instead of jumping back to page 0.
    revalidate: function() {
      _++, o.clear(), clearTimeout(c), y = !0;
      const h = Math.max(0, Math.floor(n / i) * i);
      v(h, i);
    },
    // Failed page fetch: release the offset so the next ensure() (scroll,
    // filter, resize) can re-request it. No onChange(), no auto-retry.
    release: function(h) {
      o.delete(h);
    },
    destroy: function() {
      clearTimeout(c), l.clear(), a.clear(), o.clear();
    },
    configure: function(h) {
      h = h || {};
      let E = !1;
      if (h.windowSize != null && h.windowSize > 0 && h.windowSize !== e) {
        const A = h.windowSize < e;
        e = h.windowSize, A && d(), E = !0;
      }
      h.pageSize != null && h.pageSize > 0 && (i = h.pageSize), h.threshold != null && h.threshold >= 0 && (u = h.threshold), h.fetchDebounce != null && h.fetchDebounce >= 0 && (p = h.fetchDebounce), E && s();
    },
    setGrandTotal: function(h) {
      h == null || isNaN(h) || h < 0 || (b = h, S() || (m = h), s());
    }
  };
}
function ei(t) {
  return (t || "").replace(/^#/, "");
}
function Xt(t) {
  const e = t === void 0 ? location.hash : t, i = {}, u = ei(e);
  if (!u) return i;
  const p = u.split("&");
  for (let f = 0; f < p.length; f++) {
    const s = p[f];
    if (!s) continue;
    const l = s.indexOf(":"), a = l > -1 ? s.slice(0, l) : s, o = l > -1 ? s.slice(l + 1) : "";
    if (a)
      try {
        i[a] = decodeURIComponent(o);
      } catch {
        i[a] = o;
      }
  }
  return i;
}
function lt(t) {
  if (!t) return null;
  const e = Xt();
  return t in e ? e[t] : null;
}
function pt(t, e) {
  if (!t) return;
  const i = Xt();
  e == null ? delete i[t] : i[t] = String(e);
  const p = Object.keys(i).map(function(f) {
    const s = i[f];
    return s === "" ? f : f + ":" + encodeURIComponent(s);
  }).join("&");
  ei(location.hash) !== p && (location.hash = p);
}
function tn(t) {
  return t.button === 1 || t.ctrlKey || t.metaKey || t.shiftKey ? !1 : (t.preventDefault(), !0);
}
function vt(t, e) {
  if (!t || !t.hasAttribute("data-ln-hash")) return null;
  const i = t.getAttribute("data-ln-hash");
  if (i && i.trim() !== "") return i.trim();
  const u = t.getAttribute("data-ln-sort") || t.getAttribute("data-ln-search-for") || t.getAttribute("data-ln-search") || t.getAttribute("data-ln-filter") || t.id;
  return u ? e ? u + "-" + e : u : e || null;
}
function ni(t, e) {
  return !e || e === "none" || t === null || t === void 0 ? null : String(t) + "." + e;
}
function xe(t) {
  return !t || typeof t != "string" ? null : t.endsWith(".asc") ? { fieldOrColumn: t.slice(0, -4), direction: "asc" } : t.endsWith(".desc") ? { fieldOrColumn: t.slice(0, -5), direction: "desc" } : null;
}
function ii(t, e) {
  return !t || !Array.isArray(e) || e.length === 0 ? null : t + ":" + e.map(encodeURIComponent).join(",");
}
function Ie(t) {
  if (!t || typeof t != "string") return null;
  const e = t.indexOf(":");
  if (e === -1) return null;
  const i = t.slice(0, e), u = t.slice(e + 1), p = u ? u.split(",").map(function(f) {
    try {
      return decodeURIComponent(f);
    } catch {
      return f;
    }
  }).filter(Boolean) : [];
  return { key: i, values: p };
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.hashParse = Xt, window.lnCore.hashGet = lt, window.lnCore.hashSet = pt, window.lnCore.hashLinkClick = tn, window.lnCore.resolveHashNamespace = vt, window.lnCore.hashSortEncode = ni, window.lnCore.hashSortDecode = xe, window.lnCore.hashFilterEncode = ii, window.lnCore.hashFilterDecode = Ie);
function nr(t) {
  return (t || "").replace(/^\?/, "");
}
function qe(t) {
  const e = t === void 0 ? typeof window < "u" ? window.location.search : "" : t, i = {}, u = nr(e);
  if (!u) return i;
  const p = new URLSearchParams(u);
  for (const [f, s] of p.entries())
    i[f] = s;
  return i;
}
function It(t) {
  if (!t || typeof window > "u") return null;
  const e = new URLSearchParams(window.location.search);
  return e.has(t) ? e.get(t) : null;
}
function be(t, e) {
  if (!t || typeof window > "u") return;
  const i = new URL(window.location.href);
  if (e == null || e === "" ? i.searchParams.delete(t) : i.searchParams.set(t, String(e)), i.search === window.location.search) return;
  const u = i.pathname + i.search + i.hash;
  window.history.replaceState(window.history.state, "", u);
}
function kt(t, e) {
  if (!t || !t.hasAttribute("data-ln-query")) return null;
  const i = t.getAttribute("data-ln-query");
  if (i && i.trim() !== "") return i.trim();
  const u = t.getAttribute("data-ln-sort") || t.getAttribute("data-ln-search-for") || t.getAttribute("data-ln-search") || t.getAttribute("data-ln-filter") || t.id;
  return u ? e ? u + "_" + e : u : e || null;
}
function ri(t, e) {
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
    const i = e.sort_field || e.sort_by;
    if (i) {
      const u = e.sort_dir && String(e.sort_dir).toLowerCase() === "desc" ? "desc" : "asc";
      return { fieldOrColumn: i, direction: u };
    }
  }
  return null;
}
function oi(t) {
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
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.queryParse = qe, window.lnCore.queryGet = It, window.lnCore.querySet = be, window.lnCore.resolveQueryParam = kt, window.lnCore.querySortEncode = ri, window.lnCore.querySortDecode = Re, window.lnCore.queryFilterEncode = oi, window.lnCore.queryFilterDecode = De);
function fe(t, e, i, u) {
  const p = typeof u == "number" ? u : 4, f = window.innerWidth, s = window.innerHeight, l = e.width, a = e.height, o = (i || "bottom").split("-"), m = o[0], b = o[1] === "start" || o[1] === "end" ? o[1] : "center", _ = {
    top: ["top", "bottom", "right", "left"],
    bottom: ["bottom", "top", "right", "left"],
    left: ["left", "right", "top", "bottom"],
    right: ["right", "left", "top", "bottom"]
  }, g = _[m] || _.bottom;
  function c(S) {
    return S === "top" || S === "bottom" ? b === "start" ? t.left : b === "end" ? t.right - l : t.left + (t.width - l) / 2 : b === "start" ? t.top : b === "end" ? t.bottom - a : t.top + (t.height - a) / 2;
  }
  function r(S) {
    let d, v, h = !0;
    return S === "top" ? (d = t.top - p - a, v = c(S), d < 0 && (h = !1)) : S === "bottom" ? (d = t.bottom + p, v = c(S), d + a > s && (h = !1)) : S === "left" ? (d = c(S), v = t.left - p - l, v < 0 && (h = !1)) : (d = c(S), v = t.right + p, v + l > f && (h = !1)), { top: d, left: v, side: S, fits: h };
  }
  let n = null;
  for (let S = 0; S < g.length; S++) {
    const d = r(g[S]);
    if (d.fits) {
      n = d;
      break;
    }
  }
  n || (n = r(g[0]));
  let y = n.top, w = n.left;
  return l >= f ? w = 0 : (w < 0 && (w = 0), w + l > f && (w = f - l)), a >= s ? y = 0 : (y < 0 && (y = 0), y + a > s && (y = s - a)), { top: y, left: w, placement: n.side };
}
function Oe(t) {
  if (!t) return { width: 0, height: 0 };
  const e = t.style, i = e.visibility, u = e.display, p = e.position;
  e.visibility = "hidden", e.display = "block", e.position = "fixed";
  const f = t.offsetWidth, s = t.offsetHeight;
  return e.visibility = i, e.display = u, e.position = p, { width: f, height: s };
}
let Gt = null;
const ir = "ln-ashlar:storage-salt:v1", un = 32768;
function hn(t) {
  let e = "";
  const i = t.byteLength;
  for (let u = 0; u < i; u += un)
    e += String.fromCharCode.apply(
      null,
      t.subarray(u, Math.min(u + un, i))
    );
  return btoa(e);
}
function fn(t) {
  const e = atob(t), i = e.length, u = new Uint8Array(i);
  for (let p = 0; p < i; p++)
    u[p] = e.charCodeAt(p);
  return u;
}
function si(t, e) {
  let i = Gt, u = {};
  return typeof CryptoKey < "u" && t instanceof CryptoKey ? i = t : t && typeof t == "object" && (u = t, typeof CryptoKey < "u" && u.key instanceof CryptoKey && (i = u.key)), { key: i, options: u };
}
async function rr(t, e = {}) {
  if (!t)
    throw new Error("[ln-crypto] Key derivation failed: Secret string is required");
  const i = e.method || "pbkdf2", u = new TextEncoder();
  if (i === "sha256") {
    const a = await crypto.subtle.digest("SHA-256", u.encode(t));
    return crypto.subtle.importKey(
      "raw",
      a,
      { name: "AES-GCM" },
      !1,
      ["encrypt", "decrypt"]
    );
  }
  const p = e.salt || ir, f = typeof p == "string" ? u.encode(p) : p, s = e.iterations || 1e5, l = await crypto.subtle.importKey(
    "raw",
    u.encode(t),
    "PBKDF2",
    !1,
    ["deriveKey"]
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: f,
      iterations: s,
      hash: "SHA-256"
    },
    l,
    { name: "AES-GCM", length: 256 },
    !1,
    ["encrypt", "decrypt"]
  );
}
async function pn(t, e = {}) {
  if (!t) {
    Gt = null;
    return;
  }
  try {
    const i = e.method || "sha256";
    Gt = await rr(t, { ...e, method: i });
  } catch (i) {
    throw console.error("[ln-core/crypto] Key derivation failed:", i), Gt = null, i;
  }
}
function Nt() {
  return Gt;
}
async function or(t, e, i) {
  const { key: u } = si(e);
  if (t == null)
    return t;
  if (!u)
    throw new Error("[ln-crypto] Encryption failed: No active cryptographic key provided");
  try {
    const p = new TextEncoder(), f = crypto.getRandomValues(new Uint8Array(12)), s = typeof t == "string" ? t : JSON.stringify(t), l = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv: f },
      u,
      p.encode(s)
    );
    return {
      v: 1,
      alg: "AES-GCM",
      encrypted: !0,
      iv: hn(f),
      data: hn(new Uint8Array(l))
    };
  } catch (p) {
    throw console.error("[ln-core/crypto] Encryption failed:", p), new Error("[ln-crypto] Encryption failed: " + (p && p.message ? p.message : String(p)));
  }
}
async function sr(t, e, i) {
  const { key: u, options: p } = si(e), f = p.silent === !0;
  if (!t || !t.encrypted)
    return t;
  if (!u) {
    if (f)
      return { ...t, decryptionError: !0 };
    throw new Error("[ln-crypto] Decryption failed: No active cryptographic key provided");
  }
  if (!t.iv || !t.data) {
    if (f)
      return { ...t, decryptionError: !0 };
    throw new Error("[ln-crypto] Decryption failed: Malformed envelope (missing iv or data)");
  }
  try {
    const s = new TextDecoder(), l = fn(t.iv), a = fn(t.data), o = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: l },
      u,
      a
    ), m = s.decode(o);
    try {
      return JSON.parse(m);
    } catch {
      return m;
    }
  } catch (s) {
    if (f)
      return { ...t, decryptionError: !0 };
    throw console.error("[ln-core/crypto] Decryption failed. Key may be incorrect or payload tampered:", s), new Error("[ln-crypto] Decryption failed. Key may be incorrect or payload tampered: " + (s && s.message ? s.message : String(s)));
  }
}
function _t() {
  return typeof crypto < "u" && typeof crypto.randomUUID == "function" ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (t) => {
    const e = Math.random() * 16 | 0;
    return (t === "x" ? e : e & 3 | 8).toString(16);
  });
}
typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.uuid = _t);
function ai(t, e = 100, i = 0) {
  const u = parseFloat(String(t)) || 0, p = parseFloat(String(e)) || 100, f = parseFloat(String(i)) || 0, s = Math.max(f, Math.min(u, p)), l = p - f;
  let a = 0;
  return l > 0 && (a = (s - f) / l * 100), a = Math.max(0, Math.min(100, a)), {
    value: u,
    min: f,
    max: p,
    clampedValue: s,
    percentage: a
  };
}
function Yt() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ot(t) {
  if (t == null || t === "") return null;
  if (t instanceof Date)
    return isNaN(t.getTime()) ? null : t;
  const e = Number(t);
  if (!isNaN(e) && e > 0) {
    const i = e < 1e11 ? e * 1e3 : e, u = new Date(i);
    return isNaN(u.getTime()) ? null : u;
  }
  if (typeof t == "string") {
    const i = t.trim();
    if (!i) return null;
    const u = /^(\d{4})-(\d{2})-(\d{2})$/.exec(i);
    if (u) {
      const f = +u[1], s = +u[2], l = +u[3], a = new Date(f, s - 1, l);
      return a.getFullYear() !== f || a.getMonth() !== s - 1 || a.getDate() !== l ? null : a;
    }
    const p = new Date(i);
    return isNaN(p.getTime()) ? null : p;
  }
  return null;
}
function Mt(t) {
  if (!t || !(t instanceof Date) || isNaN(t.getTime())) return "";
  const e = t.getFullYear(), i = String(t.getMonth() + 1).padStart(2, "0"), u = String(t.getDate()).padStart(2, "0");
  return e + "-" + i + "-" + u;
}
const bt = {};
function Jt(t) {
  const e = t || "default";
  if (!bt[e]) {
    const i = new Intl.NumberFormat(t, { useGrouping: !0 }), u = i.formatToParts(1234.5);
    let p = "", f = ".";
    for (let s = 0; s < u.length; s++)
      u[s].type === "group" && (p = u[s].value), u[s].type === "decimal" && (f = u[s].value);
    bt[e] = { groupSep: p, decimalSep: f, fmt: i };
  }
  return bt[e];
}
function en(t, e, i) {
  if (t == null || typeof t != "string") return "";
  let u = t.trim();
  return u === "" ? "" : (u = u.replace(/[$€£¥]/g, ""), e && (u = u.split(e).join("")), u = u.replace(/\s/g, ""), i && i !== "." && (u = u.replace(i, ".")), u = u.replace(/[^\d.-]/g, ""), u);
}
function ar(t, e) {
  if (typeof t == "number") return isNaN(t) ? NaN : t;
  if (t == null || typeof t != "string") return NaN;
  const i = t.trim();
  if (i === "" || i === "-") return NaN;
  const u = Jt(e), p = en(i, u.groupSep, u.decimalSep);
  if (p === "" || p === "-") return NaN;
  const f = parseFloat(p);
  return isNaN(f) ? NaN : f;
}
function rt(t, e, i = {}) {
  if (typeof t != "number" || isNaN(t) || !Number.isFinite(t)) return "";
  const u = e || "default", p = i.maxDecimals != null ? parseInt(i.maxDecimals, 10) : null, f = i.userDecimals != null ? i.userDecimals : null;
  if (p !== null) {
    const s = u + "|max:" + p;
    return bt[s] || (bt[s] = new Intl.NumberFormat(e, {
      useGrouping: !0,
      minimumFractionDigits: 0,
      maximumFractionDigits: p
    })), bt[s].format(t);
  }
  if (f !== null && f > 0) {
    const s = u + "|exact:" + f;
    return bt[s] || (bt[s] = new Intl.NumberFormat(e, {
      useGrouping: !0,
      minimumFractionDigits: f,
      maximumFractionDigits: f
    })), bt[s].format(t);
  }
  return Jt(e).fmt.format(t);
}
function Wt(t) {
  return String(t || "").trim().toLowerCase();
}
function Ne(t) {
  const e = Wt(t);
  return e ? e.split(/\s+/).filter(Boolean) : [];
}
function lr(t) {
  if (t == null) return null;
  const e = String(t).split(",").map((i) => i.trim()).filter(Boolean);
  return e.length ? e : null;
}
function li(t, e) {
  if (!e || e.length === 0) return !0;
  if (!t) return !1;
  const i = String(t).toLowerCase();
  for (let u = 0; u < e.length; u++)
    if (i.indexOf(e[u]) === -1) return !1;
  return !0;
}
function cr(t) {
  return !t || t.length === 0 ? "" : t.join(" ").replace(/\s+/g, " ").trim().toLowerCase();
}
function nn(t, e) {
  if (!e || e.length === 0) return !0;
  if (t == null) return !1;
  const i = String(t).trim().toLowerCase();
  for (let u = 0; u < e.length; u++)
    if (String(e[u]).trim().toLowerCase() === i)
      return !0;
  return !1;
}
function dr(t) {
  if (typeof t == "string") return t;
  if (t && typeof t == "object") {
    if (typeof t.href == "string") return t.href;
    if (typeof t.url == "string") return t.url;
  }
  return String(t || "");
}
function ur(t, e) {
  return e && e.method ? String(e.method).toUpperCase() : t && typeof t == "object" && t.method ? String(t.method).toUpperCase() : "GET";
}
function hr(t, e) {
  return (e || "GET") + " " + (t || "");
}
function fr(t) {
  const e = (t || "").toUpperCase();
  return e === "GET" || e === "HEAD";
}
(function() {
  if (window.lnHttp) return;
  const t = window.fetch.bind(window), e = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  function u(s, l) {
    l = l || {};
    const a = dr(s), o = ur(s, l), m = hr(a, o);
    fr(o) && e.has(m) && (e.get(m).abort(), e.delete(m));
    const b = new AbortController(), _ = l.signal;
    let g = null;
    _ && (_.aborted ? b.abort(_.reason) : (g = function() {
      b.abort(_.reason);
    }, _.addEventListener("abort", g, { once: !0 })));
    const c = Object.assign({}, l, { signal: b.signal });
    return e.set(m, b), t(s, c).finally(function() {
      _ && g && _.removeEventListener("abort", g), e.get(m) === b && e.delete(m);
    });
  }
  u.toString = function() {
    return "function fetch() { [ln-http wrapped] }";
  }, window.fetch = u;
  function p(s) {
    if (!s.detail || !s.detail.url) return;
    const l = s.target, a = (s.detail.method || (s.detail.body ? "POST" : "GET")).toUpperCase(), o = s.detail.key;
    o && i.has(o) && (i.get(o).abort(), i.delete(o));
    const m = new AbortController(), b = s.detail.signal;
    let _ = null;
    b && (b.aborted ? m.abort(b.reason) : (_ = function() {
      m.abort(b.reason);
    }, b.addEventListener("abort", _, { once: !0 }))), o && i.set(o, m);
    const g = { method: a, signal: m.signal };
    s.detail.body !== void 0 && (g.body = s.detail.body), window.fetch(s.detail.url, g).then(function(c) {
      b && _ && b.removeEventListener("abort", _), o && i.get(o) === m && i.delete(o), x(l, "ln-http:response", {
        ok: c.ok,
        status: c.status,
        response: c
      });
    }).catch(function(c) {
      b && _ && b.removeEventListener("abort", _), o && i.get(o) === m && i.delete(o), !(c && c.name === "AbortError") && x(l, "ln-http:error", {
        ok: !1,
        status: 0,
        error: c
      });
    });
  }
  function f(s) {
    const l = s.detail || {};
    l.all ? window.lnHttp.cancelAll() : l.key ? window.lnHttp.cancelByKey(l.key) : l.url && window.lnHttp.cancel(l.url);
  }
  document.addEventListener("ln-http:request", p), document.addEventListener("ln-http:cancel", f), window.lnHttp = {
    cancel: function(s) {
      let l = !1;
      return e.forEach(function(a, o) {
        o.endsWith(" " + s) && (a.abort(), e.delete(o), l = !0);
      }), l;
    },
    cancelByKey: function(s) {
      return i.has(s) ? (i.get(s).abort(), i.delete(s), !0) : !1;
    },
    cancelAll: function() {
      e.forEach(function(s) {
        s.abort();
      }), e.clear(), i.forEach(function(s) {
        s.abort();
      }), i.clear();
    },
    get inflight() {
      const s = [];
      return e.forEach(function(l, a) {
        const o = a.indexOf(" ");
        s.push({ method: a.slice(0, o), url: a.slice(o + 1) });
      }), i.forEach(function(l, a) {
        s.push({ key: a });
      }), s;
    },
    destroy: function() {
      window.lnHttp.cancelAll(), document.removeEventListener("ln-http:request", p), document.removeEventListener("ln-http:cancel", f), window.fetch = t, delete window.lnHttp;
    }
  };
})();
(function() {
  const t = "template[data-ln-include]", e = "lnInclude";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-include": { prop: "url", read: V, type: "string", fallback: "", description: "URL of external HTML template to fetch and include" }
  }, u = Y(i), p = /* @__PURE__ */ new Map();
  function f(s) {
    if (this.dom = s, X(this, s, u), this._held = !1, this._destroyed = !1, !this.url)
      return this;
    tr(), this._held = !0;
    const l = this, a = this.url;
    let o = p.get(a);
    return o || (o = fetch(a).then(function(m) {
      if (!m.ok)
        throw new Error("HTTP error! status: " + m.status);
      return m.text();
    }).catch(function(m) {
      throw p.delete(a), m;
    }), p.set(a, o)), o.then(function(m) {
      if (l._destroyed) return;
      const b = document.createElement("template");
      b.innerHTML = m, l.dom.content.appendChild(b.content), x(l.dom, "ln-include:loaded", { target: l.dom, url: l.url }), l._held && (l._held = !1, we());
    }).catch(function(m) {
      l._destroyed || (console.error("[ln-include] Failed to fetch template from " + l.url + ":", m), x(l.dom, "ln-include:error", { target: l.dom, url: l.url, error: m }), l._held && (l._held = !1, we()));
    }), this;
  }
  f.prototype.destroy = function() {
    this.dom[e] && (this._destroyed = !0, this._held && (this._held = !1, we()), delete this.dom[e]);
  }, P(t, e, f, "ln-include", {
    attributes: i
  });
})();
(function() {
  const t = "data-ln-form", e = "lnForm";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-form": { type: "marker", description: "Identifies the form element as an enhanced ln-form" },
    "data-ln-form-action-edit": { prop: "_actionEdit", type: "string", read: V, fallback: "", description: "URL template or endpoint used when editing an existing record" },
    "data-ln-form-action-method": { prop: "_actionMethod", type: "enum", values: ["PUT", "POST", "PATCH"], fallback: "PUT", description: "HTTP method used when submitting edit action" }
  }, u = Y(i);
  function p(f) {
    this.dom = f, X(this, f, u), this._baseAction = f.getAttribute("action") || "";
    const s = this;
    function l() {
      const o = s.dom.querySelectorAll('input[type="hidden"]:not([name="_method"])');
      for (let m = 0; m < o.length; m++)
        o[m].hasAttribute("data-ln-initial-value") || o[m].setAttribute("data-ln-initial-value", o[m].getAttribute("value") || "");
    }
    function a() {
      const o = s.dom.querySelectorAll('input[type="hidden"]:not([name="_method"])');
      for (let m = 0; m < o.length; m++)
        o[m].value = o[m].getAttribute("data-ln-initial-value") || "";
    }
    return l(), this._onLnFill = function(o) {
      o.target === s.dom && (o.detail ? (l(), s.fill(o.detail), s._applyActionMode(o.detail)) : (s.dom.reset(), a()));
    }, this._onReset = function() {
      s._applyActionMode(null), a();
    }, f.addEventListener("ln-fill", this._onLnFill), f.addEventListener("reset", this._onReset), this;
  }
  p.prototype.fill = function(f) {
    const s = Ve(this.dom, f);
    for (let l = 0; l < s.length; l++) {
      const a = s[l], o = a.tagName === "SELECT" || a.type === "checkbox" || a.type === "radio";
      a.dispatchEvent(new Event(o ? "change" : "input", { bubbles: !0 }));
    }
  }, p.prototype.reset = function() {
    this.dom.reset(), this._applyActionMode(null);
    const f = this.dom.elements;
    for (let s = 0; s < f.length; s++) {
      const l = f[s], a = l.tagName === "SELECT" || l.type === "checkbox" || l.type === "radio";
      l.dispatchEvent(new Event(a ? "change" : "input", { bubbles: !0 }));
    }
  }, p.prototype._ensureMethodInput = function() {
    let f = this.dom.querySelector('input[name="_method"]');
    return f || (f = document.createElement("input"), f.type = "hidden", f.name = "_method", f.value = "", this.dom.appendChild(f)), f;
  }, p.prototype._applyActionMode = function(f) {
    if (!this.dom.hasAttribute("data-ln-form-action-edit")) return;
    const s = f && f.id != null && f.id !== "" ? f.id : null, l = this._ensureMethodInput();
    if (s !== null) {
      const a = this._actionEdit;
      a ? this.dom.setAttribute("action", a.replace(":id", encodeURIComponent(s))) : this.dom.setAttribute("action", this._baseAction.replace(/\/$/, "") + "/" + encodeURIComponent(s)), l.value = this._actionMethod || "PUT";
    } else
      this.dom.setAttribute("action", this._baseAction), l.value = "";
  }, p.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-fill", this._onLnFill), this.dom.removeEventListener("reset", this._onReset), delete this.dom[e]);
  }, P(t, e, p, "ln-form", {
    attributes: i
  });
})();
const mn = {
  required: "valueMissing",
  typeMismatch: "typeMismatch",
  tooShort: "tooShort",
  tooLong: "tooLong",
  patternMismatch: "patternMismatch",
  rangeUnderflow: "rangeUnderflow",
  rangeOverflow: "rangeOverflow"
};
function gn(t, e = 0) {
  return t ? !!(t.valid && e === 0) : e === 0;
}
function pr(t) {
  return t.type === "checkbox" || t.type === "radio" ? !!t.checked : !!(t.value && t.value.trim() !== "");
}
function mr(t, e) {
  const i = [];
  if (t) {
    const u = Object.keys(mn);
    for (let p = 0; p < u.length; p++) {
      const f = u[p], s = mn[f];
      t[s] && i.push(f);
    }
  }
  if (e) {
    const u = Array.from(e);
    for (let p = 0; p < u.length; p++)
      u[p] && i.indexOf(u[p]) === -1 && i.push(u[p]);
  }
  return i;
}
(function() {
  const t = "data-ln-validate", e = "lnValidate", i = "data-ln-validate-errors", u = "data-ln-validate-error", p = "ln-validate-valid", f = "ln-validate-invalid";
  if (window[e] !== void 0) return;
  const s = {
    "data-ln-validate": { type: "marker", description: "Activates validation on form input or field" },
    "data-ln-validate-errors": { type: "marker", description: "Container element holding validation error message elements" },
    "data-ln-validate-error": { type: "string", description: "Identifies error message template for a specific validation rule" }
  };
  function l(a) {
    this.dom = a, this._touched = !1, this._customErrors = /* @__PURE__ */ new Set();
    const o = this, m = a.tagName, b = a.type, _ = m === "SELECT" || b === "checkbox" || b === "radio";
    this._onInput = function() {
      o._touched = !0, o.validate();
    }, this._onChange = function() {
      o._touched = !0, o.validate();
    }, this._onSetCustom = function(c) {
      const r = c.detail && c.detail.error;
      if (!r) return;
      o._customErrors.add(r), o._touched = !0;
      const n = o._getErrorItems();
      if (n)
        for (let y = 0; y < n.length; y++)
          n[y].key === r && n[y].el.classList.remove("hidden");
      a.classList.remove(p), a.classList.add(f), a.setAttribute("aria-invalid", "true");
    }, this._onClearCustom = function(c) {
      const r = c.detail && c.detail.error, n = o._getErrorItems();
      if (r) {
        if (o._customErrors.delete(r), n)
          for (let y = 0; y < n.length; y++)
            n[y].key === r && n[y].el.classList.add("hidden");
      } else {
        if (n)
          for (let y = 0; y < n.length; y++)
            o._customErrors.has(n[y].key) && n[y].el.classList.add("hidden");
        o._customErrors.clear();
      }
      o._touched && o.validate();
    }, _ || a.addEventListener("input", this._onInput), a.addEventListener("change", this._onChange), a.addEventListener("ln-validate:set-custom", this._onSetCustom), a.addEventListener("ln-validate:clear-custom", this._onClearCustom);
    const g = a.form;
    return g && (g.hasAttribute("novalidate") || g.setAttribute("novalidate", ""), this._onFormReset = function() {
      o.reset();
    }, this._onValidateRequest = function(c) {
      o._touched = !0, !o.validate() && c.detail && c.detail.invalidFields && c.detail.invalidFields.push(o.dom);
    }, g.addEventListener("reset", this._onFormReset), g.addEventListener("ln-validate:request-validate", this._onValidateRequest), g._lnValidateGateBound || (g._lnValidateGateBound = !0, g.addEventListener("submit", function(c) {
      const r = { invalidFields: [] };
      x(g, "ln-validate:request-validate", r), r.invalidFields.length > 0 && (c.preventDefault(), r.invalidFields.sort((n, y) => n.compareDocumentPosition(y) & Node.DOCUMENT_POSITION_PRECEDING ? -1 : 1), r.invalidFields[0].focus());
    }))), pr(a) && (this._touched = !0, this.validate()), this;
  }
  l.prototype._getErrorItems = function() {
    if (this._errorItems !== void 0) return this._errorItems;
    const a = this.dom.closest(":has(> [" + i + "])");
    if (a) {
      const o = a.querySelector("[" + i + "]");
      if (o) {
        const m = o.querySelectorAll("[" + u + "]");
        this._errorItems = [];
        for (let b = 0; b < m.length; b++)
          this._errorItems.push({
            el: m[b],
            key: m[b].getAttribute(u)
          });
        return this._errorItems;
      }
    }
    return this._errorItems = null, null;
  }, l.prototype.validate = function() {
    const a = this.dom, o = a.validity, m = gn(o, this._customErrors.size), b = mr(o, this._customErrors), _ = this._getErrorItems();
    if (_)
      for (let r = 0; r < _.length; r++) {
        const n = !b.includes(_[r].key);
        _[r].el.classList.contains("hidden") !== n && _[r].el.classList.toggle("hidden", n);
      }
    a.classList.contains(p) !== m && a.classList.toggle(p, m), a.classList.contains(f) === m && a.classList.toggle(f, !m);
    const g = m ? "false" : "true";
    return a.getAttribute("aria-invalid") !== g && a.setAttribute("aria-invalid", g), x(a, m ? "ln-validate:valid" : "ln-validate:invalid", { target: a, field: a.name, errors: b }), m;
  }, l.prototype.reset = function() {
    this._touched = !1, this._customErrors.clear(), this.dom.classList.contains(p) && this.dom.classList.remove(p), this.dom.classList.contains(f) && this.dom.classList.remove(f), this.dom.hasAttribute("aria-invalid") && this.dom.removeAttribute("aria-invalid");
    const a = this._getErrorItems();
    if (a)
      for (let o = 0; o < a.length; o++)
        a[o].el.classList.contains("hidden") || a[o].el.classList.add("hidden");
  }, Object.defineProperty(l.prototype, "isValid", {
    get: function() {
      return gn(this.dom.validity, this._customErrors.size);
    }
  }), l.prototype.destroy = function() {
    if (!this.dom[e]) return;
    this.dom.removeEventListener("input", this._onInput), this.dom.removeEventListener("change", this._onChange), this.dom.removeEventListener("ln-validate:set-custom", this._onSetCustom), this.dom.removeEventListener("ln-validate:clear-custom", this._onClearCustom);
    const a = this.dom.form;
    a && (this._onFormReset && a.removeEventListener("reset", this._onFormReset), this._onValidateRequest && a.removeEventListener("ln-validate:request-validate", this._onValidateRequest)), this.dom.classList.remove(p, f), this.dom.removeAttribute("aria-invalid"), this._errorItems = null, delete this.dom[e];
  }, P(t, e, l, "ln-validate", {
    attributes: s
  });
})();
(function() {
  const t = "data-ln-ajax", e = "lnAjax", i = "data-ln-data-coordinator-scope", u = 'button, input, select, textarea, label, summary, [role="button"], [data-ln-sortable-handle]';
  if (window[e] !== void 0) return;
  let p = null;
  const f = {
    "data-ln-ajax": { type: "marker", description: "Enables AJAX interception of form submissions and anchor clicks within container" },
    "data-ln-data-coordinator-scope": { type: "string", description: "Excludes form from ln-ajax interception to let data coordinator handle submission" }
  };
  function s(c) {
    return this.dom = c, l(c), this;
  }
  s.prototype.destroy = function() {
    m(this.dom);
  };
  function l(c) {
    const r = _(c);
    a(r.links), o(r.forms);
  }
  function a(c) {
    for (const r of c) {
      if (r[e + "Trigger"] || r.hostname && r.hostname !== window.location.hostname) continue;
      const n = r.getAttribute("href");
      if (n && n.includes("#")) continue;
      const y = function(w) {
        if (!Fn(w, r)) return;
        const S = w.target.closest(u);
        if (S && S !== r && r.contains(S)) return;
        w.preventDefault();
        const d = r.getAttribute("href");
        d && b("GET", d, null, r);
      };
      r.addEventListener("click", y), r[e + "Trigger"] = y;
    }
  }
  function o(c) {
    for (const r of c) {
      if (r[e + "Trigger"]) continue;
      if (r.hasAttribute(i)) {
        r[e + "ScopeWarned"] || (r[e + "ScopeWarned"] = !0, console.warn("[ln-ajax] Form has data-ln-data-coordinator-scope — the ln-data-coordinator write pipeline takes precedence; skipping ajax interception for this form."));
        continue;
      }
      const n = function(y) {
        if (y.defaultPrevented) return;
        y.preventDefault();
        const w = r.method.toUpperCase(), S = r.action, d = new FormData(r);
        for (const v of r.querySelectorAll('button, input[type="submit"]'))
          v.disabled = !0;
        b(w, S, d, r, function() {
          for (const v of r.querySelectorAll('button, input[type="submit"]'))
            v.disabled = !1;
        });
      };
      r.addEventListener("submit", n), r[e + "Trigger"] = n;
    }
  }
  function m(c) {
    if (!c[e]) return;
    const r = _(c);
    for (const n of r.links)
      n[e + "Trigger"] && (n.removeEventListener("click", n[e + "Trigger"]), delete n[e + "Trigger"]);
    for (const n of r.forms)
      n[e + "Trigger"] && (n.removeEventListener("submit", n[e + "Trigger"]), delete n[e + "Trigger"]);
    delete c[e];
  }
  function b(c, r, n, y, w) {
    if (U(y, "ln-ajax:before-start", { method: c, url: r }).defaultPrevented) return;
    c === "GET" && p && p(), x(y, "ln-ajax:start", { method: c, url: r }), y.classList.add("ln-ajax--loading");
    const d = document.createElement("span");
    d.className = "ln-ajax-spinner", y.appendChild(d);
    function v() {
      y.classList.remove("ln-ajax--loading");
      const k = y.querySelector(".ln-ajax-spinner");
      k && k.remove(), w && w();
    }
    let h = r;
    const E = document.querySelector('meta[name="csrf-token"]'), A = E ? E.getAttribute("content") : null;
    n instanceof FormData && A && n.append("_token", A);
    const C = {
      method: c,
      headers: {
        "X-Requested-With": "XMLHttpRequest",
        Accept: "application/json"
      }
    };
    if (A && (C.headers["X-CSRF-TOKEN"] = A), c === "GET" && n) {
      const k = new URLSearchParams(n);
      h = r + (r.includes("?") ? "&" : "?") + k.toString();
    } else c !== "GET" && n && (C.body = n);
    let T = null;
    if (c === "GET") {
      const k = new AbortController();
      C.signal = k.signal, T = function() {
        p = null, k.abort(), v(), x(y, "ln-ajax:aborted", { method: c, url: h });
      }, p = T;
    }
    fetch(h, C).then(function(k) {
      const I = k.ok, q = k.status;
      return k.text().then(function(D) {
        let N = null, M = null;
        if (D && D.trim())
          try {
            N = JSON.parse(D);
          } catch (H) {
            M = H;
          }
        return { ok: I, status: q, data: N, parseError: M };
      });
    }).then(function(k) {
      T && p === T && (p = null);
      const I = k.status, q = k.data, D = k.parseError;
      if (k.ok && !D) {
        if (q && q.title && (document.title = q.title), q && q.content)
          for (const N in q.content) {
            const M = document.getElementById(N);
            M && (M.innerHTML = q.content[N]);
          }
        if (y.tagName === "A") {
          const N = y.getAttribute("href");
          N && window.history.pushState({ ajax: !0 }, "", N);
        } else y.tagName === "FORM" && y.method.toUpperCase() === "GET" && window.history.pushState({ ajax: !0 }, "", h);
        x(y, "ln-ajax:success", { method: c, url: h, data: q });
      } else
        x(y, "ln-ajax:error", {
          method: c,
          url: h,
          status: I,
          data: q,
          error: D || null
        });
      v(), x(y, "ln-ajax:complete", { method: c, url: h });
    }).catch(function(k) {
      k && k.name === "AbortError" || (T && p === T && (p = null), x(y, "ln-ajax:error", { method: c, url: h, status: 0, data: null, error: k }), v(), x(y, "ln-ajax:complete", { method: c, url: h }));
    });
  }
  function _(c) {
    const r = { links: [], forms: [] };
    return c.tagName === "A" && c.getAttribute(t) !== "false" ? r.links.push(c) : c.tagName === "FORM" && c.getAttribute(t) !== "false" ? r.forms.push(c) : (r.links = Array.from(c.querySelectorAll('a:not([data-ln-ajax="false"])')), r.forms = Array.from(c.querySelectorAll('form:not([data-ln-ajax="false"])'))), r;
  }
  const g = P(t, e, s, "ln-ajax", {
    attributes: f,
    // Links and forms that arrive inside a live root, which is what every swap does.
    onSubtreeChange: function(c, r) {
      if (c.getAttribute(t) !== "false")
        for (const n of r.addedNodes)
          n.nodeType === 1 && l(n);
    }
  });
  g.destroy = m;
})();
function gr(t, { isHydration: e = !1, hasPrimaryRegion: i = !1, primaryMatch: u = null } = {}) {
  const p = i ? !u : !t.some((o) => o.match), f = [], s = [];
  for (const o of t)
    if (!(!o.targetEl && !o.isPending)) {
      if (!o.match) {
        const m = e && o.hasHydrate && o.hasChildren;
        !o.hasKeep && o.hasChildren && !m && o.targetEl && f.push(o);
        continue;
      }
      o.hasKeep && o.mountedTemplate === o.match.route.templateNode || s.push(Object.assign({}, o, {
        skipMount: e && o.hasHydrate && o.hasChildren
      }));
    }
  s.sort((o, m) => o.regionKey === "__primary__" ? -1 : m.regionKey === "__primary__" ? 1 : 0);
  const a = s.find((o) => o.regionKey === "__primary__") || s[0] || null;
  return { notFound: p, clears: f, swaps: s, owner: a };
}
function Qt(t) {
  if (!t || typeof t != "string") return "";
  let e = t.trim().replace(/\/+$/, "");
  return !e || e === "/" ? "" : e.startsWith("/") ? e : "/" + e;
}
function _r(t, e) {
  const i = Qt(e);
  if (!i) return t && t.replace(/\/+$/, "") || "/";
  const u = (t || "/").replace(/\/+$/, "") || "/";
  return u === i ? "/" : u.startsWith(i + "/") ? u.slice(i.length).replace(/\/+$/, "") || "/" : u;
}
function ci(t, e) {
  const i = Qt(e);
  if (!i) return t || "/";
  const u = t || "/", p = u.indexOf("#"), f = p !== -1 ? u.slice(0, p) : u, s = p !== -1 ? u.slice(p) : "", l = f.indexOf("?"), a = l !== -1 ? f.slice(0, l) : f, o = l !== -1 ? f.slice(l) : "";
  let m;
  if (a === i)
    m = i + "/";
  else if (a.startsWith(i + "/"))
    m = a;
  else {
    const b = a.startsWith("/") ? a : "/" + a;
    m = b === "/" ? i + "/" : i + b;
  }
  return m + o + s;
}
function Me() {
  if (typeof document > "u") return "";
  const t = document.querySelector("[data-ln-outlet]") || document.querySelector("[data-ln-router-base]");
  if (t && t.hasAttribute("data-ln-router-base"))
    return Qt(t.getAttribute("data-ln-router-base"));
  const e = document.querySelector("base[href]");
  if (e)
    try {
      const i = new URL(e.getAttribute("href"), window.location.origin);
      return Qt(i.pathname);
    } catch {
      return Qt(e.getAttribute("href"));
    }
  return "";
}
const di = {
  navigate: function(t) {
    Zt(t, { historyAction: "push" });
  },
  replace: function(t) {
    Zt(t, { historyAction: "replace" });
  },
  base: function() {
    return Me();
  },
  toUrl: function(t) {
    return ci(t, Me());
  },
  current: function() {
    return pe === null ? null : {
      path: pe,
      fullPath: fi,
      base: pi,
      params: mi,
      query: gi,
      route: _i,
      regions: hi
    };
  }
}, rn = "data-ln-route", ui = "lnRoute";
typeof window < "u" && (window.lnRouter = di);
function Ae(t) {
  Ai(t), wi(t), mt.size > 0 && vi();
}
const br = {
  "data-ln-route": { effect: Ae, type: "string", description: "URL path pattern matched by this route template" },
  "data-ln-route-target": { effect: Ae, type: "string", description: "Target outlet element selector where route content is rendered" },
  "data-ln-route-title": { effect: Ae, type: "string", description: "Document title template set when route is activated" },
  "data-ln-route-keep": { type: "boolean", fallback: !1, description: "Preserve mounted DOM nodes in memory instead of rebuilding" },
  "data-ln-router-base": { type: "string", description: 'Base URL prefix for subdirectory routing (e.g. "/spa")' },
  "data-ln-router-hydrate": { type: "boolean", fallback: !1, description: "Hydrate existing DOM content on initial router boot" }
}, mt = /* @__PURE__ */ new Map(), Ee = /* @__PURE__ */ new WeakMap();
let hi = /* @__PURE__ */ new Map(), _n = !1, pe = null, fi = null, pi = "", mi = {}, gi = {}, _i = null, Fe = !1;
function bn(t, e, i) {
  Fe ? queueMicrotask(function() {
    x(t, e, i);
  }) : x(t, e, i);
}
function on(t) {
  try {
    const l = new URL(t, window.location.origin);
    t = l.pathname + l.search + l.hash;
  } catch {
  }
  let [e] = t.split("#"), [i, u] = e.split("?");
  const p = {};
  if (u) {
    const l = new URLSearchParams(u);
    for (const [a, o] of l.entries())
      p[a] = o;
  }
  const f = Me();
  return { path: _r(i, f), query: p, base: f };
}
function bi(t, e) {
  if (t.pattern === "*") return 1;
  if (e.pattern === "*") return -1;
  const i = t.segments, u = e.segments, p = Math.max(i.length, u.length);
  for (let f = 0; f < p; f++) {
    const s = i[f], l = u[f];
    if (s === void 0) return 1;
    if (l === void 0) return -1;
    if (s === "*") return 1;
    if (l === "*") return -1;
    const a = s.startsWith(":"), o = l.startsWith(":");
    if (a && !o) return 1;
    if (!a && o) return -1;
  }
  return 0;
}
function yi(t, e) {
  const i = t.split("/").filter(Boolean);
  for (const u of e) {
    if (u.pattern === "*")
      return {
        route: u,
        params: { wildcard: t }
      };
    const p = u.segments, f = {};
    let s = !0;
    if (!(i.length > p.length && p[p.length - 1] !== "*")) {
      for (let l = 0; l < p.length; l++) {
        const a = p[l], o = i[l];
        if (a === "*") {
          f.wildcard = i.slice(l).join("/");
          break;
        }
        if (o === void 0) {
          s = !1;
          break;
        }
        if (a.startsWith(":"))
          f[a.slice(1)] = decodeURIComponent(o);
        else if (a !== o) {
          s = !1;
          break;
        }
      }
      if (s && (p.indexOf("*") !== -1 || i.length <= p.length))
        return { route: u, params: f };
    }
  }
  return null;
}
function Pe(t, e = {}) {
  const i = e.warn !== !1;
  if (t !== "__primary__") {
    const p = document.getElementById(t);
    return !p && i && console.warn(`[ln-router] Explicit target element #${t} not found in DOM`), p;
  }
  const u = document.querySelector("[data-ln-outlet]") || document.querySelector("main");
  return !u && i && console.warn("[ln-router] Default outlet (element with [data-ln-outlet] or <main>) not found in DOM"), u;
}
function yn(t) {
  if (!t) return;
  const e = Array.from(t.querySelectorAll("*")), i = [t].concat(e);
  for (const p of i)
    for (const f of Object.keys(p))
      if (f.startsWith("ln") && p[f] && typeof p[f].destroy == "function")
        try {
          p[f].destroy();
        } catch (s) {
          console.error(`[ln-router] Error destroying component ${f} on element:`, p, s);
        }
  const u = document.querySelectorAll('[data-ln-popover="open"]');
  for (const p of u) {
    const f = p.lnPopover;
    if (f && f.trigger && t.contains(f.trigger))
      try {
        f.destroy();
      } catch (s) {
        console.error("[ln-router] Error destroying open popover:", s);
      }
  }
}
function Zt(t, e = {}) {
  const { path: i, query: u, base: p } = on(t), f = ci(t, p), s = /* @__PURE__ */ new Map();
  for (const [c, r] of mt)
    s.set(c, yi(i, r.sorted));
  const l = s.get("__primary__") || null, a = Pe("__primary__", { warn: !!l }), o = mt.has("__primary__"), m = [];
  for (const [c, r] of s) {
    const n = c === "__primary__" ? a : Pe(c, { warn: !1 }), y = !n && !!(l && l.route && l.route.templateNode && l.route.templateNode.content && l.route.templateNode.content.querySelector("#" + CSS.escape(c)));
    !n && !y && r && console.warn(`[ln-router] Explicit target element #${c} not found in DOM`), m.push({
      regionKey: c,
      match: r,
      targetEl: n,
      isPending: y,
      hasKeep: !!n && n.hasAttribute("data-ln-route-keep"),
      hasHydrate: !!n && n.hasAttribute("data-ln-router-hydrate"),
      hasChildren: !!n && n.children.length > 0,
      mountedTemplate: n && Ee.get(n) || null
    });
  }
  const b = gr(m, {
    isHydration: !!e.isHydration,
    hasPrimaryRegion: o,
    primaryMatch: l
  });
  if (b.notFound) {
    bn(document.body, "ln-router:not-found", { path: i });
    return;
  }
  if (U(a || document.body, "ln-router:before-navigate", {
    from: pe,
    to: f,
    path: i,
    params: l ? l.params : {},
    query: u
  }).defaultPrevented) return;
  e.historyAction === "push" ? window.history.pushState(null, "", f) : e.historyAction === "replace" && window.history.replaceState(null, "", f);
  const g = function() {
    for (const c of b.clears)
      yn(c.targetEl), c.targetEl.replaceChildren(), Ee.delete(c.targetEl);
    for (const c of b.swaps) {
      if ((c.isPending || !c.targetEl || !document.contains(c.targetEl)) && (c.targetEl = c.regionKey === "__primary__" ? a : document.getElementById(c.regionKey)), !c.targetEl) {
        console.warn(`[ln-router] Target element #${c.regionKey} could not be resolved`);
        continue;
      }
      if (c.skipMount || (yn(c.targetEl), c.targetEl.replaceChildren(c.match.route.templateNode.content.cloneNode(!0))), Ee.set(c.targetEl, c.match.route.templateNode), b.owner && c.regionKey === b.owner.regionKey) {
        if (c.match.route.title) {
          let r = c.match.route.title;
          if (c.match.params)
            for (const [n, y] of Object.entries(c.match.params))
              r = r.replace(new RegExp("\\{\\{\\s*" + n + "\\s*\\}\\}", "g"), y);
          document.title = r;
        }
        if (!e.isHydration) {
          c.targetEl.hasAttribute("tabindex") || c.targetEl.setAttribute("tabindex", "-1");
          const r = c.targetEl.querySelector("h1, h2, h3, h4, h5, h6");
          r ? (r.setAttribute("tabindex", "-1"), r.focus()) : c.targetEl.focus(), c.regionKey === "__primary__" && c.targetEl.scrollIntoView({ block: "start", behavior: "instant" });
        }
      }
      bn(c.targetEl, "ln-router:navigated", {
        path: i,
        fullPath: f,
        base: p,
        params: c.match.params,
        query: u,
        route: c.match.route,
        target: c.targetEl,
        region: c.regionKey
      });
    }
    pe = i, fi = f, pi = p, gi = u, _i = l ? l.route : null, mi = l ? l.params : {}, hi = new Map(
      Array.from(s.entries()).map(([c, r]) => [c, r ? { route: r.route, params: r.params } : null])
    );
  };
  document.startViewTransition && !e.isHydration ? document.startViewTransition(g) : g();
}
function yr(t) {
  const e = t.target.closest("a");
  if (!e || !Fn(t, e)) return;
  const i = e.getAttribute("href"), { path: u } = on(i);
  for (const p of mt.values())
    if (yi(u, p.sorted)) {
      t.preventDefault(), Zt(i, { historyAction: "push" });
      return;
    }
}
function vr(t, e) {
  const i = Object.keys(t), u = Object.keys(e);
  if (i.length !== u.length) return !1;
  for (let p = 0; p < i.length; p++) {
    const f = i[p];
    if (t[f] !== e[f]) return !1;
  }
  return !0;
}
function wr() {
  const t = window.location.pathname + window.location.search, e = di.current();
  if (e && e.path != null) {
    const i = on(t);
    if (e.path === i.path && vr(e.query, i.query))
      return;
  }
  Zt(t, { historyAction: "skip" });
}
function vi() {
  _n || (_n = !0, gt(function() {
    document.addEventListener("click", yr), window.addEventListener("popstate", wr), Fe = !0;
    const t = window.location.pathname + window.location.search + window.location.hash;
    Zt(t, { historyAction: "replace", isHydration: !0 }), Fe = !1;
  }, "ln-router"));
}
function wi(t) {
  const e = t.getAttribute(rn);
  if (!e) return;
  const i = t.getAttribute("data-ln-route-target") || null;
  if (i === "__primary__") {
    console.warn(`[ln-router] "__primary__" is a reserved region key and cannot be used as data-ln-route-target. Route "${e}" rejected.`);
    return;
  }
  const u = i || "__primary__";
  mt.has(u) || mt.set(u, { routes: /* @__PURE__ */ new Map(), sorted: [] });
  const p = mt.get(u);
  if (p.routes.has(e)) {
    console.warn(`[ln-router] Duplicate route pattern registered: "${e}" in region "${u}"`);
    return;
  }
  const f = t.getAttribute("data-ln-route-title"), s = e.split("/").filter(Boolean), l = {
    pattern: e,
    segments: s,
    target: i,
    title: f,
    templateNode: t
  }, a = Pe(u);
  a && a.contains(t) && console.warn(`[ln-router] Route template with pattern "${e}" is declared inside its own outlet element:`, t), p.routes.set(e, l), p.sorted = Array.from(p.routes.values()).sort(bi);
}
function Ai(t) {
  const e = t.getAttribute(rn);
  if (!e) return;
  const u = t.getAttribute("data-ln-route-target") || null || "__primary__", p = mt.get(u);
  p && (p.routes.delete(e), p.sorted = Array.from(p.routes.values()).sort(bi), p.routes.size === 0 && mt.delete(u));
}
function Ei(t) {
  return this.dom = t, wi(t), this;
}
Ei.prototype.destroy = function() {
  Ai(this.dom), delete this.dom[ui];
};
P(rn, ui, Ei, "ln-router", {
  attributes: br,
  onInit: function() {
    mt.size > 0 && vi();
  }
});
(function() {
  const t = "data-ln-modal", e = "lnModal", i = "data-ln-modal-for", u = "data-ln-modal-close";
  if (window[e] !== void 0) return;
  const p = {
    "data-ln-modal": {
      type: "enum",
      values: ["open", "close"],
      fallback: "close",
      effect: m,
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
  }, f = /* @__PURE__ */ new Set();
  let s = null;
  function l() {
    s || (s = function(b) {
      if (xt(b)) return;
      const _ = b.target.closest("[" + i + "]");
      if (!_ || je(_)) return;
      const g = _.getAttribute(i);
      if (!g) return;
      const c = document.getElementById(g);
      !c || !c[e] || (b.preventDefault(), _.hasAttribute("data-ln-modal-mode") ? c.setAttribute("data-ln-modal-mode", _.getAttribute("data-ln-modal-mode")) : c.hasAttribute("data-ln-modal-mode") && c.setAttribute("data-ln-modal-mode", "new"), c.setAttribute(t, "open"));
    }, document.addEventListener("click", s));
  }
  function a() {
    f.size > 0 || !s || (document.removeEventListener("click", s), s = null);
  }
  function o(b) {
    this.dom = b, this.isOpen = b.getAttribute(t) === "open";
    const _ = this;
    return this._onRequestOpen = function() {
      _.dom.setAttribute(t, "open");
    }, this._onRequestClose = function() {
      _.dom.setAttribute(t, "close");
    }, this._onCancel = function(g) {
      g.preventDefault(), _.dom.setAttribute(t, "close");
    }, this._onClose = function() {
      !_.isOpen || _.dom.getAttribute(t) !== "open" || _.dom.open || (_._isNativeClosing = !0, _.dom.setAttribute(t, "close"));
    }, this._onClickClose = function(g) {
      const c = g.target.closest("[" + u + "]");
      c && _.dom.contains(c) && (g.preventDefault(), _.dom.setAttribute(t, "close"));
    }, this.dom.addEventListener("ln-modal:request-open", this._onRequestOpen), this.dom.addEventListener("ln-modal:request-close", this._onRequestClose), this.dom.addEventListener("cancel", this._onCancel), this.dom.addEventListener("close", this._onClose), this.dom.addEventListener("click", this._onClickClose), f.add(this), l(), this.isOpen && (typeof this.dom.showModal == "function" && this.dom.showModal(), document.body.classList.add("ln-modal-open"), x(this.dom, "ln-modal:open", { modalId: this.dom.id, target: this.dom })), this;
  }
  o.prototype.open = function() {
    this.dom.setAttribute(t, "open");
  }, o.prototype.close = function() {
    this.dom.setAttribute(t, "close");
  }, o.prototype.toggle = function() {
    const b = this.dom.getAttribute(t);
    this.dom.setAttribute(t, b === "open" ? "close" : "open");
  }, o.prototype.destroy = function() {
    if (this.dom[e]) {
      if (this.dom.removeEventListener("ln-modal:request-open", this._onRequestOpen), this.dom.removeEventListener("ln-modal:request-close", this._onRequestClose), this.dom.removeEventListener("cancel", this._onCancel), this.dom.removeEventListener("close", this._onClose), this.dom.removeEventListener("click", this._onClickClose), f.delete(this), a(), this.isOpen) {
        const b = this.dom;
        Array.prototype.some.call(
          document.querySelectorAll("[" + t + '="open"]'),
          function(g) {
            return g !== b;
          }
        ) || document.body.classList.remove("ln-modal-open");
      }
      delete this.dom[e];
    }
  };
  function m(b) {
    const _ = b[e];
    if (!_) return;
    const g = !!_._isNativeClosing;
    _._isNativeClosing = !1;
    const r = b.getAttribute(t) === "open";
    if (r === _.isOpen) {
      r && b.isConnected && !b.open && typeof b.showModal == "function" && b.showModal();
      return;
    }
    if (r) {
      if (U(b, "ln-modal:before-open", { modalId: b.id, target: b }).defaultPrevented) {
        b.setAttribute(t, "close");
        return;
      }
      _.isOpen = !0, document.body.classList.add("ln-modal-open"), typeof b.showModal == "function" && b.showModal();
      const y = b.querySelector("[autofocus]");
      if (y && $t(y))
        y.focus();
      else {
        const w = b.querySelectorAll('input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), select:not([disabled])'), S = Array.prototype.find.call(w, $t);
        if (S) S.focus();
        else {
          const d = b.querySelectorAll("a[href], button:not([disabled])"), v = Array.prototype.find.call(d, $t);
          v && v.focus();
        }
      }
      x(b, "ln-modal:open", { modalId: b.id, target: b });
    } else {
      if (!g && U(b, "ln-modal:before-close", { modalId: b.id, target: b }).defaultPrevented) {
        b.setAttribute(t, "open");
        return;
      }
      _.isOpen = !1, b.hasAttribute("data-ln-modal-mode") && b.setAttribute("data-ln-modal-mode", "new"), typeof b.close == "function" && b.open && b.close(), document.querySelector("[" + t + '="open"]') || document.body.classList.remove("ln-modal-open"), x(b, "ln-modal:close", { modalId: b.id, target: b });
    }
  }
  P(t, e, o, "ln-modal", {
    attributes: p
  });
})();
(function() {
  const t = "data-ln-ui-coordinator", e = "lnUiCoordinator";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-ui-coordinator": {
      type: "marker",
      description: "Mounts UI coordinator mediating global hash-routing, modals, and toasts"
    }
  };
  document.addEventListener("click", function(f) {
    if (f.ctrlKey || f.metaKey || f.button === 1) return;
    const s = f.target.closest('a[href^="#"]');
    if (!s) return;
    const l = s.getAttribute("href"), a = Xt(l);
    for (const o in a) {
      const m = document.getElementById(o);
      if (m && m.lnModal) {
        if (!tn(f)) return;
        pt(o, a[o]), m.lnModal.isOpen || x(m, "ln-modal:request-open", {});
        return;
      }
    }
  });
  function u() {
    const f = location.hash;
    if (!f) return;
    const s = Xt(f);
    for (const l in s) {
      const a = document.getElementById(l);
      a && a.lnModal && !a.lnModal.isOpen && x(a, "ln-modal:request-open", {});
    }
  }
  window.addEventListener("hashchange", u), document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", u) : u(), document.addEventListener("ln-modal:close", function(f) {
    const s = f.target;
    s && s.id && lt(s.id) !== null && pt(s.id, null);
  }), document.addEventListener("ln-ajax:success", function(f) {
    const l = (f.detail || {}).data;
    if (l && l.message) {
      const o = l.message;
      x(window, "ln-toast:enqueue", {
        type: o.type || "success",
        title: o.title || "",
        message: typeof o == "string" ? o : o.body || ""
      });
    }
    const a = f.target.closest("[data-ln-modal]");
    a && a.lnModal && (a.id && lt(a.id) !== null && pt(a.id, null), x(a, "ln-modal:request-close", {}));
  }), document.addEventListener("ln-ajax:error", function(f) {
    const l = (f.detail || {}).data;
    if (l && l.message) {
      const a = l.message;
      x(window, "ln-toast:enqueue", {
        type: a.type || "error",
        title: a.title || "",
        message: typeof a == "string" ? a : a.body || ""
      });
    }
  }), document.addEventListener("ln-upload:error", function(f) {
    const s = f.detail || {};
    s.message && x(window, "ln-toast:enqueue", {
      type: "error",
      title: "",
      message: s.message
    });
  });
  function p(f) {
    return this.dom = f, this;
  }
  p.prototype.destroy = function() {
    delete this.dom[e];
  }, P(t, e, p, "ln-ui-coordinator", {
    attributes: i
  });
})();
function Ar(t, e) {
  if (!t) return 0;
  if (e <= 0)
    return t.startsWith("-") ? 1 : 0;
  let i = e, u = 0;
  for (let p = 0; p < t.length && i > 0; p++)
    u = p + 1, /[0-9]/.test(t[p]) && i--;
  return i > 0 && (u = t.length), u;
}
(function() {
  const t = "data-ln-number", e = "lnNumber";
  if (window[e] !== void 0) return;
  function i(m) {
    const b = m[e];
    b && (b.isTextElement ? b._initTextElement() : isNaN(b.value) || b._displayFormatted(b.value));
  }
  const u = {
    "data-ln-number": { type: "marker", effect: i, description: "Activates localized number formatting on input or text element" },
    "data-ln-value": { type: "float", effect: i, description: "Raw unformatted numeric value" },
    "data-ln-number-decimals": { type: "integer", fallback: 0, min: 0, max: 20, effect: i, description: "Number of decimal fraction digits" },
    "data-ln-number-min": { type: "float", effect: i, description: "Minimum allowed numeric value" },
    "data-ln-number-max": { type: "float", effect: i, description: "Maximum allowed numeric value" }
  }, p = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value"), f = /* @__PURE__ */ new Set();
  let s = !1;
  function l() {
    Ut(), !s && (s = !0, document.addEventListener("ln-core:locale-change", function() {
      f.forEach(function(m) {
        m.isTextElement ? m._formatTextContent() : isNaN(m.value) || m._displayFormatted(m.value);
      });
    }));
  }
  function a(m) {
    if (m[e]) return m[e];
    m[e] = this, this.dom = m;
    const b = this;
    if (f.add(this), l(), m.tagName !== "INPUT")
      return this.isTextElement = !0, this._animating = !1, this._onCountStart = function(c) {
        c.target === m && (b._animating = !0);
      }, this._onCountDone = function(c) {
        c.target === m && (b._animating = !1, b._formatTextContent());
      }, m.addEventListener("ln-count:start", this._onCountStart), m.addEventListener("ln-count:done", this._onCountDone), this._initTextElement(), this;
    const _ = document.createElement("input");
    _.type = "hidden", _.name = m.name, m.removeAttribute("name"), m.hasAttribute("data-ln-fill-as") && _.setAttribute("data-ln-fill-as", m.getAttribute("data-ln-fill-as")), m.type = "text", m.setAttribute("inputmode", "decimal"), m.insertAdjacentElement("afterend", _), this._hidden = _, Object.defineProperty(_, "value", {
      get: function() {
        return p.get.call(_);
      },
      set: function(c) {
        if (p.set.call(_, c), c !== "" && !isNaN(parseFloat(c))) {
          const r = b.dom.getAttribute("data-ln-number-decimals");
          b._setDisplayRaw(rt(parseFloat(c), tt(b.dom), { maxDecimals: r }));
        } else
          b._setDisplayRaw("");
        b.dom.dispatchEvent(new Event("input", { bubbles: !0 }));
      }
    }), $e(m, p, {
      get: function() {
        return p.get.call(m);
      },
      set: function(c) {
        if (c === "") {
          b._setDisplayRaw(""), b._setHiddenRaw(""), m.dispatchEvent(new Event("input", { bubbles: !0 }));
          return;
        }
        const r = typeof c == "number" ? c : parseFloat(String(c));
        if (isNaN(r))
          b._setDisplayRaw(String(c)), b._setHiddenRaw("");
        else {
          b._setHiddenRaw(r);
          const n = m.getAttribute("data-ln-number-decimals");
          b._setDisplayRaw(rt(r, tt(m), { maxDecimals: n }));
        }
        m.dispatchEvent(new Event("input", { bubbles: !0 }));
      }
    }), this._onInput = function() {
      b._handleInput();
    }, m.addEventListener("input", this._onInput), this._onKeyDown = function(c) {
      if (c.key !== "Backspace") return;
      const r = m.selectionStart, n = m.selectionEnd;
      if (r !== n || r === 0) return;
      const y = Jt(tt(m)), w = p.get.call(m), S = w[r - 1];
      if (S === y.groupSep || /\s/.test(S)) {
        c.preventDefault();
        const d = r - 2 >= 0 ? r - 2 : 0, v = w.slice(0, d) + w.slice(r);
        p.set.call(m, v), m.setSelectionRange(d, d), m.dispatchEvent(new Event("input", { bubbles: !0 }));
      }
    }, m.addEventListener("keydown", this._onKeyDown), this._onPaste = function(c) {
      c.preventDefault();
      const r = (c.clipboardData || window.clipboardData).getData("text"), n = ar(r, tt(m));
      b.value = isNaN(n) ? NaN : n;
    }, m.addEventListener("paste", this._onPaste);
    const g = m.value;
    if (g !== "") {
      const c = parseFloat(g);
      if (!isNaN(c)) {
        const r = m.getAttribute("data-ln-number-decimals");
        this._setHiddenRaw(c), this._setDisplayRaw(rt(c, tt(m), { maxDecimals: r })), m.dispatchEvent(new Event("input", { bubbles: !0 }));
      }
    }
    return m.form && (this._onFormReset = function() {
      setTimeout(function() {
        const c = m.defaultValue;
        if (c !== "") {
          const r = parseFloat(c);
          if (!isNaN(r)) {
            const n = m.getAttribute("data-ln-number-decimals");
            b._setHiddenRaw(r), b._setDisplayRaw(rt(r, tt(m), { maxDecimals: n })), m.dispatchEvent(new Event("input", { bubbles: !0 }));
            return;
          }
        }
        b._setHiddenRaw(""), b._setDisplayRaw(""), m.dispatchEvent(new Event("input", { bubbles: !0 }));
      }, 0);
    }, m.form.addEventListener("reset", this._onFormReset)), this;
  }
  a.prototype._initTextElement = function() {
    const m = this.dom;
    let b = m.getAttribute("data-ln-value"), _ = m.getAttribute("data-ln-number");
    const g = _ !== null && _ !== "" && _ !== "true", c = this._autoValue && b !== null && b === this._mirrorValue;
    c && (g || m.textContent !== this._formattedText) && (b = null);
    let r = null;
    const n = m.tagName === "DATA" ? m.getAttribute("value") : null;
    b !== null && b !== "" ? r = b : n !== null && n !== "" ? r = n : g ? r = _ : r = m.textContent.trim();
    const y = parseFloat(r);
    if (isNaN(y))
      this._rawValue = null;
    else {
      if (this._rawValue = y, !m.hasAttribute("data-ln-value") || c) {
        const w = String(y);
        this._autoValue = !0, this._mirrorValue = w, m.getAttribute("data-ln-value") !== w && m.setAttribute("data-ln-value", w);
      }
      this._formatTextContent();
    }
  }, a.prototype._formatTextContent = function() {
    if (!this._animating && this._rawValue !== null && !isNaN(this._rawValue)) {
      const m = this.dom.getAttribute("data-ln-number-decimals"), b = rt(this._rawValue, tt(this.dom), { maxDecimals: m });
      this._formattedText = b, this.dom.textContent !== b && (this.dom.textContent = b);
    }
  }, a.prototype._handleInput = function() {
    const m = this.dom, b = p.get.call(m);
    if (b === "") {
      this._setHiddenRaw(""), x(m, "ln-number:input", { value: NaN, formatted: "" });
      return;
    }
    if (b === "-") {
      this._setHiddenRaw(""), x(m, "ln-number:input", { value: NaN, formatted: "-" });
      return;
    }
    const _ = m.selectionStart;
    let g = 0;
    for (let C = 0; C < _; C++)
      /[0-9]/.test(b[C]) && g++;
    const c = tt(m), r = Jt(c);
    let n = b, y = en(b, r.groupSep, r.decimalSep), w = parseFloat(y);
    if (isNaN(w)) {
      this._setHiddenRaw(""), x(m, "ln-number:input", { value: NaN, formatted: b });
      return;
    }
    const S = m.getAttribute("data-ln-number-decimals"), d = y.indexOf(".");
    if (S !== null && d !== -1) {
      const C = parseInt(S, 10), T = y.slice(d + 1);
      if (C === 0)
        y = y.slice(0, d), n = n.split(r.decimalSep)[0], w = parseFloat(y), this._setDisplayRaw(n);
      else if (T.length > C) {
        y = y.slice(0, d + 1 + C);
        const k = n.split(r.decimalSep);
        n = k[0] + r.decimalSep + k[1].slice(0, C), w = parseFloat(y), this._setDisplayRaw(n);
      }
    }
    const v = m.getAttribute("data-ln-number-max");
    if (v !== null && w > parseFloat(v)) {
      const C = parseFloat(v), T = rt(C, c, { maxDecimals: S });
      this._setDisplayRaw(T), this._setHiddenRaw(C), m.setSelectionRange(T.length, T.length), x(m, "ln-number:input", { value: C, formatted: T });
      return;
    }
    if (n.endsWith(r.decimalSep) || r.decimalSep !== "." && n.endsWith(".")) {
      this._setHiddenRaw(w), x(m, "ln-number:input", { value: w, formatted: n });
      return;
    }
    const h = y.indexOf(".");
    if (h !== -1 && y.slice(h + 1).endsWith("0")) {
      this._setHiddenRaw(w), x(m, "ln-number:input", { value: w, formatted: n });
      return;
    }
    let E;
    if (S !== null)
      E = rt(w, c, { maxDecimals: S });
    else {
      const C = h !== -1 ? y.slice(h + 1).length : 0;
      E = rt(w, c, { userDecimals: C });
    }
    this._setDisplayRaw(E);
    const A = Ar(E, g);
    m.setSelectionRange(A, A), this._setHiddenRaw(w), x(m, "ln-number:input", { value: w, formatted: E });
  }, a.prototype._setHiddenRaw = function(m) {
    this._hidden && p.set.call(this._hidden, String(m));
  }, a.prototype._setDisplayRaw = function(m) {
    this.isTextElement ? this.dom.textContent = String(m) : p.set.call(this.dom, String(m));
  }, a.prototype._displayFormatted = function(m) {
    if (this.isTextElement)
      this._formatTextContent();
    else {
      const b = this.dom.getAttribute("data-ln-number-decimals");
      this._setDisplayRaw(rt(m, tt(this.dom), { maxDecimals: b }));
    }
  }, Object.defineProperty(a.prototype, "value", {
    get: function() {
      if (this.isTextElement)
        return this._rawValue;
      const m = p.get.call(this._hidden);
      return m === "" ? NaN : parseFloat(m);
    },
    set: function(m) {
      const b = typeof m == "number" ? m : parseFloat(m);
      if (this.isTextElement) {
        isNaN(b) ? (this._rawValue = null, this.dom.textContent = "") : (this._rawValue = b, this.dom.setAttribute("data-ln-value", String(b)), this._formatTextContent());
        return;
      }
      if (isNaN(b)) {
        this._setDisplayRaw(""), this._setHiddenRaw(""), this.dom.dispatchEvent(new Event("input", { bubbles: !0 }));
        return;
      }
      this._setHiddenRaw(b);
      const _ = this.dom.getAttribute("data-ln-number-decimals");
      this._setDisplayRaw(rt(b, tt(this.dom), { maxDecimals: _ })), this.dom.dispatchEvent(new Event("input", { bubbles: !0 }));
    }
  }), Object.defineProperty(a.prototype, "formatted", {
    get: function() {
      return this.isTextElement ? this.dom.textContent : p.get.call(this.dom);
    }
  }), a.prototype.destroy = function() {
    this.dom[e] && (f.delete(this), this._onLocaleChange && document.removeEventListener("ln-core:locale-change", this._onLocaleChange), this.isTextElement ? (this.dom.removeEventListener("ln-count:start", this._onCountStart), this.dom.removeEventListener("ln-count:done", this._onCountDone)) : (this._onFormReset && this.dom.form && this.dom.form.removeEventListener("reset", this._onFormReset), this.dom.removeEventListener("input", this._onInput), this.dom.removeEventListener("keydown", this._onKeyDown), this.dom.removeEventListener("paste", this._onPaste), this._hidden && (this.dom.name = this._hidden.name, this._hidden.remove()), this.dom.type = "number", this.dom.removeAttribute("inputmode")), delete this.dom[e]);
  };
  function o(m) {
    const b = m[e];
    !b || !b.isTextElement || b._animating || m.textContent !== b._formattedText && (b._autoValue && m.removeAttribute("data-ln-value"), b._initTextElement());
  }
  P(t, e, a, "ln-number", {
    attributes: u,
    extraAttributes: ["lang"],
    onAttributeChange: i,
    onSubtreeChange: o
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
function Sr(t) {
  return !t || t === "" ? { dateStyle: "medium" } : String(t).trim().match(Be) ? Er[t.trim()] : null;
}
function jt(t) {
  if (!t || typeof t != "string") return null;
  const e = t.trim();
  if (e.length < 6) return null;
  let i, u;
  if (e.indexOf(".") !== -1)
    i = ".", u = e.split(".");
  else if (e.indexOf("/") !== -1)
    i = "/", u = e.split("/");
  else if (e.indexOf("-") !== -1)
    i = "-", u = e.split("-");
  else
    return null;
  if (u.length !== 3) return null;
  const p = [];
  for (let o = 0; o < 3; o++) {
    const m = parseInt(u[o], 10);
    if (isNaN(m)) return null;
    p.push(m);
  }
  let f, s, l;
  i === "." ? (f = p[0], s = p[1], l = p[2]) : i === "/" ? (s = p[0], f = p[1], l = p[2]) : u[0].length === 4 ? (l = p[0], s = p[1], f = p[2]) : (f = p[0], s = p[1], l = p[2]), l < 100 && (l += l < 50 ? 2e3 : 1900);
  const a = new Date(l, s - 1, f);
  return a.getFullYear() !== l || a.getMonth() !== s - 1 || a.getDate() !== f ? null : a;
}
function Se(t, e, i, u) {
  if (!t || !(t instanceof Date) || isNaN(t.getTime()) || !e || typeof e != "string") return "";
  const p = t.getDate(), f = t.getMonth(), s = t.getFullYear(), l = t.getHours(), a = t.getMinutes();
  let o, m;
  const b = (i || "").toLowerCase().split("-")[0];
  let _ = !1;
  try {
    const r = new Intl.DateTimeFormat(i, { month: "long" }).resolvedOptions().locale.toLowerCase().split("-")[0];
    _ = !!(u && r !== b);
  } catch {
    _ = !!u;
  }
  if (_ && u && u.monthsLong)
    o = u.monthsLong[f];
  else
    try {
      o = new Intl.DateTimeFormat(i, { month: "long" }).format(t);
    } catch {
      o = String(f + 1);
    }
  if (_ && u && u.monthsShort)
    m = u.monthsShort[f];
  else
    try {
      m = new Intl.DateTimeFormat(i, { month: "short" }).format(t);
    } catch {
      m = String(f + 1);
    }
  const g = {
    yyyy: String(s),
    yy: String(s).slice(-2),
    MMMM: o,
    MMM: m,
    MM: String(f + 1).padStart(2, "0"),
    M: String(f + 1),
    dd: String(p).padStart(2, "0"),
    d: String(p),
    HH: String(l).padStart(2, "0"),
    mm: String(a).padStart(2, "0")
  };
  return e.replace(/yyyy|yy|MMMM|MMM|MM|M|dd|d|HH|mm/g, function(c) {
    return g[c] !== void 0 ? g[c] : c;
  });
}
function oe(t, e, i, u) {
  if (!t || !(t instanceof Date) || isNaN(t.getTime())) return "";
  const p = Sr(e);
  if (p)
    try {
      const f = new Intl.DateTimeFormat(i, p), s = (i || "").toLowerCase().split("-")[0], l = f.resolvedOptions().locale.toLowerCase().split("-")[0];
      return u && l !== s ? Se(t, "dd.MM.yyyy", i, u) : f.format(t);
    } catch {
      return Se(t, "dd.MM.yyyy", i, u);
    }
  return Se(t, e || "dd.MM.yyyy", i, u);
}
(function() {
  const t = "data-ln-date", e = "lnDate";
  if (window[e] !== void 0) return;
  function i(g) {
    const c = g[e];
    if (c) {
      if (c.isTextElement)
        c._initTextElement();
      else if (c.value) {
        const r = ot(c.value);
        r && c._displayFormatted(r);
      }
    }
  }
  const u = {
    "data-ln-date": { type: "enum", values: ["short", "medium", "long", "full", "iso"], fallback: "medium", effect: i, description: "Date display style preset or activator" },
    "data-ln-date-format": { type: "string", effect: i, description: "Custom Intl.DateTimeFormat pattern or options" },
    "data-ln-date-locale": { type: "string", effect: i, description: "BCP 47 language tag override for date formatting" },
    "data-ln-value": { type: "string", effect: i, description: "Raw ISO date string or timestamp for non-time elements (td, span)" },
    "data-ln-date-dict": { type: "marker", description: "Container for date translation dictionary" },
    "data-ln-date-dict-key": { type: "string", description: "Dictionary key for relative time or custom date formatting" },
    "data-ln-date-field": { type: "string", description: "Field name mapping for date record binding" },
    "data-ln-date-label": { type: "string", description: "Accessible label text for the date input" }
  }, p = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
  function f(g, c, r) {
    x(g.dom, "ln-date:change", {
      value: c,
      formatted: g.dom.value,
      date: r
    }), g.dom.dispatchEvent(new Event("change", { bubbles: !0 }));
  }
  function s(g, c, r, n) {
    g._setHiddenRaw(c), p.set.call(g._picker, c), g._lastISO = c, n !== void 0 ? (g._isFormatting = !0, g.dom.value = n, g._isFormatting = !1) : r && g._displayFormatted(r), f(g, c, r);
  }
  function l(g) {
    g._setHiddenRaw(""), p.set.call(g._picker, ""), g._isFormatting = !0, g.dom.value = "", g._isFormatting = !1, g._lastISO = "", f(g, "", null);
  }
  const a = /* @__PURE__ */ new Set();
  let o = !1;
  function m() {
    Ut(), !o && (o = !0, document.addEventListener("ln-core:locale-change", function() {
      a.forEach(function(g) {
        if (g.isTextElement)
          g._formatTextContent();
        else if (g.value) {
          const c = ot(g.value);
          c && g._displayFormatted(c);
        }
      });
    }));
  }
  function b(g) {
    if (g[e]) return g[e];
    g[e] = this, this.dom = g;
    const c = this;
    if (a.add(this), m(), g.tagName !== "INPUT")
      return this.isTextElement = !0, this._initTextElement(), this;
    this.isTextElement = !1;
    const r = g.value, n = g.name, y = g.parentNode;
    if (y) {
      const E = y.querySelectorAll("[data-ln-date-dict]");
      for (let A = 0; A < E.length; A++) {
        const C = E[A].getAttribute("data-ln-date-dict");
        if (C) {
          const T = Ge(E[A], "data-ln-date-dict-key");
          T["months-long"] && (T.monthsLong = T["months-long"].split(",").map((k) => k.trim())), T["months-short"] && (T.monthsShort = T["months-short"].split(",").map((k) => k.trim())), zn(C, T);
        }
      }
    }
    const w = document.createElement("span");
    w.setAttribute("data-ln-date-field", ""), g.parentNode.insertBefore(w, g), w.appendChild(g), this._wrapper = w;
    const S = document.createElement("input");
    S.type = "hidden", S.name = n, g.removeAttribute("name"), g.hasAttribute("data-ln-fill-as") && S.setAttribute("data-ln-fill-as", g.getAttribute("data-ln-fill-as")), g.insertAdjacentElement("afterend", S), this._hidden = S;
    const d = document.createElement("input");
    d.type = "date", d.tabIndex = -1, d.setAttribute("tabindex", "-1"), d.setAttribute("aria-hidden", "true"), d.setAttribute("aria-label", g.getAttribute("data-ln-date-label") || "Date picker"), d.style.cssText = "position:absolute;opacity:0;width:0;height:0;overflow:hidden;pointer-events:none", S.insertAdjacentElement("afterend", d), this._picker = d, g.type = "text";
    const v = document.createElement("button");
    v.type = "button", v.setAttribute("aria-label", g.getAttribute("data-ln-date-label") || "Open date picker"), v.innerHTML = '<svg class="ln-icon" aria-hidden="true"><use href="#ln-icon-calendar"></use></svg>', d.insertAdjacentElement("afterend", v), this._btn = v, this._lastISO = "", Object.defineProperty(S, "value", {
      get: function() {
        return p.get.call(S);
      },
      set: function(E) {
        if (p.set.call(S, E), E && E !== "") {
          const A = ot(E);
          A && s(c, E, A);
        } else E === "" && l(c);
      }
    }), $e(g, p, {
      get: function() {
        return p.get.call(g);
      },
      set: function(E, A) {
        if (c._isFormatting) {
          A(E);
          return;
        }
        if (!E || E === "") {
          A(""), l(c);
          return;
        }
        const C = ot(E) || jt(E);
        if (C) {
          const T = Mt(C), k = g.getAttribute(t) || "", I = tt(g), q = Tt(I), D = oe(C, k, I, q);
          A(D), s(c, T, C, D);
        } else
          A(String(E)), l(c);
      }
    }), this._onPickerChange = function() {
      const E = d.value;
      if (E) {
        const A = ot(E);
        A && s(c, E, A);
      } else
        l(c);
    }, d.addEventListener("change", this._onPickerChange), this._onBlur = function() {
      const E = c.dom.value.trim();
      if (E === "") {
        c._lastISO !== "" && l(c);
        return;
      }
      if (c._lastISO) {
        const C = ot(c._lastISO);
        if (C) {
          const T = c.dom.getAttribute(t) || "", k = tt(c.dom), I = Tt(k);
          if (E === oe(C, T, k, I)) return;
        }
      }
      const A = jt(E);
      if (A) {
        const C = Mt(A);
        s(c, C, A);
      } else if (c._lastISO) {
        const C = ot(c._lastISO);
        C && c._displayFormatted(C);
      } else
        c.dom.value = "";
    }, g.addEventListener("blur", this._onBlur), this._onBtnClick = function() {
      c._openPicker();
    }, v.addEventListener("click", this._onBtnClick);
    const h = g.form;
    if (h && (this._form = h, this._onFormReset = function() {
      setTimeout(function() {
        const E = c.dom.value;
        if (E) {
          const A = ot(E) || jt(E);
          if (A) {
            const C = Mt(A);
            s(c, C, A);
            return;
          }
        }
        l(c);
      }, 0);
    }, h.addEventListener("reset", this._onFormReset)), r && r !== "") {
      const E = ot(r);
      E && s(c, r, E);
    }
    return this;
  }
  b.prototype._initTextElement = function() {
    const g = this.dom;
    let c = g.getAttribute("data-ln-value");
    const r = g.getAttribute("data-ln-date"), n = g.getAttribute("datetime");
    let y = null;
    n !== null && n !== "" ? y = n : r !== null && r !== "" && r !== "true" && !Be.test(r) && (y = r);
    const w = this._autoValue && c !== null && c === this._mirrorValue;
    w && (y !== null || g.textContent !== this._formattedText) && (c = null);
    let S = null;
    g.tagName === "TIME" && n !== null && n !== "" ? S = n : c !== null && c !== "" ? S = c : y !== null ? S = y : S = g.textContent.trim();
    const d = ot(S) || jt(S);
    if (d && !isNaN(d.getTime())) {
      const v = Mt(d);
      this._rawValue = v, g.tagName !== "TIME" && (!g.hasAttribute("data-ln-value") || w) && (this._autoValue = !0, this._mirrorValue = v, g.getAttribute("data-ln-value") !== v && g.setAttribute("data-ln-value", v)), this._formatTextContent();
    } else
      this._rawValue = null;
  }, b.prototype._formatTextContent = function() {
    if (this._rawValue) {
      const g = ot(this._rawValue);
      if (g) {
        let r = this.dom.getAttribute("data-ln-date-format");
        if (!r) {
          const S = this.dom.getAttribute("data-ln-date");
          S && Be.test(S) && (r = S);
        }
        const n = tt(this.dom), y = Tt(n), w = oe(g, r || "medium", n, y);
        this._formattedText = w, this.dom.textContent !== w && (this.dom.textContent = w);
      }
    }
  }, b.prototype._openPicker = function() {
    if (typeof this._picker.showPicker == "function")
      try {
        this._picker.showPicker();
      } catch {
        this._picker.click();
      }
    else
      this._picker.click();
  }, b.prototype._setHiddenRaw = function(g) {
    p.set.call(this._hidden, g);
  }, b.prototype._displayFormatted = function(g) {
    const c = this.dom.getAttribute(t) || "", r = tt(this.dom), n = Tt(r);
    this._isFormatting = !0, this.dom.value = oe(g, c, r, n), this._isFormatting = !1;
  }, Object.defineProperty(b.prototype, "value", {
    get: function() {
      return this.isTextElement ? this._rawValue || "" : p.get.call(this._hidden);
    },
    set: function(g) {
      if (this.isTextElement) {
        if (!g || g === "") {
          this._rawValue = null, this.dom.removeAttribute("data-ln-value"), this.dom.tagName === "TIME" && this.dom.removeAttribute("datetime"), this.dom.textContent = "";
          return;
        }
        const r = ot(g) || jt(g);
        if (!r) return;
        const n = Mt(r);
        this._rawValue = n, this.dom.tagName === "TIME" ? this.dom.setAttribute("datetime", n) : this.dom.setAttribute("data-ln-value", n), this._formatTextContent();
        return;
      }
      if (!g || g === "") {
        l(this);
        return;
      }
      const c = ot(g);
      c && s(this, g, c);
    }
  }), Object.defineProperty(b.prototype, "date", {
    get: function() {
      const g = this.value;
      return g ? ot(g) : null;
    },
    set: function(g) {
      if (!g || !(g instanceof Date) || isNaN(g.getTime())) {
        this.value = "";
        return;
      }
      this.value = Mt(g);
    }
  }), Object.defineProperty(b.prototype, "formatted", {
    get: function() {
      return this.isTextElement ? this.dom.textContent : this.dom.value;
    }
  }), b.prototype.destroy = function() {
    if (!this.dom[e]) return;
    if (a.delete(this), this._onLocaleChange && document.removeEventListener("ln-core:locale-change", this._onLocaleChange), this.isTextElement) {
      delete this.dom[e];
      return;
    }
    this._form && this._onFormReset && this._form.removeEventListener("reset", this._onFormReset), this._picker.removeEventListener("change", this._onPickerChange), this.dom.removeEventListener("blur", this._onBlur), this._btn.removeEventListener("click", this._onBtnClick);
    const g = this.value;
    this._hidden.remove(), this._picker.remove(), this._btn.remove(), this._wrapper && this._wrapper.parentNode && (this._wrapper.parentNode.insertBefore(this.dom, this._wrapper), this._wrapper.remove()), delete this.dom.value, this.dom.name = this._hidden.name, this.dom.type = "date", g && (this.dom.value = g), delete this.dom[e];
  };
  function _(g) {
    const c = g[e];
    !c || !c.isTextElement || g.textContent !== c._formattedText && (c._autoValue && g.removeAttribute("data-ln-value"), c._initTextElement());
  }
  P(t, e, b, "ln-date", {
    attributes: u,
    extraAttributes: ["datetime", "lang"],
    onAttributeChange: i,
    onSubtreeChange: _
  });
})();
(function() {
  const t = "data-ln-nav", e = "lnNav";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-nav": { effect: s, type: "string", fallback: "active", description: "CSS class name applied to active navigation links" },
    "data-ln-nav-exact": { prop: "exact", read: Et, effect: s, type: "boolean", fallback: !1, description: "Match exact URL pathname instead of prefix matching" }
  }, u = Y(i);
  if (history._lnNavCallbacks = history._lnNavCallbacks || [], !history._lnNavPatched) {
    const l = history.pushState;
    history.pushState = function() {
      l.apply(history, arguments);
      for (const o of history._lnNavCallbacks)
        o();
    };
    const a = history.replaceState;
    history.replaceState = function() {
      a.apply(history, arguments);
      for (const o of history._lnNavCallbacks)
        o();
    }, history._lnNavPatched = !0;
  }
  function p(l) {
    return this.dom = l, X(this, l, u), this.activeClass = l.getAttribute(t) || "active", this.updateHandler = () => this.update(), window.addEventListener("popstate", this.updateHandler), history._lnNavCallbacks.push(this.updateHandler), this.observer = null, this.update(), this;
  }
  p.prototype.update = function() {
    if (!this.activeClass || U(this.dom, "ln-nav:before-update", { target: this.dom }).defaultPrevented) return;
    const a = Array.from(this.dom.querySelectorAll("a")), o = window.location.pathname, m = f(o), b = [];
    for (const _ of a) {
      const g = _.getAttribute("href");
      if (!g || g === "#" || g.startsWith("#") || g.startsWith("javascript:") || g.startsWith("mailto:") || g.startsWith("tel:")) {
        _.classList.remove(this.activeClass), _.removeAttribute("aria-current");
        continue;
      }
      if (_.hostname && _.hostname !== window.location.hostname) {
        _.classList.remove(this.activeClass), _.removeAttribute("aria-current");
        continue;
      }
      const c = f(g), r = c === m, n = !this.exact && c !== "/" && m.startsWith(c + "/");
      r || n ? (_.classList.add(this.activeClass), _.setAttribute("aria-current", "page"), b.push(_)) : (_.classList.remove(this.activeClass), _.removeAttribute("aria-current"));
    }
    x(this.dom, "ln-nav:update", { target: this.dom, activeLinks: b });
  }, p.prototype.destroy = function() {
    if (!this.dom[e]) return;
    this.observer && this.observer.disconnect(), window.removeEventListener("popstate", this.updateHandler);
    const l = history._lnNavCallbacks.indexOf(this.updateHandler);
    l !== -1 && history._lnNavCallbacks.splice(l, 1), delete this.dom[e];
  };
  function f(l) {
    try {
      return new URL(l, window.location.href).pathname.replace(/\/$/, "") || "/";
    } catch {
      return l.replace(/\/$/, "") || "/";
    }
  }
  function s(l, a) {
    const o = l[e];
    if (o) {
      if (a === t) {
        if (!l.hasAttribute(t)) {
          o.destroy();
          return;
        }
        const m = o.activeClass, b = l.getAttribute(t) || "active";
        if (m !== b) {
          const _ = l.querySelectorAll("a");
          for (const g of _)
            m && g.classList.remove(m);
          o.activeClass = b;
        }
      }
      o.update();
    }
  }
  P(t, e, p, "ln-nav", {
    attributes: i,
    onSubtreeChange: function(l) {
      l[e] && l[e].update();
    }
  });
})();
(function() {
  if (window.lnCore && window.lnCore._persistBound) return;
  window.lnCore = window.lnCore || {}, window.lnCore._persistBound = !0;
  function t() {
    return location.pathname.replace(/\/+$/, "").toLowerCase() || "/";
  }
  function e(s, l) {
    const a = s.getAttribute("data-ln-persist"), o = a !== null && a !== "" ? a : s.id;
    return o ? s.getAttribute("data-ln-persist-scope") === "page" ? "ln:" + o + ":" + t() + ":" + l : "ln:" + o + ":" + l : (console.warn('[ln-persist] Element requires id or data-ln-persist="key"', s), null);
  }
  let i = null;
  function u() {
    if (i !== null) return i;
    try {
      if (typeof localStorage > "u") return i = !1;
      const s = "__ln_persist_test__";
      return localStorage.setItem(s, s), localStorage.removeItem(s), i = !0;
    } catch {
      return i = !1;
    }
  }
  const p = /* @__PURE__ */ new Set();
  function f(s, l) {
    const a = window.lnCore && window.lnCore._attrRegistry, o = a && a.persist || [];
    let m = null;
    for (let c = 0; c < o.length; c++)
      if (o[c].selector === l) {
        m = o[c];
        break;
      }
    if (!m) return;
    const b = m.persist;
    if (p.has(b.attr) || (p.add(b.attr), ee([b.attr], function(c, r) {
      if (!c.hasAttribute("data-ln-persist") || b.hashActive && b.hashActive(c)) return;
      const n = e(c, r);
      if (!n || !u()) return;
      const y = c.getAttribute(r);
      try {
        y === null ? localStorage.removeItem(n) : localStorage.setItem(n, y);
      } catch {
      }
    })), b.hashActive && b.hashActive(s)) return;
    const _ = e(s, b.attr);
    if (!_ || !u()) return;
    const g = localStorage.getItem(_);
    g !== null && s.setAttribute(b.attr, g);
  }
  Wi(f);
})();
function vn(t, e, i, u) {
  const p = (t || "").toLowerCase().trim();
  if (p) return p;
  if ((e || "").toUpperCase() !== "A") return "";
  const f = i || "";
  if (!f.startsWith("#")) return "";
  const s = f.slice(1);
  if (!s) return "";
  const l = s.split("&"), a = (u || "").toLowerCase().trim();
  if (a)
    for (const b of l) {
      const _ = b.indexOf(":");
      if (_ > 0 && b.slice(0, _).toLowerCase().trim() === a)
        return b.slice(_ + 1).toLowerCase().trim();
    }
  const o = l[l.length - 1] || "", m = o.indexOf(":");
  return (m > 0 ? o.slice(m + 1) : o).toLowerCase().trim();
}
function wn(t, e) {
  if (!Array.isArray(t) || t.length === 0)
    return { hashEnabled: !1, warning: null };
  const i = t.filter(
    (f) => (f.tagName || "").toUpperCase() === "A" && (f.href || "").startsWith("#")
  ), u = i.length > 0 && i.length === t.length, p = (e || "").toLowerCase().trim();
  return i.length > 0 && i.length !== t.length ? { hashEnabled: !1, warning: "mixed" } : u && !p ? { hashEnabled: !1, warning: "missing-namespace" } : {
    hashEnabled: u && !!p,
    warning: null
  };
}
function An(t, e, i) {
  const u = (t || "").toLowerCase().trim();
  return u && Array.isArray(e) && e.includes(u) ? u : (i || "").toLowerCase().trim();
}
(function() {
  const t = "data-ln-tabs", e = "lnTabs";
  if (window[e] !== void 0 && window[e] !== null) return;
  function i(a) {
    const o = a.getAttribute("data-ln-tabs-active");
    a[e] && a[e]._applyActive(o);
  }
  function u(a, o) {
    return (a.getAttribute(o) || a.id || "").toLowerCase().trim();
  }
  const p = {
    "data-ln-tabs": { type: "marker", description: "Mounts lnTabs component instance on tabs container" },
    "data-ln-tabs-active": { effect: i, type: "string", description: "Active tab key identifier" },
    "data-ln-tabs-default": { type: "string", description: "Default fallback tab key when none selected" },
    "data-ln-tabs-focus": { prop: "autoFocus", read: Et, type: "boolean", fallback: !0, description: "Whether to shift focus to newly activated tab panel" },
    "data-ln-tabs-key": { prop: "nsKey", read: u, type: "string", description: "Hash namespace key for URL hash synchronization" },
    "data-ln-tab": { type: "string", description: "Tab trigger key identifier" },
    "data-ln-panel": { type: "string", description: "Tab content panel key identifier matching corresponding tab" }
  }, f = Y(p);
  function s(a) {
    return this.dom = a, X(this, a, f), this.activeKey = null, l.call(this), this;
  }
  function l() {
    this.tabs = Array.from(this.dom.querySelectorAll("[data-ln-tab]")), this.panels = Array.from(this.dom.querySelectorAll("[data-ln-panel]"));
    const a = this.tabs.map((b) => ({
      tagName: b.tagName,
      href: b.getAttribute("href")
    })), o = wn(a, this.nsKey);
    this.hashEnabled = o.hashEnabled, o.warning === "mixed" ? console.warn('[ln-tabs] Mixed <a href="#…"> and <button> triggers in one group — using persist mode. Pick one: anchors for URL hash, buttons for localStorage persist.', this.dom) : o.warning === "missing-namespace" && console.warn("[ln-tabs] Anchor triggers need a hash namespace — add id or data-ln-tabs-key to the wrapper. Falling back to non-hash mode.", this.dom), this.mapTabs = {}, this.mapPanels = {};
    for (const b of this.tabs) {
      const _ = vn(b.getAttribute("data-ln-tab"), b.tagName, b.getAttribute("href"), this.nsKey);
      _ ? this.mapTabs[_] = b : console.warn('[ln-tabs] Trigger has no resolvable key — needs `data-ln-tab="key"` or `<a href="#…">`.', b);
    }
    for (const b of this.panels) {
      const _ = (b.getAttribute("data-ln-panel") || "").toLowerCase().trim();
      _ && (this.mapPanels[_] = b);
    }
    this.defaultKey = (this.dom.getAttribute("data-ln-tabs-default") || "").toLowerCase().trim() || Object.keys(this.mapTabs)[0] || "";
    const m = this;
    this._clickHandlers = [];
    for (const b of this.tabs) {
      if (b[e + "Trigger"]) continue;
      const _ = function(g) {
        const c = b.tagName === "A";
        if (!c && (g.ctrlKey || g.metaKey || g.button === 1)) return;
        const r = vn(b.getAttribute("data-ln-tab"), b.tagName, b.getAttribute("href"), m.nsKey);
        r && (c && !tn(g) || (m.hashEnabled ? lt(m.nsKey) === r ? m.dom.setAttribute("data-ln-tabs-active", r) : pt(m.nsKey, r) : m.dom.setAttribute("data-ln-tabs-active", r)));
      };
      b.addEventListener("click", _), b[e + "Trigger"] = _, m._clickHandlers.push({ el: b, handler: _ });
    }
    if (this._onRequestSelect = function(b) {
      const _ = b.detail && (b.detail.key || b.detail.tab);
      _ && m.select(_);
    }, this.dom.addEventListener("ln-tabs:request-select", this._onRequestSelect), this._hashHandler = function() {
      if (!m.hashEnabled) return;
      const b = lt(m.nsKey);
      m.dom.setAttribute("data-ln-tabs-active", b !== null ? b : m.defaultKey);
    }, this.hashEnabled)
      window.addEventListener("hashchange", this._hashHandler), this._hashHandler();
    else {
      const b = An(this.dom.getAttribute("data-ln-tabs-active"), Object.keys(this.mapPanels), this.defaultKey);
      this.dom.setAttribute("data-ln-tabs-active", b);
    }
  }
  s.prototype.select = function(a) {
    const o = (a + "").toLowerCase().trim();
    o && (this.hashEnabled ? lt(this.nsKey) === o ? this.dom.setAttribute("data-ln-tabs-active", o) : pt(this.nsKey, o) : this.dom.setAttribute("data-ln-tabs-active", o));
  }, s.prototype._applyActive = function(a) {
    var m;
    if (a = An(a, Object.keys(this.mapPanels), this.defaultKey), a === this.activeKey) return;
    const o = this.activeKey;
    if (o !== null && U(this.dom, "ln-tabs:before-change", {
      key: a,
      previousKey: o,
      tab: this.mapTabs[a],
      panel: this.mapPanels[a],
      target: this.dom
    }).defaultPrevented) {
      o in this.mapPanels && (this.dom.setAttribute("data-ln-tabs-active", o), this.hashEnabled && lt(this.nsKey) !== o && pt(this.nsKey, o));
      return;
    }
    this.activeKey = a;
    for (const b in this.mapTabs) {
      const _ = this.mapTabs[b];
      b === a ? (_.hasAttribute("data-active") || _.setAttribute("data-active", ""), _.getAttribute("aria-selected") !== "true" && _.setAttribute("aria-selected", "true")) : (_.hasAttribute("data-active") && _.removeAttribute("data-active"), _.getAttribute("aria-selected") !== "false" && _.setAttribute("aria-selected", "false"));
    }
    for (const b in this.mapPanels) {
      const _ = this.mapPanels[b], g = b === a;
      _.hidden !== !g && (_.hidden = !g), _.classList.contains("hidden") !== !g && _.classList.toggle("hidden", !g);
      const c = g ? "false" : "true";
      _.getAttribute("aria-hidden") !== c && _.setAttribute("aria-hidden", c);
    }
    if (this.autoFocus) {
      const b = (m = this.mapPanels[a]) == null ? void 0 : m.querySelector('input,button,select,textarea,[tabindex]:not([tabindex="-1"])');
      b && setTimeout(() => b.focus({ preventScroll: !0 }), 0);
    }
    x(this.dom, "ln-tabs:change", {
      key: a,
      previousKey: o,
      tab: this.mapTabs[a],
      panel: this.mapPanels[a],
      target: this.dom
    });
  }, s.prototype.destroy = function() {
    if (this.dom[e]) {
      this.dom.removeEventListener("ln-tabs:request-select", this._onRequestSelect);
      for (const { el: a, handler: o } of this._clickHandlers)
        a.removeEventListener("click", o), delete a[e + "Trigger"];
      this.hashEnabled && window.removeEventListener("hashchange", this._hashHandler), delete this.dom[e];
    }
  }, P(t, e, s, "ln-tabs", {
    attributes: p,
    persist: {
      attr: "data-ln-tabs-active",
      hashActive: function(a) {
        const o = Array.from(a.querySelectorAll("[data-ln-tab]")).map(function(b) {
          return { tagName: b.tagName, href: b.getAttribute("href") };
        }), m = (a.getAttribute("data-ln-tabs-key") || a.id || "").toLowerCase().trim();
        return wn(o, m).hashEnabled;
      }
    }
  });
})();
(function() {
  const t = "data-ln-toggle", e = "lnToggle", i = "data-ln-toggle-for", u = "data-ln-toggle-action";
  if (window[e] !== void 0) return;
  const p = {
    "data-ln-toggle": { effect: _, type: "enum", values: ["open", "close"], fallback: "close", description: "Visibility state of toggleable element" },
    "data-ln-toggle-for": { type: "string", description: "Target element ID to toggle on trigger click" },
    "data-ln-toggle-action": { type: "enum", values: ["open", "close", "toggle"], fallback: "toggle", description: "Action performed on target element when trigger is clicked" }
  }, f = /* @__PURE__ */ new Set();
  let s = null;
  function l(g, c) {
    return c === "open" ? "open" : c === "close" || g === "open" ? "close" : "open";
  }
  function a() {
    s || (s = function(g) {
      if (xt(g)) return;
      const c = g.target.closest("[" + i + "]");
      if (!c || je(c)) return;
      const r = c.getAttribute(i);
      if (!r) return;
      const n = document.getElementById(r);
      if (!n || !n[e]) return;
      g.preventDefault();
      const y = c.getAttribute(u) || "toggle", w = n.getAttribute(t);
      n.setAttribute(t, l(w, y));
    }, document.addEventListener("click", s));
  }
  function o() {
    f.size > 0 || !s || (document.removeEventListener("click", s), s = null);
  }
  function m(g, c) {
    if (!g || !g.id) return;
    const r = document.querySelectorAll(
      "[" + i + '="' + g.id + '"]'
    );
    for (let n = 0; n < r.length; n++)
      r[n].setAttribute("aria-expanded", c ? "true" : "false");
  }
  function b(g) {
    this.dom = g;
    const c = this;
    return this._onRequestOpen = function() {
      c.open();
    }, this._onRequestClose = function() {
      c.close();
    }, this._onRequestToggle = function() {
      c.toggle();
    }, this.dom.addEventListener("ln-toggle:request-open", this._onRequestOpen), this.dom.addEventListener("ln-toggle:request-close", this._onRequestClose), this.dom.addEventListener("ln-toggle:request-toggle", this._onRequestToggle), this.isOpen = g.getAttribute(t) === "open", this.isOpen && g.classList.add("open"), m(g, this.isOpen), f.add(this), a(), this;
  }
  b.prototype.open = function() {
    this.dom.setAttribute(t, "open");
  }, b.prototype.close = function() {
    this.dom.setAttribute(t, "close");
  }, b.prototype.toggle = function() {
    const g = this.dom.getAttribute(t);
    this.dom.setAttribute(t, l(g, "toggle"));
  }, b.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-toggle:request-open", this._onRequestOpen), this.dom.removeEventListener("ln-toggle:request-close", this._onRequestClose), this.dom.removeEventListener("ln-toggle:request-toggle", this._onRequestToggle), f.delete(this), delete this.dom[e], o());
  };
  function _(g) {
    const c = g[e];
    if (!c) return;
    const n = g.getAttribute(t) === "open";
    if (n !== c.isOpen)
      if (n) {
        if (U(g, "ln-toggle:before-open", { target: g }).defaultPrevented) {
          g.setAttribute(t, "close");
          return;
        }
        c.isOpen = !0, g.classList.add("open"), m(g, !0), x(g, "ln-toggle:open", { target: g });
      } else {
        if (U(g, "ln-toggle:before-close", { target: g }).defaultPrevented) {
          g.setAttribute(t, "open");
          return;
        }
        c.isOpen = !1, g.classList.remove("open"), m(g, !1), x(g, "ln-toggle:close", { target: g });
      }
  }
  P(t, e, b, "ln-toggle", {
    attributes: p,
    persist: { attr: t, hashActive: null }
  });
})();
(function() {
  const t = "data-ln-accordion", e = "lnAccordion";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-accordion": { type: "marker", description: "Identifies container as an accordion that coordinates single-panel expansion" }
  };
  function u(p) {
    return this.dom = p, this._onToggleOpen = function(f) {
      if (!f.detail || !f.detail.target || f.detail.target.closest("[data-ln-accordion]") !== p) return;
      const s = p.querySelectorAll("[data-ln-toggle]");
      for (const l of s)
        l !== f.detail.target && l.closest("[data-ln-accordion]") === p && l.getAttribute("data-ln-toggle") === "open" && l.setAttribute("data-ln-toggle", "close");
      x(p, "ln-accordion:change", { target: f.detail.target });
    }, p.addEventListener("ln-toggle:open", this._onToggleOpen), this;
  }
  u.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-toggle:open", this._onToggleOpen), delete this.dom[e]);
  }, P(t, e, u, "ln-accordion", {
    attributes: i
  });
})();
(function() {
  const t = "data-ln-dropdown", e = "lnDropdown", i = "bottom-end";
  if (window[e] !== void 0) return;
  const u = {
    "data-ln-dropdown": { type: "marker", description: "Initializes the dropdown container" },
    "data-ln-dropdown-position": { prop: "position", type: "enum", values: ["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end", "left", "left-start", "left-end", "right", "right-start", "right-end"], fallback: i, description: "Preferred positioning anchor" },
    "data-ln-dropdown-placement": { type: "enum", values: ["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end", "left", "left-start", "left-end", "right", "right-start", "right-end"], description: "Active calculated placement applied at runtime" },
    "data-ln-dropdown-menu": { type: "marker", description: "Dropdown menu element containing items" }
  }, p = Y(u);
  function f(s) {
    this.dom = s, X(this, s, p), this.toggleEl = s.querySelector("[data-ln-toggle]"), this._boundDocClick = null, this._docClickTimeout = null, this._boundScrollReposition = null, this._boundResizeClose = null, this.toggleEl && (this.toggleEl.setAttribute("data-ln-dropdown-menu", ""), this.toggleEl.setAttribute("role", "menu"), this.toggleEl.setAttribute("popover", "manual"), this._initMenuAria()), this.triggerBtn = s.querySelector("[data-ln-toggle-for]"), this.triggerBtn && (this.triggerBtn.setAttribute("aria-haspopup", "menu"), this.triggerBtn.setAttribute("aria-expanded", "false"));
    const l = this;
    return this._onRequestOpen = function() {
      l.toggleEl && l.toggleEl.setAttribute("data-ln-toggle", "open");
    }, this._onRequestClose = function() {
      l.toggleEl && l.toggleEl.setAttribute("data-ln-toggle", "close");
    }, this._onRequestToggle = function() {
      if (l.toggleEl) {
        const a = l.toggleEl.getAttribute("data-ln-toggle");
        l.toggleEl.setAttribute("data-ln-toggle", a === "open" ? "close" : "open");
      }
    }, this._onKeydown = function(a) {
      const o = l.toggleEl && l.toggleEl.getAttribute("data-ln-toggle") === "open";
      if (a.key === "Escape") {
        o && (a.preventDefault(), a.stopPropagation(), l.toggleEl.setAttribute("data-ln-toggle", "close"), l.triggerBtn && l.triggerBtn.focus());
        return;
      }
      if (a.key === "Tab") {
        o && (l.triggerBtn && l.triggerBtn.focus(), l.toggleEl.setAttribute("data-ln-toggle", "close"));
        return;
      }
      const m = l._getMenuItems();
      if (m.length === 0) return;
      if (!o && (a.key === "ArrowDown" || a.key === "ArrowUp")) {
        a.preventDefault(), l.toggleEl.setAttribute("data-ln-toggle", "open"), setTimeout(function() {
          const _ = l._getMenuItems();
          _.length > 0 && l._focusItem(_, a.key === "ArrowDown" ? 0 : _.length - 1);
        }, 0);
        return;
      }
      if (!o) return;
      const b = m.indexOf(document.activeElement);
      if (a.key === "ArrowDown") {
        a.preventDefault();
        const _ = b < m.length - 1 ? b + 1 : 0;
        l._focusItem(m, _);
      } else if (a.key === "ArrowUp") {
        a.preventDefault();
        const _ = b > 0 ? b - 1 : m.length - 1;
        l._focusItem(m, _);
      } else a.key === "Home" ? (a.preventDefault(), l._focusItem(m, 0)) : a.key === "End" && (a.preventDefault(), l._focusItem(m, m.length - 1));
    }, this.dom.addEventListener("ln-dropdown:request-open", this._onRequestOpen), this.dom.addEventListener("ln-dropdown:request-close", this._onRequestClose), this.dom.addEventListener("ln-dropdown:request-toggle", this._onRequestToggle), this.dom.addEventListener("keydown", this._onKeydown), this._onToggleOpen = function(a) {
      !a.detail || a.detail.target !== l.toggleEl || (l.triggerBtn && l.triggerBtn.setAttribute("aria-expanded", "true"), typeof l.toggleEl.showPopover == "function" && l.toggleEl.showPopover(), l._initMenuAria(), l._reposition(), l._addOutsideClickListener(), l._addScrollRepositionListener(), l._addResizeCloseListener(), x(s, "ln-dropdown:open", { target: a.detail.target }));
    }, this._onToggleClose = function(a) {
      !a.detail || a.detail.target !== l.toggleEl || (l.triggerBtn && l.triggerBtn.setAttribute("aria-expanded", "false"), l._removeOutsideClickListener(), l._removeScrollRepositionListener(), l._removeResizeCloseListener(), l.toggleEl.style.top = "", l.toggleEl.style.left = "", l.toggleEl.removeAttribute("data-ln-dropdown-placement"), typeof l.toggleEl.hidePopover == "function" && l.toggleEl.matches(":popover-open") && l.toggleEl.hidePopover(), x(s, "ln-dropdown:close", { target: a.detail.target }));
    }, this.toggleEl && (this.toggleEl.addEventListener("ln-toggle:open", this._onToggleOpen), this.toggleEl.addEventListener("ln-toggle:close", this._onToggleClose)), this;
  }
  f.prototype._initMenuAria = function() {
    if (!this.toggleEl) return;
    const s = this.toggleEl.querySelectorAll("li");
    for (const a of s)
      a.setAttribute("role", "none");
    const l = this._getMenuItems();
    for (let a = 0; a < l.length; a++)
      l[a].setAttribute("role", "menuitem"), l[a].setAttribute("tabindex", a === 0 ? "0" : "-1");
  }, f.prototype._getMenuItems = function() {
    return this.toggleEl ? Array.from(this.toggleEl.querySelectorAll('a[href], button:not([disabled]), [role="menuitem"]:not([disabled])')) : [];
  }, f.prototype._focusItem = function(s, l) {
    for (let a = 0; a < s.length; a++)
      s[a].setAttribute("tabindex", a === l ? "0" : "-1");
    s[l] && s[l].focus();
  }, f.prototype._reposition = function() {
    if (!this.triggerBtn || !this.toggleEl || !document.contains(this.toggleEl)) return;
    const s = this.triggerBtn.getBoundingClientRect(), l = Oe(this.toggleEl), a = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--size-xs")) * 16 || 4, o = this.position || i, m = fe(s, l, o, a), b = m.top + "px", _ = m.left + "px";
    this.toggleEl.style.top !== b && (this.toggleEl.style.top = b), this.toggleEl.style.left !== _ && (this.toggleEl.style.left = _), this.toggleEl.getAttribute("data-ln-dropdown-placement") !== m.placement && this.toggleEl.setAttribute("data-ln-dropdown-placement", m.placement);
  }, f.prototype._addOutsideClickListener = function() {
    if (this._boundDocClick) return;
    const s = this;
    this._boundDocClick = function(l) {
      s.dom.contains(l.target) || s.toggleEl && s.toggleEl.contains(l.target) || s.toggleEl && s.toggleEl.getAttribute("data-ln-toggle") === "open" && s.toggleEl.setAttribute("data-ln-toggle", "close");
    }, s._docClickTimeout = setTimeout(function() {
      s._docClickTimeout = null, document.addEventListener("click", s._boundDocClick);
    }, 0);
  }, f.prototype._removeOutsideClickListener = function() {
    this._docClickTimeout && (clearTimeout(this._docClickTimeout), this._docClickTimeout = null), this._boundDocClick && (document.removeEventListener("click", this._boundDocClick), this._boundDocClick = null);
  }, f.prototype._addScrollRepositionListener = function() {
    const s = this;
    this._scrollRepositionRaf = null, this._boundScrollReposition = function() {
      s._scrollRepositionRaf || (s._scrollRepositionRaf = requestAnimationFrame(function() {
        s._scrollRepositionRaf = null, s._reposition();
      }));
    }, window.addEventListener("scroll", this._boundScrollReposition, { passive: !0, capture: !0 });
  }, f.prototype._removeScrollRepositionListener = function() {
    this._scrollRepositionRaf && (cancelAnimationFrame(this._scrollRepositionRaf), this._scrollRepositionRaf = null), this._boundScrollReposition && (window.removeEventListener("scroll", this._boundScrollReposition, { capture: !0 }), this._boundScrollReposition = null);
  }, f.prototype._addResizeCloseListener = function() {
    const s = this;
    this._boundResizeClose = function() {
      s.toggleEl && s.toggleEl.getAttribute("data-ln-toggle") === "open" && s.toggleEl.setAttribute("data-ln-toggle", "close");
    }, window.addEventListener("resize", this._boundResizeClose);
  }, f.prototype._removeResizeCloseListener = function() {
    this._boundResizeClose && (window.removeEventListener("resize", this._boundResizeClose), this._boundResizeClose = null);
  }, f.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-dropdown:request-open", this._onRequestOpen), this.dom.removeEventListener("ln-dropdown:request-close", this._onRequestClose), this.dom.removeEventListener("ln-dropdown:request-toggle", this._onRequestToggle), this.dom.removeEventListener("keydown", this._onKeydown), this._removeOutsideClickListener(), this._removeScrollRepositionListener(), this._removeResizeCloseListener(), this.toggleEl && typeof this.toggleEl.hidePopover == "function" && this.toggleEl.matches(":popover-open") && this.toggleEl.hidePopover(), this.toggleEl && (this.toggleEl.removeAttribute("data-ln-dropdown-placement"), this.toggleEl.removeEventListener("ln-toggle:open", this._onToggleOpen), this.toggleEl.removeEventListener("ln-toggle:close", this._onToggleClose)), delete this.dom[e]);
  }, P(t, e, f, "ln-dropdown", {
    attributes: u
  });
})();
(function() {
  const t = "data-ln-popover", e = "lnPopover", i = "data-ln-popover-for", u = "data-ln-popover-position";
  if (window[e] !== void 0) return;
  const p = {
    "data-ln-popover": { type: "enum", values: ["open", "close"], fallback: "close", effect: b, description: "Control state of the popover" },
    "data-ln-popover-for": { type: "string", description: "Target element ID that this trigger controls" },
    "data-ln-popover-position": { type: "enum", values: ["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end", "left", "left-start", "left-end", "right", "right-start", "right-end"], fallback: "bottom", description: "Preferred positioning anchor" },
    "data-ln-popover-placement": { type: "enum", values: ["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end", "left", "left-start", "left-end", "right", "right-start", "right-end"], description: "Active calculated placement applied at runtime" }
  }, f = [];
  let s = null;
  function l() {
    s || (s = function(_) {
      if (_.key !== "Escape" || f.length === 0) return;
      f[f.length - 1].close();
    }, document.addEventListener("keydown", s));
  }
  function a() {
    f.length > 0 || s && (document.removeEventListener("keydown", s), s = null);
  }
  function o(_) {
    this.dom = _, this.isOpen = _.getAttribute(t) === "open", this.trigger = null, this._previousFocus = null, this._boundDocClick = null, this._docClickTimeout = null, this._boundReposition = null;
    const g = this;
    return this._onRequestOpen = function(c) {
      const r = c.detail && c.detail.trigger ? c.detail.trigger : null;
      g.open(r);
    }, this._onRequestClose = function() {
      g.close();
    }, this._onRequestToggle = function(c) {
      const r = c.detail && c.detail.trigger ? c.detail.trigger : null;
      g.toggle(r);
    }, this._onNativeToggle = function(c) {
      c.newState === "closed" && g.isOpen && (g._applyClose(), g.dom.setAttribute(t, "closed"));
    }, _.addEventListener("ln-popover:request-open", this._onRequestOpen), _.addEventListener("ln-popover:request-close", this._onRequestClose), _.addEventListener("ln-popover:request-toggle", this._onRequestToggle), _.addEventListener("toggle", this._onNativeToggle), _.hasAttribute("tabindex") || _.setAttribute("tabindex", "-1"), _.hasAttribute("role") || _.setAttribute("role", "dialog"), _.hasAttribute("popover") || _.setAttribute("popover", "manual"), this.isOpen && this._applyOpen(null), this;
  }
  o.prototype.open = function(_) {
    this.isOpen || (this.trigger = _ || null, this.dom.setAttribute(t, "open"));
  }, o.prototype.close = function() {
    this.isOpen && this.dom.setAttribute(t, "closed");
  }, o.prototype.toggle = function(_) {
    this.isOpen ? this.close() : this.open(_);
  }, o.prototype._applyOpen = function(_) {
    this.isOpen = !0, _ && (this.trigger = _), this._previousFocus = document.activeElement, typeof this.dom.showPopover == "function" && this.dom.showPopover();
    const g = Oe(this.dom);
    if (this.trigger) {
      const y = this.trigger.getBoundingClientRect(), w = this.dom.getAttribute(u) || "bottom", S = fe(y, g, w, 8);
      this.dom.style.top = S.top + "px", this.dom.style.left = S.left + "px", this.dom.setAttribute("data-ln-popover-placement", S.placement), this.trigger.setAttribute("aria-expanded", "true");
    }
    const c = this.dom.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'), r = Array.prototype.find.call(c, $t);
    r ? r.focus() : this.dom.focus();
    const n = this;
    this._boundDocClick = function(y) {
      n.dom.contains(y.target) || n.trigger && n.trigger.contains(y.target) || n.close();
    }, n._docClickTimeout = setTimeout(function() {
      n._docClickTimeout = null, document.addEventListener("click", n._boundDocClick);
    }, 0), this._repositionRaf = null, this._performReposition = function() {
      if (!n.trigger || !document.contains(n.dom)) return;
      const y = n.trigger.getBoundingClientRect(), w = Oe(n.dom), S = n.dom.getAttribute(u) || "bottom", d = fe(y, w, S, 8), v = d.top + "px", h = d.left + "px";
      n.dom.style.top !== v && (n.dom.style.top = v), n.dom.style.left !== h && (n.dom.style.left = h), n.dom.getAttribute("data-ln-popover-placement") !== d.placement && n.dom.setAttribute("data-ln-popover-placement", d.placement);
    }, this._boundReposition = function() {
      n._repositionRaf || (n._repositionRaf = requestAnimationFrame(function() {
        n._repositionRaf = null, n._performReposition();
      }));
    }, window.addEventListener("scroll", this._boundReposition, { passive: !0, capture: !0 }), window.addEventListener("resize", this._boundReposition), f.push(this), l(), x(this.dom, "ln-popover:open", {
      popoverId: this.dom.id,
      target: this.dom,
      trigger: this.trigger
    });
  }, o.prototype._applyClose = function() {
    this.isOpen = !1, this._repositionRaf && (cancelAnimationFrame(this._repositionRaf), this._repositionRaf = null), this._docClickTimeout && (clearTimeout(this._docClickTimeout), this._docClickTimeout = null), this._boundDocClick && (document.removeEventListener("click", this._boundDocClick), this._boundDocClick = null), this._boundReposition && (window.removeEventListener("scroll", this._boundReposition, { capture: !0 }), window.removeEventListener("resize", this._boundReposition), this._boundReposition = null), this.dom.style.top = "", this.dom.style.left = "", this.dom.removeAttribute("data-ln-popover-placement"), this.trigger && this.trigger.setAttribute("aria-expanded", "false"), typeof this.dom.hidePopover == "function" && this.dom.matches(":popover-open") && this.dom.hidePopover();
    const _ = f.indexOf(this);
    _ !== -1 && f.splice(_, 1), a(), this._previousFocus && this.trigger && this._previousFocus === this.trigger ? this.trigger.focus() : this.trigger && document.activeElement === document.body && this.trigger.focus(), this._previousFocus = null, x(this.dom, "ln-popover:close", {
      popoverId: this.dom.id,
      target: this.dom,
      trigger: this.trigger
    }), this.trigger = null;
  }, o.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-popover:request-open", this._onRequestOpen), this.dom.removeEventListener("ln-popover:request-close", this._onRequestClose), this.dom.removeEventListener("ln-popover:request-toggle", this._onRequestToggle), this.dom.removeEventListener("toggle", this._onNativeToggle), this.isOpen && this._applyClose(), delete this.dom[e]);
  };
  function m(_) {
    this.dom = _;
    const g = _.getAttribute(i);
    return _.setAttribute("aria-haspopup", "dialog"), _.setAttribute("aria-expanded", "false"), _.setAttribute("aria-controls", g), this._onClick = function(c) {
      if (c.ctrlKey || c.metaKey || c.button === 1) return;
      c.preventDefault();
      const r = document.getElementById(g);
      if (!r) return;
      r[e] && (r[e].trigger = _);
      const n = r.getAttribute(t);
      r.setAttribute(t, n === "open" ? "closed" : "open");
    }, _.addEventListener("click", this._onClick), this;
  }
  m.prototype.destroy = function() {
    this.dom.removeEventListener("click", this._onClick), delete this.dom[e + "Trigger"];
  };
  function b(_) {
    const g = _[e];
    if (!g) return;
    const r = _.getAttribute(t) === "open";
    if (r !== g.isOpen)
      if (r) {
        if (U(_, "ln-popover:before-open", {
          popoverId: _.id,
          target: _,
          trigger: g.trigger
        }).defaultPrevented) {
          _.setAttribute(t, "closed");
          return;
        }
        g._applyOpen(g.trigger);
      } else {
        if (U(_, "ln-popover:before-close", {
          popoverId: _.id,
          target: _,
          trigger: g.trigger
        }).defaultPrevented) {
          _.setAttribute(t, "open");
          return;
        }
        g._applyClose();
      }
  }
  P(t, e, o, "ln-popover", {
    attributes: p
  }), P(i, e + "Trigger", m, "ln-popover-trigger");
})();
(function() {
  const t = "data-ln-tooltip-enhance", e = "data-ln-tooltip", i = "data-ln-tooltip-position", u = "lnTooltipEnhance", p = "ln-tooltip-portal";
  if (window[u] !== void 0) return;
  const f = {
    "data-ln-tooltip-enhance": { type: "marker", description: "Activates enhanced tooltip behavior on element or container" },
    "data-ln-tooltip-enhanced": { type: "marker", description: "Runtime marker applied to enhanced tooltip trigger" },
    "data-ln-tooltip": { type: "string", description: "Tooltip text content to display" },
    "data-ln-tooltip-position": { type: "enum", values: ["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end", "left", "left-start", "left-end", "right", "right-start", "right-end"], fallback: "top", description: "Preferred positioning anchor" },
    "data-ln-tooltip-placement": { type: "enum", values: ["top", "top-start", "top-end", "bottom", "bottom-start", "bottom-end", "left", "left-start", "left-end", "right", "right-start", "right-end"], description: "Active calculated placement applied at runtime" }
  };
  let s = 0, l = null, a = null, o = null, m = null, b = null, _ = null;
  function g() {
    return l && l.parentNode || (l = document.getElementById(p), l || (l = document.createElement("div"), l.id = p, document.body.appendChild(l)), l.hasAttribute("popover") || l.setAttribute("popover", "manual")), l;
  }
  function c() {
    _ || (_ = function(S) {
      S.key === "Escape" && y();
    }, document.addEventListener("keydown", _));
  }
  function r() {
    _ && (document.removeEventListener("keydown", _), _ = null);
  }
  function n(S) {
    if (o === S) return;
    y();
    const d = S.getAttribute(e) || S.getAttribute("title");
    if (!d) return;
    g(), typeof l.showPopover == "function" && l.showPopover(), S.hasAttribute("title") && (m = S.getAttribute("title"), S.removeAttribute("title"));
    const v = S.getAttribute("aria-describedby");
    v ? b = v : b = null;
    const h = document.createElement("div");
    h.className = "ln-tooltip", h.textContent = d, S[u + "Uid"] || (s += 1, S[u + "Uid"] = "ln-tooltip-" + s), h.id = S[u + "Uid"], l.appendChild(h);
    const E = h.offsetWidth, A = h.offsetHeight, C = S.getBoundingClientRect(), T = S.getAttribute(i) || "top", k = fe(C, { width: E, height: A }, T, 6);
    h.style.top = k.top + "px", h.style.left = k.left + "px", h.setAttribute("data-ln-tooltip-placement", k.placement), b ? S.setAttribute("aria-describedby", b + " " + h.id) : S.setAttribute("aria-describedby", h.id), a = h, o = S, c();
  }
  function y() {
    if (!a) {
      r();
      return;
    }
    o && (b !== null ? o.setAttribute("aria-describedby", b) : o.removeAttribute("aria-describedby"), b = null, m !== null && o.setAttribute("title", m)), m = null, a.parentNode && a.parentNode.removeChild(a), a = null, o = null, l && typeof l.hidePopover == "function" && l.matches(":popover-open") && l.hidePopover(), r();
  }
  function w(S) {
    return this.dom = S, S.hasAttribute("data-ln-tooltip-enhanced") || (S.setAttribute("data-ln-tooltip-enhanced", ""), this._addedEnhancedAttr = !0), this._onEnter = function() {
      n(S);
    }, this._onLeave = function() {
      o === S && !S.contains(document.activeElement) && y();
    }, this._onFocus = function() {
      n(S);
    }, this._onBlur = function() {
      o === S && !S.matches(":hover") && y();
    }, S.addEventListener("mouseenter", this._onEnter), S.addEventListener("mouseleave", this._onLeave), S.addEventListener("focus", this._onFocus, !0), S.addEventListener("blur", this._onBlur, !0), this;
  }
  w.prototype.destroy = function() {
    const S = this.dom;
    S.removeEventListener("mouseenter", this._onEnter), S.removeEventListener("mouseleave", this._onLeave), S.removeEventListener("focus", this._onFocus, !0), S.removeEventListener("blur", this._onBlur, !0), o === S && y(), this._addedEnhancedAttr && S.removeAttribute("data-ln-tooltip-enhanced"), delete S[u], delete S[u + "Uid"];
  }, P(
    "[" + t + "], [data-ln-tooltip-enhanced], [" + e + "][title]",
    u,
    w,
    "ln-tooltip",
    {
      attributes: f
    }
  );
})();
(function() {
  const t = "data-ln-toast", e = "lnToast", i = "ln-toast-item";
  if (window[e] !== void 0) return;
  const u = {
    "data-ln-toast": { type: "marker", description: "Initializes the toast notifications container" },
    "data-ln-toast-timeout": { prop: "timeoutDefault", type: "integer", read: Bt, fallback: 6e3, min: 500, description: "Default auto-dismiss timeout in ms" },
    "data-ln-toast-max": { prop: "max", type: "integer", read: Bt, fallback: 5, min: 1, description: "Maximum visible concurrent toast notifications" },
    "data-ln-toast-close": { type: "trigger", description: "Click dismiss trigger inside a toast item" },
    "data-ln-toast-item": { type: "marker", description: "Individual toast notification element" }
  }, p = Y(u);
  function f(n) {
    if (!(!n || !(n instanceof HTMLElement)) && (n.hasAttribute("popover") || n.setAttribute("popover", "manual"), typeof n.showPopover == "function")) {
      if (n.matches(":popover-open"))
        try {
          n.hidePopover();
        } catch {
        }
      try {
        n.showPopover();
      } catch {
      }
    }
  }
  function s(n) {
    if (!n || !(n instanceof HTMLElement)) return;
    if (n.querySelectorAll("[data-ln-toast-item]").length === 0 && typeof n.hidePopover == "function" && n.matches(":popover-open"))
      try {
        n.hidePopover();
      } catch {
      }
  }
  function l(n) {
    this.dom = n, X(this, n, p);
    const y = Array.from(n.querySelectorAll("[data-ln-toast-item]"));
    for (; y.length > this.max; ) n.removeChild(y.shift());
    for (const w of y) g(w, this);
    return y.length > 0 && f(n), this;
  }
  l.prototype.enqueue = function(n) {
    if (!n) return;
    const y = a(n, this.dom);
    if (!y) return;
    const w = Number.isFinite(n.timeout) ? n.timeout : this.timeoutDefault;
    m(this, y), w > 0 && (y._timer = setTimeout(() => b(y), w));
  }, l.prototype.clear = function() {
    for (const n of Array.from(this.dom.querySelectorAll("[data-ln-toast-item]")))
      b(n);
  }, l.prototype.destroy = function() {
    if (this.dom[e]) {
      for (const n of Array.from(this.dom.querySelectorAll("[data-ln-toast-item]")))
        b(n);
      s(this.dom), delete this.dom[e];
    }
  };
  function a(n, y) {
    const w = ((n.type || "") + "").trim().toLowerCase(), S = it(y, i, "ln-toast");
    if (!S)
      return console.warn('[ln-toast] Template "' + i + '" not found'), null;
    dt(S, {
      type: w,
      title: n.title,
      message: typeof n.message == "string" ? n.message : void 0
    });
    const d = S.firstElementChild;
    if (!d) return null;
    d.hasAttribute("data-ln-toast-item") || d.setAttribute("data-ln-toast-item", ""), d.classList.add("ln-enter");
    const v = d.querySelector('[data-ln-field="message"]');
    v && o(v, n);
    const h = d.querySelector("[data-ln-toast-close]");
    return h && h.addEventListener("click", function() {
      b(d);
    }), d;
  }
  function o(n, y) {
    if (Array.isArray(y.message)) {
      const w = document.createElement("ul");
      for (const S of y.message) {
        const d = document.createElement("li");
        d.textContent = S, w.appendChild(d);
      }
      n.appendChild(w);
    }
    if (y.data && y.data.errors) {
      const w = document.createElement("ul");
      for (const S of Object.values(y.data.errors).flat()) {
        const d = document.createElement("li");
        d.textContent = S, w.appendChild(d);
      }
      n.appendChild(w);
    }
  }
  function m(n, y) {
    const w = Array.from(n.dom.querySelectorAll("[data-ln-toast-item]"));
    for (; w.length >= n.max && w.length > 0; ) n.dom.removeChild(w.shift());
    n.dom.appendChild(y), f(n.dom), requestAnimationFrame(() => y.classList.remove("ln-enter"));
  }
  function b(n) {
    if (!n || !n.parentNode) return;
    const y = n.parentNode;
    clearTimeout(n._timer), n.classList.remove("ln-enter"), n.classList.add("ln-out"), setTimeout(() => {
      n.parentNode && (n.parentNode.removeChild(n), s(y));
    }, 200);
  }
  function _(n) {
    let y = n && n.container;
    return typeof y == "string" && (y = document.querySelector(y)), y instanceof HTMLElement || (y = document.querySelector("[" + t + "]") || document.getElementById("ln-toast-container")), y || null;
  }
  function g(n, y) {
    if (n._lnToastHydrated) return;
    n._lnToastHydrated = !0;
    const w = n.querySelector("[data-ln-toast-close]");
    w && w.addEventListener("click", function() {
      b(n);
    });
    const S = +(n.getAttribute("data-ln-toast-timeout") ?? y.timeoutDefault);
    S > 0 && (n._timer = setTimeout(function() {
      b(n);
    }, S));
  }
  function c(n) {
    const y = n.detail || {}, w = _(y);
    if (!w) {
      console.warn("[ln-toast] No toast container found");
      return;
    }
    (w[e] || (w[e] = new l(w))).enqueue(y);
  }
  function r(n) {
    const y = n && n.detail || {};
    if (y.container) {
      const w = _(y);
      w && (w[e] || (w[e] = new l(w))).clear();
    } else {
      const w = document.querySelectorAll("[" + t + "]");
      for (const S of Array.from(w))
        (S[e] || (S[e] = new l(S))).clear();
    }
  }
  gt(function() {
    window.addEventListener("ln-toast:enqueue", c), window.addEventListener("ln-toast:clear", r), window.addEventListener("ln-modal:open", function() {
      const n = document.querySelectorAll("[" + t + "], #ln-toast-container");
      for (const y of Array.from(n))
        y.querySelectorAll("[data-ln-toast-item]").length > 0 && f(y);
    });
  }, "ln-toast"), P(t, e, l, "ln-toast", {
    attributes: u
  });
})();
function Cr(t) {
  if (!t) return null;
  const e = String(t).split(",").map((i) => i.trim().toLowerCase()).filter(Boolean).map((i) => i.startsWith(".") ? i.slice(1) : i);
  return e.length ? e : null;
}
function Si(t) {
  return !t || typeof t != "string" || !t.includes(".") ? "" : t.split(".").pop().toLowerCase();
}
function Tr(t, e) {
  if (!e || e.length === 0) return !0;
  if (!t) return !1;
  const i = Si(t.name), u = String(t.type || "").toLowerCase();
  return e.some((p) => {
    if (p.includes("/")) {
      if (p.endsWith("/*")) {
        const f = p.slice(0, -1);
        return u.startsWith(f);
      }
      return u === p;
    }
    return i === p;
  });
}
function kr(t, e = "en", i = {}) {
  if (typeof t != "number" || isNaN(t) || t === 0)
    return "0 " + (i["unit-b"] || "B");
  const u = 1024, p = [
    i["unit-b"] || "B",
    i["unit-kb"] || "KB",
    i["unit-mb"] || "MB",
    i["unit-gb"] || "GB"
  ], f = Math.floor(Math.log(t) / Math.log(u)), s = Math.min(f, p.length - 1), l = t / Math.pow(u, s);
  return new Intl.NumberFormat(e, {
    maximumFractionDigits: 1,
    minimumFractionDigits: 0
  }).format(l) + " " + p[s];
}
(function() {
  const t = "data-ln-upload", e = "lnUpload", i = "file", u = "file_ids[]";
  if (window[e] !== void 0) return;
  const p = {
    "data-ln-upload": { prop: "uploadUrl", read: V, type: "string", fallback: "", description: "Endpoint URL for file uploads" },
    "data-ln-upload-accept": { type: "string", description: "Comma-separated list of allowed file extensions or MIME types" },
    "data-ln-upload-delete": { prop: "deleteUrlPattern", read: V, type: "string", fallback: "", description: "Endpoint URL pattern for deleting uploaded files" },
    "data-ln-upload-max-size": { prop: "maxSize", read: Bt, type: "integer", fallback: 0, min: 0, description: "Maximum allowed file size in bytes (0 for unlimited)" },
    "data-ln-upload-max-files": { prop: "maxFiles", read: Bt, type: "integer", fallback: 0, min: 0, description: "Maximum number of files allowed in upload queue (0 for unlimited)" },
    "data-ln-upload-file-field": { prop: "fileFieldName", read: V, type: "string", fallback: i, description: "Form data field name used for file payloads" },
    "data-ln-upload-ids-field": { prop: "idsFieldName", read: V, type: "string", fallback: u, description: "Form field name for submitting uploaded file IDs" },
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
  }, f = Y(p);
  function s(o, m, b) {
    return kr(o, m, b);
  }
  function l() {
    const o = document.querySelector('meta[name="csrf-token"]');
    return o ? o.getAttribute("content") : "";
  }
  function a(o) {
    this.dom = o, X(this, o, f), this.dict = Ge(o, "data-ln-upload-dict"), this.locale = tt(o), this.zone = o.querySelector("[data-ln-upload-zone]") || o, this.list = o.querySelector("[data-ln-upload-list]"), this.input = o.querySelector('input[type="file"]'), this.input || console.warn('[ln-upload] Missing <input type="file"> in container:', o);
    const m = o.getAttribute("data-ln-upload-accept") || (this.input ? this.input.getAttribute("accept") : "");
    return this.allowedExts = Cr(m), this.uploadedFiles = /* @__PURE__ */ new Map(), this.fileIdCounter = 0, this._dragDepth = 0, this._hydrate(), this._bindEvents(), this;
  }
  a.prototype._hydrate = function() {
    const o = this;
    if (!this.list) return;
    const m = this.list.querySelectorAll("[data-ln-upload-item]");
    for (let _ = 0; _ < m.length; _++) {
      const g = m[_], c = g.getAttribute("data-ln-upload-id"), r = "file-" + ++o.fileIdCounter;
      g.setAttribute("data-ln-upload-local-id", r);
      const n = g.querySelector('[data-ln-field="name"]'), y = g.querySelector('[data-ln-field="sizeText"]'), w = g.getAttribute("data-ln-upload-size"), S = w ? parseInt(w, 10) : null;
      o.uploadedFiles.set(r, {
        serverId: c || null,
        name: n ? n.textContent.trim() : "",
        size: S !== null && !isNaN(S) ? S : y ? y.textContent.trim() : ""
      });
    }
    const b = this.dom.querySelectorAll('input[type="hidden"]');
    for (let _ = 0; _ < b.length; _++) {
      const g = b[_];
      if (g.name === o.idsFieldName && g.value && !Array.from(o.uploadedFiles.values()).some(function(r) {
        return String(r.serverId) === String(g.value);
      })) {
        const r = "file-" + ++o.fileIdCounter;
        o.uploadedFiles.set(r, {
          serverId: g.value,
          name: "",
          size: ""
        });
      }
    }
    this._syncHiddenInputs();
  }, a.prototype._syncHiddenInputs = function() {
    const o = this, m = this.dom.querySelectorAll('input[type="hidden"]');
    for (let b = 0; b < m.length; b++)
      m[b].name === o.idsFieldName && m[b].remove();
    for (const [, b] of this.uploadedFiles)
      if (b.serverId) {
        const _ = document.createElement("input");
        _.type = "hidden", _.name = o.idsFieldName, _.value = b.serverId, o.dom.appendChild(_);
      }
  }, a.prototype._bindEvents = function() {
    const o = this;
    this._onZoneClick = function(m) {
      o.zone === o.dom && m.target.closest("[data-ln-upload-list], [data-ln-upload-action], input, button, a") || o.input && m.target !== o.input && o.input.click();
    }, this._onInputChange = function() {
      o.input && o.input.files && (o.upload(o.input.files), o.input.value = "");
    }, this._onDragEnter = function(m) {
      m.preventDefault(), m.stopPropagation(), o._dragDepth++, o.zone.setAttribute("data-ln-upload-state", "dragover");
    }, this._onDragOver = function(m) {
      m.preventDefault(), m.stopPropagation(), o.zone.setAttribute("data-ln-upload-state", "dragover");
    }, this._onDragLeave = function(m) {
      m.preventDefault(), m.stopPropagation(), o._dragDepth--, o._dragDepth <= 0 && (o._dragDepth = 0, o.zone.removeAttribute("data-ln-upload-state"));
    }, this._onDrop = function(m) {
      m.preventDefault(), m.stopPropagation(), o._dragDepth = 0, o.zone.removeAttribute("data-ln-upload-state"), m.dataTransfer && m.dataTransfer.files && o.upload(m.dataTransfer.files);
    }, this._onListClick = function(m) {
      const b = m.target.closest('[data-ln-upload-action="remove"]');
      if (!b || !o.list || !o.list.contains(b) || b.disabled) return;
      const _ = b.closest("[data-ln-upload-item]");
      if (_) {
        const g = _.getAttribute("data-ln-upload-local-id");
        g && o.remove(g);
      }
    }, this._onRequestUpload = function(m) {
      m.detail && m.detail.files && o.upload(m.detail.files);
    }, this._onRequestRemove = function(m) {
      if (m.detail) {
        const b = m.detail.localId !== void 0 ? m.detail.localId : m.detail.serverId;
        b !== void 0 && o.remove(b);
      }
    }, this._onRequestClear = function() {
      o.clear();
    }, this.zone.addEventListener("click", this._onZoneClick), this.input && this.input.addEventListener("change", this._onInputChange), this.zone.addEventListener("dragenter", this._onDragEnter), this.zone.addEventListener("dragover", this._onDragOver), this.zone.addEventListener("dragleave", this._onDragLeave), this.zone.addEventListener("drop", this._onDrop), this.list && this.list.addEventListener("click", this._onListClick), this.dom.addEventListener("ln-upload:request-upload", this._onRequestUpload), this.dom.addEventListener("ln-upload:request-remove", this._onRequestRemove), this.dom.addEventListener("ln-upload:request-clear", this._onRequestClear);
  }, a.prototype.upload = function(o) {
    const m = this, b = Array.from(o);
    for (let _ = 0; _ < b.length; _++) {
      const g = b[_];
      if (m.maxFiles > 0 && m.uploadedFiles.size >= m.maxFiles) {
        x(m.dom, "ln-upload:invalid", {
          file: g,
          reason: "max-files"
        });
        continue;
      }
      if (!Tr(g, m.allowedExts)) {
        x(m.dom, "ln-upload:invalid", {
          file: g,
          reason: "accept"
        });
        continue;
      }
      if (m.maxSize > 0 && g.size > m.maxSize) {
        x(m.dom, "ln-upload:invalid", {
          file: g,
          reason: "max-size"
        });
        continue;
      }
      U(m.dom, "ln-upload:before-upload", { file: g }).defaultPrevented || m._uploadSingleFile(g);
    }
  }, a.prototype._uploadSingleFile = function(o) {
    const m = this, b = "file-" + ++m.fileIdCounter, _ = Si(o.name);
    let g = null;
    if (this.list) {
      const w = it(this.dom, "ln-upload-item", "ln-upload");
      if (w && (g = w.firstElementChild, g)) {
        g.setAttribute("data-ln-upload-item", ""), g.setAttribute("data-ln-upload-local-id", b), g.setAttribute("data-ln-upload-ext", _), g.setAttribute("data-ln-upload-state", "uploading"), dt(g, {
          name: o.name,
          sizeText: "0%",
          removeLabel: m.dict.remove || "Remove",
          uploading: !0,
          error: !1,
          deleting: !1
        });
        const S = g.querySelector('[data-ln-upload-action="remove"]');
        S && (S.disabled = !0);
        const d = g.querySelector("[data-ln-progress]");
        d && d.setAttribute("data-ln-progress", "0"), m.list.appendChild(g);
      }
    }
    const c = new FormData();
    c.append(m.fileFieldName, o);
    const r = this.dom.querySelectorAll("input, select, textarea");
    for (let w = 0; w < r.length; w++) {
      const S = r[w];
      !S.name || S.name === m.idsFieldName || S.type === "file" || (S.type === "checkbox" || S.type === "radio") && !S.checked || c.append(S.name, S.value);
    }
    const n = new XMLHttpRequest();
    m.uploadedFiles.set(b, {
      serverId: null,
      name: o.name,
      size: o.size,
      xhr: n
    }), n.upload.addEventListener("progress", function(w) {
      if (w.lengthComputable) {
        const S = Math.round(w.loaded / w.total * 100);
        if (g) {
          const d = g.querySelector("[data-ln-progress]");
          d && d.setAttribute("data-ln-progress", String(S)), dt(g, { sizeText: S + "%" });
        }
        x(m.dom, "ln-upload:progress", {
          localId: b,
          file: o,
          percent: S,
          loaded: w.loaded,
          total: w.total
        });
      }
    }), n.addEventListener("load", function() {
      const w = m.uploadedFiles.get(b);
      if (w && delete w.xhr, n.status >= 200 && n.status < 300) {
        let S;
        try {
          S = JSON.parse(n.responseText);
        } catch (v) {
          y(m.dict.error || "Error", n.status, v);
          return;
        }
        const d = S.id || S.serverId;
        if (g) {
          g.removeAttribute("data-ln-upload-state"), d && g.setAttribute("data-ln-upload-id", String(d)), dt(g, {
            sizeText: s(S.size || o.size, m.locale, m.dict),
            uploading: !1
          });
          const v = g.querySelector('[data-ln-upload-action="remove"]');
          v && (v.disabled = !1);
        }
        w && (w.serverId = d, w.size = S.size || o.size, w.name = S.name || o.name), m._syncHiddenInputs(), x(m.dom, "ln-upload:uploaded", {
          localId: b,
          serverId: d,
          name: S.name || o.name,
          size: S.size || o.size,
          response: S
        });
      } else {
        let S = "";
        try {
          S = JSON.parse(n.responseText).message || "";
        } catch {
        }
        y(S, n.status, null);
      }
    }), n.addEventListener("error", function() {
      const w = m.uploadedFiles.get(b);
      w && delete w.xhr, y("", 0, null);
    });
    function y(w, S, d) {
      if (g) {
        g.setAttribute("data-ln-upload-state", "error"), dt(g, {
          sizeText: m.dict.error || "Error",
          uploading: !1,
          error: !0
        });
        const v = g.querySelector('[data-ln-upload-action="remove"]');
        v && (v.disabled = !1);
      }
      x(m.dom, "ln-upload:error", {
        file: o,
        message: w,
        status: S,
        error: d
      });
    }
    m.uploadUrl ? (n.open("POST", m.uploadUrl), n.setRequestHeader("X-CSRF-TOKEN", l()), n.setRequestHeader("X-Requested-With", "XMLHttpRequest"), n.setRequestHeader("Accept", "application/json"), n.send(c)) : console.warn("[ln-upload] No upload URL configured (missing data-ln-upload)");
  }, a.prototype.remove = function(o) {
    const m = this;
    let b = null, _ = null;
    if (m.uploadedFiles.has(o))
      b = o, _ = m.uploadedFiles.get(o);
    else
      for (const [n, y] of m.uploadedFiles)
        if (String(y.serverId) === String(o)) {
          b = n, _ = y;
          break;
        }
    if (!b || !_ || U(m.dom, "ln-upload:before-remove", {
      localId: b,
      serverId: _.serverId
    }).defaultPrevented) return;
    const c = m.list ? m.list.querySelector('[data-ln-upload-local-id="' + b + '"]') : null;
    if (_.xhr && typeof _.xhr.abort == "function" && _.xhr.abort(), !_.serverId) {
      c && c.remove(), m.uploadedFiles.delete(b), m._syncHiddenInputs(), x(m.dom, "ln-upload:removed", { localId: b, serverId: null });
      return;
    }
    let r = null;
    if (m.deleteUrlPattern ? r = m.deleteUrlPattern.replace("{id}", encodeURIComponent(_.serverId)) : m.uploadUrl && m.uploadUrl.includes("{id}") && (r = m.uploadUrl.replace("{id}", encodeURIComponent(_.serverId))), !r) {
      c && c.remove(), m.uploadedFiles.delete(b), m._syncHiddenInputs(), x(m.dom, "ln-upload:removed", { localId: b, serverId: _.serverId });
      return;
    }
    c && (c.setAttribute("data-ln-upload-state", "deleting"), dt(c, { deleting: !0 })), fetch(r, {
      method: "DELETE",
      headers: {
        "X-CSRF-TOKEN": l(),
        "X-Requested-With": "XMLHttpRequest",
        Accept: "application/json"
      }
    }).then(function(n) {
      n.ok ? (c && c.remove(), m.uploadedFiles.delete(b), m._syncHiddenInputs(), x(m.dom, "ln-upload:removed", {
        localId: b,
        serverId: _.serverId
      })) : (c && (c.removeAttribute("data-ln-upload-state"), dt(c, { deleting: !1 })), x(m.dom, "ln-upload:error", {
        file: _,
        message: "",
        status: n.status
      }));
    }).catch(function(n) {
      c && (c.removeAttribute("data-ln-upload-state"), dt(c, { deleting: !1 })), x(m.dom, "ln-upload:error", {
        file: _,
        message: "",
        status: 0,
        error: n
      });
    });
  }, a.prototype.clear = function() {
    const o = this;
    if (!U(o.dom, "ln-upload:before-clear", {}).defaultPrevented) {
      for (const [, b] of this.uploadedFiles)
        if (b.xhr && typeof b.xhr.abort == "function" && b.xhr.abort(), b.serverId) {
          let _ = null;
          o.deleteUrlPattern ? _ = o.deleteUrlPattern.replace("{id}", encodeURIComponent(b.serverId)) : o.uploadUrl && o.uploadUrl.includes("{id}") && (_ = o.uploadUrl.replace("{id}", encodeURIComponent(b.serverId))), _ && fetch(_, {
            method: "DELETE",
            headers: {
              "X-CSRF-TOKEN": l(),
              "X-Requested-With": "XMLHttpRequest",
              Accept: "application/json"
            }
          }).catch(function() {
          });
        }
      o.uploadedFiles.clear(), o.list && (o.list.innerHTML = ""), o._syncHiddenInputs(), x(o.dom, "ln-upload:cleared", {});
    }
  }, a.prototype.getFileIds = function() {
    return Array.from(this.uploadedFiles.values()).map(function(o) {
      return o.serverId;
    }).filter(Boolean);
  }, a.prototype.getFiles = function() {
    return Array.from(this.uploadedFiles.values()).map(function(o) {
      return {
        serverId: o.serverId,
        name: o.name,
        size: o.size
      };
    });
  }, a.prototype.destroy = function() {
    if (this.dom[e]) {
      for (const [, o] of this.uploadedFiles)
        o.xhr && typeof o.xhr.abort == "function" && o.xhr.abort();
      this.zone.removeEventListener("click", this._onZoneClick), this.input && this.input.removeEventListener("change", this._onInputChange), this.zone.removeEventListener("dragenter", this._onDragEnter), this.zone.removeEventListener("dragover", this._onDragOver), this.zone.removeEventListener("dragleave", this._onDragLeave), this.zone.removeEventListener("drop", this._onDrop), this.list && this.list.removeEventListener("click", this._onListClick), this.dom.removeEventListener("ln-upload:request-upload", this._onRequestUpload), this.dom.removeEventListener("ln-upload:request-remove", this._onRequestRemove), this.dom.removeEventListener("ln-upload:request-clear", this._onRequestClear), this.uploadedFiles.clear(), this.dict = {}, delete this.dom[e];
    }
  }, P(t, e, a, "ln-upload", {
    attributes: p
  });
})();
function Ci(t, e) {
  if (t.length !== 1) return t;
  const i = t.charCodeAt(0);
  if (i >= 65 && i <= 90) {
    const u = ((i - 65 + e) % 26 + 26) % 26;
    return String.fromCharCode(65 + u);
  }
  if (i >= 97 && i <= 122) {
    const u = ((i - 97 + e) % 26 + 26) % 26;
    return String.fromCharCode(97 + u);
  }
  if (i >= 48 && i <= 57) {
    const u = ((i - 48 + e) % 10 + 10) % 10;
    return String.fromCharCode(48 + u);
  }
  return t;
}
function Ti(t) {
  if (t == null || t === "") return "";
  const e = String(t);
  if (typeof TextEncoder < "u" && typeof btoa < "u") {
    const i = new TextEncoder().encode(e);
    let u = "";
    const p = i.length;
    for (let f = 0; f < p; f++)
      u += String.fromCharCode(i[f]);
    return btoa(u);
  }
  return typeof Buffer < "u" ? Buffer.from(e, "utf-8").toString("base64") : "";
}
function ki(t) {
  if (t == null || t === "") return "";
  try {
    const e = String(t).trim();
    if (typeof atob < "u" && typeof TextDecoder < "u") {
      const i = atob(e), u = new Uint8Array(i.length);
      for (let p = 0; p < i.length; p++)
        u[p] = i.charCodeAt(p);
      return new TextDecoder().decode(u);
    }
    if (typeof Buffer < "u")
      return Buffer.from(e, "base64").toString("utf-8");
  } catch {
    return t;
  }
  return t;
}
function Li(t, e) {
  const i = String(e || "ln-ashlar");
  let u;
  typeof TextEncoder < "u" ? u = new TextEncoder().encode(i) : typeof Buffer < "u" ? u = Buffer.from(i, "utf-8") : u = [108, 110];
  const p = u.length || 1, f = new Uint8Array(t.length);
  for (let s = 0; s < t.length; s++)
    f[s] = t[s] ^ u[s % p];
  return f;
}
function xi(t, e = "ln-ashlar") {
  if (t == null || t === "") return "";
  const i = String(t);
  let u;
  if (typeof TextEncoder < "u")
    u = new TextEncoder().encode(i);
  else if (typeof Buffer < "u")
    u = Buffer.from(i, "utf-8");
  else
    return "";
  const p = Li(u, e);
  let f = "";
  for (let s = 0; s < p.length; s++)
    f += String.fromCharCode(p[s]);
  return typeof btoa < "u" ? btoa(f) : typeof Buffer < "u" ? Buffer.from(p).toString("base64") : "";
}
function Ii(t, e = "ln-ashlar") {
  if (t == null || t === "") return "";
  try {
    const i = String(t).trim();
    let u = "";
    if (typeof atob < "u")
      u = atob(i);
    else if (typeof Buffer < "u")
      u = Buffer.from(i, "base64").toString("binary");
    else
      return t;
    const p = new Uint8Array(u.length);
    for (let s = 0; s < u.length; s++)
      p[s] = u.charCodeAt(s);
    const f = Li(p, e);
    if (typeof TextDecoder < "u")
      return new TextDecoder().decode(f);
    if (typeof Buffer < "u")
      return Buffer.from(f).toString("utf-8");
  } catch {
    return t;
  }
  return t;
}
function qi(t) {
  if (typeof t == "number" || typeof t == "string" && /^-?\d+$/.test(String(t).trim()))
    return { codec: "rot", shift: Number(t) || 13, key: "ln-ashlar" };
  if (t && typeof t == "object") {
    const e = (t.codec || (t.key ? "xor" : "rot")).toLowerCase().trim(), i = e === "xor" || e === "base64" ? e : "rot", u = Number(t.shift) || 13, p = t.key || "ln-ashlar";
    return { codec: i, shift: u, key: p };
  }
  return { codec: "rot", shift: 13, key: "ln-ashlar" };
}
function Lr(t, e = 13) {
  if (t == null || (typeof t != "string" && (t = String(t)), t.length === 0)) return "";
  const i = qi(e);
  return i.codec === "base64" ? Ti(t) : i.codec === "xor" ? xi(t, i.key) : t.replace(/[a-zA-Z0-9]/g, (u) => Ci(u, i.shift));
}
function Ce(t, e = 13) {
  if (t == null || (typeof t != "string" && (t = String(t)), t.length === 0)) return "";
  const i = qi(e);
  return i.codec === "base64" ? ki(t) : i.codec === "xor" ? Ii(t, i.key) : t.replace(/[a-zA-Z0-9]/g, (u) => Ci(u, -i.shift));
}
(function() {
  const t = "data-ln-obfuscator", e = "lnObfuscator";
  if (window[e] !== void 0) return;
  function i(s) {
    const l = s[e];
    l && l.deobfuscate();
  }
  const u = {
    "data-ln-obfuscator": { type: "enum", values: ["rot13", "base64", "xor"], fallback: "rot13", effect: i, description: "Codec used to deobfuscate text or links" },
    "data-ln-obfuscator-codec": { type: "enum", values: ["rot13", "base64", "xor"], fallback: "rot13", effect: i, description: "Explicit codec override attribute" },
    "data-ln-obfuscator-key": { type: "string", effect: i, description: "Encryption or masking key for XOR codec" }
  };
  function p(s) {
    return s[e] ? s[e] : (s[e] = this, this.dom = s, this._originalTextNodes = null, this._originalHref = null, this.deobfuscate(), this);
  }
  p.prototype.deobfuscate = function() {
    const s = !!(this.dom.matches && (this.dom.matches("a") || this.dom.matches("area")));
    if (this._originalHref === null && s && this.dom.hasAttribute("href") && (this._originalHref = this.dom.getAttribute("href")), (!this._originalTextNodes || this._originalTextNodes.length === 0 || this._originalTextNodes.some((n) => !this.dom.contains(n.node))) && (this._originalTextNodes = [], typeof document < "u" && document.createTreeWalker)) {
      const n = document.createTreeWalker(this.dom, NodeFilter.SHOW_TEXT, {
        acceptNode: function(y) {
          return y.parentElement && y.parentElement.hasAttribute("data-ln-external-links-hint") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        }
      });
      for (; n.nextNode(); )
        this._originalTextNodes.push({
          node: n.currentNode,
          raw: n.currentNode.nodeValue
        });
    }
    const a = this.dom.getAttribute(t), o = parseInt(a, 10), m = isNaN(o) ? 13 : o, b = (this.dom.getAttribute("data-ln-obfuscator-codec") || "").toLowerCase().trim(), _ = this.dom.getAttribute("data-ln-obfuscator-key");
    let g = "rot";
    b === "xor" || b === "base64" ? g = b : _ && (g = "xor");
    const c = _ || "ln-ashlar", r = { codec: g, shift: m, key: c };
    if (this._originalTextNodes)
      for (let n = 0; n < this._originalTextNodes.length; n++) {
        const y = this._originalTextNodes[n];
        y.node && y.raw && y.raw.length > 0 && (y.node.nodeValue = Ce(y.raw, r));
      }
    if (s && this._originalHref) {
      const n = Ce(this._originalHref, r);
      this.dom.setAttribute("href", n);
    }
    x(this.dom, "ln-obfuscator:deobfuscated", {
      target: this.dom,
      codec: g,
      shift: m,
      key: g === "xor" ? c : null
    });
  }, p.prototype.destroy = function() {
    if (this.dom[e]) {
      if (this._originalTextNodes)
        for (let s = 0; s < this._originalTextNodes.length; s++) {
          const l = this._originalTextNodes[s];
          l.node && l.raw && (l.node.nodeValue = l.raw);
        }
      this._originalHref !== null && this.dom.setAttribute("href", this._originalHref), delete this.dom[e];
    }
  };
  const f = P(t, e, p, "ln-obfuscator", {
    attributes: u
  });
  f.obfuscate = Lr, f.deobfuscate = Ce, f.utf8ToBase64 = Ti, f.base64ToUtf8 = ki, f.xorObfuscate = xi, f.xorDeobfuscate = Ii;
})();
(function() {
  const t = "a[href], area[href]", e = "lnExternalLinks";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-external-link": { type: "enum", values: ["processed"], description: "Marker indicating link was identified and processed as external" },
    "data-ln-external-links-hint": { type: "marker", description: "Marks the visually hidden hint span appended inside a processed link" },
    "data-ln-external-links-label": { type: "string", fallback: "(opens in new tab)", description: "Text of the screen reader hint, for pages that are not in English. Set on the html element for the whole page, or on any ancestor for one part of it; the nearest one wins. Read when a link is decorated and when the page language changes." }
  };
  function u(l) {
    return l.isContentEditable ? !1 : (l.protocol === "http:" || l.protocol === "https:") && l.hostname !== window.location.hostname;
  }
  function p(l) {
    return ((l.closest("[data-ln-external-links-label]") || document.documentElement).getAttribute("data-ln-external-links-label") || "").trim() || i["data-ln-external-links-label"].fallback;
  }
  function f(l) {
    return this.dom = l, this._added = null, this.sync(), this;
  }
  f.prototype.sync = function() {
    const l = u(this.dom);
    l && !this._added ? this._decorate() : !l && this._added && this._restore();
  }, f.prototype._decorate = function() {
    const l = this.dom;
    if (l.getAttribute("data-ln-external-link") === "processed") return;
    const a = ["noopener", "noreferrer"].filter((m) => !l.relList.contains(m)), o = document.createElement("span");
    o.setAttribute("data-ln-external-links-hint", ""), o.textContent = p(l), this._added = { target: l.getAttribute("target"), rel: a, hint: o }, l.target = "_blank", l.relList.add(...a), l.appendChild(o), l.setAttribute("data-ln-external-link", "processed"), x(l, "ln-external-links:processed", {
      link: l,
      href: l.href
    });
  }, f.prototype._restore = function() {
    const l = this.dom, a = this._added;
    a && (this._added = null, a.hint.remove(), a.target === null ? l.removeAttribute("target") : l.setAttribute("target", a.target), l.relList.remove(...a.rel), l.relList.length || l.removeAttribute("rel"), l.removeAttribute("data-ln-external-link"));
  }, f.prototype.destroy = function() {
    this._restore(), delete this.dom[e];
  };
  const s = P(t, e, f, "ln-external-links", {
    attributes: i,
    onAttributeChange: function(l) {
      l[e].sync();
    }
  });
  s.process = function(l) {
    const a = l || document.body;
    s(a);
    for (const o of a.querySelectorAll(t)) o[e].sync();
  }, Ut(), document.addEventListener("ln-core:locale-change", function() {
    for (const l of document.querySelectorAll("[data-ln-external-links-hint]"))
      l.textContent = p(l.parentElement);
  }), gt(function() {
    document.body.addEventListener("click", function(l) {
      const a = l.target.closest("a, area");
      a && a.getAttribute("data-ln-external-link") === "processed" && x(a, "ln-external-links:clicked", {
        link: a,
        href: a.href,
        text: a.textContent || a.title || ""
      });
    });
  }, "ln-external-links");
})();
(function() {
  const t = "data-ln-link", e = "lnLink";
  if (window[e] !== void 0) return;
  let i = null;
  function u() {
    i = document.createElement("div"), i.className = "ln-link-status", document.body.appendChild(i);
  }
  function p(y) {
    i && (i.textContent = y, i.classList.add("ln-link-status--visible"));
  }
  function f() {
    i && i.classList.remove("ln-link-status--visible");
  }
  function s(y, w) {
    if (w.target.closest("a, button, input, select, textarea")) return;
    const S = y.querySelector("a");
    if (!S) return;
    const d = S.getAttribute("href");
    if (!d) return;
    if (w.ctrlKey || w.metaKey || w.button === 1) {
      window.open(d, "_blank", "noopener,noreferrer");
      return;
    }
    U(y, "ln-link:navigate", { target: y, href: d, link: S }).defaultPrevented || S.click();
  }
  function l(y) {
    const w = y.querySelector("a");
    if (!w) return;
    const S = w.getAttribute("href");
    S && p(S);
  }
  function a() {
    f();
  }
  function o(y) {
    y[e + "Row"] || !y.querySelector("a") || (y[e + "Row"] = !0, y._lnLinkClick = function(S) {
      s(y, S);
    }, y._lnLinkEnter = function() {
      l(y);
    }, y.addEventListener("click", y._lnLinkClick), y.addEventListener("mouseenter", y._lnLinkEnter), y.addEventListener("mouseleave", a));
  }
  function m(y) {
    y[e + "Row"] && (y._lnLinkClick && y.removeEventListener("click", y._lnLinkClick), y._lnLinkEnter && y.removeEventListener("mouseenter", y._lnLinkEnter), y.removeEventListener("mouseleave", a), delete y._lnLinkClick, delete y._lnLinkEnter, delete y[e + "Row"]);
  }
  function b(y) {
    if (!y[e + "Init"]) return;
    const w = y.tagName;
    if (w === "TABLE" || w === "TBODY") {
      const S = w === "TABLE" && y.querySelector("tbody") || y;
      for (const d of S.querySelectorAll("tr"))
        m(d);
    } else
      m(y);
    delete y[e + "Init"];
  }
  function _(y) {
    if (y[e + "Init"]) return;
    y[e + "Init"] = !0;
    const w = y.tagName;
    if (w === "TABLE" || w === "TBODY") {
      const S = w === "TABLE" && y.querySelector("tbody") || y;
      for (const d of S.querySelectorAll("tr"))
        o(d);
    } else
      o(y);
  }
  function g(y) {
    y.hasAttribute && y.hasAttribute(t) && _(y);
    const w = y.querySelectorAll ? y.querySelectorAll("[" + t + "]") : [];
    for (const S of w)
      _(S);
  }
  function c() {
    gt(function() {
      Ze({
        query: "[" + t + "]",
        onInit: function(y) {
          g(y);
        },
        onSubtreeChange: function(y, w) {
          for (let S = 0; S < w.addedNodes.length; S++) {
            const d = w.addedNodes[S];
            if (d.nodeType === 1) {
              if (d.tagName === "TR")
                o(d);
              else if (d.querySelectorAll) {
                const v = d.querySelectorAll("tr");
                for (let h = 0; h < v.length; h++)
                  o(v[h]);
              }
            }
          }
        }
      }), ee([t], function(y) {
        y.hasAttribute && y.hasAttribute(t) ? g(y) : b(y);
      });
    }, "ln-link");
  }
  function r(y) {
    g(y);
  }
  window[e] = { init: r, destroy: b };
  function n() {
    u(), c(), r(document.body);
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", n) : n();
})();
(function() {
  const t = "data-ln-scroll", e = "lnScroll";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-scroll": { effect: null, type: "string", description: "Target element ID or CSS selector to scroll into view" },
    "data-ln-scroll-behavior": { effect: null, type: "enum", values: ["smooth", "auto"], fallback: "smooth", description: "Scroll animation behavior transition" },
    "data-ln-scroll-block": { effect: null, type: "enum", values: ["start", "center", "end", "nearest"], fallback: "start", description: "Vertical alignment positioning of scrolled target" },
    "data-ln-scroll-set": { effect: null, type: "string", description: "Optional state attribute assignment on target after scroll (e.g. data-ln-toggle=open)" },
    "data-ln-scroll-focus": { effect: null, type: "string", description: 'CSS selector of element to focus after scroll, or "false" to disable' },
    "data-ln-scroll-delay": { effect: null, type: "integer", fallback: 450, min: 0, description: "Delay in milliseconds before shifting keyboard focus" },
    "data-ln-scroll-update-hash": { effect: null, type: "boolean", fallback: !1, description: "Whether to update URL hash with target ID" }
  };
  function u(p) {
    if (p[e]) return p[e];
    if (!(!p || p.tagName !== "A" && p.tagName !== "BUTTON"))
      return p[e] = this, this.dom = p, this._handleClick = this._handleClick.bind(this), this.dom.addEventListener("click", this._handleClick), this;
  }
  u.prototype._handleClick = function(p) {
    if (this.dom.tagName === "A" && (p.ctrlKey || p.metaKey || p.shiftKey || p.altKey || p.button !== 0))
      return;
    let f = (this.dom.getAttribute("data-ln-scroll") || "").trim();
    if (f || (f = (this.dom.getAttribute("href") || "").trim()), !f || f === "#")
      return;
    !f.startsWith("#") && !f.startsWith(".") && !f.startsWith("[") && (f = "#" + f);
    let s = null;
    try {
      s = document.querySelector(f);
    } catch {
      const c = f.replace(/^#/, "");
      s = document.getElementById(c);
    }
    if (!s) return;
    p.preventDefault();
    const l = this.dom.getAttribute("data-ln-scroll-set");
    if (l) {
      const g = l.indexOf(":");
      if (g !== -1) {
        const c = l.slice(0, g).trim(), r = l.slice(g + 1).trim();
        try {
          const n = document.querySelector(c);
          n && (n.value = r, n.dispatchEvent(new Event("input", { bubbles: !0 })), n.dispatchEvent(new Event("change", { bubbles: !0 })));
        } catch {
        }
      }
    }
    if (U(this.dom, "ln-scroll:before-scroll", {
      target: s,
      link: this.dom,
      href: f
    }).defaultPrevented) return;
    const o = this.dom.getAttribute("data-ln-scroll-behavior") || "smooth", m = this.dom.getAttribute("data-ln-scroll-block") || "start";
    if (s.scrollIntoView({ behavior: o, block: m }), Et(this.dom, "data-ln-scroll-update-hash", !1))
      try {
        window.history && window.history.pushState && window.history.pushState(null, "", f);
      } catch {
      }
    const _ = this.dom.getAttribute("data-ln-scroll-focus");
    if (_ !== "false" && _ !== "0") {
      const g = parseInt(this.dom.getAttribute("data-ln-scroll-delay"), 10), c = isNaN(g) ? 450 : g;
      window.setTimeout(function() {
        let r = null;
        if (_ && _ !== "true" && _ !== "1")
          try {
            r = document.querySelector(_);
          } catch {
          }
        r || (r = s.querySelector('input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])')), !r && s.getAttribute("tabindex") !== null && (r = s), r && typeof r.focus == "function" && r.focus({ preventScroll: !0 });
      }, c);
    }
    x(this.dom, "ln-scroll:scrolled", {
      target: s,
      link: this.dom,
      href: f
    });
  }, u.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("click", this._handleClick), delete this.dom[e]);
  }, P(t, e, u, "ln-scroll", {
    attributes: i
  });
})();
function xr(t) {
  if (!t.length) return "";
  const e = t[t.length - 1];
  if (e.fullyVisible) return e.id;
  for (let i = t.length - 1; i >= 0; i--)
    if (t[i].inZone) return t[i].id;
  return "";
}
function Ir(t) {
  if (!t || t.charAt(0) !== "#" || t.length < 2) return "";
  try {
    return decodeURIComponent(t.slice(1));
  } catch {
    return t.slice(1);
  }
}
(function() {
  const t = "data-ln-scrollspy", e = "lnScrollspy", i = "location";
  if (window[e] !== void 0) return;
  const u = {
    "data-ln-scrollspy": { effect: l, type: "string", description: "Control state: id of the active section. Written by the component as sections scroll past; write an id to activate its link, empty for none." }
  }, p = "0px 0px -60% 0px";
  function f(a) {
    this.dom = a, this._links = /* @__PURE__ */ new Map(), this._geometry = /* @__PURE__ */ new Map(), this._sections = [], this._committed = a.getAttribute(t) || "";
    const o = a.querySelectorAll('a[href^="#"]');
    for (let b = 0; b < o.length; b++) {
      const _ = Ir(o[b].getAttribute("href")), g = _ ? document.getElementById(_) : null;
      g && (this._links.has(_) || (this._links.set(_, []), this._sections.push(g), this._geometry.set(_, { inZone: !1, fullyVisible: !1 })), this._links.get(_).push(o[b]));
    }
    if (this._sections.sort(function(b, _) {
      return b.compareDocumentPosition(_) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    }), s(this, this._committed, !0), !this._sections.length) return this;
    const m = this;
    this._zone = new IntersectionObserver(function(b) {
      for (let _ = 0; _ < b.length; _++)
        m._geometry.get(b[_].target.id).inZone = b[_].isIntersecting;
      m._update();
    }, { rootMargin: p, threshold: 0 }), this._end = new IntersectionObserver(function(b) {
      for (let _ = 0; _ < b.length; _++)
        m._geometry.get(b[_].target.id).fullyVisible = b[_].intersectionRatio >= 0.98;
      m._update();
    }, { threshold: [0.98, 1] });
    for (let b = 0; b < this._sections.length; b++) this._zone.observe(this._sections[b]);
    return this._end.observe(this._sections[this._sections.length - 1]), this;
  }
  f.prototype._update = function() {
    const a = this, o = xr(this._sections.map(function(m) {
      const b = a._geometry.get(m.id);
      return { id: m.id, inZone: b.inZone, fullyVisible: b.fullyVisible };
    }));
    o !== (this.dom.getAttribute(t) || "") && this.dom.setAttribute(t, o);
  }, f.prototype.destroy = function() {
    this.dom[e] && (this._zone && this._zone.disconnect(), this._end && this._end.disconnect(), s(this, this._committed, !1), delete this.dom[e]);
  };
  function s(a, o, m) {
    const b = o ? a._links.get(o) : null;
    if (b)
      for (let _ = 0; _ < b.length; _++)
        m ? b[_].setAttribute("aria-current", i) : b[_].removeAttribute("aria-current");
  }
  function l(a) {
    const o = a[e];
    if (!o) return;
    const m = o._committed, b = a.getAttribute(t) || "";
    if (b === m) return;
    if (U(a, "ln-scrollspy:before-change", { from: m, to: b }).defaultPrevented) {
      a.setAttribute(t, m);
      return;
    }
    s(o, m, !1), s(o, b, !0), o._committed = b;
    const g = b ? o._links.get(b) : null;
    x(a, "ln-scrollspy:change", { from: m, to: b, link: g ? g[0] : null });
  }
  P(t, e, f, "ln-scrollspy", {
    attributes: u
  });
})();
function qr(t) {
  const e = Math.min(1, Math.max(0, t));
  return 1 - Math.pow(1 - e, 3);
}
function Rr(t, e, i, u) {
  const f = t != null && String(t).trim() !== "" ? String(t).trim() : en(String(e || ""), i, u);
  if (!/^-?\d+(\.\d+)?$/.test(f)) return null;
  const s = f.indexOf(".");
  return {
    value: parseFloat(f),
    decimals: s === -1 ? 0 : f.length - s - 1
  };
}
function Dr(t, e, i) {
  const u = Math.pow(10, i);
  return Math.round(t * qr(e) * u) / u;
}
(function() {
  const t = "data-ln-count", e = "lnCount";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-count": { effect: c, type: "enum", values: ["idle", "done"], fallback: "idle", description: "Control state: idle (armed, counts up when it enters the viewport) or done (final value shown). Write idle to re-arm." },
    "data-ln-count-duration": { prop: "duration", type: "integer", fallback: 1600, min: 0, description: "Count-up duration in milliseconds" }
  }, u = Y(i), p = /* @__PURE__ */ new Set();
  let f = null;
  function s(r) {
    for (let n = 0; n < r.length; n++) {
      const y = r[n];
      if (!y.isIntersecting) continue;
      const w = y.target[e];
      a(w, y.target), w && w._run();
    }
  }
  function l(r) {
    f || (f = new IntersectionObserver(s, { threshold: 0.4 })), p.add(r), f.observe(r.dom);
  }
  function a(r, n) {
    r && p.delete(r), f && f.unobserve(n), f && p.size === 0 && (f.disconnect(), f = null);
  }
  function o(r) {
    return r.getAttribute(t) === "done" ? "done" : "idle";
  }
  const m = /* @__PURE__ */ new Set();
  let b = !1;
  function _() {
    Ut(), !b && (b = !0, document.addEventListener("ln-core:locale-change", function() {
      m.forEach(function(r) {
        r._onLocaleChange();
      });
    }));
  }
  function g(r) {
    return this.dom = r, X(this, r, u), this.isRunning = !1, this._frame = 0, this._authored = r.textContent, this._parsed = this._target(), this._committed = o(r), m.add(this), _(), this._committed === "idle" && this._arm(), this;
  }
  g.prototype._target = function() {
    const r = this.dom.getAttribute("value") || this.dom.getAttribute("data-ln-value"), n = Jt(tt(this.dom));
    return Rr(r, this._authored, n.groupSep, n.decimalSep);
  }, g.prototype._onLocaleChange = function() {
    const r = this._target() || this._parsed;
    if (!r) return;
    this._parsed = r;
    const n = rt(r.value, tt(this.dom), { maxDecimals: r.decimals });
    this._authored = n, this.isRunning || (this.dom.textContent = n);
  }, g.prototype._arm = function() {
    if (!this.isRunning) {
      this._authored = this.dom.textContent;
      const r = this._target();
      r && (this._parsed = r);
    }
    l(this);
  }, g.prototype._run = function() {
    const r = this.dom, n = this._target() || this._parsed;
    if (!n) {
      r.setAttribute(t, "done");
      return;
    }
    if (this._parsed = n, U(r, "ln-count:before-start", { value: n.value }).defaultPrevented || Yt() || !(this.duration > 0)) {
      r.setAttribute(t, "done");
      return;
    }
    const w = this, S = this.duration, d = performance.now();
    this.isRunning = !0, x(r, "ln-count:start", { value: n.value });
    function v(h) {
      if (!document.body.contains(r)) {
        w.isRunning = !1, w._frame = 0;
        return;
      }
      const E = (h - d) / S;
      if (E >= 1) {
        w._frame = 0, r.setAttribute(t, "done");
        return;
      }
      r.textContent = rt(Dr(n.value, E, n.decimals), tt(r), { maxDecimals: n.decimals }), w._frame = requestAnimationFrame(v);
    }
    this._frame = requestAnimationFrame(v);
  }, g.prototype._stop = function() {
    this._frame && cancelAnimationFrame(this._frame), this._frame = 0, this.isRunning && (this.dom.textContent = this._authored), this.isRunning = !1;
  }, g.prototype.destroy = function() {
    this.dom[e] && (m.delete(this), this._stop(), a(this, this.dom), delete this.dom[e]);
  };
  function c(r) {
    const n = r[e];
    if (!n) return;
    const y = o(r);
    if (y === n._committed) return;
    if (n._committed = y, y === "idle") {
      n._arm();
      return;
    }
    a(n, r), n._stop(), r.textContent = n._authored;
    const w = n._target();
    x(r, "ln-count:done", { value: w ? w.value : null });
  }
  P(t, e, g, "ln-count", {
    attributes: i
  });
})();
function Or(t, e, i) {
  return e <= 0 || t < i ? "shown" : "idle";
}
function Nr(t, e, i) {
  return Math.min(Math.max(0, t) * e, i);
}
(function() {
  const t = "data-ln-reveal", e = "lnReveal";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-reveal": { effect: c, type: "enum", values: ["idle", "shown"], fallback: "shown", description: "Control state. Bare: decided on load (visible content stays visible, content below the viewport is armed). idle: hidden, plays the entrance when it scrolls into view. shown: visible." }
  }, u = 700, p = "cubic-bezier(0.2, 0.7, 0.2, 1)", f = 90, s = 450, l = [
    { opacity: 0, translate: "0 1.5rem" },
    { opacity: 1, translate: "0 0" }
  ], a = /* @__PURE__ */ new Set();
  let o = null;
  function m(r) {
    let n = 0;
    for (let y = 0; y < r.length; y++) {
      const w = r[y], S = w.target[e];
      if (S) {
        if (S._committed === "auto") {
          const d = w.boundingClientRect, v = Or(d.top, d.bottom, window.innerHeight);
          v === "shown" && _(S), S._quiet = v === "shown", w.target.setAttribute(t, v);
          continue;
        }
        w.isIntersecting && (S._delay = Nr(n++, f, s), w.target.setAttribute(t, "shown"));
      }
    }
  }
  function b(r) {
    o || (o = new IntersectionObserver(m, { rootMargin: "0px 0px -8% 0px", threshold: 0 })), a.add(r), o.observe(r.dom);
  }
  function _(r) {
    a.delete(r) && (o && o.unobserve(r.dom), o && a.size === 0 && (o.disconnect(), o = null));
  }
  function g(r) {
    this.dom = r, this._animation = null, this._delay = 0, this._quiet = !1;
    const n = r.getAttribute(t);
    return this._committed = n === "idle" || n === "shown" ? n : "auto", Yt() && this._committed !== "shown" ? (this._committed = "shown", r.setAttribute(t, "shown"), this) : (this._committed !== "shown" && b(this), this);
  }
  g.prototype._play = function() {
    if (this._animation && this._animation.cancel(), typeof this.dom.animate != "function" || Yt()) return;
    const r = this;
    this._animation = this.dom.animate(l, {
      duration: u,
      delay: this._delay,
      easing: p,
      fill: "backwards"
    }), this._animation.onfinish = function() {
      r._animation = null;
    };
  }, g.prototype.destroy = function() {
    this.dom[e] && (_(this), this._animation && this._animation.cancel(), this._animation = null, delete this.dom[e]);
  };
  function c(r) {
    const n = r[e];
    if (!n) return;
    const y = r.getAttribute(t) === "idle" ? "idle" : "shown";
    if (y === n._committed) return;
    if (y === "idle") {
      n._animation && n._animation.cancel(), n._animation = null, n._committed = "idle", b(n);
      return;
    }
    if (n._quiet) {
      n._quiet = !1, n._committed = "shown";
      return;
    }
    if (U(r, "ln-reveal:before-show", { target: r }).defaultPrevented) {
      r.setAttribute(t, "idle");
      return;
    }
    _(n), n._committed = "shown", n._play(), n._delay = 0, x(r, "ln-reveal:show", { target: r });
  }
  P(t, e, g, "ln-reveal", {
    attributes: i
  });
})();
function Mr(t, e, i) {
  const u = t.index;
  if (t.phase === "hold")
    return { state: { index: u, chars: t.chars, phase: "erase" }, wait: i.erase };
  if (t.phase === "erase") {
    const f = t.chars - 1;
    return f <= 0 ? { state: { index: (u + 1) % e.length, chars: 0, phase: "type" }, wait: i.gap } : { state: { index: u, chars: f, phase: "erase" }, wait: i.erase };
  }
  const p = t.chars + 1;
  return p >= e[u] ? { state: { index: u, chars: e[u], phase: "hold" }, wait: i.hold } : { state: { index: u, chars: p, phase: "type" }, wait: i.type };
}
function Fr(t, e) {
  return Array.from(t).slice(0, Math.max(0, e)).join("");
}
(function() {
  const t = "data-ln-typewriter", e = "lnTypewriter";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-typewriter": { effect: l, type: "enum", values: ["running", "paused"], fallback: "running", description: "Control state: running (phrases rotate) or paused (current phrase shown in full)" },
    "data-ln-typewriter-speed": { prop: "speed", type: "integer", fallback: 70, min: 10, description: "Milliseconds per typed character; erasing runs twice as fast" },
    "data-ln-typewriter-hold": { prop: "hold", type: "integer", fallback: 1800, min: 0, description: "Milliseconds a complete phrase stays on screen" }
  }, u = Y(i), p = 350, f = 300;
  function s(a) {
    this.dom = a, X(this, a, u), this._items = [];
    for (let m = 0; m < a.children.length; m++)
      a.children[m].tagName === "LI" && this._items.push(a.children[m]);
    if (this._texts = this._items.map(function(m) {
      return m.textContent;
    }), this._lengths = this._texts.map(function(m) {
      return Array.from(m).length;
    }), this._timer = 0, this._held = !1, this._inert = this._items.length < 2 || Yt(), this._inert) return this;
    this._state = { index: 0, chars: this._lengths[0], phase: "hold" }, this._render();
    const o = this;
    return this._onHold = function() {
      o._held = !0;
    }, this._onRelease = function(m) {
      m.type === "focusout" && a.contains(m.relatedTarget) || (o._held = !1);
    }, a.addEventListener("pointerenter", this._onHold), a.addEventListener("pointerleave", this._onRelease), a.addEventListener("focusin", this._onHold), a.addEventListener("focusout", this._onRelease), this._committed = a.getAttribute(t) === "paused" ? "paused" : "running", this._committed === "running" && (a.getAttribute(t) !== "running" && a.setAttribute(t, "running"), this._schedule(this.hold)), this;
  }
  s.prototype._timing = function() {
    const a = this.speed;
    return { type: a, erase: Math.round(a / 2), hold: this.hold, gap: p };
  }, s.prototype._render = function() {
    const a = this._state;
    for (let o = 0; o < this._items.length; o++) {
      const m = this._items[o];
      o === a.index ? (m.removeAttribute("hidden"), m.textContent = Fr(this._texts[o], a.chars)) : (m.setAttribute("hidden", ""), m.textContent = this._texts[o]);
    }
  }, s.prototype._schedule = function(a) {
    const o = this;
    clearTimeout(this._timer), this._timer = setTimeout(function() {
      o._tick();
    }, a);
  }, s.prototype._tick = function() {
    if (this._timer = 0, !document.body.contains(this.dom)) return;
    if (this._held || document.hidden) {
      this._schedule(f);
      return;
    }
    const a = Mr(this._state, this._lengths, this._timing());
    this._state = a.state, this._render(), this._schedule(a.wait);
  }, s.prototype._complete = function() {
    clearTimeout(this._timer), this._timer = 0;
    const a = this._state.index;
    this._state = { index: a, chars: this._lengths[a], phase: "hold" }, this._render();
  }, s.prototype.destroy = function() {
    if (this.dom[e]) {
      if (!this._inert) {
        clearTimeout(this._timer), this.dom.removeEventListener("pointerenter", this._onHold), this.dom.removeEventListener("pointerleave", this._onRelease), this.dom.removeEventListener("focusin", this._onHold), this.dom.removeEventListener("focusout", this._onRelease);
        for (let a = 0; a < this._items.length; a++)
          this._items[a].removeAttribute("hidden"), this._items[a].textContent = this._texts[a];
      }
      delete this.dom[e];
    }
  };
  function l(a) {
    const o = a[e];
    if (!o || o._inert) return;
    const m = o._committed, b = a.getAttribute(t) === "paused" ? "paused" : "running";
    if (b === m) return;
    const _ = b === "paused";
    if ((_ ? U(a, "ln-typewriter:before-pause", { index: o._state.index }) : U(a, "ln-typewriter:before-resume", { index: o._state.index })).defaultPrevented) {
      a.setAttribute(t, m);
      return;
    }
    o._committed = b, o._complete(), _ ? x(a, "ln-typewriter:pause", { index: o._state.index }) : (o._schedule(o.hold), x(a, "ln-typewriter:resume", { index: o._state.index }));
  }
  P(t, e, s, "ln-typewriter", {
    attributes: i
  });
})();
function Pr(t, e) {
  return t > 0 ? Math.max(1, Math.ceil(e / t)) * 2 : 2;
}
(function() {
  const t = "data-ln-marquee", e = "lnMarquee", i = "data-ln-marquee-clone";
  if (window[e] !== void 0) return;
  const u = {
    "data-ln-marquee": { effect: f, type: "enum", values: ["running", "paused"], fallback: "running", description: "Control state: running (track scrolls) or paused. A bare host becomes running once its copies are in place." }
  };
  function p(s) {
    this.dom = s, this._originals = [];
    for (let a = 0; a < s.children.length; a++)
      s.children[a].tagName === "LI" && this._originals.push(s.children[a]);
    if (this._clones = [], this._inert = !this._originals.length || !s.parentElement || Yt(), this._inert) return this;
    this._committed = s.getAttribute(t) === "paused" ? "paused" : "running";
    const l = this;
    return this._resize = new ResizeObserver(function() {
      l._fill();
    }), this._resize.observe(s.parentElement), this;
  }
  p.prototype._fill = function() {
    const s = 1 + this._clones.length / this._originals.length, l = this.dom.scrollWidth / s, a = Pr(l, this.dom.parentElement.clientWidth);
    for (let o = s; o < a; o++)
      for (let m = 0; m < this._originals.length; m++) {
        const b = this._originals[m].cloneNode(!0);
        b.setAttribute(i, ""), b.setAttribute("aria-hidden", "true"), b.setAttribute("inert", "");
        const _ = b.querySelectorAll("[id]");
        for (let g = 0; g < _.length; g++) _[g].removeAttribute("id");
        b.removeAttribute("id"), this.dom.appendChild(b), this._clones.push(b);
      }
    this.dom.getAttribute(t) || this.dom.setAttribute(t, this._committed);
  }, p.prototype.destroy = function() {
    if (this.dom[e]) {
      this._resize && this._resize.disconnect();
      for (let s = 0; s < this._clones.length; s++) this._clones[s].remove();
      this._clones = [], delete this.dom[e];
    }
  };
  function f(s) {
    const l = s[e];
    if (!l || l._inert) return;
    const a = l._committed, o = s.getAttribute(t) === "paused" ? "paused" : "running";
    if (o === a) return;
    const m = o === "paused";
    if ((m ? U(s, "ln-marquee:before-pause", { target: s }) : U(s, "ln-marquee:before-resume", { target: s })).defaultPrevented) {
      s.setAttribute(t, a);
      return;
    }
    l._committed = o, m ? x(s, "ln-marquee:pause", { target: s }) : x(s, "ln-marquee:resume", { target: s });
  }
  P(t, e, p, "ln-marquee", {
    attributes: u
  });
})();
const Vt = ["Ctrl", "Alt", "Shift", "Meta"], Br = {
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
function Ri(t) {
  if (t === " ") return "Space";
  const e = String(t || "").trim();
  if (!e) return "";
  const i = Br[e.toLowerCase()];
  return i || (e.length === 1 || /^f\d{1,2}$/i.test(e) ? e.toUpperCase() : e.charAt(0).toUpperCase() + e.slice(1));
}
function Di(t) {
  const e = String(t || "").replace(/\s*\+\s*/g, "+").trim();
  if (!e) return "";
  const i = e.split("+"), u = /* @__PURE__ */ new Set();
  let p = "";
  for (let s = 0; s < i.length; s++) {
    const l = Ri(i[s]);
    if (!l) return "";
    if (Vt.indexOf(l) !== -1) {
      u.add(l);
      continue;
    }
    if (p) return "";
    p = l;
  }
  if (!p) return "";
  const f = [];
  for (let s = 0; s < Vt.length; s++)
    u.has(Vt[s]) && f.push(Vt[s]);
  return f.push(p), f.join("+");
}
function Hr(t) {
  const e = String(t || "").replace(/\s*\+\s*/g, "+").trim();
  if (!e) return [];
  const i = e.split(/[\s,]+/), u = [];
  for (let p = 0; p < i.length; p++) {
    const f = Di(i[p]);
    f && u.indexOf(f) === -1 && u.push(f);
  }
  return u;
}
function Ur(t, e) {
  const i = String(e || "").trim();
  if (!i || /[\s,]/.test(i)) return "";
  const u = String(t || "").replace(/\s*\+\s*/g, "+").trim();
  return /[\s,]/.test(u) ? "" : Di(u ? u + "+" + i : i);
}
function zr(t) {
  if (!t) return "";
  const e = Ri(t.key);
  if (!e || Vt.indexOf(e) !== -1) return "";
  const i = [];
  return t.ctrlKey && i.push("Ctrl"), t.altKey && i.push("Alt"), t.shiftKey && i.push("Shift"), t.metaKey && i.push("Meta"), i.push(e), i.join("+");
}
function Kr(t) {
  if (!t || !t.tagName) return null;
  const e = String(t.tagName).toLowerCase();
  if (e === "button" || e === "a" && t.hasAttribute && t.hasAttribute("href")) return "click";
  if (e === "input" || e === "textarea" || e === "select" || t.isContentEditable) return "focus";
  if (t.hasAttribute && t.hasAttribute("contenteditable")) {
    const i = t.getAttribute("contenteditable");
    if (i === "" || String(i).toLowerCase() !== "false") return "focus";
  }
  return null;
}
function jr(t, e, i, u) {
  if (!t || !e || i !== "click" || t.target !== e || t.ctrlKey || t.altKey || t.shiftKey || t.metaKey) return !1;
  const p = String(e.tagName || "").toLowerCase();
  return p === "button" ? u === "Enter" || u === "Space" : p === "a" && e.hasAttribute && e.hasAttribute("href") && u === "Enter";
}
(function() {
  const t = "data-ln-key", e = "lnKey", i = "data-ln-key-target", u = "data-ln-key-allow-input", p = "data-ln-key-modifier", f = "data-ln-key-for", s = "lnKeyFor";
  if (window[e] !== void 0) return;
  function l(w) {
    const S = w[e];
    if (S) {
      if (!w.hasAttribute(t)) {
        S.destroy();
        return;
      }
      S.sync();
    }
  }
  function a(w) {
    const S = w[s];
    S && !w.hasAttribute(f) && S.destroy();
  }
  const o = {
    "data-ln-key": { type: "string", effect: l, description: "Keyboard shortcut combination (e.g. meta+k, ctrl+s)" },
    "data-ln-key-target": { type: "string", effect: l, description: "Target element selector or ID to receive synthetic click or focus" },
    "data-ln-key-allow-input": { type: "boolean", effect: l, description: "Permits shortcut execution even when focused inside an editable input" }
  }, m = {
    "data-ln-key-for": { type: "string", effect: a, description: "Target element ID that this shortcut badge is displayed for" },
    "data-ln-key-modifier": { type: "string", description: "Platform modifier text representation override" },
    "data-ln-key-map": { type: "string", description: "Container modifier context alias for external shortcut badges" }
  }, b = /* @__PURE__ */ new Set();
  let _ = null;
  function g() {
    _ || (_ = function(w) {
      if (w.defaultPrevented || w.isComposing || w.repeat) return;
      const S = zr(w);
      if (!S) return;
      const d = Vi(w.target), v = document.querySelectorAll("[" + t + "], [" + f + "]");
      let h = null, E = !1, A = !1;
      for (let k = 0; k < v.length; k++) {
        const I = v[k], q = I[e] || I[s];
        if (!q || !q.matches(S) || d && !q.allowsInput()) continue;
        const D = q.resolveTarget(), N = Kr(D);
        if (!(!N || !$i(D, N))) {
          if (jr(w, D, N, S)) {
            A = !0;
            continue;
          }
          h ? E = !0 : h = { host: I, target: D, action: N };
        }
      }
      if (A || !h) return;
      E && console.warn('[ln-key] Duplicate active shortcut "' + S + '"; first DOM match wins.');
      const C = {
        source: h.host,
        target: h.target,
        action: h.action,
        key: S,
        event: w
      };
      U(h.host, "ln-key:before-trigger", C).defaultPrevented || (w.preventDefault(), h.target[h.action](), x(h.host, "ln-key:trigger", C));
    }, document.addEventListener("keydown", _));
  }
  function c() {
    b.size > 0 || !_ || (document.removeEventListener("keydown", _), _ = null);
  }
  function r(w) {
    return this.dom = w, this.shortcuts = [], b.add(this), this.sync(), g(), this;
  }
  r.prototype.sync = function() {
    this.shortcuts = Hr(this.dom.getAttribute(t));
  }, r.prototype.matches = function(w) {
    return this.shortcuts.indexOf(w) !== -1;
  }, r.prototype.allowsInput = function() {
    return this.dom.hasAttribute(u);
  }, r.prototype.resolveTarget = function() {
    const w = this.dom.getAttribute(i);
    return w ? y(w, i) : this.dom;
  }, r.prototype.destroy = function() {
    this.dom[e] && (b.delete(this), delete this.dom[e], c());
  };
  function n(w) {
    return this.dom = w, b.add(this), g(), this;
  }
  n.prototype._modifierContext = function() {
    return this.dom.closest("[" + p + "], [data-ln-key-map]");
  }, n.prototype.shortcut = function() {
    const w = this._modifierContext(), S = w && (w.getAttribute(p) || w.getAttribute("data-ln-key-map")) || "";
    return Ur(S, this.dom.textContent);
  }, n.prototype.matches = function(w) {
    return this.shortcut() === w;
  }, n.prototype.allowsInput = function() {
    if (this.dom.hasAttribute(u)) return !0;
    const w = this._modifierContext();
    return !!(w && w.hasAttribute(u));
  }, n.prototype.resolveTarget = function() {
    return y(this.dom.getAttribute(f), f);
  }, n.prototype.destroy = function() {
    this.dom[s] && (b.delete(this), delete this.dom[s], c());
  };
  function y(w, S) {
    if (!w) return null;
    try {
      const d = document.querySelector(w) || document.getElementById(w);
      return d || console.warn("[ln-key] Target not found for " + S + ' selector or ID "' + w + '".'), d;
    } catch {
      const v = document.getElementById(w);
      return v || (console.warn("[ln-key] Invalid " + S + ' selector "' + w + '".'), null);
    }
  }
  P(t, e, r, "ln-key", {
    attributes: o
  }), P(f, s, n, "ln-key-for", {
    attributes: m
  });
})();
function Wr(t, e, i = 100) {
  if (e != null && e !== "") {
    const u = parseFloat(String(e));
    if (!isNaN(u) && u > 0) return u;
  }
  if (t != null && t !== "") {
    const u = parseFloat(String(t));
    if (!isNaN(u) && u > 0) return u;
  }
  return i;
}
(function() {
  const t = "[data-ln-progress]", e = "lnProgress";
  if (window[e] !== void 0) return;
  function i(s) {
    const l = s[e];
    l && f.call(l);
  }
  const u = {
    "data-ln-progress": { type: "float", fallback: 0, min: 0, effect: i, description: "Current progress value" },
    "data-ln-progress-max": { type: "float", fallback: 100, min: 0, effect: i, description: "Maximum progress scale value" }
  };
  function p(s) {
    return this.dom = s, this._parentObserver = null, f.call(this), this;
  }
  p.prototype.destroy = function() {
    this.dom[e] && (this._parentObserver && this._parentObserver.disconnect(), delete this.dom[e]);
  };
  function f() {
    const s = this.dom.getAttribute("data-ln-progress"), l = this.dom.parentElement, a = l ? l.getAttribute("data-ln-progress-max") : null, o = this.dom.getAttribute("data-ln-progress-max"), m = Wr(o, a, 100), b = ai(s, m);
    this.dom.style.width = b.percentage + "%", this.dom.setAttribute("role", "progressbar"), this.dom.setAttribute("aria-valuemin", String(b.min)), this.dom.setAttribute("aria-valuemax", String(b.max)), this.dom.setAttribute("aria-valuenow", String(b.clampedValue)), x(this.dom, "ln-progress:change", {
      target: this.dom,
      value: b.value,
      max: b.max,
      percentage: b.percentage
    });
  }
  P(
    t,
    e,
    p,
    "ln-progress",
    {
      attributes: u
    }
  ), ee(["data-ln-progress-max"], function(s) {
    const l = s.querySelectorAll ? s.querySelectorAll(t) : [];
    for (let a = 0; a < l.length; a++) {
      const o = l[a][e];
      o && f.call(o);
    }
  });
})();
function Vr(t, e) {
  if (!Array.isArray(t) || !Array.isArray(e)) return t !== e;
  if (t.length !== e.length) return !0;
  for (let i = 0; i < t.length; i++)
    if (t[i] !== e[i]) return !0;
  return !1;
}
function $r(t, e, i) {
  if (!e || typeof e != "object") return !0;
  const u = Object.keys(e);
  if (u.length === 0) return !0;
  for (let p = 0; p < u.length; p++) {
    const f = e[u[p]];
    let s = "";
    if (f.col !== null && f.col !== void 0 ? s = t[f.col] || "" : f.attr && i && typeof i.getAttribute == "function" && (s = i.getAttribute(f.attr) || ""), !nn(s, f.values))
      return !1;
  }
  return !0;
}
function En(t, e, i, u) {
  if (u != null && !isNaN(u))
    return parseInt(u, 10);
  if (e && typeof e.getAttribute == "function") {
    const p = e.getAttribute("data-ln-filter-col");
    if (p !== null && !isNaN(parseInt(p, 10)))
      return parseInt(p, 10);
    if (typeof e.closest == "function") {
      const f = e.closest("th");
      if (f && typeof f.cellIndex == "number")
        return f.cellIndex;
      const s = e.closest("[data-ln-popover], [id]");
      if (s && s.id) {
        const l = t && t.ownerDocument ? t.ownerDocument : e.ownerDocument || (typeof document < "u" ? document : null);
        if (l && typeof l.querySelector == "function") {
          const a = l.querySelector('[data-ln-popover-for="' + s.id + '"]');
          if (a && typeof a.closest == "function") {
            const o = a.closest("th");
            if (o && typeof o.cellIndex == "number")
              return o.cellIndex;
          }
        }
      }
    }
  }
  if (t && i && typeof t.querySelectorAll == "function") {
    const p = t.querySelectorAll("thead th, tr:first-child th"), f = String(i).trim().toLowerCase();
    for (let s = 0; s < p.length; s++) {
      const l = p[s], a = l.getAttribute("data-ln-table-filter-col") || l.getAttribute("data-ln-filter-col") || l.getAttribute("data-ln-filter-key") || l.getAttribute("data-ln-table-col") || l.getAttribute("data-ln-col") || l.getAttribute("data-ln-field");
      if (a && a.trim().toLowerCase() === f)
        return typeof l.cellIndex == "number" ? l.cellIndex : s;
    }
    if (e) {
      const s = e.closest ? e.closest("[data-ln-popover], [id]") : null, l = s && s.id || e.id || null;
      if (l)
        for (let a = 0; a < p.length; a++) {
          const o = p[a];
          if (typeof o.querySelector == "function" && o.querySelector('[data-ln-popover-for="' + l + '"]'))
            return typeof o.cellIndex == "number" ? o.cellIndex : a;
        }
    }
    for (let s = 0; s < p.length; s++) {
      const l = p[s], o = Array.from(l.childNodes || []).filter((b) => b.nodeType === 3), m = (o.length > 0 ? o.map((b) => b.textContent.trim()).join(" ") : l.textContent || "").trim().toLowerCase();
      if (m && m === f)
        return typeof l.cellIndex == "number" ? l.cellIndex : s;
    }
  }
  return null;
}
function Gr(t) {
  if (!Array.isArray(t)) return { key: null, values: [] };
  let e = null;
  const i = [];
  for (let u = 0; u < t.length; u++) {
    const p = t[u];
    !e && p.key && (e = p.key), p.checked && !p.isReset && p.value && i.push(p.value);
  }
  return { key: e, values: i };
}
function Qr(t) {
  return !Array.isArray(t) || t.length === 0 ? null : t.map(encodeURIComponent).join(",");
}
function Sn(t) {
  return t ? t.split(",").map(function(e) {
    try {
      return decodeURIComponent(e);
    } catch {
      return e;
    }
  }).filter(Boolean) : [];
}
(function() {
  const t = "data-ln-filter", e = "lnFilter", i = "data-ln-filter-key", u = "data-ln-filter-value", p = "data-ln-filter-hide", f = "data-ln-filter-reset", s = "data-ln-filter-col", l = "data-ln-hash", a = "data-ln-query", o = "data-ln-filter-values", m = "data-ln-filter-target", b = /* @__PURE__ */ new WeakMap();
  if (window[e] !== void 0) return;
  const _ = {
    "data-ln-filter": { prop: "targetId", type: "string", read: V, fallback: null, effect: v, description: "Target table or list element ID to filter" },
    "data-ln-hash": { type: "string", effect: v, description: "URL hash routing key for filter state persistence" },
    "data-ln-query": { type: "string", effect: v, description: "URL query parameter name for filter state synchronization" },
    "data-ln-filter-values": { type: "string", effect: v, description: "Encoded active filter values" },
    "data-ln-filter-col": { type: "string", description: "Column name or index filter specifier" },
    "data-ln-filter-key": { type: "string", description: "Field key for filter matching" },
    "data-ln-filter-reset": { type: "trigger", description: "Filter reset button or option trigger" },
    "data-ln-filter-value": { type: "string", description: "Value to match for this filter input" },
    "data-ln-filter-hide": { type: "enum", values: ["collapse", "none"], fallback: "collapse", description: "CSS hiding strategy for non-matching rows" },
    "data-ln-filter-target": { type: "marker", description: "Marker on target container or table observed by ln-filter" }
  }, g = Y(_);
  function c(h) {
    if (!h.hasAttribute(a)) return null;
    const E = h.getAttribute(a);
    if (E && E.trim() !== "") return E.trim();
    const A = h.getAttribute(s);
    if (A && isNaN(parseInt(A, 10))) return A.trim();
    const C = h.querySelector("[" + i + "]");
    if (C) {
      const T = C.getAttribute(i);
      if (T && T.trim() !== "") return T.trim();
    }
    return kt(h, "filter");
  }
  function r(h) {
    return h.hasAttribute(f) || !h.getAttribute(u);
  }
  function n(h) {
    const E = h.dom.querySelectorAll("[" + i + "]"), A = [];
    for (let T = 0; T < E.length; T++) {
      const k = E[T];
      A.push({
        key: k.getAttribute(i),
        value: k.getAttribute(u) || "",
        checked: k.checked,
        isReset: r(k)
      });
    }
    const C = Gr(A);
    return { key: C.key, values: C.values, targetId: h.targetId };
  }
  function y(h, E, A) {
    const C = h.querySelectorAll("[" + i + "]"), T = Array.isArray(A) && A.length > 0;
    for (let k = 0; k < C.length; k++) {
      const I = C[k];
      r(I) ? I.checked = !T : T && I.getAttribute(i) === E && A.indexOf(I.getAttribute(u)) !== -1 ? I.checked = !0 : I.checked = !1;
    }
  }
  function w(h) {
    this.dom = h, X(this, h, g);
    const E = h.getAttribute(s);
    this.colIndex = E !== null ? parseInt(E, 10) : null, this._lastSnapshot = null, this._destroyed = !1, this.nsKey = vt(h, "filter"), this.hashEnabled = !!this.nsKey, this.queryParam = c(h), this.queryEnabled = !!this.queryParam;
    const A = this, C = Ht(function() {
      A._destroyed || A._render();
    });
    this._queueRender = C;
    const T = Ht(function() {
      !A._destroyed && !A._delegated && A._applyDomFilter();
    });
    this._delegated = !1, this._queueDomFilter = T;
    function k() {
      if (!A.targetId) return;
      const q = document.getElementById(A.targetId);
      q && !q.hasAttribute(m) && q.setAttribute(m, A.targetId);
    }
    this._ensureTargetMarked = k, k(), ut(function() {
      A._destroyed || k();
    }), this._attachHandlers(), this._onHashChange = function() {
      if (A._destroyed || !A.hashEnabled) return;
      const q = lt(A.nsKey), D = Ie(q);
      D && D.key && D.values.length > 0 ? y(A.dom, D.key, D.values) : y(A.dom, null, []), A._render();
    }, this._onPopState = function() {
      if (A._destroyed || !A.queryEnabled) return;
      const q = It(A.queryParam), D = De(q), N = A.dom.querySelector("[" + i + "]"), M = N ? N.getAttribute(i) : A.queryParam;
      y(A.dom, M, D), A._render();
    }, this.hashEnabled && window.addEventListener("hashchange", this._onHashChange), this.queryEnabled && window.addEventListener("popstate", this._onPopState);
    let I = !1;
    if (this.hashEnabled) {
      const q = lt(this.nsKey), D = Ie(q);
      D && D.key && D.values.length > 0 && (y(h, D.key, D.values), ut(function() {
        A._destroyed || A._render();
      }), I = !0);
    } else if (this.queryEnabled) {
      const q = It(this.queryParam), D = De(q);
      if (D.length > 0) {
        const N = h.querySelector("[" + i + "]"), M = N ? N.getAttribute(i) : A.queryParam;
        y(h, M, D), ut(function() {
          A._destroyed || A._render();
        }), I = !0;
      }
    }
    if (!I) {
      const q = Sn(h.getAttribute(o));
      if (q.length > 0) {
        const D = h.querySelector("[" + i + "]"), N = D ? D.getAttribute(i) : null;
        N && (y(h, N, q), ut(function() {
          A._destroyed || A._render();
        }), I = !0);
      }
    }
    if (!I) {
      const q = h.querySelectorAll("[" + i + "]");
      for (let D = 0; D < q.length; D++)
        if (q[D].checked && !r(q[D])) {
          ut(function() {
            A._destroyed || A._render();
          });
          break;
        }
    }
    return this;
  }
  w.prototype._attachHandlers = function() {
    const h = this;
    this._onDomChange = function(E) {
      const A = E.target;
      if (!A || !A.hasAttribute || !A.hasAttribute(i)) return;
      const C = Array.from(h.dom.querySelectorAll("[" + i + "]"));
      if (r(A)) {
        for (let T = 0; T < C.length; T++)
          r(C[T]) || (C[T].checked = !1);
        A.checked = !0, h._queueRender();
        return;
      }
      if (A.checked) {
        for (let k = 0; k < C.length; k++)
          r(C[k]) && (C[k].checked = !1);
        let T = !1;
        for (let k = 0; k < C.length; k++)
          if (r(C[k])) {
            T = !0;
            break;
          }
        if (T) {
          let k = !0;
          for (let I = 0; I < C.length; I++)
            if (!r(C[I]) && !C[I].checked) {
              k = !1;
              break;
            }
          if (k)
            for (let I = 0; I < C.length; I++)
              r(C[I]) ? C[I].checked = !0 : C[I].checked = !1;
        }
      } else {
        let T = !1;
        for (let k = 0; k < C.length; k++)
          if (!r(C[k]) && C[k].checked) {
            T = !0;
            break;
          }
        if (!T)
          for (let k = 0; k < C.length; k++)
            r(C[k]) && (C[k].checked = !0);
      }
      h._queueRender();
    }, this.dom.addEventListener("change", this._onDomChange);
  }, w.prototype._render = function() {
    const h = this, E = n(this), A = this._lastSnapshot;
    if (!(!A || A.key !== E.key || Vr(A.values, E.values))) return;
    E.key === null || E.values.length;
    const T = document.getElementById(h.targetId), k = {
      key: E.key,
      values: E.values.slice(),
      targetId: h.targetId
    };
    x(h.dom, "ln-filter:change", k);
    let I = !1;
    T && T !== h.dom && U(T, "ln-filter:change", k).defaultPrevented && (I = !0);
    const q = A && A.values.length > 0, D = E.values.length === 0;
    if (q && D) {
      const M = { targetId: h.targetId };
      x(h.dom, "ln-filter:reset", M), T && T !== h.dom && x(T, "ln-filter:reset", M);
    }
    this._lastSnapshot = { key: E.key, values: E.values.slice() };
    const N = Qr(E.values);
    if (N ? this.dom.setAttribute(o, N) : this.dom.removeAttribute(o), this.hashEnabled) {
      const M = ii(E.key, E.values);
      pt(this.nsKey, M);
    } else if (this.queryEnabled) {
      const M = oi(E.values), H = this.queryParam || E.key;
      H && be(H, M);
    }
    this._delegated = I, !I && h._applyDomFilter(T);
  }, w.prototype._applyDomFilter = function(h) {
    const E = h || document.getElementById(this.targetId);
    if (!E) return;
    const A = n(this), C = A.key === null || A.values.length === 0, T = E.tagName === "TABLE" ? E : E.querySelector ? E.querySelector("table") : null;
    if (T)
      this._filterTableRows(A, T);
    else {
      const k = E.children;
      for (let I = 0; I < k.length; I++) {
        const q = k[I], D = C ? null : q.getAttribute("data-" + A.key), N = !C && D !== null && !nn(D, A.values), M = q.hasAttribute(p);
        N && !M ? q.setAttribute(p, "true") : !N && M && q.removeAttribute(p);
      }
    }
  };
  function S(h) {
    if (!h) return "";
    const E = h.querySelector ? h.querySelector("[data-ln-value]") : null;
    return yt(E || h);
  }
  function d(h) {
    return !!(!h || typeof h != "object" || h.tagName === "TEMPLATE" || typeof h.hasAttribute == "function" && (h.hasAttribute("data-ln-sort-exclude") || h.hasAttribute("data-ln-table-empty") || h.hasAttribute("hidden")) || h.classList && h.classList.contains("hidden") || h.style && h.style.display === "none");
  }
  w.prototype._filterTableRows = function(h, E) {
    if (!E) {
      const q = document.getElementById(this.targetId);
      if (!q || (E = q.tagName === "TABLE" ? q : q.querySelector ? q.querySelector("table") : null, !E)) return;
    }
    const A = En(E, this.dom, h.key, this.colIndex), C = h.key || this.dom.getAttribute("data-ln-filter-key") || (A !== null ? "col" + A : "attr-filter"), T = h.values;
    b.has(E) || b.set(E, {});
    const k = b.get(E);
    C && T.length > 0 ? k[C] = {
      col: A,
      values: T.slice(),
      attr: "data-" + C
    } : C && delete k[C];
    const I = E.tBodies;
    for (let q = 0; q < I.length; q++) {
      const D = I[q].rows;
      for (let N = 0; N < D.length; N++) {
        const M = D[N];
        if (d(M)) continue;
        const H = {};
        for (let G = 0; G < M.cells.length; G++)
          H[G] = S(M.cells[G]);
        const j = !$r(H, k, M), W = M.hasAttribute(p);
        j && !W ? M.setAttribute(p, "true") : !j && W && M.removeAttribute(p);
      }
    }
  }, w.prototype.destroy = function() {
    if (!this.dom[e]) return;
    this._destroyed = !0;
    const h = document.getElementById(this.targetId);
    if (h) {
      const E = h.tagName === "TABLE" ? h : h.querySelector ? h.querySelector("table") : null;
      if (E && b.has(E)) {
        const A = b.get(E), C = En(E, this.dom, this.dom.getAttribute("data-ln-filter-key"), this.colIndex), T = this.dom.getAttribute("data-ln-filter-key") || (C !== null ? "col" + C : this.colIndex !== null ? "col" + this.colIndex : null);
        T && A[T] && (delete A[T], this._filterTableRows({ key: null, values: [] }, E)), Object.keys(A).length === 0 && b.delete(E);
      }
      this.targetId && document.querySelectorAll("[" + t + '="' + this.targetId + '"]').length <= 1 && h.removeAttribute(m);
    }
    this._onDomChange && (this.dom.removeEventListener("change", this._onDomChange), delete this._onDomChange), this.hashEnabled && this._onHashChange && window.removeEventListener("hashchange", this._onHashChange), this.queryEnabled && this._onPopState && window.removeEventListener("popstate", this._onPopState), delete this.dom[e];
  };
  function v(h, E) {
    const A = h[e];
    if (!(!A || A._destroyed))
      if (E === l)
        A.hashEnabled && A._onHashChange && window.removeEventListener("hashchange", A._onHashChange), A.nsKey = vt(h, "filter"), A.hashEnabled = !!A.nsKey, A.hashEnabled && window.addEventListener("hashchange", A._onHashChange);
      else if (E === a)
        A.queryEnabled && A._onPopState && window.removeEventListener("popstate", A._onPopState), A.queryParam = c(h), A.queryEnabled = !!A.queryParam, A.queryEnabled && window.addEventListener("popstate", A._onPopState);
      else if (E === o) {
        const C = Sn(h.getAttribute(o)), T = h.querySelector("[" + i + "]"), k = T ? T.getAttribute(i) : null;
        k && (y(h, k, C), A._render());
      } else E === t && (A.targetId = h.getAttribute(t) || null, A._ensureTargetMarked(), A._render());
  }
  P(t, e, w, "ln-filter", {
    attributes: _,
    subtreeQuery: "[" + t + "], [" + m + "]",
    onSubtreeChange: function(h, E) {
      if (E.addedNodes.length === 0 && E.removedNodes.length === 0) return;
      let A = null, C = null;
      if (h.hasAttribute(m) ? (C = h, A = h.getAttribute(m) || h.id) : h.hasAttribute(t) && (A = h.getAttribute(t), C = A ? document.getElementById(A) : null), !A || !C) return;
      const T = document.querySelectorAll("[" + t + '="' + A + '"]');
      for (let k = 0; k < T.length; k++) {
        const I = T[k][e];
        I && !I._destroyed && !I._delegated && n(I).values.length > 0 && I._queueDomFilter();
      }
    },
    persist: {
      attr: o,
      hashActive: function(h) {
        return !!vt(h, "filter") || !!c(h);
      }
    }
  });
})();
(function() {
  const t = "data-ln-search", e = "lnSearch", i = "data-ln-search-for", u = "lnSearchControl", p = "data-ln-search-items", f = "data-ln-search-fields", s = "data-ln-search-exclude", l = "data-ln-search-hide", a = "data-ln-hash", o = "data-ln-query";
  if (window[e] !== void 0) return;
  const m = {
    "data-ln-search": { type: "string", effect: v, description: "Active search query term on target element or container" },
    "data-ln-hash": { type: "string", effect: v, description: "URL hash routing key for search state persistence" },
    "data-ln-query": { type: "string", effect: v, description: "URL query parameter name for search query state synchronization" },
    "data-ln-search-for": { prop: "targetId", type: "string", read: V, fallback: null, description: "Target table or list element ID that this input controls" },
    "data-ln-search-fields": { type: "list", description: "Comma-separated field names to include in client search" },
    "data-ln-search-items": { type: "string", description: "CSS selector matching searchable child items" },
    "data-ln-search-exclude": { type: "string", description: "CSS selector matching child items to exclude from search" },
    "data-ln-search-hide": { type: "enum", values: ["collapse", "none"], fallback: "collapse", description: "CSS hiding strategy for non-matching rows" },
    "data-ln-search-clear-for": { type: "trigger", description: "Click trigger to clear search input for target" }
  }, b = Y(m);
  function _(h) {
    const E = vt(h, "search");
    if (E) return E;
    if (h.id) {
      const A = document.querySelector("[" + i + '="' + h.id + '"]');
      if (A) {
        const C = vt(A, "search");
        if (C) return C;
      }
    }
    return null;
  }
  function g(h) {
    const E = kt(h, "search");
    if (E) return E;
    if (h.id) {
      const A = document.querySelector("[" + i + '="' + h.id + '"]');
      if (A) {
        const C = kt(A, "search");
        if (C) return C;
      }
    }
    return null;
  }
  function c(h) {
    return h.matches("input, textarea") ? h : h.querySelector("input, textarea");
  }
  function r(h, E) {
    const A = h.childNodes;
    for (let C = 0; C < A.length; C++) {
      const T = A[C];
      if (T.nodeType === 3) {
        E.push(T.nodeValue);
        continue;
      }
      T.nodeType === 1 && (T.hasAttribute(s) || r(T, E));
    }
  }
  function n(h) {
    if (h._lnSearchText !== void 0) return h._lnSearchText;
    const E = [];
    r(h, E);
    const A = cr(E);
    return h._lnSearchText = A, A;
  }
  function y(h, E) {
    if (!h.id) return;
    const A = document.querySelectorAll("[" + i + '="' + h.id + '"]');
    for (const C of A) {
      const T = c(C);
      T && T.value !== E && (T.value = E);
    }
  }
  function w(h) {
    this.dom = h, this.term = h.getAttribute(t) || "", this._destroyed = !1, this._delegated = !1;
    const E = this;
    return this.nsKey = _(h), this.hashEnabled = !!this.nsKey, this.queryParam = g(h), this.queryEnabled = !!this.queryParam, this._queueDomFilter = Ht(function() {
      !E._destroyed && !E._delegated && E._applyDomFilter();
    }), this._onHashChange = function() {
      if (E._destroyed || !E.hashEnabled) return;
      const A = lt(E.nsKey), C = E.dom.getAttribute(t) || "";
      A !== null && A !== C ? E.dom.setAttribute(t, A) : A === null && C !== "" && E.dom.setAttribute(t, "");
    }, this._onPopState = function() {
      if (E._destroyed || !E.queryEnabled) return;
      const A = It(E.queryParam) || "", C = E.dom.getAttribute(t) || "";
      A !== C && E.dom.setAttribute(t, A);
    }, this.hashEnabled && window.addEventListener("hashchange", this._onHashChange), this.queryEnabled && window.addEventListener("popstate", this._onPopState), ut(function() {
      if (!E._destroyed) {
        if (E.hashEnabled) {
          const A = lt(E.nsKey);
          if (A !== null && A !== E.term) {
            E.term = A, E.dom.setAttribute(t, A), y(E.dom, A), E._apply();
            return;
          }
        } else if (E.queryEnabled) {
          const A = It(E.queryParam);
          if (A !== null && A !== E.term) {
            E.term = A, E.dom.setAttribute(t, A), y(E.dom, A), E._apply();
            return;
          }
        }
        Wt(E.term) && (y(E.dom, E.term), E._apply());
      }
    }), this;
  }
  w.prototype._apply = function() {
    const h = this.dom, E = Wt(this.term), A = Ne(E);
    this.hashEnabled ? pt(this.nsKey, this.term ? this.term : null) : this.queryEnabled && be(this.queryParam, this.term ? this.term : null);
    const C = lr(h.getAttribute(f)), T = U(h, "ln-search:change", {
      term: E,
      tokens: A,
      targetId: h.id,
      fields: C
    });
    this._delegated = T.defaultPrevented, !T.defaultPrevented && this._applyDomFilter(A);
  }, w.prototype._applyDomFilter = function(h) {
    const E = this.dom, A = h !== void 0 ? h : Ne(Wt(this.term)), C = E.getAttribute(p), T = C ? E.querySelectorAll(C) : E.children;
    for (let k = 0; k < T.length; k++) {
      const I = T[k];
      if (I.hasAttribute(s)) {
        I.hasAttribute(l) && I.removeAttribute(l);
        continue;
      }
      const q = A.length > 0 && !li(n(I), A), D = I.hasAttribute(l);
      q && !D ? I.setAttribute(l, "true") : !q && D && I.removeAttribute(l);
    }
  }, w.prototype.destroy = function() {
    this.dom[e] && (this._destroyed = !0, this.hashEnabled && this._onHashChange && window.removeEventListener("hashchange", this._onHashChange), this.queryEnabled && this._onPopState && window.removeEventListener("popstate", this._onPopState), delete this.dom[e]);
  };
  function S(h) {
    if (this.dom = h, X(this, h, b), this.input = c(h), this._attachHandler(), this.input && this.input.value.trim()) {
      const E = this;
      ut(function() {
        const A = document.getElementById(E.targetId);
        A && ((A.getAttribute(t) || "").trim() || E._write(E.input.value));
      });
    }
    return this;
  }
  S.prototype._write = function(h) {
    const E = document.getElementById(this.targetId);
    E && E.getAttribute(t) !== h && E.setAttribute(t, h);
  }, S.prototype._attachHandler = function() {
    if (!this.input) return;
    const h = this;
    this._onInput = function() {
      h._write(h.input.value);
    }, this.input.addEventListener("input", this._onInput);
  }, S.prototype.destroy = function() {
    this.dom[u] && (this.input && this._onInput && this.input.removeEventListener("input", this._onInput), delete this.dom[u]);
  };
  function d(h) {
    const E = h.getAttribute("data-ln-search-clear-for");
    if (E) {
      const I = document.getElementById(E), q = document.querySelector("[" + i + '="' + E + '"]'), D = q ? c(q) : null;
      return { target: I, input: D };
    }
    const A = h.closest("[" + t + "]");
    if (A) {
      const I = A.id ? document.querySelector("[" + i + '="' + A.id + '"]') : null, q = I ? c(I) : null;
      return { target: A, input: q };
    }
    const C = h.closest("[data-ln-table-source], [data-ln-list-source]");
    if (C) {
      const I = C.getAttribute("data-ln-table-source") || C.getAttribute("data-ln-list-source"), q = I ? document.getElementById(I) : null;
      if (q && q.hasAttribute(t)) {
        const D = document.querySelector("[" + i + '="' + I + '"]'), N = D ? c(D) : null;
        return { target: q, input: N };
      }
    }
    const T = h.closest("[" + i + "]");
    if (T) {
      const I = T.getAttribute(i), q = I ? document.getElementById(I) : null, D = c(T);
      return { target: q, input: D };
    }
    const k = h.parentElement;
    if (k) {
      const I = k.querySelector("[" + i + "]");
      if (I) {
        const q = I.getAttribute(i), D = q ? document.getElementById(q) : null, N = c(I);
        return { target: D, input: N };
      }
    }
    return { target: null, input: null };
  }
  document.addEventListener("click", function(h) {
    const E = h.target.closest("[data-ln-search-clear], [data-ln-search-clear-for]");
    if (!E) return;
    const A = d(E);
    !A.target && !A.input || (h.preventDefault(), A.input && (A.input.value = "", A.input.focus()), A.target && A.target.setAttribute(t, ""));
  });
  function v(h, E) {
    const A = h[e];
    if (!A || A._destroyed) return;
    if (E === a) {
      A._onHashChange && window.removeEventListener("hashchange", A._onHashChange), A.nsKey = _(h), A.hashEnabled = !!A.nsKey, A.hashEnabled && window.addEventListener("hashchange", A._onHashChange);
      return;
    }
    if (E === o) {
      A._onPopState && window.removeEventListener("popstate", A._onPopState), A.queryParam = g(h), A.queryEnabled = !!A.queryParam, A.queryEnabled && window.addEventListener("popstate", A._onPopState);
      return;
    }
    const C = h.getAttribute(t) || "";
    C !== A.term && (A.term = C, y(h, C), A._apply());
  }
  P(t, e, w, "ln-search", {
    attributes: m,
    onSubtreeChange: function(h, E) {
      const A = E.target;
      A && A._lnSearchText !== void 0 && delete A._lnSearchText, A && A.parentElement && A.parentElement._lnSearchText !== void 0 && delete A.parentElement._lnSearchText;
      const C = h[e];
      if (C && !C._destroyed && !C._delegated && Wt(C.term) && (E.addedNodes.length > 0 || E.removedNodes.length > 0)) {
        for (let T = 0; T < E.addedNodes.length; T++) {
          const k = E.addedNodes[T];
          k._lnSearchText !== void 0 && delete k._lnSearchText;
        }
        C._queueDomFilter();
      }
    },
    persist: {
      attr: t,
      hashActive: function(h) {
        return !!_(h) || !!g(h);
      }
    }
  }), P(i, u, S, "ln-search-control");
})();
function At(t) {
  const e = String(t || "").trim().toLowerCase();
  return e === "asc" || e === "ascending" ? "asc" : e === "desc" || e === "descending" ? "desc" : "none";
}
function Xr(t) {
  const e = At(t);
  return e === "asc" ? "ascending" : e === "desc" ? "descending" : "none";
}
function Yr(t, e) {
  return !t || !e ? !1 : t.field !== null && t.field !== void 0 && e.field !== null && e.field !== void 0 ? t.field === e.field : t.column !== null && t.column !== void 0 && e.column !== null && e.column !== void 0 ? String(t.column) === String(e.column) : !1;
}
function Jr(t, e, i, u) {
  const p = At(t);
  if (p === "none") return () => 0;
  const f = p === "desc" ? -1 : 1, s = typeof u == "function" ? u : (l) => l;
  return function(l, a) {
    const o = s(l), m = s(a);
    return _e(o, m, e, i) * f;
  };
}
function Te(t) {
  return !!(!t || typeof t != "object" || t.nodeType !== 1 || t.tagName === "TEMPLATE" || typeof t.hasAttribute == "function" && (t.hasAttribute("data-ln-sort-exclude") || t.hasAttribute("data-ln-table-empty") || t.hasAttribute("hidden")) || t.classList && t.classList.contains("hidden") || t.style && t.style.display === "none");
}
function Zr(t, e) {
  if (!t || typeof t != "object" || t.nodeType !== 1) return [];
  const i = e || (typeof t.getAttribute == "function" ? t.getAttribute("data-ln-sort-items") : null) || null;
  if (i && typeof t.querySelectorAll == "function")
    return Array.from(t.querySelectorAll(i));
  if (t.tagName === "TABLE") {
    const u = t.tBodies && t.tBodies.length ? t.tBodies[0] : typeof t.querySelector == "function" ? t.querySelector("tbody") : null;
    if (u)
      return Array.from(u.children || []);
    if (typeof t.querySelectorAll == "function")
      return Array.from(t.querySelectorAll("tbody tr, tr"));
  }
  return Array.from(t.children || []);
}
(function() {
  const t = "data-ln-sort", e = "lnSort", i = "data-ln-sort-field", u = "data-ln-sort-state", p = "data-ln-sort-dir", f = "data-ln-hash", s = "data-ln-query";
  if (window[e] !== void 0) return;
  function l(c, r) {
    return c.getAttribute(r) || null;
  }
  const a = {
    "data-ln-sort": { prop: "targetId", type: "string", read: V, fallback: null, description: "Target table or list element ID to sort" },
    "data-ln-sort-field": { prop: "field", type: "string", read: l, effect: g, description: "Field name or column key to sort by" },
    "data-ln-sort-dir": { type: "enum", values: ["asc", "desc"], fallback: "asc", description: "Default or requested sort direction" },
    "data-ln-sort-items": { prop: "itemsSelector", type: "string", read: l, description: "CSS selector matching sortable child items" },
    "data-ln-sort-state": { type: "enum", values: ["asc", "desc", "none"], fallback: "none", effect: g, description: "Active sort state applied to column or control" },
    "data-ln-hash": { type: "string", effect: g, description: "URL hash routing key for sort state persistence" },
    "data-ln-query": { type: "string", effect: g, description: "URL query parameter name for sort state persistence" }
  }, o = Y(a), m = /* @__PURE__ */ new WeakMap();
  function b(c, r, n) {
    if (r) {
      const y = c.querySelector('[data-ln-field="' + r + '"]');
      return y ? yt(y) : "";
    }
    return n != null && c.cells && c.cells[n] ? yt(c.cells[n]) : yt(c);
  }
  function _(c) {
    this.dom = c, X(this, c, o);
    const r = c.closest("th");
    this.column = !this.field && r ? r.cellIndex : null, this._state = At(c.getAttribute(u)), c.hasAttribute(u) || c.setAttribute(u, this._state), this._destroyed = !1, this.nsKey = vt(c, "sort"), this.hashEnabled = !!this.nsKey, this.queryParam = kt(c, "sort"), this.queryEnabled = !!this.queryParam;
    const n = this;
    this._onClick = function(w) {
      const S = w.target.closest("[" + p + "]");
      if (!S) return;
      const d = At(S.getAttribute(p));
      n._apply(d);
    }, c.addEventListener("click", this._onClick), this._onSortChange = function(w) {
      if (n._destroyed || !w.detail) return;
      const S = n._resolveTarget();
      if (!(S && (w.target === S || S.contains(w.target)) || w.detail.targetId && w.detail.targetId === n.targetId)) return;
      if (Yr(
        { field: n.field, column: n.column },
        { field: w.detail.field, column: w.detail.column }
      )) {
        const h = At(w.detail.direction);
        h && c.getAttribute(u) !== h && (n._state = h, c.setAttribute(u, h), n._updateAriaSort(h));
        return;
      }
      c.getAttribute(u) !== "none" && (n._state = "none", c.setAttribute(u, "none"), n._updateAriaSort("none"));
    }, document.addEventListener("ln-sort:change", this._onSortChange), this._onHashChange = function() {
      if (n._destroyed || !n.hashEnabled) return;
      const w = lt(n.nsKey), S = xe(w);
      if (S)
        n.field !== null && S.fieldOrColumn === n.field || n.column !== null && String(n.column) === S.fieldOrColumn ? n._state !== S.direction && n._apply(S.direction, !0) : n._state !== "none" && (n._state = "none", c.setAttribute(u, "none"), n._updateAriaSort("none"));
      else if (n._state !== "none") {
        n._state = "none", c.setAttribute(u, "none"), n._updateAriaSort("none");
        const d = n._resolveTarget();
        d && (U(d, "ln-sort:change", {
          field: n.field,
          column: n.column,
          direction: "none",
          targetId: n.targetId
        }).defaultPrevented || n._defaultSort(d, "none"));
      }
    }, this._onPopState = function() {
      if (n._destroyed || !n.queryEnabled) return;
      const w = It(n.queryParam), S = qe(), d = Re(w, S);
      if (d)
        n.field !== null && d.fieldOrColumn === n.field || n.column !== null && String(n.column) === d.fieldOrColumn ? n._state !== d.direction && n._apply(d.direction, !0) : n._state !== "none" && (n._state = "none", c.setAttribute(u, "none"), n._updateAriaSort("none"));
      else if (n._state !== "none") {
        n._state = "none", c.setAttribute(u, "none"), n._updateAriaSort("none");
        const v = n._resolveTarget();
        v && (U(v, "ln-sort:change", {
          field: n.field,
          column: n.column,
          direction: "none",
          targetId: n.targetId
        }).defaultPrevented || n._defaultSort(v, "none"));
      }
    }, this.hashEnabled && window.addEventListener("hashchange", this._onHashChange), this.queryEnabled && window.addEventListener("popstate", this._onPopState);
    let y = !1;
    if (this.hashEnabled) {
      const w = lt(this.nsKey), S = xe(w);
      S && ((n.field !== null && S.fieldOrColumn === n.field || n.column !== null && String(n.column) === S.fieldOrColumn) && ut(function() {
        n._destroyed || n._apply(S.direction, !0);
      }), y = !0);
    } else if (this.queryEnabled) {
      const w = It(this.queryParam), S = qe(), d = Re(w, S);
      d && ((n.field !== null && d.fieldOrColumn === n.field || n.column !== null && String(n.column) === d.fieldOrColumn) && ut(function() {
        n._destroyed || n._apply(d.direction, !0);
      }), y = !0);
    }
    if (!y) {
      const w = At(c.getAttribute(u));
      w && w !== "none" && ut(function() {
        n._destroyed || n._apply(w, !0);
      });
    }
    return this;
  }
  _.prototype._resolveTarget = function() {
    return document.getElementById(this.targetId);
  }, _.prototype._updateAriaSort = function(c) {
    const r = this.dom.closest("th");
    r && r.setAttribute("aria-sort", Xr(c));
  }, _.prototype._apply = function(c, r) {
    if (this._destroyed) return;
    if (!this.field && this.column === null) {
      const d = this.dom.closest("th");
      d && d.cellIndex !== void 0 && (this.column = d.cellIndex);
    }
    const n = At(c);
    this._state = n, this.dom.getAttribute(u) !== n && this.dom.setAttribute(u, n), this._updateAriaSort(n);
    const y = this._resolveTarget();
    if (!y) return;
    const w = {
      field: this.field,
      column: this.column,
      direction: n,
      targetId: this.targetId
    };
    if (!r) {
      if (this.hashEnabled) {
        const d = ni(this.field !== null ? this.field : this.column, n);
        pt(this.nsKey, d);
      } else if (this.queryEnabled) {
        const d = ri(this.field !== null ? this.field : this.column, n);
        be(this.queryParam, d);
      }
    }
    U(y, "ln-sort:change", w).defaultPrevented || this._defaultSort(y, n);
  }, _.prototype._defaultSort = function(c, r) {
    const n = Zr(c, this.itemsSelector);
    if (!n.length) return;
    const y = n[0].parentNode, w = n.filter(function(d) {
      return !Te(d);
    });
    if (!w.length) return;
    m.has(c) || m.set(c, w.slice());
    let S;
    if (r === "none") {
      const d = m.get(c) || w;
      m.delete(c), S = d.filter(function(v) {
        return v.parentNode === y && !Te(v);
      });
    } else {
      const d = this.field, v = this.column, h = w.map(function(T) {
        return { el: T, val: b(T, d, v) };
      }), E = ge(h.map(function(T) {
        return T.val;
      })), A = typeof Intl < "u" ? new Intl.Collator(tt(this.dom), { sensitivity: "base", numeric: !0 }) : null, C = Jr(r, E, A, function(T) {
        return T.val;
      });
      h.sort(C), S = h.map(function(T) {
        return T.el;
      });
    }
    Zn(function() {
      const d = document.createDocumentFragment();
      let v = 0;
      for (let h = 0; h < n.length; h++) {
        const E = n[h];
        Te(E) ? d.appendChild(E) : v < S.length && d.appendChild(S[v++]);
      }
      y.appendChild(d);
    });
  }, _.prototype.destroy = function() {
    this._destroyed || (this._destroyed = !0, this.dom.removeEventListener("click", this._onClick), document.removeEventListener("ln-sort:change", this._onSortChange), this.hashEnabled && this._onHashChange && window.removeEventListener("hashchange", this._onHashChange), this.queryEnabled && this._onPopState && window.removeEventListener("popstate", this._onPopState), delete this.dom[e]);
  };
  function g(c, r) {
    const n = c[e];
    if (!(!n || n._destroyed))
      if (r === i) {
        const y = c.closest("th");
        n.column = !n.field && y ? y.cellIndex : null;
      } else if (r === u) {
        const y = At(c.getAttribute(u));
        y !== n._state && n._apply(y);
      } else r === f ? (n.hashEnabled && n._onHashChange && window.removeEventListener("hashchange", n._onHashChange), n.nsKey = vt(c, "sort"), n.hashEnabled = !!n.nsKey, n.hashEnabled && window.addEventListener("hashchange", n._onHashChange)) : r === s && (n.queryEnabled && n._onPopState && window.removeEventListener("popstate", n._onPopState), n.queryParam = kt(c, "sort"), n.queryEnabled = !!n.queryParam, n.queryEnabled && window.addEventListener("popstate", n._onPopState));
  }
  P(t, e, _, "ln-sort", {
    attributes: a,
    persist: {
      attr: u,
      hashActive: function(c) {
        return !!vt(c, "sort") || !!kt(c, "sort");
      }
    }
  });
})();
function Cn(t, e, i, u, p = 15) {
  if (u <= 0 || i <= 0)
    return { start: 0, end: 0, topPadding: 0, bottomPadding: 0 };
  const f = Math.max(0, t || 0), s = Math.max(0, e || 0), l = Math.floor(f / i), a = Math.ceil(s / i), o = Math.max(0, l - p), m = Math.min(u, l + a + p), b = o * i, _ = Math.max(0, (u - m) * i);
  return { start: o, end: m, topPadding: b, bottomPadding: _ };
}
function to(t, e) {
  const i = Array.isArray(t) ? t.length : 0, u = e instanceof Set ? e : new Set(e || []);
  let p = 0;
  if (Array.isArray(t))
    for (let l = 0; l < t.length; l++)
      u.has(t[l]) && p++;
  else
    p = u.size;
  const f = i > 0 && p === i, s = p > 0 && p < i;
  return { totalCount: i, selectedCount: p, isAllSelected: f, isIndeterminate: s };
}
function Tn(t, e, i) {
  const u = new Set(t);
  return e == null || ((i !== void 0 ? i : !u.has(e)) ? u.add(e) : u.delete(e)), u;
}
function kn(t, e, i) {
  const u = new Set(t);
  if (!Array.isArray(e)) return u;
  if (i)
    for (let p = 0; p < e.length; p++)
      e[p] != null && u.add(e[p]);
  else
    for (let p = 0; p < e.length; p++)
      u.delete(e[p]);
  return u;
}
(function() {
  const t = "data-ln-table", e = "lnTable";
  if (window[e] !== void 0) return;
  function a(d) {
    const v = d[e];
    if (!v || !v.isDataDriven) return;
    const h = d.hasAttribute("data-ln-table-window");
    h && !v._windowed ? (v._enterWindowedMode(), v._kickWindowInitial()) : !h && v._windowed ? v._exitWindowedMode() : h && v._cache.configure({ windowSize: v._windowSize });
  }
  function o(d) {
    const v = d[e];
    !v || !v._windowed || v._cache.configure({ pageSize: v._windowPage });
  }
  function m(d) {
    const v = d[e];
    !v || !v._windowed || v._cache.configure({ threshold: v._windowThreshold });
  }
  function b(d) {
    const v = d[e];
    !v || !v._windowed || !(v._declaredTotal >= 0) || v._cache.setGrandTotal(v._declaredTotal);
  }
  const _ = {
    "data-ln-table": { prop: "name", type: "string", read: V, fallback: "", description: "Table instance name or identifier" },
    "data-ln-table-source": { prop: "source", type: "string", read: V, fallback: "", description: "Source store or coordinator addressing" },
    "data-ln-table-selectable": { prop: "_selectable", type: "boolean", read: Et, description: "Enables row selection check controls" },
    "data-ln-table-row": { type: "marker", description: "Table row template element" },
    "data-ln-table-row-id": { type: "string", description: "Record identifier on row element" },
    "data-ln-table-row-action": { type: "trigger", description: "Action trigger inside a table row" },
    "data-ln-table-row-select": { type: "trigger", description: "Row selection checkbox trigger" },
    "data-ln-table-col": { type: "string", description: "Column header identifier or field mapping" },
    "data-ln-table-col-select": { type: "trigger", description: "Header select-all checkbox trigger" },
    "data-ln-table-cell-attr": { type: "string", description: "Cell attribute template mapping" },
    "data-ln-table-select-all-label": { type: "string", description: "Accessibility label for select-all header trigger" },
    "data-ln-table-window": { prop: "_windowSize", type: "integer", fallback: 1e3, min: 10, effect: a, description: "Opt-in server-side sliding window (data-driven mode); value is the resident-row cap" },
    "data-ln-table-window-page": { prop: "_windowPage", type: "integer", fallback: 200, min: 5, effect: o, description: "Rows requested per page in windowed mode" },
    "data-ln-table-window-threshold": { prop: "_windowThreshold", type: "integer", fallback: 25, min: 0, effect: m, description: "Prefetch margin in rows before an unloaded page boundary in windowed mode" },
    "data-ln-table-count": { prop: "_declaredTotal", type: "integer", min: 0, effect: b, description: "Declared unfiltered grand total for a windowed table" }
  }, g = Y(_), c = typeof Intl < "u" ? new Intl.Collator(document.documentElement.lang || void 0, { sensitivity: "base" }) : null;
  function r(d, v) {
    if (!d) return;
    if (v == null || isNaN(v)) {
      d.removeAttribute("data-ln-value"), "value" in d && d.tagName === "DATA" && (d.value = ""), d.lnNumber ? d.lnNumber.value = NaN : d.textContent = "";
      return;
    }
    const h = String(v);
    d.setAttribute("data-ln-value", h), "value" in d && d.tagName === "DATA" && (d.value = h), d.lnNumber ? d.lnNumber.value = v : d.textContent = h;
  }
  function n(d, v, h) {
    d.getAttribute(v) !== h && d.setAttribute(v, h);
  }
  function y(d, v) {
    d.textContent !== v && (d.textContent = v);
  }
  function w(d, v) {
    let h = v ? v.parentElement : d;
    for (; h && h !== document.body && h !== document.documentElement; ) {
      const A = getComputedStyle(h).overflowY;
      if (A === "auto" || A === "scroll") return h;
      h = h.parentElement;
    }
    return null;
  }
  function S(d) {
    this.dom = d, X(this, d, g), this.table = d.querySelector("table"), this.tbody = d.querySelector("[data-ln-table-body]") || d.querySelector("tbody"), this.thead = d.querySelector("thead");
    const v = this.thead ? this.thead.querySelector("tr:last-child") : null;
    this.ths = v ? Array.from(v.querySelectorAll("th")) : [], this._totalSpan = d.querySelector("[data-ln-table-total]"), this._filteredSpan = d.querySelector("[data-ln-table-filtered]"), this._filteredSpan && (this._filteredWrap = this._filteredSpan.parentElement !== d ? this._filteredSpan.parentElement : null), this._selectedSpan = d.querySelector("[data-ln-table-selected]"), this._selectedSpan && (this._selectedWrap = this._selectedSpan.parentElement !== d ? this._selectedSpan.parentElement : null), this._loadingIndicator = d.querySelector("[data-ln-table-loading]"), this._loadingIndicator && this._loadingIndicator.classList.add("hidden"), this.isDataDriven = d.hasAttribute("data-ln-table-source"), this._data = [], this._filteredData = [], this._searchTerm = "", this._sortCol = -1, this._sortDir = null, this._columnFilters = {}, this.selectedIds = /* @__PURE__ */ new Set(), this._virtual = !1, this._rowHeight = 0, this._vStart = -1, this._vEnd = -1, this._rafId = null, this._scrollHandler = null, this._resizeHandler = null, this._vResized = !1, this._vTop = 0, this._scrollContainer = null, this._colgroup = null, this._rowPool = null, this._topSpacer = null, this._topTd = null, this._bottomSpacer = null, this._bottomTd = null;
    const h = this;
    return this._onSetSearch = function(E) {
      const A = (E.detail && E.detail.query != null ? E.detail.query : E.detail && E.detail.term != null ? E.detail.term : "").trim();
      if (h.isDataDriven)
        h.currentSearch = A, x(d, "ln-table:search", {
          table: h.name,
          query: h.currentSearch
        }), h._requestData();
      else {
        const C = A.toLowerCase();
        if (C === h._searchTerm) return;
        h._searchTerm = C, h._applyFilterAndSort(), h._vStart = -1, h._vEnd = -1, h._render(), h._updateFooter(), x(d, "ln-table:filter", {
          term: h._searchTerm,
          matched: h._filteredData.length,
          total: h._data.length
        });
      }
    }, d.addEventListener("ln-table:set-search", this._onSetSearch), this._onSearchChange = function(E) {
      E.preventDefault(), h._onSetSearch(E);
    }, d.addEventListener("ln-search:change", this._onSearchChange), this._onRequestClearFilters = function() {
      h.isDataDriven ? (h.currentFilters = {}, h.currentSearch = "", x(d, "ln-table:clear-filters", { table: h.name }), h._requestData()) : (h._searchTerm = "", h._columnFilters = {}, h._applyFilterAndSort(), h._vStart = -1, h._vEnd = -1, h._render(), h._updateFooter(), x(d, "ln-table:filter", {
        term: "",
        matched: h._filteredData.length,
        total: h._data.length
      }));
    }, d.addEventListener("ln-table:request-clear-filters", this._onRequestClearFilters), this._selectableActive = !1, this._selectable && this._enableSelection(), this.isDataDriven ? (this.isLoaded = !1, this._initialLoaded = !1, this.totalCount = 0, this.visibleCount = 0, this.currentSort = null, this.currentFilters = {}, this.currentSearch = "", this._lastTotal = 0, this._lastFiltered = 0, this._hasInitialSeed = !1, this._windowed = !1, this._cache = null, d.hasAttribute("data-ln-table-window") && this._enterWindowedMode(), this._onSetData = function(E) {
      const A = E.detail || {}, C = A.data || [], T = A.total != null ? A.total : C.length;
      if (!(h._hasInitialSeed && !h.isLoaded && C.length === 0 && T === 0)) {
        if (h._windowed) {
          h._cache.ingest(A) && (d.classList.remove("ln-table--loading"), d.setAttribute("aria-busy", "false"), h._loadingIndicator && h._loadingIndicator.classList.add("hidden"));
          return;
        }
        h._data = C, h._lastTotal = T, h._lastFiltered = A.filtered != null ? A.filtered : h._data.length, h.totalCount = h._lastTotal, h.visibleCount = h._lastFiltered, h.isLoaded = !0, h._initialLoaded = !0, h._hasInitialSeed = !1, d.classList.remove("ln-table--loading"), d.setAttribute("aria-busy", "false"), h._loadingIndicator && h._loadingIndicator.classList.add("hidden"), h._vStart = -1, h._vEnd = -1, h._applyFilterAndSort(), h._render(), h._updateFooter(), x(d, "ln-table:rendered", {
          table: h.name,
          total: h.totalCount,
          visible: h.visibleCount
        });
      }
    }, d.addEventListener("ln-table:set-data", this._onSetData), this._onSetLoading = function(E) {
      const A = !!(E.detail && E.detail.loading);
      A && h._windowed && h._initialLoaded || (d.classList.toggle("ln-table--loading", A), d.setAttribute("aria-busy", A ? "true" : "false"), A && !h._initialLoaded && (h.isLoaded = !1, h._showLoadingState()), h._loadingIndicator && h._loadingIndicator.classList.toggle("hidden", !(A && h._initialLoaded)));
    }, d.addEventListener("ln-table:set-loading", this._onSetLoading), this._onRequestRevalidate = function() {
      h._windowed && h._cache.revalidate();
    }, d.addEventListener("ln-table:request-revalidate", this._onRequestRevalidate), this._onPageFailed = function(E) {
      h._windowed && h._cache.release(E.detail && E.detail.offset);
    }, d.addEventListener("ln-table:page-failed", this._onPageFailed), this._onRequestInvalidate = function() {
      h._windowed && h._requestData();
    }, d.addEventListener("ln-table:request-invalidate", this._onRequestInvalidate), this._onSort = function(E) {
      !E.detail || E.detail.field == null || (E.preventDefault(), h.currentSort = E.detail.direction === "none" ? null : { field: E.detail.field, direction: E.detail.direction }, h._requestData());
    }, d.addEventListener("ln-sort:change", this._onSort), this._onRowClick = function(E) {
      if (E.target.closest("[data-ln-table-row-select]") || E.target.closest("[data-ln-table-row-action]") || E.target.closest("a") || E.target.closest("button") || E.ctrlKey || E.metaKey || E.button === 1) return;
      const A = E.target.closest("[data-ln-table-row]");
      if (!A) return;
      const C = A.getAttribute("data-ln-table-row-id"), T = A._lnRecord || {};
      x(d, "ln-table:row-click", {
        table: h.name,
        id: C,
        record: T
      });
    }, this.tbody && this.tbody.addEventListener("click", this._onRowClick), this._onRowAction = function(E) {
      const A = E.target.closest("[data-ln-table-row-action]");
      if (!A) return;
      const C = A.closest("[data-ln-table-row]");
      if (!C) return;
      const T = A.getAttribute("data-ln-table-row-action"), k = C.getAttribute("data-ln-table-row-id"), I = C._lnRecord || {};
      x(d, "ln-table:row-action", {
        table: h.name,
        id: k,
        action: T,
        record: I
      });
    }, this.tbody && this.tbody.addEventListener("click", this._onRowAction), this.tbody && this.tbody.rows.length > 0 ? this._parseRows() : (this._showLoadingState(), d.setAttribute("aria-busy", "true")), setTimeout(function() {
      if (!(!h.dom || !document.contains(h.dom))) {
        if (h._windowed) {
          h._kickWindowInitial();
          return;
        }
        x(d, "ln-table:request-data", {
          table: h.name,
          sort: h.currentSort,
          filters: h.currentFilters,
          search: h.currentSearch
        });
      }
    }, 0)) : (this._emptyTbodyObserver = null, this.tbody && this.tbody.rows.length > 0 ? this._parseRows() : this.tbody && (this._emptyTbodyObserver = new MutationObserver(function() {
      h.tbody.rows.length > 0 && (h._emptyTbodyObserver.disconnect(), h._emptyTbodyObserver = null, h._parseRows());
    }), this._emptyTbodyObserver.observe(this.tbody, { childList: !0 })), this._onSort = function(E) {
      if (!E.detail || E.detail.column == null && E.detail.field == null) return;
      E.preventDefault();
      const A = E.detail.direction === "none" ? null : E.detail.direction;
      let C = E.detail.column;
      if (C == null && E.detail.field != null) {
        for (let T = 0; T < h.ths.length; T++)
          if (h.ths[T].getAttribute("data-ln-table-col") === E.detail.field) {
            C = T;
            break;
          }
      }
      h._sortCol = A === null || C == null ? -1 : C, h._sortDir = A, h._applyFilterAndSort(), h._vStart = -1, h._vEnd = -1, h._render(), x(d, "ln-table:sorted", {
        column: C,
        direction: E.detail.direction,
        matched: h._filteredData.length,
        total: h._data.length
      });
    }, d.addEventListener("ln-sort:change", this._onSort), this._onFilterChange = function(E) {
      if (E.preventDefault(), !E.detail) return;
      const A = E.detail.key, C = E.detail.values || [];
      if (A) {
        if (C.length === 0)
          delete h._columnFilters[A];
        else {
          const T = [];
          for (let k = 0; k < C.length; k++)
            T.push(C[k].toLowerCase());
          h._columnFilters[A] = T;
        }
        h._applyFilterAndSort(), h._vStart = -1, h._vEnd = -1, h._render(), h._updateFooter(), x(d, "ln-table:filter", {
          term: h._searchTerm,
          matched: h._filteredData.length,
          total: h._data.length
        });
      }
    }, d.addEventListener("ln-filter:change", this._onFilterChange)), this;
  }
  S.prototype._parseRows = function() {
    const d = this.tbody.rows, v = this.ths;
    this._data = [], d.length > 0 && (this._rowHeight = d[0].offsetHeight || 40), this._lockColumnWidths();
    for (let h = 0; h < d.length; h++) {
      const E = d[h], A = [], C = [], T = [];
      for (let q = 0; q < E.cells.length; q++) {
        const D = E.cells[q], N = D.textContent.trim();
        A[q] = yt(D), C[q] = N.toLowerCase(), D.querySelector("[data-ln-table-row-action]") || T.push(N.toLowerCase());
      }
      let k = null;
      if (this.isDataDriven) {
        k = {};
        const q = E.getAttribute("data-ln-table-row-id");
        q != null && (k.id = q);
        for (let D = 0; D < v.length; D++) {
          const N = v[D].getAttribute("data-ln-table-col");
          if (N) {
            const M = D;
            if (M < E.cells.length) {
              const H = E.cells[M];
              k[N] = yt(H);
            }
          }
        }
      }
      const I = {};
      for (let q = 0; q < E.attributes.length; q++) {
        const D = E.attributes[q];
        if (D.name.startsWith("data-") && !D.name.startsWith("data-ln-")) {
          const N = D.name.slice(5);
          N && (I[N] = D.value.toLowerCase());
        }
      }
      this._data.push({
        values: A,
        rawTexts: C,
        attrs: I,
        html: E.outerHTML,
        searchText: T.join(" "),
        id: this.isDataDriven && k ? k.id : void 0,
        ...k
      });
    }
    this._filteredData = this._data.slice(), this._data.length > 0 && (this._hasInitialSeed = !0), this.isDataDriven && (this._lastTotal = this._data.length, this._lastFiltered = this._data.length, this.totalCount = this._data.length, this.visibleCount = this._data.length, this._updateFooter()), this._render(), x(this.dom, "ln-table:ready", {
      total: this._data.length
    });
  }, S.prototype._applyFilterAndSort = function() {
    if (this.isDataDriven) {
      this._filteredData = this._data ? this._data.slice() : [], this.visibleCount = this._lastFiltered != null ? this._lastFiltered : this._filteredData.length;
      return;
    }
    const d = this._data || [], v = this._searchTerm, h = v ? v.split(/\s+/).filter(Boolean) : [], E = this._columnFilters || {}, A = Object.keys(E), C = A.length > 0, T = {};
    if (C)
      for (let k = 0; k < A.length; k++) {
        const I = A[k];
        let q = -1;
        for (let D = 0; D < this.ths.length; D++) {
          const N = this.ths[D];
          if ((N.getAttribute("data-ln-table-filter-col") || N.getAttribute("data-ln-filter-col") || N.getAttribute("data-ln-filter-key") || N.getAttribute("data-ln-table-col")) === I) {
            q = D;
            break;
          }
        }
        T[I] = q;
      }
    if (h.length === 0 && !C ? this._filteredData = d.slice() : this._filteredData = d.filter(function(k) {
      if (h.length > 0) {
        for (let I = 0; I < h.length; I++)
          if (!k.searchText || k.searchText.indexOf(h[I]) === -1) return !1;
      }
      if (C)
        for (let I = 0; I < A.length; I++) {
          const q = A[I], D = E[q];
          if (!D || D.length === 0) continue;
          const N = T[q];
          let M = !1;
          if (N !== -1) {
            const H = k.rawTexts && k.rawTexts[N] != null ? k.rawTexts[N] : "", j = k.values && k.values[N] != null ? String(k.values[N]).toLowerCase() : "";
            (D.indexOf(H) !== -1 || D.indexOf(j) !== -1) && (M = !0);
          }
          if (!M && k.attrs && k.attrs[q] !== void 0 && D.indexOf(k.attrs[q]) !== -1 && (M = !0), !M) return !1;
        }
      return !0;
    }), this._sortCol >= 0 && this._sortDir) {
      const k = this._sortCol, I = this._sortDir === "desc" ? -1 : 1, q = this._filteredData.map(function(N) {
        return N.values ? N.values[k] : void 0;
      }), D = ge(q);
      this._filteredData.sort(function(N, M) {
        const H = N.values ? N.values[k] : void 0, j = M.values ? M.values[k] : void 0;
        return _e(H, j, D, c) * I;
      });
    }
    this.visibleCount = this._filteredData.length;
  }, S.prototype._lockColumnWidths = function() {
    if (!this.table || !this.thead || this._colgroup) return;
    const d = this.table.querySelector(":scope > colgroup");
    if (d) {
      this._colgroup = d;
      return;
    }
    if (getComputedStyle(this.table).tableLayout === "fixed" || this.ths.length && !this.ths[0].offsetWidth) return;
    const v = this.dom ? this.dom.clientWidth : 0, h = this.ths.map(function(T) {
      return T.offsetWidth;
    }), E = h.reduce(function(T, k) {
      return T + k;
    }, 0), A = v > 0 && E > 0 && E <= v + 1, C = document.createElement("colgroup");
    this.ths.forEach(function(T, k) {
      const I = document.createElement("col");
      I.style.width = A ? (h[k] / E * 100).toFixed(3) + "%" : h[k] + "px", C.appendChild(I);
    }), this.table.insertBefore(C, this.table.firstChild), this.table.style.tableLayout = "fixed", this._colgroup = C, this._colgroupOwned = !0;
  }, S.prototype._render = function() {
    if (this.tbody) {
      if (this._windowed) {
        this._renderWindowed();
        return;
      }
      if (this.isDataDriven) {
        const d = this._lastTotal, v = this.visibleCount;
        if (d === 0) {
          if (this._disableVirtualScroll(), !this.isLoaded) {
            this._showLoadingState();
            return;
          }
          this._showEmptyState();
          return;
        }
        if (this._filteredData.length === 0 || v === 0) {
          if (this._disableVirtualScroll(), !this.isLoaded) {
            this._showLoadingState();
            return;
          }
          this._showEmptyState();
          return;
        }
        this._filteredData.length > 200 ? (this._enableVirtualScroll(), this._renderVirtual()) : (this._disableVirtualScroll(), this._renderAll());
      } else {
        const d = this._filteredData.length;
        d === 0 && (this._searchTerm || Object.keys(this._columnFilters).length > 0) ? (this._disableVirtualScroll(), this._showEmptyState()) : d > 200 ? (this._enableVirtualScroll(), this._renderVirtual()) : (this._disableVirtualScroll(), this._renderAll());
      }
    }
  }, S.prototype._renderAll = function() {
    this._rowPool = null, this._topSpacer = null, this._topTd = null, this._bottomSpacer = null, this._bottomTd = null;
    const d = this._filteredData;
    if (this.isDataDriven || d.length > 0 && !d[0].html) {
      const v = document.createDocumentFragment();
      for (let h = 0; h < d.length; h++) {
        const E = this._buildRow(d[h]);
        if (!E) break;
        v.appendChild(E);
      }
      this.tbody.replaceChildren(v), this._selectable && this._updateSelectAll();
    } else {
      const v = [];
      for (let h = 0; h < d.length; h++) v.push(d[h].html);
      this.tbody.innerHTML = v.join(""), this._selectable && this._restoreSelection();
    }
  }, S.prototype._enableVirtualScroll = function() {
    if (this._virtual) return;
    this._virtual = !0, this._vStart = -1, this._vEnd = -1;
    const d = this;
    if (!this._rowHeight)
      if (this._windowed)
        this._rowHeight = this._measureWindowedRow();
      else if (this.tbody && this.tbody.rows.length > 0)
        this._rowHeight = this.tbody.rows[0].offsetHeight || 40;
      else {
        let h = null;
        this.isDataDriven && this._data.length > 0 && (h = this._buildRow(this._data[0])), h && this.tbody && (this.tbody.appendChild(h), this._rowHeight = h.offsetHeight || 40, h.remove());
      }
    this._scrollContainer = w(this.dom, this.table);
    const v = this._scrollContainer || window;
    this.dom && (this.dom.style.overflowAnchor = "none"), this.table && (this.table.style.overflowAnchor = "none"), this.tbody && (this.tbody.style.overflowAnchor = "none"), this._scrollContainer && (this._scrollContainer.style.overflowAnchor = "none"), this._scrollHandler = function() {
      d._rafId || (d._rafId = requestAnimationFrame(function() {
        d._rafId = null, d._windowed ? d._renderWindowed() : d._renderVirtual();
      }));
    }, this._resizeHandler = function() {
      const h = w(d.dom, d.table);
      h !== d._scrollContainer && ((d._scrollContainer || window).removeEventListener("scroll", d._scrollHandler), d._scrollContainer && (d._scrollContainer.style.overflowAnchor = ""), d._scrollContainer = h, d._scrollContainer && (d._scrollContainer.style.overflowAnchor = "none"), (d._scrollContainer || window).addEventListener("scroll", d._scrollHandler, { passive: !0 })), d._lockColumnWidths(), d._vResized = !0, d._scrollHandler();
    }, v.addEventListener("scroll", this._scrollHandler, { passive: !0 }), window.addEventListener("resize", this._resizeHandler, { passive: !0 });
  }, S.prototype._disableVirtualScroll = function() {
    this._virtual && (this._virtual = !1, this._scrollHandler && ((this._scrollContainer || window).removeEventListener("scroll", this._scrollHandler), window.removeEventListener("resize", this._resizeHandler), this._scrollHandler = null, this._resizeHandler = null), this.dom && (this.dom.style.overflowAnchor = ""), this.table && (this.table.style.overflowAnchor = ""), this.tbody && (this.tbody.style.overflowAnchor = ""), this._scrollContainer && (this._scrollContainer.style.overflowAnchor = ""), this._scrollContainer = null, this._rafId && (cancelAnimationFrame(this._rafId), this._rafId = null), this._vStart = -1, this._vEnd = -1, this._rowPool = null, this._topSpacer = null, this._topTd = null, this._bottomSpacer = null, this._bottomTd = null);
  }, S.prototype._compileRowBindings = function(d) {
    const v = {
      textNodes: [],
      attrs: [],
      cellAttrs: []
    }, h = document.createTreeWalker(d, NodeFilter.SHOW_TEXT);
    for (; h.nextNode(); ) {
      const A = h.currentNode;
      if (A.textContent.indexOf("{{") !== -1) {
        const C = A.parentElement;
        v.textNodes.push({
          node: A,
          raw: A.textContent,
          el: C,
          isLeaf: !!(C && C.children.length === 0)
        });
      }
    }
    const E = Array.from(d.querySelectorAll("*"));
    d.nodeType === 1 && E.push(d);
    for (let A = 0; A < E.length; A++) {
      const C = E[A];
      if (C.hasAttribute("data-ln-table-cell-attr")) {
        const k = C.getAttribute("data-ln-table-cell-attr").split(",");
        for (let I = 0; I < k.length; I++) {
          const q = k[I].trim().split(":");
          q.length === 2 && v.cellAttrs.push({
            el: C,
            field: q[0].trim(),
            attr: q[1].trim()
          });
        }
      }
      const T = C.attributes;
      for (let k = 0; k < T.length; k++) {
        const I = T[k];
        I.value.indexOf("{{") !== -1 && v.attrs.push({
          el: C,
          name: I.name,
          raw: I.value
        });
      }
    }
    return d._lnBindings = v, v;
  }, S.prototype._createTemplateRow = function() {
    let d = it(this.dom, this.name + "-row", "ln-table");
    if (!d) {
      const h = this.dom.querySelector("template[data-ln-table-row]");
      h && (d = document.importNode(h.content, !0));
    }
    let v = d ? d.querySelector("[data-ln-table-row]") || d.firstElementChild : null;
    return v ? (this._compileRowBindings(v), v) : ((window.lnDebug || typeof document < "u" && document.body && document.body.hasAttribute("data-ln-debug")) && console.warn(`[ln-table] Missing row template: <template data-ln-template="${this.name}-row">`), null);
  }, S.prototype._updateRow = function(d, v) {
    if (!v) return;
    d._lnRecord = v, v.id != null && n(d, "data-ln-table-row-id", String(v.id));
    const h = d._lnBindings || this._compileRowBindings(d), E = h.textNodes;
    for (let T = 0; T < E.length; T++) {
      const k = E[T], I = k.raw.replace(
        /\{\{\s*(\w+)\s*\}\}/g,
        function(q, D) {
          return v[D] !== void 0 && v[D] !== null ? v[D] : "";
        }
      );
      k.isLeaf && k.el ? y(k.el, I) : k.node && k.node.parentNode ? y(k.node, I) : k.el && y(k.el, I);
    }
    const A = h.attrs;
    for (let T = 0; T < A.length; T++) {
      const k = A[T];
      n(
        k.el,
        k.name,
        k.raw.replace(
          /\{\{\s*(\w+)\s*\}\}/g,
          function(I, q) {
            return v[q] !== void 0 && v[q] !== null ? v[q] : "";
          }
        )
      );
    }
    const C = h.cellAttrs;
    for (let T = 0; T < C.length; T++) {
      const k = C[T], I = v[k.field];
      I != null && n(k.el, k.attr, String(I));
    }
    if (h.textNodes.length === 0 && h.attrs.length === 0 && this.ths.length > 0)
      for (let T = 0; T < this.ths.length; T++) {
        const k = this.ths[T].getAttribute("data-ln-table-col");
        k && T < d.cells.length && v[k] != null && y(d.cells[T], String(v[k]));
      }
    if (this._selectable) {
      const T = v.id != null ? String(v.id) : null, k = T != null && this.selectedIds.has(T);
      d.classList.toggle("ln-row-selected", k);
      const I = d.querySelector("[data-ln-table-row-select]");
      I && (I.checked = k);
    }
  }, S.prototype._ensureRowPool = function(d, v) {
    for (this._rowPool ? this._topTd && this._topTd.getAttribute("colspan") !== String(v) && (this._topTd.setAttribute("colspan", v), this._bottomTd.setAttribute("colspan", v)) : (this._rowPool = [], this._topSpacer = document.createElement("tr"), this._topSpacer.className = "ln-table__spacer", this._topSpacer.setAttribute("aria-hidden", "true"), this._topSpacer.style.overflowAnchor = "none", this._topTd = document.createElement("td"), this._topTd.setAttribute("colspan", v), this._topTd.style.padding = "0", this._topTd.style.border = "none", this._topTd.style.overflowAnchor = "none", this._topSpacer.appendChild(this._topTd), this._bottomSpacer = document.createElement("tr"), this._bottomSpacer.className = "ln-table__spacer", this._bottomSpacer.setAttribute("aria-hidden", "true"), this._bottomSpacer.style.overflowAnchor = "none", this._bottomTd = document.createElement("td"), this._bottomTd.setAttribute("colspan", v), this._bottomTd.style.padding = "0", this._bottomTd.style.border = "none", this._bottomTd.style.overflowAnchor = "none", this._bottomSpacer.appendChild(this._bottomTd), this.tbody.replaceChildren(this._topSpacer, this._bottomSpacer)); this._rowPool.length < d; ) {
      const h = this._createTemplateRow();
      if (!h) break;
      this._rowPool.push(h), this.tbody.insertBefore(h, this._bottomSpacer);
    }
  }, S.prototype._shiftRowPool = function(d) {
    const v = this._rowPool, h = Math.abs(d);
    if (!(h === 0 || h >= v.length))
      if (d > 0) {
        const E = v.splice(0, h);
        for (let A = 0; A < h; A++) this.tbody.insertBefore(E[A], this._bottomSpacer);
        v.push(...E);
      } else {
        const E = v.splice(v.length - h, h), A = v[0];
        for (let C = 0; C < h; C++) this.tbody.insertBefore(E[C], A);
        v.unshift(...E);
      }
  }, S.prototype._scrollMetrics = function() {
    const d = this.thead ? this.thead.offsetHeight : 0, v = this._scrollContainer, h = this.table.getBoundingClientRect();
    if (v) {
      const C = v.getBoundingClientRect(), T = h.top - C.top + v.scrollTop + d;
      return { scrollIntoData: v.scrollTop - T, viewportH: v.clientHeight };
    }
    const A = h.top + window.scrollY + d;
    return { scrollIntoData: window.scrollY - A, viewportH: window.innerHeight };
  }, S.prototype._renderVirtual = function() {
    const d = this._filteredData, v = d.length;
    if (!this._rowHeight || !v) return;
    const h = this._scrollContainer, E = this._scrollMetrics(), A = E.scrollIntoData, C = E.viewportH;
    let T = A;
    if (this._vResized) {
      this._vResized = !1;
      const W = this._vEnd - this._vStart, G = this._rowPool && this._rowPool[W - 1], et = G ? (G.getBoundingClientRect().bottom - this._rowPool[0].getBoundingClientRect().top) / W : 0;
      et && et !== this._rowHeight && (this._rowHeight = et, this._vStart = -1, this._vTop > 0 && (T = this._vTop * et));
    }
    const k = this._rowHeight;
    this._vTop = T / k;
    const I = Cn(T, C, k, v, 15), q = I.start, D = I.end;
    if (q === this._vStart && D === this._vEnd) return;
    const N = this._vStart, M = N >= 0;
    this._vStart = q, this._vEnd = D;
    const H = this.ths.length || 1, j = D - q;
    this._ensureRowPool(j, H), M && this._shiftRowPool(q - N), I.topPadding > 0 ? (this._topTd.style.height = I.topPadding + "px", this._topSpacer.style.display = "") : (this._topTd.style.height = "0px", this._topSpacer.style.display = "none"), I.bottomPadding > 0 ? (this._bottomTd.style.height = I.bottomPadding + "px", this._bottomSpacer.style.display = "") : (this._bottomTd.style.height = "0px", this._bottomSpacer.style.display = "none");
    for (let W = 0; W < this._rowPool.length; W++) {
      const G = this._rowPool[W], et = q + W;
      if (W < j && et < v) {
        G.style.display && (G.style.display = "");
        const Z = d[et];
        if (M && G._lnRecord === Z) continue;
        if (Z && Z.html) {
          const $ = document.createElement("tbody");
          $.innerHTML = Z.html;
          const z = $.firstElementChild;
          z && (G.innerHTML = z.innerHTML, G.className = z.className, G._lnRecord = Z, Z.id != null && G.setAttribute("data-ln-table-row-id", Z.id));
        } else
          this._updateRow(G, Z);
      } else G.style.display !== "none" && (G.style.display = "none");
    }
    this._selectable && this._updateSelectAll(), T !== A && (h ? h.scrollTop += T - A : window.scrollTo(window.scrollX, window.scrollY + T - A));
  }, S.prototype._showLoadingState = function() {
    this._rowPool = null, this._topSpacer = null, this._topTd = null, this._bottomSpacer = null, this._bottomTd = null;
    const d = this.ths.length || 1;
    let v = null, h = it(this.dom, this.name + "-loading", "ln-table") || it(this.dom, "table-loading", "ln-table");
    if (!h) {
      const E = this.dom.querySelector("template[data-ln-table-loading]");
      E && (h = document.importNode(E.content, !0));
    }
    if (h)
      if (h.tagName === "TR")
        v = h;
      else {
        const E = document.createElement("td");
        E.setAttribute("colspan", String(d)), E.appendChild(h);
        const A = document.createElement("tr");
        A.appendChild(E), v = A;
      }
    v ? (v.setAttribute("data-ln-table-empty", ""), this.tbody.replaceChildren(v)) : this.tbody.replaceChildren();
  }, S.prototype._showEmptyState = function() {
    this._rowPool = null, this._topSpacer = null, this._topTd = null, this._bottomSpacer = null, this._bottomTd = null;
    const d = this.ths.length || 1;
    let v = null, h = null;
    if (this.isDataDriven) {
      const E = this._lastTotal != null ? this._lastTotal : this._data.length, C = this.visibleCount === 0 && E > 0, T = C ? this.name + "-empty-filtered" : this.name + "-empty";
      if (h = it(this.dom, T, "ln-table") || it(this.dom, C ? "table-empty-filtered" : "table-empty", "ln-table"), !h) {
        const k = this.dom.querySelector("template[data-ln-table-empty]");
        if (k) {
          const I = C ? "search" : "initial", q = k.content.querySelector('[data-ln-table-empty-when="' + I + '"]') || k.content.firstElementChild;
          q && (h = document.importNode(q, !0));
        }
      }
    } else if (h = it(this.dom, this.name + "-empty", "ln-table") || it(this.dom, "table-empty", "ln-table"), !h) {
      const E = this.dom.querySelector("template[data-ln-table-empty]");
      E && (h = document.importNode(E.content, !0));
    }
    if (h)
      if (h.tagName === "TR")
        v = h;
      else {
        const E = document.createElement("td");
        E.setAttribute("colspan", String(d)), E.appendChild(h);
        const A = document.createElement("tr");
        A.appendChild(E), v = A;
      }
    v ? (v.setAttribute("data-ln-table-empty", ""), this.tbody.replaceChildren(v)) : this.tbody.replaceChildren(), x(this.dom, "ln-table:empty", {
      term: this.isDataDriven ? this.currentSearch || "" : this._searchTerm,
      total: this.isDataDriven ? this._lastTotal != null ? this._lastTotal : this._data.length : this._data.length
    });
  }, S.prototype._fillRow = function(d, v) {
    te(d, v);
    const h = d.querySelectorAll("[data-ln-table-cell-attr]");
    for (let E = 0; E < h.length; E++) {
      const A = h[E], C = A.getAttribute("data-ln-table-cell-attr").split(",");
      for (let T = 0; T < C.length; T++) {
        const k = C[T].trim().split(":");
        if (k.length !== 2) continue;
        const I = k[0].trim(), q = k[1].trim();
        v[I] != null && A.setAttribute(q, v[I]);
      }
    }
  }, S.prototype._buildRow = function(d) {
    let v = it(this.dom, this.name + "-row", "ln-table");
    if (!v) {
      const E = this.dom.querySelector("template[data-ln-table-row]");
      E && (v = document.importNode(E.content, !0));
    }
    let h = v ? v.querySelector("[data-ln-table-row]") || v.firstElementChild : null;
    if (h)
      this._fillRow(h, d);
    else if (d && d.html) {
      const E = document.createElement("tbody");
      E.innerHTML = d.html, h = E.firstElementChild;
    } else
      return (window.lnDebug || typeof document < "u" && document.body && document.body.hasAttribute("data-ln-debug")) && console.warn(`[ln-table] Missing row template: <template data-ln-template="${this.name}-row">`), null;
    if (h._lnRecord = d, d.id != null && h.setAttribute("data-ln-table-row-id", d.id), this._selectable && d.id != null && this.selectedIds.has(String(d.id))) {
      h.classList.add("ln-row-selected");
      const E = h.querySelector("[data-ln-table-row-select]");
      E && (E.checked = !0);
    }
    return h;
  }, S.prototype._requestData = function() {
    if (this._windowed) {
      this.dom.classList.add("ln-table--loading"), this.dom.setAttribute("aria-busy", "true"), this._cache.invalidate({
        sort: this.currentSort,
        filters: this.currentFilters,
        search: this.currentSearch
      });
      return;
    }
    Mn(this, "ln-table:request-data", "table");
  }, S.prototype._enterWindowedMode = function() {
    const d = this, v = this.dom;
    this._onCacheChange = function() {
      !d._windowed || !d._cache || (d.totalCount = d._cache.grandTotal, d.visibleCount = d._cache.logicalTotal, d._lastTotal = d._cache.grandTotal, d.isLoaded = !0, d._initialLoaded = !0, d._vStart = -1, d._vEnd = -1, d._render(), d._updateFooter(), x(v, "ln-table:rendered", {
        table: d.name,
        total: d.totalCount,
        visible: d.visibleCount
      }));
    }, this._renderBatch = Ht(this._onCacheChange), this._cache = ti({
      windowSize: this._windowSize,
      pageSize: this._windowPage,
      threshold: this._windowThreshold,
      fetchDebounce: 120,
      requestPage: function(h, E, A) {
        x(v, "ln-table:request-data", {
          table: d.name,
          sort: h.sort,
          filters: h.filters,
          search: h.search,
          offset: E,
          limit: A,
          queryGen: d._cache.queryGen
        });
      },
      onChange: this._renderBatch
    }), this._windowed = !0, this._selectAllCheckbox && (this._selectAllCheckbox.hidden = !0);
  }, S.prototype._kickWindowInitial = function() {
    if (this._data.length > 0) {
      const d = this._declaredTotal > 0 ? this._declaredTotal : this._data.length;
      this._cache.ingest({ data: this._data, offset: 0, total: d, filtered: d });
    } else
      this._cache.requestInitial({
        sort: this.currentSort,
        filters: this.currentFilters,
        search: this.currentSearch
      });
  }, S.prototype._teardownWindow = function() {
    this._disableVirtualScroll(), this._cache && this._cache.destroy(), this._cache = null, this._windowed = !1, this._renderBatch = null, this._onCacheChange = null, this._selectAllCheckbox && (this._selectAllCheckbox.hidden = !1);
  }, S.prototype._exitWindowedMode = function() {
    this._teardownWindow(), this._data = [], this._filteredData = [], this._lastTotal = 0, this._lastFiltered = 0, this.isLoaded = !1, this._vStart = -1, this._vEnd = -1, this._requestData();
  }, S.prototype._measureWindowedRow = function() {
    const d = this._cache.peek(), v = d ? this._buildRow(d) : null;
    if (!v || !this.tbody) return 0;
    this.tbody.appendChild(v);
    const h = v.offsetHeight || 40;
    return v.remove(), h;
  }, S.prototype._buildPlaceholderRow = function(d) {
    const v = document.createElement("tr");
    v.className = "ln-table__placeholder", v.setAttribute("aria-hidden", "true"), v.style.height = this._rowHeight + "px";
    const h = document.createElement("td");
    return h.setAttribute("colspan", d), v.appendChild(h), v;
  }, S.prototype._buildSpacerRow = function(d, v) {
    const h = document.createElement("tr");
    h.className = "ln-table__spacer", h.setAttribute("aria-hidden", "true");
    const E = document.createElement("td");
    return E.setAttribute("colspan", d), E.style.height = v + "px", h.appendChild(E), h;
  }, S.prototype._renderWindowed = function() {
    const d = this._cache;
    if (this.isLoaded && d.logicalTotal === 0) {
      this._disableVirtualScroll(), this._showEmptyState();
      return;
    }
    if (this._virtual || this._enableVirtualScroll(), this._vResized) {
      this._vResized = !1;
      const T = this._measureWindowedRow();
      T && T !== this._rowHeight && (this._rowHeight = T, this._vStart = -1);
    }
    const v = d.logicalTotal;
    if (!this._rowHeight || !v) return;
    const h = this._scrollMetrics(), E = Cn(h.scrollIntoData, h.viewportH, this._rowHeight, v, 15);
    if (E.start === this._vStart && E.end === this._vEnd) return;
    this._vStart = E.start, this._vEnd = E.end;
    const A = this.ths.length || 1, C = document.createDocumentFragment();
    E.topPadding > 0 && C.appendChild(this._buildSpacerRow(A, E.topPadding));
    for (let T = E.start; T < E.end; T++) {
      const k = d.has(T) ? this._buildRow(d.get(T)) : this._buildPlaceholderRow(A);
      k && C.appendChild(k);
    }
    E.bottomPadding > 0 && C.appendChild(this._buildSpacerRow(A, E.bottomPadding)), this.tbody.replaceChildren(C), this._lockColumnWidths(), d.ensure(E.start, E.end);
  }, S.prototype._updateSelectAll = function() {
    if (!this._selectAllCheckbox || !this.tbody) return;
    const d = this.tbody.querySelectorAll("[data-ln-table-row]"), v = [];
    for (let E = 0; E < d.length; E++) {
      const A = d[E].getAttribute("data-ln-table-row-id");
      A != null && v.push(A);
    }
    const h = to(v, this.selectedIds);
    this._selectAllCheckbox.checked = h.isAllSelected, this._selectAllCheckbox.indeterminate = h.isIndeterminate;
  }, S.prototype._restoreSelection = function() {
    if (!this.tbody) return;
    const d = this.tbody.querySelectorAll("[data-ln-table-row]");
    for (let v = 0; v < d.length; v++) {
      const h = d[v].getAttribute("data-ln-table-row-id"), E = h != null && this.selectedIds.has(h);
      d[v].classList.toggle("ln-row-selected", E);
      const A = d[v].querySelector("[data-ln-table-row-select]");
      A && (A.checked = E);
    }
    this._updateSelectAll();
  }, Object.defineProperty(S.prototype, "selectedCount", {
    get: function() {
      return this.selectedIds.size;
    },
    set: function() {
    }
  }), S.prototype._enableSelection = function() {
    if (this._selectableActive) return;
    this._selectableActive = !0;
    const d = this;
    if (this._onSelectionChange = function(v) {
      const h = v.target.closest("[data-ln-table-row-select]");
      if (!h) return;
      const E = h.closest("[data-ln-table-row]");
      if (!E) return;
      const A = E.getAttribute("data-ln-table-row-id");
      A != null && (d.selectedIds = Tn(d.selectedIds, A, h.checked), E.classList.toggle("ln-row-selected", h.checked), d.selectedCount = d.selectedIds.size, d._updateSelectAll(), d._updateFooter(), x(d.dom, "ln-table:select", {
        table: d.name,
        selectedIds: d.selectedIds,
        count: d.selectedCount
      }));
    }, this.tbody && this.tbody.addEventListener("change", this._onSelectionChange), this._selectAllCheckbox = this.dom.querySelector('[data-ln-table-col-select] input[type="checkbox"]') || this.dom.querySelector("[data-ln-table-col-select]"), this._selectAllCheckbox && this._selectAllCheckbox.tagName === "TH") {
      const v = document.createElement("input");
      v.type = "checkbox";
      const h = d.dom.querySelector('[data-ln-table-dict="select-all"]'), E = d.dom.getAttribute("data-ln-table-select-all-label") || (h ? h.textContent.trim() : null) || "Select all";
      v.setAttribute("aria-label", E), this._selectAllCheckbox.appendChild(v), this._selectAllCheckbox = v;
    }
    if (this._selectAllCheckbox && (this._onSelectAll = function() {
      const v = d._selectAllCheckbox.checked, h = d.tbody ? d.tbody.querySelectorAll("[data-ln-table-row]") : [], E = [];
      for (let A = 0; A < h.length; A++) {
        const C = h[A].getAttribute("data-ln-table-row-id"), T = h[A].querySelector("[data-ln-table-row-select]");
        C != null && (E.push(C), h[A].classList.toggle("ln-row-selected", v), T && (T.checked = v));
      }
      d.selectedIds = kn(d.selectedIds, E, v), d.selectedCount = d.selectedIds.size, x(d.dom, "ln-table:select-all", {
        table: d.name,
        selected: v
      }), x(d.dom, "ln-table:select", {
        table: d.name,
        selectedIds: d.selectedIds,
        count: d.selectedCount
      }), d._updateFooter();
    }, this._selectAllCheckbox.addEventListener("change", this._onSelectAll)), this.tbody) {
      const v = this.tbody.querySelectorAll("[data-ln-table-row]");
      for (let h = 0; h < v.length; h++) {
        const E = v[h].querySelector("[data-ln-table-row-select]"), A = v[h].getAttribute("data-ln-table-row-id");
        E && E.checked && A != null && (d.selectedIds = Tn(d.selectedIds, A, !0), v[h].classList.add("ln-row-selected"));
      }
      this.selectedCount = this.selectedIds.size, this.selectedCount > 0 && this._updateSelectAll();
    }
  }, S.prototype._disableSelection = function() {
    if (!this._selectableActive) return;
    this._selectableActive = !1, this.tbody && this._onSelectionChange && this.tbody.removeEventListener("change", this._onSelectionChange), this._selectAllCheckbox && this._onSelectAll && this._selectAllCheckbox.removeEventListener("change", this._onSelectAll);
    const d = this.dom.querySelector("[data-ln-table-col-select]");
    if (d) {
      const v = d.querySelector('input[type="checkbox"]');
      v && v.remove();
    }
    if (this._selectAllCheckbox = null, this.selectedIds = kn(this.selectedIds, Array.from(this.selectedIds), !1), this.selectedCount = 0, this.tbody) {
      const v = this.tbody.querySelectorAll("[data-ln-table-row]");
      for (let h = 0; h < v.length; h++) {
        v[h].classList.remove("ln-row-selected");
        const E = v[h].querySelector("[data-ln-table-row-select]");
        E && (E.checked = !1);
      }
    }
    this._updateFooter();
  }, S.prototype._updateFooter = function() {
    let d = 0, v = 0;
    this.isDataDriven ? (d = this._lastTotal != null ? this._lastTotal : this._data.length, v = this.visibleCount) : (d = this._data.length, v = this._filteredData.length);
    const h = v < d;
    if (this._totalSpan && r(this._totalSpan, d), this._filteredSpan && r(this._filteredSpan, h ? v : null), this._filteredWrap && this._filteredWrap.classList.toggle("hidden", !h), this._selectedSpan) {
      const E = this.selectedIds ? this.selectedIds.size : 0;
      r(this._selectedSpan, E > 0 ? E : null), this._selectedWrap && this._selectedWrap.classList.toggle("hidden", E === 0);
    }
  }, S.prototype.destroy = function() {
    this.dom[e] && (this._disableVirtualScroll(), this.dom.removeEventListener("ln-table:set-search", this._onSetSearch), this.dom.removeEventListener("ln-search:change", this._onSearchChange), this.dom.removeEventListener("ln-table:request-clear-filters", this._onRequestClearFilters), this.isDataDriven ? (this.dom.removeEventListener("ln-table:set-data", this._onSetData), this.dom.removeEventListener("ln-table:set-loading", this._onSetLoading), this.dom.removeEventListener("ln-table:request-revalidate", this._onRequestRevalidate), this.dom.removeEventListener("ln-table:page-failed", this._onPageFailed), this.dom.removeEventListener("ln-table:request-invalidate", this._onRequestInvalidate), this.dom.removeEventListener("ln-sort:change", this._onSort), this.tbody && (this.tbody.removeEventListener("click", this._onRowClick), this.tbody.removeEventListener("click", this._onRowAction))) : (this._emptyTbodyObserver && (this._emptyTbodyObserver.disconnect(), this._emptyTbodyObserver = null), this.dom.removeEventListener("ln-sort:change", this._onSort), this.dom.removeEventListener("ln-filter:change", this._onFilterChange)), this._onSelectionChange && this.tbody && this.tbody.removeEventListener("change", this._onSelectionChange), this._selectAllCheckbox && this._onSelectAll && this._selectAllCheckbox.removeEventListener("change", this._onSelectAll), this._colgroup && (this._colgroupOwned && this._colgroup.remove(), this._colgroup = null, this._colgroupOwned = !1), this.table && (this.table.style.tableLayout = ""), this._windowed && this._teardownWindow(), this.dom.classList.remove("ln-table--loading"), this.dom.removeAttribute("aria-busy"), this._loadingIndicator = null, this._data = [], this._filteredData = [], delete this.dom[e]);
  }, P(t, e, S, "ln-table", {
    attributes: _
  });
})();
(function() {
  const t = "data-ln-table-coordinator", e = "lnTableCoordinator";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-table-coordinator": { type: "marker", description: "Mounts table coordinator mediating between table, search, filter, and pagination" }
  };
  document.addEventListener("keydown", function(b) {
    if (b.key !== "/" || b.defaultPrevented || document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA" || document.activeElement.isContentEditable)) return;
    const _ = document.querySelector("[" + t + "] [data-ln-search-for]") || document.querySelector("[data-ln-search-for]");
    if (!_) return;
    const g = _.tagName === "INPUT" || _.tagName === "TEXTAREA" ? _ : _.querySelector('input[type="search"], input[type="text"], input');
    g && (b.preventDefault(), g.focus());
  });
  function u(b) {
    return !(b.hasAttribute("data-ln-search-hide") || b.hasAttribute("data-ln-filter-hide") || b.hidden || b.classList && b.classList.contains("hidden") || b.style && b.style.display === "none");
  }
  function p(b) {
    if (b._emptyEl) return b._emptyEl;
    const _ = b.dom.querySelector("template[data-ln-table-empty]");
    if (!_) return null;
    const g = _.content.firstElementChild;
    if (!g) return null;
    const c = document.importNode(g, !0);
    c.setAttribute("data-ln-table-empty", ""), c.classList.add("hidden"), c.hidden = !0;
    const r = b.dom.querySelector("table");
    return r ? ((r.closest(".table-container") || r).insertAdjacentElement("afterend", c), b._emptyEl = c, c) : null;
  }
  function f(b) {
    const _ = b.dom.querySelector("table");
    if (!_ || _.hasAttribute("data-ln-table") || _.parentElement && _.parentElement.hasAttribute("data-ln-table") || !b.dom.querySelector("template[data-ln-table-empty]")) return;
    const c = p(b);
    if (!c) return;
    const r = _.querySelectorAll("tbody tr");
    let n = !1;
    for (let w = 0; w < r.length; w++) {
      const S = r[w];
      if (!S.hasAttribute("data-ln-table-empty") && u(S)) {
        n = !0;
        break;
      }
    }
    r.length > 0 && !n ? (c.classList.remove("hidden"), c.hidden = !1) : (c.classList.add("hidden"), c.hidden = !0);
  }
  function s(b) {
    const _ = b.dom.querySelector("table");
    if (!_ || _.hasAttribute("data-ln-table") || _.parentElement && _.parentElement.hasAttribute("data-ln-table") || !b.dom.querySelector("template[data-ln-table-empty]")) return;
    const c = _.querySelector("tbody") || _, r = new MutationObserver(function() {
      f(b);
    });
    r.observe(c, {
      attributes: !0,
      attributeFilter: ["data-ln-search-hide", "data-ln-filter-hide", "hidden", "class", "style"],
      subtree: !0,
      childList: !0
    }), b._emptyObserver = r, f(b);
  }
  function l(b) {
    return this.dom = b, this._emptyEl = null, this._emptyObserver = null, m(this), s(this), this;
  }
  function a(b, _) {
    const g = _ ? '[data-ln-search-for="' + _ + '"]' : "[data-ln-search-for]", c = b.querySelector(g) || document.querySelector(g);
    return c ? c.tagName === "INPUT" || c.tagName === "TEXTAREA" ? c : c.querySelector("input, textarea") : null;
  }
  function o(b, _) {
    if (_) {
      const c = b.querySelectorAll('[data-ln-filter="' + _ + '"]');
      if (c.length > 0) return c;
      const r = document.querySelectorAll('[data-ln-filter="' + _ + '"]');
      if (r.length > 0) return r;
    }
    const g = b.querySelectorAll("[data-ln-filter]");
    return g.length > 0 ? g : document.querySelectorAll("[data-ln-filter]");
  }
  function m(b) {
    const _ = b.dom;
    function g(c) {
      const r = c.target;
      if (r && r.hasAttribute && (r.hasAttribute("data-ln-table") || r.tagName === "TABLE")) return r;
      const n = c.detail && c.detail.targetId || r && r.id;
      if (!n) return null;
      const y = typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(n) : n.replace(/(["\\])/g, "\\$1");
      return _.querySelector('[data-ln-table-source="' + y + '"]') || _.querySelector('[data-ln-table="' + y + '"]') || (_.id === n ? _ : null) || document.getElementById(n);
    }
    b._handlers = {
      // Query state is not forwarded here. The source owns search/filter/sort
      // (docs/architecture/shared-query.md) and ln-data-coordinator re-serves
      // every view bound to it — a second forwarder would fetch twice for one
      // user change. What is left is the header indicator, which is Layer 2
      // policy: ln-table never sets this class itself.
      filter: function(c) {
        if (!c.detail) return;
        const r = g(c);
        if (!r) return;
        const n = c.detail.key, y = c.detail.values || [], w = r.querySelectorAll("th");
        for (let S = 0; S < w.length; S++)
          if ((w[S].getAttribute("data-ln-table-filter-col") || w[S].getAttribute("data-ln-filter-col") || w[S].getAttribute("data-ln-filter-key") || w[S].getAttribute("data-ln-field")) === n) {
            const v = w[S].querySelector("[data-ln-table-col-filter]");
            v && v.classList.toggle("ln-filter-active", y.length > 0);
            break;
          }
        f(b);
      },
      // Clear-all has no ID binding of its own — resolve structurally,
      // scoped to this host only (never document-wide).
      clear: function(c) {
        const r = c.target.closest("[data-ln-table-clear], [data-ln-table-clear-all]");
        if (!r) return;
        const n = r.closest("[data-ln-table], table") || _.querySelector("[data-ln-table], table");
        if (!n) return;
        const y = n.lnTable && n.lnTable.name || n.id, w = n.querySelectorAll("th");
        for (let E = 0; E < w.length; E++) {
          const A = w[E].querySelector("[data-ln-table-col-filter]");
          A && A.classList.remove("ln-filter-active");
        }
        const S = n.getAttribute("data-ln-table-source") || n.id, d = S ? document.getElementById(S) || _.querySelector('[data-ln-data-coordinator="' + S + '"]') : null;
        if (d && d.hasAttribute("data-ln-search"))
          d.setAttribute("data-ln-search", "");
        else {
          const E = a(_, S);
          E && E.value !== "" && (E.value = "", E.dispatchEvent(new Event("input", { bubbles: !0 })));
        }
        const v = d && d.hasAttribute("data-ln-data-coordinator") ? d : d && d.closest ? d.closest("[data-ln-data-coordinator]") : null;
        v && v.getAttribute("data-ln-data-coordinator-search") && v.setAttribute("data-ln-data-coordinator-search", "");
        const h = o(_, S);
        for (let E = 0; E < h.length; E++) {
          const A = h[E].querySelector("[data-ln-filter-reset]");
          if (!A) continue;
          const C = h[E].querySelectorAll("input:not([data-ln-filter-reset]):checked").length > 0;
          (!A.checked || C) && (A.checked = !0, A.dispatchEvent(new Event("change", { bubbles: !0 })));
        }
        n.lnTable && !n.hasAttribute("data-ln-table-source") && x(n, "ln-table:request-clear-filters", { table: y }), f(b);
      }
    }, _.addEventListener("ln-filter:change", b._handlers.filter), _.addEventListener("click", b._handlers.clear);
  }
  l.prototype.destroy = function() {
    this.dom[e] && (this._emptyObserver && (this._emptyObserver.disconnect(), this._emptyObserver = null), this._emptyEl && (this._emptyEl.parentNode && this._emptyEl.remove(), this._emptyEl = null), this._handlers && (this.dom.removeEventListener("ln-filter:change", this._handlers.filter), this.dom.removeEventListener("click", this._handlers.clear), this._handlers = null), delete this.dom[e]);
  }, P(t, e, l, "ln-table-coordinator", {
    attributes: i
  });
})();
(function() {
  const t = "data-ln-list", e = "lnList", i = "data-ln-list-empty";
  if (window[e] !== void 0) return;
  function a(d) {
    const v = d[e];
    if (!v || !v.isDataDriven) return;
    const h = d.hasAttribute("data-ln-list-window");
    h && !v._windowed ? (v._enterWindowedMode(), v._kickWindowInitial()) : !h && v._windowed ? v._exitWindowedMode() : h && v._windowed && v._cache.configure({ windowSize: v._windowSize });
  }
  function o(d) {
    const v = d[e];
    !v || !v.isDataDriven || !v._windowed || !v._cache || v._cache.configure({ pageSize: v._windowPage });
  }
  function m(d) {
    const v = d[e];
    !v || !v.isDataDriven || !v._windowed || !v._cache || v._cache.configure({ threshold: v._windowThreshold });
  }
  function b(d) {
    const v = d[e];
    !v || !v.isDataDriven || !v._windowed || !v._cache || !(v._declaredTotal >= 0) || v._cache.setGrandTotal(v._declaredTotal);
  }
  const _ = {
    "data-ln-list": { prop: "name", type: "string", read: V, fallback: "", description: "List instance name or identifier" },
    "data-ln-list-source": { prop: "source", type: "string", read: V, fallback: "", description: "Source store or coordinator addressing" },
    "data-ln-list-selectable": { prop: "_selectable", type: "boolean", read: Et, description: "Enables item selection controls" },
    "data-ln-list-window": { prop: "_windowSize", type: "integer", fallback: 1e3, min: 10, effect: a, description: "Virtual scrolling window size in items" },
    "data-ln-list-window-page": { prop: "_windowPage", type: "integer", fallback: 200, min: 5, effect: o, description: "Virtual scrolling slice page size" },
    "data-ln-list-window-threshold": { prop: "_windowThreshold", type: "integer", fallback: 25, min: 0, effect: m, description: "Scroll threshold margin in items to trigger page fetch" },
    "data-ln-list-count": { prop: "_declaredTotal", type: "integer", min: 0, effect: b, description: "Total item count override for virtual scrollbar calculation" },
    "data-ln-list-empty": { type: "marker", description: "Container for list empty state" },
    "data-ln-list-field": { type: "string", description: "Field name mapping for list item binding" }
  }, g = Y(_);
  function c(d, v) {
    if (d == null || isNaN(d)) return "";
    try {
      return new Intl.NumberFormat(tt(v)).format(d);
    } catch {
      return String(d);
    }
  }
  function r(d) {
    let v = d;
    for (; v && v !== document.body && v !== document.documentElement; ) {
      const E = getComputedStyle(v).overflowY;
      if (E === "auto" || E === "scroll") return v;
      v = v.parentElement;
    }
    return null;
  }
  function n(d) {
    const v = d._scrollContainer || r(d.dom);
    return {
      container: v,
      top: v ? v.scrollTop : window.scrollY
    };
  }
  function y(d) {
    d.container ? d.container.scrollTop = d.top : window.scrollTo(window.scrollX, d.top);
  }
  function w(d) {
    if (!d) return 0;
    const v = getComputedStyle(d), h = parseFloat(v.marginTop) || 0, E = parseFloat(v.marginBottom) || 0;
    return d.offsetHeight + h + E;
  }
  function S(d) {
    this.dom = d, X(this, d, g), this.tbody = d.querySelector("[data-ln-list-body]") || d, this.isDataDriven = d.hasAttribute("data-ln-list-source"), this._totalSpan = d.querySelector("[data-ln-list-total]"), this._filteredSpan = d.querySelector("[data-ln-list-filtered]"), this._filteredSpan && (this._filteredWrap = this._filteredSpan.parentElement !== d ? this._filteredSpan.parentElement : null), this._selectedSpan = d.querySelector("[data-ln-list-selected]"), this._selectedSpan && (this._selectedWrap = this._selectedSpan.parentElement !== d ? this._selectedSpan.parentElement : null), this._data = [], this._filteredData = [], this.selectedIds = /* @__PURE__ */ new Set(), this._searchTerm = "", this._filters = {}, this._sortField = null, this._sortDir = null, this._virtual = !1, this._itemHeight = 0, this._vStart = -1, this._vEnd = -1, this._rafId = null, this._scrollHandler = null, this._resizeHandler = null, this._scrollContainer = null, this.isUl = this.tbody.tagName === "UL" || this.tbody.tagName === "OL";
    const v = this;
    return this._onSetSearch = function(h) {
      const E = (h.detail && h.detail.query != null ? h.detail.query : h.detail && h.detail.term != null ? h.detail.term : "").trim();
      if (v.isDataDriven)
        v.currentSearch = E, x(d, "ln-list:search", {
          list: v.name,
          query: v.currentSearch
        }), v._requestData();
      else {
        const A = E.toLowerCase();
        if (A === v._searchTerm) return;
        v._searchTerm = A, v._applyFilterAndSort(), v._vStart = -1, v._vEnd = -1, v._render(), v._updateFooter(), x(d, "ln-list:filter", {
          term: v._searchTerm,
          matched: v._filteredData.length,
          total: v._data.length
        });
      }
    }, d.addEventListener("ln-list:set-search", this._onSetSearch), this._onSearchChange = function(h) {
      h.preventDefault(), v._onSetSearch(h);
    }, d.addEventListener("ln-search:change", this._onSearchChange), this._onRequestClearFilters = function() {
      v.isDataDriven ? (v.currentFilters = {}, v.currentSearch = "", x(d, "ln-list:clear-filters", { list: v.name }), v._requestData()) : (v._searchTerm = "", v._filters = {}, v._sortField = null, v._sortDir = null, v._applyFilterAndSort(), v._vStart = -1, v._vEnd = -1, v._render(), v._updateFooter(), x(d, "ln-list:filter", {
        term: "",
        matched: v._filteredData.length,
        total: v._data.length
      }));
    }, d.addEventListener("ln-list:request-clear-filters", this._onRequestClearFilters), this._selectableActive = !1, this._selectable && this._enableSelection(), this.isDataDriven ? (this.isLoaded = !1, this.totalCount = 0, this.visibleCount = 0, this.currentSort = null, this.currentFilters = {}, this.currentSearch = "", this._lastTotal = 0, this._lastFiltered = 0, this._hasInitialSeed = !1, this._windowed = !1, this._cache = null, d.hasAttribute("data-ln-list-window") && this._enterWindowedMode(), this._onSetData = function(h) {
      const E = h.detail || {}, A = E.data || [], C = E.total != null ? E.total : A.length;
      if (!(v._hasInitialSeed && !v.isLoaded && A.length === 0 && C === 0)) {
        if (v._windowed) {
          v._cache.ingest(E) && d.classList.remove("ln-list--loading");
          return;
        }
        v._data = A, v._lastTotal = C, v._lastFiltered = E.filtered != null ? E.filtered : v._data.length, v.totalCount = v._lastTotal, v.visibleCount = v._lastFiltered, v.isLoaded = !0, v._hasInitialSeed = !1, d.classList.remove("ln-list--loading"), v._vStart = -1, v._vEnd = -1, v._applyFilterAndSort(), v._render(), v._updateFooter(), x(d, "ln-list:rendered", {
          list: v.name,
          total: v.totalCount,
          visible: v.visibleCount
        });
      }
    }, d.addEventListener("ln-list:set-data", this._onSetData), this._onSetLoading = function(h) {
      const E = h.detail && h.detail.loading;
      d.classList.toggle("ln-list--loading", !!E), E && (v.isLoaded = !1);
    }, d.addEventListener("ln-list:set-loading", this._onSetLoading), this._onPageFailed = function(h) {
      !v._windowed || !v._cache || v._cache.release(h.detail && h.detail.offset);
    }, d.addEventListener("ln-list:page-failed", this._onPageFailed), this._onRequestRevalidate = function() {
      !v._windowed || !v._cache || v._cache.revalidate();
    }, d.addEventListener("ln-list:request-revalidate", this._onRequestRevalidate), this._onRequestInvalidate = function() {
      !v._windowed || !v._cache || v._requestData();
    }, d.addEventListener("ln-list:request-invalidate", this._onRequestInvalidate), this._onSort = function(h) {
      !h.detail || h.detail.field == null || (h.preventDefault(), v.currentSort = h.detail.direction === "none" ? null : { field: h.detail.field, direction: h.detail.direction }, v._requestData());
    }, d.addEventListener("ln-sort:change", this._onSort), this._onItemClick = function(h) {
      if (h.target.closest("[data-ln-item-select]") || h.target.closest("[data-ln-item-action]") || h.target.closest("a") || h.target.closest("button") || h.ctrlKey || h.metaKey || h.button === 1) return;
      const E = h.target.closest("[data-ln-item]");
      if (!E) return;
      const A = E.getAttribute("data-ln-item-id"), C = E._lnRecord || {};
      x(d, "ln-list:item-click", {
        list: v.name,
        id: A,
        record: C
      });
    }, this.tbody && this.tbody.addEventListener("click", this._onItemClick), this._onItemAction = function(h) {
      const E = h.target.closest("[data-ln-item-action]");
      if (!E) return;
      const A = E.closest("[data-ln-item]");
      if (!A) return;
      const C = E.getAttribute("data-ln-item-action"), T = A.getAttribute("data-ln-item-id"), k = A._lnRecord || {};
      x(d, "ln-list:item-action", {
        list: v.name,
        id: T,
        action: C,
        record: k
      });
    }, this.tbody && this.tbody.addEventListener("click", this._onItemAction), this.tbody && this.tbody.children.length > 0 && this._parseChildren(), this._windowed ? this._kickWindowInitial() : x(d, "ln-list:request-data", {
      list: this.name,
      sort: this.currentSort,
      filters: this.currentFilters,
      search: this.currentSearch
    })) : (this._emptyObserver = null, this.tbody && this.tbody.children.length > 0 ? this._parseChildren() : this.tbody && (this._emptyObserver = new MutationObserver(function() {
      v.tbody.children.length > 0 && (v._emptyObserver.disconnect(), v._emptyObserver = null, v._parseChildren());
    }), this._emptyObserver.observe(this.tbody, { childList: !0 })), this._onFilterChange = function(h) {
      if (h.preventDefault(), !h.detail) return;
      const E = h.detail.key, A = h.detail.values || [];
      if (E) {
        if (A.length === 0)
          delete v._filters[E];
        else {
          const C = [];
          for (let T = 0; T < A.length; T++)
            C.push(A[T].toLowerCase());
          v._filters[E] = C;
        }
        v._applyFilterAndSort(), v._vStart = -1, v._vEnd = -1, v._render(), v._updateFooter(), x(d, "ln-list:filter", {
          term: v._searchTerm,
          matched: v._filteredData.length,
          total: v._data.length
        });
      }
    }, d.addEventListener("ln-filter:change", this._onFilterChange), this._onSort = function(h) {
      if (!h.detail || h.detail.field == null) return;
      h.preventDefault();
      const E = h.detail.direction === "none" ? null : h.detail.direction;
      v._sortField = E === null ? null : h.detail.field, v._sortDir = E, v._applyFilterAndSort(), v._vStart = -1, v._vEnd = -1, v._render(), v._updateFooter(), x(d, "ln-list:sorted", {
        field: v._sortField,
        direction: h.detail && h.detail.direction,
        matched: v._filteredData.length,
        total: v._data.length
      });
    }, d.addEventListener("ln-sort:change", this._onSort)), this;
  }
  S.prototype._parseChildren = function() {
    const d = Array.from(this.tbody.children).filter((v) => !v.classList.contains("ln-list__spacer"));
    this._data = [], d.length > 0 && (this._itemHeight = w(d[0]) || 50);
    for (let v = 0; v < d.length; v++) {
      const h = d[v], E = h.getAttribute("data-ln-item-id") || h.getAttribute("id"), A = h.textContent.trim().toLowerCase();
      let C = null;
      if (this.isDataDriven) {
        C = {}, E != null && (C.id = E);
        const I = h.querySelectorAll("[data-ln-list-field]");
        for (let q = 0; q < I.length; q++) {
          const D = I[q], N = D.getAttribute("data-ln-list-field");
          N && (C[N] = yt(D));
        }
      }
      const T = {}, k = h.querySelectorAll("[data-ln-list-field], [data-ln-field]");
      for (let I = 0; I < k.length; I++) {
        const q = k[I], D = q.getAttribute("data-ln-list-field") || q.getAttribute("data-ln-field");
        D && (T[D] = yt(q));
      }
      for (let I = 0; I < h.attributes.length; I++) {
        const q = h.attributes[I];
        if (q.name.startsWith("data-") && !q.name.startsWith("data-ln-")) {
          const D = q.name.slice(5);
          D && (T[D] = q.value);
        }
      }
      this._data.push({
        html: h.outerHTML,
        id: E,
        searchText: A,
        fields: T,
        ...C || {}
      });
    }
    this._filteredData = this._data.slice(), this._data.length > 0 && (this._hasInitialSeed = !0), this.isDataDriven && (this._lastTotal = this._data.length, this._lastFiltered = this._data.length, this.totalCount = this._data.length, this.visibleCount = this._data.length, this._updateFooter()), this._render(), x(this.dom, "ln-list:ready", {
      total: this._data.length
    });
  }, S.prototype._applyFilterAndSort = function() {
    if (this.isDataDriven)
      this._filteredData = this._data ? this._data.slice() : [], this.visibleCount = this.isDataDriven && this._lastFiltered != null ? this._lastFiltered : this._filteredData.length;
    else {
      const d = this._searchTerm, v = d ? d.split(/\s+/).filter(Boolean) : [], h = this._filters || {}, E = Object.keys(h).length > 0;
      if (v.length === 0 && !E ? this._filteredData = this._data.slice() : this._filteredData = this._data.filter(function(A) {
        if (v.length > 0 && !v.every(function(T) {
          return A.searchText && A.searchText.indexOf(T) !== -1;
        }))
          return !1;
        if (E)
          for (const C in h) {
            const T = h[C];
            if (T && T.length > 0) {
              const k = A.fields && A.fields[C] !== void 0 ? A.fields[C] : A[C] !== void 0 ? A[C] : null, I = k != null ? String(k).toLowerCase() : "";
              if (T.indexOf(I) === -1) return !1;
            }
          }
        return !0;
      }), this._sortField && this._sortDir) {
        const A = this._sortField, C = this._sortDir === "desc" ? -1 : 1, T = typeof Intl < "u" ? new Intl.Collator(tt(this.dom), { sensitivity: "base" }) : null, k = this._filteredData.map(function(q) {
          return q.fields && q.fields[A] !== void 0 ? q.fields[A] : q[A];
        }), I = ge(k);
        this._filteredData.sort(function(q, D) {
          const N = q.fields && q.fields[A] !== void 0 ? q.fields[A] : q[A], M = D.fields && D.fields[A] !== void 0 ? D.fields[A] : D[A];
          return _e(N, M, I, T) * C;
        });
      }
    }
  }, S.prototype._render = function() {
    if (this.tbody)
      if (this.isDataDriven) {
        if (this._windowed) {
          this._renderWindowed();
          return;
        }
        const d = this._lastTotal, v = this.visibleCount;
        if (d === 0 || this._filteredData.length === 0 || v === 0) {
          this._disableVirtualScroll(), this._showEmptyState();
          return;
        }
        this._filteredData.length > 200 ? (this._enableVirtualScroll(), this._renderVirtual()) : (this._disableVirtualScroll(), this._renderAll());
      } else {
        const d = this._filteredData.length;
        d === 0 && (this._searchTerm || Object.keys(this._filters || {}).length > 0) ? (this._disableVirtualScroll(), this._showEmptyState()) : d > 200 ? (this._enableVirtualScroll(), this._renderVirtual()) : (this._disableVirtualScroll(), this._renderAll());
      }
  }, S.prototype._renderAll = function() {
    if (this.isDataDriven) {
      const d = this._filteredData, v = document.createDocumentFragment();
      for (let E = 0; E < d.length; E++) {
        const A = this._buildItem(d[E]);
        A && v.appendChild(A);
      }
      const h = n(this);
      this.tbody.replaceChildren(v), y(h), this._selectable && this._updateSelectAll();
    } else {
      const d = [], v = this._filteredData;
      for (let E = 0; E < v.length; E++) d.push(v[E].html);
      const h = n(this);
      this.tbody.innerHTML = d.join(""), y(h), this._selectable && this._restoreSelection();
    }
  }, S.prototype._readGridLayout = function() {
    const d = getComputedStyle(this.tbody), v = d.gridTemplateColumns;
    let h = 1;
    if (v && v !== "none") {
      const A = v.trim().split(/\s+/).filter(Boolean);
      A.length > 0 && (h = A.length);
    }
    const E = parseFloat(d.rowGap);
    return { columns: h, rowGap: isNaN(E) ? 0 : E };
  }, S.prototype._measureItemHeight = function() {
    if (this._windowed) {
      const d = this._cache.peek(), v = d ? this._buildItem(d) : this._buildPlaceholderItem();
      v && (this.tbody.textContent = "", this.tbody.appendChild(v), this._itemHeight = w(v) || 50, this.tbody.textContent = "");
    } else if (this.isDataDriven) {
      if (this._data.length > 0) {
        const d = this._buildItem(this._data[0]);
        d && (this.tbody.textContent = "", this.tbody.appendChild(d), this._itemHeight = w(d) || 50, this.tbody.textContent = "");
      }
    } else {
      const d = this.tbody.children;
      d.length > 0 && (this._itemHeight = w(d[0]) || 50);
    }
  }, S.prototype._enableVirtualScroll = function() {
    if (this._virtual) return;
    this._virtual = !0, this._vStart = -1, this._vEnd = -1;
    const d = this;
    this._itemHeight || this._measureItemHeight(), this._scrollContainer = r(this.dom);
    const v = this._scrollContainer || window;
    this._scrollHandler = function() {
      d._rafId || (d._rafId = requestAnimationFrame(function() {
        d._rafId = null, d._windowed ? d._renderWindowed() : d._renderVirtual();
      }));
    }, this._resizeRafId = null, this._resizeHandler = function() {
      d._resizeRafId || (d._resizeRafId = requestAnimationFrame(function() {
        d._resizeRafId = null, d._itemHeight = 0, d._measureItemHeight(), d._vStart = -1, d._vEnd = -1, d._windowed ? d._renderWindowed() : d._renderVirtual();
      }));
    }, v.addEventListener("scroll", this._scrollHandler, { passive: !0 }), window.addEventListener("resize", this._resizeHandler, { passive: !0 });
  }, S.prototype._disableVirtualScroll = function() {
    this._virtual && (this._virtual = !1, this._scrollHandler && ((this._scrollContainer || window).removeEventListener("scroll", this._scrollHandler), this._scrollHandler = null), this._resizeHandler && (window.removeEventListener("resize", this._resizeHandler), this._resizeHandler = null), this._resizeRafId && (cancelAnimationFrame(this._resizeRafId), this._resizeRafId = null), this._scrollContainer = null, this._rafId && (cancelAnimationFrame(this._rafId), this._rafId = null), this._vStart = -1, this._vEnd = -1);
  }, S.prototype._renderVirtual = function() {
    const d = this._filteredData, v = d.length, h = this._itemHeight;
    if (!h || !v) return;
    const E = this._scrollContainer;
    let A, C;
    if (E) {
      const Z = this.tbody.getBoundingClientRect(), $ = E.getBoundingClientRect(), z = E === this.tbody ? 0 : Z.top - $.top + E.scrollTop;
      A = E.scrollTop - z, C = E.clientHeight;
    } else {
      const $ = this.tbody.getBoundingClientRect().top + window.scrollY;
      A = window.scrollY - $, C = window.innerHeight;
    }
    const T = this._readGridLayout(), k = T.columns, I = T.rowGap, q = h + I, D = Math.ceil(v / k);
    let N = Math.max(0, Math.floor(A / q) - 15);
    N = Math.min(N, D);
    const M = Math.ceil(C / q) + 30, H = Math.min(N + M, D), j = Math.min(N * k, v), W = Math.min(H * k, v);
    if (j === this._vStart && W === this._vEnd) return;
    this._vStart = j, this._vEnd = W;
    const G = N * q, et = (D - H) * q;
    if (this.isDataDriven) {
      const Z = document.createDocumentFragment();
      if (G > 0) {
        const z = document.createElement(this.isUl ? "li" : "div");
        z.className = "ln-list__spacer", z.setAttribute("aria-hidden", "true"), z.style.height = G + "px", Z.appendChild(z);
      }
      for (let z = j; z < W; z++) {
        const St = this._buildItem(d[z]);
        St && Z.appendChild(St);
      }
      if (et > 0) {
        const z = document.createElement(this.isUl ? "li" : "div");
        z.className = "ln-list__spacer", z.setAttribute("aria-hidden", "true"), z.style.height = et + "px", Z.appendChild(z);
      }
      const $ = n(this);
      this.tbody.replaceChildren(Z), y($), this._selectable && this._updateSelectAll();
    } else {
      let Z = "";
      G > 0 && (Z += `<${this.isUl ? "li" : "div"} class="ln-list__spacer" aria-hidden="true" style="height:${G}px"></${this.isUl ? "li" : "div"}>`);
      for (let z = j; z < W; z++)
        Z += d[z].html;
      et > 0 && (Z += `<${this.isUl ? "li" : "div"} class="ln-list__spacer" aria-hidden="true" style="height:${et}px"></${this.isUl ? "li" : "div"}>`);
      const $ = n(this);
      this.tbody.innerHTML = Z, y($), this._selectable && this._restoreSelection();
    }
  }, S.prototype._buildPlaceholderItem = function() {
    const d = document.createElement(this.isUl ? "li" : "div");
    return d.className = "ln-list__placeholder", d.setAttribute("aria-hidden", "true"), d.style.height = this._itemHeight + "px", d;
  }, S.prototype._renderWindowed = function() {
    if (this.isLoaded && this._cache.logicalTotal === 0) {
      this._disableVirtualScroll(), this._showEmptyState();
      return;
    }
    this._virtual || this._enableVirtualScroll();
    const d = this._itemHeight;
    if (!d) return;
    const v = this._scrollContainer;
    let h, E;
    if (v) {
      const $ = this.tbody.getBoundingClientRect(), z = v.getBoundingClientRect(), St = v === this.tbody ? 0 : $.top - z.top + v.scrollTop;
      h = v.scrollTop - St, E = v.clientHeight;
    } else {
      const z = this.tbody.getBoundingClientRect().top + window.scrollY;
      h = window.scrollY - z, E = window.innerHeight;
    }
    const A = this._readGridLayout(), C = A.columns, T = A.rowGap, k = d + T, I = this._cache.logicalTotal, q = Math.ceil(I / C);
    let D = Math.max(0, Math.floor(h / k) - 15);
    D = Math.min(D, q);
    const N = Math.ceil(E / k) + 30, M = Math.min(D + N, q), H = Math.min(D * C, I), j = Math.min(M * C, I), W = D * k, G = (q - M) * k, et = document.createDocumentFragment();
    if (W > 0) {
      const $ = document.createElement(this.isUl ? "li" : "div");
      $.className = "ln-list__spacer", $.setAttribute("aria-hidden", "true"), $.style.height = W + "px", et.appendChild($);
    }
    for (let $ = H; $ < j; $++)
      if (this._cache.has($)) {
        const z = this._buildItem(this._cache.get($));
        z && et.appendChild(z);
      } else
        et.appendChild(this._buildPlaceholderItem());
    if (G > 0) {
      const $ = document.createElement(this.isUl ? "li" : "div");
      $.className = "ln-list__spacer", $.setAttribute("aria-hidden", "true"), $.style.height = G + "px", et.appendChild($);
    }
    const Z = n(this);
    this.tbody.replaceChildren(et), y(Z), this._vStart = H, this._vEnd = j, this._cache.ensure(H, j);
  }, S.prototype._showEmptyState = function() {
    let d = null;
    if (this.isDataDriven) {
      const v = this._lastTotal != null ? this._lastTotal : this._data.length, E = this.visibleCount === 0 && v > 0, A = E ? this.name + "-empty-filtered" : this.name + "-empty";
      if (d = it(this.dom, A, "ln-list"), !d) {
        const C = this.dom.querySelector("template[data-ln-empty], template[data-ln-list-empty]");
        if (C) {
          const T = E ? "search" : "initial", k = C.content.querySelector(`[data-ln-empty-when="${T}"]`) || C.content.firstElementChild;
          k && (d = document.importNode(k, !0));
        }
      }
    } else {
      const v = this.dom.querySelector(`template[${i}]`);
      if (v) {
        const h = v.content.firstElementChild;
        h && (d = document.importNode(h, !0));
      }
    }
    if (d)
      if (d.tagName === "LI" || d.tagName === "TR")
        this.tbody.replaceChildren(d);
      else {
        const v = document.createElement(this.isUl ? "li" : "div");
        v.appendChild(d), this.tbody.replaceChildren(v);
      }
    else
      this.tbody.replaceChildren();
    x(this.dom, "ln-list:empty", {
      term: this.isDataDriven ? this.currentSearch || "" : this._searchTerm,
      total: this.isDataDriven ? this._lastTotal != null ? this._lastTotal : this._data.length : this._data.length
    });
  }, S.prototype._buildItem = function(d) {
    let v = it(this.dom, this.name + "-row", "ln-list");
    if (!v) {
      const E = this.dom.querySelector("template[data-ln-item]");
      E && (v = document.importNode(E.content, !0));
    }
    let h = v ? v.querySelector("[data-ln-item]") || v.firstElementChild : null;
    if (h)
      te(h, d), dt(h, d);
    else if (d && d.html) {
      const E = document.createElement(this.isUl ? "ul" : "div");
      E.innerHTML = d.html, h = E.firstElementChild;
    } else if (h = document.createElement(this.isUl ? "li" : "div"), h.setAttribute("data-ln-item", ""), d && typeof d == "object") {
      for (const E in d)
        if (E !== "html" && d[E] != null) {
          const A = document.createElement("span");
          A.setAttribute("data-ln-field", E), A.textContent = String(d[E]), h.appendChild(A);
        }
    }
    if (h._lnRecord = d, d && d.id != null && (h.setAttribute("data-ln-item-id", d.id), this._selectable && this.selectedIds.has(String(d.id)))) {
      h.classList.add("ln-item-selected");
      const E = h.querySelector("[data-ln-item-select]");
      E && (E.checked = !0);
    }
    return h;
  }, S.prototype._restoreSelection = function() {
    if (!this.tbody) return;
    const d = this.tbody.querySelectorAll("[data-ln-item]");
    for (let v = 0; v < d.length; v++) {
      const h = d[v].getAttribute("data-ln-item-id"), E = h != null && this.selectedIds.has(String(h));
      d[v].classList.toggle("ln-item-selected", E);
      const A = d[v].querySelector("[data-ln-item-select]");
      A && (A.checked = E);
    }
    this._updateSelectAll();
  }, S.prototype._enableSelection = function() {
    if (this._selectableActive) return;
    this._selectableActive = !0;
    const d = this;
    this._onSelectionChange = function(v) {
      const h = v.target.closest("[data-ln-item-select]");
      if (!h) return;
      const E = h.closest("[data-ln-item]");
      if (!E) return;
      const A = E.getAttribute("data-ln-item-id");
      A != null && (h.checked ? (d.selectedIds.add(String(A)), E.classList.add("ln-item-selected")) : (d.selectedIds.delete(String(A)), E.classList.remove("ln-item-selected")), d._updateSelectAll(), d._updateFooter(), x(d.dom, "ln-list:select", {
        list: d.name,
        selectedIds: d.selectedIds,
        count: d.selectedIds.size
      }));
    }, this.tbody.addEventListener("change", this._onSelectionChange), this._selectAllCheckbox = this.dom.querySelector("[data-ln-list-select-all]"), this._selectAllCheckbox && (this._onSelectAll = function() {
      const v = d._selectAllCheckbox.checked, h = d.tbody.querySelectorAll("[data-ln-item]");
      for (let E = 0; E < h.length; E++) {
        const A = h[E], C = A.getAttribute("data-ln-item-id"), T = A.querySelector("[data-ln-item-select]");
        C != null && (v ? (d.selectedIds.add(String(C)), A.classList.add("ln-item-selected")) : (d.selectedIds.delete(String(C)), A.classList.remove("ln-item-selected")), T && (T.checked = v));
      }
      x(d.dom, "ln-list:select-all", { list: d.name, selected: v }), x(d.dom, "ln-list:select", {
        list: d.name,
        selectedIds: d.selectedIds,
        count: d.selectedIds.size
      }), d._updateFooter();
    }, this._selectAllCheckbox.addEventListener("change", this._onSelectAll));
  }, S.prototype._updateSelectAll = function() {
    if (!this._selectAllCheckbox) return;
    const d = this.tbody.querySelectorAll("[data-ln-item]");
    let v = d.length > 0;
    for (let h = 0; h < d.length; h++) {
      const E = d[h].getAttribute("data-ln-item-id");
      if (E != null && !this.selectedIds.has(String(E))) {
        v = !1;
        break;
      }
    }
    this._selectAllCheckbox.checked = v;
  }, S.prototype._requestData = function() {
    if (this._windowed) {
      this.dom.classList.add("ln-list--loading"), this._cache.invalidate({
        sort: this.currentSort,
        filters: this.currentFilters,
        search: this.currentSearch
      });
      return;
    }
    Mn(this, "ln-list:request-data", "list");
  }, S.prototype._enterWindowedMode = function() {
    const d = this, v = this.dom, h = parseInt(v.getAttribute("data-ln-list-window"), 10), E = parseInt(v.getAttribute("data-ln-list-window-page"), 10), A = parseInt(v.getAttribute("data-ln-list-window-threshold"), 10);
    this._onCacheChange = function() {
      !d._windowed || !d._cache || (d.totalCount = d._cache.grandTotal, d.visibleCount = d._cache.logicalTotal, d._lastTotal = d._cache.grandTotal, d.isLoaded = !0, d._vStart = -1, d._vEnd = -1, d._render(), d._updateFooter(), x(v, "ln-list:rendered", {
        list: d.name,
        total: d.totalCount,
        visible: d.visibleCount
      }));
    }, this._renderBatch = Ht(this._onCacheChange), this._cache = ti({
      windowSize: h > 0 ? h : 1e3,
      pageSize: E > 0 ? E : 200,
      threshold: A >= 0 ? A : 25,
      fetchDebounce: 120,
      requestPage: function(C, T, k) {
        x(v, "ln-list:request-data", {
          list: d.name,
          sort: C.sort,
          filters: C.filters,
          search: C.search,
          offset: T,
          limit: k,
          queryGen: d._cache.queryGen
        });
      },
      onChange: this._renderBatch
    }), this._windowed = !0, this._selectable && this._selectAllCheckbox && this._selectAllCheckbox.classList.add("hidden");
  }, S.prototype._kickWindowInitial = function() {
    if (this._data.length > 0) {
      const d = parseInt(this.dom.getAttribute("data-ln-list-count"), 10), v = d > 0 ? d : this._data.length;
      this._cache.ingest({
        data: this._data,
        offset: 0,
        total: v,
        filtered: v
      });
    } else
      this.dom.classList.add("ln-list--loading"), this._cache.requestInitial({
        sort: this.currentSort,
        filters: this.currentFilters,
        search: this.currentSearch
      });
  }, S.prototype._exitWindowedMode = function() {
    this._disableVirtualScroll(), this._cache && this._cache.destroy(), this._cache = null, this._windowed = !1, this._renderBatch = null, this._onCacheChange = null, this._selectAllCheckbox && this._selectAllCheckbox.classList.remove("hidden"), this._itemHeight = 0, this._vStart = -1, this._vEnd = -1, this._data = [], this._filteredData = [], this.dom.classList.add("ln-list--loading"), this._requestData();
  }, S.prototype._updateFooter = function() {
    let d = 0, v = 0;
    this.isDataDriven ? (d = this._lastTotal != null ? this._lastTotal : this._data.length, v = this.visibleCount) : (d = this._data.length, v = this._filteredData.length);
    const h = v < d;
    if (this._totalSpan && (this._totalSpan.textContent = c(d, this.dom)), this._filteredSpan && (this._filteredSpan.textContent = h ? c(v, this.dom) : ""), this._filteredWrap && this._filteredWrap.classList.toggle("hidden", !h), this._selectedSpan) {
      const E = this.selectedIds ? this.selectedIds.size : 0;
      this._selectedSpan.textContent = E > 0 ? c(E, this.dom) : "", this._selectedWrap && this._selectedWrap.classList.toggle("hidden", E === 0);
    }
  }, S.prototype.destroy = function() {
    this.dom[e] && (this._disableVirtualScroll(), this.dom.removeEventListener("ln-list:set-search", this._onSetSearch), this.dom.removeEventListener("ln-search:change", this._onSearchChange), this.dom.removeEventListener("ln-list:request-clear-filters", this._onRequestClearFilters), this.isDataDriven ? (this._cache && this._cache.destroy(), this.dom.removeEventListener("ln-list:set-data", this._onSetData), this.dom.removeEventListener("ln-list:set-loading", this._onSetLoading), this.dom.removeEventListener("ln-list:page-failed", this._onPageFailed), this.dom.removeEventListener("ln-list:request-revalidate", this._onRequestRevalidate), this.dom.removeEventListener("ln-list:request-invalidate", this._onRequestInvalidate), this.dom.removeEventListener("ln-sort:change", this._onSort), this.tbody && (this.tbody.removeEventListener("click", this._onItemClick), this.tbody.removeEventListener("click", this._onItemAction))) : (this._emptyObserver && (this._emptyObserver.disconnect(), this._emptyObserver = null), this._onFilterChange && this.dom.removeEventListener("ln-filter:change", this._onFilterChange), this._onSort && this.dom.removeEventListener("ln-sort:change", this._onSort)), this._onSelectionChange && this.tbody && this.tbody.removeEventListener("change", this._onSelectionChange), this._selectAllCheckbox && this._onSelectAll && this._selectAllCheckbox.removeEventListener("change", this._onSelectAll), this._data = [], this._filteredData = [], delete this.dom[e]);
  }, P(t, e, S, "ln-list", {
    attributes: _
  });
})();
(function() {
  const t = "data-ln-circular-progress", e = "lnCircularProgress";
  if (window[e] !== void 0) return;
  function i(_) {
    const g = _[e];
    g && b.call(g);
  }
  const u = {
    "data-ln-circular-progress": { type: "float", fallback: 0, min: 0, effect: i, description: "Current circular progress value" },
    "data-ln-circular-progress-max": { type: "float", fallback: 100, min: 0, effect: i, description: "Maximum circular progress scale value" },
    "data-ln-circular-progress-label": { type: "string", effect: i, description: "Text label format or template inside circular progress" }
  }, p = "http://www.w3.org/2000/svg", f = 36, s = 16, l = 2 * Math.PI * s;
  function a(_) {
    return this.dom = _, this.svg = null, this.trackCircle = null, this.progressCircle = null, this.labelEl = null, m.call(this), b.call(this), this;
  }
  a.prototype.destroy = function() {
    this.dom[e] && (this.svg && this.svg.remove(), this.labelEl && this.labelEl.remove(), delete this.dom[e]);
  };
  function o(_, g) {
    const c = document.createElementNS(p, _);
    for (const [r, n] of Object.entries(g))
      c.setAttribute(r, n);
    return c;
  }
  function m() {
    this.svg = o("svg", {
      viewBox: "0 0 " + f + " " + f,
      width: f,
      height: f
    }), this.svg.classList.add("ln-circular-progress__svg"), this.trackCircle = o("circle", {
      cx: f / 2,
      cy: f / 2,
      r: s,
      fill: "none",
      "stroke-width": "3"
    }), this.trackCircle.classList.add("ln-circular-progress__track"), this.progressCircle = o("circle", {
      cx: f / 2,
      cy: f / 2,
      r: s,
      fill: "none",
      "stroke-width": "3",
      "stroke-linecap": "round",
      "stroke-dasharray": l,
      "stroke-dashoffset": l,
      transform: "rotate(-90 " + f / 2 + " " + f / 2 + ")"
    }), this.progressCircle.classList.add("ln-circular-progress__fill"), this.svg.appendChild(this.trackCircle), this.svg.appendChild(this.progressCircle), this.labelEl = document.createElement("strong"), this.labelEl.classList.add("ln-circular-progress__label"), this.dom.appendChild(this.svg), this.dom.appendChild(this.labelEl);
  }
  function b() {
    const _ = this.dom.getAttribute("data-ln-circular-progress"), g = this.dom.getAttribute("data-ln-circular-progress-max"), c = ai(_, g || 100), r = l - c.percentage / 100 * l;
    this.progressCircle.setAttribute("stroke-dashoffset", r);
    const n = this.dom.getAttribute("data-ln-circular-progress-label"), y = n !== null ? n : Math.round(c.percentage) + "%";
    this.labelEl.textContent = y, this.dom.setAttribute("role", "progressbar"), this.dom.setAttribute("aria-valuemin", String(c.min)), this.dom.setAttribute("aria-valuemax", String(c.max)), this.dom.setAttribute("aria-valuenow", String(c.clampedValue)), this.dom.setAttribute("aria-valuetext", y), x(this.dom, "ln-circular-progress:change", {
      target: this.dom,
      value: c.value,
      max: c.max,
      percentage: c.percentage
    });
  }
  P(t, e, a, "ln-circular-progress", {
    attributes: u
  });
})();
(function() {
  const t = "data-ln-sortable", e = "lnSortable", i = "data-ln-sortable-handle";
  if (window[e] !== void 0) return;
  const u = {
    "data-ln-sortable": { effect: f, type: "enum", values: ["enabled", "disabled"], fallback: "enabled", description: "Enables drag-and-drop item reordering or disables when set to disabled" },
    "data-ln-sortable-handle": { type: "marker", description: "Designates an element as the drag handle for its parent sortable item" }
  };
  function p(s) {
    this.dom = s, this.isEnabled = s.getAttribute(t) !== "disabled", this._dragging = null, s.setAttribute("aria-roledescription", "sortable list");
    const l = this;
    return this._onPointerDown = function(a) {
      l.isEnabled && l._handlePointerDown(a);
    }, s.addEventListener("pointerdown", this._onPointerDown), this._onHandleClick = function(a) {
      const o = a.target.closest("[" + i + "]");
      !o || !s.contains(o) || (a.preventDefault(), a.stopPropagation());
    }, s.addEventListener("click", this._onHandleClick, !0), this;
  }
  p.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("pointerdown", this._onPointerDown), this.dom.removeEventListener("click", this._onHandleClick, !0), delete this.dom[e]);
  }, p.prototype._handlePointerDown = function(s) {
    let l = s.target.closest("[" + i + "]"), a;
    if (l) {
      for (a = l; a && a.parentElement !== this.dom; )
        a = a.parentElement;
      if (!a || a.parentElement !== this.dom) return;
    } else {
      if (this.dom.querySelector("[" + i + "]")) return;
      for (a = s.target; a && a.parentElement !== this.dom; )
        a = a.parentElement;
      if (!a || a.parentElement !== this.dom) return;
      l = a;
    }
    const m = Array.from(this.dom.children).indexOf(a);
    if (U(this.dom, "ln-sortable:before-drag", {
      item: a,
      index: m
    }).defaultPrevented) return;
    s.preventDefault(), s.stopPropagation(), s.stopImmediatePropagation(), l.setPointerCapture(s.pointerId), this._dragging = a, a.classList.add("ln-sortable--dragging"), a.setAttribute("aria-grabbed", "true"), this.dom.classList.add("ln-sortable--active"), x(this.dom, "ln-sortable:drag-start", {
      item: a,
      index: m
    });
    const _ = this;
    let g = null, c = null;
    const r = function(y) {
      c = y, !g && (g = requestAnimationFrame(function() {
        g = null, c && _._handlePointerMove(c);
      }));
    }, n = function(y) {
      g && (cancelAnimationFrame(g), g = null), _._handlePointerEnd(y), l.removeEventListener("pointermove", r), l.removeEventListener("pointerup", n), l.removeEventListener("pointercancel", n);
    };
    l.addEventListener("pointermove", r), l.addEventListener("pointerup", n), l.addEventListener("pointercancel", n);
  }, p.prototype._handlePointerMove = function(s) {
    if (!this._dragging) return;
    s && (s.preventDefault(), s.stopPropagation(), s.stopImmediatePropagation());
    const l = Array.from(this.dom.children), a = this._dragging;
    let o = null, m = null;
    for (let b = 0; b < l.length; b++) {
      const _ = l[b];
      if (_ === a) continue;
      const g = _.getBoundingClientRect(), c = g.top + g.height / 2;
      if (s.clientY >= g.top && s.clientY < c) {
        o = _, m = "before";
        break;
      } else if (s.clientY >= c && s.clientY <= g.bottom) {
        o = _, m = "after";
        break;
      }
    }
    if (!(this._lastDropTarget === o && this._lastDropPos === m)) {
      this._lastDropTarget && this._lastDropTarget !== o && this._lastDropTarget.classList.remove("ln-sortable--drop-before", "ln-sortable--drop-after"), this._lastDropTarget = o, this._lastDropPos = m;
      for (let b = 0; b < l.length; b++) {
        const _ = l[b];
        _ !== o && (_.classList.contains("ln-sortable--drop-before") && _.classList.remove("ln-sortable--drop-before"), _.classList.contains("ln-sortable--drop-after") && _.classList.remove("ln-sortable--drop-after"));
      }
      if (o) {
        const b = m === "before" ? "ln-sortable--drop-before" : "ln-sortable--drop-after", _ = m === "before" ? "ln-sortable--drop-after" : "ln-sortable--drop-before";
        o.classList.contains(_) && o.classList.remove(_), o.classList.contains(b) || o.classList.add(b);
      }
    }
  }, p.prototype._handlePointerEnd = function(s) {
    if (!this._dragging) return;
    s && (s.preventDefault(), s.stopPropagation(), s.stopImmediatePropagation());
    const l = this._dragging, a = Array.from(this.dom.children), o = a.indexOf(l);
    let m = null, b = null;
    for (const _ of a) {
      if (_.classList.contains("ln-sortable--drop-before")) {
        m = _, b = "before";
        break;
      }
      if (_.classList.contains("ln-sortable--drop-after")) {
        m = _, b = "after";
        break;
      }
    }
    this._lastDropTarget = null, this._lastDropPos = null;
    for (const _ of a)
      _.classList.remove("ln-sortable--drop-before", "ln-sortable--drop-after");
    if (l.classList.remove("ln-sortable--dragging"), l.removeAttribute("aria-grabbed"), this.dom.classList.remove("ln-sortable--active"), m && m !== l) {
      b === "before" ? this.dom.insertBefore(l, m) : this.dom.insertBefore(l, m.nextElementSibling);
      const g = Array.from(this.dom.children).indexOf(l);
      x(this.dom, "ln-sortable:reordered", {
        item: l,
        oldIndex: o,
        newIndex: g
      });
    }
    this._dragging = null;
  };
  function f(s) {
    const l = s[e];
    if (!l) return;
    const a = s.getAttribute(t) !== "disabled";
    a !== l.isEnabled && (l.isEnabled = a, x(s, a ? "ln-sortable:enabled" : "ln-sortable:disabled", { target: s }));
  }
  P(t, e, p, "ln-sortable", {
    attributes: u
  });
})();
(function() {
  const t = "data-ln-picklist", e = "lnPicklist", i = "data-ln-picklist-list", u = "data-ln-picklist-max";
  if (window[e] !== void 0) return;
  const p = {
    "data-ln-picklist": { type: "enum", values: ["enabled", "disabled"], fallback: "enabled", effect: l, description: "Controls enabled/disabled state of the dual-list picklist" },
    "data-ln-picklist-max": { type: "integer", fallback: 1 / 0, min: 1, effect: a, description: "Maximum selectable items in the selected list" },
    "data-ln-picklist-list": { type: "enum", values: ["available", "selected"], description: "Role marker for available or selected picklist columns" }
  };
  function f(o) {
    if (this.dom = o, this.isEnabled = o.getAttribute(t) !== "disabled", this.max = s(o), this.available = o.querySelector("[" + i + '="available"]'), this.selected = o.querySelector("[" + i + '="selected"]'), !this.available || !this.selected)
      return console.warn("[ln-picklist] requires both [" + i + '="available"] and [' + i + '="selected"]', o), this;
    this._onChange = this._onChange.bind(this), o.addEventListener("change", this._onChange), this._initial = [];
    for (const m of [this.available, this.selected])
      for (const b of m.children)
        this._initial.push(b);
    return this.sync(), this._form = o.closest("form"), this._form && (this._onFormReset = this._onFormReset.bind(this), this._form.addEventListener("reset", this._onFormReset)), this;
  }
  f.prototype.destroy = function() {
    this.dom[e] && (this._destroyed = !0, this._onChange && this.dom.removeEventListener("change", this._onChange), this._form && this._form.removeEventListener("reset", this._onFormReset), delete this.dom[e]);
  }, f.prototype.enable = function() {
    this.dom.setAttribute(t, "");
  }, f.prototype.disable = function() {
    this.dom.setAttribute(t, "disabled");
  }, f.prototype.sync = function() {
    if (!this.available || !this.selected) return;
    const o = Array.from(this.available.children).concat(Array.from(this.selected.children));
    for (let b = 0; b < o.length; b++)
      this._initial.includes(o[b]) || this._initial.push(o[b]);
    let m = 0;
    for (let b = 0; b < this._initial.length; b++) {
      const _ = this._initial[b];
      if (!_.isConnected) continue;
      const g = _.querySelector('input[type="checkbox"]');
      if (!g) continue;
      let c;
      g.checked ? this.max === null || m < this.max ? (c = this.selected, m++) : (g.checked = !1, c = this.available) : c = this.available, c.appendChild(_);
    }
  }, f.prototype._onFormReset = function(o) {
    const m = this;
    setTimeout(function() {
      m._destroyed || o.defaultPrevented || m.sync();
    }, 0);
  }, f.prototype._onChange = function(o) {
    const m = o.target.closest('input[type="checkbox"]');
    if (!m) return;
    const b = m.closest("li");
    if (!b) return;
    const _ = b.parentElement;
    if (_ !== this.available && _ !== this.selected) return;
    if (!this.isEnabled) {
      m.checked = !m.checked;
      return;
    }
    const g = m.checked ? this.selected : this.available;
    if (_ === g) return;
    if (g === this.selected && this.max !== null && this.selected.children.length >= this.max) {
      m.checked = !m.checked, x(this.dom, "ln-picklist:max-reached", {
        max: this.max,
        item: b,
        checkbox: m,
        count: this.selected.children.length
      });
      return;
    }
    const c = { item: b, from: _, to: g, checkbox: m };
    if (U(this.dom, "ln-picklist:before-move", c).defaultPrevented) {
      m.checked = !m.checked;
      return;
    }
    const r = document.activeElement === m;
    g.appendChild(b), r && m.focus(), x(this.dom, "ln-picklist:move", c);
  };
  function s(o) {
    const m = o.getAttribute(u);
    if (m === null || m === "") return null;
    const b = parseInt(m, 10);
    return isNaN(b) || b < 0 ? null : b;
  }
  function l(o) {
    const m = o[e];
    if (!m) return;
    const b = o.getAttribute(t) !== "disabled";
    b !== m.isEnabled && (m.isEnabled = b, x(o, b ? "ln-picklist:enabled" : "ln-picklist:disabled", { target: o }));
  }
  function a(o) {
    const m = o[e];
    m && (m.max = s(o));
  }
  P(t, e, f, "ln-picklist", {
    attributes: p
  });
})();
(function() {
  const t = "data-ln-confirm", e = "lnConfirm", i = "data-ln-confirm-state", u = "data-ln-confirm-announcer";
  if (window[e] !== void 0) return;
  function f(b, _, g) {
    return b.getAttribute(_) || g;
  }
  function s(b, _, g) {
    const c = parseFloat(b.getAttribute(_));
    return isNaN(c) || c <= 0 ? g : c;
  }
  function l(b) {
    const _ = document.createElement("span");
    return _.setAttribute(u, ""), _.setAttribute("role", "alert"), _.textContent = b, _;
  }
  const a = {
    "data-ln-confirm": { prop: "confirmText", type: "string", read: f, fallback: "Confirm?", description: "Prompt text or confirmation action trigger" },
    "data-ln-confirm-timeout": { prop: "timeout", type: "float", read: s, fallback: 3, min: 0.1, description: "Confirmation timeout in seconds before reverting" },
    "data-ln-confirm-state": { prop: "confirming", type: "enum", values: ["confirming"], read: (b, _) => b.getAttribute(_) === "confirming", description: 'Active confirmation state marker on button ("confirming")' }
  }, o = Y(a);
  function m(b) {
    this.dom = b, X(this, b, o), this.revertTimer = null, this._submitted = !1, this.idleEl = b.querySelector("[data-ln-confirm-idle]"), this.activeEl = b.querySelector("[data-ln-confirm-active]"), this.isTwoElementMode = !!(this.idleEl || this.activeEl), this.originalText = this.isTwoElementMode ? "" : b.textContent.trim();
    const _ = this;
    return this._onClick = function(g) {
      if (!xt(g))
        if (!_.confirming)
          g.preventDefault(), g.stopImmediatePropagation(), _._enterConfirm();
        else {
          if (_._submitted) return;
          _._submitted = !0, _._reset();
        }
    }, b.addEventListener("click", this._onClick), this;
  }
  m.prototype._enterConfirm = function() {
    if (this.dom.setAttribute(i, "confirming"), this.originalAriaLabel = this.dom.getAttribute("aria-label"), this.originalAriaLive = this.dom.getAttribute("aria-live"), this.isTwoElementMode) {
      this.idleEl && this.idleEl.setAttribute("hidden", "true"), this.activeEl && this.activeEl.removeAttribute("hidden");
      const b = this.activeEl ? this.activeEl.textContent.trim() : "";
      b && (this.dom.setAttribute("aria-label", b), this.dom.setAttribute("aria-live", "polite"));
    } else {
      const b = this.dom.querySelector("svg.ln-icon use");
      b && this.originalText === "" ? (this.isIconButton = !0, this.originalIconHref = b.getAttribute("href"), b.setAttribute("href", "#ln-icon-check"), this.dom.setAttribute("aria-label", this.confirmText), this.dom.appendChild(l(this.confirmText))) : this.dom.textContent = this.confirmText;
    }
    this._startTimer(), x(this.dom, "ln-confirm:waiting", { target: this.dom });
  }, m.prototype._startTimer = function() {
    this.revertTimer && clearTimeout(this.revertTimer);
    const b = this, _ = this.timeout * 1e3;
    this.revertTimer = setTimeout(function() {
      b._reset();
    }, _);
  }, m.prototype._reset = function() {
    if (this._submitted = !1, this.dom.removeAttribute(i), this.isTwoElementMode)
      this.idleEl && this.idleEl.removeAttribute("hidden"), this.activeEl && this.activeEl.setAttribute("hidden", "true");
    else if (this.isIconButton) {
      const b = this.dom.querySelector("svg.ln-icon use");
      b && this.originalIconHref && b.setAttribute("href", this.originalIconHref);
      const _ = this.dom.querySelector("[" + u + "]");
      _ && _.remove(), this.isIconButton = !1, this.originalIconHref = null;
    } else
      this.dom.textContent = this.originalText;
    this.originalAriaLabel !== null && this.originalAriaLabel !== void 0 ? this.dom.setAttribute("aria-label", this.originalAriaLabel) : this.dom.removeAttribute("aria-label"), this.originalAriaLabel = null, this.originalAriaLive !== null && this.originalAriaLive !== void 0 ? this.dom.setAttribute("aria-live", this.originalAriaLive) : this.dom.removeAttribute("aria-live"), this.originalAriaLive = null, this.revertTimer && (clearTimeout(this.revertTimer), this.revertTimer = null);
  }, m.prototype.destroy = function() {
    this.dom[e] && (this.confirming && this._reset(), this.dom.removeEventListener("click", this._onClick), delete this.dom[e]);
  }, P(t, e, m, "ln-confirm", {
    attributes: a
  });
})();
function Ln(t) {
  return typeof t == "string" && (t.indexOf("{index}") !== -1 || t.indexOf("{index1}") !== -1);
}
function se(t, e) {
  if (typeof t != "string") return "";
  const i = Math.max(0, Math.floor(Number(e) || 0));
  return t.replaceAll("{index1}", String(i + 1)).replaceAll("{index}", String(i));
}
function eo(t, e) {
  const i = typeof t == "number" && Number.isFinite(t) && t >= 0 ? Math.floor(t) : 0;
  let u = typeof e == "number" && Number.isFinite(e) && e >= 1 ? Math.floor(e) : 1 / 0;
  return Number.isFinite(u) && u < i && (u = i), { min: i, max: u };
}
function xn(t, e) {
  return t < e;
}
function In(t, e) {
  return t > e;
}
function no(t, e = 0) {
  let i = -1;
  if (Array.isArray(t)) {
    const p = /\[(\d+)\]/g;
    for (let f = 0; f < t.length; f++) {
      const s = t[f];
      if (typeof s != "string") continue;
      p.lastIndex = 0;
      let l;
      for (; (l = p.exec(s)) !== null; ) {
        const a = parseInt(l[1], 10);
        a > i && (i = a);
      }
    }
  }
  const u = Math.max(0, Math.floor(Number(e) || 0));
  return i >= 0 ? Math.max(i + 1, u) : u;
}
function io(t) {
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
function ro(t) {
  if (typeof t != "string" || !t) return "";
  const e = t.match(/\[([^\]]*)\]/g);
  if (!e || e.length === 0) return t;
  for (let u = e.length - 1; u >= 0; u--) {
    const p = e[u].slice(1, -1);
    if (p !== "" && !/^\d+$/.test(p))
      return p;
  }
  const i = t.indexOf("[");
  return i > 0 ? t.slice(0, i) : t;
}
function oo(t, e, i) {
  if (typeof t != "string" || e === i) return t || "";
  const u = "[" + e + "]", p = t.indexOf(u);
  return p === -1 ? t : t.slice(0, p) + "[" + i + "]" + t.slice(p + u.length);
}
(function() {
  const t = "data-ln-repeater", e = "lnRepeater", i = "data-ln-repeater-list", u = "data-ln-repeater-item", p = "data-ln-repeater-add", f = "data-ln-repeater-add-for", s = "data-ln-repeater-remove";
  if (window[e] !== void 0) return;
  const l = {
    "data-ln-repeater": { prop: "templateName", type: "string", fallback: "", description: "Mounts dynamic row repeater on container; optional value names the template and ln-fill array field key" },
    "data-ln-repeater-min": { prop: "_minRaw", type: "integer", fallback: 0, min: 0, effect: b, description: "Minimum number of rows; blocks removal below this count and auto-seeds rows on init when empty" },
    "data-ln-repeater-max": { prop: "_maxRaw", type: "integer", fallback: 1 / 0, min: 1, effect: b, description: "Maximum number of rows allowed; disables add triggers once reached" },
    "data-ln-repeater-reindex": { prop: "reindex", type: "boolean", fallback: !1, description: "When enabled, sequentially re-numbers indexed field attributes after remove or reorder" },
    "data-ln-repeater-list": { type: "marker", description: "List container element (e.g. <ul> or <ol>) where repeated items are appended" },
    "data-ln-repeater-item": { type: "marker", description: "Marks an individual repeated row element inside the repeater list" },
    "data-ln-repeater-add": { type: "trigger", description: "Button trigger inside the repeater root that appends a new row from the template" },
    "data-ln-repeater-add-for": { type: "string", description: "External button trigger referencing a repeater container by element ID" },
    "data-ln-repeater-remove": { type: "trigger", description: "Button trigger inside a repeated row that removes its owning item" }
  }, a = Y(l), o = 'input:not([type="hidden"]):not(:disabled), textarea:not(:disabled), select:not(:disabled)';
  function m(_) {
    this.dom = _, X(this, _, a), this._destroyed = !1, this._attrTemplates = /* @__PURE__ */ new WeakMap(), this._textTemplates = /* @__PURE__ */ new WeakMap(), this._itemIndices = /* @__PURE__ */ new WeakMap(), this._triggerSnapshots = /* @__PURE__ */ new Map(), this.listEl = this._resolveList(), this._nextIndex = this._detectInitialNextIndex();
    const g = this;
    return this._onClick = function(c) {
      if (xt(c)) return;
      const r = c.target.closest("[" + p + "]");
      if (r && g._ownsElement(r)) {
        if (r.disabled) return;
        c.preventDefault(), g.add(null, { focus: !0 });
        return;
      }
      const n = c.target.closest("[" + s + "]");
      if (n && g._ownsElement(n)) {
        if (n.disabled) return;
        c.preventDefault();
        const y = g._resolveItemFromDescendant(n);
        y && g.remove(y, { focusNeighbor: !0 });
      }
    }, _.addEventListener("click", this._onClick), this._onRequestAdd = function(c) {
      if (c.target !== g.dom) return;
      const r = c.detail || {};
      g.add(r.values !== void 0 ? r.values : null, {
        focus: !!r.focus
      });
    }, this._onRequestRemove = function(c) {
      if (c.target !== g.dom || !c.detail) return;
      const r = c.detail.item !== void 0 ? c.detail.item : c.detail.index;
      r != null && g.remove(r, { focusNeighbor: !!c.detail.focusNeighbor });
    }, _.addEventListener("ln-repeater:request-add", this._onRequestAdd), _.addEventListener("ln-repeater:request-remove", this._onRequestRemove), this._onReordered = function(c) {
      c.target === g.listEl && (g.reindex && g._reindexItems(), g._syncControls());
    }, this.listEl.addEventListener("ln-sortable:reordered", this._onReordered), this._onFill = function(c) {
      if (c.target === g.dom) {
        g._handleFill(c.detail);
        return;
      }
      g._form && c.target === g._form && !g.dom.hasAttribute("data-ln-fillable") && g._handleFill(c.detail);
    }, _.addEventListener("ln-fill", this._onFill), this._form = _.closest("form"), this._form && this._form !== _ && this._form.addEventListener("ln-fill", this._onFill), this._ensureMin(), this._syncControls(), this;
  }
  Object.defineProperty(m.prototype, "items", {
    get: function() {
      return this._getItems();
    },
    enumerable: !0,
    configurable: !0
  }), Object.defineProperty(m.prototype, "count", {
    get: function() {
      return this._getItems().length;
    },
    enumerable: !0,
    configurable: !0
  }), m.prototype._ownsElement = function(_) {
    return !!_ && _.closest("[" + t + "]") === this.dom;
  }, m.prototype._getBounds = function() {
    return eo(this._minRaw, this._maxRaw);
  }, m.prototype._resolveList = function() {
    const _ = this.dom.querySelectorAll("[" + i + "]");
    for (let g = 0; g < _.length; g++)
      if (this._ownsElement(_[g])) return _[g];
    return this.dom;
  }, m.prototype._getItems = function() {
    const _ = this.listEl.children, g = [], c = this.listEl === this.dom;
    for (let r = 0; r < _.length; r++) {
      const n = _[r];
      n.tagName !== "TEMPLATE" && (c && !n.hasAttribute(u) || g.push(n));
    }
    return g;
  }, m.prototype._resolveItemFromDescendant = function(_) {
    let g = _;
    for (; g && g.parentElement !== this.listEl; )
      g = g.parentElement;
    return !g || g.parentElement !== this.listEl || g.tagName === "TEMPLATE" || this.listEl === this.dom && !g.hasAttribute(u) ? null : g;
  }, m.prototype._detectInitialNextIndex = function() {
    const _ = this._getItems(), g = [];
    for (let c = 0; c < _.length; c++) {
      const r = _[c];
      r.hasAttribute(u) || r.setAttribute(u, "");
      const n = r.querySelectorAll("[name]");
      for (let y = 0; y < n.length; y++) {
        const w = n[y].getAttribute("name");
        w && g.push(w);
      }
      this._itemIndices.set(r, c);
    }
    return no(g, _.length);
  }, m.prototype._cloneRow = function() {
    const _ = this.templateName;
    if (_) {
      const c = this.dom.querySelectorAll('template[data-ln-template="' + _ + '"]');
      for (let r = 0; r < c.length; r++)
        if (this._ownsElement(c[r]))
          return c[r].content.cloneNode(!0);
      return it(this.dom, _, "ln-repeater");
    }
    const g = this.dom.querySelectorAll("template");
    for (let c = 0; c < g.length; c++)
      if (this._ownsElement(g[c]))
        return g[c].content.cloneNode(!0);
    return me() && console.warn("[ln-repeater] No <template> found for repeater", this.dom), null;
  }, m.prototype._applyTokens = function(_, g) {
    const c = Array.from(_.querySelectorAll("*"));
    c.unshift(_);
    for (let r = 0; r < c.length; r++) {
      const n = c[r], y = n.attributes;
      let w = null;
      for (let S = 0; S < y.length; S++) {
        const d = y[S];
        Ln(d.value) && (w || (w = /* @__PURE__ */ new Map()), w.set(d.name, d.value), n.setAttribute(d.name, se(d.value, g)));
      }
      w && this._attrTemplates.set(n, w), n.id && (!w || !w.has("id")) && document.getElementById(n.id) && n.removeAttribute("id");
    }
    if (typeof document.createTreeWalker == "function") {
      const r = document.createTreeWalker(_, NodeFilter.SHOW_TEXT);
      for (; r.nextNode(); ) {
        const n = r.currentNode;
        Ln(n.textContent) && (this._textTemplates.set(n, n.textContent), n.textContent = se(n.textContent, g));
      }
    }
    this._itemIndices.set(_, g);
  }, m.prototype._populateRow = function(_, g) {
    if (g == null) return;
    const c = _.querySelectorAll("input, textarea, select");
    if (typeof g != "object") {
      for (let r = 0; r < c.length; r++) {
        const n = c[r];
        if (!(n.type === "hidden" || n.type === "button" || n.type === "submit" || n.type === "file")) {
          n.type === "checkbox" ? n.checked = de(g) : n.value = String(g);
          break;
        }
      }
      return;
    }
    for (let r = 0; r < c.length; r++) {
      const n = c[r];
      if (n.type === "button" || n.type === "submit" || n.type === "file") continue;
      const y = n.getAttribute("data-ln-fill-as");
      let w = null;
      if (y && y in g)
        w = y;
      else if (n.name && n.name in g)
        w = n.name;
      else if (n.name) {
        const d = ro(n.name);
        d && d in g && (w = d);
      }
      if (w === null) continue;
      const S = g[w];
      if (n.type === "checkbox")
        Array.isArray(S) ? n.checked = S.indexOf(n.value) !== -1 : n.checked = de(S);
      else if (n.type === "radio")
        n.checked = n.value === String(S);
      else if (n.type === "select-multiple" && Array.isArray(S))
        for (let d = 0; d < n.options.length; d++)
          n.options[d].selected = S.indexOf(n.options[d].value) !== -1;
      else
        n.value = S == null ? "" : String(S), n.tagName === "SELECT" && S != null && n.setAttribute("data-ln-value", String(S));
    }
    dt(_, g);
  }, m.prototype._reindexItems = function() {
    const _ = this._getItems();
    for (let g = 0; g < _.length; g++) {
      const c = _[g], r = this._itemIndices.has(c) ? this._itemIndices.get(c) : g, n = Array.from(c.querySelectorAll("*"));
      n.unshift(c);
      for (let y = 0; y < n.length; y++) {
        const w = n[y], S = this._attrTemplates.get(w);
        if (S)
          S.forEach(function(d, v) {
            w.setAttribute(v, se(d, g));
          });
        else if (r !== g) {
          const d = w.getAttribute("name");
          d && d.indexOf("[" + r + "]") !== -1 && w.setAttribute("name", oo(d, r, g));
        }
      }
      if (typeof document.createTreeWalker == "function") {
        const y = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
        for (; y.nextNode(); ) {
          const w = y.currentNode, S = this._textTemplates.get(w);
          S !== void 0 && (w.textContent = se(S, g));
        }
      }
      this._itemIndices.set(c, g);
    }
    this._nextIndex = _.length, x(this.dom, "ln-repeater:reindexed", {
      target: this.dom,
      count: _.length
    });
  }, m.prototype._getAddTriggers = function() {
    const _ = [], g = this.dom.querySelectorAll("[" + p + "]");
    for (let c = 0; c < g.length; c++)
      this._ownsElement(g[c]) && _.push(g[c]);
    if (this.dom.id) {
      const c = window.CSS && CSS.escape ? CSS.escape(this.dom.id) : this.dom.id, r = document.querySelectorAll("[" + f + '="' + c + '"]');
      for (let n = 0; n < r.length; n++)
        _.push(r[n]);
    }
    return _;
  }, m.prototype._snapshotTrigger = function(_) {
    this._triggerSnapshots.has(_) || this._triggerSnapshots.set(_, {
      disabled: _.disabled,
      ariaDisabled: _.getAttribute("aria-disabled")
    });
  }, m.prototype._restoreTrigger = function(_) {
    const g = this._triggerSnapshots.get(_);
    g && (_.disabled = g.disabled, g.ariaDisabled !== null ? _.setAttribute("aria-disabled", g.ariaDisabled) : _.removeAttribute("aria-disabled"), this._triggerSnapshots.delete(_));
  }, m.prototype._syncControls = function() {
    const _ = this._getBounds(), g = this._getItems(), c = g.length, r = xn(c, _.max), n = In(c, _.min), y = this._getAddTriggers();
    for (let w = 0; w < y.length; w++) {
      const S = y[w];
      this._snapshotTrigger(S), S.disabled = !r, r ? S.removeAttribute("aria-disabled") : S.setAttribute("aria-disabled", "true");
    }
    for (let w = 0; w < g.length; w++) {
      const S = g[w].querySelectorAll("[" + s + "]");
      for (let d = 0; d < S.length; d++) {
        const v = S[d];
        this._ownsElement(v) && (this._snapshotTrigger(v), v.disabled = !n, n ? v.removeAttribute("aria-disabled") : v.setAttribute("aria-disabled", "true"));
      }
    }
  }, m.prototype._ensureMin = function() {
    const _ = this._getBounds();
    let g = _.min;
    for (; this._getItems().length < _.min && g-- > 0 && this.add(null, { focus: !1, _silent: !0 }); )
      ;
  }, m.prototype._handleFill = function(_) {
    if (_ == null) {
      this.clear({ force: !0, _silent: !0 }), this._nextIndex = 0, this._ensureMin(), this._syncControls();
      return;
    }
    const g = this.templateName;
    if (!g || !(g in _)) return;
    const c = io(_[g]);
    if (c === null) return;
    this.clear({ force: !0, _silent: !0 }), this._nextIndex = 0;
    const r = this._getBounds(), n = Math.min(c.length, r.max);
    for (let y = 0; y < n; y++)
      this.add(c[y], { focus: !1 });
    this._ensureMin(), this._syncControls();
  }, m.prototype._focusFirstControl = function(_) {
    if (!_) return;
    const g = _.querySelector(o);
    g && typeof g.focus == "function" && g.focus();
  }, m.prototype._focusAfterRemove = function(_) {
    const g = this._getItems();
    if (g.length > 0) {
      const r = g[Math.min(_, g.length - 1)], n = r.querySelector(o) || r.querySelector("[" + s + "]:not(:disabled)");
      if (n && typeof n.focus == "function") {
        n.focus();
        return;
      }
    }
    const c = this._getAddTriggers();
    for (let r = 0; r < c.length; r++)
      if (!c[r].disabled && typeof c[r].focus == "function") {
        c[r].focus();
        return;
      }
  }, m.prototype.add = function(_, g) {
    if (this._destroyed) return null;
    const c = g || {}, r = this._getBounds(), n = this._getItems().length;
    if (!xn(n, r.max))
      return x(this.dom, "ln-repeater:max-reached", {
        target: this.dom,
        max: r.max,
        count: n
      }), null;
    const y = this.reindex ? n : this._nextIndex;
    if (!c._silent && U(this.dom, "ln-repeater:before-add", {
      target: this.dom,
      index: y,
      count: n
    }).defaultPrevented)
      return null;
    const w = this._cloneRow();
    if (!w) return null;
    const S = w.firstElementChild;
    return S ? (S.hasAttribute(u) || S.setAttribute(u, ""), this._applyTokens(S, y), this._populateRow(S, _), this.listEl.appendChild(S), this._nextIndex = Math.max(this._nextIndex + 1, y + 1), this._syncControls(), c.focus && this._focusFirstControl(S), c._silent || x(this.dom, "ln-repeater:added", {
      target: this.dom,
      item: S,
      index: y,
      count: this._getItems().length
    }), S) : null;
  }, m.prototype.remove = function(_, g) {
    if (this._destroyed) return !1;
    const c = g || {}, r = this._getBounds(), n = this._getItems();
    let y = null, w = -1;
    if (typeof _ == "number" ? (w = _, y = n[w] || null) : (y = _, w = n.indexOf(y)), !y || w === -1) return !1;
    if (!c.force && !In(n.length, r.min))
      return x(this.dom, "ln-repeater:min-reached", {
        target: this.dom,
        min: r.min,
        count: n.length
      }), !1;
    const S = this._itemIndices.has(y) ? this._itemIndices.get(y) : w;
    if (!c._silent && U(this.dom, "ln-repeater:before-remove", {
      target: this.dom,
      item: y,
      index: S,
      count: n.length
    }).defaultPrevented)
      return !1;
    const d = !!(document.activeElement && y.contains(document.activeElement));
    return y.parentNode && y.parentNode.removeChild(y), this.reindex && !c._skipReindex && this._reindexItems(), this._syncControls(), c.focusNeighbor && d && this._focusAfterRemove(w), c._silent || x(this.dom, "ln-repeater:removed", {
      target: this.dom,
      item: y,
      index: S,
      count: this._getItems().length
    }), !0;
  }, m.prototype.clear = function(_) {
    if (this._destroyed) return;
    const g = _ || {}, c = this._getItems();
    for (let r = c.length - 1; r >= 0 && this.remove(c[r], {
      force: !!g.force,
      _silent: !!g._silent,
      _skipReindex: !0
    }); r--)
      ;
    this.reindex && !g._silent && this._reindexItems(), this._syncControls();
  }, m.prototype.destroy = function() {
    if (this.dom[e]) {
      this._destroyed = !0, this.dom.removeEventListener("click", this._onClick), this.dom.removeEventListener("ln-repeater:request-add", this._onRequestAdd), this.dom.removeEventListener("ln-repeater:request-remove", this._onRequestRemove), this.dom.removeEventListener("ln-fill", this._onFill), this.listEl.removeEventListener("ln-sortable:reordered", this._onReordered), this._form && this._form !== this.dom && this._form.removeEventListener("ln-fill", this._onFill);
      for (const _ of Array.from(this._triggerSnapshots.keys()))
        this._restoreTrigger(_);
      this._triggerSnapshots.clear(), delete this.dom[e];
    }
  };
  function b(_) {
    const g = _[e];
    g && (g._ensureMin(), g._syncControls());
  }
  typeof document < "u" && document.addEventListener("click", function(_) {
    if (xt(_)) return;
    const g = _.target.closest("[" + f + "]");
    if (!g || g.disabled) return;
    const c = g.getAttribute(f);
    if (!c) return;
    const r = document.getElementById(c);
    r && (_.preventDefault(), x(r, "ln-repeater:request-add", { focus: !0 }));
  }), P(t, e, m, "ln-repeater", {
    attributes: l
  });
})();
function so(t, e, i = "") {
  return !t || !e ? "" : i ? `${i}[trans][${e}][${t}]` : `trans[${e}][${t}]`;
}
function ao(t, e) {
  return (t || "{lang} translation").replaceAll("{lang}", e || "");
}
function lo(t, e) {
  return (t || "Remove {lang}").replaceAll("{lang}", e || "");
}
function qn(t, e = {}) {
  if (!t) return { ...e };
  if (typeof t == "object" && t !== null && !Array.isArray(t))
    return { ...t };
  if (typeof t == "string")
    try {
      const i = JSON.parse(t);
      if (typeof i == "object" && i !== null && !Array.isArray(i))
        return i;
    } catch {
    }
  return { ...e };
}
function ke(t, e = {}, i = "") {
  if (!t) return "";
  if (e && e[t])
    return e[t];
  if (typeof Intl < "u" && typeof Intl.DisplayNames == "function")
    try {
      const p = new Intl.DisplayNames(i ? [i] : void 0, {
        type: "language",
        fallback: "none"
      }).of(t);
      if (p) return p;
    } catch {
    }
  return t;
}
function co(t, e, i = "") {
  if (!t || typeof t != "object") return [];
  const u = e instanceof Set ? e : new Set(e || []), p = (i || "").toLowerCase().trim(), f = [];
  for (const [s, l] of Object.entries(t)) {
    const a = s.toLowerCase().trim();
    !u.has(s) && !u.has(a) && (!p || a !== p) && f.push([s, l]);
  }
  return f;
}
function uo(t, e, i = "") {
  if (!t || typeof t != "object" || !e) return "";
  if (i) {
    const u = i.replace(/\]/g, "").split("[").filter(Boolean);
    let p = t;
    for (let l = 0; l < u.length; l++) {
      if (p == null || typeof p != "object") {
        p = void 0;
        break;
      }
      p = p[u[l]];
    }
    if (p && typeof p == "object" && p[e] !== void 0 && p[e] !== null)
      return String(p[e]);
    const f = `${i}[${e}]`;
    if (t[f] !== void 0 && t[f] !== null)
      return String(t[f]);
    const s = `${i}.${e}`;
    return t[s] !== void 0 && t[s] !== null ? String(t[s]) : "";
  }
  return t[e] !== void 0 && t[e] !== null ? String(t[e]) : "";
}
(function() {
  const t = "data-ln-translations", e = "lnTranslations";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-translations": { type: "marker", description: "Mounts multi-language translation coordinator on form container" },
    "data-ln-translations-default": { prop: "defaultLang", read: V, type: "string", fallback: "", description: "Default primary language code (e.g. en)" },
    "data-ln-translations-placeholder": { prop: "placeholderLabel", read: V, type: "string", fallback: "{lang} translation", description: "Placeholder label pattern for cloned translation inputs" },
    "data-ln-translations-remove-label": { prop: "removeLabel", read: V, type: "string", fallback: "Remove {lang}", description: "Accessible label template for translation removal buttons" },
    "data-ln-translations-locales": { prop: "_localesRaw", read: Xe, type: "json", fallback: null, description: "JSON dictionary of supported locale codes and display labels" },
    "data-ln-translations-dict": { type: "string", description: "Dictionary key prefix mapping for translatable labels" },
    "data-ln-translations-menu": { type: "marker", description: "Menu container holding available language items" },
    "data-ln-translations-active": { type: "marker", description: "Container holding active language badge tags" },
    "data-ln-translations-add": { type: "trigger", description: "Trigger button to open translation language menu" },
    "data-ln-translations-lang": { type: "string", description: "Language code associated with active language badge or menu item" },
    "data-ln-translations-prefix": { type: "string", description: "Prefix format pattern for nested translatable field names" },
    "data-ln-translatable": { type: "string", description: "Marks form control container as translatable, value is field name" },
    "data-ln-translatable-lang": { type: "string", description: "Language code assigned to specific translatable input instance" }
  }, u = Y(i);
  function p(f) {
    this.dom = f, X(this, f, u), this.dict = Ge(f, "data-ln-translations-dict"), this.locale = tt(f), this.activeLanguages = /* @__PURE__ */ new Set(), this._clonedFields = /* @__PURE__ */ new Set(), this._flaggedOriginals = /* @__PURE__ */ new Set(), this._triggerHiddenSnapshots = /* @__PURE__ */ new WeakMap(), this.badgesEl = f.querySelector("[data-ln-translations-active]"), this.menuEl = f.querySelector("[data-ln-translations-menu]") || f.querySelector("[data-ln-dropdown] > [data-ln-toggle]"), this.locales = qn(this._localesRaw, {}), this._applyDefaultLang();
    const s = this;
    return this.menuEl && (this._boundMenuClick = function(l) {
      if (xt(l)) return;
      const a = l.target.closest("button[data-ln-translations-lang]");
      if (!a || !s.menuEl.contains(a)) return;
      l.preventDefault(), l.stopPropagation();
      const o = a.getAttribute("data-ln-translations-lang");
      s.menuEl.getAttribute("data-ln-toggle") === "open" && s.menuEl.setAttribute("data-ln-toggle", "close"), o && s.addLanguage(o);
    }, this.menuEl.addEventListener("click", this._boundMenuClick)), this.badgesEl && (this._boundBadgesClick = function(l) {
      if (xt(l)) return;
      const a = l.target.closest("button");
      if (!a || !s.badgesEl.contains(a)) return;
      const o = a.closest("[data-ln-translations-lang]"), m = o ? o.getAttribute("data-ln-translations-lang") : null;
      m && (l.preventDefault(), l.stopPropagation(), s.removeLanguage(m));
    }, this.badgesEl.addEventListener("click", this._boundBadgesClick)), this._updateDropdown(), this._onRequestAdd = function(l) {
      l.detail && l.detail.lang && s.addLanguage(l.detail.lang, l.detail.values);
    }, this._onRequestRemove = function(l) {
      l.detail && l.detail.lang && s.removeLanguage(l.detail.lang);
    }, f.addEventListener("ln-translations:request-add", this._onRequestAdd), f.addEventListener("ln-translations:request-remove", this._onRequestRemove), this._onFill = function(l) {
      if (l.target !== s.dom || (s._clearLanguages(), !l.detail)) return;
      const a = qn(l.detail.trans);
      for (const o of Object.keys(a))
        s.addLanguage(o, a[o]);
    }, f.addEventListener("ln-fill", this._onFill), this._detectExisting(), this;
  }
  p.prototype._applyDefaultLangToWrapper = function(f) {
    if (!this.defaultLang || !f) return;
    const s = f.querySelectorAll("input:not([data-ln-translatable-lang]), textarea:not([data-ln-translatable-lang]), select:not([data-ln-translatable-lang])");
    for (const l of s)
      l.setAttribute("data-ln-translatable-lang", this.defaultLang), this._flaggedOriginals.add(l);
  }, p.prototype._applyDefaultLang = function() {
    if (!this.defaultLang) return;
    const f = this.dom.querySelectorAll("[data-ln-translatable]");
    for (const s of f)
      this._applyDefaultLangToWrapper(s);
  }, p.prototype._cloneForWrapper = function(f, s, l) {
    if (!f || !s || f.querySelector('[data-ln-translatable-lang="' + s + '"]')) return;
    const a = f.getAttribute("data-ln-translatable"), o = f.getAttribute("data-ln-translations-prefix") || "", m = f.querySelector('[data-ln-translatable-lang="' + this.defaultLang + '"]') || f.querySelector("input, textarea, select");
    if (!m) return;
    const b = ke(s, this.locales, this.locale), _ = this.dict && this.dict.placeholder || this.placeholderLabel, g = ao(_, b), c = m.cloneNode(m.tagName === "SELECT");
    c.name = so(a, s, o), c.value = l ? uo(l, a, o) : "", c.removeAttribute("id"), "placeholder" in c && (c.placeholder = g), c.setAttribute("aria-label", g), c.setAttribute("data-ln-translatable-lang", s);
    const r = f.querySelectorAll("[data-ln-translatable-lang]"), n = r.length > 0 ? r[r.length - 1] : m;
    n.parentNode.insertBefore(c, n.nextSibling), this._clonedFields.add(c);
  }, p.prototype._syncWrapper = function(f) {
    if (f) {
      this._applyDefaultLangToWrapper(f);
      for (const s of this.activeLanguages)
        this._cloneForWrapper(f, s, null);
    }
  }, p.prototype._onSubtreeChange = function(f) {
    if (!(!f || !f.addedNodes || !f.addedNodes.length))
      for (let s = 0; s < f.addedNodes.length; s++) {
        const l = f.addedNodes[s];
        if (l.nodeType === 1 && (l.matches && l.matches("[data-ln-translatable]") && this._syncWrapper(l), l.querySelectorAll)) {
          const a = l.querySelectorAll("[data-ln-translatable]");
          for (let o = 0; o < a.length; o++)
            this._syncWrapper(a[o]);
        }
      }
  }, p.prototype._detectExisting = function() {
    const f = this.dom.querySelectorAll("[data-ln-translatable-lang]");
    for (const s of f) {
      const l = s.getAttribute("data-ln-translatable-lang");
      l && l !== this.defaultLang && this.activeLanguages.add(l);
    }
    this.activeLanguages.size > 0 && (this._updateBadges(), this._updateDropdown());
  }, p.prototype._updateDropdown = function() {
    if (!this.menuEl) return;
    this.menuEl.textContent = "";
    const f = co(this.locales, this.activeLanguages, this.defaultLang);
    for (let l = 0; l < f.length; l++) {
      const [a, o] = f[l], m = it(this.dom, "ln-translations-menu-item") || ue("ln-translations-menu-item", "ln-translations");
      if (!m) return;
      const b = m.querySelector("[data-ln-translations-lang]");
      b && (b.setAttribute("data-ln-translations-lang", a), b.textContent = o, this.menuEl.appendChild(m));
    }
    const s = this.dom.querySelector("[data-ln-translations-add]");
    s && (this._triggerHiddenSnapshots.has(s) || this._triggerHiddenSnapshots.set(s, s.hidden), s.hidden = f.length === 0);
  }, p.prototype._updateBadges = function() {
    if (!this.badgesEl) return;
    this.badgesEl.textContent = "";
    const f = this, s = this.dict && this.dict["remove-label"] || this.removeLabel;
    this.activeLanguages.forEach(function(l) {
      const a = it(f.dom, "ln-translations-badge") || ue("ln-translations-badge", "ln-translations");
      if (!a) return;
      const o = a.querySelector("[data-ln-translations-lang]");
      if (!o) return;
      o.setAttribute("data-ln-translations-lang", l);
      const m = ke(l, f.locales, f.locale), b = o.querySelector("span");
      b && (b.textContent = m);
      const _ = o.querySelector("button");
      _ && _.setAttribute("aria-label", lo(s, m)), f.badgesEl.appendChild(a);
    });
  }, p.prototype._removeLanguageFields = function(f) {
    const s = this.dom.querySelectorAll('[data-ln-translatable-lang="' + f + '"]');
    for (const l of s)
      this._clonedFields.delete(l), l.parentNode.removeChild(l);
    this.activeLanguages.delete(f);
  }, p.prototype._clearLanguages = function() {
    for (const f of Array.from(this.activeLanguages))
      this._removeLanguageFields(f);
    this._updateDropdown(), this._updateBadges();
  }, p.prototype.addLanguage = function(f, s) {
    if (!f || f === this.defaultLang || this.activeLanguages.has(f)) return;
    const l = ke(f, this.locales, this.locale);
    if (U(this.dom, "ln-translations:before-add", {
      target: this.dom,
      lang: f,
      langName: l
    }).defaultPrevented) return;
    this.activeLanguages.add(f), s = s || {};
    const o = this.dom.querySelectorAll("[data-ln-translatable]");
    for (const m of o)
      this._cloneForWrapper(m, f, s);
    this._updateDropdown(), this._updateBadges(), x(this.dom, "ln-translations:added", {
      target: this.dom,
      lang: f,
      langName: l
    });
  }, p.prototype.sync = function() {
    const f = this.dom.querySelectorAll("[data-ln-translatable]");
    for (const s of f)
      this._syncWrapper(s);
  }, p.prototype.removeLanguage = function(f) {
    !f || f === this.defaultLang || !this.activeLanguages.has(f) || U(this.dom, "ln-translations:before-remove", {
      target: this.dom,
      lang: f
    }).defaultPrevented || (this._removeLanguageFields(f), this._updateDropdown(), this._updateBadges(), x(this.dom, "ln-translations:removed", {
      target: this.dom,
      lang: f
    }));
  }, p.prototype.getActiveLanguages = function() {
    return new Set(this.activeLanguages);
  }, p.prototype.hasLanguage = function(f) {
    return this.activeLanguages.has(f);
  }, p.prototype.destroy = function() {
    if (!this.dom[e]) return;
    for (const s of this._clonedFields)
      s.parentNode && s.parentNode.removeChild(s);
    this._clonedFields.clear();
    for (const s of this._flaggedOriginals)
      s.removeAttribute("data-ln-translatable-lang");
    this._flaggedOriginals.clear(), this.badgesEl && (this.badgesEl.textContent = "", this._boundBadgesClick && (this.badgesEl.removeEventListener("click", this._boundBadgesClick), this._boundBadgesClick = null)), this.menuEl && (this.menuEl.textContent = "", this._boundMenuClick && (this.menuEl.removeEventListener("click", this._boundMenuClick), this._boundMenuClick = null));
    const f = this.dom.querySelector("[data-ln-translations-add]");
    f && this._triggerHiddenSnapshots.has(f) && (f.hidden = this._triggerHiddenSnapshots.get(f), this._triggerHiddenSnapshots.delete(f)), this.dom.removeEventListener("ln-translations:request-add", this._onRequestAdd), this.dom.removeEventListener("ln-translations:request-remove", this._onRequestRemove), this.dom.removeEventListener("ln-fill", this._onFill), this.activeLanguages.clear(), delete this.dom[e];
  }, P(t, e, p, "ln-translations", {
    attributes: i,
    onSubtreeChange: function(f, s) {
      f[e] && f[e]._onSubtreeChange(s);
    }
  });
})();
const ho = "ln-autosave:", fo = 1e3;
function po(t, e) {
  return e ? ho + (t || "") + ":" + e : null;
}
function mo(t, e = fo) {
  if (t == null) return 0;
  if (t === "") return e;
  const i = parseInt(String(t), 10);
  return isNaN(i) || i < 0 ? e : i;
}
(function() {
  const t = "data-ln-autosave", e = "lnAutosave", i = "data-ln-autosave-clear", u = "data-ln-autosave-debounce-input", p = '[data-ln-autosave-exclude], input[type="password"]';
  if (window[e] !== void 0) return;
  const f = {
    "data-ln-autosave": { type: "string", description: "Form autosave storage key identifier" },
    "data-ln-autosave-debounce-input": { type: "integer", fallback: 500, min: 0, description: "Debounce delay in milliseconds before saving on input events" },
    "data-ln-autosave-clear": { type: "marker", description: "Designates a button that clears saved form data from localStorage" },
    "data-ln-autosave-exclude": { type: "marker", description: "Excludes form control from autosave serialization" }
  };
  function s(a) {
    const o = a.tagName;
    return o === "INPUT" || o === "TEXTAREA" || o === "SELECT";
  }
  function l(a) {
    const m = a.getAttribute(t) || a.id, b = po(window.location.pathname, m);
    if (!b) {
      console.warn("ln-autosave: form needs an id or data-ln-autosave value", a);
      return;
    }
    this.dom = a, this.key = b;
    let _ = null;
    function g() {
      const y = We(a, { exclude: p });
      try {
        localStorage.setItem(b, JSON.stringify(y));
      } catch {
        return;
      }
      x(a, "ln-autosave:saved", { target: a, data: y });
    }
    function c() {
      let y;
      try {
        y = localStorage.getItem(b);
      } catch {
        return;
      }
      if (!y) return;
      let w;
      try {
        w = JSON.parse(y);
      } catch {
        return;
      }
      if (U(a, "ln-autosave:before-restore", { target: a, data: w }).defaultPrevented) return;
      const d = Ve(a, w);
      for (let v = 0; v < d.length; v++)
        d[v].dispatchEvent(new Event("input", { bubbles: !0 })), d[v].dispatchEvent(new Event("change", { bubbles: !0 }));
      x(a, "ln-autosave:restored", { target: a, data: w });
    }
    function r() {
      try {
        localStorage.removeItem(b);
      } catch {
        return;
      }
      x(a, "ln-autosave:cleared", { target: a });
    }
    this._onFocusout = function(y) {
      const w = y.target;
      s(w) && w.name && !w.matches(p) && g();
    }, this._onChange = function(y) {
      const w = y.target;
      s(w) && w.name && !w.matches(p) && g();
    }, this._onSubmit = function() {
      r();
    }, this._onReset = function() {
      r();
    }, this._onClearClick = function(y) {
      y.target.closest("[" + i + "]") && r();
    }, a.addEventListener("focusout", this._onFocusout), a.addEventListener("change", this._onChange), a.addEventListener("submit", this._onSubmit), a.addEventListener("reset", this._onReset), a.addEventListener("click", this._onClearClick);
    const n = mo(a.getAttribute(u));
    return n > 0 && (this._onInput = function(y) {
      const w = y.target;
      !s(w) || !w.name || w.matches(p) || (_ !== null && clearTimeout(_), _ = setTimeout(g, n));
    }, a.addEventListener("input", this._onInput)), this._getInputTimer = function() {
      return _;
    }, c(), this;
  }
  l.prototype.destroy = function() {
    if (this.dom[e]) {
      if (this.dom.removeEventListener("focusout", this._onFocusout), this.dom.removeEventListener("change", this._onChange), this.dom.removeEventListener("submit", this._onSubmit), this.dom.removeEventListener("reset", this._onReset), this.dom.removeEventListener("click", this._onClearClick), this._onInput) {
        this.dom.removeEventListener("input", this._onInput);
        const a = this._getInputTimer();
        a !== null && clearTimeout(a);
      }
      delete this.dom[e];
    }
  }, P(t, e, l, "ln-autosave", {
    attributes: f
  });
})();
(function() {
  const t = "data-ln-editor", e = "lnEditor";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-editor": { type: "marker", description: "Mounts rich text editor instance on container" },
    "data-ln-editor-action": { type: "enum", values: ["bold", "italic", "underline", "strikethrough", "heading-2", "heading-3", "heading-4", "blockquote", "code", "paragraph", "ordered-list", "unordered-list", "link", "unlink", "clear", "confirm-link", "cancel-link"], description: "Rich text toolbar formatting action" },
    "data-ln-editor-source": { type: "string", description: "Selector or ID of backing textarea synchronized with editor content" }
  }, u = {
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
  }, f = {
    "heading-2": "h2",
    "heading-3": "h3",
    "heading-4": "h4",
    blockquote: "blockquote",
    code: "pre",
    paragraph: "p"
  }, s = {
    "ordered-list": "insertOrderedList",
    "unordered-list": "insertUnorderedList"
  };
  let l = 0;
  function a(y) {
    return !!(p[y] || f[y] || s[y] || y === "link");
  }
  function o(y) {
    this.dom = y;
    const w = this;
    if (this._textarea = y.querySelector("textarea"), !this._textarea)
      return console.warn("[ln-editor] No <textarea> found inside", y), this;
    const S = this._textarea.getAttribute("placeholder") || "";
    this._textarea.setAttribute("data-ln-editor-source", ""), this._surface = document.createElement("div"), this._surface.className = "ln-editor__surface", this._surface.setAttribute("contenteditable", "true"), this._surface.setAttribute("role", "textbox"), this._surface.setAttribute("aria-multiline", "true"), S && this._surface.setAttribute("data-placeholder", S);
    const d = this._textarea.id;
    if (d) {
      const A = y.querySelector('label[for="' + d + '"]');
      A && (A.id || (A.id = d + "-label"), this._surface.setAttribute("aria-labelledby", A.id));
    }
    this._surface.id = d ? d + "-surface" : "ln-editor-surface-" + ++l;
    const v = this._textarea.value.trim();
    v && (this._surface.innerHTML = v);
    const h = y.querySelector('[role="toolbar"]');
    if (h && h.nextSibling ? y.insertBefore(this._surface, h.nextSibling) : y.appendChild(this._surface), h) {
      h.setAttribute("aria-controls", this._surface.id);
      const A = h.querySelectorAll("[data-ln-editor-action]");
      for (let C = 0; C < A.length; C++) {
        const T = A[C].getAttribute("data-ln-editor-action");
        a(T) && A[C].setAttribute("aria-pressed", "false");
      }
    }
    this._onInput = function() {
      w._syncToTextarea(), x(w.dom, "ln-editor:changed", {
        html: w._textarea.value,
        target: w.dom
      });
    }, this._onMousedownToolbar = function(A) {
      A.target.closest("[data-ln-editor-action]") && A.preventDefault();
    }, this._onClickToolbar = function(A) {
      const C = A.target.closest("[data-ln-editor-action]");
      if (!C) return;
      const T = C.getAttribute("data-ln-editor-action");
      w._execAction(T);
    }, this._onPaste = function(A) {
      _(w, A);
    }, this._onKeydown = function(A) {
      r(w, A);
    }, this._listeningSelection = !1, this._rafSelection = null, this._onSelectionChange = function() {
      w._rafSelection || (w._rafSelection = requestAnimationFrame(function() {
        w._rafSelection = null, document.contains(w._surface) && w._updateActiveStates();
      }));
    }, this._attachSelection = function() {
      w._listeningSelection || (w._listeningSelection = !0, document.addEventListener("selectionchange", w._onSelectionChange));
    }, this._detachSelection = function() {
      w._listeningSelection && (w._listeningSelection = !1, document.removeEventListener("selectionchange", w._onSelectionChange)), w._rafSelection && (cancelAnimationFrame(w._rafSelection), w._rafSelection = null);
    }, this._onFocus = function() {
      w._attachSelection(), w._updateActiveStates(), x(w.dom, "ln-editor:focus", { target: w.dom });
    }, this._onBlur = function() {
      w._detachSelection(), w._syncToTextarea(), x(w.dom, "ln-editor:blur", { target: w.dom });
    }, this._onTextareaInput = function() {
      w._surface.innerHTML !== w._textarea.value && (w._surface.innerHTML = w._textarea.value, x(w.dom, "ln-editor:changed", {
        html: w._textarea.value,
        target: w.dom
      }));
    }, this._surface.addEventListener("input", this._onInput), this._surface.addEventListener("paste", this._onPaste), this._surface.addEventListener("keydown", this._onKeydown), this._surface.addEventListener("focus", this._onFocus), this._surface.addEventListener("blur", this._onBlur), this._textarea.addEventListener("input", this._onTextareaInput), h && (h.addEventListener("mousedown", this._onMousedownToolbar), h.addEventListener("click", this._onClickToolbar)), this._onSetContent = function(A) {
      const C = A.detail && A.detail.html;
      C !== void 0 && (w._surface.innerHTML = C, w._syncToTextarea(), x(w.dom, "ln-editor:changed", {
        html: w._textarea.value,
        target: w.dom
      }));
    }, y.addEventListener("ln-editor:set-content", this._onSetContent);
    const E = this._textarea.form;
    return E && (this._onFormReset = function() {
      setTimeout(function() {
        w._surface.innerHTML = w._textarea.value, x(y, "ln-editor:changed", {
          html: w._textarea.value,
          target: y
        });
      }, 0);
    }, E.addEventListener("reset", this._onFormReset)), this;
  }
  o.prototype._syncToTextarea = function() {
    this._textarea && (this._textarea.value = this._surface.innerHTML);
  }, o.prototype._execAction = function(y) {
    if (!(!y || U(this.dom, "ln-editor:before-change", {
      action: y,
      target: this.dom
    }).defaultPrevented)) {
      if (this._surface.focus(), p[y])
        document.execCommand(p[y], !1, null);
      else if (f[y]) {
        const S = f[y], d = m(this._surface);
        d && d.toLowerCase() === S ? document.execCommand("formatBlock", !1, "<p>") : document.execCommand("formatBlock", !1, "<" + S + ">");
      } else s[y] ? document.execCommand(s[y], !1, null) : y === "link" ? n(this) : y === "unlink" ? document.execCommand("unlink", !1, null) : y === "clear" && (document.execCommand("removeFormat", !1, null), document.execCommand("formatBlock", !1, "<p>"));
      this._syncToTextarea(), this._updateActiveStates();
    }
  }, o.prototype._updateActiveStates = function() {
    const y = this.dom.querySelector('[role="toolbar"]');
    if (!y) return;
    const w = window.getSelection();
    if (!w || w.rangeCount === 0) return;
    const S = w.anchorNode;
    if (!S || !this._surface.contains(S)) return;
    const d = y.querySelectorAll("[data-ln-editor-action]");
    for (let v = 0; v < d.length; v++) {
      const h = d[v], E = h.getAttribute("data-ln-editor-action");
      let A = !1;
      if (p[E])
        try {
          A = document.queryCommandState(p[E]);
        } catch {
        }
      else if (f[E]) {
        const C = m(this._surface);
        A = C && C.toLowerCase() === f[E];
      } else if (s[E])
        try {
          A = document.queryCommandState(s[E]);
        } catch {
        }
      else E === "link" && (A = !!b(w.anchorNode, "A", this._surface));
      if (a(E)) {
        const C = String(A);
        h.getAttribute("aria-pressed") !== C && h.setAttribute("aria-pressed", C);
      }
      A ? h.classList.contains("ln-editor-active") || h.classList.add("ln-editor-active") : h.classList.contains("ln-editor-active") && h.classList.remove("ln-editor-active");
    }
  }, o.prototype.getHTML = function() {
    return this._surface ? this._surface.innerHTML : "";
  }, o.prototype.setHTML = function(y) {
    this._surface && (this._surface.innerHTML = y, this._syncToTextarea(), x(this.dom, "ln-editor:changed", {
      html: this._textarea.value,
      target: this.dom
    }));
  }, o.prototype.destroy = function() {
    if (!this.dom[e]) return;
    this._surface && (this._surface.removeEventListener("input", this._onInput), this._surface.removeEventListener("paste", this._onPaste), this._surface.removeEventListener("keydown", this._onKeydown), this._surface.removeEventListener("focus", this._onFocus), this._surface.removeEventListener("blur", this._onBlur), this._surface.remove());
    const y = this.dom.querySelector('[role="toolbar"]');
    y && (y.removeEventListener("mousedown", this._onMousedownToolbar), y.removeEventListener("click", this._onClickToolbar)), this._detachSelection ? this._detachSelection() : document.removeEventListener("selectionchange", this._onSelectionChange), this.dom.removeEventListener("ln-editor:set-content", this._onSetContent);
    const w = this._textarea ? this._textarea.form : null;
    if (w && this._onFormReset && w.removeEventListener("reset", this._onFormReset), this._textarea && (this._onTextareaInput && this._textarea.removeEventListener("input", this._onTextareaInput), this._textarea.removeAttribute("data-ln-editor-source")), this._closeLinkPopover)
      this._closeLinkPopover();
    else {
      const S = this.dom.querySelector(".ln-editor__link-popover");
      S && S.remove();
    }
    delete this.dom[e];
  };
  function m(y) {
    const w = window.getSelection();
    if (!w || w.rangeCount === 0) return null;
    let S = w.anchorNode;
    if (!S) return null;
    for (; S && S !== y; ) {
      if (S.nodeType === 1) {
        const d = S.tagName;
        if (d === "H2" || d === "H3" || d === "H4" || d === "BLOCKQUOTE" || d === "PRE" || d === "P")
          return d;
      }
      S = S.parentNode;
    }
    return null;
  }
  function b(y, w, S) {
    for (; y && y !== S; ) {
      if (y.nodeType === 1 && y.tagName === w)
        return y;
      y = y.parentNode;
    }
    return null;
  }
  function _(y, w) {
    w.preventDefault();
    let S = "";
    if (w.clipboardData && (S = w.clipboardData.getData("text/html"), !S)) {
      const v = w.clipboardData.getData("text/plain");
      v && (S = v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n\n/g, "</p><p>").replace(/\n/g, "<br>"), S = "<p>" + S + "</p>");
    }
    if (!S) return;
    const d = g(S);
    d && document.execCommand("insertHTML", !1, d);
  }
  function g(y) {
    const w = document.createElement("div");
    return w.innerHTML = y, c(w), w.innerHTML;
  }
  function c(y) {
    const w = Array.from(y.childNodes);
    for (let S = 0; S < w.length; S++) {
      const d = w[S];
      if (d.nodeType !== 3) {
        if (d.nodeType !== 1) {
          y.removeChild(d);
          continue;
        }
        if (u[d.tagName]) {
          const v = Array.from(d.attributes);
          for (let h = 0; h < v.length; h++) {
            const E = v[h].name;
            if (d.tagName === "A" && E === "href") {
              const A = d.getAttribute("href") || "";
              /^(https?:|mailto:|\/|#)/.test(A) || d.removeAttribute("href");
            } else
              d.removeAttribute(E);
          }
          d.tagName === "A" && d.setAttribute("rel", "noopener noreferrer"), c(d);
        } else {
          for (; d.firstChild; )
            y.insertBefore(d.firstChild, d);
          y.removeChild(d);
        }
      }
    }
  }
  function r(y, w) {
    if (!(w.ctrlKey || w.metaKey)) return;
    let S = null;
    switch (w.key.toLowerCase()) {
      case "b":
        S = "bold";
        break;
      case "i":
        S = "italic";
        break;
      case "u":
        S = "underline";
        break;
      case "k":
        S = "link";
        break;
    }
    S && (w.preventDefault(), y._execAction(S));
  }
  function n(y) {
    const w = window.getSelection();
    if (!w || w.rangeCount === 0) return;
    const S = b(w.anchorNode, "A", y._surface), d = w.getRangeAt(0).cloneRange();
    y._closeLinkPopover && y._closeLinkPopover();
    const v = it(y.dom, "ln-editor-link-popover", "ln-editor");
    if (!v) return;
    const h = v.firstElementChild;
    if (!h) return;
    const E = h.querySelector('input[type="url"]'), A = h.querySelector('[data-ln-editor-action="confirm-link"]'), C = h.querySelector('[data-ln-editor-action="cancel-link"]');
    S && (E.value = S.getAttribute("href") || "");
    const T = y.dom.querySelector('[role="toolbar"]');
    T ? T.after(h) : y.dom.insertBefore(h, y._surface), E.focus();
    function k() {
      const H = window.getSelection();
      H.removeAllRanges(), H.addRange(d);
    }
    function I() {
      document.removeEventListener("mousedown", M), y._closeLinkPopover = null, h.remove();
    }
    function q() {
      const H = E.value.trim();
      if (I(), k(), y._surface.focus(), H)
        if (S)
          S.setAttribute("href", H), S.setAttribute("rel", "noopener noreferrer"), y._syncToTextarea(), x(y.dom, "ln-editor:changed", {
            html: y._textarea.value,
            target: y.dom
          });
        else {
          document.execCommand("createLink", !1, H);
          const j = window.getSelection();
          if (j && j.anchorNode) {
            const W = b(j.anchorNode, "A", y._surface);
            W && (W.setAttribute("rel", "noopener noreferrer"), y._syncToTextarea());
          }
        }
      else S && document.execCommand("unlink", !1, null);
    }
    function D() {
      I(), k(), y._surface.focus();
    }
    function N() {
      I();
    }
    function M(H) {
      const j = y.dom.contains(H.target) && H.target.closest('[data-ln-editor-action="link"]');
      !h.contains(H.target) && !j && N();
    }
    y._closeLinkPopover = I, A.addEventListener("click", q), C.addEventListener("click", D), E.addEventListener("keydown", function(H) {
      H.key === "Enter" ? (H.preventDefault(), q()) : H.key === "Escape" && (H.preventDefault(), D());
    }), document.addEventListener("mousedown", M);
  }
  P(t, e, o, "ln-editor", {
    attributes: i
  });
})();
(function() {
  const t = "lnFill";
  if (window[t] !== void 0) return;
  const e = { lnFillForm: !0, lnFillStore: !0 };
  function i(p) {
    const f = {}, s = p.dataset;
    for (const l in s) {
      if (!l.startsWith("lnFill") || e[l]) continue;
      const a = l.slice(6);
      a && (f[a.charAt(0).toLowerCase() + a.slice(1)] = s[l]);
    }
    return f;
  }
  function u(p, f) {
    const s = window.CSS && CSS.escape ? CSS.escape(f) : f, l = document.querySelectorAll('[data-ln-fill-id="' + s + '"]');
    if (l.length === 0) return null;
    for (let a = 0; a < l.length; a++) {
      const o = l[a].getAttribute("data-ln-fill-form");
      if (o) {
        const m = document.getElementById(o);
        if (m && p.contains(m)) return l[a];
      }
    }
    return l[0];
  }
  document.addEventListener("click", function(p) {
    if (p.ctrlKey || p.metaKey || p.button === 1) return;
    const f = p.target.closest("[data-ln-fill-form]");
    if (!f) return;
    const s = f.getAttribute("data-ln-fill-form"), l = document.getElementById(s);
    if (!l) return;
    const a = i(f), o = Object.keys(a).length > 0;
    window.lnCore.lnFill(l, o ? a : null);
  }), document.addEventListener("ln-fill:request", function(p) {
    const f = p.detail;
    if (!f) return;
    const s = p.target, l = f.id;
    if (l == null) {
      window.lnCore.lnFill(s, null);
      return;
    }
    const a = u(s, l);
    if (!a) return;
    const o = i(a);
    window.lnCore.lnFill(s, o);
  }), window[t] = !0;
})();
function go(t, e = "-") {
  if (t == null) return "";
  const i = e || "-", u = i.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, i).replace(new RegExp(`${u}+`, "g"), i).replace(new RegExp(`^${u}+|${u}+$`, "g"), "");
}
(function() {
  const t = "data-ln-slug-from", e = "lnSlug";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-slug-from": { prop: "sourceName", type: "string", read: V, fallback: "", description: "Name of the source input field to derive URL slug from" }
  }, u = Y(i), p = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value");
  function f(s) {
    if (s.tagName !== "INPUT")
      return console.warn("[ln-slug] Can only be applied to <input>, got:", s.tagName), this;
    const l = s.form;
    if (!l)
      return console.warn("[ln-slug] Slug input is not inside a <form>:", s), this;
    X(this, s, u);
    const a = l.elements[this.sourceName];
    if (!a)
      return console.warn('[ln-slug] Source field "' + this.sourceName + '" not found in form:', s), this;
    if (typeof a.addEventListener != "function")
      return console.warn('[ln-slug] Source field "' + this.sourceName + '" is a RadioNodeList (same-name group) — single source field required:', s), this;
    this.dom = s, this.form = l, this.source = a, this._pristine = s.value === "", this._mirroring = !1;
    const o = this;
    return $e(s, p, {
      get: function() {
        return p.get.call(s);
      },
      set: function(m) {
        p.set.call(s, m), o._mirroring || (o._pristine = m === "" || m === null || m === void 0);
      }
    }), this._onSource = function() {
      o._pristine && o._mirror();
    }, this._onSlug = function() {
      o._mirroring || (o._pristine = o.dom.value === "");
    }, this._onFormReset = function() {
      setTimeout(function() {
        o._pristine = o.dom.value === "";
      }, 0);
    }, a.addEventListener("input", this._onSource), s.addEventListener("input", this._onSlug), l.addEventListener("reset", this._onFormReset), this._pristine && a.value && a.value.trim() !== "" && this._mirror(), this;
  }
  f.prototype._mirror = function() {
    this._mirroring = !0, this.dom.value = go(this.source.value), this.dom.dispatchEvent(new Event("input", { bubbles: !0 })), this._mirroring = !1;
  }, f.prototype.destroy = function() {
    this.dom[e] && (this.source.removeEventListener("input", this._onSource), this.dom.removeEventListener("input", this._onSlug), this._onFormReset && this.form && this.form.removeEventListener("reset", this._onFormReset), Object.defineProperty(this.dom, "value", p), delete this.dom[e]);
  }, P(t, e, f, "ln-slug", {
    attributes: i
  });
})();
function _o(t, e = Date.now()) {
  if (!t)
    return { value: 0, unit: "second", isOlderThanMonth: !1 };
  const i = typeof e == "number" ? e : e.getTime(), u = t.getTime(), p = Math.floor((u - i) / 1e3), f = Math.abs(p);
  return f < 10 ? { value: 0, unit: "second", isOlderThanMonth: !1 } : f < 60 ? { value: p, unit: "second", isOlderThanMonth: !1 } : f < 3600 ? { value: Math.round(p / 60), unit: "minute", isOlderThanMonth: !1 } : f < 86400 ? { value: Math.round(p / 3600), unit: "hour", isOlderThanMonth: !1 } : f < 604800 ? { value: Math.round(p / 86400), unit: "day", isOlderThanMonth: !1 } : f < 2592e3 ? { value: Math.round(p / 604800), unit: "week", isOlderThanMonth: !1 } : { value: Math.round(p / 2592e3), unit: "month", isOlderThanMonth: !0 };
}
function ae(t, e, i = /* @__PURE__ */ new Date()) {
  switch (t) {
    case "full":
      return { dateStyle: "long", timeStyle: "short" };
    case "date":
      return { dateStyle: "medium" };
    case "time":
      return { timeStyle: "short" };
    case "short":
    default: {
      const u = { month: "short", day: "numeric" };
      return e && e.getFullYear() !== i.getFullYear() && (u.year = "numeric"), u;
    }
  }
}
(function() {
  const t = "data-ln-time", e = "lnTime";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-time": { type: "enum", values: ["relative", "short", "medium", "long", "iso"], fallback: "relative", effect: E, description: "Time format style preset or activator" },
    "data-ln-time-locale": { type: "string", effect: E, description: "BCP 47 language tag override for time formatting" }
  }, u = {}, p = {};
  function f(T) {
    return T.getAttribute("data-ln-time-locale") || tt(T);
  }
  function s(T, k) {
    const I = (T || "") + "|" + JSON.stringify(k);
    return u[I] || (u[I] = new Intl.DateTimeFormat(T, k)), u[I];
  }
  function l(T) {
    const k = T || "";
    return p[k] || (p[k] = new Intl.RelativeTimeFormat(T, { numeric: "auto", style: "narrow" })), p[k];
  }
  const a = /* @__PURE__ */ new Set();
  let o = null;
  function m() {
    o || (o = setInterval(_, 6e4));
  }
  function b() {
    o && (clearInterval(o), o = null);
  }
  function _() {
    for (const T of a) {
      if (!document.body.contains(T.dom)) {
        a.delete(T);
        continue;
      }
      w(T);
    }
    a.size === 0 && b();
  }
  function g(T, k) {
    const I = Tt(k), q = (k || "").toLowerCase().split("-")[0], D = s(k, ae("full", T)), N = D.resolvedOptions().locale.toLowerCase().split("-")[0];
    if (I && N !== q && I.monthsLong) {
      const M = I.monthsLong[T.getMonth()], H = T.getDate(), j = T.getFullYear(), W = String(T.getHours()).padStart(2, "0"), G = String(T.getMinutes()).padStart(2, "0");
      return `${H} ${M} ${j}, ${W}:${G}`;
    }
    return D.format(T);
  }
  function c(T, k) {
    const I = ae("short", T), q = Tt(k), D = (k || "").toLowerCase().split("-")[0], N = s(k, I), M = N.resolvedOptions().locale.toLowerCase().split("-")[0];
    if (q && M !== D && q.monthsShort) {
      const H = q.monthsShort[T.getMonth()], j = T.getDate(), W = I.year ? " " + T.getFullYear() : "";
      return `${j} ${H}${W}`;
    }
    return N.format(T);
  }
  function r(T, k) {
    return s(k, ae("date", T)).format(T);
  }
  function n(T, k) {
    return s(k, ae("time", T)).format(T);
  }
  function y(T, k) {
    const I = _o(T);
    return I.isOlderThanMonth ? c(T, k) : l(k).format(I.value, I.unit);
  }
  function w(T) {
    const k = T.dom.getAttribute("datetime");
    if (!k) return;
    const I = ot(k);
    if (!I) return;
    const q = T.dom.getAttribute(t) || "short", D = f(T.dom);
    let N;
    switch (q) {
      case "relative":
        N = y(I, D);
        break;
      case "full":
        N = g(I, D);
        break;
      case "date":
        N = r(I, D);
        break;
      case "time":
        N = n(I, D);
        break;
      default:
        N = c(I, D);
        break;
    }
    T._formattedText = N, T.dom.textContent !== N && (T.dom.textContent = N), q !== "full" && (T.dom.title = g(I, D));
  }
  const S = /* @__PURE__ */ new Set();
  let d = !1;
  function v() {
    Ut(), !d && (d = !0, document.addEventListener("ln-core:locale-change", function() {
      S.forEach(function(T) {
        w(T);
      });
    }));
  }
  function h(T) {
    return this.dom = T, S.add(this), v(), w(this), T.getAttribute(t) === "relative" && (a.add(this), m()), this;
  }
  h.prototype.render = function() {
    w(this);
  }, h.prototype.destroy = function() {
    S.delete(this), this._onLocaleChange && document.removeEventListener("ln-core:locale-change", this._onLocaleChange), a.delete(this), a.size === 0 && b(), delete this.dom[e];
  };
  function E(T) {
    const k = T[e];
    if (!k) return;
    T.getAttribute(t) === "relative" ? (a.add(k), m()) : (a.delete(k), a.size === 0 && b()), w(k);
  }
  function A(T) {
    T.nodeType === 1 && T.hasAttribute && T.hasAttribute(t) && T[e] && w(T[e]);
  }
  function C(T) {
    const k = T[e];
    k && T.textContent !== k._formattedText && w(k);
  }
  P(t, e, h, "ln-time", {
    attributes: i,
    extraAttributes: ["datetime", "lang"],
    onAttributeChange: E,
    onSubtreeChange: C,
    onInit: A
  });
})();
function bo(t, e, i) {
  if (!Array.isArray(t) || !e || !e.field) return t;
  const { field: u, direction: p } = e, f = p === "desc", s = t.map((a) => a ? a[u] : void 0), l = ge(s);
  return [...t].sort((a, o) => {
    const m = a ? a[u] : void 0, b = o ? o[u] : void 0, _ = _e(m, b, l, i);
    return f ? -_ : _;
  });
}
function He(t, e) {
  if (!Array.isArray(t) || !e || typeof e != "object") return t;
  const i = Object.keys(e).filter((u) => Array.isArray(e[u]) && e[u].length > 0);
  return i.length ? t.filter((u) => u ? i.every((p) => nn(u[p], e[p])) : !1) : t;
}
function yo(t, e, i) {
  if (!Array.isArray(t) || !e || !i || !i.length) return t;
  const u = Ne(e);
  return u.length ? t.filter((p) => p ? u.every(
    (f) => i.some((s) => {
      const l = p[s];
      return l != null && li(String(l), [f]);
    })
  ) : !1) : t;
}
function vo(t, e, i) {
  if (!Array.isArray(t) || !t.length) return 0;
  if (i === "count") return t.length;
  const u = t.map((f) => f && f[e] != null ? parseFloat(f[e]) : NaN).filter((f) => Number.isFinite(f)), p = u.reduce((f, s) => f + s, 0);
  return i === "sum" ? p : i === "avg" && u.length ? p / u.length : 0;
}
function wo(t, e = {}, i = [], u) {
  if (!Array.isArray(t))
    return { records: [], total: 0, filtered: 0 };
  const p = t.length;
  let f = t;
  e.filters && (f = He(f, e.filters)), e.search && (f = yo(f, e.search, i));
  const s = f.length;
  if (e.sort && (f = bo(f, e.sort, u)), e.offset || e.limit) {
    const l = e.offset || 0, a = e.limit || f.length;
    f = f.slice(l, l + a);
  }
  return { records: f, total: p, filtered: s };
}
function Ao(t, e) {
  return !Array.isArray(t) || !e || typeof e != "object" ? t : t.map((i) => {
    if (!i) return null;
    const u = { ...i };
    for (const [p, f] of Object.entries(e))
      if (typeof f == "function")
        try {
          u[p] = f(i);
        } catch {
          u[p] = void 0;
        }
    return u;
  });
}
function Eo(t, e, i, u = "_meta") {
  if (!Array.isArray(t) || !t.includes(u)) return !0;
  for (const p of Object.keys(e || {})) {
    if (!t.includes(p)) return !0;
    const f = e[p] && e[p].indexes || [], s = i && i[p] || [];
    if (f.some((l) => !s.includes(l))) return !0;
  }
  return !1;
}
function So(t) {
  return { ok: !1, error: t && t.message ? t.message : String(t) };
}
function Co(t) {
  if (!t || typeof t != "string") return null;
  const e = t.trim();
  if (!e) return null;
  try {
    const i = JSON.parse(e);
    return Array.isArray(i) ? i : null;
  } catch {
    return null;
  }
}
(function() {
  const t = "data-ln-data-store", e = "lnDataStore";
  if (window[e] !== void 0) return;
  function i(L, R, O) {
    const B = L.getAttribute(R);
    if (B === "never" || B === "-1") return -1;
    const F = parseInt(B, 10);
    return isNaN(F) ? O : F;
  }
  const u = {
    "data-ln-data-store": { type: "marker", effect: ln, description: "Identifies the element as a data-store definition container" },
    "data-ln-data-store-indexes": { type: "list", effect: ln, description: "Comma-separated index field names for the IndexedDB store" },
    "data-ln-data-store-seed": { type: "string", description: "Selector or element ID of an external seed script block" },
    "data-ln-data-store-stale": { prop: "_staleThreshold", type: "integer", read: i, fallback: 300, description: "Cache staleness threshold in seconds, or -1/never" },
    "data-ln-data-store-search-fields": { prop: "_searchFields", type: "list", read: Qe, description: "Record fields to index for client-side search" },
    "data-ln-data-store-no-local-query": { prop: "noLocalQuery", type: "boolean", read: Et, description: "Bypasses local IndexedDB query resolution, forcing remote fetching" },
    "data-ln-data-store-frozen": { type: "marker", description: "Applied at runtime to indicate store schema is locked in IndexedDB" }
  }, p = Y(u), f = "ln_app_cache", s = "_meta", l = "1.0";
  let a = null, o = null;
  const m = {};
  function b(L) {
    L && L.name === "QuotaExceededError" && x(document, "ln-data-store:quota-exceeded", { error: L });
  }
  function _() {
    const L = {};
    for (const R of document.querySelectorAll(`[${t}]`)) {
      const O = R.id;
      if (O) {
        const B = R.getAttribute("data-ln-data-store-indexes") || "";
        L[O] = {
          indexes: B.split(",").map((F) => F.trim()).filter(Boolean)
        };
      }
    }
    return L;
  }
  function g() {
    return o || (o = new Promise((L) => {
      if (typeof indexedDB > "u")
        return console.warn("[ln-data-store] IndexedDB is not available in this environment"), L(null);
      const R = _(), O = Object.keys(R), B = indexedDB.open(f);
      B.onerror = () => {
        console.warn("[ln-data-store] IndexedDB open failed"), L(null);
      }, B.onsuccess = (F) => {
        const K = F.target.result, Q = Array.from(K.objectStoreNames), J = O.filter((ft) => Q.includes(ft));
        let st = {};
        if (J.length > 0) {
          const ft = K.transaction(J, "readonly");
          for (const ht of J)
            st[ht] = Array.from(ft.objectStore(ht).indexNames);
        }
        if (!Eo(Q, R, st, s))
          return c(K), a = K, L(K);
        const zi = K.version;
        K.close();
        const ie = indexedDB.open(f, zi + 1);
        let Rt = !1, Dt = null;
        ie.onblocked = () => {
          console.warn("[ln-data-store] Database upgrade blocked — waiting for other tabs to close connection"), x(document, "ln-data-store:blocked", { db: f }), Dt || (Dt = setTimeout(() => {
            Rt || (console.warn("[ln-data-store] Database upgrade timed out while blocked"), Rt = !0, o = null, L(null));
          }, 5e3));
        }, ie.onerror = () => {
          Rt || (Dt && clearTimeout(Dt), Rt = !0, o = null, console.warn("[ln-data-store] Database upgrade failed"), L(null));
        }, ie.onupgradeneeded = (ft) => {
          const ht = ft.target.result, Ki = ft.target.transaction;
          ht.objectStoreNames.contains(s) || ht.createObjectStore(s, { keyPath: "key" });
          for (const zt of O)
            if (ht.objectStoreNames.contains(zt)) {
              const re = Ki.objectStore(zt);
              for (const Ot of R[zt].indexes)
                re.indexNames.contains(Ot) || re.createIndex(Ot, Ot, { unique: !1 });
            } else {
              const re = ht.createObjectStore(zt, { keyPath: "id" });
              for (const Ot of R[zt].indexes)
                re.createIndex(Ot, Ot, { unique: !1 });
            }
        }, ie.onsuccess = (ft) => {
          if (Rt) {
            ft.target.result && ft.target.result.close();
            return;
          }
          Dt && clearTimeout(Dt), Rt = !0;
          const ht = ft.target.result;
          c(ht), a = ht, L(ht);
        };
      };
    }), o);
  }
  function c(L) {
    L.onversionchange = () => {
      L.close(), a = null, o = null;
    };
  }
  function r() {
    return a ? Promise.resolve(a) : (o = null, g());
  }
  async function n(L) {
    if (!Nt() || !L) return L;
    const R = { ...L }, O = R.id, B = await or(R);
    return !B || !B.encrypted ? L : {
      ...B,
      id: O
    };
  }
  async function y(L) {
    return !L || !L.encrypted || !Nt() ? L : sr(L, { silent: !0 });
  }
  const w = (L, R) => r().then((O) => O ? O.transaction(L, R).objectStore(L) : null);
  function S(L) {
    return new Promise((R, O) => {
      L.onsuccess = () => R(L.result), L.onerror = () => {
        b(L.error), O(L.error);
      };
    });
  }
  const d = (L) => w(L, "readonly").then((R) => R ? S(R.getAll()) : []).then((R) => Nt() ? Promise.all(R.map((O) => y(O))) : R), v = (L, R) => w(L, "readonly").then((O) => O ? S(O.get(R)).then((B) => B !== void 0 ? B : typeof R == "string" && R.trim() !== "" && !isNaN(Number(R)) ? S(O.get(Number(R))) : typeof R == "number" ? S(O.get(String(R))) : null) : null).then((O) => O ? y(O) : null), h = (L, R) => (Nt() ? n(R) : Promise.resolve(R)).then((B) => w(L, "readwrite").then((F) => F ? S(F.put(B)) : null)), E = (L, R) => w(L, "readwrite").then((O) => O ? S(O.delete(R)).then(() => {
    if (typeof R == "string" && R.trim() !== "" && !isNaN(Number(R)))
      return S(O.delete(Number(R)));
    if (typeof R == "number")
      return S(O.delete(String(R)));
  }) : null), A = (L) => w(L, "readwrite").then((R) => R ? S(R.clear()) : null), C = (L) => w(L, "readonly").then((R) => R ? S(R.count()) : 0), T = (L) => w(s, "readonly").then((R) => R ? S(R.get(L)) : null), k = (L, R) => w(s, "readwrite").then((O) => {
    if (O)
      return R.key = L, S(O.put(R));
  });
  function I(L) {
    return this.dom = L, this._name = L.id, this._name || console.warn("[ln-data-store] missing id — the store cannot be addressed", L), X(this, L, p), this._handlers = null, this.isLoaded = !1, this.canServe = !1, this.isInitialized = !1, this.initializationError = null, this.hasCache = !1, this.isSyncing = !1, this.lastSyncedAt = null, this.totalCount = 0, this.presenters = null, this._mutationChain = Promise.resolve(), m[this._name] = this, q(this), this.ready = Z(this), this;
  }
  function q(L) {
    L._handlers = {
      create: (R) => D(L, "create", R.detail, () => M(L, R.detail)),
      update: (R) => D(L, "update", R.detail, () => H(L, R.detail)),
      delete: (R) => D(L, "delete", R.detail, () => j(L, R.detail)),
      "bulk-delete": (R) => D(L, "bulk-delete", R.detail, () => W(L, R.detail)),
      "sync-failed": (R) => {
        L.isSyncing = !1, x(L.dom, "ln-data-store:sync-error", {
          store: L._name,
          error: R.detail && R.detail.error,
          status: R.detail && R.detail.status
        });
      }
    };
    for (const [R, O] of Object.entries(L._handlers))
      L.dom.addEventListener(`ln-data-store:request-${R}`, O);
  }
  function D(L, R, O, B) {
    const F = O && O.requestId;
    return L._mutationChain = L._mutationChain.then(() => L.ready).then(() => {
      if (L.initializationError) throw L.initializationError;
      return B();
    }).catch((K) => G(L, R, F, K)), L._mutationChain;
  }
  function N(L) {
    return C(L._name).then((R) => (L.totalCount = R, L.hasCache = !0, L.isLoaded = !0, L.canServe = !0, k(L._name, {
      schema_version: l,
      last_synced_at: L.lastSyncedAt,
      has_cache: !0,
      record_count: L.totalCount
    })));
  }
  function M(L, { tempId: R, data: O = {}, requestId: B } = {}) {
    const F = { ...O, id: R };
    return h(L._name, F).then(() => N(L)).then(() => {
      x(L.dom, "ln-data-store:created", { store: L._name, record: F, tempId: R, requestId: B });
    });
  }
  function H(L, { id: R, data: O = {}, requestId: B } = {}) {
    return v(L._name, R).then((F) => {
      if (!F) throw new Error(`Record not found: ${R}`);
      const K = F.id, Q = { ...F, ...O, id: K }, J = O.id, st = J !== void 0 && J !== K;
      return (st ? Fi(L._name, K, { ...Q, id: J }) : h(L._name, Q)).then(() => N(L)).then(() => {
        x(L.dom, "ln-data-store:updated", { store: L._name, record: st ? { ...Q, id: J } : Q, previous: F, requestId: B });
      });
    });
  }
  function j(L, { id: R, requestId: O } = {}) {
    return v(L._name, R).then((B) => {
      if (!B) {
        x(L.dom, "ln-data-store:deleted", { store: L._name, id: R, requestId: O, missing: !0 });
        return;
      }
      const F = B.id;
      return E(L._name, F).then(() => N(L)).then(() => {
        x(L.dom, "ln-data-store:deleted", { store: L._name, id: F, requestId: O });
      });
    });
  }
  function W(L, { ids: R = [], requestId: O } = {}) {
    return R.length ? Promise.all(R.map((B) => v(L._name, B))).then((B) => {
      const F = B.filter(Boolean).map((K) => K.id);
      return St(L._name, F).then(() => N(L)).then(() => {
        x(L.dom, "ln-data-store:deleted", { store: L._name, ids: F, requestId: O });
      });
    }) : (x(L.dom, "ln-data-store:deleted", { store: L._name, ids: [], requestId: O }), Promise.resolve());
  }
  function G(L, R, O, B) {
    console.error("[ln-data-store] " + R + " failed:", B), x(L.dom, "ln-data-store:mutation-error", {
      store: L._name,
      action: R,
      requestId: O,
      error: B
    });
  }
  function et(L) {
    let R = null;
    const O = L.dom.getAttribute("data-ln-data-store-seed");
    if (O && (R = document.getElementById(O), !R))
      try {
        R = document.querySelector(O);
      } catch {
      }
    return R || (R = L.dom.querySelector('script[type="application/json"]') || L.dom.querySelector("script")), R && R.textContent ? Co(R.textContent) : null;
  }
  function Z(L) {
    const R = et(L);
    return L._seedRecords = R, R ? (L.lastSyncedAt = Math.floor(Date.now() / 1e3), L.totalCount = R.length, L.hasCache = !0, L.isLoaded = !0, L.canServe = !0, L.isInitialized = !0, setTimeout(() => {
      x(L.dom, "ln-data-store:ready", { store: L._name, count: L.totalCount, source: "seed" }), x(L.dom, "ln-data-store:initialized", { store: L._name, hasCache: !0, lastSyncedAt: L.lastSyncedAt, count: L.totalCount, source: "seed" });
    }, 0), g().then((O) => {
      if (O)
        return A(L._name).then(() => z(L._name, R)).then(() => k(L._name, {
          schema_version: l,
          last_synced_at: L.lastSyncedAt,
          has_cache: !0,
          record_count: L.totalCount
        }));
    }).catch(() => {
    }), Promise.resolve({ ok: !0, source: "seed" })) : g().then((O) => {
      if (!O) throw new Error("IndexedDB is unavailable");
      return T(L._name);
    }).then((O) => {
      if (!R)
        if (L.initializationError = null, O && O.schema_version === l)
          L.lastSyncedAt = O.last_synced_at || null, L.totalCount = O.record_count || 0, L.hasCache = O.has_cache === !0 || L.totalCount > 0, L.hasCache && (L.isLoaded = !0, L.canServe = !0, x(L.dom, "ln-data-store:ready", { store: L._name, count: L.totalCount, source: "cache" })), L.isInitialized = !0, x(L.dom, "ln-data-store:initialized", { store: L._name, hasCache: L.hasCache, lastSyncedAt: L.lastSyncedAt, count: L.totalCount });
        else {
          if (O && O.schema_version !== l)
            return A(L._name).then(() => k(L._name, { schema_version: l, last_synced_at: null, has_cache: !1, record_count: 0 })).then(() => {
              L.isInitialized = !0, L.hasCache = !1, x(L.dom, "ln-data-store:initialized", { store: L._name, hasCache: !1, lastSyncedAt: null, count: 0 });
            });
          L.isInitialized = !0, L.hasCache = !1, x(L.dom, "ln-data-store:initialized", { store: L._name, hasCache: !1, lastSyncedAt: null, count: 0 });
        }
    }).catch((O) => R ? (L.lastSyncedAt = Math.floor(Date.now() / 1e3), L.totalCount = R.length, L.hasCache = !0, L.isLoaded = !0, L.canServe = !0, L.isInitialized = !0, x(L.dom, "ln-data-store:ready", { store: L._name, count: L.totalCount, source: "seed" }), x(L.dom, "ln-data-store:initialized", { store: L._name, hasCache: !0, lastSyncedAt: L.lastSyncedAt, count: L.totalCount, source: "seed" }), { ok: !0, source: "seed" }) : (L.isInitialized = !0, L.isLoaded = !1, L.canServe = !1, L.hasCache = !1, L.isSyncing = !1, L.initializationError = O, x(L.dom, "ln-data-store:initialization-error", { store: L._name, error: O }), { ok: !1, error: O }));
  }
  function $(L) {
    L.isSyncing = !0, x(L.dom, "ln-data-store:request-remote-sync", { since: L.lastSyncedAt });
  }
  function z(L, R) {
    return r().then((O) => O ? (Nt() ? Promise.all(R.map((F) => n(F))) : Promise.resolve(R)).then((F) => new Promise((K, Q) => {
      const J = O.transaction(L, "readwrite"), st = J.objectStore(L);
      F.forEach((qt) => st.put(qt)), J.oncomplete = () => K(), J.onerror = () => {
        b(J.error), Q(J.error);
      };
    })) : void 0);
  }
  function St(L, R) {
    return r().then((O) => {
      if (O)
        return new Promise((B, F) => {
          const K = O.transaction(L, "readwrite"), Q = K.objectStore(L);
          R.forEach((J) => {
            Q.delete(J), typeof J == "string" && J.trim() !== "" && !isNaN(Number(J)) ? Q.delete(Number(J)) : typeof J == "number" && Q.delete(String(J));
          }), K.oncomplete = () => B(), K.onerror = () => F(K.error);
        });
    });
  }
  function Fi(L, R, O) {
    return (Nt() ? n(O) : Promise.resolve(O)).then((F) => r().then((K) => {
      if (K)
        return new Promise((Q, J) => {
          const st = K.transaction(L, "readwrite"), qt = st.objectStore(L);
          qt.put(F), qt.delete(R), st.oncomplete = () => Q(), st.onerror = () => {
            b(st.error), J(st.error);
          };
        });
    }));
  }
  const Pi = new Intl.Collator(void 0, { numeric: !0, sensitivity: "base" });
  function Bi(L, R, O) {
    return vo(L, R, O);
  }
  function ne(L, R) {
    return Ao(R, L.presenters && L.presenters.computed);
  }
  function an(L, R, O) {
    return wo(R, O, L._searchFields, Pi);
  }
  I.prototype.getAll = function(L = {}) {
    const R = this;
    if (R._seedRecords) {
      const O = an(R, R._seedRecords, L);
      return Promise.resolve({
        data: ne(R, O.records),
        total: O.total,
        filtered: O.filtered
      });
    }
    return d(R._name).then((O) => {
      const B = an(R, O, L);
      return {
        data: ne(R, B.records),
        total: B.total,
        filtered: B.filtered
      };
    });
  }, I.prototype.getById = function(L) {
    return v(this._name, L).then((R) => R ? ne(this, [R])[0] : null);
  }, I.prototype.count = function(L) {
    if (this._seedRecords) {
      const O = L && Object.keys(L).length > 0;
      return Promise.resolve(O ? He(this._seedRecords, L).length : this._seedRecords.length);
    }
    return L && Object.keys(L).length > 0 ? d(this._name).then((O) => He(O, L).length) : C(this._name);
  }, I.prototype.aggregate = function(L, R) {
    return d(this._name).then((O) => Bi(O, L, R));
  }, I.prototype.setPresenters = function(L) {
    this.presenters = L;
  }, I.prototype.applySync = function(L, R, O, B) {
    B = B || {};
    const F = this;
    let K = r().then((Q) => {
      if (!Q) throw new Error("IndexedDB unavailable");
    });
    return L.length > 0 && (K = K.then(() => z(F._name, L))), R.length > 0 && (K = K.then(() => St(F._name, R))), K.then(() => C(F._name)).then((Q) => (F.totalCount = B.total !== void 0 ? B.total : Q, F.hasCache = !0, k(F._name, {
      schema_version: l,
      last_synced_at: O,
      has_cache: !0,
      record_count: F.totalCount
    }))).then(() => {
      const Q = !F.isLoaded;
      return F.isLoaded = !0, F.canServe = !0, F.isSyncing = !1, F.lastSyncedAt = O, Q ? (x(F.dom, "ln-data-store:loaded", { store: F._name, count: F.totalCount, meta: B }), x(F.dom, "ln-data-store:ready", { store: F._name, count: F.totalCount, source: "server", meta: B })) : x(F.dom, "ln-data-store:synced", {
        store: F._name,
        added: L.length,
        deleted: R.length,
        changed: !0,
        meta: B
      }), { ok: !0 };
    }).catch((Q) => {
      F.isSyncing = !1;
      const J = Q && Q.message ? Q.message : String(Q);
      return console.error("[ln-data-store] applySync failed:", Q), x(F.dom, "ln-data-store:sync-error", {
        store: F._name,
        error: J
      }), So(Q);
    });
  }, I.prototype.applyQuery = function(L, R) {
    R = R || {};
    const O = this;
    let B = Promise.resolve();
    return L.length > 0 && (B = B.then(() => z(O._name, L))), B.then(() => C(O._name)).then((F) => (O.totalCount = R.total !== void 0 ? R.total : F, L.length > 0 && (O.canServe = !0), ne(O, L))).catch((F) => (console.error("[ln-data-store] applyQuery failed:", F), []));
  }, I.prototype.forceSync = function() {
    this.isSyncing || $(this);
  }, I.prototype.fullReload = function() {
    const L = this;
    return A(L._name).then(() => k(L._name, {
      schema_version: l,
      last_synced_at: null,
      has_cache: !1,
      record_count: 0
    })).then(() => {
      L.isLoaded = !1, L.hasCache = !1, L.lastSyncedAt = null, L.totalCount = 0, $(L);
    });
  }, I.prototype.destroy = function() {
    if (this._handlers) {
      for (const [L, R] of Object.entries(this._handlers))
        this.dom.removeEventListener(`ln-data-store:request-${L}`, R);
      this._handlers = null;
    }
    delete m[this._name], delete this.dom[e];
  };
  function Hi() {
    return r().then((L) => {
      if (!L) return;
      const R = Array.from(L.objectStoreNames);
      return new Promise((O, B) => {
        const F = L.transaction(R, "readwrite");
        R.forEach((K) => F.objectStore(K).clear()), F.oncomplete = () => O(), F.onerror = () => B(F.error);
      });
    }).then(() => {
      Object.values(m).forEach((L) => {
        L.isLoaded = !1, L.canServe = !1, L.isInitialized = !1, L.initializationError = null, L.hasCache = !1, L.isSyncing = !1, L.lastSyncedAt = null, L.totalCount = 0;
      });
    });
  }
  const Ui = "data-ln-data-store-frozen";
  function ln(L, R) {
    L.setAttribute(Ui, R);
  }
  P(t, e, I, "ln-data-store", {
    attributes: u
  }), window[e].clearAll = Hi, window[e].init = window[e], window[e].setStorageKey = pn, typeof window < "u" && (window.lnCore = window.lnCore || {}, window.lnCore.setStorageKey = pn);
})();
const To = {
  offset: "offset",
  limit: "limit",
  search: "search",
  sortField: "sort_field",
  sortDir: "sort_dir"
};
function Ct(...t) {
  return t.filter((e) => e != null && e !== "").map((e, i) => {
    const u = String(e);
    return i === 0 ? u.replace(/\/+$/, "") : u.replace(/^\/+/, "").replace(/\/+$/, "");
  }).filter(Boolean).join("/");
}
function ko(t, e) {
  if (!t || typeof t != "object") return "";
  const i = Object.assign({}, To);
  if (e && typeof e == "object")
    for (const p in e)
      e[p] !== void 0 && e[p] !== null && e[p] !== "" && (i[p] = e[p]);
  const u = new URLSearchParams();
  return t.search && u.append(i.search, t.search), t.offset != null && u.append(i.offset, t.offset), t.limit != null && u.append(i.limit, t.limit), t.sort && t.sort.field && t.sort.direction && (u.append(i.sortField, t.sort.field), u.append(i.sortDir, t.sort.direction)), t.filters && typeof t.filters == "object" && Object.keys(t.filters).forEach((p) => {
    const f = t.filters[p];
    Array.isArray(f) && f.length > 0 && u.append(p, f.join(","));
  }), u.toString();
}
function Lo(t, e, i) {
  let u = Ct(t, e);
  return i && (u += (u.indexOf("?") !== -1 ? "&" : "?") + i), u;
}
function Rn(t) {
  const e = t && t.content !== void 0 ? t.content : t, i = t && t.message ? t.message : null;
  return { record: e, message: i };
}
(function() {
  const t = "data-ln-api-connector", e = "lnApiConnector", i = "lnConnector";
  if (window[e] !== void 0) return;
  function u(g) {
    const c = g[e];
    c && c.refreshConfig();
  }
  function p(g) {
    return g.getAttribute("data-ln-api-path") || g.getAttribute("data-ln-api-endpoint") || "";
  }
  const f = {
    "data-ln-api-connector": { type: "marker", description: "Mounts API connector bridging REST backend and Ashlar data coordinators" },
    "data-ln-api-base-url": { prop: "baseUrl", read: V, type: "string", fallback: "", effect: u, description: "Base URL endpoint for API requests" },
    "data-ln-api-path": { prop: "path", read: p, type: "string", fallback: "", effect: u, description: "Resource path appended to base URL" },
    "data-ln-api-endpoint": { read: p, type: "string", fallback: "", effect: u, description: "Alias for data-ln-api-path" },
    "data-ln-api-headers": { prop: "rawHeaders", read: V, type: "json", fallback: null, effect: u, description: "Custom HTTP headers in JSON format or semicolon-separated pairs" },
    "data-ln-api-param-offset": { effect: u, type: "string", fallback: "offset", description: "Query parameter name for pagination offset" },
    "data-ln-api-param-limit": { effect: u, type: "string", fallback: "limit", description: "Query parameter name for pagination page size" },
    "data-ln-api-param-search": { effect: u, type: "string", fallback: "search", description: "Query parameter name for text search filter" },
    "data-ln-api-param-sort-field": { effect: u, type: "string", fallback: "sort_field", description: "Query parameter name for sort field" },
    "data-ln-api-param-sort-dir": { effect: u, type: "string", fallback: "sort_dir", description: "Query parameter name for sort direction" },
    "data-ln-api-connector-query-debounce": { effect: u, type: "integer", fallback: 200, min: 0, description: "Debounce delay in milliseconds before dispatching query requests" }
  }, s = Y(f);
  function l(g) {
    return g.ok ? g.status === 204 ? null : g.json() : g.json().catch(() => null).then((c) => {
      const r = new Error("HTTP " + g.status + ": " + g.statusText);
      throw r.status = g.status, r.data = c, r;
    });
  }
  const a = /* @__PURE__ */ new WeakMap();
  let o = 0;
  function m(g, c) {
    return !g || c == null ? g || "query" : (a.has(g) || a.set(g, ++o), "page:" + a.get(g) + ":" + c);
  }
  function b(g) {
    return this.dom = g, X(this, g, s), g[e] = this, g[i] = this, this.namespace = "ln-api-connector", this._inflight = /* @__PURE__ */ new Map(), this._queryTimers = /* @__PURE__ */ new Map(), this.refreshConfig(), this._handlers = null, _(this), this;
  }
  b.prototype.refreshConfig = function() {
    const g = this.dom;
    this.credentials = "same-origin", this.headers = Bn(this.rawHeaders);
    const c = {}, r = g.getAttribute("data-ln-api-param-offset");
    r && (c.offset = r);
    const n = g.getAttribute("data-ln-api-param-limit");
    n && (c.limit = n);
    const y = g.getAttribute("data-ln-api-param-search");
    y && (c.search = y);
    const w = g.getAttribute("data-ln-api-param-sort-field");
    w && (c.sortField = w);
    const S = g.getAttribute("data-ln-api-param-sort-dir");
    S && (c.sortDir = S), this.paramKeys = c;
    const d = g.getAttribute("data-ln-api-connector-query-debounce");
    this.queryDebounce = d !== null ? +d : 200, x(this.dom, "ln-api-connector:config-changed", {
      baseUrl: this.baseUrl,
      path: this.path,
      headers: this.headers,
      paramKeys: this.paramKeys
    });
  }, b.prototype._reqHeaders = function(g) {
    const c = Object.assign({}, this.headers);
    return !c.Accept && !c.accept && (c.Accept = "application/json"), !c["Content-Type"] && !c["content-type"] && (c["Content-Type"] = "application/json"), g && (c["X-Idempotency-Key"] = g), c;
  }, b.prototype.cancel = function(g) {
    return g && this._inflight.has(g) ? (this._inflight.get(g).abort(), this._inflight.delete(g), !0) : !1;
  }, b.prototype.fetchDelta = function(g, c) {
    const r = this;
    let n = Ct(r.baseUrl, r.path);
    g != null && g !== "" && (n += (n.indexOf("?") !== -1 ? "&" : "?") + "since=" + encodeURIComponent(g));
    const y = c || "sync";
    r._inflight.has(y) && r._inflight.get(y).abort();
    const w = new AbortController();
    return r._inflight.set(y, w), window.fetch(n, {
      method: "GET",
      headers: r._reqHeaders(),
      credentials: r.credentials,
      signal: w.signal
    }).then(l).finally(function() {
      r._inflight.get(y) === w && r._inflight.delete(y);
    });
  }, b.prototype.query = function(g, c) {
    const r = this, n = ko(g, r.paramKeys), y = Lo(r.baseUrl, r.path, n), w = m(c, g && g.offset);
    r._inflight.has(w) && r._inflight.get(w).abort();
    const S = new AbortController();
    return r._inflight.set(w, S), window.fetch(y, {
      method: "GET",
      headers: r._reqHeaders(),
      credentials: r.credentials,
      signal: S.signal
    }).then(l).finally(function() {
      r._inflight.get(w) === S && r._inflight.delete(w);
    });
  }, b.prototype.create = function(g, c, r) {
    const n = this;
    return window.fetch(Ct(n.baseUrl, c || n.path), {
      method: "POST",
      headers: n._reqHeaders(r),
      credentials: n.credentials,
      body: JSON.stringify(g)
    }).then(l);
  }, b.prototype.update = function(g, c, r, n, y) {
    const w = this;
    r != null && (c = Object.assign({}, c, { expected_version: r }));
    const S = n ? Ct(w.baseUrl, n) : Ct(w.baseUrl, w.path, g);
    return window.fetch(S, {
      method: "PUT",
      headers: w._reqHeaders(y),
      credentials: w.credentials,
      body: JSON.stringify(c)
    }).then(l);
  }, b.prototype.delete = function(g, c, r) {
    const n = this;
    return window.fetch(Ct(n.baseUrl, c || n.path, g), {
      method: "DELETE",
      headers: n._reqHeaders(r),
      credentials: n.credentials
    }).then(l);
  }, b.prototype.bulkDelete = function(g, c, r) {
    const n = this;
    return window.fetch(Ct(n.baseUrl, c || n.path, "bulk-delete"), {
      method: "DELETE",
      headers: n._reqHeaders(r),
      credentials: n.credentials,
      body: JSON.stringify({ ids: g })
    }).then(l);
  };
  function _(g) {
    g._handlers = {
      sync: function(c) {
        const r = c.detail || {}, n = r.meta && r.meta.targetEl ? r.meta.targetEl : null;
        g.fetchDelta(r.since, n).then(function(y) {
          x(g.dom, "ln-api-connector:fetched", { data: y, since: r.since, meta: r.meta || null });
        }).catch(function(y) {
          y && y.name === "AbortError" || x(g.dom, "ln-api-connector:error", {
            action: "sync",
            error: y.message,
            status: y.status || 0,
            data: y.data || null,
            since: r.since,
            meta: r.meta || null
          });
        });
      },
      query: function(c) {
        const r = c.detail || {}, n = r.query || r, y = r.meta && r.meta.targetEl ? r.meta.targetEl : null, w = m(y, n.offset), S = g.queryDebounce;
        function d(h, E, A) {
          g.query(E, A).then(function(C) {
            const T = C || {};
            x(g.dom, "ln-api-connector:fetched", {
              data: T.data || (Array.isArray(T) ? T : []),
              total: T.total,
              filtered: T.filtered,
              offset: E.offset,
              queryGen: E.queryGen,
              meta: h.meta || null
            });
          }).catch(function(C) {
            C && C.name === "AbortError" || x(g.dom, "ln-api-connector:error", {
              action: "query",
              error: C.message,
              status: C.status || 0,
              data: C.data || null,
              meta: h.meta || null
            });
          });
        }
        if (S === 0) {
          d(r, n, y);
          return;
        }
        g._queryTimers.has(w) && clearTimeout(g._queryTimers.get(w));
        const v = setTimeout(function() {
          g._queryTimers.delete(w), d(r, n, y);
        }, S);
        g._queryTimers.set(w, v);
      },
      cancel: function(c) {
        const r = c.detail || {}, n = r.meta && r.meta.targetEl ? r.meta.targetEl : r.targetEl || r.key;
        n && g.cancel(n);
      },
      create: function(c) {
        const r = c.detail || {};
        g.create(r.data, r.url, r.idempotencyKey).then(function(n) {
          const y = Rn(n);
          x(g.dom, "ln-api-connector:created", {
            record: y.record,
            tempId: r.tempId,
            message: y.message,
            meta: r.meta || null
          });
        }).catch(function(n) {
          n && n.name === "AbortError" || x(g.dom, "ln-api-connector:error", {
            action: "create",
            error: n.message,
            status: n.status || 0,
            data: n.data || null,
            tempId: r.tempId,
            meta: r.meta || null
          });
        });
      },
      update: function(c) {
        const r = c.detail || {};
        g.update(r.id, r.data, r.expected_version, r.url, r.idempotencyKey).then(function(n) {
          const y = Rn(n);
          x(g.dom, "ln-api-connector:updated", {
            record: y.record,
            id: r.id,
            message: y.message,
            meta: r.meta || null
          });
        }).catch(function(n) {
          n && n.name === "AbortError" || x(g.dom, "ln-api-connector:error", {
            action: "update",
            error: n.message,
            status: n.status || 0,
            data: n.data || null,
            id: r.id,
            conflictData: n.status === 409 ? n.data : null,
            meta: r.meta || null
          });
        });
      },
      delete: function(c) {
        const r = c.detail || {};
        g.delete(r.id, r.url, r.idempotencyKey).then(function(n) {
          const y = n && n.message ? n.message : null;
          x(g.dom, "ln-api-connector:deleted", {
            response: n,
            id: r.id,
            message: y,
            meta: r.meta || null
          });
        }).catch(function(n) {
          n && n.name === "AbortError" || x(g.dom, "ln-api-connector:error", {
            action: "delete",
            error: n.message,
            status: n.status || 0,
            data: n.data || null,
            id: r.id,
            meta: r.meta || null
          });
        });
      },
      bulkDelete: function(c) {
        const r = c.detail || {};
        g.bulkDelete(r.ids, r.url, r.idempotencyKey).then(function(n) {
          const y = n && n.message ? n.message : null;
          x(g.dom, "ln-api-connector:bulk-deleted", {
            response: n,
            ids: r.ids,
            message: y,
            meta: r.meta || null
          });
        }).catch(function(n) {
          n && n.name === "AbortError" || x(g.dom, "ln-api-connector:error", {
            action: "bulk-delete",
            error: n.message,
            status: n.status || 0,
            data: n.data || null,
            ids: r.ids,
            meta: r.meta || null
          });
        });
      }
    }, g.dom.addEventListener("ln-api-connector:request-sync", g._handlers.sync), g.dom.addEventListener("ln-api-connector:request-query", g._handlers.query), g.dom.addEventListener("ln-api-connector:request-cancel", g._handlers.cancel), g.dom.addEventListener("ln-api-connector:request-create", g._handlers.create), g.dom.addEventListener("ln-api-connector:request-update", g._handlers.update), g.dom.addEventListener("ln-api-connector:request-delete", g._handlers.delete), g.dom.addEventListener("ln-api-connector:request-bulk-delete", g._handlers.bulkDelete);
  }
  b.prototype.destroy = function() {
    if (!this.dom[e]) return;
    const g = this;
    g._inflight && (g._inflight.forEach(function(c) {
      c.abort();
    }), g._inflight.clear()), this._queryTimers && (this._queryTimers.forEach(function(c) {
      c && clearTimeout(c);
    }), this._queryTimers.clear()), this._handlers && (g.dom.removeEventListener("ln-api-connector:request-sync", g._handlers.sync), g.dom.removeEventListener("ln-api-connector:request-query", g._handlers.query), g.dom.removeEventListener("ln-api-connector:request-cancel", g._handlers.cancel), g.dom.removeEventListener("ln-api-connector:request-create", g._handlers.create), g.dom.removeEventListener("ln-api-connector:request-update", g._handlers.update), g.dom.removeEventListener("ln-api-connector:request-delete", g._handlers.delete), g.dom.removeEventListener("ln-api-connector:request-bulk-delete", g._handlers.bulkDelete), g._handlers = null), delete this.dom[e], delete this.dom[i];
  }, P(t, e, b, "ln-api-connector", {
    attributes: f
  });
})();
(function() {
  const t = "data-ln-couchdb-connector", e = "lnCouchDbConnector", i = "lnConnector";
  if (window[e] !== void 0) return;
  function u(c) {
    const r = c[e];
    r && r.refreshConfig();
  }
  const p = {
    "data-ln-couchdb-connector": { type: "marker", description: "Mounts CouchDB/PouchDB connector bridging database and Ashlar data coordinators" },
    "data-ln-couchdb-url": { prop: "url", read: V, type: "string", fallback: "", effect: u, description: "CouchDB server base endpoint URL" },
    "data-ln-couchdb-db": { prop: "db", read: V, type: "string", fallback: "", effect: u, description: "Target CouchDB database name" },
    "data-ln-couchdb-auth": { prop: "auth", read: V, type: "string", fallback: "", effect: u, description: "Authentication credentials for CouchDB requests" },
    "data-ln-couchdb-headers": { effect: u, type: "json", fallback: null, description: "Custom HTTP headers in JSON or semicolon-separated format" }
  }, f = Y(p);
  function s(c) {
    const r = c && c.content !== void 0 ? c.content : c, n = c && c.message ? c.message : null;
    return { content: r, message: n };
  }
  function l(c) {
    return this.dom = c, X(this, c, f), c[e] = this, c[i] = this, this.namespace = "ln-couchdb-connector", this.refreshConfig(), this._deltaController = null, this._handlers = null, g(this), this;
  }
  l.prototype.refreshConfig = function() {
    const c = this.dom;
    this.credentials = "same-origin";
    const r = c.getAttribute("data-ln-couchdb-headers") || "";
    this.headers = Bn(r, "ln-couchdb-connector"), this.auth && console.warn("[ln-couchdb-connector] Security Warning: Sensitive authorization credentials detected in data-ln-couchdb-auth attribute. Storing basic authentication credentials in HTML DOM attributes is highly discouraged and vulnerable to XSS credential extraction. Please use HttpOnly session cookies or a Backend Proxy Gateway instead."), r.toLowerCase().includes("authorization") && console.warn("[ln-couchdb-connector] Security Warning: Sensitive authorization credentials detected in data-ln-couchdb-headers attribute. Please use HttpOnly session cookies or a Backend Proxy Gateway instead."), x(c, "ln-couchdb-connector:config-changed", {
      url: this.url,
      db: this.db,
      auth: this.auth ? "[REDACTED]" : "",
      headers: this.headers
    });
  };
  function a(c, r, n) {
    const y = Object.assign({}, Kt(c.headers, c.auth), n || {});
    return r && (y["Idempotency-Key"] = r), y;
  }
  l.prototype.fetchDelta = function(c) {
    const r = this;
    this._deltaController && this._deltaController.abort(), this._deltaController = new AbortController();
    const n = this._deltaController.signal, y = ["include_docs=true", "feed=normal"];
    c && y.push("since=" + encodeURIComponent(c));
    const w = wt(r.url, r.db, "_changes") + "?" + y.join("&");
    return window.fetch(w, { method: "GET", headers: Kt(r.headers, r.auth), credentials: r.credentials, signal: n }).then((S) => {
      if (!S.ok) throw new Error("HTTP " + S.status + ": " + S.statusText);
      return S.json();
    }).then((S) => {
      const d = S.results || [];
      return {
        data: d.filter((v) => !v.deleted && v.doc).map((v) => Object.assign({}, v.doc, { id: v.doc._id })),
        deleted: d.filter((v) => v.deleted).map((v) => v.id),
        synced_at: S.last_seq || c || ""
      };
    }).finally(() => {
      r._deltaController && r._deltaController.signal === n && (r._deltaController = null);
    });
  };
  function o(c, r, n) {
    const y = Object.assign({ _id: r.id }, r);
    return y._id || delete y._id, window.fetch(wt(c.url, c.db), {
      method: "POST",
      headers: a(c, n),
      credentials: c.credentials,
      body: JSON.stringify(y)
    }).then((w) => {
      if (!w.ok) throw new Error("HTTP " + w.status + ": " + w.statusText);
      return w.json();
    }).then((w) => {
      const S = s(w), d = S.content;
      return { record: Object.assign({}, y, { id: d.id, _id: d.id, _rev: d.rev }), message: S.message };
    });
  }
  l.prototype.create = function(c, r) {
    return o(this, c, r).then((n) => n.record);
  };
  function m(c, r, n, y) {
    const w = Object.assign({ id: String(r), _id: String(r) }, n), S = w._rev || w.rev;
    return (S ? Promise.resolve(S) : window.fetch(wt(c.url, c.db, null, r), { method: "GET", headers: Kt(c.headers, c.auth), credentials: c.credentials }).then((v) => {
      if (!v.ok) throw new Error("Could not retrieve document for revision mapping");
      return v.json().then((h) => h._rev);
    })).then((v) => {
      const h = Object.assign({}, w, { _rev: v });
      delete h.rev;
      const E = a(c, y, { "If-Match": v });
      return window.fetch(wt(c.url, c.db, null, r), {
        method: "PUT",
        headers: E,
        credentials: c.credentials,
        body: JSON.stringify(h)
      }).then((A) => {
        if (A.ok) return A.json().then((C) => {
          const T = s(C);
          return { record: Object.assign({}, h, { _rev: T.content.rev }), message: T.message };
        });
        if (A.status === 409) return A.json().then((C) => {
          const T = new Error("Conflict");
          throw T.status = 409, T.data = C, T;
        });
        throw new Error("HTTP " + A.status + ": " + A.statusText);
      });
    });
  }
  l.prototype.update = function(c, r, n) {
    return m(this, c, r, n).then((y) => y.record);
  };
  function b(c, r, n, y) {
    return (n ? Promise.resolve(n) : window.fetch(wt(c.url, c.db, null, r), { method: "GET", headers: Kt(c.headers, c.auth), credentials: c.credentials }).then((S) => {
      if (!S.ok) throw new Error("Could not retrieve document for revision delete");
      return S.json().then((d) => d._rev);
    })).then((S) => {
      const d = wt(c.url, c.db, null, r) + "?rev=" + encodeURIComponent(S);
      return window.fetch(d, { method: "DELETE", headers: a(c, y), credentials: c.credentials }).then((v) => {
        if (!v.ok) throw new Error("HTTP " + v.status + ": " + v.statusText);
        return v.json();
      }).then((v) => {
        const h = s(v);
        return { response: h.content, message: h.message };
      });
    });
  }
  l.prototype.delete = function(c, r, n) {
    return b(this, c, r, n).then((y) => y.response);
  };
  function _(c, r, n) {
    return !r || r.length === 0 ? Promise.resolve({ response: { ok: !0, deletedCount: 0 }, message: null }) : window.fetch(wt(c.url, c.db, "_all_docs"), {
      method: "POST",
      headers: Kt(c.headers, c.auth),
      credentials: c.credentials,
      body: JSON.stringify({ keys: r })
    }).then((y) => {
      if (!y.ok) throw new Error("HTTP " + y.status + ": " + y.statusText);
      return y.json();
    }).then((y) => {
      const S = (y.rows || []).filter((d) => !d.error && d.value && d.value.rev).map((d) => ({ _id: d.id, _rev: d.value.rev, _deleted: !0 }));
      return S.length === 0 ? { response: { ok: !0, deletedCount: 0 }, message: null } : window.fetch(wt(c.url, c.db, "_bulk_docs"), {
        method: "POST",
        headers: a(c, n),
        credentials: c.credentials,
        body: JSON.stringify({ docs: S })
      }).then((d) => {
        if (!d.ok) throw new Error("HTTP " + d.status + ": " + d.statusText);
        return d.json();
      }).then((d) => {
        const v = s(d);
        return { response: { ok: !0, results: v.content, deletedCount: S.length }, message: v.message };
      });
    });
  }
  l.prototype.bulkDelete = function(c, r) {
    return _(this, c, r).then((n) => n.response);
  };
  function g(c) {
    c._handlers = {
      sync: function(r) {
        const n = r.detail || {};
        c.fetchDelta(n.since).then(function(y) {
          x(c.dom, "ln-couchdb-connector:fetched", { data: y, since: n.since, meta: n.meta || null });
        }).catch(function(y) {
          y && y.name === "AbortError" || x(c.dom, "ln-couchdb-connector:error", {
            action: "sync",
            error: y.message,
            status: y.status || 0,
            since: n.since,
            meta: n.meta || null
          });
        });
      },
      create: function(r) {
        const n = r.detail || {};
        o(c, n.data, n.idempotencyKey).then(function(y) {
          x(c.dom, "ln-couchdb-connector:created", { record: y.record, tempId: n.tempId, message: y.message, meta: n.meta || null });
        }).catch(function(y) {
          x(c.dom, "ln-couchdb-connector:error", {
            action: "create",
            error: y.message,
            status: y.status || 0,
            tempId: n.tempId,
            meta: n.meta || null
          });
        });
      },
      update: function(r) {
        const n = r.detail || {}, y = Object.assign({}, n.data);
        n.expected_version !== void 0 && (y._rev = n.expected_version), m(c, n.id, y, n.idempotencyKey).then(function(w) {
          x(c.dom, "ln-couchdb-connector:updated", { record: w.record, id: n.id, message: w.message, meta: n.meta || null });
        }).catch(function(w) {
          x(c.dom, "ln-couchdb-connector:error", {
            action: "update",
            error: w.message,
            status: w.status || 0,
            id: n.id,
            data: w.status === 409 ? w.data : null,
            conflictData: w.status === 409 ? w.data : null,
            meta: n.meta || null
          });
        });
      },
      delete: function(r) {
        const n = r.detail || {};
        b(c, n.id, n.rev, n.idempotencyKey).then(function(y) {
          x(c.dom, "ln-couchdb-connector:deleted", { response: y.response, id: n.id, message: y.message, meta: n.meta || null });
        }).catch(function(y) {
          x(c.dom, "ln-couchdb-connector:error", {
            action: "delete",
            error: y.message,
            status: y.status || 0,
            id: n.id,
            meta: n.meta || null
          });
        });
      },
      bulkDelete: function(r) {
        const n = r.detail || {};
        _(c, n.ids, n.idempotencyKey).then(function(y) {
          x(c.dom, "ln-couchdb-connector:bulk-deleted", { response: y.response, ids: n.ids, message: y.message, meta: n.meta || null });
        }).catch(function(y) {
          x(c.dom, "ln-couchdb-connector:error", {
            action: "bulk-delete",
            error: y.message,
            status: y.status || 0,
            ids: n.ids,
            meta: n.meta || null
          });
        });
      }
    }, c.dom.addEventListener("ln-couchdb-connector:request-sync", c._handlers.sync), c.dom.addEventListener("ln-couchdb-connector:request-create", c._handlers.create), c.dom.addEventListener("ln-couchdb-connector:request-update", c._handlers.update), c.dom.addEventListener("ln-couchdb-connector:request-delete", c._handlers.delete), c.dom.addEventListener("ln-couchdb-connector:request-bulk-delete", c._handlers.bulkDelete);
  }
  l.prototype.destroy = function() {
    if (!this.dom[e]) return;
    const c = this;
    c._deltaController && (c._deltaController.abort(), c._deltaController = null), c._handlers && (c.dom.removeEventListener("ln-couchdb-connector:request-sync", c._handlers.sync), c.dom.removeEventListener("ln-couchdb-connector:request-create", c._handlers.create), c.dom.removeEventListener("ln-couchdb-connector:request-update", c._handlers.update), c.dom.removeEventListener("ln-couchdb-connector:request-delete", c._handlers.delete), c.dom.removeEventListener("ln-couchdb-connector:request-bulk-delete", c._handlers.bulkDelete), c._handlers = null), delete this.dom[e], delete this.dom[i];
  }, P(t, e, l, "ln-couchdb-connector", {
    attributes: p
  });
})();
(function() {
  const t = "data-ln-websocket-connector", e = "lnWebsocketConnector", i = "lnConnector";
  if (window[e] !== void 0) return;
  const u = 1e3, p = 3e4;
  function f(_) {
    const g = _[e];
    g && (g.command === "connect" ? g._open() : g._disconnect());
  }
  function s(_) {
    const g = _[e];
    !g || g.command !== "connect" || (g._drop("url-changed"), g._open());
  }
  const l = {
    "data-ln-websocket-connector": { prop: "command", type: "enum", values: ["connect", "disconnect"], fallback: "connect", effect: f, description: "Connection command set from outside: connect or disconnect" },
    "data-ln-websocket-connector-url": { prop: "url", read: V, type: "string", fallback: "", effect: s, description: "WebSocket endpoint URL (ws:// or wss://)" }
  }, a = Y(l), o = {
    "ln-websocket-connector:request-sync": "sync",
    "ln-websocket-connector:request-query": "query",
    "ln-websocket-connector:request-create": "create",
    "ln-websocket-connector:request-update": "update",
    "ln-websocket-connector:request-delete": "delete",
    "ln-websocket-connector:request-bulk-delete": "bulk-delete"
  };
  function m(_, g) {
    return _ === "sync" ? { since: g.since } : _ === "query" ? { query: g.query || {} } : _ === "create" ? { data: g.data, idempotencyKey: g.idempotencyKey } : _ === "update" ? { id: g.id, data: g.data, expected_version: g.expected_version, idempotencyKey: g.idempotencyKey } : _ === "delete" ? { id: g.id, idempotencyKey: g.idempotencyKey } : { ids: g.ids, idempotencyKey: g.idempotencyKey };
  }
  function b(_) {
    this.dom = _, X(this, _, a), _[e] = this, _[i] = this, this.namespace = "ln-websocket-connector", this._socket = null, this._status = "disconnected", this._attempt = 0, this._timer = null, this._seq = 0, this._pending = /* @__PURE__ */ new Map(), this._held = [];
    const g = this;
    this._onRequest = function(c) {
      g._request(o[c.type], c.detail || {});
    };
    for (const c in o) _.addEventListener(c, this._onRequest);
    return this.command === "connect" && this._open(), this;
  }
  b.prototype._open = function() {
    if (this._socket || this._timer) return;
    const _ = this, g = this.url;
    this._attempt++, this._status = "connecting", x(this.dom, "ln-websocket-connector:connecting", { url: g, attempt: this._attempt });
    let c;
    try {
      c = new WebSocket(g);
    } catch (r) {
      this._status = "disconnected", this._attempt = 0, this._failAll(this._held, r.message), this._held = [], x(this.dom, "ln-websocket-connector:disconnected", { url: g, code: 0, reason: r.message, willReconnect: !1 });
      return;
    }
    this._socket = c, c.onopen = function() {
      _._status = "connected", _._attempt = 0, x(_.dom, "ln-websocket-connector:connected", { url: g });
      const r = _._held;
      _._held = [];
      for (let n = 0; n < r.length; n++) _._send(r[n]);
    }, c.onmessage = function(r) {
      _._receive(r.data);
    }, c.onclose = function(r) {
      _._socket = null, _._status = "disconnected", _._failPending("connection closed");
      const n = _.command === "connect";
      x(_.dom, "ln-websocket-connector:disconnected", { url: g, code: r.code, reason: r.reason, willReconnect: n }), n && _._scheduleReconnect();
    };
  }, b.prototype._scheduleReconnect = function() {
    const _ = this, g = Math.min(u * Math.pow(2, Math.max(0, this._attempt - 1)), p);
    this._timer = setTimeout(function() {
      _._timer = null, _._open();
    }, g);
  }, b.prototype._drop = function(_) {
    const g = !!(this._socket || this._timer);
    clearTimeout(this._timer), this._timer = null, this._attempt = 0, this._socket && (this._socket.onopen = this._socket.onmessage = this._socket.onclose = null, this._socket.close(1e3, _), this._socket = null), g && (this._status = "disconnected", this._failPending("connection closed"), x(this.dom, "ln-websocket-connector:disconnected", { url: this.url, code: 1e3, reason: _, willReconnect: !1 }));
  }, b.prototype._disconnect = function() {
    this._drop("disconnect"), this._failAll(this._held, "disconnected"), this._held = [];
  }, b.prototype._request = function(_, g) {
    const c = { ref: String(++this._seq), type: _, detail: g };
    this._status === "connected" ? this._send(c) : this.command === "connect" ? this._held.push(c) : this._fail(c, 0, "disconnected", null);
  }, b.prototype._send = function(_) {
    this._pending.set(_.ref, _), this._socket.send(JSON.stringify(Object.assign({ ref: _.ref, type: _.type }, m(_.type, _.detail))));
  }, b.prototype._receive = function(_) {
    let g;
    try {
      g = JSON.parse(_);
    } catch {
      console.warn("[ln-websocket-connector] Ignored a frame that is not JSON:", _);
      return;
    }
    if (g.ref !== void 0) {
      const c = this._pending.get(String(g.ref));
      if (!c) return;
      this._pending.delete(c.ref), g.ok ? this._resolve(c, g.content, g.message || null) : this._fail(c, g.status || 0, g.error, g.data);
      return;
    }
    g.type === "changes" && x(this.dom, "ln-websocket-connector:fetched", {
      data: { data: g.data || [], deleted: g.deleted || [], synced_at: g.synced_at },
      since: null,
      meta: null
    });
  }, b.prototype._resolve = function(_, g, c) {
    const r = _.detail, n = r.meta || null, y = this.dom;
    if (_.type === "sync")
      x(y, "ln-websocket-connector:fetched", { data: g, since: r.since, meta: n });
    else if (_.type === "query") {
      const w = r.query || {}, S = g || {};
      x(y, "ln-websocket-connector:fetched", {
        data: S.data || [],
        total: S.total,
        filtered: S.filtered,
        offset: w.offset,
        queryGen: w.queryGen,
        meta: n
      });
    } else _.type === "create" ? x(y, "ln-websocket-connector:created", { record: g, tempId: r.tempId, message: c, meta: n }) : _.type === "update" ? x(y, "ln-websocket-connector:updated", { record: g, id: r.id, message: c, meta: n }) : _.type === "delete" ? x(y, "ln-websocket-connector:deleted", { response: g, id: r.id, message: c, meta: n }) : x(y, "ln-websocket-connector:bulk-deleted", { response: g, ids: r.ids, message: c, meta: n });
  }, b.prototype._fail = function(_, g, c, r) {
    const n = _.detail;
    x(this.dom, "ln-websocket-connector:error", {
      action: _.type,
      error: c,
      status: g,
      data: r || null,
      conflictData: g === 409 && r || null,
      since: n.since,
      id: n.id,
      ids: n.ids,
      tempId: n.tempId,
      meta: n.meta || null
    });
  }, b.prototype._failAll = function(_, g) {
    for (let c = 0; c < _.length; c++) this._fail(_[c], 0, g, null);
  }, b.prototype._failPending = function(_) {
    const g = Array.from(this._pending.values());
    this._pending.clear(), this._failAll(g, _);
  }, b.prototype.destroy = function() {
    if (this.dom[e]) {
      for (const _ in o) this.dom.removeEventListener(_, this._onRequest);
      clearTimeout(this._timer), this._timer = null, this._socket && (this._socket.onopen = this._socket.onmessage = this._socket.onclose = null, this._socket.close(1e3, "destroy"), this._socket = null), this._pending.clear(), this._held = [], delete this.dom[e], delete this.dom[i];
    }
  }, P(t, e, b, "ln-websocket-connector", {
    attributes: l
  });
})();
function xo(t) {
  return t = t || {}, {
    sort: t.sort,
    filters: t.filters,
    search: t.search,
    offset: t.offset,
    limit: t.limit,
    queryGen: t.queryGen
  };
}
function Io(t, e) {
  const i = !t || !!t.initializationError, u = !!(t && t.noLocalQuery);
  return e && (i || !t.canServe || u) ? "remote" : t && !t.initializationError ? "store" : "none";
}
function qo(t, e) {
  const i = t || {}, u = e || {}, p = i.filters && typeof i.filters == "object" ? i.filters : {}, f = u.filters && typeof u.filters == "object" ? u.filters : {};
  return {
    offset: i.offset,
    limit: i.limit,
    queryGen: i.queryGen,
    filters: Object.assign({}, p, f),
    search: u.search || i.search || "",
    sort: u.sort || i.sort || null
  };
}
class Ro {
  constructor() {
    this._pending = /* @__PURE__ */ new Map();
  }
  wait(e) {
    return new Promise((i, u) => {
      this._pending.set(e, { resolve: i, reject: u });
    });
  }
  resolve(e) {
    return this._settle(e, !1);
  }
  reject(e) {
    return this._settle(e, !0);
  }
  close(e) {
    const i = e || new Error("Mutation receipt registry closed");
    for (const u of this._pending.values()) u.reject(i);
    this._pending.clear();
  }
  _settle(e, i) {
    const u = e && e.requestId;
    if (!u) return !1;
    const p = this._pending.get(u);
    return p ? (this._pending.delete(u), i ? p.reject(e.error || new Error("Store mutation failed")) : p.resolve(e), !0) : !1;
  }
}
(function() {
  const t = "data-ln-data-coordinator", e = "lnDataCoordinator", i = "data-ln-data-coordinator-scope";
  if (window[e] !== void 0) return;
  const u = "data-ln-data-coordinator-search", p = "data-ln-data-coordinator-filters", f = "data-ln-data-coordinator-sort-field", s = "data-ln-data-coordinator-sort-direction", l = {
    "data-ln-data-coordinator": { prop: "_name", type: "string", description: "Coordinator name or identifier for data routing" },
    "data-ln-data-coordinator-scope": { type: "string", description: "Scope name addressing the bound data store and connector" },
    "data-ln-data-coordinator-connector": { type: "string", description: "Selector, identifier, or namespace of the bound connector" },
    "data-ln-data-coordinator-mapper": { type: "string", effect: c, description: "Name of the registered data mapper transform" },
    "data-ln-data-coordinator-search": { prop: "_searchAttr", type: "string", effect: c, description: "Active search query term" },
    "data-ln-data-coordinator-filters": { prop: "_filtersAttr", type: "string", effect: c, description: "Active encoded filter parameters" },
    "data-ln-data-coordinator-sort-field": { prop: "_sortFieldAttr", type: "string", effect: c, description: "Sort field name" },
    "data-ln-data-coordinator-sort-direction": { prop: "_sortDirAttr", type: "enum", values: ["asc", "desc"], fallback: "asc", effect: c, description: "Sort direction" },
    "data-ln-data-coordinator-stale": { type: "string", description: "Staleness threshold in seconds, or never/-1" },
    "data-ln-data-coordinator-no-autosync": { type: "boolean", description: "Disables automatic synchronization upon state changes" }
  }, a = Y(l), o = [
    ["[data-ln-table-source]", "data-ln-table-source", "table"],
    ["[data-ln-list-source]", "data-ln-list-source", "list"],
    ["[data-ln-chart-source]", "data-ln-chart-source", "chart"],
    ["[data-ln-options]", "data-ln-options", "options"],
    ["[data-ln-stat]", "data-ln-stat", "stat"]
  ];
  function m(r) {
    const n = r.getAttribute("data-ln-data-coordinator-connector");
    if (n) return r.querySelector(n) || document.querySelector(n) || document.getElementById(n);
    const y = r.querySelector("[data-ln-connector], [data-ln-api-connector], [data-ln-couchdb-connector], [data-ln-websocket-connector]");
    if (y) return y;
    for (const w of r.querySelectorAll("*")) {
      if (w.lnConnector) return w;
      for (const S of w.attributes) if (S.name.startsWith("data-ln-") && S.name.endsWith("-connector")) return w;
    }
    return null;
  }
  function b(r) {
    var y;
    if (!r) return "ln-connector";
    if ((y = r.lnConnector) != null && y.namespace) return r.lnConnector.namespace;
    const n = r.getAttribute("data-ln-connector");
    if (n && n !== "true") return n.startsWith("ln-") ? n : "ln-" + n + (n.endsWith("-connector") ? "" : "-connector");
    for (const w of r.attributes) if (w.name.startsWith("data-ln-") && w.name.endsWith("-connector")) return w.name.replace(/^data-/, "");
    return "ln-connector";
  }
  function _(r) {
    const n = this;
    return this.dom = r, X(this, r, a), this._name || console.warn("[ln-data-coordinator] missing id — the coordinator cannot be addressed", r), r[e] = this, this._destroyed = !1, this.mapper = null, this._unsubs = [], this._boundQueries = /* @__PURE__ */ new WeakMap(), this._boundDelivered = /* @__PURE__ */ new WeakMap(), this._mutationReceipts = new Ro(), this._queueQueryRefresh = Ht(() => {
      n._destroyed || n._refreshAll(null, !0);
    }), this.refreshMapper(), g(this), this._checkInitialSync(), this;
  }
  _.prototype._noAutosync = function(r) {
    var n;
    return this.dom.hasAttribute("data-ln-data-coordinator-no-autosync") || !!((n = r.storeEl) != null && n.hasAttribute("data-ln-data-store-no-autosync"));
  }, _.prototype._isStale = function(r) {
    var y, w;
    const n = this.dom.getAttribute("data-ln-data-coordinator-stale") || ((y = r.storeEl) == null ? void 0 : y.getAttribute("data-ln-data-store-stale"));
    return n === "never" || n === "-1" ? !1 : !((w = r.store) != null && w.lastSyncedAt) || Date.now() / 1e3 - r.store.lastSyncedAt > (parseInt(n, 10) || 300);
  }, _.prototype._checkInitialSync = function() {
    const r = this, n = this.findChildren();
    n.store && Promise.resolve(n.store.ready).then(() => {
      if (r._destroyed) return;
      const y = r.findChildren();
      y.store && y.connector && !r._noAutosync(y) && !y.store.isSyncing && (!y.store.hasCache || r._isStale(y)) && y.store.forceSync();
    }).catch((y) => r._reportError("store-initialize", y, null));
  }, _.prototype.refreshMapper = function() {
    var y, w;
    const r = this.dom.getAttribute("data-ln-data-coordinator-mapper") || this.dom.id, n = r && ((w = (y = window.lnCore) == null ? void 0 : y.getDataMapper) == null ? void 0 : w.call(y, r)) || null;
    this.mapper = { ingress: (n == null ? void 0 : n.ingress) || ((S) => S), egress: (n == null ? void 0 : n.egress) || ((S) => S) };
  }, _.prototype.findChildren = function() {
    const r = this.dom.querySelector("[data-ln-data-store]"), n = m(this.dom), y = this.dom.querySelector("[data-ln-api-queue]");
    return { storeEl: r, connectorEl: n, queueEl: y, store: (r == null ? void 0 : r.lnDataStore) || null, connector: (n == null ? void 0 : n.lnConnector) || (n == null ? void 0 : n.lnApiConnector) || (n == null ? void 0 : n.lnCouchDbConnector) || (n == null ? void 0 : n.lnWebsocketConnector) || null, queue: (y == null ? void 0 : y.lnApiQueue) || null };
  }, _.prototype._fanOutRemote = function(r, n, y, w) {
    this.refreshMapper(), r.queue ? x(r.queueEl, "ln-api-queue:request-enqueue", y) : r.connector && x(r.connectorEl, b(r.connectorEl) + ":request-" + n, w);
  }, _.prototype._fanOutCreate = function(r, n, y) {
    const w = "_temp_" + _t(), S = this.mapper.egress(n);
    r.storeEl && x(r.storeEl, "ln-data-store:request-create", { tempId: w, data: S }), this._fanOutRemote(r, "create", { chainKey: w, op: "create", targetId: null, payload: S, expectedVersion: null, meta: { tempId: w, action: y } }, { data: S, url: y, meta: { entryId: _t(), queued: !1, op: "create", tempId: w } });
  }, _.prototype._fanOutUpdate = function(r, n, y, w, S) {
    const d = this, v = (h) => {
      const E = d.mapper.egress(y);
      r.storeEl && x(r.storeEl, "ln-data-store:request-update", { id: n, data: E }), d._fanOutRemote(r, "update", { chainKey: n, op: "update", targetId: n, payload: E, expectedVersion: w, meta: { id: n, action: S, snapshot: h } }, { id: n, data: E, expected_version: w, url: S, meta: { entryId: _t(), queued: !1, op: "update", id: n, snapshot: h } });
    };
    r.store && typeof r.store.getById == "function" ? r.store.getById(n).then((h) => v(h ? Object.assign({}, h) : null)).catch(() => v(null)) : v(null);
  }, _.prototype._fanOutDelete = function(r, n) {
    const y = this, w = (S) => {
      r.storeEl && x(r.storeEl, "ln-data-store:request-delete", { id: n }), y._fanOutRemote(r, "delete", { chainKey: n, op: "delete", targetId: n, payload: null, expectedVersion: null, meta: { id: n, snapshot: S } }, { id: n, meta: { entryId: _t(), queued: !1, op: "delete", id: n, snapshot: S } });
    };
    r.store && typeof r.store.getById == "function" ? r.store.getById(n).then((S) => w(S ? Object.assign({}, S) : null)).catch(() => w(null)) : w(null);
  }, _.prototype._fanOutBulkDelete = function(r, n) {
    const y = n.join(",");
    r.storeEl && x(r.storeEl, "ln-data-store:request-bulk-delete", { ids: n }), this._fanOutRemote(r, "bulk-delete", { chainKey: y, op: "bulk-delete", targetId: null, payload: { ids: n }, expectedVersion: null, meta: { bulkKey: y, ids: n } }, { ids: n, meta: { entryId: _t(), queued: !1, op: "bulk-delete", bulkKey: y } });
  }, _.prototype._requestStoreMutation = function(r, n, y) {
    if (!r.storeEl) return Promise.reject(new Error("Store element not found"));
    const w = _t(), S = this._mutationReceipts.wait(w);
    return x(r.storeEl, "ln-data-store:request-" + n, Object.assign({}, y, { requestId: w })), S;
  }, _.prototype._reportError = function(r, n, y) {
    this._destroyed || x(this.dom, "ln-data-coordinator:error", { operation: r, error: n, meta: y || null });
  }, _.prototype._owns = function(r) {
    var y;
    const n = this._name || ((y = this.findChildren().storeEl) == null ? void 0 : y.id);
    return !!r && r === n;
  }, _.prototype._currentQuery = function() {
    const r = this.dom.getAttribute(f), n = this.dom.getAttribute(s), y = new URLSearchParams(this.dom.getAttribute(p) || ""), w = {};
    for (const S of new Set(y.keys())) w[S] = y.getAll(S);
    return { search: this.dom.getAttribute(u) || "", filters: w, sort: r && n ? { field: r, direction: n } : null };
  }, _.prototype._refreshAll = function(r, n) {
    for (const [y, w, S] of o)
      for (const d of this.dom.ownerDocument.querySelectorAll(y))
        if (this._owns(d.getAttribute(w))) {
          if ((S === "table" || S === "list") && d.hasAttribute(S === "table" ? "data-ln-table-window" : "data-ln-list-window")) {
            x(d, "ln-" + S + (n ? ":request-invalidate" : ":request-revalidate"), { query: this._currentQuery() });
            continue;
          }
          this._serveElement(d, S, null, r);
        }
  }, _.prototype._serveElement = function(r, n, y, w) {
    const S = this.findChildren(), d = S.store;
    y && this._boundQueries.set(r, y);
    const v = this._boundQueries.get(r) || { sort: null, filters: {}, search: "" }, h = qo(v, this._currentQuery()), E = this;
    return Promise.resolve(d == null ? void 0 : d.ready).then(() => {
      if (E._destroyed) return;
      const A = Io(d, S.connector);
      if (n === "table" || n === "list" || n === "chart")
        return A === "remote" ? (x(r, "ln-" + n + ":set-loading", { loading: !0 }), x(S.connectorEl, b(S.connectorEl) + ":request-query", { query: h, meta: { targetEl: r, kind: n, offset: h.offset, limit: h.limit, queryGen: v.queryGen } })) : A !== "store" ? x(r, "ln-" + n + ":set-loading", { loading: !1 }) : d.getAll(h).then((C) => {
          E._destroyed || !E._boundDelivered || (x(r, "ln-" + n + ":set-loading", { loading: !1 }), x(r, "ln-" + n + ":set-data", { data: C.data, total: (w == null ? void 0 : w.total) ?? C.total, filtered: (w == null ? void 0 : w.filtered) ?? C.filtered, offset: v.offset, queryGen: v.queryGen }), E._boundDelivered.set(r, !0));
        });
      if (n === "options") {
        if (A === "remote") return x(S.connectorEl, b(S.connectorEl) + ":request-query", { query: {}, meta: { targetEl: r, kind: n } });
        if (A === "store") return d.getAll({}).then((C) => !E._destroyed && x(r, "ln-options:set-data", { data: C.data }));
      }
      if (n === "stat") {
        let C = y == null ? void 0 : y.filters;
        if (!C) {
          const T = r.getAttribute("data-ln-stat-filter");
          if (T != null && T.includes(":")) {
            const k = T.split(":");
            C = { [k[0].trim()]: [k.slice(1).join(":").trim()] };
          }
        }
        if (A === "remote") return x(S.connectorEl, b(S.connectorEl) + ":request-query", { query: { filters: C }, meta: { targetEl: r, kind: n } });
        if (A === "store") return d.count(C).then((T) => !E._destroyed && x(r, "ln-stat:set-count", { count: T }));
      }
    }).catch((A) => {
      E._destroyed || ((n === "table" || n === "list" || n === "chart") && x(r, "ln-" + n + ":set-loading", { loading: !1 }), E._reportError(n + "-query", A, { targetEl: r, kind: n }));
    });
  };
  function g(r) {
    const n = r._unsubs = [], y = (A, C, T) => {
      A.addEventListener(C, T), n.push(() => A.removeEventListener(C, T));
    };
    y(r.dom, "ln-data-store:request-remote-sync", (A) => {
      r.refreshMapper();
      const C = r.findChildren();
      C.store && C.connector && x(C.connectorEl, b(C.connectorEl) + ":request-sync", { since: A.detail.since, meta: { op: "sync" } });
    }), y(r.dom, "ln-data-coordinator:request-create", (A) => r._fanOutCreate(r.findChildren(), A.detail.data || {}, A.detail.action)), y(r.dom, "ln-data-coordinator:request-update", (A) => r._fanOutUpdate(r.findChildren(), A.detail.id, A.detail.data || {}, A.detail.expected_version, A.detail.action)), y(r.dom, "ln-data-coordinator:request-delete", (A) => r._fanOutDelete(r.findChildren(), A.detail.id)), y(r.dom, "ln-data-coordinator:request-bulk-delete", (A) => r._fanOutBulkDelete(r.findChildren(), A.detail.ids || [])), y(r.dom, "ln-api-queue:send", (A) => r._onQueueSend(A.detail || {})), y(r.dom, "ln-api-queue:failed", (A) => {
      var C;
      return r._reportError("queue-failed", ((C = A == null ? void 0 : A.detail) == null ? void 0 : C.error) || new Error("Queue failed"), (A == null ? void 0 : A.detail) || null);
    }), y(r.dom, "ln-data-store:initialized", (A) => {
      var T;
      const C = r.findChildren();
      C.store && !C.store.initializationError && C.connector && !r._noAutosync(C) && !C.store.isSyncing && (!((T = A.detail) != null && T.hasCache) || r._isStale(C)) && C.store.forceSync();
    });
    const w = () => {
      const A = r.findChildren();
      A.store && !A.store.initializationError && A.connector && !r._noAutosync(A) && A.store.isInitialized && !A.store.isSyncing && A.store.forceSync();
    };
    y(r.dom, "ln-websocket-connector:connected", w), y(document, "submit", (A) => r._onFormSubmit(A));
    const S = (A, C, T) => {
      var k;
      r._owns(A.target.getAttribute(T)) && r._serveElement(A.target, C, C === "stat" ? { filters: ((k = A.detail) == null ? void 0 : k.filters) || null } : C === "options" ? null : xo(A.detail || {}), null);
    };
    y(document, "ln-table:request-data", (A) => S(A, "table", "data-ln-table-source")), y(document, "ln-list:request-data", (A) => S(A, "list", "data-ln-list-source")), y(document, "ln-chart:request-data", (A) => S(A, "chart", "data-ln-chart-source")), y(document, "ln-options:request-data", (A) => S(A, "options", "data-ln-options")), y(document, "ln-stat:request-count", (A) => S(A, "stat", "data-ln-stat"));
    const d = (A) => {
      r._mutationReceipts.resolve(A.detail), r._refreshAll(null, !1);
    };
    y(r.dom, "ln-data-store:ready", d), y(r.dom, "ln-data-store:created", d), y(r.dom, "ln-data-store:updated", d), y(r.dom, "ln-data-store:deleted", d), y(r.dom, "ln-data-store:mutation-error", (A) => r._mutationReceipts.reject(A.detail)), y(r.dom, "ln-data-store:synced", (A) => {
      var C;
      (C = A.detail) != null && C.changed && r._refreshAll(A.detail.meta, !1);
    }), y(r.dom, "ln-search:change", (A) => {
      var T;
      A.preventDefault();
      const C = ((T = A.detail) == null ? void 0 : T.term) != null ? A.detail.term : "";
      C !== (r.dom.getAttribute(u) || "") && r.dom.setAttribute(u, C);
    }), y(r.dom, "ln-filter:change", (A) => {
      var N;
      A.preventDefault();
      const C = (N = A.detail) == null ? void 0 : N.key;
      if (!C) return;
      const T = (A.detail.values || []).slice(), k = r._currentQuery().filters, I = k[C];
      if (I ? I.length === T.length && I.every((M, H) => M === T[H]) : !T.length) return;
      T.length ? k[C] = T : delete k[C];
      const q = new URLSearchParams();
      Object.keys(k).forEach((M) => k[M].forEach((H) => q.append(M, H)));
      const D = q.toString();
      D ? r.dom.setAttribute(p, D) : r.dom.removeAttribute(p);
    }), y(r.dom, "ln-sort:change", (A) => {
      var q, D;
      A.preventDefault();
      const C = (q = A.detail) == null ? void 0 : q.field, T = (D = A.detail) == null ? void 0 : D.direction, k = C && T && T !== "none" ? { field: C, direction: T } : null, I = r._currentQuery().sort;
      !I && !k || I && k && I.field === k.field && I.direction === k.direction || (k ? (r.dom.setAttribute(f, k.field), r.dom.setAttribute(s, k.direction)) : (r.dom.removeAttribute(f), r.dom.removeAttribute(s)));
    });
    const v = /* @__PURE__ */ new Set(["ln-api-connector", "ln-couchdb-connector", "ln-websocket-connector", "ln-connector"]), h = r.findChildren().connectorEl;
    if (h) {
      const A = b(h);
      v.add(A), y(r.dom, A + ":connected", w);
    }
    const E = () => {
      const A = r.findChildren().store;
      (!A || A.initializationError) && r._refreshAll(null, !1);
    };
    v.forEach((A) => {
      y(r.dom, A + ":fetched", (C) => r._reconcileServerFetch(C.detail)), y(r.dom, A + ":created", (C) => r._reconcileServerMutation("create", C.detail)), y(r.dom, A + ":updated", (C) => r._reconcileServerMutation("update", C.detail)), y(r.dom, A + ":deleted", (C) => r._reconcileServerMutation("ack", C.detail)), y(r.dom, A + ":bulk-deleted", (C) => r._reconcileServerMutation("ack", C.detail)), y(r.dom, A + ":created", E), y(r.dom, A + ":updated", E), y(r.dom, A + ":deleted", E), y(r.dom, A + ":bulk-deleted", E), y(r.dom, A + ":error", (C) => r._reconcileServerMutation("error", C.detail));
    });
  }
  _.prototype._onQueueSend = function(r) {
    this.refreshMapper();
    const n = this.findChildren();
    if (!n.connector || !n.queue) return;
    const y = r.meta || {}, w = b(n.connectorEl), S = r.idempotencyKey || r.entryId, d = {
      create: () => x(n.connectorEl, w + ":request-create", { data: r.payload, url: y.action || null, idempotencyKey: S, meta: { entryId: r.entryId, queued: !0, op: "create", tempId: y.tempId } }),
      update: () => x(n.connectorEl, w + ":request-update", { id: r.targetId, data: r.payload, expected_version: r.expectedVersion, url: y.action || null, idempotencyKey: S, meta: { entryId: r.entryId, queued: !0, op: "update", id: r.targetId } }),
      delete: () => x(n.connectorEl, w + ":request-delete", { id: r.targetId, idempotencyKey: S, meta: { entryId: r.entryId, queued: !0, op: "delete", id: r.targetId } }),
      "bulk-delete": () => {
        var v;
        return x(n.connectorEl, w + ":request-bulk-delete", { ids: ((v = r.payload) == null ? void 0 : v.ids) || [], idempotencyKey: S, meta: { entryId: r.entryId, queued: !0, op: "bulk-delete", bulkKey: y.bulkKey } });
      }
    };
    d[r.op] && d[r.op]();
  }, _.prototype._onFormSubmit = function(r) {
    const n = r.target;
    if (r.defaultPrevented) return;
    const y = n.hasAttribute(i) ? n.getAttribute(i) : null;
    if (y === null || (y ? !this._owns(y) : n.closest("[" + t + "]") !== this.dom)) return;
    const w = Pn(n);
    if (w !== "POST" && w !== "PUT" && w !== "PATCH") return;
    r.preventDefault();
    const S = We(n);
    delete S._method, delete S._token;
    const d = S.id, v = S.expected_version, h = n.getAttribute("action") || "", E = this.findChildren();
    delete S.id, delete S.expected_version, w === "POST" ? this._fanOutCreate(E, S, h) : this._fanOutUpdate(E, d, S, v, h);
  }, _.prototype._reconcileServerFetch = function(r) {
    if (!r) return;
    const n = r.meta || {}, y = this.findChildren(), w = r.data;
    this.refreshMapper();
    const S = Array.isArray(w) ? w : (w == null ? void 0 : w.data) || [], d = Array.isArray(w == null ? void 0 : w.deleted) ? w.deleted : [], v = Array.isArray(w) ? Math.floor(Date.now() / 1e3) : (w == null ? void 0 : w.synced_at) ?? (w == null ? void 0 : w.since) ?? Math.floor(Date.now() / 1e3), h = S.map((A) => this.mapper.ingress(A)), E = !y.store || y.store.initializationError;
    if (!(E && !n.kind)) {
      if (!n.kind) return y.store.applySync(h, d, v, { total: r.total, filtered: r.filtered });
      (E ? Promise.resolve(h) : y.store.applyQuery(h, { total: r.total })).then((A) => {
        const C = n.kind;
        C === "table" || C === "list" || C === "chart" ? (x(n.targetEl, "ln-" + C + ":set-loading", { loading: !1 }), x(n.targetEl, "ln-" + C + ":set-data", { data: A, total: r.total ?? A.length, filtered: r.filtered ?? A.length, offset: r.offset, queryGen: n.queryGen }), this._boundDelivered.set(n.targetEl, !0)) : C === "options" ? E ? x(n.targetEl, "ln-options:set-data", { data: A }) : y.store.getAll({}).then((T) => x(n.targetEl, "ln-options:set-data", { data: T.data })) : C === "stat" && x(n.targetEl, "ln-stat:set-count", { count: r.filtered ?? r.total ?? h.length });
      });
    }
  }, _.prototype._reconcileServerMutation = function(r, n) {
    var S;
    if (!n) return;
    const y = this.findChildren(), w = n.meta || {};
    if (r === "create") {
      if (!n.record) return this._reportError("create-empty-response", new Error("Create response missing record payload"), w);
      const d = this.mapper.ingress(n.record);
      (y.storeEl ? this._requestStoreMutation(y, "update", { id: w.tempId, data: d }) : Promise.resolve()).then(() => {
        w.queued && y.queue && x(y.queueEl, "ln-api-queue:resolve-create", { entryId: w.entryId, oldKey: w.tempId, newId: d.id });
      }).catch((v) => this._reportError("create-reconcile", v, w));
    } else if (r === "update") {
      const d = n.record ? this.mapper.ingress(n.record) : null;
      (y.storeEl && d ? this._requestStoreMutation(y, "update", { id: w.id, data: d }) : Promise.resolve()).then(() => {
        w.queued && y.queue && x(y.queueEl, "ln-api-queue:ack", { entryId: w.entryId });
      }).catch((v) => this._reportError("update-reconcile", v, w));
    } else if (r === "ack")
      w.queued && y.queue && x(y.queueEl, "ln-api-queue:ack", { entryId: w.entryId });
    else if (r === "error") {
      const d = n.status || ((S = n.error) == null ? void 0 : S.status) || 0;
      w.kind && w.offset != null && x(w.targetEl, "ln-" + w.kind + ":page-failed", { offset: w.offset }), w.queued && y.queue && x(y.queueEl, "ln-api-queue:nack", { entryId: w.entryId, reason: d === 401 || d === 419 ? "auth" : d === 0 || d >= 500 ? "retry" : "drop" }), y.storeEl && (x(y.storeEl, "ln-data-store:request-sync-failed", { error: n.error || n, status: d }), w.queued || (w.op === "update" && w.snapshot ? x(y.storeEl, "ln-data-store:request-update", { id: w.id, data: w.snapshot }) : w.op === "create" && w.tempId ? x(y.storeEl, "ln-data-store:request-delete", { id: w.tempId }) : w.op === "delete" && w.snapshot && x(y.storeEl, "ln-data-store:request-create", { tempId: w.id, data: w.snapshot }))), this._reportError("connector-error", n.error || n, w);
    }
  }, _.prototype.destroy = function() {
    var r;
    if (this.dom[e]) {
      for (this._destroyed = !0; (r = this._unsubs) != null && r.length; ) this._unsubs.pop()();
      this._unsubs = this._boundQueries = this._boundDelivered = this._queueQueryRefresh = null, this._mutationReceipts.close(new Error("Data coordinator destroyed")), this._mutationReceipts = null, delete this.dom[e];
    }
  };
  function c(r, n) {
    const y = r[e];
    if (y) {
      if (n === "data-ln-data-coordinator-mapper") y.refreshMapper();
      else if (n === u || n === p || n === f || n === s) {
        if (n === u) {
          const w = r.getAttribute(u) || "";
          r.hasAttribute("data-ln-search") && r.getAttribute("data-ln-search") !== w && r.setAttribute("data-ln-search", w);
        }
        y._queueQueryRefresh();
      }
    }
  }
  P(t, e, _, "ln-data-coordinator", {
    attributes: l
  }), window[e].init = window[e];
})();
const Do = "ln_api_queue", Oo = 2, nt = "outbox", at = "_queue_meta";
function ct(t, e) {
  return t.error || new Error(e);
}
function Ft(t, e) {
  return t.bound([e, -1 / 0], [e, 1 / 0]);
}
function Dn(t) {
  return "seq:" + t;
}
function le(t) {
  return "paused:" + t;
}
function On(t) {
  t.leaseOwner = null, t.leaseUntil = 0;
}
function No(t, e, i) {
  return typeof t != "string" || t.indexOf(e) === -1 ? t : t.split(e).join(i);
}
function Mo(t, e, i, u) {
  const p = /* @__PURE__ */ new Map(), f = [], s = [];
  for (const l of t || [])
    p.has(l.chainKey) || p.set(l.chainKey, []), p.get(l.chainKey).push(l);
  return p.forEach((l, a) => {
    l.sort((m, b) => m.seq - b.seq);
    const o = l[0];
    if (!(!o || o.status === "failed")) {
      if (o.status === "inflight" && (o.leaseUntil || 0) > u) {
        s.push({ chainKey: a, at: o.leaseUntil });
        return;
      }
      if ((o.nextAttemptAt || 0) > u) {
        s.push({ chainKey: a, at: o.nextAttemptAt });
        return;
      }
      o.status = "inflight", o.leaseOwner = e, o.leaseUntil = u + i, o.updatedAt = u, f.push(o);
    }
  }), { entries: f, wakeups: s };
}
function Fo(t, e, i, u, p) {
  const f = [], s = [];
  for (const l of t || []) {
    if (l.entryId === e) {
      s.push(l.entryId);
      continue;
    }
    l.chainKey === i && (l.chainKey = u, l.targetId === i && (l.targetId = u), l.meta && l.meta.id === i && (l.meta.id = u), l.meta && typeof l.meta.action == "string" && (l.meta.action = No(l.meta.action, i, u)), l.updatedAt = p, f.push(l));
  }
  return { changed: f, deleted: s };
}
class Po {
  constructor(e) {
    e = e || {}, this.indexedDB = e.indexedDB || globalThis.indexedDB, this.keyRange = e.IDBKeyRange || globalThis.IDBKeyRange, this.dbName = e.dbName || Do, this.now = e.now || (() => Date.now()), this.uuid = e.uuid || (() => crypto.randomUUID()), this._db = null, this._ready = null;
  }
  open() {
    return this._ready ? this._ready : !this.indexedDB || !this.keyRange ? Promise.resolve(null) : (this._ready = new Promise((e, i) => {
      const u = this.indexedDB.open(this.dbName, Oo);
      u.onupgradeneeded = (p) => {
        const f = p.target.result;
        let s;
        f.objectStoreNames.contains(nt) ? s = p.target.transaction.objectStore(nt) : s = f.createObjectStore(nt, { keyPath: "entryId" }), s.indexNames.contains("by_scope_chain") || s.createIndex("by_scope_chain", ["scope", "chainKey"], { unique: !1 }), s.indexNames.contains("by_scope_seq") || s.createIndex("by_scope_seq", ["scope", "seq"], { unique: !1 }), f.objectStoreNames.contains(at) || f.createObjectStore(at, { keyPath: "key" });
      }, u.onerror = () => i(ct(u, "Queue database open failed")), u.onsuccess = (p) => {
        this._db = p.target.result, this._db.onversionchange = () => this.close(), e(this._db);
      };
    }), this._ready);
  }
  close() {
    this._db && this._db.close(), this._db = null, this._ready = null;
  }
  deleteDatabase() {
    return this.close(), this.indexedDB ? new Promise((e, i) => {
      const u = this.indexedDB.deleteDatabase(this.dbName);
      u.onsuccess = () => e(), u.onerror = () => i(ct(u, "Queue database delete failed")), u.onblocked = () => i(new Error("Queue database delete blocked"));
    }) : Promise.resolve();
  }
  allForScope(e) {
    return this.open().then((i) => i ? new Promise((u, p) => {
      const s = i.transaction(nt, "readonly").objectStore(nt).index("by_scope_seq").getAll(Ft(this.keyRange, e));
      s.onsuccess = () => u(s.result || []), s.onerror = () => p(ct(s, "Queue scope read failed"));
    }) : []);
  }
  enqueue(e, i) {
    return i = i || {}, this.open().then((u) => u ? new Promise((p, f) => {
      const s = u.transaction([at, nt], "readwrite"), l = s.objectStore(at), a = s.objectStore(nt), o = Dn(e);
      let m = null;
      const b = (g) => {
        const c = g + 1;
        m = {
          entryId: this.uuid(),
          scope: e,
          chainKey: i.chainKey,
          seq: c,
          op: i.op,
          targetId: i.targetId !== void 0 ? i.targetId : null,
          payload: i.payload,
          expectedVersion: i.expectedVersion !== void 0 ? i.expectedVersion : null,
          meta: i.meta || {},
          attempts: 0,
          nextAttemptAt: 0,
          status: "pending",
          leaseOwner: null,
          leaseUntil: 0,
          createdAt: this.now(),
          updatedAt: this.now()
        }, l.put({ key: o, value: c }), a.put(m);
      }, _ = l.get(o);
      _.onerror = () => f(ct(_, "Queue sequence read failed")), _.onsuccess = () => {
        const g = _.result;
        if (g && typeof g.value == "number") {
          b(g.value);
          return;
        }
        const c = a.index("by_scope_seq").getAll(Ft(this.keyRange, e));
        c.onerror = () => f(ct(c, "Queue sequence migration failed")), c.onsuccess = () => {
          const r = (c.result || []).reduce((n, y) => Math.max(n, y.seq || 0), 0);
          b(r);
        };
      }, s.oncomplete = () => p(m), s.onerror = () => f(s.error || new Error("Queue enqueue transaction failed")), s.onabort = () => f(s.error || new Error("Queue enqueue transaction aborted"));
    }) : null);
  }
  claimReady(e, i, u) {
    return this.open().then((p) => p ? new Promise((f, s) => {
      const l = p.transaction(nt, "readwrite"), a = l.objectStore(nt), o = a.index("by_scope_seq").getAll(Ft(this.keyRange, e)), m = this.now();
      let b = { entries: [], wakeups: [] };
      o.onerror = () => s(ct(o, "Queue claim read failed")), o.onsuccess = () => {
        b = Mo(o.result || [], i, u, m);
        for (const _ of b.entries) a.put(_);
      }, l.oncomplete = () => f(b), l.onerror = () => s(l.error || new Error("Queue claim transaction failed")), l.onabort = () => s(l.error || new Error("Queue claim transaction aborted"));
    }) : { entries: [], wakeups: [] });
  }
  ack(e, i) {
    return this._updateEntry(e, i, (u, p) => (p.delete(u.entryId), { status: "acked", entry: u }));
  }
  nack(e, i, u, p) {
    p = p || {};
    const f = p.maxAttempts || 8, s = p.backoff || [2e3, 5e3, 15e3, 6e4, 3e5];
    return this.open().then((l) => l ? new Promise((a, o) => {
      const m = l.transaction([nt, at], "readwrite"), b = m.objectStore(nt), _ = m.objectStore(at), g = b.get(i);
      let c = null;
      g.onerror = () => o(ct(g, "Queue nack read failed")), g.onsuccess = () => {
        const r = g.result;
        if (!(!r || r.scope !== e)) {
          if (u === "drop") {
            b.delete(r.entryId), c = { status: "dropped", entry: r };
            return;
          }
          if (On(r), r.updatedAt = this.now(), u === "auth") {
            r.status = "pending", b.put(r), _.put({ key: le(e), value: "auth" }), c = { status: "auth", entry: r };
            return;
          }
          if (u === "retry") {
            if (r.attempts = (r.attempts || 0) + 1, r.attempts >= f) {
              r.status = "failed", r.nextAttemptAt = 0, b.put(r), c = { status: "failed", entry: r };
              return;
            }
            const n = s[Math.min(r.attempts - 1, s.length - 1)];
            r.status = "pending", r.nextAttemptAt = this.now() + n, b.put(r), c = { status: "retry", entry: r, delay: n };
          }
        }
      }, m.oncomplete = () => a(c), m.onerror = () => o(m.error || new Error("Queue nack transaction failed")), m.onabort = () => o(m.error || new Error("Queue nack transaction aborted"));
    }) : null);
  }
  remap(e, i, u) {
    return this._remapTransaction(e, null, i, u);
  }
  resolveCreate(e, i, u, p) {
    return this._remapTransaction(e, i, u, p);
  }
  _remapTransaction(e, i, u, p) {
    return this.open().then((f) => f ? new Promise((s, l) => {
      const a = f.transaction(nt, "readwrite"), o = a.objectStore(nt), m = o.index("by_scope_seq").getAll(Ft(this.keyRange, e));
      let b = { changed: [], deleted: [] };
      m.onerror = () => l(ct(m, "Queue remap read failed")), m.onsuccess = () => {
        b = Fo(m.result || [], i, u, p, this.now());
        for (const _ of b.deleted) o.delete(_);
        for (const _ of b.changed) o.put(_);
      }, a.oncomplete = () => s(b.changed), a.onerror = () => l(a.error || new Error("Queue remap transaction failed")), a.onabort = () => l(a.error || new Error("Queue remap transaction aborted"));
    }) : []);
  }
  resetFailed(e) {
    return this.open().then((i) => i ? new Promise((u, p) => {
      const f = i.transaction(nt, "readwrite"), s = f.objectStore(nt), l = s.index("by_scope_seq").getAll(Ft(this.keyRange, e));
      let a = 0;
      l.onerror = () => p(ct(l, "Queue failed-entry read failed")), l.onsuccess = () => {
        for (const o of l.result || [])
          o.status === "failed" && (o.status = "pending", o.attempts = 0, o.nextAttemptAt = 0, o.updatedAt = this.now(), On(o), s.put(o), a++);
      }, f.oncomplete = () => u(a), f.onerror = () => p(f.error || new Error("Queue failed-entry reset failed")), f.onabort = () => p(f.error || new Error("Queue failed-entry reset aborted"));
    }) : 0);
  }
  getPaused(e) {
    return this.open().then((i) => i ? new Promise((u, p) => {
      const s = i.transaction(at, "readonly").objectStore(at).get(le(e));
      s.onsuccess = () => {
        const l = s.result ? s.result.value : !1;
        u(l || !1);
      }, s.onerror = () => p(ct(s, "Queue pause-state read failed"));
    }) : !1);
  }
  setPaused(e, i) {
    return this.open().then((u) => {
      if (u)
        return new Promise((p, f) => {
          const s = u.transaction(at, "readwrite"), l = typeof i == "string" ? i : i ? "manual" : !1;
          s.objectStore(at).put({ key: le(e), value: l }), s.oncomplete = () => p(), s.onerror = () => f(s.error || new Error("Queue pause-state write failed")), s.onabort = () => f(s.error || new Error("Queue pause-state write aborted"));
        });
    });
  }
  clear(e) {
    return this.open().then((i) => {
      if (i)
        return new Promise((u, p) => {
          const f = i.transaction([nt, at], "readwrite"), l = f.objectStore(nt).index("by_scope_seq").openCursor(Ft(this.keyRange, e));
          l.onsuccess = (a) => {
            const o = a.target.result;
            o && (o.delete(), o.continue());
          }, l.onerror = () => p(ct(l, "Queue clear failed")), f.objectStore(at).delete(Dn(e)), f.objectStore(at).delete(le(e)), f.oncomplete = () => u(), f.onerror = () => p(f.error || new Error("Queue clear transaction failed")), f.onabort = () => p(f.error || new Error("Queue clear transaction aborted"));
        });
    });
  }
  _updateEntry(e, i, u) {
    return this.open().then((p) => p ? new Promise((f, s) => {
      const l = p.transaction(nt, "readwrite"), a = l.objectStore(nt), o = a.get(i);
      let m = null;
      o.onerror = () => s(ct(o, "Queue entry read failed")), o.onsuccess = () => {
        const b = o.result;
        !b || b.scope !== e || (m = u(b, a));
      }, l.oncomplete = () => f(m), l.onerror = () => s(l.error || new Error("Queue entry transaction failed")), l.onabort = () => s(l.error || new Error("Queue entry transaction aborted"));
    }) : null);
  }
}
(function() {
  const t = "data-ln-api-queue", e = "lnApiQueue", i = [2e3, 5e3, 15e3, 6e4, 3e5], u = 8, p = 6e4;
  if (window[e] !== void 0) return;
  function f(o) {
    const m = o[e];
    m && m._drain();
  }
  const s = {
    "data-ln-api-queue": { type: "marker", description: "Mounts offline API synchronization queue backed by IndexedDB" },
    "data-ln-api-queue-online": { effect: f, type: "enum", values: ["true", "false"], fallback: "auto", description: "Network connectivity override (true/false, or auto-detect from navigator.onLine)" }
  }, l = new Po({
    indexedDB: window.indexedDB,
    IDBKeyRange: window.IDBKeyRange,
    uuid: _t
  });
  function a(o) {
    this.dom = o, o[e] = this;
    const m = o.closest("[data-ln-data-coordinator]");
    this.scope = o.id || (m ? m.id : null) || "default", this._paused = !1, this._timers = /* @__PURE__ */ new Map(), this._workerId = _t(), this._drainPromise = null, this._onlineHandler = () => this._drain(), this._bindEvents(), window.addEventListener("online", this._onlineHandler);
    const b = this;
    return l.open().then((_) => _ ? l.getPaused(b.scope) : (console.warn("[ln-api-queue] IndexedDB not available — queue disabled"), !1)).then((_) => {
      if (b._paused = !!_, b._paused) {
        const g = typeof _ == "string" ? _ : "auth";
        x(b.dom, "ln-api-queue:paused", { reason: g, restored: !0 });
      }
      return b._emitPendingCount();
    }).then(() => b._drain()).catch((_) => {
      console.error("[ln-api-queue] Initialization failed:", _), x(b.dom, "ln-api-queue:error", { operation: "initialize", error: _ });
    }), this;
  }
  a.prototype._isOnline = function() {
    const o = this.dom.getAttribute("data-ln-api-queue-online");
    return o === "true" ? !0 : o === "false" ? !1 : navigator.onLine;
  }, a.prototype._emitPendingCount = function() {
    const o = this;
    return l.allForScope(o.scope).then((m) => (x(o.dom, "ln-api-queue:pending-count", { count: m.length, scope: o.scope }), m.length === 0 && x(o.dom, "ln-api-queue:drained", { scope: o.scope }), m));
  }, a.prototype._clearTimer = function(o) {
    const m = this._timers.get(o);
    m && (clearTimeout(m), this._timers.delete(o));
  }, a.prototype._scheduleTimer = function(o, m) {
    const b = Math.max(0, m), _ = this._timers.get(o);
    _ && clearTimeout(_);
    const g = this, c = setTimeout(() => {
      g._timers.delete(o), g._drain();
    }, b);
    this._timers.set(o, c);
  }, a.prototype._drain = function() {
    const o = this;
    return o._paused || !o._isOnline() ? Promise.resolve() : (o._drainPromise || (o._drainPromise = l.claimReady(o.scope, o._workerId, p).then((m) => {
      for (const b of m.wakeups)
        o._scheduleTimer(b.chainKey, b.at - Date.now());
      for (const b of m.entries)
        o._clearTimer(b.chainKey), x(o.dom, "ln-api-queue:send", {
          entryId: b.entryId,
          chainKey: b.chainKey,
          op: b.op,
          targetId: b.targetId,
          payload: b.payload,
          expectedVersion: b.expectedVersion,
          idempotencyKey: b.entryId,
          meta: b.meta
        });
    }).catch((m) => {
      console.error("[ln-api-queue] Drain failed:", m), x(o.dom, "ln-api-queue:error", { operation: "drain", error: m });
    }).finally(() => {
      o._drainPromise = null;
    })), o._drainPromise);
  }, a.prototype._onEnqueue = function(o) {
    const m = this;
    return l.enqueue(m.scope, o.detail || {}).then((b) => {
      if (b)
        return m._emitPendingCount().then((_) => (x(m.dom, "ln-api-queue:enqueued", {
          entryId: b.entryId,
          chainKey: b.chainKey,
          count: _.length
        }), m._drain()));
    }).catch((b) => {
      x(m.dom, "ln-api-queue:error", { operation: "enqueue", error: b });
    });
  }, a.prototype._onAck = function(o) {
    const m = this, b = o.detail || {};
    return l.ack(m.scope, b.entryId).then(() => m._emitPendingCount()).then(() => m._drain()).catch((_) => {
      x(m.dom, "ln-api-queue:error", { operation: "ack", entryId: b.entryId, error: _ });
    });
  }, a.prototype._onNack = function(o) {
    const m = this, b = o.detail || {};
    return l.nack(m.scope, b.entryId, b.reason, {
      maxAttempts: u,
      backoff: i
    }).then((_) => {
      if (_)
        return _.status === "failed" ? x(m.dom, "ln-api-queue:failed", {
          entryId: _.entry.entryId,
          chainKey: _.entry.chainKey,
          attempts: _.entry.attempts
        }) : _.status === "retry" ? m._scheduleTimer(_.entry.chainKey, _.delay) : _.status === "auth" && (m._paused = !0, x(m.dom, "ln-api-queue:paused", { reason: "auth" }), x(m.dom, "ln-api-queue:auth-required", {
          entryId: _.entry.entryId,
          chainKey: _.entry.chainKey
        })), m._emitPendingCount().then(() => {
          if (_.status === "dropped") return m._drain();
        });
    }).catch((_) => {
      x(m.dom, "ln-api-queue:error", { operation: "nack", entryId: b.entryId, error: _ });
    });
  }, a.prototype._onRemap = function(o) {
    const m = this, b = o.detail || {};
    return l.remap(m.scope, b.oldKey, b.newId).catch((_) => {
      x(m.dom, "ln-api-queue:error", { operation: "remap", error: _ });
    });
  }, a.prototype._onResolveCreate = function(o) {
    const m = this, b = o.detail || {};
    return l.resolveCreate(m.scope, b.entryId, b.oldKey, b.newId).then(() => m._emitPendingCount()).then(() => m._drain()).catch((_) => {
      x(m.dom, "ln-api-queue:error", {
        operation: "resolve-create",
        entryId: b.entryId,
        error: _
      });
    });
  }, a.prototype._onResume = function() {
    const o = this;
    return l.setPaused(o.scope, !1).then(() => (o._paused = !1, x(o.dom, "ln-api-queue:resumed", {}), o._drain())).catch((m) => {
      x(o.dom, "ln-api-queue:error", { operation: "resume", error: m });
    });
  }, a.prototype._onPause = function() {
    const o = this;
    return l.setPaused(o.scope, "manual").then(() => {
      o._paused = !0, x(o.dom, "ln-api-queue:paused", { reason: "manual" });
    }).catch((m) => {
      x(o.dom, "ln-api-queue:error", { operation: "pause", error: m });
    });
  }, a.prototype._onDrain = function() {
    const o = this;
    return l.resetFailed(o.scope).then(() => {
      const m = o._drainPromise;
      return m ? m.then(() => o._drain()) : o._drain();
    }).catch((m) => {
      x(o.dom, "ln-api-queue:error", { operation: "manual-drain", error: m });
    });
  }, a.prototype._onClear = function() {
    const o = this;
    return o._timers.forEach((m) => clearTimeout(m)), o._timers.clear(), l.clear(o.scope).then(() => {
      o._paused = !1, x(o.dom, "ln-api-queue:pending-count", { count: 0, scope: o.scope }), x(o.dom, "ln-api-queue:drained", { scope: o.scope });
    }).catch((m) => {
      x(o.dom, "ln-api-queue:error", { operation: "clear", error: m });
    });
  }, a.prototype._bindEvents = function() {
    const o = this;
    o._handlers = {
      enqueue: (m) => o._onEnqueue(m),
      ack: (m) => o._onAck(m),
      nack: (m) => o._onNack(m),
      remap: (m) => o._onRemap(m),
      resolveCreate: (m) => o._onResolveCreate(m),
      resume: () => o._onResume(),
      pause: () => o._onPause(),
      drain: () => o._onDrain(),
      clear: () => o._onClear()
    }, o.dom.addEventListener("ln-api-queue:request-enqueue", o._handlers.enqueue), o.dom.addEventListener("ln-api-queue:ack", o._handlers.ack), o.dom.addEventListener("ln-api-queue:nack", o._handlers.nack), o.dom.addEventListener("ln-api-queue:request-remap", o._handlers.remap), o.dom.addEventListener("ln-api-queue:resolve-create", o._handlers.resolveCreate), o.dom.addEventListener("ln-api-queue:request-resume", o._handlers.resume), o.dom.addEventListener("ln-api-queue:request-pause", o._handlers.pause), o.dom.addEventListener("ln-api-queue:request-drain", o._handlers.drain), o.dom.addEventListener("ln-api-queue:request-clear", o._handlers.clear);
  }, a.prototype.destroy = function() {
    if (!this.dom[e]) return;
    const o = this;
    o.dom.removeEventListener("ln-api-queue:request-enqueue", o._handlers.enqueue), o.dom.removeEventListener("ln-api-queue:ack", o._handlers.ack), o.dom.removeEventListener("ln-api-queue:nack", o._handlers.nack), o.dom.removeEventListener("ln-api-queue:request-remap", o._handlers.remap), o.dom.removeEventListener("ln-api-queue:resolve-create", o._handlers.resolveCreate), o.dom.removeEventListener("ln-api-queue:request-resume", o._handlers.resume), o.dom.removeEventListener("ln-api-queue:request-pause", o._handlers.pause), o.dom.removeEventListener("ln-api-queue:request-drain", o._handlers.drain), o.dom.removeEventListener("ln-api-queue:request-clear", o._handlers.clear), window.removeEventListener("online", o._onlineHandler), o._timers.forEach((m) => clearTimeout(m)), o._timers.clear(), delete o.dom[e];
  }, P(t, e, a, "ln-api-queue", {
    attributes: s
  });
})();
function Oi(t) {
  if (t == null || t === "") return null;
  const e = Number(t);
  return Number.isFinite(e) ? e : null;
}
function Pt(t) {
  return String(Math.round(t * 1e3) / 1e3);
}
function Bo(t, e, i) {
  const u = Oi(t);
  return u === null || u < 0 ? 0 : Math.min(u, Math.min(e, i) / 2);
}
function Ho(t) {
  if (typeof t != "string") return null;
  const e = t.trim().split(/[\s,]+/).map(Number);
  return e.length !== 4 || e.some((i) => !Number.isFinite(i)) || e[2] <= 0 || e[3] <= 0 ? null : { x: e[0], y: e[1], width: e[2], height: e[3] };
}
function Uo(t) {
  if (!t || typeof t != "string") return null;
  const e = t.split(":"), i = e[0].trim();
  return i ? {
    field: i,
    direction: e[1] && e[1].trim().toLowerCase() === "desc" ? "desc" : "asc"
  } : null;
}
function zo(t, e) {
  e = e || {};
  const i = e.viewBox || { x: 0, y: 0, width: 1e3, height: 320 }, u = e.xField || "label", p = e.yField || "value", f = e.includeZero !== !1, s = Bo(e.padding, i.width, i.height), l = Array.isArray(t) ? t : [], a = [];
  for (let d = 0; d < l.length; d++) {
    const v = l[d] || {}, h = Oi(v[p]);
    h !== null && a.push({
      record: v,
      sourceIndex: d,
      label: v[u] == null ? String(d + 1) : String(v[u]),
      value: h
    });
  }
  if (a.length === 0)
    return {
      points: [],
      linePoints: "",
      areaPoints: "",
      count: 0,
      min: null,
      max: null,
      domainMin: 0,
      domainMax: 1,
      baselineY: i.y + i.height - s
    };
  let o = a[0].value, m = a[0].value;
  for (let d = 1; d < a.length; d++)
    a[d].value < o && (o = a[d].value), a[d].value > m && (m = a[d].value);
  let b = o, _ = m;
  f && (b = Math.min(0, b), _ = Math.max(0, _)), b === _ && (_ === 0 ? _ = 1 : _ > 0 ? b = 0 : _ = 0);
  const g = Math.max(1, i.width - s * 2), c = Math.max(1, i.height - s * 2), r = _ - b, n = i.y + i.height - s - (0 - b) / r * c, y = [];
  for (let d = 0; d < a.length; d++) {
    const v = a[d], h = a.length === 1 ? 0.5 : d / (a.length - 1), E = i.x + s + h * g, A = i.y + i.height - s - (v.value - b) / r * c;
    y.push({
      record: v.record,
      sourceIndex: v.sourceIndex,
      label: v.label,
      value: v.value,
      x: E,
      y: A,
      pointString: Pt(E) + "," + Pt(A)
    });
  }
  const w = y.map((d) => d.pointString).join(" ");
  let S = "";
  if (y.length > 0) {
    const d = y[0], v = y[y.length - 1], h = Pt(d.x) + "," + Pt(n), E = Pt(v.x) + "," + Pt(n);
    S = h + " " + w + " " + E;
  }
  return {
    points: y,
    linePoints: w,
    areaPoints: S,
    count: y.length,
    min: o,
    max: m,
    domainMin: b,
    domainMax: _,
    baselineY: n
  };
}
(function() {
  const t = "data-ln-chart", e = "lnChart", i = { x: 0, y: 0, width: 1e3, height: 320 };
  if (window[e] !== void 0) return;
  function u(o) {
    const m = o[e];
    m && m.requestData();
  }
  function p(o) {
    const m = o[e];
    m && m._render();
  }
  const f = {
    "data-ln-chart": { prop: "name", type: "string", read: V, fallback: "", effect: p, description: "Chart instance name or identifier" },
    "data-ln-chart-source": { type: "string", effect: u, description: "Source store or coordinator identifier" },
    "data-ln-chart-sort": { type: "string", effect: u, description: "Field name to sort chart series data by" },
    "data-ln-chart-type": { type: "enum", values: ["line", "bar", "area", "scatter"], fallback: "line", effect: p, description: "Visual chart render type" },
    "data-ln-chart-x": { type: "string", effect: p, description: "Field name mapping to X axis" },
    "data-ln-chart-y": { type: "string", effect: p, description: "Field name mapping to Y axis" },
    "data-ln-chart-padding": { type: "integer", fallback: 20, min: 0, effect: p, description: "Internal plot padding in pixels" },
    "data-ln-chart-zero": { type: "boolean", effect: p, description: "Forces Y axis scale to start at zero" }
  }, s = Y(f);
  function l(o, m) {
    o && (o.textContent = m);
  }
  function a(o) {
    this.dom = o, X(this, o, s), this.source = o.getAttribute("data-ln-chart-source") || this.name, this.plot = o.querySelector("[data-ln-chart-plot]"), this.line = o.querySelector("[data-ln-chart-line]"), this.area = o.querySelector("[data-ln-chart-area]"), this.labels = o.querySelector("[data-ln-chart-labels]"), this.empty = o.querySelector("[data-ln-chart-empty]"), this.minimum = o.querySelector("[data-ln-chart-min]"), this.maximum = o.querySelector("[data-ln-chart-max]"), this.count = o.querySelector("[data-ln-chart-count]"), this._data = [], this.model = null, this.isLoaded = !1;
    const m = this;
    return this._onSetData = function(b) {
      const _ = b.detail || {};
      m._data = Array.isArray(_.data) ? _.data : [], m.isLoaded = !0, m._setLoading(!1), m._render();
    }, this._onSetLoading = function(b) {
      m._setLoading(!!(b.detail && b.detail.loading));
    }, this._onRefresh = function() {
      m.requestData();
    }, o.addEventListener("ln-chart:set-data", this._onSetData), o.addEventListener("ln-chart:set-loading", this._onSetLoading), o.addEventListener("ln-chart:request-refresh", this._onRefresh), this.requestData(), this;
  }
  a.prototype._readOptions = function() {
    const o = this.dom.getAttribute("data-ln-chart-padding"), m = o === null ? NaN : Number(o), b = (this.dom.getAttribute("data-ln-chart-type") || "line").toLowerCase();
    return {
      xField: this.dom.getAttribute("data-ln-chart-x") || "label",
      yField: this.dom.getAttribute("data-ln-chart-y") || "value",
      includeZero: this.dom.getAttribute("data-ln-chart-zero") !== "false",
      padding: Number.isFinite(m) && m >= 0 ? m : 16,
      type: b === "area" || b === "polygon" ? "area" : "line",
      viewBox: this.plot && Ho(this.plot.getAttribute("viewBox")) || i
    };
  }, a.prototype._setLoading = function(o) {
    this.dom.classList.toggle("ln-chart--loading", o), this.dom.setAttribute("aria-busy", o ? "true" : "false");
  }, a.prototype._renderLabels = function(o) {
    if (!this.labels || (this.labels.replaceChildren(), o.count === 0)) return;
    const m = this.name + "-label", b = '[data-ln-template="' + m + '"]';
    if (!this.dom.querySelector(b) && !document.querySelector(b)) return;
    const _ = it(this.dom, m, "ln-chart");
    if (!_) return;
    const g = tt(this.dom);
    for (const c of o.points) {
      const r = _.cloneNode(!0);
      te(r, {
        label: c.label,
        value: rt(c.value, g)
      }), this.labels.appendChild(r);
    }
  }, a.prototype._render = function() {
    const o = this._readOptions(), m = zo(this._data, o);
    this.model = m, this.line && (this.line.setAttribute("points", m.linePoints), this.line.toggleAttribute("hidden", m.count === 0)), this.area && (this.area.setAttribute("points", m.areaPoints), this.area.toggleAttribute("hidden", m.count === 0 || o.type !== "area"));
    const b = m.count === 0;
    this.dom.classList.toggle("ln-chart--empty", b), this.empty && this.empty.toggleAttribute("hidden", !b);
    const _ = tt(this.dom);
    l(this.minimum, rt(m.min, _)), l(this.maximum, rt(m.max, _)), l(this.count, rt(m.count, _)), this._renderLabels(m), x(this.dom, "ln-chart:rendered", {
      chart: this.name,
      count: m.count,
      min: m.min,
      max: m.max
    });
  }, a.prototype.requestData = function() {
    this.source = this.dom.getAttribute("data-ln-chart-source") || this.name, x(this.dom, "ln-chart:request-data", {
      chart: this.name,
      source: this.source,
      sort: Uo(this.dom.getAttribute("data-ln-chart-sort")),
      filters: {},
      search: ""
    });
  }, a.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-chart:set-data", this._onSetData), this.dom.removeEventListener("ln-chart:set-loading", this._onSetLoading), this.dom.removeEventListener("ln-chart:request-refresh", this._onRefresh), this._data = [], this.model = null, delete this.dom[e]);
  }, P(t, e, a, "ln-chart", {
    attributes: f
  });
})();
(function() {
  const t = "data-ln-options", e = "lnOptions";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-options": { prop: "_storeName", type: "string", read: V, fallback: "", description: "Store or coordinator addressing to populate options from" },
    "data-ln-options-value": { prop: "_valueField", type: "string", read: V, fallback: "id", description: "Field name used for option value attribute" },
    "data-ln-options-label": { prop: "_labelField", type: "string", read: V, fallback: "name", description: "Field name used for option visible label text" }
  }, u = Y(i);
  function p(f) {
    this.dom = f, X(this, f, u);
    const s = this;
    return this._onSetData = function(l) {
      l.detail && s._rebuild(l.detail.data || []);
    }, f.addEventListener("ln-options:set-data", this._onSetData), x(f, "ln-options:request-data", { options: this._storeName }), this;
  }
  p.prototype._rebuild = function(f) {
    const s = this.dom, l = this._valueField, a = this._labelField, o = s.getAttribute("data-ln-value") || s.value, m = s.querySelectorAll("option");
    for (let _ = m.length - 1; _ >= 0; _--)
      m[_].value !== "" && s.removeChild(m[_]);
    for (let _ = 0; _ < f.length; _++) {
      const g = f[_], c = document.createElement("option");
      c.value = String(g[l]), c.textContent = g[a] != null ? g[a] : "", s.appendChild(c);
    }
    const b = s.options;
    for (let _ = 0; _ < b.length; _++)
      if (b[_].value === String(o)) {
        s.value = String(o);
        break;
      }
  }, p.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-options:set-data", this._onSetData), delete this.dom[e]);
  }, P(t, e, p, "ln-options", {
    attributes: i
  });
})();
function Ko(t) {
  if (!t || typeof t != "string") return null;
  const e = t.indexOf(":");
  if (e === -1) return null;
  const i = t.slice(0, e).trim(), u = t.slice(e + 1).trim();
  if (!i) return null;
  const p = {};
  return p[i] = [u], p;
}
function jo(t) {
  return t == null ? "" : String(t);
}
(function() {
  const t = "data-ln-stat", e = "lnStat";
  if (window[e] !== void 0) return;
  const i = {
    "data-ln-stat": { prop: "_storeName", type: "string", read: V, fallback: "", description: "Store or entity name to count" },
    "data-ln-stat-filter": { prop: "_filterRaw", type: "string", read: V, fallback: "", description: "JSON or key:value filter criteria for record counting" }
  }, u = Y(i);
  function p(f) {
    return this.dom = f, X(this, f, u), this._onSetCount = function(s) {
      f.textContent = jo(s.detail && s.detail.count), f.classList.remove("is-loading");
    }, f.addEventListener("ln-stat:set-count", this._onSetCount), x(f, "ln-stat:request-count", {
      stat: this._storeName,
      filters: Ko(this._filterRaw)
    }), this;
  }
  p.prototype.destroy = function() {
    this.dom[e] && (this.dom.removeEventListener("ln-stat:set-count", this._onSetCount), delete this.dom[e]);
  }, P(t, e, p, "ln-stat", {
    attributes: i
  });
})();
(function() {
  const t = "ln-icon-sprite", e = "#ln-icon-", i = "#ln-icon-custom-", u = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let f = null;
  const s = (window.LN_ICON_CDN || "https://cdn.jsdelivr.net/npm/@tabler/icons@3.31.0/icons/outline").replace(/\/$/, ""), l = (window.LN_ICON_CUSTOM_CDN || "").replace(/\/$/, ""), a = "lni:", o = "lni:v", m = "1";
  function b() {
    try {
      if (localStorage.getItem(o) !== m) {
        for (let w = localStorage.length - 1; w >= 0; w--) {
          const S = localStorage.key(w);
          S && S.indexOf(a) === 0 && localStorage.removeItem(S);
        }
        localStorage.setItem(o, m);
      }
    } catch {
    }
  }
  b();
  function _() {
    return f || (f = document.getElementById(t), f || (f = document.createElementNS("http://www.w3.org/2000/svg", "svg"), f.id = t, f.setAttribute("hidden", ""), f.setAttribute("aria-hidden", "true"), f.appendChild(document.createElementNS("http://www.w3.org/2000/svg", "defs")), document.body.insertBefore(f, document.body.firstChild))), f;
  }
  function g(w) {
    return w.indexOf(i) === 0 ? l + "/" + w.slice(i.length) + ".svg" : s + "/" + w.slice(e.length) + ".svg";
  }
  function c(w, S) {
    const d = S.match(/viewBox="([^"]+)"/), v = d ? d[1] : "0 0 24 24", h = S.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i), E = h ? h[1].trim() : "", A = S.match(/<svg([^>]*)>/i), C = A ? A[1] : "", T = document.createElementNS("http://www.w3.org/2000/svg", "symbol");
    T.id = w, T.setAttribute("viewBox", v), ["fill", "stroke", "stroke-width", "stroke-linecap", "stroke-linejoin"].forEach(function(k) {
      const I = C.match(new RegExp(k + '="([^"]*)"'));
      I && T.setAttribute(k, I[1]);
    }), T.innerHTML = E, _().querySelector("defs").appendChild(T);
  }
  function r(w) {
    if (u.has(w) || p.has(w)) return;
    if (w.indexOf(i) === 0 && !l) {
      console.warn("[ln-icon] Custom icon requested but no CUSTOM_CDN configured:", w);
      return;
    }
    const S = w.slice(1);
    try {
      const v = localStorage.getItem(a + S);
      if (v) {
        c(S, v), u.add(w);
        return;
      }
    } catch {
    }
    p.add(w);
    const d = g(w);
    fetch(d).then(function(v) {
      if (!v.ok) throw new Error(v.status);
      return v.text();
    }).then(function(v) {
      c(S, v), u.add(w), p.delete(w);
      try {
        localStorage.setItem(a + S, v);
      } catch {
      }
    }).catch(function(v) {
      console.error("[ln-icon] Fetch failed for:", S, v), p.delete(w);
    });
  }
  function n(w) {
    const S = 'use[href^="' + e + '"], use[href^="' + i + '"]', d = w.querySelectorAll ? w.querySelectorAll(S) : [];
    if (w.matches && w.matches(S)) {
      const v = w.getAttribute("href");
      v && r(v);
    }
    Array.prototype.forEach.call(d, function(v) {
      const h = v.getAttribute("href");
      h && r(h);
    });
  }
  function y() {
    n(document), gt(function() {
      Ze({
        query: 'use[href^="#ln-icon-"]',
        onInit: function(w) {
          n(w);
        }
      }), ee(["href"], function(w) {
        if ((w.tagName ? w.tagName.toLowerCase() : "") === "use") {
          const d = w.getAttribute("href");
          d && (d.indexOf(e) === 0 || d.indexOf(i) === 0) && r(d);
        }
      });
    }, "ln-icon");
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", y) : y();
})();
const sn = /* @__PURE__ */ new Set([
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
  "data-ln-count",
  "data-ln-count-duration",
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
  "data-ln-external-links-label",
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
  "data-ln-marquee",
  "data-ln-marquee-clone",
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
  "data-ln-reveal",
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
  "data-ln-scrollspy",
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
  "data-ln-typewriter",
  "data-ln-typewriter-hold",
  "data-ln-typewriter-speed",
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
function Wo(t, e) {
  if (t === e) return 0;
  if (!t.length) return e.length;
  if (!e.length) return t.length;
  const i = [];
  for (let u = 0; u <= e.length; u++) i[u] = [u];
  for (let u = 0; u <= t.length; u++) i[0][u] = u;
  for (let u = 1; u <= e.length; u++)
    for (let p = 1; p <= t.length; p++)
      e.charAt(u - 1) === t.charAt(p - 1) ? i[u][p] = i[u - 1][p - 1] : i[u][p] = Math.min(
        i[u - 1][p - 1] + 1,
        i[u][p - 1] + 1,
        i[u - 1][p] + 1
      );
  return i[e.length][t.length];
}
function Vo(t, e = sn) {
  if (e.has(t)) return null;
  let i = null, u = 1 / 0;
  const p = Math.max(3, Math.floor(t.length * 0.4));
  for (const f of e) {
    if (Math.abs(t.length - f.length) > 3 || Math.abs(t.length - f.length) >= u) continue;
    const s = Wo(t, f);
    s < u && (u = s, i = f);
  }
  return u <= p ? i : null;
}
function Ni(t) {
  return typeof CSS < "u" && CSS.escape ? CSS.escape(t) : t.replace(/([!"#$%&'()*+,.\/:;<=>?@[\\\]^`{|}~])/g, "\\$1");
}
function $o(t = document) {
  const e = t.ownerDocument || t, i = t.nodeType === 9 ? t.body || t.documentElement : t;
  if (!i) return [];
  const u = [], p = [i, ...i.querySelectorAll("*")];
  for (let f = 0; f < p.length; f++) {
    const s = p[f];
    if (s.attributes)
      for (let l = 0; l < s.attributes.length; l++) {
        const a = s.attributes[l];
        if (a.name.startsWith("data-ln-") && a.name.endsWith("-for")) {
          const o = (a.value || "").trim();
          if (!o) {
            u.push({
              type: "id-empty",
              element: s,
              attribute: a.name,
              targetId: "",
              message: `[ln-debug] Empty ID reference in <${s.tagName.toLowerCase()} ${a.name}="">.`
            });
            continue;
          }
          e.getElementById(o) || e.querySelector("#" + Ni(o)) || u.push({
            type: "id-unresolved",
            element: s,
            attribute: a.name,
            targetId: o,
            message: `[ln-debug] Unresolved ID reference: <${s.tagName.toLowerCase()} ${a.name}="${o}"> targets "#${o}", but no element with id="${o}" exists in the document.`
          });
        }
      }
  }
  return u;
}
function Go(t = document) {
  const e = t.ownerDocument || t, i = t.nodeType === 9 ? t.body || t.documentElement : t;
  if (!i) return [];
  const u = [], p = [i, ...i.querySelectorAll("*")];
  for (let f = 0; f < p.length; f++) {
    const s = p[f];
    if (s.attributes)
      for (let l = 0; l < s.attributes.length; l++) {
        const a = s.attributes[l];
        if (a.name.startsWith("data-ln-") && (a.name.endsWith("-source") || a.name.endsWith("-store")) && a.name !== "data-ln-data-store") {
          const m = (a.value || "").trim();
          if (!m) {
            u.push({
              type: "store-empty",
              element: s,
              attribute: a.name,
              storeName: "",
              message: `[ln-debug] Empty store reference in <${s.tagName.toLowerCase()} ${a.name}="">.`
            });
            continue;
          }
          const b = Ni(m), _ = e.querySelector(`[data-ln-data-store="${b}"], [data-ln-store="${b}"]`), g = typeof window < "u" && window.lnDataStore && typeof window.lnDataStore.getStore == "function" && window.lnDataStore.getStore(m);
          !_ && !g && u.push({
            type: "store-unresolved",
            element: s,
            attribute: a.name,
            storeName: m,
            message: `[ln-debug] Unresolved store reference: <${s.tagName.toLowerCase()} ${a.name}="${m}"> targets store "${m}", but no [data-ln-data-store="${m}"] exists in the document.`
          });
        }
      }
  }
  return u;
}
function Qo(t = document) {
  t.ownerDocument;
  const e = t.nodeType === 9 ? t.body || t.documentElement : t;
  if (!e) return [];
  const i = [], u = Array.from(e.querySelectorAll("[data-ln-data-store]"));
  e.hasAttribute && e.hasAttribute("data-ln-data-store") && u.unshift(e);
  const p = /* @__PURE__ */ new Map();
  for (let f = 0; f < u.length; f++) {
    const s = u[f], l = (s.getAttribute("data-ln-data-store") || "").trim();
    l && (p.has(l) || p.set(l, []), p.get(l).push(s));
  }
  for (const [f, s] of p.entries())
    s.length > 1 && i.push({
      type: "store-duplicate",
      storeName: f,
      elements: s,
      message: `[ln-debug] Duplicate store name: Multiple elements declare data-ln-data-store="${f}". Store names must be unique across the document.`
    });
  return i;
}
function Xo(t = typeof document < "u" ? document : null, e = sn) {
  const i = t && (t.nodeType === 9 ? t.body || t.documentElement : t);
  if (!i) return [];
  const u = [], p = [i, ...i.querySelectorAll("*")];
  for (let f = 0; f < p.length; f++) {
    const s = p[f];
    if (s.attributes)
      for (let l = 0; l < s.attributes.length; l++) {
        const a = s.attributes[l];
        if (!a.name.startsWith("data-ln-") || e.has(a.name)) continue;
        const o = Vo(a.name, e);
        u.push({
          type: "attribute-unknown",
          element: s,
          attribute: a.name,
          suggestion: o,
          message: `[ln-debug] Unknown attribute "${a.name}" on <${s.tagName.toLowerCase()}>.${o ? ` Did you mean "${o}"?` : ""}`
        });
      }
  }
  return u;
}
function Ue(t = typeof document < "u" ? document : null, e = {}) {
  if (!t)
    return { idIssues: [], storeIssues: [], uniquenessIssues: [], spellingIssues: [], total: 0 };
  const i = e.validAttributes || sn, u = $o(t), p = Go(t), f = Qo(t), s = Xo(t, i), l = [
    ...u,
    ...p,
    ...f,
    ...s
  ];
  if (!e.silent)
    for (let a = 0; a < l.length; a++)
      console.warn(l[a].message);
  return {
    idIssues: u,
    storeIssues: p,
    uniquenessIssues: f,
    spellingIssues: s,
    total: l.length
  };
}
let Le = null;
function ce(t = typeof document < "u" ? document : null, e = 50, i = null) {
  if (!t || !me()) return;
  clearTimeout(Le);
  const u = () => {
    Le = setTimeout(() => {
      Le = null;
      const p = Ue(t);
      i && i(p);
    }, e);
  };
  if ($n() > 0) return ut(u);
  u();
}
function Yo(t, e, i, u) {
  t === "event" ? (console.groupCollapsed("[ln-debug] event", e), console.log("target", i), console.log("detail", u), console.groupEnd()) : t === "attr" && (console.groupCollapsed("[ln-debug] attr", e), console.log("target", i), console.log("old → new", u.oldValue, "→", u.newValue), console.groupEnd());
}
let Lt = [];
function Jo() {
  Lt = Array.from(document.body.querySelectorAll("[data-ln-debug]")), document.body.hasAttribute("data-ln-debug") && Lt.push(document.body);
}
function Mi(t) {
  if (t === window || t === document)
    return Lt.indexOf(document.body) !== -1;
  for (let e = 0; e < Lt.length; e++)
    if (Lt[e].contains(t)) return !0;
  return !1;
}
function Zo(t, e, i, u) {
  Mi(i) && Yo(t, e, i, u);
}
function ze() {
  Jo(), ji(Lt.length > 0 ? Zo : null, Lt.length > 0 ? Mi : null);
}
function Nn() {
  ze();
}
function ts() {
  typeof window > "u" || (window.lnCore = window.lnCore || {}, !window.lnCore._debugGateBound && (window.lnCore._debugGateBound = !0, gt(function() {
    ze(), ee(["data-ln-debug"], ze);
  }, "ln-debug")));
}
(function() {
  const t = "data-ln-debug", e = "lnDebug";
  if (typeof window < "u" && window[e] !== void 0) return;
  const i = {
    "data-ln-debug": { type: "marker", description: "Enables developer diagnostics overlay, live validation badges, and inspection logging" }
  };
  ts();
  function u(f) {
    return this.dom = f, ce(f), Nn(), this;
  }
  u.prototype.verify = function(f, s) {
    return Ue(f || (this.dom ? this.dom.ownerDocument || this.dom : document), s);
  }, u.prototype.destroy = function() {
    delete this.dom[e], Nn();
  };
  const p = P(t, e, u, "ln-debug", {
    attributes: i,
    onInit: (f) => ce(f),
    onSubtreeChange: (f) => ce(f)
  });
  p.verify = function(f, s) {
    return Ue(f || document, s);
  }, p.schedule = function(f, s, l) {
    return ce(f || document, s, l);
  };
})();
