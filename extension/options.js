const { SCHEMA, DEFAULTS, RELOAD, ACTIONS, NEEDS, t, el, button, renderRow, reveal, load, watch, save, PRESETS, device } = globalThis.ytx;
const NS = "http://www.w3.org/2000/svg";
const ICONS = {
  support: ["#34c759", "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5", "M12 17h.01"],
  playback: ["#0a84ff", "M7 4l12 8-12 8z"],
  quality: ["#af52de", "M3 5h18v12H3z", "M8 21h8", "M8 9h3v4H8zM13 9h3v4h-3z"],
  appearance: ["#ff2d55", "M3 3l18 18", "M10.6 10.6a2 2 0 0 0 2.8 2.8", "M9.9 5.2A10 10 0 0 1 12 5c5 0 9 4 10 7a11 11 0 0 1-2.2 3.4", "M6.6 6.6A11 11 0 0 0 2 12c1 3 5 7 10 7a10 10 0 0 0 4.5-1"],
  cleanup: ["#ff9500", "M4 20l5-5", "M14 4l6 6-8 8-6-6z", "M10 8l6 6"],
  feeds: ["#30b0c7", "M4 5h16M4 10h16M4 15h10", "M17 14l2 2 4-4"],
  shorts: ["#ff9500", "M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z", "M10 9l5 3-5 3z"],
  ads: ["#ff3b30", "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M5.6 5.6l12.8 12.8"],
  player: ["#5856d6", "M3 6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z", "M10 9l5 3-5 3z"],
  toolbar: ["#32ade6", "M3 5h18v4H3z", "M7 13h10M7 17h6"],
  autoplay: ["#34c759", "M12 3a9 9 0 1 1-9 9", "M3 3v5h5", "M10 9l5 3-5 3z"],
  volume: ["#ff3b30", "M11 5L6 9H2v6h4l5 4z", "M15 9.5a3.5 3.5 0 0 1 0 5", "M18 6.5a7.5 7.5 0 0 1 0 11"],
  page: ["#8e8e93", "M5 3h10l4 4v14H5z", "M15 3v4h4", "M8 12h8M8 16h8"],
  power: ["#ff9f0a", "M13 2L4 14h7l-1 8 9-12h-7z"],
  creator: ["#bf5af2", "M4 9h16v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z", "M4 9l-1-4 15-3 1 4", "M8 8l2-4M13 7l2-4", "M10 13l5 3-5 3z"],
  access: ["#30d158", "M12 6a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z", "M4 9l8 1.5L20 9", "M12 10.5V15l-3 6M12 15l3 6"],
  theme: ["#ffcc00", "M12 3a9 9 0 0 0 0 18c1 0 1.5-.7 1.5-1.5 0-1-.5-1.5-.5-2.5 0-1 .8-1.5 2-1.5H17a4 4 0 0 0 4-4c0-4.5-4-8.5-9-8.5z", "M7.5 10.5h.01M10.5 7h.01M15 7h.01"],
  shortcuts: ["#636366", "M3 7h18v10H3z", "M6 10h1M9 10h1M12 10h1M15 10h1M18 10h1M7 14h10"],
  advanced: ["#8e8e93", "M19.3 13.0L21.5 14.4L20.4 17.1L17.9 16.5L16.5 17.9L17.1 20.4L14.4 21.5L13.0 19.3L11.0 19.3L9.6 21.5L6.9 20.4L7.5 17.9L6.1 16.5L3.6 17.1L2.5 14.4L4.7 13.0L4.7 11.0L2.5 9.6L3.6 6.9L6.1 7.5L7.5 6.1L6.9 3.6L9.6 2.5L11.0 4.7L13.0 4.7L14.4 2.5L17.1 3.6L16.5 6.1L17.9 7.5L20.4 6.9L21.5 9.6L19.3 11.0z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
};
const tile = (id) => {
  const [color, ...paths] = ICONS[id] ?? ["#8e8e93"];
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  for (const d of paths) { const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); svg.append(p); }
  const box = el("span", { className: "tile" }, [svg]);
  box.style.setProperty("--tile", color);
  return box;
};

const settings = await load();
const name = t("extension_name");
document.title = name;
document.getElementById("brand").textContent = name;
document.getElementById("search").placeholder = t("o_search");
document.getElementById("back").querySelector("span").textContent = t("o_back");
document.documentElement.dataset.device = device;

const groups = SCHEMA.map((g) => ({ ...g, rows: g.rows.filter((row) => !row.not?.includes(device)) })).filter((g) => g.rows.length);
const nav = document.getElementById("nav");
const main = document.getElementById("main");
const pages = { support: document.getElementById("support") };
const sections = {};
const blocks = {};
const narrow = matchMedia("(max-width: 700px)");
const sideSearch = document.getElementById("search");
const phoneSearch = el("input", { id: "msearch", type: "search", placeholder: t("o_search"), autocomplete: "off" });
const clearable = (input, box = el("div", { className: "searchbox" })) => {
  const x = el("button", { type: "button", className: "clear", textContent: "×", ariaLabel: t("ab_clear") });
  x.addEventListener("click", () => { input.value = ""; input.dispatchEvent(new Event("input")); input.focus(); });
  input.replaceWith(box);
  box.append(input, x);
  return box;
};
clearable(sideSearch);
const phoneBox = clearable(phoneSearch, el("div", { className: "searchbox", id: "mbox" }));
const openBlock = (id, open = !blocks[id].classList.contains("open")) => {
  blocks[id].classList.toggle("open", open);
  blocks[id].querySelector(".head").setAttribute("aria-expanded", String(open));
};
const entry = (id) => el("a", { href: "#" + id }, [tile(id), el("span", { textContent: t("g_" + id) })]);
const neutral = (row) => (row.type === "switch" ? false : row.type === "set" ? [] : row.type === "shortcuts" ? {} : row.type === "text" || row.type === "textarea" ? "" : DEFAULTS[row.key]);
const apply = async (g, pick) => { await save(Object.fromEntries(g.rows.map((row) => [row.key, pick(row)]))); saved(g.rows.some((row) => RELOAD.has(row.key))); };
const actions = (g) => el("div", { className: "row stack" }, [
  el("span", { className: "text" }, [el("span", { className: "label", textContent: t("d_label") }), el("span", { className: "note", textContent: t("d_note") })]),
  el("div", { className: "backup" }, [button(t("d_youtube"), () => apply(g, neutral)), button(t("d_recommended"), () => apply(g, (row) => row.recommended ?? PRESETS.recommended[row.key] ?? DEFAULTS[row.key]))]),
]);
const render = (g, s) => [...g.rows.map((row) => renderRow(row, s)), ...(g.id === "advanced" ? [] : [actions(g)])];
for (const g of groups) {
  nav.append(entry(g.id));
  sections[g.id] = el("section", { className: "group" }, render(g, settings));
  const head = el("button", { type: "button", className: "head" }, [tile(g.id), el("span", { className: "name" }, [el("span", { textContent: t("g_" + g.id) }), el("small", { textContent: t("gd_" + g.id) })])]);
  head.setAttribute("aria-expanded", "false");
  head.addEventListener("click", () => { if (narrow.matches) openBlock(g.id); });
  blocks[g.id] = el("div", { className: "block" }, [el("h2", {}, [head]), sections[g.id]]);
  main.append(blocks[g.id]);
}
nav.append(entry("support"));
reveal(main, settings);
watch((next) => {
  const full = { ...DEFAULTS, ...next };
  const gated = Object.values(NEEDS).some((k) => JSON.stringify(settings[k]) !== JSON.stringify(full[k]));
  for (const g of groups) if (g.rows.some((row) => JSON.stringify(settings[row.key]) !== JSON.stringify(full[row.key]) || (row.actions && JSON.stringify(settings.shortcuts) !== JSON.stringify(full.shortcuts)) || (gated && (row.type === "shortcuts" || row.options === ACTIONS)))) sections[g.id].replaceChildren(...render(g, full));
  Object.assign(settings, full);
  reveal(main, full);
  filter();
});

const toast = document.getElementById("toast");
let toastTimer;
const reloadBtn = button(t("t_reload"), () => { browser.runtime.sendMessage({ type: "reloadYouTube" }).catch(() => null); toast.classList.remove("show"); });
const notify = (text, reload = false) => { toast.replaceChildren(text, ...(reload ? [reloadBtn] : [])); toast.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), reload ? 6000 : 1400); };
const saved = (reload) => notify(reload ? t("t_saved_reload") : t("t_saved"), reload);
main.addEventListener("change", (e) => saved(RELOAD.has(e.target.closest(".row")?.dataset.key)));

const manifest = browser.runtime.getManifest();
const supportEmail = t("support_email");
const stats = el("p", { className: "note more" });
browser.storage.local.get("watchStats").then(({ watchStats = {} }) => {
  const day = new Date().toISOString().slice(0, 10);
  const week = Object.entries(watchStats).filter(([d]) => Date.now() - new Date(d).getTime() < 7 * 86400000).reduce((a, [, v]) => a + v, 0);
  const fmt = (sec) => `${Math.floor(sec / 3600)}h ${Math.floor((sec % 3600) / 60)}m`;
  if (week > 60) stats.textContent = `${t("h_watched_today")} ${fmt(watchStats[day] ?? 0)} · ${fmt(week)} ${t("h_watched_week")}`;
});
const header = document.getElementById("top");
header.querySelector("div").append(
  el("p", { className: "lead", textContent: t("h_title") }),
  el("p", { className: "more", textContent: t("h_intro") }),
  el("p", { textContent: t("h_private") }),
  stats,
  el("p", { className: "note more" }, [t("h_feedback") + " ", el("a", { href: "#support", textContent: t("g_support") })]),
);
const copyMail = el("button", { type: "button", className: "plain", textContent: t("sp_copy") });
copyMail.addEventListener("click", () => navigator.clipboard.writeText(supportEmail).then(() => notify(t("h_copied"))));
pages.support.append(
  el("p", { textContent: t("sp_intro") }),
  ...(device === "mac" ? [] : [el("p", { textContent: t("sp_limits") })]),
  el("section", { className: "group" }, [
    el("div", { className: "row" }, [el("span", { className: "text" }, [el("span", { className: "label", textContent: t("sp_email") }), el("span", { className: "note", textContent: supportEmail })]), el("a", { className: "button", href: `mailto:${supportEmail}?subject=${encodeURIComponent(name + " " + manifest.version)}`, textContent: t("sp_write") }), copyMail]),
    el("div", { className: "row" }, [el("span", { className: "text" }, [el("span", { className: "label", textContent: t("sp_version") })]), el("span", { className: "note", textContent: manifest.version })]),
    el("div", { className: "row" }, [el("span", { className: "text" }, [el("span", { className: "label", textContent: t("sp_device") })]), el("span", { className: "note", textContent: [device, navigator.userAgent.match(/Version\/[\d.]+/)?.[0]].filter(Boolean).join(" · ") })]),
    el("div", { className: "row" }, [el("span", { className: "text" }, [el("span", { className: "label", textContent: t("sp_privacy") }), el("span", { className: "note", textContent: t("sp_privacy_note") })]), el("a", { className: "button", href: "https://muntasirminhaz.github.io/yt/privacy", target: "_blank", rel: "noopener", textContent: t("sp_open") })]),
  ]),
);
const foot = document.getElementById("foot");
const exportLink = el("a", { href: "#", textContent: t("f_export") });
exportLink.addEventListener("click", async (e) => {
  e.preventDefault();
  const a = el("a", { href: URL.createObjectURL(new Blob([JSON.stringify(await load(), null, 2)], { type: "application/json" })), download: "commander-settings.json" });
  document.body.append(a); a.click(); a.remove();
});
foot.append(el("a", { href: "#support", textContent: t("f_support") }), exportLink, el("span", { textContent: `${name} ${manifest.version}` }));


const bar = document.getElementById("bar");
const title = document.getElementById("title");
const back = document.getElementById("back");
const scroll = document.getElementById("scroll");
const mark = (id) => { for (const a of nav.children) { if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); } };
const jump = (id) => blocks[id].scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
const show = (id) => {
  const page = pages[id] ? id : null;
  if (narrow.matches) scroll.prepend(header, phoneBox); else document.getElementById("window").prepend(header);
  for (const [k, p] of Object.entries(pages)) p.hidden = k !== page;
  main.hidden = Boolean(page);
  phoneBox.hidden = Boolean(page);
  bar.hidden = !page;
  title.textContent = page ? t("g_" + page) : "";
  back.hidden = !(page && narrow.matches);
  mark(page ?? (sections[id] ? id : ""));
  if (sections[id]) {
    if (narrow.matches) openBlock(id, true);
    requestAnimationFrame(() => jump(id));
    return;
  }
  scroll.scrollTop = 0;
  scroll.classList.remove("enter");
  void scroll.offsetWidth;
  scroll.classList.add("enter");
};
nav.addEventListener("click", (e) => {
  const id = e.target.closest("a")?.getAttribute("href").slice(1);
  if (!sections[id]) return;
  e.preventDefault();
  history.replaceState(null, "", "#" + id);
  show(id);
});
const visible = new Set();
const spy = new IntersectionObserver((entries) => {
  for (const entry of entries) entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target);
  if (narrow.matches || main.hidden || query) return;
  const top = Object.entries(blocks).find(([, b]) => visible.has(b));
  if (top) mark(top[0]);
}, { root: scroll, rootMargin: "0px 0px -60% 0px" });
for (const b of Object.values(blocks)) spy.observe(b);
const route = () => show(location.hash.slice(1));
window.addEventListener("hashchange", route);
narrow.addEventListener("change", route);
back.addEventListener("click", () => { location.hash = ""; route(); });

let query = "";
function filter() {
  document.documentElement.classList.toggle("searching", Boolean(query));
  for (const g of groups) {
    const whole = !query || t("g_" + g.id).toLowerCase().includes(query);
    let any = whole;
    for (const node of sections[g.id].children) {
      const hit = whole || (node.querySelector(".text") ?? node).textContent.toLowerCase().includes(query);
      node.classList.toggle("miss", !hit);
      any ||= hit;
    }
    blocks[g.id].classList.toggle("miss", !any);
  }
}
for (const input of [sideSearch, phoneSearch]) input.addEventListener("input", () => {
  for (const other of [sideSearch, phoneSearch]) if (other !== input) other.value = input.value;
  query = input.value.trim().toLowerCase();
  if (query && main.hidden) { history.replaceState(null, "", location.pathname); show(""); }
  filter();
  scroll.scrollTop = 0;
});
route();
