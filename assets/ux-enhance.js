/* ==========================================================================
   Lucian UX/UI Prompt Micro-Interaction Runtime
   - Cursor-tracking spotlight & border glow (.ux-glow-card)
   - Silky 3D tilt (.ux-tilt)
   - Subtle magnetic pull (.ux-magnetic)
   - Grid-beam hero layer auto-injection
   Zero external dependencies, event-delegated for SPA re-renders.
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

  const prefersReduced = () =>
    isLiteMode() ||
    (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const isTouch = () =>
    window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  // 1. Inject subtle Grid-Beam Hero layer if #arch-grid exists and beams aren't present
  function ensureBeams() {
    if (prefersReduced()) return;
    if (document.querySelector(".ux-beams")) return;
    const grid = document.getElementById("arch-grid");
    if (!grid) return;
    const beams = document.createElement("div");
    beams.className = "ux-beams";
    beams.setAttribute("aria-hidden", "true");
    beams.innerHTML =
      '<div class="ux-beam-h b1"></div>' +
      '<div class="ux-beam-h b2"></div>' +
      '<div class="ux-beam-v b3"></div>' +
      '<div class="ux-beam-v b4"></div>';
    grid.insertAdjacentElement("afterend", beams);
  }

  // 2. Delegated pointermove for spotlight glow + 3D tilt + magnetic pull
  let activeTiltEl = null;
  let activeMagEl = null;

  document.addEventListener(
    "pointermove",
    (e) => {
      if (prefersReduced() || isTouch()) return;

      // Spotlight + Glow-Border tracking
      const card = e.target.closest?.(".ux-glow-card");
      if (card) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);

        if (card.classList.contains("ux-tilt")) {
          const px = (x / Math.max(1, rect.width) - 0.5) * 2;
          const py = (y / Math.max(1, rect.height) - 0.5) * 2;
          const rx = (-py * 3.5).toFixed(2);
          const ry = (px * 4.2).toFixed(2);
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, -4px, 0)`;
          activeTiltEl = card;
        }
      } else if (activeTiltEl) {
        activeTiltEl.style.transform = "";
        activeTiltEl = null;
      }

      // Subtle magnetic button pull
      const mag = e.target.closest?.(".ux-magnetic");
      if (mag) {
        const rect = mag.getBoundingClientRect();
        const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 4;
        const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 3;
        mag.style.transform = `translate3d(${dx.toFixed(1)}px, ${(dy - 1).toFixed(1)}px, 0)`;
        activeMagEl = mag;
      } else if (activeMagEl) {
        activeMagEl.style.transform = "";
        activeMagEl = null;
      }
    },
    { passive: true }
  );

  document.addEventListener(
    "pointerleave",
    () => {
      if (activeTiltEl) {
        activeTiltEl.style.transform = "";
        activeTiltEl = null;
      }
      if (activeMagEl) {
        activeMagEl.style.transform = "";
        activeMagEl = null;
      }
    },
    { passive: true }
  );

  // Reset tilt when pointer leaves a specific card
  document.addEventListener(
    "pointerout",
    (e) => {
      const card = e.target.closest?.(".ux-tilt");
      if (card && !card.contains(e.relatedTarget)) {
        card.style.transform = "";
        if (activeTiltEl === card) activeTiltEl = null;
      }
      const mag = e.target.closest?.(".ux-magnetic");
      if (mag && !mag.contains(e.relatedTarget)) {
        mag.style.transform = "";
        if (activeMagEl === mag) activeMagEl = null;
      }
    },
    { passive: true }
  );

  function initUx() {
    ensureBeams();
    syncLiteButtons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initUx);
  } else {
    initUx();
  }
})();
