(() => {
  const clampSpeed = (v) => Math.min(16, Math.max(0.07, Math.round(v * 100) / 100));
  const KEY_NAMES = { ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→", Space: "Space", Enter: "↩", Backspace: "⌫", Backquote: "`", Minus: "-", Equal: "=", BracketLeft: "[", BracketRight: "]", Semicolon: ";", Quote: "'", Comma: ",", Period: ".", Slash: "/", Backslash: "\\" };
  const comboOf = (e) => {
    if (["Control", "Alt", "Shift", "Meta"].includes(e.key)) return null;
    const mods = [e.ctrlKey && "Ctrl", e.altKey && "Alt", e.shiftKey && "Shift"].filter(Boolean);
    const fkey = /^F\d{1,2}$/.test(e.code);
    if (!mods.length && !fkey) return null;
    return [...mods, e.code].join("+");
  };
  const comboLabel = (combo) => (combo ?? "").split("+").map((part) => ({ Ctrl: "⌃", Alt: "⌥", Shift: "⇧" })[part] ?? KEY_NAMES[part] ?? part.replace(/^(Key|Digit)/, "")).join("");
  const device = (() => {
    const platform = navigator.platform || "";
    if (/iPhone|iPod/.test(platform)) return "iphone";
    if (/iPad/.test(platform) || (platform === "MacIntel" && navigator.maxTouchPoints > 1)) return "ipad";
    return "mac";
  })();
  const NO_PHONE = { not: ["iphone"] };
  const row = (key, type, def, extra = {}) => ({ key, type, def, ...extra });
  const sw = (key, def = false, extra) => row(key, "switch", def, extra);
  const QUALITIES = ["hd2160", "hd1440", "hd1080", "hd720", "large", "medium", "small", "tiny"];
  const QUALITY_LABELS = { hd2160: "2160p (4K)", hd1440: "1440p", hd1080: "1080p", hd720: "720p", large: "480p", medium: "360p", small: "240p", tiny: "144p" };
  const quality = (key, def, extra) => row(key, "select", def, { options: QUALITIES, labels: QUALITY_LABELS, ...extra });
  const SIZES = ["320x180", "400x225", "480x270", "640x360"];

  const ACTIONS = ["speedDown", "speedUp", "speedReset", "seekBack", "seekForward", "frameBack", "frameForward", "audio", "loop", "loopAB", "chapterPrev", "chapterNext", "undoSkip", "sleepTimer", "stop", "cinema", "miniPlayer", "pip", "flip", "rotate", "fillCrop", "filters", "cards", "screenshot", "copyLink", "copyTranscript", "reversePlaylist", "setIntro", "thumbnail", "chapters", "settings"];
  const NEEDS = { setIntro: "channelSkips", thumbnail: "thumbViewer", chapters: "chapterMaker" };
  const TOOLBAR = {
    iphone: ["speedDown", "speedReset", "speedUp", "audio", "loop", "sleepTimer"],
    ipad: ["speedDown", "speedReset", "speedUp", "audio", "loop", "pip", "screenshot", "settings"],
    mac: ["speedDown", "speedReset", "speedUp", "loop", "pip", "screenshot", "settings"],
  };
  const actionsFor = (s) => ACTIONS.filter((id) => !NEEDS[id] || s[NEEDS[id]]);
  const CAP_COLORS = { white: "#fff", yellow: "#ff0", green: "#0f0", cyan: "#0ff", blue: "#00f", magenta: "#f0f", red: "#f00", black: "#080808" };
  const CAP_EDGES = { none: 0, shadow: 4, raised: 1, depressed: 2, outline: 3 };
  const AI_WORDS = "ai generated\nai-generated\nai video\nai videos\nai film\nai films\nai animation\nai animations\nai music\nai cover\nai covers\nai song\nai songs\nai art\nai short\nai shorts\nai slop\nmade with ai\n#ai\n#aivideo\n#aiart\n#aigenerated\n#aigeneratedvideo\nveo 3\nveo3\nveo 3.1\nsora 2\nsora ai\nopenai sora\nkling ai\nrunway gen\nrunway ml\npika labs\nluma dream\nluma ai\nhailuo\nmidjourney\nseedance\nsuno ai\nudio";
  const SB_CATEGORIES = { sponsor: "skip", selfpromo: "skip", interaction: "skip", intro: "mark", outro: "mark", preview: "off", music_offtopic: "off", filler: "off" };
  const LANGS = "ab aa af ak sq am ar hy as ay az bn ba eu be bho bs br bg my ca ceb zh-Hans zh-Hant co hr cs da dv nl dz en eo et ee fo fj fil fi fr gaa gl lg ka de el gn gu ht ha haw iw hi hmn hu is ig id iu ga it ja jv kl kn kk kha km rw ko kri ku ky lo la lv ln lt lua luo lb mk mg ms ml mt gv mi mr mn mfe ne new nso no ny oc or om os pam ps fa pl pt pt-PT pa qu ro rn ru sm sg sa gd sr crs sn sd si sk sl so st es su sw ss sv tg ta tt te th bo ti to ts tn tum tr tk uk ur ug uz ve vi war cy fy wo xh yi yo zu".split(" ");
  const langNames = () => { try { const names = new Intl.DisplayNames([navigator.language], { type: "language" }); return Object.fromEntries(LANGS.map((code) => [code, names.of(code)])); } catch { return {}; } };
  const LANG_NAMES = langNames();
  const RELOAD = new Set(["qualityAuto", "qualityVideo", "qualityPlaylist", "qualityFullscreen", "qualityFsVideo", "qualityFsPlaylist", "qualityRevert", "codecStandardFps", "codecAvc", "autoTheater", "shortsAutoNext"]);

  const SCHEMA = [
    { id: "playback", rows: [
      row("speedDefault", "choice", 1, { options: [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3], labels: Object.fromEntries([0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.5, 3].map((n) => [n, `${n}×`])), custom: { min: 0.07, max: 16, step: 0.05, from: (v) => v, to: (n) => clampSpeed(n) } }),
      sw("speedOverride"),
      row("speedStep", "select", 0.1, { options: [0.05, 0.1, 0.25, 0.5], actions: ["speedDown", "speedUp", "speedReset"] }),
      sw("speedWheel", false, { ...NO_PHONE }),
      sw("wheelReverse", false, { ...NO_PHONE }),
      row("seekStep", "select", 10, { options: [5, 10, 15, 30, 60], labels: { 5: "5 s", 10: "10 s", 15: "15 s", 30: "30 s", 60: "60 s" }, actions: ["seekBack", "seekForward", "frameBack", "frameForward"] }),
      sw("timeRemaining", false, { ...NO_PHONE }),
      row("whenAway", "select", device === "mac" ? "play" : "audio", { options: device === "mac" ? ["play", "audio", "saver", "pause"] : ["audio", "pause"], prefix: device === "mac" ? "wa_" : "wai_", youtube: device === "mac" ? "play" : "pause" }),
      sw("resumePositions", true),
    ] },
    { id: "quality", rows: [
      sw("qualityAuto"),
      quality("qualityVideo", "hd1080", { parent: "qualityAuto" }),
      quality("qualityPlaylist", "hd720", { parent: "qualityAuto" }),
      sw("qualityFullscreen", false, { parent: "qualityAuto", ...NO_PHONE }),
      quality("qualityFsVideo", "hd1440", { parent: "qualityFullscreen", ...NO_PHONE }),
      quality("qualityFsPlaylist", "hd1440", { parent: "qualityFullscreen", ...NO_PHONE }),
      sw("qualityRevert", false, { parent: "qualityFullscreen", ...NO_PHONE }),
      sw("codecStandardFps"),
      sw("codecAvc"),
      sw("audioMode", false, { actions: ["audio"] }),
    ] },
    { id: "shorts", rows: [
      sw("hideShorts"), sw("shortsAsVideos"), sw("shortsNoLoop", true), sw("shortsHideSound"), sw("shortsAutoNext", false, { ...NO_PHONE }), sw("shortsComments", false, { ...NO_PHONE }), sw("shortsCaptions", false, { ...NO_PHONE }),
      row("shortsSpeed", "select", "same", { options: ["same", "1", "1.25", "1.5", "1.75", "2"], labels: { 1: "1×", 1.25: "1.25×", 1.5: "1.5×", 1.75: "1.75×", 2: "2×" } }),
    ] },
    { id: "cleanup", rows: [
      sw("hideRelated", false, { head: "ch_under" }), sw("hideComments"), sw("hideChat"),
      sw("hideEndScreens", false, { head: "ch_player" }), sw("hideEndWall"), sw("hideCards"), sw("hideMoreVideos"),
      sw("hideNotifications", false, { head: "ch_bars" }), sw("hideCreate", false, { ...NO_PHONE }), sw("hideVoiceSearch"), sw("hideGuide"),
      sw("hideNavExplore", false, { ...NO_PHONE }), sw("hideNavYou", false, { ...NO_PHONE }), sw("hideNavMore", false, { ...NO_PHONE }), sw("hideAppPromo", true, { not: ["mac"] }),
      sw("hideHomeFeed", false, { head: "ch_lists" }), sw("hideThumbnails"), sw("hideViews"), sw("hideChips"), sw("hidePlayables", true), sw("hideAi"),
      row("gridColumns", "select", "auto", { options: ["auto", 3, 4, 5, 6], labels: { 3: "3", 4: "4", 5: "5", 6: "6" }, ...NO_PHONE }),
      row("feedLayout", "select", "standard", { options: ["standard", "list", "grid"], prefix: "fl_", not: ["mac", "ipad"] }),
    ] },
    { id: "feeds", rows: [
      row("homeRedirect", "select", "none", { options: ["none", "subscriptions", "watchlater", "history"] }),
      sw("hideWatched"),
      sw("hideLive"),
      sw("hideMixes"),
      row("blockedChannels", "textarea", ""),
      row("blockedKeywords", "textarea", ""),
      row("hideShorterThan", "select", 0, { options: [0, 1, 2, 5, 10, 20], labels: { 0: "Off", 1: "1 min", 2: "2 min", 5: "5 min", 10: "10 min", 20: "20 min" } }),
      row("hideLongerThan", "select", 0, { options: [0, 30, 60, 120, 240], labels: { 0: "Off", 30: "30 min", 60: "1 h", 120: "2 h", 240: "4 h" } }),
      sw("fixCaps"),
      sw("fullTitles"),
      sw("thumbFrames", false, { ...NO_PHONE }),
      sw("hidePosts"),
      sw("hideSearchShelves"),
      row("feedPreviews", "select", "off", { options: ["allow", "sound", "muted", "off"], prefix: "pv_", youtube: "allow" }),
    ] },
    { id: "ads", rows: [
      sw("hidePromoted"),
      sw("adSkip"),
      row("adAllowChannels", "textarea", "", { parent: "adSkip" }),
      sw("sbEnabled", false, { origins: ["https://sponsor.ajay.app/*"], link: "https://sponsor.ajay.app/", actions: ["undoSkip"] }),
      ...Object.entries(SB_CATEGORIES).map(([cat, def]) => row("sb_" + cat, "select", def, { options: ["skip", "mute", "mark", "off"], prefix: "sbo_", parent: "sbEnabled" })),
      sw("sbNotify", true, { parent: "sbEnabled" }),
      row("sbWhitelist", "textarea", "", { parent: "sbEnabled" }),
    ] },
    { id: "player", rows: [
      sw("miniPlayer", device === "mac", { ...NO_PHONE, actions: ["miniPlayer"] }),
      row("miniSize", "choice", "320x180", { options: SIZES, prefix: "z_", custom: { min: 200, max: 1200, step: 10, from: (v) => Number(v.split("x")[0]), to: (w) => `${w}x${Math.round(w * 9 / 16)}` }, parent: "miniPlayer", ...NO_PHONE }),
      row("miniPosition", "select", "tl", { options: ["tl", "tr", "bl", "br"], parent: "miniPlayer", ...NO_PHONE }),
      sw("autoTheater", false, { ...NO_PHONE }),
      sw("controlsAlwaysVisible", false, { ...NO_PHONE }),
      sw("tabFullscreen", false, { ...NO_PHONE }),
      sw("hideOverlays"),
      sw("hideAmbient", false, { ...NO_PHONE }),
      row("screenshotTo", "select", "file", { options: ["file", "clipboard"], actions: ["screenshot"] }),
    ] },
    { id: "toolbar", rows: [
      sw("showToolbar", true),
      row("controlsPlacement", "select", device === "mac" ? "player" : "below", { options: ["player", "below", "both"], parent: "showToolbar", ...NO_PHONE }),
      sw("toolbarLabels", device !== "iphone", { parent: "controlsPlacement", when: "below,both" }),
      row("controls", "set", TOOLBAR[device], { options: ACTIONS, prefix: "a_", parent: "showToolbar", label: (s) => (s.controlsPlacement === "both" ? "s_controlsPlayer" : "s_controls") }),
      row("controlsBelow", "set", ["speedDown", "speedReset", "speedUp", "loop", "audio", "sleepTimer", "pip", "screenshot"], { options: ACTIONS, prefix: "a_", parent: "controlsPlacement", when: "both", ...NO_PHONE }),
      row("menuSide", "select", "auto", { options: ["auto", "above", "below"], prefix: "ms_", parent: "controlsPlacement", when: "below,both", ...NO_PHONE }),
    ] },
    { id: "autoplay", rows: [
      sw("autoplayOff", true),
      sw("autoplayBlockBackground", true),
      sw("autoplayBlockForeground", false, { parent: "autoplayBlockBackground" }),
      sw("autoplayAllowPlaylists", true, { parent: "autoplayBlockBackground" }),
      sw("pauseOtherTabs", true),
    ] },
    { id: "volume", rows: [
      sw("startUnmuted", device !== "mac", { not: ["mac"] }),
      sw("volumeDefaultOn", false, { ...NO_PHONE }),
      row("volumeDefault", "range", 50, { min: 0, max: 100, step: 1, parent: "volumeDefaultOn", ...NO_PHONE }),
      sw("volumeWheel", false, { ...NO_PHONE }),
      row("volumeStep", "select", 5, { options: [1, 2, 5, 10], parent: "volumeWheel", ...NO_PHONE }),
    ] },
    { id: "page", rows: [
      sw("autoDescription", false, { ...NO_PHONE }),
      sw("autoTranscript", false, { ...NO_PHONE }),
      sw("autoAsk", false, { ...NO_PHONE }),
      sw("emailCopy", false, { ...NO_PHONE }),
      sw("linksNewTab"),
      sw("noTranslate"),
      sw("stripTracking", true),
      sw("rydEnabled", false, { origins: ["https://returnyoutubedislikeapi.com/*"], link: "https://returnyoutubedislike.com/" }),
      sw("rydBar", true, { parent: "rydEnabled" }),
      sw("dismissContinue", true),
      row("commentsSort", "select", "default", { options: ["default", "newest"], ...NO_PHONE }),
      sw("hideActionButtons"),
      row("blockedCommentWords", "textarea", ""),
    ] },
    { id: "theme", rows: [
      row("theme", "select", "system", { options: ["system", "light", "dark", "amoled", "accent"] }),
      row("accent", "color", "#ff375f", { parent: "theme", when: "accent" }),
      row("cinemaDim", "range", 85, { min: 50, max: 100, step: 5, actions: ["cinema"] }),
      sw("grayscale"),
      sw("customCssOn"),
      row("customCss", "textarea", "", { parent: "customCssOn" }),
    ] },
    { id: "power", rows: [
      sw("findPanels", false, { ...NO_PHONE }),
      sw("loopExtras"),
      sw("wlAutoRemove", false, { ...NO_PHONE }),
      sw("wlRemoveWatched", false, { ...NO_PHONE }),
      sw("channelVideosTab", false, { ...NO_PHONE }),
      sw("commentsBeside", false, { ...NO_PHONE }),
      sw("commentTime", false, { ...NO_PHONE }),
      row("chatTidy", "set", [], { options: ["avatars", "badges", "emojiOnly", "liveMode"], prefix: "ct_", ...NO_PHONE }),
      row("chatFilter", "select", "all", { options: ["all", "members", "paid"], prefix: "cf_", ...NO_PHONE }),
      row("channelSkips", "textarea", "", { actions: ["setIntro"] }),
      sw("thumbViewer", false, { actions: ["thumbnail"] }),
      sw("exactStats", false, { ...NO_PHONE }),
      sw("searchFade", false, { ...NO_PHONE }),
      sw("timestampPreview", false, { ...NO_PHONE }),
      sw("hideAiVideos"),
      row("aiKeywords", "textarea", AI_WORDS, { parent: "hideAiVideos" }),
    ] },
    { id: "creator", rows: [
      sw("factsPanel"),
      sw("velocityBadge", false, { ...NO_PHONE }),
      sw("adBreakMarks"),
      sw("chapterMaker", false, { actions: ["chapters"] }),
      sw("commentTriage", false, { ...NO_PHONE }),
      row("savedReplies", "textarea", "", { ...NO_PHONE }),
      sw("channelTracker", false, { ...NO_PHONE }),
      row("trackedChannels", "textarea", "", { parent: "channelTracker", ...NO_PHONE }),
      sw("thumbTest", false, { ...NO_PHONE }),
    ] },
    { id: "access", rows: [
      sw("captionsAuto"),
      row("captionsLang", "dropdown", "auto", { parent: "captionsAuto", options: ["auto", ...LANGS.sort((a, b) => (LANG_NAMES[a] ?? a).localeCompare(LANG_NAMES[b] ?? b))], labels: LANG_NAMES }),
      sw("previewCaptionsOff", false, { ...NO_PHONE }),
      sw("captionStyle"),
      row("captionSize", "select", 0, { options: [-2, -1, 0, 1, 2, 3, 4], labels: { "-2": "50%", "-1": "75%", 0: "100%", 1: "150%", 2: "200%", 3: "300%", 4: "400%" }, parent: "captionStyle" }),
      row("captionColor", "select", "white", { options: Object.keys(CAP_COLORS), prefix: "cc_", parent: "captionStyle" }),
      row("captionBg", "select", "black", { options: Object.keys(CAP_COLORS), prefix: "cc_", parent: "captionStyle" }),
      row("captionBgOpacity", "select", 0.75, { options: [0, 0.25, 0.5, 0.75, 1], labels: { 0: "0%", 0.25: "25%", 0.5: "50%", 0.75: "75%", 1: "100%" }, parent: "captionStyle" }),
      row("captionEdge", "select", "none", { options: Object.keys(CAP_EDGES), prefix: "ce_", parent: "captionStyle" }),
      row("captionPosition", "select", "default", { options: ["default", "raised", "center"], prefix: "cp_", parent: "captionStyle" }),
    ] },
    { id: "shortcuts", rows: [row("shortcuts", "shortcuts", {}, { ...NO_PHONE, recommended: { speedDown: "Alt+Minus", speedUp: "Alt+Equal", speedReset: "Alt+Digit0", seekBack: "Alt+ArrowLeft", seekForward: "Alt+ArrowRight", frameBack: "Alt+Comma", frameForward: "Alt+Period", loop: "Alt+KeyL", loopAB: "Alt+KeyB", chapterPrev: "Alt+BracketLeft", chapterNext: "Alt+BracketRight", cinema: "Alt+KeyC", miniPlayer: "Alt+KeyM", pip: "Alt+KeyP", audio: "Alt+KeyA", screenshot: "Alt+KeyS", sleepTimer: "Alt+KeyZ", copyLink: "Alt+Shift+KeyC", undoSkip: "Alt+Backspace" } })] },
    { id: "advanced", rows: [row("presets", "presets", null, { head: "ah_presets" }), row("backup", "backup", null, { head: "ah_backup" }), row("resetAll", "reset", null, { head: "ah_reset" }), row("help", "help", null, { head: "ah_help" }), sw("debug")] },
  ];
  const ORDER = ["toolbar", "playback", "page", "autoplay", "cleanup", "shorts", "feeds", "player", "access", "volume", "theme", "quality", "shortcuts", "ads", "power", "creator", "advanced"];
  SCHEMA.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));

  const DEFAULTS = Object.fromEntries(SCHEMA.flatMap((g) => g.rows).map((r) => [r.key, r.def]));
  Object.assign(DEFAULTS, {
    enabled: true,
    filters: { brightness: 100, contrast: 100, saturate: 100, grayscale: 0, sepia: 0, hue: 0, invert: 0, blur: 0 },
    filtersOn: false,
    loop: false,
    cinema: false,
  });

  const PRESETS = {
    recommended: { hideShorts: true, hideChips: true, hideNotifications: true, hideEndWall: true, hideMoreVideos: true, shortsHideSound: true, controlsPlacement: "both", controlsBelow: ["speedDown", "speedReset", "speedUp", "loop", "loopAB", "audio", "sleepTimer", "pip", "screenshot", "copyLink"], ...(device === "iphone" ? { feedLayout: "list" } : {}) },
    focus: { hideShorts: true, hideHomeFeed: true, hideRelated: true, hideComments: true, hideEndScreens: true, hideEndWall: true, hideMoreVideos: true, hideChips: true, hideNotifications: true },
    saver: { feedPreviews: "off", qualityAuto: true, qualityVideo: "large", qualityPlaylist: "large", autoplayOff: true, autoplayBlockBackground: true, ...(device === "mac" ? { whenAway: "saver" } : {}) },
  };
  const ROWS = SCHEMA.flatMap((g) => g.rows).filter((r) => r.def !== null);
  const neutral = (r) => r.youtube ?? (r.type === "switch" ? false : r.type === "set" ? [] : r.type === "shortcuts" ? {} : r.type === "text" || r.type === "textarea" ? "" : r.def);
  // note: a preset is a full settings object, so applying one is a single write; Focus and Data saver keep everything else as it is, Recommended and Plain start from the defaults
  const presetFor = (id, current) => (id === "recommended" ? recommended() : id === "plain" ? { ...DEFAULTS, ...Object.fromEntries(ROWS.map((r) => [r.key, neutral(r)])), showToolbar: false } : { ...current, ...PRESETS[id] });
  const presetChanges = (id, current) => { const next = merge(presetFor(id, current)); const now = merge(current); return ROWS.filter((r) => JSON.stringify(next[r.key]) !== JSON.stringify(now[r.key])).length; };
  const applyPreset = async (id) => browser.storage.local.set({ settings: presetFor(id, await load()) });
  const recommended = () => ({ ...DEFAULTS, ...Object.fromEntries(SCHEMA.flatMap((g) => g.rows).filter((r) => r.key in DEFAULTS).map((r) => [r.key, r.recommended ?? PRESETS.recommended[r.key] ?? DEFAULTS[r.key]])) });
  const formatTime = (sec) => {
    sec = Math.max(0, Math.round(sec));
    const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s2 = sec % 60;
    return (h ? `${h}:${String(m).padStart(2, "0")}` : String(m)) + ":" + String(s2).padStart(2, "0");
  };
  const listOf = (text) => String(text ?? "").split("\n").map((l) => l.trim().toLowerCase()).filter(Boolean);
  const matchList = (text, list) => {
    const hay = String(text ?? "").toLowerCase();
    return list.some((needle) => (needle.startsWith("@") ? hay.includes(needle) || hay.replace(/[\s._-]/g, "") === needle.slice(1).replace(/[._-]/g, "") : hay.includes(needle)));
  };
  const chapterStarts = (widths, duration) => {
    const total = widths.reduce((a, b) => a + b, 0);
    if (!total || !duration || widths.length < 2) return [];
    let acc = 0;
    return widths.map((w) => { const start = (acc / total) * duration; acc += w; return start; });
  };
  const sbPrefix = async (videoId) => {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(videoId));
    return [...new Uint8Array(buf)].slice(0, 2).map((b) => b.toString(16).padStart(2, "0")).join("");
  };
  const videoIdFrom = (url) => { try { const u = new URL(url); return u.searchParams.get("v") ?? u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]{11})/)?.[1] ?? null; } catch { return null; } };
  const parseDuration = (text) => { const parts = String(text ?? "").trim().split(":").map(Number); return parts.length && parts.every(Number.isFinite) ? parts.reduce((a, b) => a * 60 + b, 0) : NaN; };
  const titleCase = (text) => text.replace(/\S+/g, (w) => (/[A-Z]/.test(w) && w.length > 1 && w === w.toUpperCase() ? w[0] + w.slice(1).toLowerCase() : w));
  const mostlyCaps = (text) => { const letters = text.replace(/[^A-Za-z]/g, ""); return letters.length >= 8 && letters.replace(/[^A-Z]/g, "").length / letters.length > 0.6; };
  const escapeRe = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const aiPatterns = (text) => listOf(text).map((w) => new RegExp("(^|[^\\p{L}\\p{N}])" + escapeRe(w) + "(?![\\p{L}\\p{N}])", "iu"));
  const aiMatch = (text, patterns) => patterns.some((re) => re.test(String(text ?? "")));
  const parseCount = (text) => { const m = String(text ?? "").replace(/,/g, "").match(/([\d.]+)\s*([KMB])?/i); return m ? Math.round(Number(m[1]) * ({ K: 1e3, M: 1e6, B: 1e9 }[m[2]?.toUpperCase()] ?? 1)) : NaN; };
  const parseSkips = (text) => listOf(text).map((line) => {
    const parts = line.split(/[\s,|]+/).filter(Boolean);
    const nums = [];
    while (parts.length > 1 && nums.length < 2 && /^\d+(:\d+)*$/.test(parts.at(-1))) nums.unshift(parseDuration(parts.pop()));
    return { match: parts.join(" "), start: nums[0] ?? 0, end: nums[1] ?? 0 };
  }).filter((x) => x.match && (x.start || x.end));
  const storyboardTile = (spec, t, duration, level = 2) => {
    const [base, ...levels] = String(spec ?? "").split("|");
    if (!base || !levels.length) return null;
    const L = Math.min(level, levels.length - 1);
    const [w, h, count, rows, cols, interval, name, sig] = levels[L].split("#");
    const ms = Number(interval) || (Number(count) && duration ? (duration * 1000) / Number(count) : 0);
    if (!ms || !Number(rows) || !Number(cols)) return null;
    const frame = Math.max(0, Math.min(Number(count) - 1, Math.floor((t * 1000) / ms)));
    const per = Number(rows) * Number(cols);
    const idx = frame % per;
    const url = base.replace("$L", String(L)).replace("$N", name.replace("$M", String(Math.floor(frame / per)))) + "&sigh=" + sig;
    return { url, x: (idx % Number(cols)) * Number(w), y: Math.floor(idx / Number(cols)) * Number(h), w: Number(w), h: Number(h) };
  };
  const heatPath = (d, duration) => {
    const nums = (String(d ?? "").match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
    const pts = [];
    for (let i = 0; i + 1 < nums.length; i += 2) pts.push({ t: (nums[i] / 1000) * duration, v: 100 - nums[i + 1] });
    return pts;
  };
  const heatPeaks = (pts, n = 5) => {
    const peaks = pts.filter((p, i) => p.v > 0 && (i === 0 || p.v > pts[i - 1].v) && (i === pts.length - 1 || p.v >= pts[i + 1].v)).sort((a, b) => b.v - a.v);
    const out = [];
    const span = pts.length ? pts.at(-1).t - pts[0].t : 0;
    for (const p of peaks) { if (out.length >= n) break; if (out.every((o) => Math.abs(o.t - p.t) > span * 0.03)) out.push(p); }
    return out.sort((a, b) => b.v - a.v);
  };
  const awayFlags = (w) => ({ pauseOnBlur: w === "pause", backgroundPlay: device !== "mac" && w !== "pause", audioOnBlur: w === "audio" || w === "saver", audioOnBlurQuality: w === "saver" });
  Object.assign(DEFAULTS, awayFlags(DEFAULTS.whenAway));
  // note: Data saver is Mac only. On iPhone and iPad a forced quality change stalls the sound in the background, and YouTube ignores a smaller player size there (device tests 2026-12-01); revisit if either changes
  const merge = (stored) => { const s = { ...DEFAULTS, ...stored }; if (device !== "mac" && s.whenAway === "saver") s.whenAway = "audio"; return { ...s, ...awayFlags(s.whenAway) }; };
  const load = async () => merge((await browser.storage.local.get("settings")).settings);
  const linked = (old, next) => {
    for (const [id, key] of Object.entries(NEEDS)) {
      if (typeof DEFAULTS[key] !== "boolean") continue;
      const listed = (s) => s.controls.includes(id) || s.controlsBelow.includes(id);
      if (next[key] && !old[key] && !listed(next)) next.controls = [...next.controls, id];
      if (listed(next) && !listed(old)) next[key] = true;
    }
    return next;
  };
  const save = async (patch) => {
    const old = await load();
    const settings = linked(old, { ...old, ...patch });
    await browser.storage.local.set({ settings });
    return settings;
  };
  const watch = (cb) => browser.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.settings) cb(merge(changes.settings.newValue));
  });

  const pickQuality = (wanted, available) => {
    const order = QUALITIES.slice(QUALITIES.indexOf(wanted));
    return order.find((q) => available.includes(q)) ?? available.find((q) => q !== "auto") ?? wanted;
  };

  globalThis.ytx = { neutral, presetFor, presetChanges, applyPreset, SCHEMA, DEFAULTS, ACTIONS, QUALITY_LABELS, merge, load, save, watch, clampSpeed, pickQuality, device, comboOf, comboLabel, PRESETS, SB_CATEGORIES, RELOAD, formatTime, listOf, matchList, chapterStarts, sbPrefix, videoIdFrom, parseDuration, titleCase, mostlyCaps, NEEDS, actionsFor, CAP_COLORS, CAP_EDGES, aiPatterns, aiMatch, parseCount, parseSkips, storyboardTile, heatPath, heatPeaks, reset: () => browser.storage.local.set({ settings: {} }), useRecommended: () => browser.storage.local.set({ settings: recommended() }) };
})();
