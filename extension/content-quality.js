(() => {
  const ytx = globalThis.ytx;
  const state = { before: null, fullscreen: false };
  const KEYS = ["qualityAuto", "qualityVideo", "qualityPlaylist", "qualityFullscreen", "qualityFsVideo", "qualityFsPlaylist", "audioMode"];
  const playlist = () => new URLSearchParams(location.search).has("list");
  const away = { on: false, timer: 0, at: 0, dropped: false, before: null, bound: new WeakSet() };
  const wanted = (s) => {
    if (s.audioMode || away.on) return "tiny";
    const fs = state.fullscreen && s.qualityFullscreen;
    return playlist() ? (fs ? s.qualityFsPlaylist : s.qualityPlaylist) : (fs ? s.qualityFsVideo : s.qualityVideo);
  };

  ytx.qualityLog = [];
  const note = (q, why) => { ytx.qualityLog.push({ at: Date.now(), q, why }); if (ytx.qualityLog.length > 30) ytx.qualityLog.shift(); };
  document.addEventListener("ytx:quality", (e) => note(e.detail, "player"));
  const setQuality = async (ctx, level, why = "setting") => {
    const available = (await ctx.call("qualities")) ?? [];
    const pick = available.length ? ytx.pickQuality(level, available) : level;
    note(pick, why);
    const result = await ctx.call("keepQuality", pick);
    ytx.log("quality", { wanted: level, pick, available, result, fullscreen: state.fullscreen });
  };

  // note: every quality change makes the player reload the stream (a short gap in the sound), so the picture is hidden at once and the quality only drops after five seconds away, once, and comes back once
  const leave = (ctx) => {
    const s = ctx.settings;
    clearTimeout(away.timer);
    if (!s.enabled || !s.audioOnBlur || s.audioMode || !ctx.watch || !ctx.video || away.on) return;
    away.on = true;
    ytx.audioAway = true;
    ytx.feature("player")?.apply(ctx, "away");
    away.at = performance.now();
    away.dropped = false;
    if (s.audioOnBlurQuality) away.timer = setTimeout(() => onTimeAway(ctx), 5200);
  };
  const onTimeAway = (ctx) => {
    if (!away.on || away.dropped || !ctx.settings.audioOnBlurQuality || ctx.video?.paused || performance.now() - away.at < 5000) return;
    away.dropped = true;
    ctx.call("quality").then((q) => { away.before = q; setQuality(ctx, "tiny", "away"); });
  };
  const back = (ctx) => {
    clearTimeout(away.timer);
    if (!away.on) return;
    away.on = false;
    ytx.audioAway = false;
    ytx.feature("player")?.apply(ctx, "away");
    if (away.dropped) {
      const to = ctx.settings.qualityAuto ? wanted(ctx.settings) : away.before ?? "hd720";
      setQuality(ctx, to, "back");
      ytx.hud(`144p → ${ytx.QUALITY_LABELS[to] ?? to}`);
    }
    away.dropped = false;
  };

  const onFullscreen = async (ctx) => {
    const s = ctx.settings;
    const fs = Boolean(document.fullscreenElement ?? document.webkitFullscreenElement);
    if (fs === state.fullscreen) return;
    state.fullscreen = fs;
    if (!s.enabled || !s.qualityAuto) return;
    if (fs) state.before = await ctx.call("quality");
    ytx.log("fullscreen", fs, { before: state.before });
    if (!fs && s.qualityFullscreen && !s.qualityRevert) return;
    setQuality(ctx, !fs && s.qualityFullscreen && s.qualityRevert && state.before ? state.before : wanted(s));
  };

  ytx.register({
    id: "quality",
    apply(ctx, reason) {
      const s = ctx.settings;
      if (reason === "boot" || reason === "settings") {
        ctx.call("codecs", { fps: s.enabled && s.codecStandardFps, avc: s.enabled && s.codecAvc });
        if (reason === "boot") for (const type of ["fullscreenchange", "webkitfullscreenchange"]) document.addEventListener(type, () => onFullscreen(ctx));
        if (reason === "boot") {
          document.addEventListener("visibilitychange", () => (document.hidden ? leave(ctx) : back(ctx)));
          document.addEventListener("ytx:visibility", (e) => (e.detail === "hidden" ? leave(ctx) : back(ctx)));
        }
        if (reason === "settings" && (!ctx.settings.audioOnBlur || !ctx.settings.enabled)) back(ctx);
      }
      if (ctx.video && !away.bound.has(ctx.video)) {
        away.bound.add(ctx.video);
        ctx.video.addEventListener("timeupdate", () => onTimeAway(ctx));
      }
      if (reason === "settings" && ctx.changed.has("audioMode") && !s.audioMode && !s.qualityAuto && ctx.video) { ctx.call("autoQuality").then((q) => note(q ?? "auto", "audio mode off")); return; }
      if (!s.enabled || !(s.qualityAuto || s.audioMode) || !ctx.video) return;
      if (reason === "settings" && !KEYS.some((k) => ctx.changed.has(k))) return;
      if (reason === "nav") { if (away.on) back(ctx); return; }
      setQuality(ctx, wanted(s));
    },
  });
})();
