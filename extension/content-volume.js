(() => {
  const ytx = globalThis.ytx;
  const unmute = (v) => { ytx.ctx.call("unmute"); v.muted = false; };
  // note: Safari pauses a video that is unmuted without a touch, so the sound is only turned on from a tap; an automatic attempt left videos paused after a reload (device test 2026-12-01)
  const startUnmuted = (v) => {
    const until = Date.now() + 60000;
    const onTap = () => {
      if (!v.isConnected || !v.muted || Date.now() > until) return;
      if (v.paused) v.addEventListener("playing", () => { if (v.muted && Date.now() < until) unmute(v); }, { once: true });
      else unmute(v);
    };
    document.addEventListener("touchend", onTap, { capture: true, once: true });
  };
  ytx.register({
    id: "volume",
    apply(ctx, reason) {
      if (ctx.settings.enabled && ctx.video && reason === "video" && ctx.settings.volumeDefaultOn && !ctx.mobile) ctx.call("volume", ctx.settings.volumeDefault);
      if (ctx.settings.enabled && ctx.settings.startUnmuted && ytx.device !== "mac" && ctx.video && (reason === "video" || reason === "boot")) startUnmuted(ctx.video);
    },
  });
  ytx.actions.volumeBy = async (delta) => {
    const current = await ytx.ctx.call("volume");
    if (current == null) return;
    const next = Math.min(100, Math.max(0, current + delta));
    await ytx.ctx.call("volume", next);
    ytx.hud(`${next}%`);
  };
})();
