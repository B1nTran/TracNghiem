/* ==========================================================================
   Lightweight UX Runtime (Mobile-First, Zero Overhead on Touch Devices)
   - Lite Mode persistence & sync (tin12_lite)
   - Subtle desktop-only pointer spotlight (.ux-glow-card)
   ========================================================================== */
(() => {
  const LITE_KEY = "tin12_lite";
  const isLiteMode = () => document.documentElement.classList.contains("lite-mode");

  function syncLiteButtons() {
    const on = isLiteMode();
    document.querySelectorAll("[data-lite-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(on));
      btn.title = on ? "Đang bật Chế độ nhẹ (bấm để tắt)" : "Tối ưu cho điện thoại yếu";
    });
  }

  function applyLiteMode(on) {
    document.documentElement.classList.toggle("lite-mode", Boolean(on));
    try {
      localStorage.setItem(LITE_KEY, on ? "1" : "0");
    } catch {}
    syncLiteButtons();
  }

  // Hydrate saved Lite Mode immediately
  try {
    if (localStorage.getItem(LITE_KEY) === "1") {
      document.documentElement.classList.add("lite-mode");
    }
  } catch {}

  window.__uxLite = {
    isOn: isLiteMode,
    toggle: () => applyLiteMode(!isLiteMode()),
    sync: syncLiteButtons
  };

  // Subtle desktop-only spotlight tracking (skipped completely on touch / small screens / lite mode)
  const canHover = () =>
    !isLiteMode() &&
    window.innerWidth > 768 &&
    window.matchMedia &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let rafPending = false;
  let lastEvent = null;

  document.addEventListener(
    "pointermove",
    (e) => {
      if (!canHover()) return;
      lastEvent = e;
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        const ev = lastEvent;
        if (!ev) return;
        const card = ev.target?.closest?.(".ux-glow-card");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${ev.clientX - rect.left}px`);
        card.style.setProperty("--my", `${ev.clientY - rect.top}px`);
      });
    },
    { passive: true }
  );

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", syncLiteButtons);
  } else {
    syncLiteButtons();
  }
})();
