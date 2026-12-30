(() => {
  const MUTE_KEY = "hny2027_intro_mute_until";
  const STYLE_ID = "hny2027-intro-styles";
  const BG_HEX = "#140309";

  const WISHES = [
    {
      lead: "An Khang – Thịnh Vượng – Vạn Sự Như Ý",
      body: "Chúc bạn và gia đình một năm mới Đinh Mùi 2027 dồi dào sức khỏe, ngập tràn niềm vui, bình an hạnh phúc và rực rỡ thành công!"
    },
    {
      lead: "Học Tập Thăng Hoa – Thi Cử Đỗ Đạt",
      body: "Chúc xuân 2027 mang đến thật nhiều may mắn, bứt phá mọi mục tiêu, đạt điểm cao như ý và chạm tới mọi ước mơ phía trước!"
    },
    {
      lead: "Tấn Tài Tấn Lộc – Phúc Lộc Đong Đầy",
      body: "Khép lại năm cũ với thật nhiều kỷ niệm đẹp, mở ra năm mới 2027 tràn ngập tiếng cười, năng lượng tích cực và thật nhiều điều tuyệt vời!"
    },
    {
      lead: "Mã Đáo Thành Công – Sum Vầy Hạnh Phúc",
      body: "Chúc mỗi ngày trong năm 2027 đều rực rỡ như hoa mai ngày Tết, mọi dự định đều hanh thông và gia đình luôn ấm áp yêu thương!"
    }
  ];

  // Imperial Tết firework palettes
  const PALETTES = [
    ["#fffbeb", "#fde047", "#f59e0b", "#fb923c"], // Royal Tết Gold
    ["#fff1f2", "#fb7185", "#f43f5e", "#fde047"], // Crimson & Gold
    ["#fefce8", "#facc15", "#f472b6", "#fda4af"], // Hoa Mai & Hoa Đào
    ["#ecfeff", "#38f9ff", "#fbbf24", "#fb7185"], // Gala Aurora Tết
    ["#fdf4ff", "#f0abfc", "#fbbf24", "#fb7185"]  // Imperial Lotus
  ];

  let overlayEl = null;
  let rafId = null;
  let onResizeRef = null;
  let onKeyRef = null;
  let onTouchMoveRef = null;
  let launchFnRef = null;
  let finaleFnRef = null;
  let wishIndex = 0;

  let savedState = null;

  function lockViewport() {
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const html = document.documentElement;
    const body = document.body;

    let themeMeta = document.querySelector('meta[name="theme-color"]');
    let createdMeta = false;
    let prevThemeContent = null;
    if (themeMeta) {
      prevThemeContent = themeMeta.getAttribute("content");
      themeMeta.setAttribute("content", BG_HEX);
    } else {
      themeMeta = document.createElement("meta");
      themeMeta.name = "theme-color";
      themeMeta.content = BG_HEX;
      document.head.appendChild(themeMeta);
      createdMeta = true;
    }

    savedState = {
      scrollY,
      htmlOverflow: html.style.overflow,
      htmlOverscroll: html.style.overscrollBehavior,
      htmlBg: html.style.backgroundColor,
      bodyOverflow: body.style.overflow,
      bodyPosition: body.style.position,
      bodyTop: body.style.top,
      bodyLeft: body.style.left,
      bodyRight: body.style.right,
      bodyWidth: body.style.width,
      bodyBg: body.style.backgroundColor,
      themeMeta,
      createdMeta,
      prevThemeContent
    };

    html.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    html.style.backgroundColor = BG_HEX;

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.backgroundColor = BG_HEX;
  }

  function unlockViewport() {
    if (!savedState) return;
    const s = savedState;
    savedState = null;
    const html = document.documentElement;
    const body = document.body;

    html.style.overflow = s.htmlOverflow;
    html.style.overscrollBehavior = s.htmlOverscroll;
    html.style.backgroundColor = s.htmlBg;

    body.style.overflow = s.bodyOverflow;
    body.style.position = s.bodyPosition;
    body.style.top = s.bodyTop;
    body.style.left = s.bodyLeft;
    body.style.right = s.bodyRight;
    body.style.width = s.bodyWidth;
    body.style.backgroundColor = s.bodyBg;

    if (s.createdMeta && s.themeMeta && s.themeMeta.parentNode) {
      s.themeMeta.parentNode.removeChild(s.themeMeta);
    } else if (s.themeMeta) {
      if (s.prevThemeContent === null) s.themeMeta.removeAttribute("content");
      else s.themeMeta.setAttribute("content", s.prevThemeContent);
    }

    window.scrollTo(0, s.scrollY);
  }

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
        from { opacity: 0; transform: translate3d(0, 18px, 0) scale(0.97); }
        to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
      }
      @keyframes hny2027YearPop {
        0% { opacity: 0; transform: translate3d(0, 14px, 0) scale(0.82); }
        68% { opacity: 1; transform: translate3d(0, -2px, 0) scale(1.03); }
        100% { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
      }
      @keyframes hny2027GoldSweep {
        0%   { background-position: 100% 0, 0% 50%; }
        16%  { background-position: 90% 0, 32% 50%; }
        64%  { background-position: 8% 0, 128% 50%; }
        76%  { background-position: 0% 0, 152% 50%; }
        100% { background-position: 0% 0, 200% 50%; }
      }
      @keyframes hny2027LanternSway {
        0%, 100% { transform: rotate(-3.2deg); }
        50% { transform: rotate(3.2deg); }
      }
      @keyframes hny2027WishSwap {
        from { opacity: 0; transform: translate3d(0, 5px, 0); }
        to { opacity: 1; transform: translate3d(0, 0, 0); }
      }

      #hny2027-intro {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        width: 100%;
        height: 100%;
        min-height: 100lvh;
        z-index: 9999;
        overflow: hidden;
        overscroll-behavior: none;
        touch-action: none;
        background: ${BG_HEX};
        color: #fffbeb;
        font-family: 'Inter', system-ui, -apple-system, sans-serif;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        animation: hny2027FadeIn 0.35s ease-out both;
        transition: opacity 0.35s ease, transform 0.35s ease;
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
      }

      /* Cover safe-area & iOS bottom bar bounce completely */
      #hny2027-intro::before {
        content: "";
        position: fixed;
        inset: -120px;
        background: ${BG_HEX};
        z-index: -1;
        pointer-events: none;
      }

      #hny2027-canvas {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: block;
        cursor: crosshair;
        touch-action: none;
      }

      /* Swinging Tết Lanterns (pure GPU transform) */
      .hny2027-lantern {
        position: absolute;
        top: -4px;
        z-index: 2;
        width: clamp(46px, 9vw, 76px);
        pointer-events: none;
        transform-origin: top center;
        animation: hny2027LanternSway 4.2s ease-in-out infinite;
        opacity: 0.92;
      }
      .hny2027-lantern-left {
        left: clamp(6px, 3vw, 38px);
      }
      .hny2027-lantern-right {
        right: clamp(6px, 3vw, 38px);
        animation-delay: -1.9s;
      }

      .hny2027-topbar {
        position: relative;
        z-index: 4;
        width: 100%;
        max-width: 1120px;
        margin: 0 auto;
        padding: calc(12px + env(safe-area-inset-top, 0px)) 14px 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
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
        background: rgba(45, 8, 18, 0.78);
        border: 1px solid rgba(253, 224, 71, 0.32);
      }

      .hny2027-dot {
        width: 7px;
        height: 7px;
        border-radius: 9999px;
        background: #fbbf24;
        box-shadow: 0 0 8px #fbbf24;
      }

      .hny2027-ghost-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        padding: 7px 13px;
        border-radius: 9999px;
        font-size: 12px;
        font-weight: 600;
        color: #fef3c7;
        background: rgba(34, 7, 15, 0.8);
        border: 1px solid rgba(253, 224, 71, 0.25);
        cursor: pointer;
        transition: background 0.18s ease, border-color 0.18s ease, transform 0.18s ease;
      }
      .hny2027-ghost-btn:hover {
        background: rgba(88, 16, 32, 0.92);
        border-color: rgba(253, 224, 71, 0.55);
        transform: translateY(-1px);
      }

      .hny2027-stage {
        position: relative;
        z-index: 3;
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        padding: 8px 16px;
        pointer-events: none;
      }

      /* Zero-blur lightweight golden aura */
      .hny2027-glow-halo {
        position: absolute;
        left: 50%;
        top: 46%;
        transform: translate(-50%, -50%);
        width: min(600px, 95vw);
        height: min(340px, 48vh);
        border-radius: 9999px;
        background: radial-gradient(circle, rgba(251, 191, 36, 0.2) 0%, rgba(225, 29, 72, 0.14) 44%, transparent 72%);
        pointer-events: none;
      }

      .hny2027-kicker {
        display: inline-flex;
        align-items: center;
        gap: 9px;
        padding: 6px 16px;
        border-radius: 9999px;
        background: linear-gradient(90deg, rgba(153, 27, 27, 0.55), rgba(180, 83, 9, 0.45), rgba(153, 27, 27, 0.55));
        border: 1px solid rgba(253, 224, 71, 0.45);
        color: #fef08a;
        font-size: clamp(10px, 2.5vw, 12px);
        font-weight: 800;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(254, 240, 138, 0.28);
        animation: hny2027RiseIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.05s both;
      }

      .hny2027-title {
        margin: 12px 0 0;
        font-size: clamp(1.65rem, 5.4vw, 3.5rem);
        font-weight: 900;
        letter-spacing: 0.13em;
        text-transform: uppercase;
        line-height: 1.08;
        background-image:
          linear-gradient(112deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0) 38%, rgba(255,255,255,0.96) 48%, rgba(255,255,255,0) 58%, rgba(255,255,255,0) 100%),
          linear-gradient(180deg, #fffbeb 0%, #fde68a 52%, #f59e0b 100%);
        background-size: 300% 100%, 100% 100%;
        background-repeat: no-repeat, no-repeat;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
        animation: hny2027RiseIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.14s both, hny2027GoldSweep 3.4s linear 0.6s infinite;
      }

      .hny2027-year-wrap {
        position: relative;
        margin: 0 0 8px;
        animation: hny2027YearPop 0.75s cubic-bezier(0.18, 0.9, 0.24, 1.06) 0.24s both;
      }

      .hny2027-year {
        display: inline-block;
        font-size: clamp(4.3rem, 16.5vw, 9rem);
        font-weight: 900;
        line-height: 0.95;
        letter-spacing: 0.05em;
        background-image:
          linear-gradient(
            112deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0) 36%,
            rgba(255, 255, 255, 0.32) 42%,
            #ffffff 47.5%,
            #ffffff 49.5%,
            rgba(255, 255, 255, 0.18) 52.5%,
            rgba(255, 255, 255, 0.82) 54.5%,
            rgba(255, 255, 255, 0) 59%,
            rgba(255, 255, 255, 0) 100%
          ),
          linear-gradient(
            95deg,
            #fef08a 0%,
            #fbbf24 24%,
            #fb7185 50%,
            #f59e0b 76%,
            #fef08a 100%
          );
        background-size: 300% 100%, 200% 100%;
        background-repeat: no-repeat, repeat;
        background-position: 100% 0, 0% 50%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        -webkit-text-fill-color: transparent;
        filter: drop-shadow(0 8px 22px rgba(245, 158, 11, 0.36));
        animation: hny2027GoldSweep 2.9s linear infinite;
        will-change: background-position;
      }

      /* Luxury Tết Velvet Wish Card (no heavy backdrop-filter over canvas = 60fps on mobile!) */
      .hny2027-wish-card {
        position: relative;
        width: 100%;
        max-width: 560px;
        margin: 4px auto 0;
        padding: 15px 18px;
        border-radius: 22px;
        background: linear-gradient(155deg, rgba(42, 7, 17, 0.86) 0%, rgba(22, 4, 12, 0.9) 100%);
        border: 1px solid rgba(253, 224, 71, 0.36);
        box-shadow: 0 18px 44px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(254, 240, 138, 0.28), inset 0 0 0 3px rgba(251, 191, 36, 0.06);
        pointer-events: auto;
        animation: hny2027RiseIn 0.65s cubic-bezier(0.22, 1, 0.36, 1) 0.42s both;
      }

      .hny2027-wish-lead {
        font-size: clamp(0.88rem, 2.6vw, 1.06rem);
        font-weight: 800;
        color: #fde047;
        letter-spacing: 0.01em;
        margin: 0 0 6px;
      }

      .hny2027-wish-body {
        font-size: clamp(0.8rem, 2.2vw, 0.94rem);
        line-height: 1.58;
        color: rgba(254, 243, 199, 0.92);
        margin: 0;
      }

      .hny2027-wish-swap {
        animation: hny2027WishSwap 0.28s ease-out both;
      }

      .hny2027-wish-footer {
        margin-top: 10px;
        padding-top: 9px;
        border-top: 1px solid rgba(253, 224, 71, 0.16);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        font-size: 11.5px;
        color: rgba(253, 230, 138, 0.78);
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
        background: rgba(180, 83, 9, 0.34);
        border: 1px solid rgba(253, 224, 71, 0.38);
        cursor: pointer;
        transition: background 0.18s ease, transform 0.18s ease;
      }
      .hny2027-mini-btn:hover {
        background: rgba(217, 119, 6, 0.45);
        transform: translateY(-1px);
      }

      .hny2027-actions {
        margin-top: 15px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 10px;
        pointer-events: auto;
        animation: hny2027RiseIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.56s both;
      }

      .hny2027-primary-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 12px 24px;
        border-radius: 9999px;
        font-size: 14px;
        font-weight: 800;
        color: #2a0a04;
        background: linear-gradient(110deg, #fef08a 0%, #fbbf24 48%, #f59e0b 100%);
        border: 1px solid rgba(255, 255, 255, 0.65);
        box-shadow: 0 10px 26px rgba(245, 158, 11, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.85);
        cursor: pointer;
        transition: transform 0.18s ease, box-shadow 0.18s ease;
      }
      .hny2027-primary-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 14px 32px rgba(251, 191, 36, 0.56);
      }
      .hny2027-primary-btn:active {
        transform: scale(0.97);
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
        background: linear-gradient(135deg, rgba(190, 18, 60, 0.72), rgba(136, 19, 55, 0.82));
        border: 1px solid rgba(253, 224, 71, 0.42);
        box-shadow: 0 8px 20px rgba(190, 18, 60, 0.34);
        cursor: pointer;
        transition: transform 0.18s ease, background 0.18s ease;
      }
      .hny2027-firework-btn:hover {
        background: linear-gradient(135deg, rgba(225, 29, 72, 0.82), rgba(159, 18, 57, 0.9));
        transform: translateY(-2px);
      }
      .hny2027-firework-btn:active {
        transform: scale(0.97);
      }

      .hny2027-bottom-hint {
        position: relative;
        z-index: 3;
        padding: 4px 16px calc(14px + env(safe-area-inset-bottom, 0px));
        text-align: center;
        font-size: 11.5px;
        font-weight: 500;
        color: rgba(253, 230, 138, 0.76);
        pointer-events: none;
        animation: hny2027FadeIn 0.9s ease 0.7s both;
      }

      @media (max-width: 640px) {
        .hny2027-topbar { padding: calc(10px + env(safe-area-inset-top, 0px)) 12px 0; }
        .hny2027-chip { display: none; }
        .hny2027-lantern { top: 34px; width: 42px; opacity: 0.82; }
        .hny2027-lantern-left { left: 4px; }
        .hny2027-lantern-right { right: 4px; }
        .hny2027-wish-card { padding: 13px 15px; border-radius: 20px; }
        .hny2027-actions { width: 100%; margin-top: 13px; }
        .hny2027-primary-btn, .hny2027-firework-btn { width: 100%; max-width: 290px; }
      }
      @media (max-height: 660px) {
        .hny2027-title { margin-top: 6px; font-size: clamp(1.3rem, 4.4vw, 2.3rem); }
        .hny2027-year { font-size: clamp(3.3rem, 12vw, 5.8rem); }
        .hny2027-wish-card { padding: 10px 14px; }
        .hny2027-actions { margin-top: 10px; gap: 8px; }
        .hny2027-primary-btn, .hny2027-firework-btn { padding: 9px 18px; font-size: 13px; }
      }
    `;
    document.head.appendChild(style);
  }

  function lanternSvg() {
    return `
      <svg viewBox="0 0 64 118" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <line x1="32" y1="0" x2="32" y2="18" stroke="#FBBF24" stroke-width="2.2"/>
        <rect x="21" y="16" width="22" height="6" rx="2.5" fill="#F59E0B"/>
        <ellipse cx="32" cy="48" rx="24" ry="28" fill="url(#tetLanternBody)" stroke="#FDE047" stroke-width="1.6"/>
        <path d="M22 22 C15 36, 15 60, 22 74" stroke="rgba(254,240,138,0.45)" stroke-width="1.2"/>
        <path d="M42 22 C49 36, 49 60, 42 74" stroke="rgba(254,240,138,0.45)" stroke-width="1.2"/>
        <line x1="32" y1="20" x2="32" y2="76" stroke="rgba(254,240,138,0.35)" stroke-width="1.1"/>
        <rect x="24" y="40" width="16" height="16" rx="3" transform="rotate(45 32 48)" fill="#FDE047" fill-opacity="0.22" stroke="#FDE047" stroke-width="1.2"/>
        <circle cx="32" cy="48" r="3" fill="#FEF08A"/>
        <rect x="22" y="74" width="20" height="6" rx="2.5" fill="#F59E0B"/>
        <line x1="27" y1="80" x2="25" y2="108" stroke="#FBBF24" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="32" y1="80" x2="32" y2="114" stroke="#FDE047" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="37" y1="80" x2="39" y2="108" stroke="#FBBF24" stroke-width="1.8" stroke-linecap="round"/>
        <defs>
          <radialGradient id="tetLanternBody" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(32 44) rotate(90) scale(30 24)">
            <stop stop-color="#FB7185"/>
            <stop offset="0.48" stop-color="#E11D48"/>
            <stop offset="1" stop-color="#881337"/>
          </radialGradient>
        </defs>
      </svg>
    `;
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
      if (window.visualViewport) window.visualViewport.removeEventListener("resize", onResizeRef);
      onResizeRef = null;
    }
    if (onKeyRef) {
      window.removeEventListener("keydown", onKeyRef);
      onKeyRef = null;
    }
    if (onTouchMoveRef) {
      el.removeEventListener("touchmove", onTouchMoveRef);
      onTouchMoveRef = null;
    }
    el.style.opacity = "0";
    el.style.transform = "scale(1.015)";
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
      unlockViewport();
    }, 340);
  }

  function open() {
    if (overlayEl) return;
    ensureStyles();
    lockViewport();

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

      <div class="hny2027-lantern hny2027-lantern-left">${lanternSvg()}</div>
      <div class="hny2027-lantern hny2027-lantern-right">${lanternSvg()}</div>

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
          <span>Chúc Mừng Năm Mới • Tết 2027</span>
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
            <span>Gửi trọn yêu thương chào Xuân Đinh Mùi 2027 🏮</span>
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
        Chạm bầu trời để bắn thêm pháo hoa mừng Xuân 2027 🎆
      </div>
    `;

    document.body.appendChild(el);
    overlayEl = el;

    // 100% block background touch scroll / Safari rubber-banding while open
    onTouchMoveRef = (e) => {
      e.preventDefault();
    };
    el.addEventListener("touchmove", onTouchMoveRef, { passive: false });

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

    // ---------------- High-FPS Tết Fireworks & Blossom Engine ----------------
    const canvas = document.getElementById("hny2027-canvas");
    const ctx = canvas.getContext("2d", { alpha: false });
    const bgCanvas = document.createElement("canvas");
    const bgCtx = bgCanvas.getContext("2d", { alpha: false });

    let W = 1280;
    let H = 720;
    let dpr = 1;
    let isMobile = false;
    let maxParticles = 240;

    let petals = [];
    const rockets = [];
    const particles = [];
    const flashes = [];

    function renderStaticBackdrop() {
      bgCanvas.width = Math.max(1, Math.floor(W * dpr));
      bgCanvas.height = Math.max(1, Math.floor(H * dpr));
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Royal Tết Midnight Crimson-Velvet Sky
      const sky = bgCtx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#080207");
      sky.addColorStop(0.42, "#19040d");
      sky.addColorStop(0.78, "#2e0815");
      sky.addColorStop(1, BG_HEX);
      bgCtx.fillStyle = sky;
      bgCtx.fillRect(0, 0, W, H);

      // Warm imperial festive glow behind skyline
      const glow = bgCtx.createRadialGradient(W * 0.5, H * 0.86, 10, W * 0.5, H * 0.86, Math.max(W, H) * 0.65);
      glow.addColorStop(0, "rgba(245, 158, 11, 0.16)");
      glow.addColorStop(0.5, "rgba(225, 29, 72, 0.08)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      bgCtx.fillStyle = glow;
      bgCtx.fillRect(0, 0, W, H);

      // Crisp static starfield
      const starCount = isMobile ? 48 : 85;
      for (let i = 0; i < starCount; i++) {
        const sx = Math.random() * W;
        const sy = Math.random() * H * 0.72;
        const sr = 0.6 + Math.random() * 1.3;
        const sa = 0.25 + Math.random() * 0.65;
        bgCtx.fillStyle = i % 2 === 0
          ? `rgba(254, 240, 138, ${sa.toFixed(2)})`
          : `rgba(255, 241, 242, ${(sa * 0.85).toFixed(2)})`;
        bgCtx.beginPath();
        bgCtx.arc(sx, sy, sr, 0, Math.PI * 2);
        bgCtx.fill();
      }

      // Subtle festive city skyline silhouette with warm gold windows
      let bx = 0;
      while (bx < W + 40) {
        const bw = 26 + Math.random() * 52;
        const bh = 26 + Math.random() * Math.min(100, H * 0.14);
        const topY = H - bh;
        bgCtx.fillStyle = "rgba(12, 2, 7, 0.92)";
        bgCtx.fillRect(bx, topY, bw, bh);
        for (let wy = bh - 12; wy >= 10; wy -= 11) {
          for (let wx = 6; wx < bw - 8; wx += 9) {
            if (Math.random() < 0.28) {
              bgCtx.fillStyle = Math.random() < 0.78
                ? "rgba(253, 224, 71, 0.5)"
                : "rgba(251, 113, 133, 0.45)";
              bgCtx.fillRect(bx + wx, H - wy, 3, 4);
            }
          }
        }
        bx += bw - 2;
      }
    }

    function initPetals() {
      const count = isMobile ? 16 : 26;
      petals = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: 10 + Math.random() * 16,
        vy: 18 + Math.random() * 24,
        size: 2.6 + Math.random() * 2.8,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 2.2,
        phase: Math.random() * Math.PI * 2,
        // Alternate Hoa Mai Vàng (gold) & Hoa Đào Hồng (blossom pink)
        color: idx % 2 === 0 ? "rgba(253, 224, 71, 0.78)" : "rgba(253, 164, 175, 0.76)"
      }));
    }

    function resize() {
      if (!canvas || !overlayEl) return;
      const rect = overlayEl.getBoundingClientRect();
      W = Math.max(320, Math.ceil(rect.width || window.innerWidth));
      H = Math.max(480, Math.ceil(rect.height || window.innerHeight));
      isMobile = W < 768;
      // Cap DPR on mobile for silky 60fps
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      maxParticles = isMobile ? 150 : 250;

      canvas.width = Math.max(1, Math.floor(W * dpr));
      canvas.height = Math.max(1, Math.floor(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      renderStaticBackdrop();
      initPetals();
    }

    onResizeRef = resize;
    resize();
    window.addEventListener("resize", onResizeRef);
    if (window.visualViewport) window.visualViewport.addEventListener("resize", onResizeRef);

    function spawnRocket(targetX, targetY) {
      if (rockets.length >= (isMobile ? 6 : 10)) return;
      const tx = typeof targetX === "number" ? targetX : W * (0.14 + Math.random() * 0.72);
      const ty = typeof targetY === "number" ? targetY : H * (0.12 + Math.random() * 0.34);
      const sx = tx + (Math.random() - 0.5) * Math.min(110, W * 0.14);
      const sy = H + 8;
      rockets.push({
        x: sx,
        y: sy,
        px: sx,
        py: sy,
        sx,
        sy,
        tx,
        ty,
        age: 0,
        duration: 0.52 + Math.random() * 0.28,
        palette: PALETTES[Math.floor(Math.random() * PALETTES.length)]
      });
    }

    function explode(x, y, palette) {
      const budgetRatio = particles.length > maxParticles * 0.7 ? 0.5 : 1;
      const scale = isMobile ? 0.72 : 1;
      flashes.push({ x, y, r: 10, maxR: isMobile ? 54 : 82, alpha: 0.42 });

      const roll = Math.random();
      if (roll < 0.24) {
        // Heart blossom burst
        const count = Math.round((isMobile ? 28 : 42) * budgetRatio);
        for (let i = 0; i < count; i++) {
          const a = (i / count) * Math.PI * 2;
          const hx = 16 * Math.pow(Math.sin(a), 3);
          const hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
          particles.push({
            x, y, px: x, py: y,
            vx: hx * 1.55 * scale,
            vy: hy * 1.55 * scale,
            color: palette[i % palette.length],
            size: 2.1,
            life: 0,
            maxLife: 1.1 + Math.random() * 0.45,
            drag: 0.955,
            gravity: 40,
            twinkle: true
          });
        }
      } else if (roll < 0.54) {
        // Concentric Ruby-Gold Ring
        const outer = Math.round((isMobile ? 26 : 38) * budgetRatio);
        const inner = Math.round((isMobile ? 14 : 20) * budgetRatio);
        const spBase = (155 + Math.random() * 55) * scale;
        for (let i = 0; i < outer; i++) {
          const a = (i / outer) * Math.PI * 2;
          const sp = spBase * (0.94 + Math.random() * 0.12);
          particles.push({
            x, y, px: x, py: y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            color: palette[i % 2 === 0 ? 1 : 2],
            size: 2.2,
            life: 0,
            maxLife: 1.05 + Math.random() * 0.4,
            drag: 0.952,
            gravity: 52,
            twinkle: true
          });
        }
        for (let i = 0; i < inner; i++) {
          const a = (i / inner) * Math.PI * 2;
          particles.push({
            x, y, px: x, py: y,
            vx: Math.cos(a) * spBase * 0.52,
            vy: Math.sin(a) * spBase * 0.52,
            color: palette[0],
            size: 1.8,
            life: 0,
            maxLife: 0.85 + Math.random() * 0.3,
            drag: 0.95,
            gravity: 42,
            twinkle: false
          });
        }
      } else {
        // Royal Golden Willow / Chrysanthemum
        const isWillow = roll > 0.76;
        const count = Math.round((isMobile ? 34 : 52) * budgetRatio);
        const maxSp = (isWillow ? 195 : 175) * scale;
        for (let i = 0; i < count; i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = (0.3 + Math.random() * 0.7) * maxSp;
          particles.push({
            x, y, px: x, py: y,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp,
            color: isWillow ? (i % 3 === 0 ? "#fffbeb" : "#fbbf24") : palette[i % palette.length],
            size: 1.9 + Math.random() * 1.1,
            life: 0,
            maxLife: isWillow ? 1.4 + Math.random() * 0.55 : 1.05 + Math.random() * 0.45,
            drag: isWillow ? 0.964 : 0.952,
            gravity: isWillow ? 72 : 50,
            twinkle: true
          });
        }
      }

      if (particles.length > maxParticles) {
        particles.splice(0, particles.length - maxParticles);
      }
    }

    function launchFinale() {
      const ratios = isMobile ? [0.2, 0.5, 0.8] : [0.16, 0.33, 0.5, 0.67, 0.84];
      ratios.forEach((ratio, idx) => {
        setTimeout(() => {
          if (!overlayEl) return;
          spawnRocket(W * ratio, H * (0.14 + (idx % 2) * 0.1));
        }, idx * 140);
      });
    }

    launchFnRef = () => spawnRocket();
    finaleFnRef = launchFinale;

    canvas.addEventListener("pointerdown", (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = Math.min(H * 0.64, Math.max(40, e.clientY - rect.top));
      spawnRocket(x, y);
    });

    onKeyRef = (e) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyRef);

    // Immediate opening Tết firework salvo
    setTimeout(() => { if (overlayEl) spawnRocket(W * 0.25, H * 0.22); }, 100);
    setTimeout(() => { if (overlayEl) spawnRocket(W * 0.75, H * 0.20); }, 320);
    setTimeout(() => { if (overlayEl) spawnRocket(W * 0.50, H * 0.15); }, 580);

    let lastTs = performance.now();
    let autoTimer = 0;

    function frame(now) {
      if (!overlayEl) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      const t = now / 1000;

      // 1-call static sky + skyline blit (zero per-frame gradient allocation!)
      ctx.drawImage(bgCanvas, 0, 0, W, H);

      // Gently drifting Hoa Mai & Hoa Đào petals
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.vy * dt;
        p.x += (p.vx + Math.sin(t * 1.4 + p.phase) * 14) * dt;
        p.rot += p.vrot * dt;
        if (p.y > H + 12) {
          p.y = -10;
          p.x = Math.random() * W;
        }
        if (p.x > W + 12) p.x = -10;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Auto-launch festive fireworks
      autoTimer += dt;
      if (autoTimer >= (isMobile ? 1.15 : 0.92)) {
        autoTimer = 0;
        spawnRocket();
      }

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // Launching rockets
      ctx.lineCap = "round";
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.age += dt;
        const p = Math.min(1, r.age / r.duration);
        const ease = 1 - Math.pow(1 - p, 2.2);
        r.px = r.x;
        r.py = r.y;
        r.x = r.sx + (r.tx - r.sx) * ease;
        r.y = r.sy + (r.ty - r.sy) * ease;

        ctx.strokeStyle = "rgba(254, 240, 138, 0.85)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(r.px, r.py);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.3, 0, Math.PI * 2);
        ctx.fill();

        if (p >= 1) {
          explode(r.tx, r.ty, r.palette);
          rockets.splice(i, 1);
        }
      }

      // Lightweight explosion flash rings
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        f.r += (f.maxR - f.r) * Math.min(1, dt * 10);
        f.alpha -= dt * 1.8;
        if (f.alpha <= 0.02) {
          flashes.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(254, 240, 138, ${(f.alpha * 0.45).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Firework sparks (zero trail array GC — fast 1-segment luminous streak + head)
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.life += dt;
        if (pt.life >= pt.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        pt.px = pt.x;
        pt.py = pt.y;
        const drag = Math.pow(pt.drag, dt * 60);
        pt.vx *= drag;
        pt.vy = pt.vy * drag + pt.gravity * dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;

        const prog = pt.life / pt.maxLife;
        let alpha = 1 - prog * prog;
        if (pt.twinkle && prog > 0.45) {
          alpha *= 0.45 + 0.55 * Math.sin(t * 26 + i * 1.7);
        }
        if (alpha <= 0.03) continue;

        ctx.globalAlpha = alpha;
        ctx.strokeStyle = pt.color;
        ctx.lineWidth = Math.max(1, pt.size * (1 - prog * 0.4));
        ctx.beginPath();
        ctx.moveTo(pt.px, pt.py);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();

        ctx.fillStyle = prog < 0.22 ? "#ffffff" : pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, Math.max(0.9, pt.size * 0.65), 0, Math.PI * 2);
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
  window.__xmasIntro = api;

  let mutedUntil = 0;
  try {
    mutedUntil = Number(localStorage.getItem(MUTE_KEY) || 0);
  } catch {}
  if (Date.now() >= mutedUntil) {
    open();
  }
})();
