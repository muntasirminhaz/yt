// Background play, Audio mode and Video facts on the Mac through safaridriver: quit Safari, `safaridriver -p 4444`, then `node tests/live/background.mjs`. The video is started with a real click so it plays with sound; Safari pauses muted videos in hidden tabs.
import { open, go, exec, execAsync, quit, handles, switchTo, sleep, timeouts, rect, closeWindow } from "./wd.mjs";
import { execSync } from "node:child_process";

const results = [];
const s = await open();
await timeouts(s, 90000);
await rect(s, { x: 0, y: 0, width: 1440, height: 900 });
const q = (script, args = []) => exec(s, script, args);
const W = (sel, ms = 20000) => execAsync(s, `const [sel, ms, done] = arguments; const t0 = Date.now(); const tick = () => { if (document.querySelector(sel)) return done(true); if (Date.now() - t0 > ms) return done(false); setTimeout(tick, 250); }; tick();`, [sel, ms]);
const check = (name, ok, detail) => { results.push([name, ok]); console.log(`${ok ? "PASS" : "FAIL"} ${name}: ${typeof detail === "string" ? detail : JSON.stringify(detail)}`); };
const openOptions = async () => { await W(".ytx-btn[data-action='settings']"); const before = await handles(s); await q(`document.querySelector('.ytx-btn[data-action="settings"]').click();`); await sleep(2000); const opt = (await handles(s)).find((h) => !before.includes(h)); await switchTo(s, opt); return before[0]; };
const set = async (patch) => { const yt = await openOptions(); await execAsync(s, `const [patch, done] = arguments; ytx.save(patch).then(() => done(true));`, [patch]); await closeWindow(s); await switchTo(s, yt); await sleep(1000); };
const base = "http://127.0.0.1:4444";
const wd = async (method, path, body) => (await (await fetch(base + path, { method, headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined })).json()).value;
const click = async (sel) => { const el = await wd("POST", `/session/${s}/element`, { using: "css selector", value: sel }); const id = Object.values(el)[0]; await wd("POST", `/session/${s}/element/${id}/click`, {}); };
const sound = () => q(`const p = document.getElementById('movie_player'); const v = p.querySelector('video'); return { paused: v.paused, muted: v.muted || p.isMuted?.(), t: Math.round(v.currentTime) };`);
const watch = async (id = "aqz-KE-bpKQ") => {
  await go(s, `https://www.youtube.com/watch?v=${id}`); await W("#movie_player video"); await sleep(4000);
  let st = await sound();
  if (!st.paused && st.muted) { await click("#movie_player video"); await sleep(600); await q(`document.getElementById('movie_player').unMute?.();`); st = await sound(); }
  if (st.paused) { await click("#movie_player video"); await sleep(800); await q(`document.getElementById('movie_player').unMute?.();`); }
  await sleep(4000);
};
const state = () => q(`const p = document.getElementById('movie_player'); const v = p.querySelector('video'); return { q: p.getPlaybackQuality(), audio: document.documentElement.classList.contains('ytx-audio'), t: Math.round(v.currentTime), paused: v.paused, hidden: document.hidden };`);
const away = async (seconds = 14) => {
  await q(`window.__log = []; clearInterval(window.__iv); window.__iv = setInterval(() => { const p = document.getElementById('movie_player'); const v = p.querySelector('video'); window.__log.push([document.hidden ? 'H' : 'V', p.getPlaybackQuality(), document.documentElement.classList.contains('ytx-audio') ? 'audio' : 'video', Math.round(v.currentTime), v.paused ? 'paused' : 'playing']); }, 1000);`);
  const yt = (await handles(s))[0];
  await q(`window.open('about:blank', '_blank')`); await sleep(800);
  const other = (await handles(s)).find((h) => h !== yt);
  await switchTo(s, other); await sleep(seconds * 1000); await closeWindow(s); await switchTo(s, yt); await sleep(7000);
  return q(`clearInterval(window.__iv); return window.__log`);
};
const summary = (log) => ({ hidden: log.filter((r) => r[0] === "H").length, hiddenRows: [...new Set(log.filter((r) => r[0] === "H").map((r) => r.slice(1, 3).concat(r[4]).join("/")))], last: log.at(-1), first: log[0] });

try {
  await watch();
  try { execSync(`osascript -e 'tell application "Safari" to activate'`, { timeout: 15000 }); } catch { /* best effort */ }
  const loaded = await q(`return { ytx: document.documentElement.dataset.ytx ?? null, bar: !!document.querySelector('.ytx-bar'), more: !!document.querySelector('.ytx-btn[data-action="more"]'), gear: !!document.querySelector('.ytx-btn[data-action="settings"]') }`);
  check("load, toolbar without More", loaded.ytx === "1" && loaded.bar && !loaded.more && loaded.gear, loaded);

  const yt0 = await openOptions();
  const page = await execAsync(s, `const done = arguments[0]; setTimeout(() => { const row = document.querySelector('.row[data-key="whenAway"]'); done({ picker: !!row, options: row ? [...row.querySelectorAll('[role=radio]')].map((b) => b.textContent) : [], label: row?.querySelector('.label')?.textContent, old: ['pauseOnBlur', 'backgroundPlay', 'audioOnBlur', 'audioOnBlurQuality'].filter((k) => document.querySelector('.row[data-key="' + k + '"]')), def: ytx.DEFAULTS.whenAway, playSound: !!document.querySelector('.row[data-key="startUnmuted"]') }); }, 1500);`);
  check("7 settings page: one Background play picker", page.picker && page.options.length === 4 && !page.old.length && page.def === "play" && !page.playSound, page);
  await closeWindow(s); await switchTo(s, yt0);

  await set({ whenAway: "play", debug: true, factsPanel: true });
  await watch();
  console.log("playing with sound:", JSON.stringify(await sound()));
  const a1 = summary(await away());
  check("1 Keep playing", a1.hidden >= 8 && a1.hiddenRows.every((r) => r.includes("video") && r.includes("playing")) && a1.last[4] === "playing", a1);

  await set({ whenAway: "audio" });
  await watch();
  const before2 = await state();
  const a2 = summary(await away());
  check("2 Picture off", a2.hidden >= 8 && a2.hiddenRows.every((r) => r.includes("audio") && r.includes("playing") && r.startsWith(before2.q)) && a2.last[2] === "video" && a2.last[4] === "playing", { before: before2.q, ...a2 });

  await set({ whenAway: "saver" });
  await watch();
  const before3 = await state();
  const a3 = summary(await away(16));
  const after3 = await state();
  check("3 Data saver", a3.hiddenRows.some((r) => r.startsWith("tiny/audio")) && after3.q !== "tiny" && !after3.audio && !after3.paused, { before: before3.q, after: after3, ...a3 });

  await set({ whenAway: "play" });
  await watch();
  const before5 = await state();
  await set({ audioMode: true });
  await sleep(6000);
  const on5 = await q(`const p = document.getElementById('movie_player'); const st = getComputedStyle(p, '::before'); return { q: p.getPlaybackQuality(), audio: document.documentElement.classList.contains('ytx-audio'), label: st.content, thumb: st.backgroundImage.slice(0, 40), pressed: document.querySelector('.ytx-btn[data-action="audio"]')?.getAttribute('aria-pressed') ?? 'no button' };`);
  await set({ audioMode: false });
  await sleep(9000);
  const off5 = await state();
  check("5 Audio mode on", on5.audio && on5.q === "tiny" && /Audio mode/.test(on5.label) && on5.thumb.includes("ytimg"), on5);
  check("5 Audio mode off", !off5.audio && off5.q !== "tiny" && !off5.paused, { before: before5.q, after: off5 });

  await W(".ytx-facts", 15000);
  const facts = await execAsync(s, `const done = arguments[0]; const box = document.querySelector('.ytx-facts'); if (!box) return done(null); box.open = true; box.dispatchEvent(new Event('toggle')); setTimeout(() => { const rows = [...box.querySelectorAll('.ytx-fact')].map((r) => [r.querySelector('span')?.textContent, r.querySelector('.ytx-fact-body')?.textContent.slice(0, 160)]); done({ playing: rows.find((r) => r[0] === 'Playing at'), log: rows.find((r) => r[0] === 'Quality log'), rows: rows.length }); }, 3000);`);
  check("6 Video facts: Playing at and debug log", Boolean(facts?.playing?.[1] && facts.playing[1] !== "…" && facts.log), facts);

  await set({ whenAway: "pause" });
  await watch();
  const front = (app) => { try { execSync(`osascript -e 'tell application "${app}" to activate'`, { timeout: 15000 }); } catch { /* best effort */ } };
  front("Finder"); await sleep(3000);
  const left = await state();
  front("Safari"); await sleep(3000);
  const returned = await state();
  check("4 Pause", left.paused && !returned.paused, { left: left.paused, returned: returned.paused });

  await set({ debug: false });
  await watch();
  await W(".ytx-facts", 15000);
  const noLog = await q(`return [...document.querySelectorAll('.ytx-facts .ytx-fact > span')].map((e) => e.textContent).includes('Quality log')`);
  check("6 Quality log hidden without Developer logging", noLog === false, { shown: noLog });
} catch (err) { check("harness", false, err.stack ?? String(err)); } finally { await quit(s).catch(() => {}); }
const failed = results.filter((r) => !r[1]);
console.log(`\n${results.length - failed.length}/${results.length} passed${failed.length ? ": FAILED " + failed.map((r) => r[0]).join(", ") : ""}`);
