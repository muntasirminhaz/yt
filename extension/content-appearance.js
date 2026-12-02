(() => {
  const ytx = globalThis.ytx;
  const html = document.documentElement;
  const APP_META = "meta[name='apple-itunes-app']";
  try {
    if ((localStorage.getItem("ytxAppPromo") ?? (ytx.device === "mac" ? "0" : "1")) === "1") {
      const drop = new MutationObserver(() => document.querySelector(APP_META)?.remove());
      drop.observe(html, { childList: true, subtree: true });
      document.addEventListener("DOMContentLoaded", () => { document.querySelector(APP_META)?.remove(); drop.disconnect(); }, { once: true });
    }
  } catch { /* storage blocked */ }
  const HIDE = ytx.SCHEMA.flatMap((g) => g.rows).map((r) => r.key).filter((k) => k.startsWith("hide") && k !== "hideAiVideos");
  const CAP_DEFAULT = { fontSizeIncrement: 0, color: "#fff", background: "#080808", backgroundOpacity: 0.75, charEdgeStyle: 0 };
  const CAP_KEYS = ["enabled", "captionStyle", "captionSize", "captionColor", "captionBg", "captionBgOpacity", "captionEdge"];
  const capOptions = (s) => ({ fontSizeIncrement: s.captionSize, color: ytx.CAP_COLORS[s.captionColor] ?? "#fff", background: ytx.CAP_COLORS[s.captionBg] ?? "#080808", backgroundOpacity: s.captionBgOpacity, charEdgeStyle: ytx.CAP_EDGES[s.captionEdge] ?? 0 });
  const syncTheme = (ctx, want, reason) => {
    let tried = "";
    try { tried = sessionStorage.getItem("ytxTheme") ?? ""; } catch { /* storage blocked */ }
    if (reason !== "settings" && tried === want) return;
    try { sessionStorage.setItem("ytxTheme", want); } catch { /* storage blocked */ }
    ctx.call("theme", want).then((r) => {
      ytx.log("theme", want, r);
      if (r === null && want !== "device") html.toggleAttribute("dark", want === "dark");
    });
  };
  const VIEWS = /^\s*(?:[\d.,]+\s*[KMB]?\s*(?:views?|watching|waiting)?|[\d.,]+\s*[KMB]?)\s*$/i;
  const markViews = () => {
    for (const span of document.querySelectorAll("yt-content-metadata-view-model span:not(.ytx-views), #metadata-line span:not(.ytx-views), .ytm-badge-and-byline-item-byline:not(.ytx-views)")) {
      if (span.children.length <= 1 && VIEWS.test(span.textContent) && /\d/.test(span.textContent)) {
        span.classList.add("ytx-views");
        if (span.nextElementSibling?.textContent.trim() === "•") span.nextElementSibling.classList.add("ytx-views");
      }
    }
  };
  const watchViews = (on) => ytx.scanner.set("views", on ? markViews : null);

  const shortsToWatch = (href) => {
    const m = href.match(/\/shorts\/([\w-]+)/);
    return m ? `/watch?v=${m[1]}` : null;
  };

  // note: troubleshooting aid; the text goes to the clipboard only, capped at 15,000 characters, and holds the page address, layout classes, video state, visible controls and the first two video cards
  const diagnose = (on) => {
    const old = document.getElementById("ytx-diag");
    if (!on || !document.body) { old?.remove(); return; }
    if (old) return;
    const label = browser.i18n.getMessage("dbg_copy");
    const diag = Object.assign(document.createElement("button"), { id: "ytx-diag", type: "button", textContent: label });
    const name = (el) => `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""}${typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).slice(0, 5).join(".") : ""}`;
    const chain = (el, n) => { const out = []; for (let p = el; p && out.length < n; p = p.parentElement) out.push(`${name(p)}${[...p.attributes].filter((a) => /^(aria-label|role|aria-selected|aria-pressed)$/.test(a.name)).map((a) => ` ${a.name}=${a.value.slice(0, 40)}`).join("")}`); return out.join(" < "); };
    const box = (el) => { const c = getComputedStyle(el); const r = el.getBoundingClientRect(); return `[${c.display} x${Math.round(r.left)} w${Math.round(r.width)} h${Math.round(r.height)} m:${c.margin} p:${c.padding}]`; };
    const tree = (el, d) => (d > 5 ? "" : `${"  ".repeat(d)}${name(el)} ${box(el)}\n${[...el.children].slice(0, 5).map((c) => tree(c, d + 1)).join("")}`);
    const seen = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight; };
    diag.addEventListener("click", (e) => {
      e.stopPropagation();
      const videos = [...document.querySelectorAll("video")].map((v) => `VIDEO loop=${v.loop} paused=${v.paused} muted=${v.muted} ${chain(v, 5)}`);
      const controls = [...document.querySelectorAll("button, [role=button], [role=tab], [role=menuitem], [role=menuitemradio], [role=option]")].filter((el) => el !== diag && seen(el) && !el.closest(".ytx-bar")).slice(0, 30).map((el) => `${chain(el, 4)} :: ${el.textContent.trim().slice(0, 30)}`);
      const cards = [...document.querySelectorAll("a[href*='/watch?v=']")].map((a) => a.closest("ytm-rich-item-renderer, ytm-video-with-context-renderer, ytd-rich-item-renderer, ytd-video-renderer, yt-lockup-view-model")).filter((el, i, all) => el && all.indexOf(el) === i).slice(0, 2).map((el) => tree(el, 0));
      const text = `${location.href}\n${ytx.device} ${navigator.userAgent.match(/Version\/[\d.]+/)?.[0] ?? ""} ${html.className}\n${videos.join("\n")}\nCONTROLS\n${controls.join("\n")}\nCARDS\n${cards.join("\n")}`.slice(0, 15000);
      navigator.clipboard.writeText(text).then(() => { diag.textContent = browser.i18n.getMessage("h_copied"); }, () => { diag.textContent = "✕"; }).finally(() => setTimeout(() => { diag.textContent = label; }, 1500));
    });
    document.body.append(diag);
  };

  ytx.register({
    id: "appearance",
    apply(ctx, reason) {
      const s = ctx.settings;
      for (const key of [...HIDE, "fullTitles", "grayscale", "controlsAlwaysVisible"]) html.classList.toggle("ytx-" + key.toLowerCase(), s.enabled && Boolean(s[key]));
      diagnose(s.enabled && s.debug);
      for (const layout of ["list", "grid"]) html.classList.toggle("ytx-feed-" + layout, s.enabled && s.feedLayout === layout);
      if (document.body) watchViews(s.enabled && s.hideViews);
      if (s.enabled && s.hideAppPromo) document.querySelector(APP_META)?.remove();
      try { localStorage.setItem("ytxAppPromo", s.enabled && s.hideAppPromo ? "1" : "0"); } catch { /* storage blocked */ }
      const theme = s.enabled ? s.theme : "system";
      const want = theme === "system" ? "device" : theme === "light" ? "light" : "dark";
      const mismatch = want === "dark" ? !html.hasAttribute("dark") : want === "light" ? html.hasAttribute("dark") : false;
      if (reason === "settings" ? ctx.changed.has("theme") || ctx.changed.has("enabled") : mismatch) syncTheme(ctx, want, reason);
      else if (!mismatch) { try { sessionStorage.removeItem("ytxTheme"); } catch { /* storage blocked */ } }
      const capOn = s.enabled && s.captionStyle;
      html.dataset.ytxCap = capOn ? s.captionPosition : "";
      html.classList.toggle("ytx-capstyle", Boolean(capOn));
      const bg = ytx.CAP_COLORS[s.captionBg] ?? "#080808";
      html.style.setProperty("--ytx-cap-color", ytx.CAP_COLORS[s.captionColor] ?? "#fff");
      html.style.setProperty("--ytx-cap-bg", `rgb(from ${bg} r g b / ${s.captionBgOpacity})`);
      if (ctx.video && (reason === "settings" ? CAP_KEYS.some((k) => ctx.changed.has(k)) : capOn && reason !== "nav")) ctx.call("captionStyle", capOn ? capOptions(s) : CAP_DEFAULT).then((r) => ytx.log("caption style", r));
      html.classList.toggle("ytx-accent", theme === "accent");
      html.classList.toggle("ytx-amoled", theme === "amoled");
      html.style.setProperty("--ytx-accent", s.accent);
      if (s.enabled && s.gridColumns !== "auto") html.style.setProperty("--ytx-grid", String(s.gridColumns)); else html.style.removeProperty("--ytx-grid");
      let style = document.getElementById("ytx-custom");
      if (!style) { style = document.createElement("style"); style.id = "ytx-custom"; html.append(style); }
      style.textContent = s.enabled && s.customCssOn ? s.customCss : "";
      if (s.enabled && s.shortsAsVideos && (reason === "boot" || reason === "nav")) {
        const target = shortsToWatch(location.pathname);
        if (target) location.replace(target);
      }
      if (reason === "boot") document.addEventListener("click", (e) => {
        if (!ctx.settings.enabled || !ctx.settings.shortsAsVideos) return;
        const a = e.target.closest?.("a[href*='/shorts/']");
        const target = a && shortsToWatch(a.getAttribute("href"));
        if (target) { e.preventDefault(); e.stopPropagation(); location.assign(target); }
      }, true);
    },
  });
})();
