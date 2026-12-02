(() => {
  if (globalThis.browser?.runtime?.id) return;
  const player = () => (location.pathname.startsWith("/shorts/") && document.getElementById("shorts-player")) || document.getElementById("movie_player");
  let appReady = false;
  document.addEventListener("yt-navigate-finish", () => { appReady = true; });
  if (navigator.maxTouchPoints > 1) {
    const away = () => document.documentElement.classList.contains("ytx-audio") || document.documentElement.classList.contains("ytx-bg");
    let dropped = [];
    const realHidden = Object.getOwnPropertyDescriptor(Document.prototype, "hidden")?.get;
    const hidden = () => Boolean(realHidden?.call(document));
    let hiddenAt = -Infinity, blurAt = -Infinity, paused = null, pausedAt = -Infinity, userAt = -Infinity;
    const byUser = () => performance.now() - userAt < 1500;
    for (const type of ["touchend", "pointerup", "keydown", "ytx:hold"]) document.addEventListener(type, () => { userAt = performance.now(); }, true);
    document.addEventListener("ytx:hold", () => { paused = null; pausedAt = -Infinity; });
    const session = navigator.mediaSession;
    if (session?.setActionHandler) {
      const set = session.setActionHandler.bind(session);
      const mark = (fn) => (details) => { userAt = performance.now(); return fn?.(details); };
      session.setActionHandler = (action, fn) => set(action, fn && ["pause", "stop"].includes(action) ? mark(fn) : fn);
      for (const action of ["pause", "stop"]) try { set(action, mark(() => document.querySelector("video")?.pause())); } catch { /* unsupported action */ }
    }
    const resume = (v) => { const at = pausedAt; for (const ms of [0, 300, 1000, 2500, 5000]) setTimeout(() => { if (away() && v.paused && !v.ended && hidden() && userAt < at) v.play().catch(() => {}); }, ms); };
    const drop = () => { if (!document.documentElement.classList.contains("ytx-audio")) for (const v of document.querySelectorAll("video")) if (!v.paused) for (const track of v.videoTracks ?? []) if (track.selected) { track.selected = false; dropped.push(track); } };
    const wantsPicture = () => !hidden() && !document.documentElement.classList.contains("ytx-audio");
    const showPicture = (v) => { const tracks = [...(v.videoTracks ?? [])]; if (tracks.length && !tracks.some((track) => track.selected)) tracks[0].selected = true; };
    const checkPicture = (v) => {
      if (!v.requestVideoFrameCallback) return;
      let drawn = false;
      v.requestVideoFrameCallback(() => { drawn = true; });
      setTimeout(() => { if (drawn || v.paused || !wantsPicture()) return; showPicture(v); const at = v.currentTime; v.currentTime = at; }, 2000);
    };
    const restore = () => {
      const videos = [...document.querySelectorAll("video")];
      const playing = videos.filter((v) => !v.paused);
      const had = dropped.length;
      for (const track of dropped) track.selected = true;
      dropped = [];
      setTimeout(() => { if (wantsPicture()) for (const v of videos) { showPicture(v); if (!v.paused) checkPicture(v); } }, 300);
      if (had) for (const v of playing) for (const ms of [50, 400, 1200]) setTimeout(() => { if (v.paused && !v.ended && !byUser() && !hidden()) v.play().catch(() => {}); }, ms);
    };
    const onVisibility = () => {
      if (!away()) return;
      document.dispatchEvent(new CustomEvent("ytx:visibility", { detail: hidden() ? "hidden" : "visible" }));
      if (!hidden()) { restore(); return; }
      hiddenAt = performance.now();
      drop();
      if (paused && hiddenAt - pausedAt < 3000) resume(paused);
    };
    window.addEventListener("visibilitychange", onVisibility, true);
    document.addEventListener("visibilitychange", onVisibility, true);
    window.addEventListener("blur", (e) => { if (e.target !== window) return; blurAt = performance.now(); if (!away()) return; drop(); setTimeout(() => { if (!hidden()) restore(); }, 1000); }, true);
    document.addEventListener("touchend", () => { if (!hidden() && dropped.length) restore(); }, true);
    window.addEventListener("focus", (e) => { if (e.target === window && !hidden()) restore(); }, true);
    document.addEventListener("pause", (e) => {
      if (!away() || !(e.target instanceof HTMLVideoElement)) return;
      if (byUser()) { paused = null; return; }
      paused = e.target;
      pausedAt = performance.now();
      if (hidden() || pausedAt - hiddenAt < 3000) resume(paused);
      else if (pausedAt - blurAt < 1500) setTimeout(() => { if (hidden()) resume(paused); }, 600);
    }, true);
    for (const prop of ["hidden", "visibilityState", "webkitHidden", "webkitVisibilityState"]) {
      const real = Object.getOwnPropertyDescriptor(Document.prototype, prop)?.get;
      if (!real) continue;
      try { Object.defineProperty(Document.prototype, prop, { configurable: true, get() { return away() ? (prop.endsWith("State") ? "visible" : false) : real.call(this); } }); } catch { /* read-only */ }
    }
    for (const type of ["visibilitychange", "webkitvisibilitychange", "pagehide", "blur"]) {
      const stop = (e) => { if (away()) e.stopImmediatePropagation(); };
      document.addEventListener(type, stop, true);
      window.addEventListener(type, stop, true);
    }
  }
  const flags = { fps: false, avc: false };
  const blocked = (type) => (flags.avc && /vp0?9|av01/i.test(type)) || (flags.fps && /framerate=(4[89]|[5-9]\d)/i.test(type));
  const wrap = (owner, name) => {
    const orig = owner[name];
    owner[name] = function (type) { return blocked(String(type)) ? (name === "canPlayType" ? "" : false) : orig.call(this, type); };
  };
  if (globalThis.MediaSource) wrap(MediaSource, "isTypeSupported");
  wrap(HTMLMediaElement.prototype, "canPlayType");

  const quality = { desired: null, retries: 0 };
  const hook = (p) => {
    if (p.dataset.ytxHooked) return;
    p.dataset.ytxHooked = "1";
    p.addEventListener?.("onPlaybackQualityChange", (q) => {
      document.dispatchEvent(new CustomEvent("ytx:quality", { detail: String(q) }));
      if (quality.desired && q !== quality.desired && quality.retries++ < 3) p.setPlaybackQualityRange?.(quality.desired, quality.desired);
    });
  };

  const api = {
    ping: () => "pong",
    codecs: (next) => Object.assign(flags, next),
    volume: (level) => { if (level != null) { player()?.unMute?.(); player()?.setVolume?.(level); } return player()?.getVolume?.(); },
    quality: () => { const p = player(); if (p) hook(p); return p?.getPlaybackQuality?.(); },
    keepQuality: (level) => {
      const p = player();
      if (!p) return null;
      hook(p);
      quality.desired = level;
      quality.retries = 0;
      if (p.getPlaybackQuality?.() !== level) p.setPlaybackQualityRange?.(level, level);
      return p.getPlaybackQuality?.();
    },
    autoQuality: () => { const p = player(); quality.desired = null; p?.setPlaybackQualityRange?.("auto", "auto"); p?.setPlaybackQuality?.("auto"); return p?.getPlaybackQuality?.() ?? null; },
    qualities: () => player()?.getAvailableQualityLevels?.() ?? [],
    state: () => player()?.getPlayerState?.(),
    stop: () => player()?.stopVideo?.(),
    seek: (t) => { const p = player(); if (!p?.seekTo) return null; p.seekTo(t, true); return true; },
    loop: (on) => { player()?.setLoopVideo?.(Boolean(on)); return true; },
    videoData: () => { const d = player()?.getVideoData?.(); return d ? { id: d.video_id, title: d.title, author: d.author } : null; },
    captions: (lang) => {
      const p = player();
      if (!p?.loadModule) return null;
      try {
        const base = (code) => String(code ?? "").split("-")[0].toLowerCase();
        const shown = p.isSubtitlesOn?.() ? p.getOption?.("captions", "track") : null;
        if (shown && (!lang || base(shown.translationLanguage?.languageCode ?? shown.languageCode) === base(lang))) return true;
        p.loadModule("captions");
        const list = (p.getOption?.("captions", "tracklist", { includeAsr: true }) ?? []).sort((a, b) => (a.kind === "asr") - (b.kind === "asr"));
        if (!list.length) return "no tracks yet";
        const want = lang || navigator.language;
        const track = list.find((x) => x.languageCode === want) ?? list.find((x) => base(x.languageCode) === base(want)) ?? (lang ? null : list[0]);
        if (track) { p.setOption("captions", "track", track); return true; }
        const to = (p.getOption?.("captions", "translationLanguages") ?? []).find((x) => x.languageCode === lang);
        if (!to) return "no track for " + lang;
        p.setOption("captions", "track", { ...(list.find((x) => x.is_translateable) ?? list[0]), translationLanguage: to });
        return true;
      } catch (err) { return String(err); }
    },
    unmute: () => { const p = player(); p?.unMute?.(); return p?.isMuted ? !p.isMuted() : null; },
    previewSound: () => { const p = document.getElementById("inline-preview-player"); if (typeof p?.unMute !== "function") return null; p.unMute(); p.syncVolume?.(); return !p.isMuted?.(); },
    theme: (mode) => {
      const app = document.querySelector("ytd-app");
      if (!app) return null;
      const go = () => app.dispatchEvent(new CustomEvent("yt-action", { detail: { actionName: "yt-signal-action-toggle-dark-theme-" + mode, optionalAction: false, args: [], returnValue: [] } }));
      if (appReady) { go(); return true; }
      document.addEventListener("yt-navigate-finish", go, { once: true });
      return "queued";
    },
    wlWatched: (min) => [...document.querySelectorAll("ytd-playlist-video-renderer")].map((el) => {
      const d = el.data ?? el.__data?.data;
      const pct = d?.thumbnailOverlays?.find((o) => o.thumbnailOverlayResumePlaybackRenderer)?.thumbnailOverlayResumePlaybackRenderer.percentDurationWatched;
      return pct >= min ? d.videoId : null;
    }).filter(Boolean),
    wlRemove: async (ids) => {
      const cfg = (k) => globalThis.ytcfg?.get?.(k);
      const cookie = (name) => document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`))?.[1];
      const sapisid = cookie("SAPISID") ?? cookie("__Secure-3PAPISID");
      if (!sapisid || !cfg("INNERTUBE_CONTEXT") || !ids?.length) return false;
      const ts = Math.floor(Date.now() / 1000);
      const digest = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(`${ts} ${sapisid} ${location.origin}`));
      const hash = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
      const r = await fetch("/youtubei/v1/browse/edit_playlist?prettyPrint=false", {
        method: "POST",
        credentials: "include",
        headers: { "content-type": "application/json", authorization: `SAPISIDHASH ${ts}_${hash}`, "x-origin": location.origin, "x-goog-authuser": String(cfg("SESSION_INDEX") ?? 0) },
        body: JSON.stringify({ context: cfg("INNERTUBE_CONTEXT"), playlistId: "WL", actions: ids.map((id) => ({ action: "ACTION_REMOVE_VIDEO_BY_VIDEO_ID", removedVideoId: id })) }),
      });
      return r.ok && (await r.json())?.status === "STATUS_SUCCEEDED";
    },
    cue: () => { const p = player(); const id = p?.getVideoData?.().video_id; if (id) p.cueVideoById(id); return id ?? null; },
    details: () => {
      const p = player();
      const id = p?.getVideoData?.()?.video_id;
      let r = p?.getPlayerResponse?.();
      if (!r?.videoDetails && globalThis.ytInitialPlayerResponse?.videoDetails?.videoId === id) r = globalThis.ytInitialPlayerResponse;
      if (!r?.videoDetails) return null;
      const d = r.videoDetails;
      const m = r.microformat?.playerMicroformatRenderer ?? {};
      const sec = (x) => Number(x) / 1000;
      const text = (x) => x?.simpleText ?? x?.runs?.map((run) => run.text).join("") ?? "";
      const placements = (r.adPlacements ?? []).map((a) => a.adPlacementRenderer?.config?.adPlacementConfig).filter(Boolean);
      return {
        id: d.videoId, title: d.title, author: d.author, handle: String(m.ownerProfileUrl ?? "").match(/\/(@[^/?#]+)/)?.[1] ?? "", channelId: d.channelId, length: Number(d.lengthSeconds), views: Number(m.viewCount ?? d.viewCount), published: m.publishDate ?? null, category: m.category ?? null, keywords: d.keywords ?? [], live: Boolean(d.isLiveContent),
        captions: (r.captions?.playerCaptionsTracklistRenderer?.captionTracks ?? []).map((t) => t.languageCode + (t.kind === "asr" ? " (auto)" : "")),
        storyboard: r.storyboards?.playerStoryboardSpecRenderer?.spec ?? null,
        heat: ((globalThis.ytInitialData?.frameworkUpdates?.entityBatchUpdate?.mutations ?? []).map((m) => m.payload?.macroMarkersListEntity).find((e) => e?.externalVideoId === d.videoId && e.markersList?.markerType === "MARKER_TYPE_HEATMAP")?.markersList.markers ?? []).map((m) => [Number(m.startMillis) / 1000, Number(m.intensityScoreNormalized) || 0]),
        preroll: placements.some((c) => c.kind === "AD_PLACEMENT_KIND_START"),
        adBreaks: placements.filter((c) => c.kind === "AD_PLACEMENT_KIND_MILLISECONDS").map((c) => sec(c.adTimeOffset?.offsetStartMilliseconds)).filter((x) => Number.isFinite(x) && x > 0),
        endscreen: (r.endscreen?.endscreenRenderer?.elements ?? []).map((e) => e.endscreenElementRenderer).filter(Boolean).map((e) => ({ style: e.style, title: text(e.title), start: sec(e.startMs), end: sec(e.endMs), url: e.endpoint?.commandMetadata?.webCommandMetadata?.url ?? "" })),
        cards: (r.cards?.cardCollectionRenderer?.cards ?? []).map((c) => c.cardRenderer).filter(Boolean).map((c) => ({ t: sec(c.cueRanges?.[0]?.startCardActiveMs ?? 0), text: text(c.teaser?.simpleCardTeaserRenderer?.message) })),
      };
    },
    captionStyle: (opts) => {
      const p = player();
      if (!p?.setOption) return null;
      try { p.loadModule?.("captions"); for (const [k, v] of Object.entries(opts)) p.setOption("captions", k, v); return true; } catch (err) { return String(err); }
    },
  };
  document.addEventListener("ytx:call", (e) => {
    const { id, method, args } = JSON.parse(e.detail);
    const reply = (result) => document.dispatchEvent(new CustomEvent("ytx:reply", { detail: JSON.stringify({ id, result }) }));
    let result;
    try { result = api[method]?.(...args) ?? null; } catch (err) { result = { error: String(err) }; }
    if (result instanceof Promise) result.then((r) => reply(r ?? null), (err) => reply({ error: String(err) }));
    else reply(result);
  });
})();
