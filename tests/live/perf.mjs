// Scan cost on real YouTube through safaridriver: quit Safari, `safaridriver -p 4444`, then `node tests/live/perf.mjs`. Reads the debug-only counters Commander writes to `html[data-ytx-stats]`.
import { open, go, exec, execAsync, quit, handles, switchTo, sleep, timeouts, rect, closeWindow } from "./wd.mjs";

const s = await open();
await timeouts(s, 90000);
await rect(s, { x: 0, y: 0, width: 1440, height: 900 });
const q = (script, args = []) => exec(s, script, args);
const W = (sel, ms = 20000) => execAsync(s, `const [sel, ms, done] = arguments; const t0 = Date.now(); const tick = () => { if (document.querySelector(sel)) return done(true); if (Date.now() - t0 > ms) return done(false); setTimeout(tick, 250); }; tick();`, [sel, ms]);
const set = async (patch) => {
  await W(".ytx-btn[data-action='settings']");
  const before = await handles(s);
  await q(`document.querySelector('.ytx-btn[data-action="settings"]').click();`);
  await sleep(2000);
  await switchTo(s, (await handles(s)).find((h) => !before.includes(h)));
  await execAsync(s, `const [patch, done] = arguments; ytx.save(patch).then(() => done(true));`, [patch]);
  await closeWindow(s); await switchTo(s, before[0]); await sleep(1000);
};
const stats = () => q(`return JSON.parse(document.documentElement.dataset.ytxStats ?? '{"scans":0,"ms":0,"max":0}')`);
const base = "http://127.0.0.1:4444";
const wd = async (method, path, body) => (await (await fetch(base + path, { method, headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined })).json()).value;
const click = async (sel) => { const el = await wd("POST", `/session/${s}/element`, { using: "css selector", value: sel }); await wd("POST", `/session/${s}/element/${Object.values(el)[0]}/click`, {}); };
const out = {};
try {
  await go(s, "https://www.youtube.com/watch?v=aqz-KE-bpKQ"); await W("#movie_player video"); await sleep(4000);
  await set({ debug: true });
  await go(s, "https://www.youtube.com/watch?v=aqz-KE-bpKQ"); await W("#movie_player video"); await sleep(4000);
  if (await q(`return document.querySelector('#movie_player video').paused`)) await click("#movie_player video");
  await sleep(3000);
  const a0 = await stats(); await sleep(30000); const a1 = await stats();
  out.watchDefaults30s = { scans: a1.scans - a0.scans, ms: Math.round((a1.ms - a0.ms) * 10) / 10, max: a1.max, fns: a1.fns ?? "", playing: !(await q(`return document.querySelector('#movie_player video').paused`)) };

  await set({ blockedKeywords: "zzzznomatch", hideAiVideos: true, fixCaps: true });
  await go(s, "https://www.youtube.com/results?search_query=music+mix"); await W("ytd-video-renderer"); await sleep(3000);
  const b0 = await stats();
  for (let i = 0; i < 12; i++) { await q(`window.scrollBy(0, innerHeight * 2)`); await sleep(1500); }
  const b1 = await stats();
  out.searchScroll = { scans: b1.scans - b0.scans, ms: Math.round((b1.ms - b0.ms) * 10) / 10, max: b1.max, fns: b1.fns, cards: await q(`return document.querySelectorAll('ytd-video-renderer, yt-lockup-view-model, ytd-reel-item-renderer, ytm-shorts-lockup-view-model').length`) };

  await go(s, "https://www.youtube.com/watch?v=aqz-KE-bpKQ"); await W("#movie_player video"); await sleep(4000);
  if (await q(`return document.querySelector('#movie_player video').paused`)) await click("#movie_player video");
  await sleep(3000);
  const c0 = await stats(); await sleep(30000); const c1 = await stats();
  out.watchWithFilters30s = { scans: c1.scans - c0.scans, ms: Math.round((c1.ms - c0.ms) * 10) / 10, max: c1.max, fns: c1.fns, applies: c1.applies, applyMs: c1.applyMs };
  await go(s, "https://m.youtube.com/watch?v=aqz-KE-bpKQ&app=m"); await sleep(8000);
  out.mobileUrl = await q(`return location.href`);
  if (await q(`return !!document.querySelector('#movie_player video')`)) {
    await q(`const v = document.querySelector('#movie_player video'); v.muted = true; v.play();`);
    await sleep(3000);
    const d0 = await stats(); await sleep(30000); const d1 = await stats();
    out.mobileWatch30s = { scans: d1.scans - d0.scans, ms: Math.round((d1.ms - d0.ms) * 10) / 10, max: d1.max, fns: d1.fns, applies: d1.applies, applyMs: d1.applyMs, playing: !(await q(`return document.querySelector('#movie_player video').paused`)), bar: await q(`return !!document.querySelector('.ytx-bar')`) };
  }
  await go(s, "https://m.youtube.com/results?search_query=music+mix&app=m"); await sleep(6000);
  const e0 = await stats();
  for (let i = 0; i < 12; i++) { await q(`window.scrollBy(0, innerHeight * 2)`); await sleep(1500); }
  const e1 = await stats();
  out.mobileSearchScroll = { url: await q(`return location.href`), scans: e1.scans - e0.scans, ms: Math.round((e1.ms - e0.ms) * 10) / 10, max: e1.max, fns: e1.fns, cards: await q(`return document.querySelectorAll('ytm-video-with-context-renderer, ytm-compact-video-renderer, yt-lockup-view-model').length`) };
  out.frames = await q(`return [...document.querySelectorAll('iframe')].map((f) => f.src.split('?')[0]).filter(Boolean)`);
} finally {
  console.log(JSON.stringify(out, null, 1));
  await quit(s).catch(() => {});
}
