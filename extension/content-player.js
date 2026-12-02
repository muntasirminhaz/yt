(() => {
  const ytx = globalThis.ytx;
  const t = (k) => browser.i18n.getMessage(k);
  const html = document.documentElement;
  const firstUrl = location.href;
  const state = { flip: false, rotate: 0, fill: false, mini: false, cinemaEl: null, observer: null, observed: null, bound: new WeakSet(), filters: null, saveTimer: 0 };
  const FILTER_UNITS = { brightness: "%", contrast: "%", saturate: "%", grayscale: "%", sepia: "%", hue: "deg", invert: "%", blur: "px" };
  const hudToggle = (key, on) => ytx.hud(`${t("a_" + key)} ${t(on ? "h_on" : "h_off")}`);

  const filterCss = (filters) => Object.entries(filters).map(([k, v]) => `${k === "hue" ? "hue-rotate" : k}(${v}${FILTER_UNITS[k]})`).join(" ");
  let audioTimer = 0;
  const setTracks = (v, picture) => { for (const track of v.videoTracks ?? []) if (track.selected !== picture) track.selected = picture; };
  // note: on iPhone the picture is switched off only after the 144p stream is playing, because doing both at once left the player buffering (device test 2026-12-02); if the sound still stops for six seconds the picture and automatic quality are handed back for this video
  const settleAudio = (ctx, v, tries = 0) => {
    clearTimeout(audioTimer);
    audioTimer = setTimeout(async () => {
      if (!html.classList.contains("ytx-audio") || ctx.video !== v) return;
      const ready = (await ctx.call("quality")) === "tiny" && v.readyState >= 3;
      if (!ready && tries < 16) { settleAudio(ctx, v, tries + 1); return; }
      setTracks(v, false);
      const at = v.currentTime;
      audioTimer = setTimeout(() => {
        if (!html.classList.contains("ytx-audio") || ctx.video !== v || v.paused || v.currentTime > at + 0.5) return;
        setTracks(v, true);
        ctx.call("autoQuality");
        ytx.log("audio mode: stalled, picture and automatic quality handed back");
      }, 6000);
    }, 500);
  };
  const applyAudio = (ctx) => {
    const on = Boolean(ctx.settings.enabled && (ctx.settings.audioMode || (ctx.settings.audioOnBlur && ytx.audioAway)) && ctx.watch);
    html.classList.toggle("ytx-audio", on);
    html.classList.toggle("ytx-bg", Boolean(ctx.settings.enabled && ctx.settings.backgroundPlay && ytx.device !== "mac"));
    if (ytx.device !== "mac" && ctx.video) {
      if (!on || !ctx.settings.audioMode) { clearTimeout(audioTimer); setTracks(ctx.video, !on); }
      else if ([...(ctx.video.videoTracks ?? [])].some((track) => track.selected)) settleAudio(ctx, ctx.video);
    }
    const player = ctx.q("player");
    const id = new URLSearchParams(location.search).get("v");
    if (player) player.style.setProperty("--ytx-thumb", on && id ? `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)` : "none");
  };
  const applyVideo = (ctx) => {
    if (!ctx.video) return;
    ctx.video.style.filter = ctx.settings.filtersOn ? filterCss(state.filters ?? ctx.settings.filters) : "";
    ctx.video.style.transform = `${state.flip ? "scaleX(-1) " : ""}${state.rotate ? `rotate(${state.rotate * 90}deg)` : ""}`.trim();
    html.classList.toggle("ytx-fill", state.fill);
    ctx.video.loop = ctx.settings.enabled && ctx.settings.loop;
    if (!state.bound.has(ctx.video)) {
      state.bound.add(ctx.video);
      ctx.video.addEventListener("ended", () => { if (ctx.settings.enabled && ctx.settings.loop) { ctx.video.currentTime = 0; ctx.video.play(); } });
      ctx.video.addEventListener("play", () => { ctx.video.loop = ctx.settings.enabled && ctx.settings.loop; });
    }
  };

  const cinemaHole = () => {
    const player = ytx.ctx.q("player");
    if (!state.cinemaEl || !player) return;
    const r = player.getBoundingClientRect();
    state.cinemaEl.style.clipPath = `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${r.left}px ${r.top}px, ${r.left}px ${r.bottom}px, ${r.right}px ${r.bottom}px, ${r.right}px ${r.top}px, ${r.left}px ${r.top}px)`;
  };
  const applyCinema = (ctx) => {
    const on = ctx.settings.enabled && ctx.settings.cinema && ctx.watch;
    if (on && !state.cinemaEl) {
      state.cinemaEl = document.createElement("div");
      state.cinemaEl.className = "ytx-cinema";
      state.cinemaEl.addEventListener("click", () => ytx.save({ cinema: false }));
      document.body.append(state.cinemaEl);
      window.addEventListener("resize", cinemaHole);
      window.addEventListener("scroll", cinemaHole, { passive: true });
    }
    if (!on && state.cinemaEl) {
      state.cinemaEl.remove();
      state.cinemaEl = null;
      window.removeEventListener("resize", cinemaHole);
      window.removeEventListener("scroll", cinemaHole);
    }
    if (state.cinemaEl) { state.cinemaEl.style.opacity = ctx.settings.cinemaDim / 100; cinemaHole(); }
  };


  const ytMiniActive = () => Boolean(ytx.ctx.q("player")?.closest("ytd-miniplayer") || document.querySelector("ytd-miniplayer[active], ytd-watch-flexy[hidden]"));
  const fullscreen = () => Boolean(document.fullscreenElement || document.webkitFullscreenElement || document.querySelector("ytd-watch-flexy[fullscreen]") || document.documentElement.classList.contains("ytx-winfull"));
  const miniContainer = () => document.querySelector("ytd-watch-flexy[theater] #player-full-bleed-container, ytd-watch-flexy:not([theater]) #player-container-outer, #player-container");
  const setMini = (ctx, on) => {
    const player = ctx.q("player");
    if (!player || state.mini === on || (on && (state.yielded || ytMiniActive() || fullscreen()))) return;
    state.mini = on;
    if (on) {
      state.miniHome = player.parentElement;
      state.miniHost ??= Object.assign(document.createElement("div"), { className: "ytx-mini-host" });
      document.body.append(state.miniHost);
      state.miniHost.append(player);
    } else {
      (state.miniHome?.isConnected ? state.miniHome : document.querySelector("ytd-player #container"))?.append(player);
      state.miniHost?.remove();
    }
    html.classList.toggle("ytx-mini", on);
    window.dispatchEvent(new Event("resize"));
  };
  const applyMini = (ctx) => {
    const container = miniContainer();
    const on = ctx.settings.enabled && ctx.settings.miniPlayer && !ctx.mobile && ctx.watch && container;
    const [w, h] = ctx.settings.miniSize.split("x");
    html.style.setProperty("--ytx-mini-w", `${w}px`);
    html.style.setProperty("--ytx-mini-h", `${h}px`);
    html.dataset.ytxMiniPos = ctx.settings.miniPosition;
    if (!on) {
      state.observer?.disconnect();
      state.observer = null;
      state.observed = null;
      setMini(ctx, false);
      return;
    }
    if (state.observed === container) return;
    state.observer?.disconnect();
    state.observer = new IntersectionObserver(([entry]) => setMini(ctx, !entry.isIntersecting && ctx.video && !ctx.video.paused && !ytMiniActive() && !fullscreen()), { threshold: 0.3 });
    state.observer.observe(container);
    state.observed = container;
  };

  const screenshot = (ctx) => {
    const v = ctx.video;
    if (!v) return;
    const canvas = document.createElement("canvas");
    canvas.width = v.videoWidth;
    canvas.height = v.videoHeight;
    canvas.getContext("2d").drawImage(v, 0, 0);
    if (ctx.settings.screenshotTo === "clipboard" && globalThis.ClipboardItem) {
      navigator.clipboard.write([new ClipboardItem({ "image/png": new Promise((resolve) => canvas.toBlob(resolve, "image/png")) })])
        .then(() => ytx.hud(t("h_saved_image")), (err) => console.warn("[ytx] clipboard", err));
      return;
    }
    const name = `${document.title.replace(/ - YouTube$/, "")} ${Math.floor(v.currentTime)}s.png`;
    if (ytx.device !== "mac") { ytx.saveFile(new File([Uint8Array.from(atob(canvas.toDataURL("image/png").split(",")[1]), (c) => c.charCodeAt(0))], name, { type: "image/png" })); return; }
    canvas.toBlob((blob) => { if (blob) ytx.saveFile(new File([blob], name, { type: "image/png" })); });
  };

  const chapters = (ctx) => {
    const v = ctx.video;
    const bars = [...document.querySelectorAll(".ytp-chapters-container .ytp-chapter-hover-container")];
    if (!v || bars.length < 2) return [];
    return ytx.chapterStarts(bars.map((b) => b.offsetWidth), v.duration);
  };
  const jumpChapter = (ctx, dir) => {
    const v = ctx.video;
    const starts = chapters(ctx);
    if (!v || !starts.length) { ytx.hud(t("h_no_chapters")); return; }
    const target = dir > 0 ? starts.find((s) => s > v.currentTime + 0.5) : [...starts].reverse().find((s) => s < v.currentTime - 2) ?? 0;
    if (target === undefined) return;
    v.currentTime = target;
    ytx.hud(ytx.formatTime(target));
  };
  const onTimeAB = (ctx) => {
    const v = ctx.video;
    if (!state.ab || !v || v.seeking || v.currentTime < state.ab.b) return;
    if (state.ab.times && ++state.ab.done >= state.ab.times) { state.ab = null; ytx.hud(t("h_loop_done")); ytx.refreshUi?.(); return; }
    ctx.call("seek", state.ab.a).then((r) => { if (r === null) v.currentTime = state.ab?.a ?? v.currentTime; });
  };
  // note: YouTube may rewrite the address before boot, so the parameters are also read from the URL the page was opened with
  const loopFromUrl = (ctx) => {
    const sources = [new URLSearchParams(location.search)];
    if (ytx.videoIdFrom(firstUrl) === ctx.videoId) sources.push(new URL(firstUrl).searchParams);
    for (const p of sources) {
      const m = p.get("loop")?.match(/^(\d+)-(\d+)$/);
      if (m) { state.urlLoop = { id: ctx.videoId, a: Number(m[1]), b: Number(m[2]), times: Number(p.get("times")) || 0 }; break; }
    }
    if (state.urlLoop?.id !== ctx.videoId) state.urlLoop = null;
    if (state.urlLoop && ctx.settings.loopExtras) ytx.actions.setAB(state.urlLoop);
  };
  const copyLoopLink = (ctx) => {
    const id = ctx.videoId;
    if (!id || !state.ab) return;
    const u = new URL("https://www.youtube.com/watch");
    u.searchParams.set("v", id);
    u.searchParams.set("t", String(Math.floor(state.ab.a)));
    u.searchParams.set("loop", `${Math.floor(state.ab.a)}-${Math.ceil(state.ab.b)}`);
    if (state.ab.times) u.searchParams.set("times", String(state.ab.times));
    navigator.clipboard.writeText(u.href).then(() => ytx.hud(t("h_copied_loop")));
  };
  const copyLink = (ctx) => {
    const id = ctx.videoId;
    if (!id || !ctx.video) return;
    navigator.clipboard.writeText(`https://youtu.be/${id}?t=${Math.floor(ctx.video.currentTime)}`).then(() => ytx.hud(t("h_copied_link")));
  };
  // note: the transcript markup changes between YouTube builds, so lines are found by their time stamps rather than by element names
  const transcriptLines = () => {
    const panel = document.querySelector("ytd-engagement-panel-section-list-renderer[target-id='engagement-panel-searchable-transcript']");
    const lines = [];
    for (const el of panel?.querySelectorAll("#content *") ?? []) {
      if (el.children.length || el.closest(".ytx-find")) continue;
      const stamp = el.textContent.trim();
      if (!/^\d{1,2}:\d{2}(?::\d{2})?$/.test(stamp)) continue;
      let seg = el.parentElement;
      while (seg && seg.parentElement !== panel && seg.textContent.trim() === stamp) seg = seg.parentElement;
      const text = seg.textContent.replace(stamp, "").replace(/\s+/g, " ").trim();
      const t = ytx.parseDuration(stamp);
      if (text && Number.isFinite(t) && lines.at(-1)?.t !== t) lines.push({ t, text });
    }
    return lines;
  };
  ytx.transcript = () => {
    const lines = transcriptLines();
    if (lines.length) return lines;
    const panel = document.querySelector("ytd-engagement-panel-section-list-renderer[target-id='engagement-panel-searchable-transcript']");
    const button = document.querySelector("ytd-video-description-transcript-section-renderer button, button[aria-label='Show transcript']");
    if (!button) { ytx.hud(t("h_no_transcript")); return []; }
    if (panel?.getAttribute("visibility") === "ENGAGEMENT_PANEL_VISIBILITY_EXPANDED") { ytx.hud(t("h_no_transcript")); return []; }
    document.querySelector("#description-inline-expander #expand")?.click();
    button.click();
    ytx.hud(t("h_transcript_opening"));
    return [];
  };
  const copyTranscript = async () => {
    const lines = ytx.transcript();
    if (!lines.length) return;
    await navigator.clipboard.writeText(lines.map((l) => `${ytx.formatTime(l.t)} ${l.text}`).join("\n"));
    ytx.hud(t("h_copied_transcript"));
  };
  const autoTheater = (ctx) => {
    if (!ctx.settings.autoTheater || ctx.mobile || !ctx.watch || state.theaterFor === location.href) return;
    state.theaterFor = location.href;
    setTimeout(() => { if (!document.querySelector("ytd-watch-flexy[theater]")) { setMini(ctx, false); document.querySelector(".ytp-size-button")?.click(); } }, 600);
  };

  ytx.register({
    id: "player",
    apply(ctx, reason) {
      if (reason === "boot") {
        document.addEventListener("keydown", (e) => { if (e.key === "Escape" && ctx.settings.cinema) ytx.save({ cinema: false }); });
        const yieldToYouTube = () => { state.yielded = performance.now(); setMini(ctx, false); };
        window.addEventListener("keydown", (e) => { if (e.key === "i" && !e.metaKey && !e.ctrlKey && !e.target.matches?.("input, textarea, [contenteditable]")) yieldToYouTube(); }, true);
        document.addEventListener("click", (e) => { if (e.target.closest?.(".ytp-miniplayer-button")) yieldToYouTube(); }, true);
        for (const type of ["fullscreenchange", "webkitfullscreenchange", "ytx:winfull"]) document.addEventListener(type, () => setMini(ctx, false));
        new MutationObserver(() => {
          if (ytMiniActive()) yieldToYouTube();
          else if (state.yielded && performance.now() - state.yielded > 500) { state.yielded = 0; state.observed = null; applyMini(ctx); }
          else if (fullscreen()) setMini(ctx, false);
          else if (state.observed && state.observed !== miniContainer()) { state.observed = null; applyMini(ctx); }
        }).observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ["active", "enabled", "hidden", "theater", "fullscreen"] });
      }
      if (reason === "boot" || ctx.changed.has("tabFullscreen") || ctx.changed.has("enabled")) document.dispatchEvent(new CustomEvent("ytx:config", { detail: JSON.stringify({ tabFullscreen: ctx.settings.enabled && ctx.settings.tabFullscreen && !ctx.mobile }) }));
      if (reason === "nav") { if (ctx.settings.cinema) ytx.save({ cinema: false }); setMini(ctx, false); state.yielded = 0; state.ab = null; }
      if ((reason === "boot" || reason === "nav") && ctx.watch) loopFromUrl(ctx);
      if (reason === "video" || reason === "boot") autoTheater(ctx);
      if (ctx.video && !state.abBound?.has(ctx.video)) { (state.abBound ??= new WeakSet()).add(ctx.video); ctx.video.addEventListener("timeupdate", () => onTimeAB(ctx)); }
      if (reason === "settings" && ctx.changed.has("filters")) state.filters = null;
      applyVideo(ctx);
      applyAudio(ctx);
      applyCinema(ctx);
      applyMini(ctx);
    },
    state: (ctx) => ({ fillCrop: state.fill, loopAB: Boolean(state.ab), audio: ctx.settings.audioMode, loop: ctx.settings.loop, cinema: ctx.settings.cinema, flip: state.flip, filters: ctx.settings.filtersOn, cards: ctx.settings.hideCards, miniPlayer: ctx.settings.miniPlayer, reversePlaylist: html.classList.contains("ytx-reverse") }),
  });

  const toggleSetting = (key, hudKey = key) => async () => {
    const on = !ytx.ctx.settings[key];
    await ytx.save({ [key]: on });
    hudToggle(hudKey, on);
    return on;
  };
  Object.assign(ytx.actions, {
    loop: toggleSetting("loop"),
    audio: toggleSetting("audioMode", "audio"),
    cinema: toggleSetting("cinema"),
    filters: toggleSetting("filtersOn", "filters"),
    cards: toggleSetting("hideCards", "cards"),
    miniPlayer: toggleSetting("miniPlayer"),
    flip: () => { state.flip = !state.flip; applyVideo(ytx.ctx); hudToggle("flip", state.flip); return state.flip; },
    rotate: () => { state.rotate = (state.rotate + 1) % 4; applyVideo(ytx.ctx); ytx.hud(`${state.rotate * 90}°`); },
    fillCrop: () => { state.fill = !state.fill; applyVideo(ytx.ctx); hudToggle("fillCrop", state.fill); return state.fill; },
    stop: () => ytx.ctx.call("stop"),
    pip: async () => {
      const v = ytx.ctx.video;
      if (!v) return;
      if (document.pictureInPictureElement) return document.exitPictureInPicture();
      if (v.requestPictureInPicture) return v.requestPictureInPicture().catch((err) => console.warn("[ytx] pip", err));
      v.webkitSetPresentationMode?.(v.webkitPresentationMode === "picture-in-picture" ? "inline" : "picture-in-picture");
    },
    screenshot: () => screenshot(ytx.ctx),
    chapterPrev: () => jumpChapter(ytx.ctx, -1),
    chapterNext: () => jumpChapter(ytx.ctx, 1),
    copyLink: () => copyLink(ytx.ctx),
    copyTranscript,
    setAB: ({ a, b, times }) => {
      state.ab = Number.isFinite(a) && Number.isFinite(b) && b > a ? { a, b, times: Number(times) || 0, done: 0 } : null;
      const v = ytx.ctx.video;
      if (state.ab && v && (v.currentTime < a || v.currentTime >= b)) ytx.ctx.call("seek", a).then((r) => { if (r === null) v.currentTime = a; });
      return state.ab;
    },
    copyLoopLink: () => copyLoopLink(ytx.ctx),
    getAB: () => state.ab,
    reversePlaylist: () => { const on = html.classList.toggle("ytx-reverse"); hudToggle("reversePlaylist", on); return on; },
    settings: () => browser.runtime.sendMessage({ type: "openOptions" }),
    setFilter: ({ key, value }) => {
      state.filters = { ...(state.filters ?? ytx.ctx.settings.filters), [key]: value };
      if (ytx.ctx.video) ytx.ctx.video.style.filter = filterCss(state.filters);
      clearTimeout(state.saveTimer);
      state.saveTimer = setTimeout(() => ytx.save({ filters: state.filters, filtersOn: true }), 300);
    },
    resetFilters: () => { state.filters = null; return ytx.save({ filters: ytx.DEFAULTS.filters, filtersOn: false }); },
  });
})();
