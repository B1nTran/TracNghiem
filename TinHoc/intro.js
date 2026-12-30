(() => {
  const MUTE_KEY = "hny2027_intro_mute_until";
  const STYLE_ID = "hny2027-intro-styles";

  const WISHES = [
    {
      lead: "An Khang – Thịnh Vượng – Vạn Sự Như Ý",
      body: "Chúc bạn và gia đình một năm mới 2027 dồi dào sức khỏe, ngập tràn niềm vui, bình an hạnh phúc và rực rỡ thành công trên mọi chặng đường!"
    },
    {
      lead: "Bứt Phá Mọi Giới Hạn – Chạm Đỉnh Vinh Quang",
      body: "Chúc năm 2027 mang đến thật nhiều may mắn, học tập thăng hoa, thi cử đỗ đạt rực rỡ và biến mọi ước mơ của bạn thành hiện thực!"
    },
    {
      lead: "Tấn Tài Tấn Lộc – Hạnh Phúc Đong Đầy",
      body: "Khép lại năm cũ với thật nhiều kỷ niệm đẹp, mở ra năm mới 2027 tràn ngập nụ cười, năng lượng tích cực và những điều tuyệt vời nhất!"
    },
    {
      lead: "Mã Đáo Thành Công – Vững Bước Tương Lai",
      body: "Chúc mỗi ngày trong năm 2027 đều là một ngày thật đáng nhớ, mọi dự định đều hanh thông, bạn bè gắn kết và gia đình luôn sum vầy ấm áp!"
    }
  ];

  // Luxury New Year firework color palettes (HSL hue ranges & hex accents)
  const PALETTES = [
    ["#fff6d6", "#fde047", "#f59e0b", "#fb923c"], // Royal Champagne Gold
    ["#fff1f2", "#fb7185", "#f43f5e", "#fda4af"], // Ruby Blossom Rose
    ["#ecfeff", "#38f9ff", "#38bdf8", "#818cf8"], // Electric Aurora Cyan
    ["#faf5ff", "#e879f9", "#c084fc", "#f472b6"], // Imperial Amethyst
    ["#fefce8", "#fde68a", "#fb7185", "#38bdf8"], // Grand Gala Multicolor
    ["#ecfdf5", "#34d399", "#2dd4bf", "#fde047"]  // Emerald Starlight
  ];

  let overlayEl = null;
  let rafId = null;
  let onResizeRef = null;
  let onKeyRef = null;
  let launchFnRef = null;
  let finaleFnRef = null;
  let prevBodyOverflow = "";
  let wishIndex = 0;

  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      @keyframes hny2027FadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes hny2027RiseIn {
        from { opacity: 0; transform: translateY(22px) scale(0.96); filter: blur(6px); }
        to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
      }
      @keyframes hny2027YearPop {
        0% { opacity: 0; transform: scale(0.76) translateY(16px); filter: blur(10px); }
        65% { opacity: 1; transform: scale(1.03) translateY(-2px); filter: blur(0); }
        100% { opacity: 1; transform: scale(1) translateY(0); filter: blur(0); }
      }
      @keyframes hny2027GoldSweep {
        0%   { background-position: 100% 0, 0% 50%; }
        15%  { background-position: 90% 0, 30% 50%; }
        65%  { background-position: 8% 0, 130% 50%; }
        78%  { background-position: 0% 0, 156% 50%; }
        100% { background-position: 0% 0, 200% 50%; }
      }
      @keyframes hny2027AuraPulse {
        0%, 100% { opacity: 0.55; transform: translate(-50%, -50%) scale(0.96); }
        50% { opacity: 0.92; transform: translate(-50%, -50%) scale(1.08); }
      }
      @keyframes hny2027FloatSlow {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-4px); }
      }
      @keyframes hny2027WishSwap {
        from { opacity: 0; transform: translateY(6px); }
        to { opacity: 1; transform: translateY(0); }
      }

      #hny2027-intro {
        position: fixed;
        inset: 0;
        z-index: 90;
        width: 100%;
        height: 100dvh;
        overflow: hidden;
        background: radial-gradient(ellipse 110% 80% at 50% 100%, #1d1132 0%, #0a0b1e 48%, #03040a 100%);
        color: #f8fafc;
        font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        animation: hny2027FadeIn 0.45s ease-out both;
        transition: opacity 0.4s ease, filter 0.4s ease, transform 0.4s ease;
        user-select: none;
        -webkit-user-select: none;
      }

      #hny2027-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        display: block;
        cursor: crosshair;
      }

      .hny2027-topbar {
        position: relative;
        z-index: 3;
        width: 100%;
        max-width: 1120px;
        margin: 0 auto;
        padding: 14px 16px 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        pointer-events: none;
      }

      .hny2027-topbar-group {
        display: flex;
        align-items: center;
        gap: 8px;
        pointer-events: auto;
      }

      .hny2027-chip {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 6px 13px;
        border-radius: 9999px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: #fde68a;
        background: rgba(251, 191, 36, 0.1);
        border: 1px solid rgba(253, 224, 71, 0.28);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      }

      .hny2027-dot {
        width: 7px;
        height: 7px;
        border-radius: 9999px;
        background: #fbbf24;
        box-shadow: 0 0 10px #fbbf24, 0 0 18px rgba(251, 191, 36, 0.8);
      }

      .hny2027-ghost-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 7px 14px;
        border-radius: 9999px;
        font-size: 12px;
        font-weight: 600;
        color: rgba(241, 245, 249, 0.88);
        background: rgba(15, 23, 42, 0.52);
        border: 1px solid rgba(255, 255, 255, 0.16);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        cursor: pointer;
        transition: all 0.22s ease;
      }
      .hny2027-ghost-btn:hover {
        background: rgba(255, 255, 255, 0.16);
        border-color: rgba(253, 224, 71, 0.45);
        color: #ffffff;
        transform: translateY(-1px);
      }

      .hny2027-stage {
        position: relative;
        z-index: 2;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 12px 18px;
        pointer-events: none;
      }

      .hny2027-glow-halo {
        position: absolute;
        left: 50%;
        top: 46%;
        width: min(640px, 92vw);
        height: min(360px, 52vh);
        border-radius: 9999px;
        background: radial-gradient(circle, rgba(251, 191, 36, 0.22) 0%, rgba(244, 63, 94, 0.12) 42%, rgba(99, 102, 241, 0.06) 70%, transparent 100%);
        filter: blur(36px);
        animation: hny2027AuraPulse 4.5s ease-in-out infinite;
        pointer-events: none;
      }

      .hny2027-kicker {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        padding: 7px 18px;
        border-radius: 9999px;
        background: linear-gradient(90deg, rgba(251, 191, 36, 0.14), rgba(244, 63, 94, 0.14), rgba(251, 191, 36, 0.14));
        border: 1px solid rgba(253, 224, 71, 0.36);
        color: #fef08a;
        font-size: clamp(10px, 2.3vw, 12px);
        font-weight: 800;
        letter-spacing: 0.22em;
        text-transform: uppercase;
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.22);
        animation: hny2027RiseIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.08s both;
      }

      .hny2027-title {
        margin: 14px 0 0;
        font-size: clamp(1.75rem, 5.4vw, 3.65rem);
        font-weight: 900;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        line-height: 1.08;
        background-image:
          linear-gradient(112deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 38%, rgba(255,255,255,0.95) 48%, rgba(255,255,255,0) 58%, rgba(255,255,255,0) 100%),
          linear-gradient(180deg, #ffffff 0%, #fef3c7 48%, #f59e0b 100%);
        background-size: 300% 100%, 100% 100%;
        background-repeat: no-repeat, no-repeat;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
        filter: drop-shadow(0 6px 24px rgba(251, 191, 36, 0.35));
        animation: hny2027RiseIn 0.72s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both, hny2027GoldSweep 3.4s linear 0.8s infinite;
      }

      .hny2027-year-wrap {
        position: relative;
        margin: 2px 0 10px;
        animation: hny2027YearPop 0.9s cubic-bezier(0.18, 0.9, 0.24, 1.08) 0.32s both;
      }

      .hny2027-year {
        display: inline-block;
        font-size: clamp(4.5rem, 17vw, 9.4rem);
        font-weight: 900;
        line-height: 0.94;
        letter-spacing: 0.06em;
        background-image:
          linear-gradient(
            112deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0) 36%,
            rgba(255, 255, 255, 0.35) 42%,
            #ffffff 47.5%,
            #ffffff 49.5%,
            rgba(255, 255, 255, 0.2) 52.5%,
            rgba(255, 255, 255, 0.82) 54.5%,
            rgba(255, 255, 255, 0) 59%,
            rgba(255, 255, 255, 0) 100%
          ),
          linear-gradient(
            95deg,
            #fef08a 0%,
            #fbbf24 22%,
            #fb7185 48%,
            #f59e0b 74%,
            #fef08a 100%
          );
        background-size: 300% 100%, 200% 100%;
        background-repeat: no-repeat, repeat;
        background-position: 100% 0, 0% 50%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
        filter: drop-shadow(0 0 22px rgba(251, 191, 36, 0.45)) drop-shadow(0 12px 32px rgba(244, 63, 94, 0.28));
        animation: hny2027GoldSweep 2.9s linear infinite, hny2027FloatSlow 4.2s ease-in-out infinite;
      }

      .hny2027-wish-card {
        position: relative;
        width: 100%;
        max-width: 600px;
        margin: 4px auto 0;
        padding: 16px 20px;
        border-radius: 24px;
        background: linear-gradient(155deg, rgba(15, 23, 42, 0.68) 0%, rgba(28, 17, 45, 0.56) 100%);
        border: 1px solid rgba(253, 224, 71, 0.26);
        backdrop-filter: blur(18px) saturate(140%);
        -webkit-backdrop-filter: blur(18px) saturate(140%);
        box-shadow: 0 20px 55px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.16);
        pointer-events: auto;
        animation: hny2027RiseIn 0.78s cubic-bezier(0.22, 1, 0.36, 1) 0.55s both;
      }

      .hny2027-wish-lead {
        font-size: clamp(0.9rem, 2.5vw, 1.08rem);
        font-weight: 800;
        color: #fde68a;
        letter-spacing: 0.01em;
        margin: 0 0 6px;
        text-shadow: 0 0 14px rgba(251, 191, 36, 0.35);
      }

      .hny2027-wish-body {
        font-size: clamp(0.82rem, 2.2vw, 0.95rem);
        line-height: 1.62;
        color: rgba(241, 245, 249, 0.92);
        margin: 0;
      }

      .hny2027-wish-swap {
        animation: hny2027WishSwap 0.35s ease-out both;
      }

      .hny2027-wish-footer {
        margin-top: 10px;
        padding-top: 10px;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        font-size: 11.5px;
        color: rgba(203, 213, 225, 0.8);
      }

      .hny2027-mini-btn {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 5px 11px;
        border-radius: 9999px;
        font-size: 11.5px;
        font-weight: 700;
        color: #fef08a;
        background: rgba(251, 191, 36, 0.14);
        border: 1px solid rgba(253, 224, 71, 0.32);
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .hny2027-mini-btn:hover {
        background: rgba(251, 191, 36, 0.24);
        transform: translateY(-1px);
      }

      .hny2027-actions {
        margin-top: 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 10px;
        pointer-events: auto;
        animation: hny2027RiseIn 0.82s cubic-bezier(0.22, 1, 0.36, 1) 0.78s both;
      }

      .hny2027-primary-btn {
        position: relative;
        overflow: hidden;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 9px;
        padding: 12px 26px;
        border-radius: 9999px;
        font-size: 14px;
        font-weight: 800;
        color: #1c1003;
        background: linear-gradient(110deg, #fef08a 0%, #fbbf24 45%, #f59e0b 100%);
        border: 1px solid rgba(255, 255, 255, 0.55);
        box-shadow: 0 10px 30px rgba(245, 158, 11, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.85);
        cursor: pointer;
        transition: transform 0.22s ease, box-shadow 0.22s ease;
      }
      .hny2027-primary-btn:hover {
        transform: translateY(-2px) scale(1.02);
        box-shadow: 0 14px 36px rgba(251, 191, 36, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.95);
      }
      .hny2027-primary-btn:active {
        transform: scale(0.98);
      }

      .hny2027-firework-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        padding: 11px 18px;
        border-radius: 9999px;
        font-size: 13px;
        font-weight: 700;
        color: #fef3c7;
        background: rgba(244, 63, 94, 0.18);
        border: 1px solid rgba(251, 113, 133, 0.45);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        box-shadow: 0 8px 24px rgba(244, 63, 94, 0.22);
        cursor: pointer;
        transition: all 0.22s ease;
      }
      .hny2027-firework-btn:hover {
        background: rgba(244, 63, 94, 0.32);
        border-color: rgba(253, 224, 71, 0.55);
        color: #ffffff;
        transform: translateY(-2px);
      }

      .hny2027-bottom-hint {
        position: relative;
        z-index: 2;
        padding: 0 16px 14px;
        text-align: center;
        font-size: 11.5px;
        font-weight: 500;
        color: rgba(203, 213, 225, 0.72);
        pointer-events: none;
        animation: hny2027FadeIn 1.2s ease 1s both;
      }

      @media (max-width: 640px) {
        .hny2027-topbar { padding: 10px 12px 0; }
        .hny2027-chip { display: none; }
        .hny2027-wish-card { padding: 13px 15px; border-radius: 20px; }
        .hny2027-actions { width: 100%; }
        .hny2027-primary-btn, .hny2027-firework-btn { width: 100%; max-width: 300px; }
      }
      @media (max-height: 640px) {
        #hny2027-intro { overflow-y: auto; }
        .hny2027-title { margin-top: 6px; font-size: clamp(1.35rem, 4.2vw, 2.5rem); }
        .hny2027-year { font-size: clamp(3.4rem, 12vw, 6.2rem); }
        .hny2027-wish-card { padding: 11px 14px; }
        .hny2027-actions { margin-top: 12px; }
      }
    `;
    document.head.appendChild(style);
  }

  function close() {
    if (!overlayEl) return;
    const el = overlayEl;
    overlayEl = null;
    launchFnRef = null;
    finaleFnRef = null;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (onResizeRef) {
      window.removeEventListener("resize", onResizeRef);
      onResizeRef = null;
    }
    if (onKeyRef) {
      window.removeEventListener("keydown", onKeyRef);
      onKeyRef = null;
    }
    document.body.style.overflow = prevBodyOverflow;
    el.style.opacity = "0";
    el.style.filter = "blur(10px)";
    el.style.transform = "scale(1.02)";
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 390);
  }

  function open() {
    if (overlayEl) return;
    ensureStyles();

    const ctaLabel =
      (window.QUIZ_CONFIG && window.QUIZ_CONFIG.INTRO_CTA) ||
      (window.QUIZ_CONFIG ? "Vào ôn tập Tin học 12" : "Khám phá & Bắt đầu 2027");
    wishIndex = 0;

    const el = document.createElement("div");
    el.id = "hny2027-intro";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Chúc Mừng Năm Mới 2027");
    el.innerHTML = `
      <canvas id="hny2027-canvas"></canvas>

      <div class="hny2027-topbar">
        <div class="hny2027-topbar-group">
          <span class="hny2027-chip">
            <span class="hny2027-dot" aria-hidden="true"></span>
            <span>Xuân Đinh Mùi • 2027</span>
          </span>
        </div>
        <div class="hny2027-topbar-group">
          <button type="button" id="hny2027-mute-btn" class="hny2027-ghost-btn">Tắt trong 1 tiếng</button>
          <button type="button" id="hny2027-skip-btn" class="hny2027-ghost-btn">Bỏ qua (Esc)</button>
        </div>
      </div>

      <div class="hny2027-stage">
        <div class="hny2027-glow-halo" aria-hidden="true"></div>

        <div class="hny2027-kicker">
          <span>✦</span>
          <span>Chúc Mừng Năm Mới</span>
          <span>✦</span>
        </div>

        <h1 class="hny2027-title">Happy New Year</h1>

        <div class="hny2027-year-wrap">
          <div class="hny2027-year" aria-label="2027">2027</div>
        </div>

        <div class="hny2027-wish-card">
          <div id="hny2027-wish-content">
            <p class="hny2027-wish-lead">${WISHES[0].lead}</p>
            <p class="hny2027-wish-body">${WISHES[0].body}</p>
          </div>
          <div class="hny2027-wish-footer">
            <span>Gửi trọn yêu thương chào đón năm mới 2027 ✨</span>
            <button type="button" id="hny2027-next-wish" class="hny2027-mini-btn">
              <span>✨</span>
              <span>Đổi lời chúc</span>
            </button>
          </div>
        </div>

        <div class="hny2027-actions">
          <button type="button" id="hny2027-enter-btn" class="hny2027-primary-btn">
            <span>${ctaLabel}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
          <button type="button" id="hny2027-firework-btn" class="hny2027-firework-btn">
            <span>🎆</span>
            <span>Bắn pháo hoa</span>
          </button>
        </div>
      </div>

      <div class="hny2027-bottom-hint">
        Chạm bất kỳ đâu trên bầu trời để bắn thêm pháo hoa chúc mừng năm mới 2027 🎆
      </div>
    `;

    document.body.appendChild(el);
    prevBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    overlayEl = el;

    document.getElementById("hny2027-mute-btn")?.addEventListener("click", () => {
      try {
        localStorage.setItem(MUTE_KEY, String(Date.now() + 3600000));
      } catch {}
      close();
    });
    document.getElementById("hny2027-skip-btn")?.addEventListener("click", close);
    document.getElementById("hny2027-enter-btn")?.addEventListener("click", close);

    const wishBox = document.getElementById("hny2027-wish-content");
    document.getElementById("hny2027-next-wish")?.addEventListener("click", () => {
      wishIndex = (wishIndex + 1) % WISHES.length;
      const w = WISHES[wishIndex];
      if (wishBox) {
        wishBox.classList.remove("hny2027-wish-swap");
        void wishBox.offsetWidth;
        wishBox.innerHTML = `
          <p class="hny2027-wish-lead">${w.lead}</p>
          <p class="hny2027-wish-body">${w.body}</p>
        `;
        wishBox.classList.add("hny2027-wish-swap");
      }
      if (launchFnRef) launchFnRef();
    });

    document.getElementById("hny2027-firework-btn")?.addEventListener("click", () => {
      if (finaleFnRef) finaleFnRef();
    });

    // ---------------- Fireworks & Starry Night Canvas Engine ----------------
    const canvas = document.getElementById("hny2027-canvas");
    const ctx = canvas.getContext("2d");

    let W = 1280;
    let H = 720;
    let dpr = 1;
    let stars = [];
    let embers = [];
    let buildings = [];
    const rockets = [];
    const particles = [];
    const shockwaves = [];

    function initScene() {
      const starCount = Math.min(130, Math.max(55, Math.floor((W * H) / 11000)));
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * W,
        y: Math.random() * H * 0.78,
        r: 0.6 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
        speed: 1.2 + Math.random() * 2.4,
        warm: Math.random() < 0.35
      }));

      const emberCount = Math.min(46, Math.max(22, Math.floor(W / 32)));
      embers = Array.from({ length: emberCount }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vy: 10 + Math.random() * 22,
        vx: (Math.random() - 0.5) * 10,
        r: 1 + Math.random() * 2.4,
        alpha: 0.16 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2
      }));

      // Subtle festive city skyline silhouette along bottom edge
      buildings = [];
      let bx = 0;
      while (bx < W + 40) {
        const bw = 28 + Math.random() * 54;
        const bh = 28 + Math.random() * Math.min(115, H * 0.16);
        const wins = [];
        for (let wy = bh - 12; wy >= 10; wy -= 11) {
          for (let wx = 6; wx < bw - 8; wx += 9) {
            if (Math.random() < 0.32) {
              wins.push({ dx: wx, dy: wy, warm: Math.random() < 0.75, phase: Math.random() * 6 });
            }
          }
        }
        buildings.push({ x: bx, w: bw, h: bh, wins });
        bx += bw - 2;
      }
    }

    function resize() {
      if (!canvas) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(W * dpr));
      canvas.height = Math.max(1, Math.floor(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initScene();
    }

    onResizeRef = resize;
    resize();
    window.addEventListener("resize", onResizeRef);

    function spawnRocket(targetX, targetY) {
      const tx = typeof targetX === "number" ? targetX : W * (0.12 + Math.random() * 0.76);
      const ty = typeof targetY === "number" ? targetY : H * (0.12 + Math.random() * 0.4);
      const startX = tx + (Math.random() - 0.5) * Math.min(140, W * 0.14);
      const startY = H + 10;
      const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
      const duration = 0.58 + Math.random() * 0.32;
      rockets.push({
        x: startX,
        y: startY,
        sx: startX,
        sy: startY,
        tx,
        ty,
        age: 0,
        duration,
        palette,
        trail: []
      });
    }

    function explode(x, y, palette) {
      const styleRoll = Math.random();
      const maxBudget = particles.length > 360 ? 0.55 : 1;

      shockwaves.push({
        x,
        y,
        r: 4,
        maxR: 65 + Math.random() * 55,
        alpha: 0.55,
        color: palette[1]
      });

      if (styleRoll < 0.24) {
        // Heart / Starburst Blossom
        const count = Math.round(48 * maxBudget);
        for (let i = 0; i < count; i++) {
          const a = (i / count) * Math.PI * 2;
          const hx = 16 * Math.pow(Math.sin(a), 3);
          const hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
          const scale = (0.14 + Math.random() * 0.03) * (W < 640 ? 0.72 : 1);
          particles.push({
            x,
            y,
            vx: hx * scale * 12,
            vy: hy * scale * 12,
            color: palette[i % palette.length],
            size: 1.8 + Math.random() * 1.4,
            life: 0,
            maxLife: 1.25 + Math.random() * 0.55,
            drag: 0.96,
            gravity: 42,
            twinkle: true,
            trail: []
          });
        }
      } else if (styleRoll < 0.52) {
        // Double Concentric Ring Burst
        const outer = Math.round(46 * maxBudget);
        const inner = Math.round(24 * maxBudget);
        const baseSpeed = (165 + Math.random() * 65) * (W < 640 ? 0.75 : 1);
        for (let i = 0; i < outer; i++) {
          const a = (i / outer) * Math.PI * 2 + (Math.random() - 0.5) * 0.05;
          const sp = baseSpeed * (0.94 + Math.random() * 0.14);
          particles.push({
            x,
            y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            color: palette[i % 2 === 0 ? 1 : 2],
            size: 2.0 + Math.random() * 1.3,
            life: 0,
            maxLife: 1.2 + Math.random() * 0.5,
            drag: 0.955,
            gravity: 56,
            twinkle: true,
            trail: []
          });
        }
        for (let i = 0; i < inner; i++) {
          const a = (i / inner) * Math.PI * 2;
          const sp = baseSpeed * 0.52;
          particles.push({
            x,
            y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            color: palette[0],
            size: 1.6 + Math.random() * 1.0,
            life: 0,
            maxLife: 0.95 + Math.random() * 0.35,
            drag: 0.95,
            gravity: 45,
            twinkle: false,
            trail: []
          });
        }
      } else {
        // Golden Willow / Luxury Chrysanthemum Sphere
        const isWillow = styleRoll > 0.76;
        const count = Math.round((isWillow ? 64 : 56) * maxBudget);
        const maxSp = (isWillow ? 210 : 185) * (W < 640 ? 0.75 : 1);
        for (let i = 0; i < count; i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = (0.28 + Math.random() * 0.72) * maxSp;
          particles.push({
            x,
            y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            color: isWillow ? (i % 3 === 0 ? "#fffbeb" : "#fbbf24") : palette[i % palette.length],
            size: isWillow ? 1.7 + Math.random() * 1.3 : 1.8 + Math.random() * 1.6,
            life: 0,
            maxLife: isWillow ? 1.65 + Math.random() * 0.75 : 1.15 + Math.random() * 0.6,
            drag: isWillow ? 0.968 : 0.955,
            gravity: isWillow ? 78 : 54,
            twinkle: true,
            trail: []
          });
        }
      }
    }

    function launchFinale() {
      const spots = [0.16, 0.33, 0.5, 0.67, 0.84];
      spots.forEach((ratio, idx) => {
        setTimeout(() => {
          if (!overlayEl) return;
          spawnRocket(W * ratio, H * (0.14 + (idx % 2) * 0.1 + Math.random() * 0.08));
        }, idx * 130);
      });
    }

    launchFnRef = () => spawnRocket();
    finaleFnRef = launchFinale;

    // Click / tap anywhere on the sky to shoot a firework to that spot
    canvas.addEventListener("pointerdown", (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = Math.min(H * 0.68, Math.max(40, e.clientY - rect.top));
      spawnRocket(x, y);
    });

    onKeyRef = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyRef);

    // Grand opening salvo so visitors see breathtaking fireworks immediately
    setTimeout(() => { if (overlayEl) spawnRocket(W * 0.24, H * 0.24); }, 120);
    setTimeout(() => { if (overlayEl) spawnRocket(W * 0.76, H * 0.22); }, 340);
    setTimeout(() => { if (overlayEl) spawnRocket(W * 0.50, H * 0.16); }, 620);
    setTimeout(() => { if (overlayEl) spawnRocket(W * 0.34, H * 0.32); }, 980);
    setTimeout(() => { if (overlayEl) spawnRocket(W * 0.66, H * 0.30); }, 1240);

    let lastTs = performance.now();
    let autoTimer = 0;

    function drawSkyAndBackdrop(t) {
      // Deep midnight gala gradient
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#020309");
      sky.addColorStop(0.52, "#090b1d");
      sky.addColorStop(0.84, "#150e29");
      sky.addColorStop(1, "#24132c");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Subtle aurora shimmer ribbons in upper sky
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const ax = W * (0.5 + 0.16 * Math.sin(t * 0.28));
      const aurora = ctx.createRadialGradient(ax, H * 0.22, 10, ax, H * 0.22, Math.max(W, H) * 0.52);
      aurora.addColorStop(0, "rgba(251, 191, 36, 0.08)");
      aurora.addColorStop(0.42, "rgba(139, 92, 246, 0.07)");
      aurora.addColorStop(0.75, "rgba(244, 63, 94, 0.04)");
      aurora.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = aurora;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();

      // Twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const a = 0.25 + 0.72 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.fillStyle = s.warm
          ? `rgba(254, 240, 138, ${a.toFixed(2)})`
          : `rgba(226, 232, 240, ${a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft warm horizon glow behind skyline
      const horizon = ctx.createLinearGradient(0, H - 140, 0, H);
      horizon.addColorStop(0, "rgba(251, 191, 36, 0)");
      horizon.addColorStop(1, "rgba(245, 158, 11, 0.12)");
      ctx.fillStyle = horizon;
      ctx.fillRect(0, H - 140, W, 140);

      // Distant city silhouette
      ctx.fillStyle = "rgba(6, 7, 16, 0.88)";
      for (let i = 0; i < buildings.length; i++) {
        const b = buildings[i];
        const topY = H - b.h;
        ctx.fillRect(b.x, topY, b.w, b.h);
        for (let j = 0; j < b.wins.length; j++) {
          const w = b.wins[j];
          const fl = 0.45 + 0.35 * Math.sin(t * 1.1 + w.phase);
          ctx.fillStyle = w.warm
            ? `rgba(253, 224, 71, ${(fl * 0.65).toFixed(2)})`
            : `rgba(147, 197, 253, ${(fl * 0.48).toFixed(2)})`;
          ctx.fillRect(b.x + w.dx, H - w.dy, 3, 4);
        }
        ctx.fillStyle = "rgba(6, 7, 16, 0.88)";
      }
    }

    function frame(now) {
      if (!overlayEl) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      const t = now / 1000;

      drawSkyAndBackdrop(t);

      // Floating golden lantern dust / bokeh
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < embers.length; i++) {
        const em = embers[i];
        em.y -= em.vy * dt;
        em.x += (em.vx + Math.sin(t * 1.1 + em.phase) * 8) * dt;
        if (em.y < -10) {
          em.y = H + 10;
          em.x = Math.random() * W;
        }
        const pulse = em.alpha * (0.65 + 0.35 * Math.sin(t * 2.2 + em.phase));
        const g = ctx.createRadialGradient(em.x, em.y, 0, em.x, em.y, em.r * 3.2);
        g.addColorStop(0, `rgba(254, 240, 138, ${pulse.toFixed(2)})`);
        g.addColorStop(1, "rgba(251, 191, 36, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(em.x, em.y, em.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Auto-launch continuous festive fireworks
      autoTimer += dt;
      if (autoTimer >= 0.92) {
        autoTimer = 0;
        spawnRocket();
        if (Math.random() < 0.35) {
          setTimeout(() => { if (overlayEl) spawnRocket(); }, 210);
        }
      }

      // Update & draw launching rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.age += dt;
        const p = Math.min(1, r.age / r.duration);
        const ease = 1 - Math.pow(1 - p, 2.3);
        const nx = r.sx + (r.tx - r.sx) * ease;
        const ny = r.sy + (r.ty - r.sy) * ease;
        r.trail.push({ x: nx, y: ny });
        if (r.trail.length > 10) r.trail.shift();
        r.x = nx;
        r.y = ny;

        // Draw rocket glowing tail
        for (let k = 1; k < r.trail.length; k++) {
          const prev = r.trail[k - 1];
          const curr = r.trail[k];
          const ratio = k / r.trail.length;
          ctx.strokeStyle = `rgba(254, 240, 138, ${(ratio * 0.85).toFixed(2)})`;
          ctx.lineWidth = ratio * 2.6;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }

        // Rocket head spark
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        if (p >= 1) {
          explode(r.tx, r.ty, r.palette);
          rockets.splice(i, 1);
        }
      }

      // Shockwave bloom flashes
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.r += (sw.maxR - sw.r) * Math.min(1, dt * 8);
        sw.alpha -= dt * 1.45;
        if (sw.alpha <= 0.01) {
          shockwaves.splice(i, 1);
          continue;
        }
        const g = ctx.createRadialGradient(sw.x, sw.y, 0, sw.x, sw.y, sw.r);
        g.addColorStop(0, `rgba(255, 255, 255, ${(sw.alpha * 0.65).toFixed(2)})`);
        g.addColorStop(0.45, `rgba(253, 224, 71, ${(sw.alpha * 0.28).toFixed(2)})`);
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & draw firework particles with luminous trails
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.life += dt;
        if (pt.life >= pt.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        pt.trail.push({ x: pt.x, y: pt.y });
        if (pt.trail.length > 6) pt.trail.shift();

        const dragFactor = Math.pow(pt.drag, dt * 60);
        pt.vx *= dragFactor;
        pt.vy = pt.vy * dragFactor + pt.gravity * dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;

        const prog = pt.life / pt.maxLife;
        let alpha = 1 - Math.pow(prog, 1.65);
        if (pt.twinkle && prog > 0.45) {
          alpha *= 0.45 + 0.55 * Math.sin(t * 28 + i * 1.7);
        }
        if (alpha <= 0.02) continue;

        ctx.globalAlpha = Math.min(1, Math.max(0, alpha));
        ctx.strokeStyle = pt.color;
        ctx.lineWidth = Math.max(0.8, pt.size * (1 - prog * 0.45));
        ctx.lineCap = "round";
        if (pt.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(pt.trail[0].x, pt.trail[0].y);
          for (let k = 1; k < pt.trail.length; k++) {
            ctx.lineTo(pt.trail[k].x, pt.trail[k].y);
          }
          ctx.lineTo(pt.x, pt.y);
          ctx.stroke();
        }

        ctx.fillStyle = prog < 0.25 ? "#ffffff" : pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, Math.max(0.9, pt.size * (1 - prog * 0.35)), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      rafId = requestAnimationFrame(frame);
    }

    rafId = requestAnimationFrame(frame);
  }

  const api = {
    open,
    close,
    launchFinale: () => {
      if (finaleFnRef) finaleFnRef();
    }
  };

  window.__newYearIntro = api;
  window.__xmasIntro = api; // Backward compatibility for existing triggers

  let mutedUntil = 0;
  try {
    mutedUntil = Number(localStorage.getItem(MUTE_KEY) || 0);
  } catch {}
  if (Date.now() >= mutedUntil) {
    open();
  }
})();
