(() => {
  const CONFIG = window.QUIZ_CONFIG || {};
  const LESSONS = window.QUIZ_LESSONS || [];
  const ALL_QUESTIONS = window.QUIZ_DATA || [];
  const QUIZ_15M_QUESTIONS = window.QUIZ_15M_DATA || [];

  const svgIcon = (d) =>
    `<svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;

  const ICONS = {
    trophy: svgIcon('<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>'),
    copy: svgIcon('<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'),
    refresh: svgIcon('<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>'),
    home: svgIcon('<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>'),
    sun: svgIcon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'),
    moon: svgIcon('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'),
    user: svgIcon('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
    save: svgIcon('<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/>'),
    settings: svgIcon('<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'),
    arrowLeft: svgIcon('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>'),
    list: svgIcon('<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>'),
    check: svgIcon('<path d="M20 6 9 17l-5-5"/>'),
    x: svgIcon('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),
    crown: svgIcon('<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>'),
    medal: svgIcon('<path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"/><path d="M11 12 5.12 2.2"/><path d="m13 12 5.88-9.8"/><path d="M8 7h8"/><circle cx="12" cy="17" r="5"/><path d="M12 18v-2h-.5"/>'),
    sparkles: svgIcon('<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>'),
    zap: svgIcon('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
    flame: svgIcon('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),
    target: svgIcon('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'),
    arrowRight: svgIcon('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'),
    clock: svgIcon('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>')
  };

  const STUDY_TIPS = Array.isArray(CONFIG.STUDY_TIPS) && CONFIG.STUDY_TIPS.length > 0
    ? CONFIG.STUDY_TIPS
    : [
        "Thẻ <td> tạo ô dữ liệu, còn <th> tạo ô tiêu đề in đậm và căn giữa mặc định.",
        "Thuộc tính colspan gộp cột theo chiều ngang, rowspan gộp hàng theo chiều dọc.",
        "Trong CSS, bộ chọn lớp dùng dấu chấm (.ten-lop), còn ID dùng dấu thăng (#ten-id).",
        "Thuộc tính target=\"_blank\" trong thẻ <a> giúp mở liên kết ở một tab trình duyệt mới.",
        "Input type=\"password\" tự động ẩn ký tự nhập vào dưới dạng dấu chấm tròn.",
        "Mẹo Đua Top 1: Ôn từng bài trước để thuộc đáp án, rồi bấm Đua Top 1 để tối ưu tốc độ!"
      ];

  const LESSON_ACCENTS = [
    { dot: "bg-indigo-500", text: "text-indigo-600 dark:text-indigo-400", ring: "hover:border-indigo-400/60 dark:hover:border-indigo-400/50" },
    { dot: "bg-sky-500", text: "text-sky-600 dark:text-sky-400", ring: "hover:border-sky-400/60 dark:hover:border-sky-400/50" },
    { dot: "bg-violet-500", text: "text-violet-600 dark:text-violet-400", ring: "hover:border-violet-400/60 dark:hover:border-violet-400/50" },
    { dot: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400", ring: "hover:border-emerald-400/60 dark:hover:border-emerald-400/50" },
    { dot: "bg-amber-500", text: "text-amber-600 dark:text-amber-400", ring: "hover:border-amber-400/60 dark:hover:border-amber-400/50" },
    { dot: "bg-cyan-500", text: "text-cyan-600 dark:text-cyan-400", ring: "hover:border-cyan-400/60 dark:hover:border-cyan-400/50" }
  ];

  const ADMIN_PIN_SALT = "b1n-adm-v2-salt-7e91d4a8c3";
  const ADMIN_PIN_ITERATIONS = 150000;
  const ADMIN_PIN_HASH_HEX = "a8f4d591110aa35a6580b0cd052861e19c4f8de189edb657e98c3f5612d136fb";
  const DANH_VERIFIED_TOKEN = "danh_v1_" + ADMIN_PIN_HASH_HEX.slice(0, 16);

  function isProtectedDanhName(name) {
    const clean = String(name || "").normalize("NFC").trim();
    if (!clean) return false;
    return /(^|[\s._\-()\[\]])danh($|[\s._\-()\[\]])/i.test(clean);
  }

  function isDanhVerified() {
    try {
      if (localStorage.getItem("tin12_danh_verified_v1") === DANH_VERIFIED_TOKEN) return true;
      if (sessionStorage.getItem("admin_authenticated") === "true") return true;
    } catch {}
    return false;
  }

  function markDanhVerified() {
    try {
      localStorage.setItem("tin12_danh_verified_v1", DANH_VERIFIED_TOKEN);
      sessionStorage.setItem("admin_authenticated", "true");
    } catch {}
  }

  async function deriveAdminPinHex(pin) {
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt: enc.encode(ADMIN_PIN_SALT), iterations: ADMIN_PIN_ITERATIONS, hash: "SHA-256" },
      keyMaterial,
      256
    );
    return Array.from(new Uint8Array(bits)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function timingSafeStrEqual(a, b) {
    if (a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    return diff === 0;
  }

  const VN_FLAG_SVG = `<svg class="vip-vn-flag" viewBox="0 0 30 20" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="0.6" y="0.6" width="28.8" height="18.8" rx="3.2" fill="#da251d" stroke="rgba(255,222,0,0.75)" stroke-width="1.2"/><rect x="1.2" y="1.2" width="27.6" height="8" rx="2.6" fill="rgba(255,255,255,0.15)"/><polygon points="15,4.4 16.26,8.27 20.33,8.27 17.04,10.66 18.29,14.53 15,12.14 11.71,14.53 12.96,10.66 9.67,8.27 13.74,8.27" fill="#ffde00"/></svg>`;

  function ensureVipDanhStyles() {
    if (document.getElementById("vip-danh-styles")) return;
    const style = document.createElement("style");
    style.id = "vip-danh-styles";
    style.textContent = `
      @keyframes vipShimmerSweep {
        0%   { background-position: 100% 0, 0% 50%; }
        12%  { background-position: 92% 0, 24% 50%; }
        62%  { background-position: 8% 0, 124% 50%; }
        74%  { background-position: 0% 0, 148% 50%; }
        100% { background-position: 0% 0, 200% 50%; }
      }
      @keyframes vipVnGlow {
        0%, 100% { filter: drop-shadow(0 0 6px rgba(239, 35, 60, 0.56)) drop-shadow(0 0 11px rgba(255, 222, 0, 0.28)); }
        50%      { filter: drop-shadow(0 0 8px rgba(255, 222, 0, 0.7)) drop-shadow(0 0 14px rgba(220, 38, 38, 0.42)); }
      }
      @keyframes vipFlagWave {
        0%, 100% { transform: translateY(0) rotate(-2deg) scale(1); filter: drop-shadow(0 0 5px rgba(218, 37, 29, 0.65)); }
        50%      { transform: translateY(-1px) rotate(2deg) scale(1.06); filter: drop-shadow(0 0 8px rgba(255, 222, 0, 0.75)); }
      }
      .vip-danh-wrap {
        display: inline-flex;
        align-items: center;
        gap: 0.38rem;
        position: relative;
        vertical-align: middle;
        max-width: 100%;
      }
      .vip-danh-crown {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        animation: vipFlagWave 2.8s ease-in-out infinite;
        flex-shrink: 0;
      }
      .vip-vn-flag {
        width: 1.38em;
        height: 0.92em;
        min-width: 19px;
        min-height: 13px;
        display: block;
      }
      .vip-danh-text {
        display: inline-block;
        position: relative;
        font-weight: 900;
        letter-spacing: 0.015em;
        background-image:
          linear-gradient(
            112deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0) 36%,
            rgba(255, 250, 200, 0.28) 41%,
            rgba(255, 255, 255, 0.92) 43%,
            rgba(255, 255, 255, 0.16) 44.8%,
            #ffffff 47.5%,
            #fff9c4 49.5%,
            rgba(255, 255, 255, 0.15) 52%,
            rgba(255, 255, 255, 0.88) 54.2%,
            rgba(255, 255, 255, 0) 58%,
            rgba(255, 255, 255, 0) 100%
          ),
          linear-gradient(
            95deg,
            #dc2626 0%,
            #eab308 24%,
            #b91c1c 48%,
            #f59e0b 72%,
            #dc2626 100%
          );
        background-size: 320% 100%, 200% 100%;
        background-repeat: no-repeat, repeat;
        background-position: 100% 0, 0% 50%;
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent !important;
        -webkit-text-fill-color: transparent;
        animation: vipShimmerSweep 2.25s linear infinite, vipVnGlow 3.2s ease-in-out infinite;
        will-change: background-position, filter;
      }
      .dark .vip-danh-text {
        background-image:
          linear-gradient(
            112deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0) 36%,
            rgba(255, 250, 200, 0.3) 41%,
            rgba(255, 255, 255, 0.94) 43%,
            rgba(255, 255, 255, 0.18) 44.8%,
            #ffffff 47.5%,
            #fff9c4 49.5%,
            rgba(255, 255, 255, 0.16) 52%,
            rgba(255, 255, 255, 0.9) 54.2%,
            rgba(255, 255, 255, 0) 58%,
            rgba(255, 255, 255, 0) 100%
          ),
          linear-gradient(
            95deg,
            #ff2e2e 0%,
            #ffde00 24%,
            #ff3b30 48%,
            #fff066 72%,
            #ff2e2e 100%
          );
      }
      .vip-danh-row {
        background: linear-gradient(90deg, rgba(218, 37, 29, 0.13), rgba(255, 222, 0, 0.09), rgba(218, 37, 29, 0.04), transparent) !important;
        box-shadow: inset 2.5px 0 0 #ffde00;
      }
      .vip-danh-row:hover {
        background: linear-gradient(90deg, rgba(218, 37, 29, 0.19), rgba(255, 222, 0, 0.14), rgba(218, 37, 29, 0.07), transparent) !important;
      }
    `;
    document.head.appendChild(style);
  }

  function isVipDanhEntry(entry) {
    return Boolean(entry && entry.isVipDanh === true);
  }

  function renderDisplayName(name, isVip) {
    const safe = escapeHtml(name || "");
    if (!isVip) return safe;
    return `<span class="vip-danh-wrap" title="Admin VIP Việt Nam đã xác thực"><span class="vip-danh-crown" aria-hidden="true">${VN_FLAG_SVG}</span><span class="vip-danh-text truncate">${safe}</span></span>`;
  }

  const STORAGE_PREFIX = CONFIG.STORAGE_PREFIX || "tin12";
  const STORAGE_KEYS = {
    THEME: "tin12_theme",
    PLAYER: "tin12_player",
    DRAFT: `${STORAGE_PREFIX}_draft_v1`,
    LOCAL_LB: `${STORAGE_PREFIX}_local_leaderboard_v2`,
    LOCAL_LB_15M: `${STORAGE_PREFIX}_local_leaderboard_15m_v2`,
    WRONG_BANK: `${STORAGE_PREFIX}_wrong_v1`,
    HISTORY: `${STORAGE_PREFIX}_history_v1`,
    DEVICE_ID: "tin12_device_id_v1"
  };

  function savePlayerCookie(player) {
    try {
      const encoded = encodeURIComponent(JSON.stringify(player || { name: "", className: "" }));
      document.cookie = `${STORAGE_KEYS.PLAYER}=${encoded}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {}
  }

  function loadPlayerCookie() {
    try {
      const prefix = `${STORAGE_KEYS.PLAYER}=`;
      const parts = document.cookie ? document.cookie.split(";") : [];
      for (const raw of parts) {
        const part = raw.trim();
        if (part.startsWith(prefix)) {
          const parsed = JSON.parse(decodeURIComponent(part.slice(prefix.length)));
          if (parsed && typeof parsed === "object") return parsed;
        }
      }
    } catch {}
    return null;
  }

  function loadSavedPlayer() {
    const fromLs = loadJSON(STORAGE_KEYS.PLAYER, null);
    if (fromLs && (fromLs.name || fromLs.className)) {
      return { name: String(fromLs.name || ""), className: String(fromLs.className || "") };
    }
    const fromCookie = loadPlayerCookie();
    if (fromCookie && (fromCookie.name || fromCookie.className)) {
      const normalized = { name: String(fromCookie.name || ""), className: String(fromCookie.className || "") };
      saveJSON(STORAGE_KEYS.PLAYER, normalized);
      return normalized;
    }
    return { name: "", className: "" };
  }

  function persistPlayer(player) {
    saveJSON(STORAGE_KEYS.PLAYER, player);
    savePlayerCookie(player);
  }

  const savedPlayer = loadSavedPlayer();

  const initialTab = (() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if ((params.get("tab") === "quiz15" || window.location.hash === "#quiz15") && QUIZ_15M_QUESTIONS.length > 0) {
        return "quiz15";
      }
    } catch {}
    return "home";
  })();

  const state = {
    view: initialTab, // "home" | "quiz15" | "quiz" | "results"
    returnView: initialTab, // "home" | "quiz15"
    theme: localStorage.getItem(STORAGE_KEYS.THEME) || "dark",
    player: savedPlayer,
    clientIp: "",
    editingProfile: !savedPlayer.name,
    mode: "full", // "full" | "lesson" | "retry" | "wrong_bank"
    shuffleQuestions: false,
    activeLessonId: null,
    questions: [],
    answers: {},
    startedAt: null,
    elapsedMs: 0,
    timerInterval: null,
    result: null,
    reviewFilter: "all", // "all" | "wrong" | "correct"
    leaderboard: [],
    leaderboardLoading: false,
    leaderboardSource: CONFIG.LEADERBOARD_API_URL ? "online" : "local",
    leaderboardError: "",
    leaderboardNotice: CONFIG.LEADERBOARD_NOTICE || "",
    leaderboard15: [],
    leaderboard15Loading: false,
    leaderboard15Source: CONFIG.LEADERBOARD_15M_API_URL ? "online" : "local",
    leaderboard15Error: "",
    leaderboard15Notice: CONFIG.LEADERBOARD_NOTICE || "",
    showSubmitLbModal: false,
    showManualLbModal: false,
    submitLbTimer: null,
    mobileNavOpen: false,
    setupModalOpen: false,
    historyModalOpen: false,
    racePickerOpen: false,
    danhAuthModal: null, // { targetName, onSuccess, error, loading }
    honorEntry: null,
    tipIndex: Math.floor(Math.random() * STUDY_TIPS.length),
    toast: null,
    toastTimer: null,
    toastHideTimer: null,
    showAdminNotice: false,
    adminNoticeTimer: null,
    islandExpanded: false,
    islandCompleted: false,
    islandTimer: null,
    islandHideTimer: null
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage quota errors
    }
  }

  function applyTheme() {
    if (state.theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    const btn = document.getElementById("theme-toggle-btn");
    if (btn) btn.setAttribute("aria-checked", String(state.theme === "dark"));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatRichText(str) {
    const escaped = escapeHtml(str);
    return escaped.replace(/(&lt;\/?[a-zA-Z][^&]*?&gt;)/g, '<code class="code-pill">$1</code>');
  }

  function formatTime(ms) {
    const safeMs = Math.max(0, Number(ms) || 0);
    const totalSeconds = Math.floor(safeMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const tenths = Math.floor((safeMs % 1000) / 100);
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${tenths}`;
  }

  function formatTimeCompact(ms) {
    const safeMs = Math.max(0, Number(ms) || 0);
    const totalSeconds = Math.floor(safeMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const tenths = Math.floor((safeMs % 1000) / 100);
    if (minutes > 0) {
      return `${minutes}p ${String(seconds).padStart(2, "0")}.${tenths}s`;
    }
    return `${seconds}.${tenths}s`;
  }

  function showToast(message, type = "info") {
    if (state.toastTimer) {
      clearTimeout(state.toastTimer);
      state.toastTimer = null;
    }
    if (state.toastHideTimer) {
      clearTimeout(state.toastHideTimer);
      state.toastHideTimer = null;
    }
    state.toast = { message, type };
    renderToastIntoRoot();
    state.toastTimer = setTimeout(() => {
      const pill = document.getElementById("toast-pill");
      if (pill) pill.classList.add("toast-out");
      state.toastHideTimer = setTimeout(() => {
        if (state.toast && state.toast.message === message) {
          state.toast = null;
          renderToastIntoRoot();
        }
        state.toastHideTimer = null;
      }, 220);
      state.toastTimer = null;
    }, 3000);
  }

  function syncInputsToPlayer() {
    const nameInput = document.getElementById("player-name");
    const classInput = document.getElementById("player-class");
    if (nameInput) state.player.name = nameInput.value.trim();
    if (classInput) state.player.className = classInput.value.trim();
    if (!isProtectedDanhName(state.player.name) || isDanhVerified()) {
      persistPlayer(state.player);
    }
  }

  function openDanhAuthModal(targetName, onSuccess) {
    state.danhAuthModal = {
      targetName: String(targetName || "Danh").trim(),
      onSuccess: typeof onSuccess === "function" ? onSuccess : null,
      error: "",
      loading: false
    };
    renderModal();
    setTimeout(() => {
      const inp = document.getElementById("danh-auth-pin-input");
      if (inp) inp.focus();
    }, 60);
  }

  function closeDanhAuthModal() {
    state.danhAuthModal = null;
    renderModal();
  }

  async function upgradeExistingDanhEntryOnBoard(boardKey) {
    const meta = getBoardMeta(boardKey);
    if (!meta.apiUrl || (CONFIG.LEADERBOARD_PROVIDER || "apps-script") !== "textdb") return;
    try {
      const ip = await resolveClientIp();
      const payload = await fetchTextDbPayloadWithRetry(meta.apiUrl, 1);
      const list = Array.isArray(payload.entries) ? payload.entries : [];
      let changed = false;
      const next = list.map((e) => {
        if (e && isProtectedDanhName(e.name) && ((ip && e.ip === ip) || String(e.name || "").trim().toLowerCase() === String(state.player.name || "").trim().toLowerCase()) && !e.isVipDanh) {
          changed = true;
          return { ...e, isVipDanh: true };
        }
        return e;
      });
      if (!changed) return;
      const bodyObj = { entries: next };
      if (typeof payload.notice === "string" && payload.notice) bodyObj.notice = payload.notice;
      const postRes = await fetch(meta.apiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(bodyObj)
      });
      if (postRes.ok) {
        setBoardState(meta.key, { entries: mergeEntriesByIp(next).entries });
        saveJSON(meta.storageKey, mergeEntriesByIp(next).entries.slice(0, 100));
        render();
      }
    } catch {}
  }

  async function submitDanhAuth() {
    if (!state.danhAuthModal || state.danhAuthModal.loading) return;
    const inp = document.getElementById("danh-auth-pin-input");
    const pin = (inp ? inp.value : "").trim();
    if (!pin) {
      state.danhAuthModal.error = "Vui lòng nhập mật khẩu Admin!";
      renderModal();
      return;
    }
    state.danhAuthModal.loading = true;
    state.danhAuthModal.error = "";
    renderModal();
    try {
      const hex = await deriveAdminPinHex(pin);
      if (timingSafeStrEqual(hex, ADMIN_PIN_HASH_HEX)) {
        markDanhVerified();
        const cb = state.danhAuthModal.onSuccess;
        state.danhAuthModal = null;
        renderModal();
        fireConfetti(true);
        showToast("👑 Xác thực thành công! Hiệu ứng 7 màu lấp lánh đã kích hoạt.", "success");
        upgradeExistingDanhEntryOnBoard("hk1");
        if (QUIZ_15M_QUESTIONS.length > 0) upgradeExistingDanhEntryOnBoard("15m");
        if (cb) cb();
        else render();
      } else {
        state.danhAuthModal.loading = false;
        state.danhAuthModal.error = "Sai mật khẩu! Chỉ Admin mới được dùng tên Danh.";
        renderModal();
        setTimeout(() => {
          const el = document.getElementById("danh-auth-pin-input");
          if (el) { el.focus(); el.select(); }
        }, 40);
      }
    } catch {
      state.danhAuthModal.loading = false;
      state.danhAuthModal.error = "Trình duyệt cần HTTPS hoặc localhost để xác thực mật khẩu.";
      renderModal();
    }
  }

  function saveLoginProfile() {
    syncInputsToPlayer();
    if (!state.player.name) {
      showToast("Vui lòng nhập Họ và tên để lưu đăng nhập!", "error");
      const nameInput = document.getElementById("player-name");
      if (nameInput) nameInput.focus();
      return;
    }
    if (isProtectedDanhName(state.player.name) && !isDanhVerified()) {
      openDanhAuthModal(state.player.name, () => {
        persistPlayer(state.player);
        state.editingProfile = false;
        render();
      });
      return;
    }
    persistPlayer(state.player);
    state.editingProfile = false;
    render();
    showToast(`Đã lưu "${state.player.name}" dùng chung cho mọi môn & chế độ`, "success");
  }

  function syncPlayerAcrossSubjects() {
    const latest = loadSavedPlayer();
    if (latest.name !== state.player.name || latest.className !== state.player.className) {
      state.player = latest;
      if (latest.name) state.editingProfile = false;
      render();
    }
  }

  function startEditProfile() {
    state.editingProfile = true;
    if (state.view !== "home" && state.view !== "quiz15") {
      if (state.view === "quiz") {
        if (!window.confirm("Bạn muốn thoát về trang chủ để đổi tên? Tiến độ đang làm vẫn được lưu.")) {
          return;
        }
        stopTimer();
        saveDraft();
      }
      state.view = state.returnView || "home";
    }
    render();
    setTimeout(() => {
      const nameInput = document.getElementById("player-name");
      if (nameInput) nameInput.focus();
    }, 50);
  }

  function getQuestionPoints(q) {
    return q.type === "tf" ? q.statements.length : 1;
  }

  function countTotalPoints(questions) {
    return questions.reduce((sum, q) => sum + getQuestionPoints(q), 0);
  }

  function normalizeShortAnswer(val) {
    return String(val == null ? "" : val)
      .trim()
      .replace(/\s+/g, "")
      .replace(/,/g, ".")
      .toLowerCase();
  }

  function isShortAnswerCorrect(userAns, q) {
    const normUser = normalizeShortAnswer(userAns);
    if (!normUser) return false;
    const accepted = Array.isArray(q.acceptAnswers) && q.acceptAnswers.length > 0
      ? q.acceptAnswers
      : [q.answer];
    return accepted.some((ans) => {
      const normAns = normalizeShortAnswer(ans);
      if (normUser === normAns) return true;
      const numUser = Number(normUser);
      const numAns = Number(normAns);
      return Number.isFinite(numUser) && Number.isFinite(numAns) && Math.abs(numUser - numAns) < 1e-9;
    });
  }

  function isQuestionAnswered(q) {
    const ans = state.answers[q.id];
    if (q.type === "mcq") {
      return typeof ans === "string" && ans.length > 0;
    }
    if (q.type === "short") {
      return typeof ans === "string" && ans.trim().length > 0;
    }
    if (q.type === "tf") {
      return ans && q.statements.every((s) => typeof ans[s.key] === "boolean");
    }
    return false;
  }

  function isQuestionPartiallyAnswered(q) {
    const ans = state.answers[q.id];
    if (q.type === "mcq") return typeof ans === "string" && ans.length > 0;
    if (q.type === "short") return typeof ans === "string" && ans.trim().length > 0;
    if (q.type === "tf") {
      return ans && q.statements.some((s) => typeof ans[s.key] === "boolean");
    }
    return false;
  }

  function evaluateQuestion(q, userAns) {
    if (q.type === "mcq") {
      const correct = userAns === q.answer ? 1 : 0;
      return {
        correct,
        total: 1,
        isFullCorrect: correct === 1,
        isUnanswered: !userAns
      };
    }
    if (q.type === "short") {
      const hasAns = typeof userAns === "string" && userAns.trim().length > 0;
      const correct = hasAns && isShortAnswerCorrect(userAns, q) ? 1 : 0;
      return {
        correct,
        total: 1,
        isFullCorrect: correct === 1,
        isUnanswered: !hasAns
      };
    }
    let correct = 0;
    let answeredCount = 0;
    q.statements.forEach((s) => {
      if (userAns && typeof userAns[s.key] === "boolean") {
        answeredCount++;
        if (userAns[s.key] === s.answer) correct++;
      }
    });
    return {
      correct,
      total: q.statements.length,
      isFullCorrect: correct === q.statements.length,
      isUnanswered: answeredCount === 0
    };
  }

  function startTimer() {
    stopTimer();
    const baseElapsed = state.elapsedMs || 0;
    const startWall = Date.now();
    state.startedAt = startWall;
    state.timerInterval = setInterval(() => {
      state.elapsedMs = baseElapsed + (Date.now() - startWall);
      const timerEl = document.getElementById("live-timer");
      if (timerEl) {
        timerEl.textContent = formatTime(state.elapsedMs);
      }
      const islandTimerEl = document.getElementById("island-timer");
      if (islandTimerEl) {
        islandTimerEl.textContent = formatTime(state.elapsedMs);
      }
    }, 100);
  }

  function stopTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function saveDraft() {
    if (state.view !== "quiz") return;
    saveJSON(STORAGE_KEYS.DRAFT, {
      mode: state.mode,
      activeLessonId: state.activeLessonId,
      questionIds: state.questions.map((q) => q.id),
      answers: state.answers,
      elapsedMs: state.elapsedMs,
      savedAt: Date.now()
    });
  }

  function clearDraft() {
    localStorage.removeItem(STORAGE_KEYS.DRAFT);
  }

  function findQuestionById(id) {
    return ALL_QUESTIONS.find((q) => q.id === id) || QUIZ_15M_QUESTIONS.find((q) => q.id === id);
  }

  function restoreDraftIfAny() {
    const draft = loadJSON(STORAGE_KEYS.DRAFT, null);
    if (!draft || !Array.isArray(draft.questionIds) || draft.questionIds.length === 0) {
      return null;
    }
    const qs = draft.questionIds
      .map((id) => findQuestionById(id))
      .filter(Boolean);
    if (qs.length === 0) return null;
    return { ...draft, questions: qs };
  }

  function getHistoryList() {
    const raw = loadJSON(STORAGE_KEYS.HISTORY, []);
    return Array.isArray(raw) ? raw : [];
  }

  function getModeDisplayLabel(mode, activeLessonId, count) {
    if (mode === "full") {
      const lesson = activeLessonId ? LESSONS.find((l) => l.id === activeLessonId) : null;
      return lesson ? `Đua Top 1 • ${lesson.name} (${count} câu)` : `Đua Top 1 (${count} câu)`;
    }
    if (mode === "quiz15") return `Ôn 15 phút (${count} câu)`;
    if (mode === "quiz15_mcq") return "Ôn 15 phút • Phần I";
    if (mode === "quiz15_tf") return "Ôn 15 phút • Phần II";
    if (mode === "wrong_bank") return `Sổ tay câu sai (${count} câu)`;
    if (mode === "retry") return `Làm lại câu sai (${count} câu)`;
    const lesson = LESSONS.find((l) => l.id === activeLessonId);
    return lesson ? `Ôn ${lesson.name}` : `Bài làm (${count} câu)`;
  }

  function formatHistoryDate(iso) {
    try {
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return "";
      const hh = String(d.getHours()).padStart(2, "0");
      const mm = String(d.getMinutes()).padStart(2, "0");
      const dd = String(d.getDate()).padStart(2, "0");
      const mo = String(d.getMonth() + 1).padStart(2, "0");
      return `${hh}:${mm} • ${dd}/${mo}`;
    } catch {
      return "";
    }
  }

  function saveAttemptToHistory(attempt) {
    const list = getHistoryList();
    list.unshift(attempt);
    saveJSON(STORAGE_KEYS.HISTORY, list.slice(0, 25));
  }

  function openHistoryAttempt(attemptId) {
    const attempt = getHistoryList().find((item) => item.id === attemptId);
    if (!attempt || !Array.isArray(attempt.questionIds)) {
      showToast("Không tìm thấy dữ liệu bài làm này.", "error");
      return;
    }
    const qs = attempt.questionIds.map((id) => findQuestionById(id)).filter(Boolean);
    if (qs.length === 0) {
      showToast("Bộ câu hỏi của bài làm này không còn khả dụng.", "error");
      return;
    }

    const perQuestion = {};
    const byLesson = {};
    LESSONS.forEach((l) => {
      byLesson[l.id] = { id: l.id, name: l.name, title: l.title, correct: 0, total: 0 };
    });

    let totalCorrect = 0;
    let totalPoints = 0;
    const savedAnswers = attempt.answers && typeof attempt.answers === "object" ? attempt.answers : {};

    qs.forEach((q) => {
      const ev = evaluateQuestion(q, savedAnswers[q.id]);
      perQuestion[q.id] = ev;
      totalCorrect += ev.correct;
      totalPoints += ev.total;
      if (byLesson[q.lessonId]) {
        byLesson[q.lessonId].correct += ev.correct;
        byLesson[q.lessonId].total += ev.total;
      }
    });

    const score10 = Number(((totalCorrect / Math.max(1, totalPoints)) * 10).toFixed(2));
    const wrongQuestions = qs.filter((q) => !perQuestion[q.id].isFullCorrect);

    state.mode = attempt.mode || "full";
    state.activeLessonId = attempt.activeLessonId || null;
    state.returnView = attempt.returnView || (String(attempt.mode || "").startsWith("quiz15") ? "quiz15" : "home");
    state.questions = qs;
    state.answers = { ...savedAnswers };
    state.elapsedMs = Number(attempt.timeMs) || 0;
    state.result = {
      correct: totalCorrect,
      total: totalPoints,
      score10,
      timeMs: Number(attempt.timeMs) || 0,
      perQuestion,
      byLesson: Object.values(byLesson).filter((x) => x.total > 0),
      wrongQuestions,
      submittedToLeaderboard: false,
      isNewBest: false,
      rank: attempt.rank || null,
      fromHistory: true,
      historyDate: attempt.createdAt,
      historyLabel: attempt.modeLabel
    };
    state.historyModalOpen = false;
    state.islandCompleted = false;
    state.reviewFilter = "all";
    state.view = "results";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function clearHistoryList() {
    if (!window.confirm("Bạn muốn xóa toàn bộ lịch sử làm bài trên máy này?")) return;
    saveJSON(STORAGE_KEYS.HISTORY, []);
    renderModal();
    render();
    showToast("Đã xóa lịch sử làm bài.", "info");
  }

  function getWrongBankIds() {
    const raw = loadJSON(STORAGE_KEYS.WRONG_BANK, []);
    const valid = new Set([...ALL_QUESTIONS, ...QUIZ_15M_QUESTIONS].map((q) => q.id));
    return Array.isArray(raw) ? raw.filter((id) => valid.has(id)) : [];
  }

  function updateWrongBank(questions, perQuestion) {
    const set = new Set(getWrongBankIds());
    questions.forEach((q) => {
      if (perQuestion[q.id]?.isFullCorrect) set.delete(q.id);
      else set.add(q.id);
    });
    saveJSON(STORAGE_KEYS.WRONG_BANK, Array.from(set));
  }

  function clearWrongBank() {
    localStorage.removeItem(STORAGE_KEYS.WRONG_BANK);
    showToast("Đã xóa sổ tay câu hay sai.", "info");
    render();
  }

  function toggleShuffleQuestions() {
    state.shuffleQuestions = !state.shuffleQuestions;
    showToast(state.shuffleQuestions ? "Đã bật trộn thứ tự câu hỏi" : "Đã tắt trộn câu (theo thứ tự đề cương)", "info");
    render();
  }

  function shuffleList(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function triggerAdminNotice() {
    if (state.adminNoticeTimer) clearTimeout(state.adminNoticeTimer);
    state.showAdminNotice = true;
    state.adminNoticeTimer = setTimeout(() => {
      dismissAdminNotice();
    }, 8500);
  }

  function dismissAdminNotice() {
    if (state.adminNoticeTimer) {
      clearTimeout(state.adminNoticeTimer);
      state.adminNoticeTimer = null;
    }
    state.showAdminNotice = false;
    const el = document.getElementById("admin-corner-notice");
    if (el) el.remove();
  }

  function startQuiz(mode, lessonId = null, customQuestions = null) {
    if (state.editingProfile) {
      syncInputsToPlayer();
    }

    if (mode === "full" || mode === "quiz15") {
      if (!state.player.name) {
        showToast("Vui lòng nhập Họ và Tên trước khi bắt đầu Đua Top 1!", "error");
        const nameInput = document.getElementById("player-name");
        if (nameInput) nameInput.focus();
        return;
      }
      if (isProtectedDanhName(state.player.name) && !isDanhVerified()) {
        openDanhAuthModal(state.player.name, () => {
          persistPlayer(state.player);
          state.editingProfile = false;
          startQuiz(mode, lessonId, customQuestions);
        });
        return;
      }
      state.editingProfile = false;
      persistPlayer(state.player);
      if (mode === "full" && CONFIG.RACE_SELECT_LESSON && !lessonId && LESSONS.length > 0) {
        state.racePickerOpen = true;
        renderModal();
        return;
      }
    }

    state.racePickerOpen = false;
    state.mode = mode;
    state.activeLessonId = lessonId;
    if (mode.startsWith("quiz15")) {
      state.returnView = "quiz15";
    } else if (mode !== "retry") {
      state.returnView = "home";
    }

    if (customQuestions) {
      state.questions = customQuestions;
    } else if (mode === "wrong_bank") {
      const ids = getWrongBankIds();
      state.questions = ids.map(findQuestionById).filter(Boolean);
      if (state.questions.length === 0) {
        showToast("Sổ tay câu hay sai đang trống!", "info");
        return;
      }
    } else if (mode === "quiz15") {
      state.questions = [...QUIZ_15M_QUESTIONS];
    } else if (mode === "quiz15_mcq") {
      state.questions = QUIZ_15M_QUESTIONS.filter((q) => q.type === "mcq");
    } else if (mode === "quiz15_tf") {
      state.questions = QUIZ_15M_QUESTIONS.filter((q) => q.type === "tf");
    } else if ((mode === "lesson" || (mode === "full" && CONFIG.RACE_SELECT_LESSON)) && lessonId) {
      state.questions = ALL_QUESTIONS.filter((q) => q.lessonId === lessonId);
    } else {
      state.questions = [...ALL_QUESTIONS];
    }

    if (state.shuffleQuestions && state.questions.length > 1) {
      state.questions = shuffleList(state.questions);
    }

    state.answers = {};
    state.elapsedMs = 0;
    state.result = null;
    state.reviewFilter = "all";
    state.mobileNavOpen = false;
    state.showSubmitLbModal = false;
    state.showManualLbModal = false;
    state.view = "quiz";
    state.islandExpanded = false;
    state.islandCompleted = false;
    if (state.islandTimer) clearTimeout(state.islandTimer);
    if (state.islandHideTimer) clearTimeout(state.islandHideTimer);
    saveDraft();
    startTimer();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resumeDraft() {
    const draft = restoreDraftIfAny();
    if (!draft) return;
    state.mode = draft.mode;
    state.activeLessonId = draft.activeLessonId;
    state.returnView = String(draft.mode || "").startsWith("quiz15") ? "quiz15" : "home";
    state.questions = draft.questions;
    state.answers = draft.answers || {};
    state.elapsedMs = draft.elapsedMs || 0;
    state.result = null;
    state.showSubmitLbModal = false;
    state.showManualLbModal = false;
    state.view = "quiz";
    state.islandExpanded = false;
    state.islandCompleted = false;
    if (state.islandTimer) clearTimeout(state.islandTimer);
    if (state.islandHideTimer) clearTimeout(state.islandHideTimer);
    startTimer();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setMcqAnswer(questionId, optionKey) {
    state.answers[questionId] = optionKey;
    saveDraft();
    const card = document.getElementById(`q-${questionId}`);
    if (card) {
      card.querySelectorAll("label[data-mcq-opt]").forEach((label) => {
        const isSelected = label.getAttribute("data-mcq-opt") === optionKey;
        label.setAttribute("data-selected", String(isSelected));
        label.className = `ux-opt-card flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer ${
          isSelected
            ? "border-indigo-500/80 bg-indigo-50/85 dark:bg-indigo-500/15 dark:border-indigo-400/70 shadow-sm shadow-indigo-500/10"
            : "border-slate-200/85 dark:border-white/10 bg-white/55 dark:bg-white/[0.02] hover:border-indigo-400/50 dark:hover:border-indigo-400/40"
        }`;
        const badge = label.querySelector("[data-opt-badge]");
        if (badge) {
          badge.className = `ux-opt-badge ${
            isSelected
              ? "bg-indigo-600 text-white dark:bg-indigo-400 dark:text-slate-950"
              : "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300"
          }`;
        }
      });
    }
    updateQuizProgressUI(questionId);
  }

  function setShortAnswer(questionId, value) {
    state.answers[questionId] = String(value == null ? "" : value);
    saveDraft();
    updateQuizProgressUI(questionId);
  }

  function setTfAnswer(questionId, stmtKey, value) {
    if (!state.answers[questionId] || typeof state.answers[questionId] !== "object") {
      state.answers[questionId] = {};
    }
    state.answers[questionId][stmtKey] = value;
    saveDraft();
    const card = document.getElementById(`q-${questionId}`);
    if (card) {
      card.querySelectorAll(`button[data-tf-stmt="${stmtKey}"]`).forEach((btn) => {
        const btnVal = btn.getAttribute("data-tf-val") === "true";
        const active = btnVal === value;
        if (btnVal) {
          btn.className = `btn flex-1 sm:flex-none px-3.5 py-2 sm:py-1.5 rounded-lg text-xs ${
            active
              ? "bg-gradient-to-b from-emerald-500 to-emerald-600 text-white border border-emerald-400/40 shadow-sm shadow-emerald-600/30"
              : "btn-glass hover:border-emerald-400/60"
          }`;
        } else {
          btn.className = `btn flex-1 sm:flex-none px-3.5 py-2 sm:py-1.5 rounded-lg text-xs ${
            active
              ? "bg-gradient-to-b from-rose-500 to-rose-600 text-white border border-rose-400/40 shadow-sm shadow-rose-600/30"
              : "btn-glass hover:border-rose-400/60"
          }`;
        }
      });
    }
    updateQuizProgressUI(questionId);
  }

  function updateQuizProgressUI(changedQuestionId = null) {
    const answeredCount = state.questions.filter(isQuestionAnswered).length;
    const progressEl = document.getElementById("quiz-progress-text");
    if (progressEl) {
      progressEl.textContent = `${answeredCount}/${state.questions.length} câu`;
    }
    const barEl = document.getElementById("quiz-progress-bar");
    if (barEl) {
      const ratio = answeredCount / Math.max(1, state.questions.length);
      barEl.style.transform = `scaleX(${ratio})`;
    }
    const islandTextEl = document.getElementById("island-progress-text");
    if (islandTextEl) {
      islandTextEl.textContent = `${answeredCount}/${state.questions.length} câu`;
    }
    const islandBarEl = document.getElementById("island-progress-bar");
    if (islandBarEl) {
      const ratio = answeredCount / Math.max(1, state.questions.length);
      islandBarEl.style.transform = `scaleX(${ratio})`;
    }
    const targets = changedQuestionId
      ? state.questions
          .map((q, idx) => ({ q, idx }))
          .filter(({ q }) => q.id === changedQuestionId)
      : state.questions.map((q, idx) => ({ q, idx }));

    targets.forEach(({ q, idx }) => {
      const btn = document.getElementById(`nav-btn-${q.id}`);
      const mBtn = document.getElementById(`mnav-btn-${q.id}`);
      const done = isQuestionAnswered(q);
      const partial = !done && isQuestionPartiallyAnswered(q);
      [btn, mBtn].forEach((el) => {
        if (!el) return;
        el.className = `btn-glide h-9 rounded-lg text-xs font-semibold border ${
          done
            ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
            : partial
            ? "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700"
            : "bg-white/80 text-slate-700 border-slate-200 hover:border-slate-300 dark:bg-slate-900/80 dark:text-slate-300 dark:border-slate-800"
        }`;
        el.textContent = String(idx + 1);
      });
    });
  }

  function openAutoHideLeaderboardModal() {
    if (state.submitLbTimer) {
      clearTimeout(state.submitLbTimer);
      state.submitLbTimer = null;
    }
    state.showSubmitLbModal = true;
    renderModal();
    state.submitLbTimer = setTimeout(() => {
      state.showSubmitLbModal = false;
      state.submitLbTimer = null;
      renderModal();
    }, 2000);
  }

  function closeSubmitLbModal() {
    if (state.submitLbTimer) {
      clearTimeout(state.submitLbTimer);
      state.submitLbTimer = null;
    }
    state.showSubmitLbModal = false;
    renderModal();
  }

  async function submitQuiz(force = false) {
    const unanswered = state.questions.filter((q) => !isQuestionAnswered(q)).length;
    if (!force && unanswered > 0) {
      const ok = window.confirm(
        `Bạn còn ${unanswered} câu chưa hoàn thành. Bạn có chắc chắn muốn nộp bài ngay không?`
      );
      if (!ok) return;
    }

    stopTimer();
    const finalTimeMs = Math.max(1000, state.elapsedMs);
    clearDraft();

    let totalCorrect = 0;
    let totalPoints = 0;
    const perQuestion = {};
    const byLesson = {};

    LESSONS.forEach((l) => {
      byLesson[l.id] = { id: l.id, name: l.name, title: l.title, correct: 0, total: 0 };
    });

    state.questions.forEach((q) => {
      const ev = evaluateQuestion(q, state.answers[q.id]);
      perQuestion[q.id] = ev;
      totalCorrect += ev.correct;
      totalPoints += ev.total;
      if (byLesson[q.lessonId]) {
        byLesson[q.lessonId].correct += ev.correct;
        byLesson[q.lessonId].total += ev.total;
      }
    });

    const score10 = Number(((totalCorrect / Math.max(1, totalPoints)) * 10).toFixed(2));
    const wrongQuestions = state.questions.filter((q) => !perQuestion[q.id].isFullCorrect);
    updateWrongBank(state.questions, perQuestion);

    state.result = {
      correct: totalCorrect,
      total: totalPoints,
      score10,
      timeMs: finalTimeMs,
      perQuestion,
      byLesson: Object.values(byLesson).filter((x) => x.total > 0),
      wrongQuestions,
      submittedToLeaderboard: false,
      isNewBest: true,
      rank: null
    };

    if (state.mode === "full" || state.mode === "quiz15") {
      const targetBoard = state.mode === "quiz15" ? "15m" : "hk1";
      const clientIp = await resolveClientIp();
      const isVerifiedDanh = isProtectedDanhName(state.player.name) && isDanhVerified();
      const submitRes = await submitToLeaderboard({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        ip: clientIp,
        deviceId: getOrCreateDeviceId(),
        device: detectDeviceInfo(),
        name: state.player.name,
        className: state.player.className,
        isVipDanh: isVerifiedDanh,
        score10,
        correct: totalCorrect,
        total: totalPoints,
        timeMs: finalTimeMs,
        attempts: 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }, targetBoard);
      state.result.submittedToLeaderboard = true;
      if (submitRes && typeof submitRes.isNewBest === "boolean") {
        state.result.isNewBest = submitRes.isNewBest;
      }
    }

    saveAttemptToHistory({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
      mode: state.mode,
      modeLabel: getModeDisplayLabel(state.mode, state.activeLessonId, state.questions.length),
      activeLessonId: state.activeLessonId,
      returnView: state.returnView,
      score10,
      correct: totalCorrect,
      total: totalPoints,
      timeMs: finalTimeMs,
      questionIds: state.questions.map((q) => q.id),
      answers: { ...state.answers },
      rank: state.result.rank || null
    });

    state.view = "results";
    state.reviewFilter = "all";
    state.islandExpanded = true;
    state.islandCompleted = true;
    render();
    triggerCompletedIsland();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (score10 >= 8 || ((state.mode === "full" || state.mode === "quiz15") && state.result.isNewBest)) {
      fireConfetti(true);
    }
  }

  function detectDeviceInfo() {
    const ua = navigator.userAgent || "";
    const touch = navigator.maxTouchPoints || 0;
    const isIpad = /iPad/i.test(ua) || (/Macintosh/i.test(ua) && touch > 1);
    const isTablet = isIpad || (/Android/i.test(ua) && !/Mobile/i.test(ua)) || /Tablet/i.test(ua);
    const isMobile = !isTablet && /iPhone|iPod|Android.*Mobile|Windows Phone|Mobile/i.test(ua);
    const kind = isMobile ? "📱 Điện thoại" : isTablet ? "📲 Máy tính bảng" : "💻 Máy tính";

    const os = /iPhone|iPad|iPod/i.test(ua) || isIpad
      ? "iOS"
      : /Android/i.test(ua)
      ? "Android"
      : /Windows/i.test(ua)
      ? "Windows"
      : /Mac OS X|Macintosh/i.test(ua)
      ? "macOS"
      : /CrOS/i.test(ua)
      ? "ChromeOS"
      : /Linux/i.test(ua)
      ? "Linux"
      : "Khác";

    const browser = /Zalo/i.test(ua)
      ? "Zalo"
      : /FBAN|FBAV/i.test(ua)
      ? "Facebook"
      : /Messenger/i.test(ua)
      ? "Messenger"
      : /coc_coc_browser/i.test(ua)
      ? "Cốc Cốc"
      : /Edg\//i.test(ua)
      ? "Edge"
      : /OPR|Opera/i.test(ua)
      ? "Opera"
      : /Chrome|CriOS/i.test(ua)
      ? "Chrome"
      : /Firefox|FxiOS/i.test(ua)
      ? "Firefox"
      : /Safari/i.test(ua)
      ? "Safari"
      : "Trình duyệt khác";

    const sw = window.screen?.width || 0;
    const sh = window.screen?.height || 0;
    const res = sw && sh ? ` • ${sw}×${sh}` : "";
    return `${kind} • ${os} (${browser})${res}`;
  }

  function getOrCreateDeviceId() {
    let id = "";
    try {
      id = localStorage.getItem(STORAGE_KEYS.DEVICE_ID) || "";
      if (!id) {
        id = `dev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
        localStorage.setItem(STORAGE_KEYS.DEVICE_ID, id);
      }
    } catch {
      id = `dev-${Math.random().toString(36).slice(2, 10)}`;
    }
    return id;
  }

  async function resolveClientIp() {
    if (state.clientIp) return state.clientIp;
    const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 3500) : null;
    try {
      const res = await fetch("https://api.ipify.org?format=json", {
        cache: "no-store",
        signal: ctrl ? ctrl.signal : undefined
      });
      if (res.ok) {
        const data = await res.json();
        const ip = String(data?.ip || "").trim();
        if (ip) {
          state.clientIp = ip;
          return ip;
        }
      }
    } catch {
      // fallback to device id if offline or ipify blocked
    } finally {
      if (timer) clearTimeout(timer);
    }
    state.clientIp = getOrCreateDeviceId();
    return state.clientIp;
  }

  function getEntryAccountKey(item) {
    const ip = String(item?.ip || "").trim();
    if (ip) return `ip:${ip}`;
    return `legacy:${item?.id || `${item?.name || ""}-${item?.correct || 0}-${item?.timeMs || 0}-${item?.createdAt || ""}`}`;
  }

  function isBetterEntry(a, b) {
    const ca = Number(a?.correct) || 0;
    const cb = Number(b?.correct) || 0;
    if (ca !== cb) return ca > cb;
    return (Number(a?.timeMs) || 999999999) < (Number(b?.timeMs) || 999999999);
  }

  function mergeEntriesByIp(list, incomingEntry = null) {
    const map = new Map();
    (Array.isArray(list) ? list : []).forEach((item) => {
      if (!item || !item.name) return;
      const key = getEntryAccountKey(item);
      const existing = map.get(key);
      if (!existing || isBetterEntry(item, existing)) {
        map.set(key, {
          ...item,
          attempts: Math.max(Number(item.attempts) || 1, Number(existing?.attempts) || 1)
        });
      } else {
        existing.attempts = Math.max(Number(existing.attempts) || 1, Number(item.attempts) || 1);
      }
    });

    let isNewBest = true;
    if (incomingEntry) {
      const key = getEntryAccountKey(incomingEntry);
      const existing = map.get(key);
      if (!existing) {
        map.set(key, { ...incomingEntry, attempts: 1 });
      } else {
        const nextAttempts = (Number(existing.attempts) || 1) + 1;
        if (isBetterEntry(incomingEntry, existing)) {
          map.set(key, {
            ...existing,
            ...incomingEntry,
            id: existing.id || incomingEntry.id,
            isVipDanh: Boolean(incomingEntry.isVipDanh),
            attempts: nextAttempts,
            createdAt: existing.createdAt || incomingEntry.createdAt,
            updatedAt: new Date().toISOString()
          });
        } else {
          isNewBest = false;
          map.set(key, {
            ...existing,
            name: incomingEntry.name || existing.name,
            className: incomingEntry.className || existing.className,
            isVipDanh: Boolean(incomingEntry.isVipDanh || (isProtectedDanhName(incomingEntry.name || existing.name) && existing.isVipDanh)),
            ip: incomingEntry.ip || existing.ip,
            device: incomingEntry.device || existing.device,
            deviceId: incomingEntry.deviceId || existing.deviceId,
            attempts: nextAttempts,
            updatedAt: new Date().toISOString()
          });
        }
      }
    }

    return {
      entries: sortEntries(Array.from(map.values())),
      isNewBest
    };
  }

  function sortEntries(entries) {
    return [...entries].sort((a, b) => {
      if (Number(b.correct) !== Number(a.correct)) return Number(b.correct) - Number(a.correct);
      return Number(a.timeMs) - Number(b.timeMs);
    });
  }

  async function parseTextDbEntries(res) {
    const text = await res.text();
    if (!text || !text.trim()) return [];
    let parsed = JSON.parse(text);
    if (typeof parsed === "string") {
      parsed = JSON.parse(parsed);
    }
    if (parsed && Array.isArray(parsed.entries)) {
      return parsed.entries;
    }
    return [];
  }

  async function fetchTextDbPayloadWithRetry(apiUrl, retries = 2) {
    let lastErr = null;
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const res = await fetch(apiUrl, { method: "GET", cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const rawText = await res.text();
        if (!rawText || !rawText.trim()) {
          return { entries: [], notice: undefined, wasEmpty: true };
        }
        let parsed = JSON.parse(rawText);
        if (typeof parsed === "string") parsed = JSON.parse(parsed);
        if (parsed && Array.isArray(parsed.entries)) {
          return {
            entries: parsed.entries,
            notice: typeof parsed.notice === "string" ? parsed.notice : undefined,
            wasEmpty: false
          };
        }
        throw new Error("Invalid textdb payload");
      } catch (err) {
        lastErr = err;
        if (attempt < retries) {
          await new Promise((r) => setTimeout(r, 450 * (attempt + 1)));
        }
      }
    }
    throw lastErr || new Error("Failed to read textdb");
  }

  function resolveBoardKey(board) {
    if (board === "15m" || board === "hk1") return board;
    return state.view === "quiz15" || (state.view === "results" && state.returnView === "quiz15")
      ? "15m"
      : "hk1";
  }

  function getBoardMeta(board) {
    const key = resolveBoardKey(board);
    const is15m = key === "15m";
    return {
      key,
      is15m,
      apiUrl: (is15m ? CONFIG.LEADERBOARD_15M_API_URL || "" : CONFIG.LEADERBOARD_API_URL || "").trim(),
      storageKey: is15m ? STORAGE_KEYS.LOCAL_LB_15M : STORAGE_KEYS.LOCAL_LB,
      entries: is15m ? state.leaderboard15 : state.leaderboard,
      loading: is15m ? state.leaderboard15Loading : state.leaderboardLoading,
      source: is15m ? state.leaderboard15Source : state.leaderboardSource,
      error: is15m ? state.leaderboard15Error : state.leaderboardError,
      notice: is15m ? state.leaderboard15Notice : state.leaderboardNotice,
      title: is15m ? "Bảng Xếp Hạng Ôn 15 Phút" : "Bảng Xếp Hạng Đua Top 1",
      totalQuestions: is15m ? QUIZ_15M_QUESTIONS.length : ALL_QUESTIONS.length
    };
  }

  function setBoardState(key, patch) {
    if (key === "15m") {
      if ("entries" in patch) state.leaderboard15 = patch.entries;
      if ("loading" in patch) state.leaderboard15Loading = patch.loading;
      if ("source" in patch) state.leaderboard15Source = patch.source;
      if ("error" in patch) state.leaderboard15Error = patch.error;
      if ("notice" in patch) state.leaderboard15Notice = patch.notice;
    } else {
      if ("entries" in patch) state.leaderboard = patch.entries;
      if ("loading" in patch) state.leaderboardLoading = patch.loading;
      if ("source" in patch) state.leaderboardSource = patch.source;
      if ("error" in patch) state.leaderboardError = patch.error;
      if ("notice" in patch) state.leaderboardNotice = patch.notice;
    }
  }

  async function fetchLeaderboard(board = null) {
    const meta = getBoardMeta(board);
    setBoardState(meta.key, { loading: true, error: "" });
    render();

    const apiUrl = meta.apiUrl;
    const provider = CONFIG.LEADERBOARD_PROVIDER || "apps-script";

    if (!apiUrl) {
      const local = mergeEntriesByIp(loadJSON(meta.storageKey, [])).entries;
      setBoardState(meta.key, { entries: local, source: "local", loading: false });
      render();
      return;
    }

    try {
      if (provider === "textdb") {
        const payload = await fetchTextDbPayloadWithRetry(apiUrl, 2);
        const merged = mergeEntriesByIp(payload.entries).entries;
        const patch = { entries: merged, source: "online" };
        if (typeof payload.notice === "string") patch.notice = payload.notice;
        setBoardState(meta.key, patch);
        if (merged.length > 0) saveJSON(meta.storageKey, merged.slice(0, 100));
      } else {
        const res = await fetch(apiUrl, { method: "GET", cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data && data.ok && Array.isArray(data.entries)) {
          const merged = mergeEntriesByIp(data.entries).entries;
          const patch = { entries: merged, source: "online" };
          if (typeof data.notice === "string") patch.notice = data.notice;
          setBoardState(meta.key, patch);
          if (merged.length > 0) saveJSON(meta.storageKey, merged.slice(0, 100));
        } else {
          throw new Error(data?.error || "Không đọc được dữ liệu BXH");
        }
      }
    } catch {
      setBoardState(meta.key, {
        error: "Không thể kết nối BXH Online, đang hiển thị BXH trên máy.",
        entries: mergeEntriesByIp(loadJSON(meta.storageKey, [])).entries,
        source: "local"
      });
    } finally {
      setBoardState(meta.key, { loading: false });
      render();
    }
  }

  async function submitToLeaderboard(entry, board = "hk1") {
    const meta = getBoardMeta(board);
    const localRaw = loadJSON(meta.storageKey, []);
    const localMerged = mergeEntriesByIp(localRaw, entry);
    const sortedLocal = localMerged.entries.slice(0, 100);
    saveJSON(meta.storageKey, sortedLocal);

    const apiUrl = meta.apiUrl;
    const provider = CONFIG.LEADERBOARD_PROVIDER || "apps-script";

    if (!apiUrl) {
      setBoardState(meta.key, { entries: sortedLocal, source: "local" });
      updatePlayerRank(entry, meta.key);
      return { isNewBest: localMerged.isNewBest };
    }

    try {
      if (provider === "textdb") {
        // CRITICAL SAFETY: Retry GET & abort POST if server fails or returns suspicious empty/shrunk data
        const payload = await fetchTextDbPayloadWithRetry(apiUrl, 2);
        const currentEntries = payload.entries;
        if ((payload.wasEmpty || currentEntries.length === 0) && meta.entries.length >= 2) {
          throw new Error("Server trả dữ liệu rỗng bất thường — hủy ghi đè để bảo vệ BXH");
        }
        const activeNotice = typeof payload.notice === "string" ? payload.notice : meta.notice;

        const mergedOnline = mergeEntriesByIp(currentEntries, entry);
        const nextEntries = mergedOnline.entries.slice(0, 100);
        if (nextEntries.length < Math.min(currentEntries.length, 100)) {
          throw new Error("Phát hiện số lượng BXH giảm bất thường — hủy ghi đè");
        }

        const buildBody = (list, noticeText) => {
          const obj = { entries: list };
          if (noticeText) obj.notice = noticeText;
          return JSON.stringify(obj);
        };

        const postRes = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain" },
          body: buildBody(nextEntries, activeNotice)
        });
        if (!postRes.ok) throw new Error(`HTTP ${postRes.status}`);

        // Post-Write Verify (race-condition guard): ensure our entry wasn't dropped by a simultaneous submit
        let finalEntries = nextEntries;
        try {
          await new Promise((r) => setTimeout(r, 350));
          const verifyPayload = await fetchTextDbPayloadWithRetry(apiUrl, 1);
          const hasMine = verifyPayload.entries.some(
            (e) =>
              (entry.id && e.id === entry.id) ||
              (entry.ip && e.ip === entry.ip && Number(e.correct) >= Number(entry.correct))
          );
          if (!hasMine && verifyPayload.entries.length > 0) {
            const reMerged = mergeEntriesByIp(verifyPayload.entries, entry).entries.slice(0, 100);
            const verifyNotice = typeof verifyPayload.notice === "string" ? verifyPayload.notice : activeNotice;
            const retryPost = await fetch(apiUrl, {
              method: "POST",
              headers: { "Content-Type": "text/plain" },
              body: buildBody(reMerged, verifyNotice)
            });
            if (retryPost.ok) finalEntries = reMerged;
          } else if (verifyPayload.entries.length >= nextEntries.length) {
            finalEntries = mergeEntriesByIp(verifyPayload.entries).entries.slice(0, 100);
          }
        } catch {
          // Ignore verify network hiccup; primary POST already succeeded
        }

        setBoardState(meta.key, { entries: finalEntries, source: "online", notice: activeNotice });
        saveJSON(meta.storageKey, finalEntries);
        updatePlayerRank(entry, meta.key);
        return { isNewBest: mergedOnline.isNewBest };
      } else {
        await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(entry)
        });
        await fetchLeaderboard(meta.key);
        updatePlayerRank(entry, meta.key);
        return { isNewBest: true };
      }
    } catch {
      setBoardState(meta.key, {
        entries: sortedLocal,
        source: "local",
        error: "Lỗi gửi điểm lên Online, đã lưu vào BXH trên máy."
      });
      updatePlayerRank(entry, meta.key);
      return { isNewBest: localMerged.isNewBest };
    }
  }

  function updatePlayerRank(entry, board = "hk1") {
    const meta = getBoardMeta(board);
    if (!state.result || !Array.isArray(meta.entries)) return;
    const idx = meta.entries.findIndex(
      (e) =>
        (e.ip && entry.ip && e.ip === entry.ip) ||
        (e.id && entry.id && e.id === entry.id) ||
        (e.name === entry.name &&
          Number(e.correct) === Number(entry.correct) &&
          Number(e.timeMs) === Number(entry.timeMs))
    );
    if (idx >= 0) {
      state.result.rank = idx + 1;
    }
  }

  function copyAchievement() {
    if (!state.result) return;
    const r = state.result;
    const name = state.player.name || "Mình";
    const cls = state.player.className ? ` (${state.player.className})` : "";
    const rankStr = r.rank ? ` | Hạng #${r.rank}` : "";
    const subjectLabel = CONFIG.HEADER_TITLE || "Ôn tập Tin học 12";
    const text = `🏆 ${subjectLabel} (HK1 2026-2027)\n👤 ${name}${cls}\n✅ Đúng: ${r.correct}/${r.total} ý (${r.score10}/10 điểm)\n⏱️ Thời gian: ${formatTimeCompact(r.timeMs)}${rankStr}\n👉 Vào đua Top 1 cùng mình: ${window.location.href}`;
    navigator.clipboard
      ?.writeText(text)
      .then(() => showToast("Đã copy thẻ thành tích! Dán vào nhóm chat để khoe ngay.", "success"))
      .catch(() => showToast("Không copy tự động được, bạn hãy chụp màn hình nhé!", "error"));
  }

  function fireConfetti(isGold = false) {
    if (typeof window.confetti !== "function") return;
    window.confetti({
      particleCount: isGold ? 95 : 65,
      spread: 72,
      origin: { y: 0.62 },
      colors: isGold
        ? ["#fbbf24", "#f59e0b", "#6366f1", "#38bdf8", "#ffffff"]
        : ["#6366f1", "#38bdf8", "#a855f7", "#ffffff"]
    });
  }

  function openHonorModal(index, board = null) {
    const meta = getBoardMeta(board);
    const entry = meta.entries[index];
    if (!entry) return;
    state.honorEntry = { entry, rank: index + 1, board: meta.key };
    renderModal();
    fireConfetti(index === 0);
  }

  function closeHonorModal() {
    state.honorEntry = null;
    renderModal();
  }

  function nextStudyTip() {
    state.tipIndex = (state.tipIndex + 1) % STUDY_TIPS.length;
    const el = document.getElementById("study-tip-text");
    if (el) el.textContent = STUDY_TIPS[state.tipIndex];
  }

  function renderHeader() {
    const isDark = state.theme === "dark";
    const hasName = Boolean(state.player.name);
    const isQuiz = state.view === "quiz";
    const has15m = QUIZ_15M_QUESTIONS.length > 0;
    const isHk1Tab = state.view === "home" || (state.view === "results" && state.returnView === "home");
    const is15mTab = state.view === "quiz15" || (state.view === "results" && state.returnView === "quiz15");

    return `
      <header class="sticky top-0 z-30 border-b border-slate-200/80 dark:border-white/10 glass-header">
        <div class="max-w-6xl mx-auto px-3 sm:px-4 h-14 flex items-center justify-between gap-2 sm:gap-3">
          <button onclick="window.__app.goHome()" class="btn-glide flex items-center gap-2 sm:gap-2.5 text-left group min-w-0 shrink">
            <div class="w-8 h-8 rounded-full bg-gradient-to-br from-rose-600 via-red-600 to-amber-500 text-amber-50 border border-amber-300/45 flex items-center justify-center font-black text-xs shadow-md shadow-rose-600/30 group-hover:scale-105 transition-transform shrink-0">
              ${escapeHtml(CONFIG.BRAND_CODE || "T12")}
            </div>
            <div class="leading-tight min-w-0">
              <div class="text-xs sm:text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100 truncate">${escapeHtml(CONFIG.HEADER_TITLE || "Ôn tập Tin học 12")}</div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400 hidden lg:block truncate">${escapeHtml(CONFIG.HEADER_SUBTITLE || "Cuối HK1 • NH 2026–2027")}</div>
            </div>
          </button>

          ${
            !isQuiz && has15m
              ? `
              <nav class="seg-control hidden md:inline-flex shrink-0" aria-label="Chuyển trang ôn tập">
                <button
                  type="button"
                  onclick="window.__app.openTab('home')"
                  class="seg-btn !px-3.5 !py-1 !text-xs whitespace-nowrap ${
                    isHk1Tab
                      ? "seg-btn-active text-slate-900 dark:text-white"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }"
                >
                  Ôn HK1
                </button>
                <button
                  type="button"
                  onclick="window.__app.openTab('quiz15')"
                  class="seg-btn !px-3.5 !py-1 !text-xs whitespace-nowrap ${
                    is15mTab
                      ? "seg-btn-active text-indigo-600 dark:text-indigo-300"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }"
                >
                  Ôn 15 phút
                </button>
              </nav>
            `
              : ""
          }

          <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
            ${
              CONFIG.SWITCH_LINK && !isQuiz
                ? `
                <a href="${escapeHtml(CONFIG.SWITCH_LINK.href)}" class="btn btn-soft px-2.5 sm:px-3 text-xs">
                  <span>${escapeHtml(CONFIG.SWITCH_LINK.label)}</span>
                  ${ICONS.arrowRight}
                </a>
              `
                : ""
            }
            ${
              hasName && !isQuiz
                ? `
                <button onclick="window.__app.startEditProfile()" title="Bấm để đổi tên đăng nhập" class="btn btn-glass hidden xl:inline-flex px-3 text-xs max-w-[200px]">
                  <span class="text-slate-500 dark:text-slate-400 shrink-0">${ICONS.user}</span>
                  <span class="truncate">${renderDisplayName(state.player.name, isProtectedDanhName(state.player.name) && isDanhVerified(), true)}</span>
                </button>
              `
                : ""
            }
            ${
              state.view === "quiz"
                ? `
                <div style="contain: layout style" class="flex items-center gap-1 sm:gap-1.5 h-9 px-2.5 sm:px-3 rounded-full bg-white/75 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 font-mono text-xs sm:text-sm font-semibold tabular-nums text-indigo-600 dark:text-indigo-400">
                  <span>⏱</span>
                  <span id="live-timer">${formatTime(state.elapsedMs)}</span>
                </div>
                <button onclick="window.__app.submitQuiz()" class="btn btn-primary px-3 sm:px-4 text-xs sm:text-sm">
                  Nộp bài
                </button>
              `
                : state.leaderboardSource === "online"
                ? `
                <span class="hidden xl:inline-flex items-center gap-2 h-9 px-3 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 whitespace-nowrap">
                  <span class="ux-live-dot" aria-hidden="true"></span>
                  <span>BXH Online</span>
                </span>
              `
                : `
                <button onclick="window.__app.openSetupModal(true)" class="btn btn-glass hidden xl:inline-flex px-3 text-xs">
                  ${ICONS.settings}
                  <span>Bật BXH Online</span>
                </button>
              `
            }
            <button onclick="window.__newYearIntro?.open()" title="Xem lại lời chúc Happy New Year 2027" aria-label="Xem lại lời chúc Happy New Year 2027" class="btn btn-glass w-9 h-9 text-amber-500 dark:text-amber-300 inline-flex">
              ${ICONS.sparkles}
            </button>
            <button
              type="button"
              data-lite-toggle
              aria-pressed="${document.documentElement.classList.contains("lite-mode") ? "true" : "false"}"
              onclick="window.__app.toggleLiteMode()"
              aria-label="Tối ưu cho điện thoại yếu"
              title="Tối ưu cho điện thoại yếu"
              class="ux-lite-btn"
            >
              ${ICONS.zap}
              <span class="hidden lg:inline">Nhẹ</span>
            </button>
            <button id="theme-toggle-btn" type="button" role="switch" aria-checked="${isDark ? "true" : "false"}" onclick="window.__app.toggleTheme()" aria-label="Đổi giao diện sáng tối" title="Đổi giao diện Sáng / Tối" class="ux-sky-toggle">
              <span class="ux-sky-clouds" aria-hidden="true"></span>
              <span class="ux-sky-stars" aria-hidden="true"></span>
              <span class="ux-sky-thumb" aria-hidden="true"></span>
            </button>
          </div>
        </div>
        ${
          !isQuiz && has15m
            ? `
            <div class="md:hidden px-3 pb-2.5">
              <nav class="seg-control !flex w-full" aria-label="Chuyển trang ôn tập trên điện thoại">
                <button
                  type="button"
                  onclick="window.__app.openTab('home')"
                  class="seg-btn flex-1 text-center !py-1.5 !text-xs ${
                    isHk1Tab
                      ? "seg-btn-active text-slate-900 dark:text-white"
                      : "text-slate-600 dark:text-slate-400"
                  }"
                >
                  Ôn HK1
                </button>
                <button
                  type="button"
                  onclick="window.__app.openTab('quiz15')"
                  class="seg-btn flex-1 text-center !py-1.5 !text-xs ${
                    is15mTab
                      ? "seg-btn-active text-indigo-600 dark:text-indigo-300"
                      : "text-slate-600 dark:text-slate-400"
                  }"
                >
                  Ôn 15 phút
                </button>
              </nav>
            </div>
          `
            : ""
        }
      </header>
    `;
  }

  function renderLeaderboardTable(limit = 15, compact = false, board = null) {
    const meta = getBoardMeta(board);
    const entries = meta.entries.slice(0, limit);
    const isOnline = meta.source === "online";

    return `
      <div class="rounded-2xl glass-panel overflow-hidden">
        ${
          compact
            ? ""
            : `
            <div class="p-4 sm:p-5 border-b border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-amber-500 dark:text-amber-300">${ICONS.trophy}</span>
                  <h2 class="text-base font-bold text-slate-900 dark:text-slate-100">${meta.title}</h2>
                  <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap ${
                    isOnline
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25"
                      : "bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/25"
                  }">
                    ${isOnline ? "Online chung" : "Lưu trên máy"}
                  </span>
                </div>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Bấm vào Top 1–3 để <strong class="text-amber-600 dark:text-amber-300">Vinh danh</strong> • Mỗi IP = 1 tài khoản.
                </p>
              </div>
              <div class="flex items-center gap-2">
                ${
                  !isOnline
                    ? `<button onclick="window.__app.openSetupModal(true)" class="btn btn-soft px-2.5 py-1.5 rounded-xl text-xs">
                        Bật Online
                      </button>`
                    : ""
                }
                <button onclick="window.__app.fetchLeaderboard('${meta.key}')" class="btn btn-glass px-2.5 py-1.5 rounded-xl text-xs">
                  ${ICONS.refresh}
                  <span>${meta.loading ? "Đang tải..." : "Làm mới"}</span>
                </button>
              </div>
            </div>
          `
        }

        ${
          meta.notice
            ? `
            <div class="px-4 py-2.5 text-xs bg-amber-500/[0.1] dark:bg-amber-500/[0.12] border-b border-amber-500/25 flex items-start gap-2.5">
              <span class="shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/20 text-amber-800 dark:text-amber-200 border border-amber-500/30">
                Thông báo
              </span>
              <span class="text-slate-800 dark:text-amber-100/95 leading-relaxed font-medium">
                ${escapeHtml(meta.notice)}
              </span>
            </div>
          `
            : ""
        }

        ${
          meta.error
            ? `<div class="px-4 py-2 text-xs bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-b border-amber-200 dark:border-amber-900">${escapeHtml(meta.error)}</div>`
            : ""
        }

        ${
          entries.length === 0
            ? `
            <div class="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Chưa có ai ghi danh. Hãy là người đầu tiên hoàn thành bài thi ${meta.totalQuestions} câu để chiếm <strong>Top 1</strong>!
            </div>
          `
            : `
            <div class="overflow-x-auto">
              <table class="w-full text-sm text-left">
                <thead class="bg-slate-100/70 dark:bg-white/[0.03] text-xs uppercase text-slate-500 dark:text-slate-400 border-b border-slate-200/80 dark:border-white/10">
                  <tr>
                    <th class="px-2.5 sm:px-4 py-2.5 font-semibold w-12 sm:w-16">Hạng</th>
                    <th class="px-2.5 sm:px-4 py-2.5 font-semibold">Học sinh</th>
                    <th class="px-2.5 sm:px-4 py-2.5 font-semibold text-right">Điểm</th>
                    <th class="px-2.5 sm:px-4 py-2.5 font-semibold text-right hidden sm:table-cell">Số ý đúng</th>
                    <th class="px-2.5 sm:px-4 py-2.5 font-semibold text-right">Thời gian</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200/60 dark:divide-white/[0.06]">
                  ${entries
                    .map((e, i) => {
                      const rank = i + 1;
                      const isTop3 = rank <= 3;
                      const isVip = isVipDanhEntry(e);
                      const rankBadge =
                        rank === 1
                          ? `<span class="rank-1-pill inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-extrabold">${ICONS.crown}<span>1</span></span>`
                          : rank === 2
                          ? `<span class="rank-2-pill inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold">${ICONS.medal}<span>2</span></span>`
                          : rank === 3
                          ? `<span class="rank-3-pill inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold">${ICONS.medal}<span>3</span></span>`
                          : `<span class="text-xs font-semibold text-slate-500 dark:text-slate-400 pl-1">#${rank}</span>`;
                      const rowHighlight =
                        rank === 1
                          ? "bg-amber-500/[0.08] hover:bg-amber-500/[0.14] cursor-pointer"
                          : isVip
                          ? `vip-danh-row${isTop3 ? " cursor-pointer" : ""}`
                          : isTop3
                          ? "bg-slate-500/[0.04] hover:bg-white/[0.06] cursor-pointer"
                          : "hover:bg-slate-900/[0.02] dark:hover:bg-white/[0.03]";
                      const clickAttr = isTop3 ? `onclick="window.__app.openHonorModal(${i}, '${meta.key}')" title="Bấm để vinh danh"` : "";
                      return `
                        <tr class="transition-colors ${rowHighlight}" ${clickAttr}>
                          <td class="px-2.5 sm:px-4 py-2.5 sm:py-3">${rankBadge}</td>
                          <td class="px-2.5 sm:px-4 py-2.5 sm:py-3">
                            <div class="flex items-center gap-2 flex-wrap">
                              <span class="font-semibold text-slate-900 dark:text-slate-100">${renderDisplayName(e.name, isVip)}</span>
                              ${rank === 1 ? `<span class="hidden sm:inline-flex whitespace-nowrap text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25">Vinh danh</span>` : ""}
                            </div>
                            ${e.className ? `<div class="text-xs text-slate-500 dark:text-slate-400">Lớp ${escapeHtml(e.className)}</div>` : ""}
                          </td>
                          <td class="px-2.5 sm:px-4 py-2.5 sm:py-3 text-right font-bold tabular-nums text-indigo-600 dark:text-indigo-300">${Number(e.score10).toFixed(2)}</td>
                          <td class="px-2.5 sm:px-4 py-2.5 sm:py-3 text-right tabular-nums text-slate-600 dark:text-slate-300 hidden sm:table-cell">${e.correct}/${e.total}</td>
                          <td class="px-2.5 sm:px-4 py-2.5 sm:py-3 text-right font-mono text-xs tabular-nums text-slate-700 dark:text-slate-300">${formatTimeCompact(e.timeMs)}</td>
                        </tr>
                      `;
                    })
                    .join("")}
                </tbody>
              </table>
            </div>
          `
        }
      </div>
    `;
  }

  function renderProfileBlock() {
    if (state.player.name && !state.editingProfile) {
      const isDanh = isProtectedDanhName(state.player.name);
      const isVerified = isDanh && isDanhVerified();
      return `
        <div class="p-3.5 rounded-2xl border ${isVerified ? "border-amber-400/45 vip-danh-row" : "border-indigo-500/20 dark:border-white/10 bg-indigo-500/[0.06] dark:bg-white/[0.04]"} flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-10 h-10 rounded-full ${isVerified ? "bg-gradient-to-br from-red-600 via-red-700 to-amber-500 text-amber-300 border border-amber-300/50 shadow-md shadow-red-600/35" : "bg-rose-600 dark:bg-amber-400 text-white dark:text-rose-950"} flex items-center justify-center font-bold text-sm shrink-0">
              ${isVerified ? VN_FLAG_SVG : escapeHtml(state.player.name.charAt(0).toUpperCase())}
            </div>
            <div class="min-w-0">
              <div class="text-xs ${isVerified ? "text-amber-600 dark:text-amber-300" : "text-rose-600 dark:text-amber-300/80"} font-medium">
                ${isVerified ? "Đã xác thực Admin VIP • Cờ Đỏ Sao Vàng BXH" : isDanh ? "Tên Danh cần xác thực mật khẩu Admin" : "Đã lưu • Dùng chung tất cả môn &amp; Nông Trại"}
              </div>
              <div class="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5 flex-wrap">
                ${renderDisplayName(state.player.name, isVerified)}
                ${state.player.className ? `<span class="text-xs font-normal text-slate-500 dark:text-slate-400">• Lớp ${escapeHtml(state.player.className)}</span>` : ""}
              </div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0 ml-auto">
            ${isDanh && !isVerified ? `<button type="button" onclick="window.__app.openDanhAuthModal()" class="btn btn-amber px-3 py-1.5 text-xs">🔒 Xác thực</button>` : ""}
            <button type="button" onclick="window.__app.startEditProfile()" class="btn btn-glass px-3.5 py-1.5 text-xs">
              Đổi tên
            </button>
          </div>
        </div>
      `;
    }

    return `
      <div class="space-y-3 pt-1">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label for="player-name" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Họ và tên <span class="text-rose-500">*</span>
            </label>
            <input
              id="player-name"
              type="text"
              value="${escapeHtml(state.player.name)}"
              oninput="window.__app.syncInputsToPlayer()"
              placeholder="Ghi Tên Của Bạn"
              class="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label for="player-class" class="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Lớp (tùy chọn)
            </label>
            <input
              id="player-class"
              type="text"
              value="${escapeHtml(state.player.className)}"
              oninput="window.__app.syncInputsToPlayer()"
              placeholder="Ghi Lớp Của Bạn"
              class="w-full h-10 px-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>
        <div class="flex justify-end">
          <button type="button" onclick="window.__app.saveLoginProfile()" class="btn btn-soft px-3.5 py-1.5 rounded-xl text-xs">
            ${ICONS.save}
            <span>Lưu tên đăng nhập</span>
          </button>
        </div>
      </div>
    `;
  }

  function renderChampionSpotlight() {
    if (!state.leaderboard || state.leaderboard.length === 0) return "";
    const top1 = state.leaderboard[0];
    const runners = state.leaderboard.slice(1, 3);
    return `
      <div class="glide-in champion-card rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div class="flex items-center gap-3.5 cursor-pointer group" onclick="window.__app.openHonorModal(0)">
          <div class="crown-float w-12 h-12 rounded-2xl rank-1-pill flex items-center justify-center shrink-0 shadow-sm">
            ${ICONS.crown}
          </div>
          <div class="min-w-0">
            <div class="flex items-center gap-2">
              <span class="text-[11px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-300">Đương Kim Quán Quân • Top 1</span>
              ${top1.className ? `<span class="text-[11px] px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/10 text-slate-600 dark:text-slate-300">Lớp ${escapeHtml(top1.className)}</span>` : ""}
            </div>
            <div class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white truncate group-hover:text-amber-600 dark:group-hover:text-amber-300 transition-colors">
              ${renderDisplayName(top1.name, isVipDanhEntry(top1))}
            </div>
            <div class="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
              Kỷ lục: <strong class="text-slate-900 dark:text-white">${Number(top1.score10).toFixed(2)}/10</strong> (${top1.correct}/${top1.total} ý) • <span class="font-mono">${formatTimeCompact(top1.timeMs)}</span>
            </div>
          </div>
        </div>

        <div class="w-full md:w-auto flex flex-wrap items-center gap-2">
          ${runners
            .map(
              (r, idx) => `
              <button onclick="window.__app.openHonorModal(${idx + 1})" class="btn btn-glass px-3 py-1.5 text-xs">
                <span class="${idx === 0 ? "text-slate-400" : "text-amber-500"}">${ICONS.medal}</span>
                <span class="font-bold">#${idx + 2}</span>
                <span class="max-w-[110px] truncate">${renderDisplayName(r.name, isVipDanhEntry(r), true)}</span>
              </button>
            `
            )
            .join("")}
          <button onclick="window.__app.openHonorModal(0)" class="btn btn-amber ml-auto sm:ml-0 px-4 py-2 text-xs">
            ${ICONS.sparkles}
            <span>Vinh danh</span>
          </button>
        </div>
      </div>
    `;
  }

  function renderHome() {
    const draft = restoreDraftIfAny();
    const wrongBankIds = getWrongBankIds();
    const totalMcq = ALL_QUESTIONS.filter((q) => q.type === "mcq").length;
    const totalTf = ALL_QUESTIONS.filter((q) => q.type === "tf").length;
    const totalPts = countTotalPoints(ALL_QUESTIONS);
    const fastestMs = state.leaderboard.length > 0 ? Math.min(...state.leaderboard.map((e) => Number(e.timeMs) || 9999999)) : 0;

    const myIdx = state.leaderboard.findIndex(
      (e) =>
        (state.clientIp && e.ip && e.ip === state.clientIp) ||
        (state.player.name && e.name && e.name.toLowerCase() === state.player.name.toLowerCase())
    );
    const myEntry = myIdx >= 0 ? state.leaderboard[myIdx] : null;

    return `
      <main class="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-4 py-4 sm:py-8 space-y-5 sm:space-y-6">
        ${
          draft
            ? `
            <div class="rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
              <div class="text-sm">
                <span class="font-semibold text-indigo-900 dark:text-indigo-200">Bạn đang có bài làm dở</span>
                <span class="text-indigo-700 dark:text-indigo-300"> (${Object.keys(draft.answers || {}).length}/${draft.questions.length} câu • ${formatTimeCompact(draft.elapsedMs)})</span>
              </div>
              <div class="flex items-center gap-2">
                <button onclick="window.__app.clearDraftAndRefresh()" class="btn btn-glass px-3 py-1.5 text-xs">Bỏ qua</button>
                <button onclick="window.__app.resumeDraft()" class="btn btn-primary px-3.5 py-1.5 text-xs">Làm tiếp ngay</button>
              </div>
            </div>
          `
            : ""
        }

        ${renderChampionSpotlight()}

        <!-- Live Motivation Stats Strip -->
        <div class="glide-in glide-d1 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          <div class="ux-glow-card glass-panel rounded-2xl p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 border border-indigo-500/20 flex items-center justify-center shrink-0">${ICONS.target}</div>
            <div class="min-w-0">
              <div class="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Ngân hàng đề</div>
              <div class="text-xs sm:text-base font-extrabold text-slate-900 dark:text-white tabular-nums truncate">${ALL_QUESTIONS.length} câu • ${totalPts} ý</div>
            </div>
          </div>
          <div class="ux-glow-card glass-panel rounded-2xl p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3 min-w-0" style="--card-spotlight: rgba(56, 189, 248, 0.14); --card-border-glow: rgba(56, 189, 248, 0.55);">
            <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-500/20 flex items-center justify-center shrink-0">${ICONS.flame}</div>
            <div class="min-w-0">
              <div class="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Đang đua Top</div>
              <div class="text-xs sm:text-base font-extrabold text-slate-900 dark:text-white tabular-nums truncate">${state.leaderboard.length} tài khoản IP</div>
            </div>
          </div>
          <div class="ux-glow-card glass-panel rounded-2xl p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3 min-w-0" style="--card-spotlight: rgba(245, 158, 11, 0.14); --card-border-glow: rgba(245, 158, 11, 0.55);">
            <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/20 flex items-center justify-center shrink-0">${ICONS.zap}</div>
            <div class="min-w-0">
              <div class="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Kỷ lục tốc độ</div>
              <div class="text-xs sm:text-base font-extrabold font-mono text-slate-900 dark:text-white tabular-nums truncate">${fastestMs ? formatTimeCompact(fastestMs) : "Chưa có"}</div>
            </div>
          </div>
          <div class="ux-glow-card glass-panel rounded-2xl p-3 sm:p-4 flex items-center gap-2.5 sm:gap-3 min-w-0" style="--card-spotlight: rgba(16, 185, 129, 0.14); --card-border-glow: rgba(16, 185, 129, 0.55);">
            <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/20 flex items-center justify-center shrink-0">${ICONS.trophy}</div>
            <div class="min-w-0">
              <div class="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Thành tích của bạn</div>
              <div class="text-xs sm:text-base font-extrabold text-slate-900 dark:text-white truncate tabular-nums">${myEntry ? `#${myIdx + 1} • ${Number(myEntry.score10).toFixed(2)}đ` : "Chưa thi"}</div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-7 space-y-6 min-w-0">
            <div class="ux-glow-card glide-in glide-d1 rounded-3xl glass-panel p-4 sm:p-7 space-y-5">
              <div class="inline-flex items-center gap-2 max-w-full px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[11px] sm:text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                <span class="shrink-0">${ICONS.sparkles}</span>
                <span class="truncate">${escapeHtml(CONFIG.APP_TITLE || "ÔN TẬP CUỐI HK1 – TIN HỌC 12")}</span>
              </div>

              <div>
                <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  ${escapeHtml(CONFIG.HERO_TITLE || "Ôn tập & Đua Top 1 Tin học 12")}
                </h1>
                <p class="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  ${
                    CONFIG.HERO_DESC
                      ? escapeHtml(CONFIG.HERO_DESC)
                      : totalTf > 0
                      ? `Tổng hợp đầy đủ <strong>${totalMcq} câu trắc nghiệm</strong> và <strong>${totalTf} câu Đúng/Sai (${totalPts} ý)</strong> từ Bài 9 đến Bài 14. Nộp bài hiện nhanh BXH 2 giây rồi tự ẩn để xem đáp án chi tiết.`
                      : `Tổng hợp đầy đủ <strong>${totalMcq} câu trắc nghiệm</strong> theo đề cương ôn tập. Nộp bài hiện nhanh BXH 2 giây rồi tự ẩn để xem đáp án chi tiết.`
                  }
                </p>
              </div>

              ${renderProfileBlock()}

              <button
                onclick="window.__app.startQuiz('full')"
                class="ux-liquid-btn ux-magnetic w-full h-12 text-sm sm:text-base"
              >
                ${ICONS.trophy}
                <span>${escapeHtml(CONFIG.RACE_BUTTON_LABEL || `Bắt đầu Đua Top 1 (Toàn bộ ${ALL_QUESTIONS.length} câu)`)}</span>
              </button>

              <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <button
                  type="button"
                  onclick="window.__app.toggleShuffleQuestions()"
                  class="btn ${state.shuffleQuestions ? "btn-soft border-indigo-500/40 text-indigo-700 dark:text-indigo-200" : "btn-glass"} px-3.5 py-1.5 text-xs"
                >
                  ${ICONS.refresh}
                  <span>Trộn câu: <strong>${state.shuffleQuestions ? "Bật" : "Tắt"}</strong></span>
                </button>
                <span class="text-[11px] text-slate-500 dark:text-slate-400">
                  ${state.shuffleQuestions ? "Đang đảo ngẫu nhiên thứ tự câu hỏi" : "Đang giữ đúng thứ tự đề cương"}
                </span>
              </div>

              ${
                wrongBankIds.length > 0
                  ? `
              <div class="p-3.5 rounded-2xl border border-rose-500/25 bg-rose-500/[0.07] dark:bg-rose-500/[0.1] flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-300 flex items-center justify-center shrink-0">
                    ${ICONS.target}
                  </div>
                  <div class="min-w-0">
                    <div class="text-sm font-bold text-slate-900 dark:text-white">Sổ tay câu hay sai (${wrongBankIds.length} câu)</div>
                    <div class="text-xs text-slate-500 dark:text-slate-400">Làm đúng câu nào sẽ tự động gỡ khỏi sổ tay</div>
                  </div>
                </div>
                <div class="flex items-center gap-2 shrink-0 ml-auto">
                  <button type="button" onclick="window.__app.clearWrongBank()" class="btn btn-glass text-xs">Xóa</button>
                  <button type="button" onclick="window.__app.startQuiz('wrong_bank')" class="btn btn-primary text-xs">Ôn ngay</button>
                </div>
              </div>
              `
                  : ""
              }

              ${
                getHistoryList().length > 0
                  ? `
              <div class="p-3.5 rounded-2xl border border-sky-500/25 bg-sky-500/[0.07] dark:bg-sky-500/[0.1] flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-300 flex items-center justify-center shrink-0">
                    ${ICONS.clock}
                  </div>
                  <div class="min-w-0">
                    <div class="text-sm font-bold text-slate-900 dark:text-white">Bài đã làm (${getHistoryList().length} lượt)</div>
                    <div class="text-xs text-slate-500 dark:text-slate-400">Xem lại điểm số, đáp án &amp; giải thích các lần thi trước</div>
                  </div>
                </div>
                <div class="flex items-center gap-2 shrink-0 ml-auto">
                  <button type="button" onclick="window.__app.clearHistoryList()" class="btn btn-glass text-xs">Xóa</button>
                  <button type="button" onclick="window.__app.openHistoryModal(true)" class="btn btn-primary text-xs">Xem lại</button>
                </div>
              </div>
              `
                  : ""
              }

              ${
                QUIZ_15M_QUESTIONS.length > 0
                  ? `
              <button
                type="button"
                onclick="window.__app.openTab('quiz15')"
                class="btn-glide hover-lift w-full p-3.5 rounded-2xl border border-indigo-500/25 bg-indigo-500/[0.07] dark:bg-indigo-500/[0.1] hover:border-indigo-500/50 flex items-center justify-between gap-3 text-left"
              >
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-9 h-9 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-300 flex items-center justify-center shrink-0">
                    ${ICONS.zap}
                  </div>
                  <div class="min-w-0">
                    <div class="text-sm font-bold text-slate-900 dark:text-white">Ôn kiểm tra 15 phút (${QUIZ_15M_QUESTIONS.length} câu)</div>
                    <div class="text-xs text-slate-500 dark:text-slate-400 leading-snug">Mở trang riêng gồm 41 câu Trắc nghiệm + 2 câu Đúng/Sai</div>
                  </div>
                </div>
                <span class="text-indigo-600 dark:text-indigo-300 shrink-0">${ICONS.arrowRight}</span>
              </button>
              `
                  : ""
              }
            </div>

            <!-- Study Tip Bar -->
            <div class="glide-in glide-d2 glass-panel rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
              <div class="flex items-start sm:items-center gap-2.5 min-w-0 text-xs text-slate-700 dark:text-slate-300">
                <span class="text-amber-500 dark:text-amber-300 shrink-0 mt-0.5 sm:mt-0">${ICONS.sparkles}</span>
                <span id="study-tip-text" class="leading-relaxed">${escapeHtml(STUDY_TIPS[state.tipIndex])}</span>
              </div>
              <button type="button" onclick="window.__app.nextStudyTip()" class="btn btn-glass px-3 py-1 text-[11px] shrink-0 self-end sm:self-auto">
                Đổi mẹo
              </button>
            </div>

            <div class="glide-in glide-d2 rounded-2xl glass-panel p-5 sm:p-6 space-y-4">
              <div>
                <h2 class="text-base font-bold text-slate-900 dark:text-slate-100">${escapeHtml(CONFIG.LESSON_SECTION_TITLE || "Ôn tập theo từng bài")}</h2>
                <p class="text-xs text-slate-500 dark:text-slate-400">Học nhẹ từng phần, vẫn bấm giờ & xem đáp án chi tiết (không ghi đè BXH tổng).</p>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                ${LESSONS.map((l, idx) => {
                  const qs = ALL_QUESTIONS.filter((q) => q.lessonId === l.id);
                  const mcqCount = qs.filter((q) => q.type === "mcq").length;
                  const tfCount = qs.filter((q) => q.type === "tf").length;
                  const shortCount = qs.filter((q) => q.type === "short").length;
                  const countParts = [];
                  if (mcqCount > 0) countParts.push(`${mcqCount} TN`);
                  if (tfCount > 0) countParts.push(`${tfCount} Đ/S`);
                  if (shortCount > 0) countParts.push(`${shortCount} TLN`);
                  const acc = LESSON_ACCENTS[idx % LESSON_ACCENTS.length];
                  return `
                    <button
                      onclick="window.__app.startQuiz('lesson', '${l.id}')"
                      class="ux-glow-card btn-glide hover-lift active:scale-[0.98] group text-left p-3.5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] hover:bg-white/90 dark:hover:bg-white/[0.07] ${acc.ring}"
                    >
                      <div class="flex items-center justify-between mb-1.5">
                        <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider ${acc.text}">
                          <span class="w-2 h-2 rounded-full ${acc.dot}"></span>
                          ${escapeHtml(l.name)}
                        </span>
                        <span class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300">
                          ${countParts.join(" + ")}
                        </span>
                      </div>
                      <div class="flex items-center justify-between gap-2">
                        <span class="text-sm font-semibold text-slate-800 dark:text-slate-100 line-clamp-1">
                          ${escapeHtml(l.title)}
                        </span>
                        <span class="text-slate-400 group-hover:translate-x-0.5 group-hover:text-slate-700 dark:group-hover:text-white transition-transform shrink-0">${ICONS.arrowRight}</span>
                      </div>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 glide-in glide-d3 min-w-0">
            ${renderLeaderboardTable(10)}
          </div>
        </div>
      </main>
    `;
  }

  function renderPasswordMockup() {
    return `
      <div class="my-3 inline-flex items-center px-3 py-2 rounded-md border-2 border-blue-600 bg-white text-slate-900 font-mono text-lg tracking-widest select-none shadow-xs">
        <span>••••••</span><span class="inline-block w-0.5 h-5 bg-slate-900 ml-0.5 animate-pulse"></span>
      </div>
    `;
  }

  function renderQuiz() {
    const answeredCount = state.questions.filter(isQuestionAnswered).length;
    const ratio = answeredCount / Math.max(1, state.questions.length);
    const activeRaceLesson = state.mode === "full" && state.activeLessonId
      ? LESSONS.find((l) => l.id === state.activeLessonId)
      : null;
    const modeTitle =
      state.mode === "full"
        ? activeRaceLesson
          ? `Đua Top 1 • ${activeRaceLesson.name} (${state.questions.length} câu)`
          : `Đua Top 1 • Toàn bộ ${ALL_QUESTIONS.length} câu`
        : state.mode === "quiz15"
        ? `Ôn 15 phút • Toàn bộ ${QUIZ_15M_QUESTIONS.length} câu`
        : state.mode === "quiz15_mcq"
        ? "Ôn 15 phút • Phần I: Trắc nghiệm"
        : state.mode === "quiz15_tf"
        ? "Ôn 15 phút • Phần II: Đúng / Sai"
        : state.mode === "wrong_bank"
        ? `Sổ tay câu hay sai • ${state.questions.length} câu`
        : state.mode === "retry"
        ? "Luyện lại các câu sai"
        : `Ôn tập ${LESSONS.find((l) => l.id === state.activeLessonId)?.name || ""}`;

    return `
      <main class="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-4 py-5 sm:py-6 glide-in">
        <div class="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <button onclick="window.__app.confirmExitQuiz()" class="btn btn-glass px-3 py-1.5 rounded-xl text-xs">
              ${ICONS.arrowLeft}
              <span>Thoát</span>
            </button>
            <div>
              <div class="text-sm font-bold text-slate-900 dark:text-slate-100">${escapeHtml(modeTitle)}</div>
              <div class="text-xs text-slate-500 dark:text-slate-400">
                Đã làm: <span id="quiz-progress-text" class="font-semibold text-indigo-600 dark:text-indigo-400">${answeredCount}/${state.questions.length} câu</span>
              </div>
            </div>
          </div>
          <div class="w-full sm:w-56 h-2.5 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden p-[1px]">
            <div id="quiz-progress-bar" class="ux-progress-bar h-full w-full origin-left rounded-full transition-transform duration-300 ease-out" style="transform: scaleX(${ratio})"></div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-8 space-y-5 min-w-0">
            ${state.questions
              .map((q, idx) => {
                const userAns = state.answers[q.id];
                return `
                  <section id="q-${q.id}" class="quiz-card scroll-mt-20 rounded-2xl glass-card-light p-5 sm:p-6">
                    <div class="flex items-center justify-between gap-2 mb-3">
                      <div class="flex items-center gap-2">
                        <span class="px-2.5 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-xs font-bold">
                          Câu ${idx + 1}
                        </span>
                        <span class="text-xs font-medium text-slate-500 dark:text-slate-400">
                          ${escapeHtml(q.lessonName)} • ${escapeHtml(q.numberLabel)}
                        </span>
                      </div>
                      <span class="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        ${q.type === "tf" ? "Đúng / Sai (4 ý)" : q.type === "short" ? "Trả lời ngắn" : "Trắc nghiệm"}
                      </span>
                    </div>

                    <div class="text-sm sm:text-[15px] font-medium text-slate-900 dark:text-slate-100 leading-relaxed mb-4">
                      ${formatRichText(q.question)}
                    </div>

                    ${q.hasPasswordMockup ? renderPasswordMockup() : ""}

                    ${
                      q.type === "mcq"
                        ? `
                        <div class="space-y-2.5">
                          ${Object.entries(q.options)
                            .map(([optKey, optVal]) => {
                              const checked = userAns === optKey;
                              return `
                                <label data-mcq-opt="${optKey}" data-selected="${checked ? "true" : "false"}" class="ux-opt-card flex items-start gap-3 p-3.5 rounded-2xl border cursor-pointer ${
                                  checked
                                    ? "border-indigo-500/80 bg-indigo-50/85 dark:bg-indigo-500/15 dark:border-indigo-400/70 shadow-sm shadow-indigo-500/10"
                                    : "border-slate-200/85 dark:border-white/10 bg-white/55 dark:bg-white/[0.02] hover:border-indigo-400/50 dark:hover:border-indigo-400/40"
                                }">
                                  <input
                                    type="radio"
                                    name="q-${q.id}"
                                    value="${optKey}"
                                    ${checked ? "checked" : ""}
                                    onchange="window.__app.setMcqAnswer('${q.id}', '${optKey}')"
                                    class="sr-only"
                                  />
                                  <span data-opt-badge class="ux-opt-badge ${
                                    checked
                                      ? "bg-indigo-600 text-white dark:bg-indigo-400 dark:text-slate-950"
                                      : "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300"
                                  }">${optKey}</span>
                                  <div class="text-sm leading-relaxed text-slate-800 dark:text-slate-200 pt-0.5">
                                    <span>${formatRichText(optVal)}</span>
                                  </div>
                                </label>
                              `;
                            })
                            .join("")}
                        </div>
                      `
                        : q.type === "short"
                        ? `
                        <div class="space-y-2">
                          <label class="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                            Nhập đáp án số (dùng dấu phẩy hoặc chấm đều được, ví dụ: 0,636):
                          </label>
                          <input
                            type="text"
                            inputmode="decimal"
                            autocomplete="off"
                            placeholder="Nhập kết quả..."
                            value="${escapeHtml(typeof userAns === "string" ? userAns : "")}"
                            oninput="window.__app.setShortAnswer('${q.id}', this.value)"
                            class="w-full sm:w-64 px-4 py-2.5 rounded-xl border border-slate-300/90 dark:border-white/15 bg-white/85 dark:bg-slate-900/75 text-sm font-mono font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
                          />
                        </div>
                      `
                        : `
                        <div class="space-y-3">
                          ${q.statements
                            .map((s) => {
                              const cur = userAns && typeof userAns === "object" ? userAns[s.key] : undefined;
                              return `
                                <div class="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                  <div class="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                                    <span class="font-bold mr-1">${s.key})</span>
                                    <span>${formatRichText(s.text)}</span>
                                  </div>
                                  <div class="flex items-center gap-2 w-full sm:w-auto shrink-0">
                                    <button
                                      type="button"
                                      data-tf-stmt="${s.key}"
                                      data-tf-val="true"
                                      onclick="window.__app.setTfAnswer('${q.id}', '${s.key}', true)"
                                      class="btn flex-1 sm:flex-none px-3.5 py-2 sm:py-1.5 rounded-lg text-xs ${
                                        cur === true
                                          ? "bg-gradient-to-b from-emerald-500 to-emerald-600 text-white border border-emerald-400/40 shadow-sm shadow-emerald-600/30"
                                          : "btn-glass hover:border-emerald-400/60"
                                      }"
                                    >
                                      Đúng
                                    </button>
                                    <button
                                      type="button"
                                      data-tf-stmt="${s.key}"
                                      data-tf-val="false"
                                      onclick="window.__app.setTfAnswer('${q.id}', '${s.key}', false)"
                                      class="btn flex-1 sm:flex-none px-3.5 py-2 sm:py-1.5 rounded-lg text-xs ${
                                        cur === false
                                          ? "bg-gradient-to-b from-rose-500 to-rose-600 text-white border border-rose-400/40 shadow-sm shadow-rose-600/30"
                                          : "btn-glass hover:border-rose-400/60"
                                      }"
                                    >
                                      Sai
                                    </button>
                                  </div>
                                </div>
                              `;
                            })
                            .join("")}
                        </div>
                      `
                    }
                  </section>
                `;
              })
              .join("")}

            <div class="pt-2 pb-20 sm:pb-6">
              <button
                onclick="window.__app.submitQuiz()"
                class="btn btn-primary btn-sheen w-full h-12 rounded-xl text-base"
              >
                Nộp bài & Xem đáp án ngay
              </button>
            </div>
          </div>

          <aside class="hidden lg:block lg:col-span-4 sticky top-20 min-w-0">
            <div class="rounded-2xl glass-panel p-5 space-y-4">
              <div class="flex items-center justify-between">
                <h3 class="text-sm font-bold text-slate-900 dark:text-slate-100">Bảng câu hỏi</h3>
                <span class="text-xs text-slate-500 dark:text-slate-400">${state.questions.length} câu</span>
              </div>
              <div class="grid grid-cols-6 gap-2 max-h-[60vh] overflow-y-auto pr-1">
                ${state.questions
                  .map((q, idx) => {
                    const done = isQuestionAnswered(q);
                    const partial = !done && isQuestionPartiallyAnswered(q);
                    return `
                      <button
                        id="nav-btn-${q.id}"
                        type="button"
                        onclick="document.getElementById('q-${q.id}')?.scrollIntoView({ behavior: 'smooth', block: 'start' })"
                        class="btn-glide h-9 rounded-lg text-xs font-semibold border ${
                          done
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                            : partial
                            ? "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700"
                            : "bg-white/80 text-slate-700 border-slate-200 hover:border-slate-300 dark:bg-slate-900/80 dark:text-slate-300 dark:border-slate-800"
                        }"
                      >
                        ${idx + 1}
                      </button>
                    `;
                  })
                  .join("")}
              </div>
              <button
                onclick="window.__app.submitQuiz()"
                class="btn btn-primary w-full h-10 rounded-xl text-sm"
              >
                Nộp bài
              </button>
            </div>
          </aside>
        </div>

        <button
          onclick="window.__app.toggleMobileNav()"
          class="btn btn-primary lg:hidden fixed bottom-4 right-4 z-30 px-4 py-2.5 rounded-full text-xs"
        >
          ${ICONS.list}
          <span>Bảng câu hỏi</span>
        </button>
      </main>
    `;
  }

  function renderResults() {
    const r = state.result;
    if (!r) return "";

    const wrongCount = r.wrongQuestions.length;
    const correctCount = state.questions.length - wrongCount;

    const filteredQuestions = state.questions.filter((q) => {
      const ev = r.perQuestion[q.id];
      if (state.reviewFilter === "wrong") return !ev.isFullCorrect;
      if (state.reviewFilter === "correct") return ev.isFullCorrect;
      return true;
    });

    const scoreNum = Math.max(0, Math.min(10, Number(r.score10) || 0));
    const ringOffset = (251.33 * (1 - scoreNum / 10)).toFixed(2);
    const ringStroke = scoreNum >= 8 ? "#10B981" : scoreNum >= 5 ? "#6366F1" : "#F43F5E";

    return `
      <main class="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-4 py-4 sm:py-8 space-y-5 sm:space-y-6">
        <div class="ux-glow-card glide-in rounded-3xl glass-panel p-6">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div class="flex items-center gap-5">
              <!-- 081 / 099 | Animated Score Ring -->
              <div class="ux-score-ring-wrap" aria-label="Điểm số ${r.score10} trên 10">
                <svg class="ux-score-ring-svg" viewBox="0 0 96 96">
                  <circle class="ux-score-ring-track" cx="48" cy="48" r="40"></circle>
                  <circle class="ux-score-ring-fill" cx="48" cy="48" r="40" stroke="${ringStroke}" style="stroke-dashoffset: ${ringOffset};"></circle>
                </svg>
                <div class="ux-score-ring-center">
                  <span class="text-xl font-black tabular-nums text-slate-900 dark:text-white">${r.score10}</span>
                  <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">/ 10đ</span>
                </div>
              </div>
              <div class="space-y-2">
                <div class="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                  <span>${r.fromHistory ? `🕒 Bài làm cũ (${escapeHtml(r.historyLabel || "Lịch sử")}${r.historyDate ? ` • ${formatHistoryDate(r.historyDate)}` : ""})` : "✓ Đã hoàn thành bài làm"}</span>
                  ${r.rank ? `<span>• Hạng: #${r.rank}</span>` : ""}
                  ${
                    r.submittedToLeaderboard
                      ? `<span class="opacity-85">• ${r.isNewBest ? "Kỷ lục mới" : "Giữ kỷ lục tốt nhất của IP"}</span>`
                      : ""
                  }
                </div>
                <h1 class="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
                  ${scoreNum >= 9 ? "Xuất sắc!" : scoreNum >= 8 ? "Rất tốt!" : scoreNum >= 5 ? "Hoàn thành tốt" : "Cố lên nhé!"}
                </h1>
                <p class="text-sm text-slate-600 dark:text-slate-400">
                  Đúng <strong>${r.correct}/${r.total} ý</strong> • Thời gian: <strong class="font-mono">${formatTimeCompact(r.timeMs)}</strong>
                </p>
              </div>
            </div>

            <div class="ux-results-actions grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 w-full md:w-auto">
              <button onclick="window.__app.openManualLbModal(true)" class="btn btn-amber text-xs sm:text-sm">
                ${ICONS.trophy}
                <span>Xem BXH</span>
              </button>
              <button onclick="window.__app.copyAchievement()" class="btn btn-glass text-xs sm:text-sm">
                ${ICONS.copy}
                <span>Copy điểm</span>
              </button>
              ${
                wrongCount > 0
                  ? `<button onclick="window.__app.retryWrongQuestions()" class="btn btn-danger text-xs sm:text-sm">
                      ${ICONS.refresh}
                      <span>Làm lại ${wrongCount} câu sai</span>
                    </button>`
                  : ""
              }
              <button onclick="window.__app.goHome()" class="btn btn-primary text-xs sm:text-sm ${wrongCount === 0 ? "col-span-2 sm:col-span-1" : ""}">
                ${ICONS.home}
                <span>${state.returnView === "quiz15" ? "Về Ôn 15 phút" : "Về trang chủ"}</span>
              </button>
            </div>
          </div>

          ${
            r.byLesson.length > 1
              ? `
              <div class="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800">
                <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Thống kê theo từng bài</h3>
                <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                  ${r.byLesson
                    .map((b) => {
                      const pct = Math.round((b.correct / Math.max(1, b.total)) * 100);
                      return `
                        <div class="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50">
                          <div class="text-xs font-bold text-slate-700 dark:text-slate-300">${escapeHtml(b.name)}</div>
                          <div class="text-lg font-extrabold text-indigo-600 dark:text-indigo-400 mt-0.5">${b.correct}/${b.total}</div>
                          <div class="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 mt-1.5 overflow-hidden">
                            <div class="h-full ${pct >= 80 ? "bg-emerald-500" : pct >= 50 ? "bg-amber-500" : "bg-rose-500"}" style="width: ${pct}%"></div>
                          </div>
                        </div>
                      `;
                    })
                    .join("")}
                </div>
              </div>
            `
              : ""
          }
        </div>

        <div class="ux-glow-card glide-in glide-d1 rounded-2xl glass-panel border border-amber-500/25 px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-start sm:items-center gap-2.5 min-w-0">
            <span class="mt-1 sm:mt-0 w-2 h-2 rounded-full bg-amber-500 shrink-0 shadow-sm shadow-amber-500/60" aria-hidden="true"></span>
            <p class="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              <strong class="font-bold text-slate-900 dark:text-white">Đáp án do Admin biên soạn.</strong> Phát hiện sai sót vui lòng liên hệ Admin:
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href="https://www.facebook.com/share/1CTiuah7tW/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-soft px-3.5 py-1.5 text-xs"
            >
              <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
              <span>Facebook Admin</span>
            </a>
            <a
              href="https://zalo.me/0876516166"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-glass px-3.5 py-1.5 text-xs font-mono"
            >
              <span>Zalo: 0876516166</span>
            </a>
            <button
              type="button"
              onclick="window.__app.copyAdminZalo()"
              title="Sao chép số Zalo Admin"
              aria-label="Sao chép số Zalo Admin"
              class="btn btn-glass px-2.5 py-1.5 text-xs"
            >
              ${ICONS.copy}
            </button>
          </div>
        </div>

        <div class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h2 class="text-lg font-bold text-slate-900 dark:text-slate-100">📝 Chi tiết Đúng / Sai để học lại</h2>
            <div class="seg-control w-full sm:w-auto">
              <button
                onclick="window.__app.setReviewFilter('all')"
                class="seg-btn flex-1 sm:flex-none text-center ${
                  state.reviewFilter === "all" ? "seg-btn-active text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }"
              >
                Tất cả (${state.questions.length})
              </button>
              <button
                onclick="window.__app.setReviewFilter('wrong')"
                class="seg-btn flex-1 sm:flex-none text-center ${
                  state.reviewFilter === "wrong" ? "seg-btn-active text-rose-600 dark:text-rose-400" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }"
              >
                Câu sai (${wrongCount})
              </button>
              <button
                onclick="window.__app.setReviewFilter('correct')"
                class="seg-btn flex-1 sm:flex-none text-center ${
                  state.reviewFilter === "correct" ? "seg-btn-active text-emerald-600 dark:text-emerald-400" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                }"
              >
                Câu đúng (${correctCount})
              </button>
            </div>
          </div>

          ${
            filteredQuestions.length === 0
              ? `<div class="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">Không có câu nào trong mục lọc này 🎉</div>`
              : filteredQuestions
                  .map((q) => {
                    const origIdx = state.questions.findIndex((x) => x.id === q.id);
                    const ev = r.perQuestion[q.id];
                    const userAns = state.answers[q.id];
                    const statusBadge = ev.isFullCorrect
                      ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">✓ Đúng</span>`
                      : ev.isUnanswered
                      ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">Chưa làm</span>`
                      : `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">✗ Sai (${ev.correct}/${ev.total})</span>`;

                    return `
                      <div class="quiz-card rounded-2xl border ${
                        ev.isFullCorrect
                          ? "border-emerald-200/90 dark:border-emerald-900/60"
                          : "border-rose-200/90 dark:border-rose-900/60"
                      } glass-card-light p-5 sm:p-6 space-y-4">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <div class="flex items-center gap-2">
                            <span class="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-bold">Câu ${origIdx + 1}</span>
                            <span class="text-xs text-slate-500 dark:text-slate-400">${escapeHtml(q.lessonName)} • ${escapeHtml(q.numberLabel)}</span>
                          </div>
                          ${statusBadge}
                        </div>

                        <div class="text-sm sm:text-[15px] font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                          ${formatRichText(q.question)}
                        </div>

                        ${q.hasPasswordMockup ? renderPasswordMockup() : ""}

                        ${
                          q.type === "mcq"
                            ? `
                            <div class="space-y-2">
                              ${Object.entries(q.options)
                                .map(([optKey, optVal]) => {
                                  const isCorrectOpt = optKey === q.answer;
                                  const isChosen = optKey === userAns;
                                  let cls = "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300";
                                  let tag = "";
                                  if (isCorrectOpt) {
                                    cls = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-medium";
                                    tag = `<span class="ml-auto text-xs font-bold text-emerald-700 dark:text-emerald-300">Đáp án đúng</span>`;
                                  } else if (isChosen && !isCorrectOpt) {
                                    cls = "border-rose-400 bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200";
                                    tag = `<span class="ml-auto text-xs font-bold text-rose-700 dark:text-rose-300">Bạn chọn</span>`;
                                  }
                                  return `
                                    <div class="flex items-center gap-2.5 p-3 rounded-xl border text-sm ${cls}">
                                      <span class="font-bold">${optKey}.</span>
                                      <span>${formatRichText(optVal)}</span>
                                      ${tag}
                                    </div>
                                  `;
                                })
                                .join("")}
                            </div>
                          `
                            : q.type === "short"
                            ? `
                            <div class="p-3.5 rounded-xl border ${
                              ev.isFullCorrect
                                ? "border-emerald-300 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/30"
                                : "border-rose-300 bg-rose-50/60 dark:border-rose-900 dark:bg-rose-950/30"
                            } flex flex-wrap items-center justify-between gap-3 text-sm">
                              <div class="flex items-center gap-2">
                                <span class="text-slate-600 dark:text-slate-400">Bạn nhập:</span>
                                <span class="font-mono font-bold px-2.5 py-0.5 rounded bg-white/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white">
                                  ${escapeHtml(typeof userAns === "string" && userAns.trim() ? userAns.trim() : "Trống")}
                                </span>
                              </div>
                              <div class="flex items-center gap-2">
                                <span class="text-slate-600 dark:text-slate-400">Đáp án đúng:</span>
                                <span class="font-mono font-bold px-2.5 py-0.5 rounded bg-emerald-600 text-white">
                                  ${escapeHtml(String(q.answer))}
                                </span>
                              </div>
                            </div>
                          `
                            : `
                            <div class="space-y-2">
                              ${q.statements
                                .map((s) => {
                                  const chosen = userAns && typeof userAns === "object" ? userAns[s.key] : undefined;
                                  const isOk = chosen === s.answer;
                                  return `
                                    <div class="p-3 rounded-xl border ${
                                      isOk
                                        ? "border-emerald-300 bg-emerald-50/60 dark:border-emerald-900 dark:bg-emerald-950/30"
                                        : "border-rose-300 bg-rose-50/60 dark:border-rose-900 dark:bg-rose-950/30"
                                    } flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                                      <div>
                                        <span class="font-bold mr-1">${s.key})</span>
                                        <span>${formatRichText(s.text)}</span>
                                      </div>
                                      <div class="flex items-center gap-2 shrink-0 text-xs font-semibold">
                                        <span class="px-2 py-0.5 rounded bg-white/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                                          Chọn: ${chosen === true ? "Đúng" : chosen === false ? "Sai" : "Trống"}
                                        </span>
                                        <span class="px-2 py-0.5 rounded ${
                                          s.answer ? "bg-emerald-600 text-white" : "bg-rose-600 text-white"
                                        }">
                                          Đáp án: ${s.answer ? "Đúng" : "Sai"}
                                        </span>
                                      </div>
                                    </div>
                                  `;
                                })
                                .join("")}
                            </div>
                          `
                        }

                        <div class="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
                          <span class="font-bold">💡 Giải thích: </span>
                          <span>${formatRichText(q.explanation || "")}</span>
                        </div>
                      </div>
                    `;
                  })
                  .join("")
          }
        </div>
      </main>
    `;
  }

  function renderLeaderboardModal() {
    const isAuto = state.showSubmitLbModal;
    const isManual = state.showManualLbModal;
    if (!isAuto && !isManual) return "";

    const r = state.result;
    const meta = getBoardMeta();
    const closeFn = isAuto ? "window.__app.closeSubmitLbModal()" : "window.__app.openManualLbModal(false)";

    return `
      <div class="modal-backdrop-in fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4" onclick="${closeFn}">
        <div class="modal-panel-in w-full max-w-xl rounded-2xl glass-panel p-5 sm:p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col" onclick="event.stopPropagation()">
          <div class="flex items-center justify-between gap-3">
            <div>
              <h3 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100">
                🏆 ${meta.title}
              </h3>
              ${
                r
                  ? `<p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Kết quả của bạn: <strong class="text-indigo-600 dark:text-indigo-400">${r.score10}/10</strong> (${r.correct}/${r.total} ý) • <strong class="font-mono">${formatTimeCompact(r.timeMs)}</strong>${r.rank ? ` • <strong>Hạng #${r.rank}</strong>` : ""}
                    </p>`
                  : ""
              }
            </div>
            <button onclick="${closeFn}" class="btn btn-glass px-3 py-1.5 rounded-xl text-xs">
              Đóng
            </button>
          </div>

          ${
            isAuto
              ? `<div class="text-xs font-medium text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 rounded-lg px-3 py-2 flex items-center justify-between">
                  <span>⏳ Tự động ẩn sau 2 giây để bạn xem đáp án đúng/sai...</span>
                </div>`
              : ""
          }

          <div class="overflow-y-auto flex-1">
            ${renderLeaderboardTable(15, true, meta.key)}
          </div>
        </div>
      </div>
    `;
  }

  function renderSetupModal() {
    if (!state.setupModalOpen) return "";
    return `
      <div class="modal-backdrop-in fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4" onclick="window.__app.openSetupModal(false)">
        <div class="modal-panel-in w-full max-w-lg rounded-2xl glass-panel p-6 shadow-xl space-y-4" onclick="event.stopPropagation()">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-bold text-slate-900 dark:text-slate-100">⚙️ Bật Bảng Xếp Hạng Online chung</h3>
            <button onclick="window.__app.openSetupModal(false)" class="btn btn-glass text-xs px-2.5 py-1 rounded-lg">Đóng</button>
          </div>
          <p class="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Bạn có thể dùng file <code class="code-pill">google-apps-script.gs</code> để kết nối Google Sheets riêng nếu cần.
          </p>
          <div class="pt-2 flex justify-end">
            <button onclick="window.__app.openSetupModal(false)" class="btn btn-primary px-4 py-2 rounded-xl text-xs">Đã hiểu</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderMobileNavModal() {
    if (state.view !== "quiz" || !state.mobileNavOpen) return "";
    return `
      <div class="modal-backdrop-in lg:hidden fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs flex items-end" onclick="window.__app.toggleMobileNav()">
        <div class="sheet-up w-full glass-panel rounded-t-2xl p-5 max-h-[75vh] overflow-y-auto" onclick="event.stopPropagation()">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-sm font-bold">Chuyển nhanh đến câu</h3>
            <button onclick="window.__app.toggleMobileNav()" class="btn btn-glass text-xs px-2.5 py-1 rounded-lg">Đóng</button>
          </div>
          <div class="grid grid-cols-5 sm:grid-cols-6 gap-2">
            ${state.questions
              .map((q, idx) => {
                const done = isQuestionAnswered(q);
                const partial = !done && isQuestionPartiallyAnswered(q);
                return `
                  <button
                    id="mnav-btn-${q.id}"
                    type="button"
                    onclick="window.__app.toggleMobileNav(); setTimeout(() => document.getElementById('q-${q.id}')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);"
                    class="btn-glide h-9 rounded-lg text-xs font-semibold border ${
                      done
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : partial
                        ? "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-700"
                        : "bg-white/80 text-slate-700 border-slate-200 dark:bg-slate-900/80 dark:text-slate-300 dark:border-slate-800"
                    }"
                  >
                    ${idx + 1}
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderToast() {
    if (!state.toast) return "";
    const dotColor =
      state.toast.type === "error"
        ? "bg-rose-400"
        : state.toast.type === "success"
        ? "bg-emerald-400"
        : "bg-indigo-400";
    const color =
      state.toast.type === "error"
        ? "bg-rose-950/90 text-rose-50 border-rose-400/35"
        : state.toast.type === "success"
        ? "bg-emerald-950/90 text-emerald-50 border-emerald-400/35"
        : "bg-[#13141C]/92 text-[#F4F0E8] dark:bg-[#F4F0E8]/95 dark:text-[#13141C] border-white/15 dark:border-black/10";
    return `
      <div id="toast-pill" class="toast-in fixed bottom-5 left-1/2 z-50 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border backdrop-blur-xl text-xs sm:text-sm font-semibold shadow-2xl ${color}">
        <span class="w-2 h-2 rounded-full shrink-0 ${dotColor}"></span>
        <span>${escapeHtml(state.toast.message)}</span>
      </div>
    `;
  }

  function renderToastIntoRoot() {
    const toastRoot = document.getElementById("toast-root");
    if (toastRoot) toastRoot.innerHTML = renderToast();
  }

  function renderHonorModal() {
    if (!state.honorEntry || !state.honorEntry.entry) return "";
    const { entry, rank } = state.honorEntry;
    const isTop1 = rank === 1;
    const badgeClass = isTop1 ? "rank-1-pill" : rank === 2 ? "rank-2-pill" : "rank-3-pill";
    const title = isTop1 ? "ĐƯƠNG KIM QUÁN QUÂN • TOP 1" : rank === 2 ? "Á QUÂN 1 • HẠNG 2" : "Á QUÂN 2 • HẠNG 3";

    return `
      <div class="modal-backdrop-in fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4" onclick="window.__app.closeHonorModal()">
        <div class="modal-panel-in w-full max-w-md ${isTop1 ? "champion-card" : "glass-panel"} rounded-3xl p-6 sm:p-7 text-center space-y-5" onclick="event.stopPropagation()">
          <div class="flex justify-end -mb-2">
            <button onclick="window.__app.closeHonorModal()" class="btn btn-glass w-8 h-8 text-xs">✕</button>
          </div>
          <div class="crown-float w-16 h-16 rounded-2xl ${badgeClass} flex items-center justify-center mx-auto shadow-lg">
            ${isTop1 ? ICONS.crown : ICONS.medal}
          </div>
          <div class="space-y-1.5">
            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wider uppercase ${badgeClass}">
              ${title}
            </div>
            <h3 class="text-2xl font-extrabold text-slate-900 dark:text-white pt-1">${renderDisplayName(entry.name, isVipDanhEntry(entry))}</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400">
              ${entry.className ? `Lớp ${escapeHtml(entry.className)}` : "Học sinh tự do"}${entry.attempts > 1 ? ` • ${entry.attempts} lượt thi` : ""}
            </p>
          </div>

          <div class="grid grid-cols-3 gap-2.5 p-3.5 rounded-2xl bg-slate-900/[0.04] dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10">
            <div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400">Điểm</div>
              <div class="text-lg font-extrabold text-indigo-600 dark:text-indigo-300 tabular-nums">${Number(entry.score10).toFixed(2)}</div>
            </div>
            <div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400">Số ý đúng</div>
              <div class="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums">${entry.correct}/${entry.total}</div>
            </div>
            <div>
              <div class="text-[11px] text-slate-500 dark:text-slate-400">Thời gian</div>
              <div class="text-sm font-extrabold font-mono text-amber-600 dark:text-amber-300 pt-1 tabular-nums">${formatTimeCompact(entry.timeMs)}</div>
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-2.5 pt-1">
            <button onclick="window.__app.fireConfetti(${isTop1})" class="btn btn-amber flex-1 py-2.5 text-xs">
              ${ICONS.sparkles}
              <span>Chúc mừng</span>
            </button>
            <button onclick="window.__app.closeHonorModal(); window.__app.startQuiz('${state.honorEntry?.board === "15m" ? "quiz15" : "full"}');" class="btn btn-primary btn-sheen flex-1 py-2.5 text-xs">
              ${ICONS.zap}
              <span>Thách đấu phá kỷ lục</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function triggerCompletedIsland() {
    if (state.islandTimer) clearTimeout(state.islandTimer);
    if (state.islandHideTimer) clearTimeout(state.islandHideTimer);
    state.islandCompleted = true;
    state.islandExpanded = true;
    renderModal();
    state.islandTimer = setTimeout(() => {
      const islandEl = document.getElementById("ux-dynamic-island");
      if (islandEl) islandEl.classList.add("is-leaving");
      state.islandHideTimer = setTimeout(() => {
        state.islandCompleted = false;
        state.islandExpanded = false;
        renderModal();
      }, 320);
    }, 4000);
  }

  function dismissCompletedIsland() {
    if (state.islandTimer) clearTimeout(state.islandTimer);
    if (state.islandHideTimer) clearTimeout(state.islandHideTimer);
    const islandEl = document.getElementById("ux-dynamic-island");
    if (islandEl) islandEl.classList.add("is-leaving");
    setTimeout(() => {
      state.islandCompleted = false;
      state.islandExpanded = false;
      renderModal();
    }, 240);
  }

  function toggleDynamicIsland() {
    if (state.islandCompleted) return;
    state.islandExpanded = !state.islandExpanded;
    renderModal();
  }

  function renderDynamicIsland() {
    // 1. Completion celebration state (auto-hides after 4s)
    if (state.islandCompleted && state.result) {
      const r = state.result;
      const pct = Math.round((r.correct / Math.max(1, r.total)) * 100);
      return `
        <div class="ux-island-wrap" role="status" aria-live="polite">
          <div id="ux-dynamic-island" class="ux-island is-expanded ux-island-enter">
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-2.5 min-w-0">
                <div class="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center shrink-0">
                  ${ICONS.check}
                </div>
                <div class="min-w-0">
                  <div class="text-xs font-extrabold tracking-tight text-white flex items-center gap-1.5">
                    <span>Hoàn thành bài làm!</span>
                    ${r.rank ? `<span class="px-1.5 py-0.5 rounded-full text-[10px] bg-amber-400/20 text-amber-200 border border-amber-400/35">#${r.rank}</span>` : ""}
                  </div>
                  <div class="text-[11px] text-slate-300 tabular-nums truncate">
                    <strong class="text-emerald-300">${r.score10}/10đ</strong> • ${r.correct}/${r.total} ý (${pct}%) • <span class="font-mono">${formatTimeCompact(r.timeMs)}</span>
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button type="button" onclick="window.__app.dismissCompletedIsland(); window.__app.openManualLbModal(true);" class="ux-island-btn ux-island-btn-primary">
                  ${ICONS.trophy}
                  <span>BXH</span>
                </button>
                <button type="button" onclick="window.__app.dismissCompletedIsland()" aria-label="Đóng thông báo" class="ux-island-btn !px-2">
                  ${ICONS.x}
                </button>
              </div>
            </div>
            <div class="ux-island-countdown" aria-hidden="true">
              <div class="ux-island-countdown-bar"></div>
            </div>
          </div>
        </div>
      `;
    }

    // Only show Dynamic Island for the 4-second completion notification after submit
    return "";
  }

  function renderHistoryModal() {
    if (!state.historyModalOpen) return "";
    const list = getHistoryList();

    return `
      <div class="modal-backdrop-in fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-4" onclick="window.__app.openHistoryModal(false)">
        <div class="modal-panel-in w-full max-w-2xl rounded-3xl glass-panel p-5 sm:p-6 shadow-2xl space-y-4 max-h-[85vh] flex flex-col" onclick="event.stopPropagation()">
          <div class="flex items-center justify-between gap-3">
            <div>
              <h3 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <span class="text-indigo-600 dark:text-indigo-300">${ICONS.clock}</span>
                <span>Lịch sử làm bài</span>
              </h3>
              <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Lưu tối đa 25 lượt làm gần nhất trên máy để bạn mở lại xem đáp án &amp; giải thích.
              </p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              ${
                list.length > 0
                  ? `<button type="button" onclick="window.__app.clearHistoryList()" class="btn btn-danger text-xs">Xóa hết</button>`
                  : ""
              }
              <button type="button" onclick="window.__app.openHistoryModal(false)" class="btn btn-glass text-xs">Đóng</button>
            </div>
          </div>

          <div class="overflow-y-auto flex-1 space-y-2.5 pr-1">
            ${
              list.length === 0
                ? `
                <div class="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/50 dark:bg-white/[0.03] p-8 text-center text-sm text-slate-500 dark:text-slate-400">
                  Chưa có bài làm nào được lưu. Hoàn thành và nộp 1 bài để xem lại đáp án tại đây nhé!
                </div>
              `
                : list
                    .map((item) => {
                      const s = Number(item.score10) || 0;
                      const scoreCls =
                        s >= 8
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25"
                          : s >= 5
                          ? "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/25"
                          : "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/25";
                      return `
                        <div class="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/65 dark:bg-white/[0.03] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div class="flex items-center gap-3 min-w-0">
                            <div class="px-2.5 py-1.5 rounded-xl border text-sm font-black tabular-nums shrink-0 ${scoreCls}">
                              ${s.toFixed(2)}đ
                            </div>
                            <div class="min-w-0">
                              <div class="text-sm font-bold text-slate-900 dark:text-white truncate">
                                ${escapeHtml(item.modeLabel || "Bài làm")}
                              </div>
                              <div class="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5 tabular-nums">
                                <span>Đúng <strong>${item.correct}/${item.total}</strong> ý</span>
                                <span>•</span>
                                <span class="font-mono">${formatTimeCompact(item.timeMs)}</span>
                                ${item.createdAt ? `<span>•</span><span>${formatHistoryDate(item.createdAt)}</span>` : ""}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onclick="window.__app.openHistoryAttempt('${item.id}')"
                            class="btn btn-soft text-xs shrink-0 self-end sm:self-center"
                          >
                            <span>Xem đáp án</span>
                            ${ICONS.arrowRight}
                          </button>
                        </div>
                      `;
                    })
                    .join("")
            }
          </div>
        </div>
      </div>
    `;
  }

  function renderRacePickerModal() {
    if (!state.racePickerOpen) return "";
    const title = CONFIG.RACE_MODAL_TITLE || "Chọn Mã đề Đua Top 1";
    const desc = CONFIG.RACE_MODAL_DESC || "Chọn mã đề bạn muốn thi Đua Top 1:";
    return `
      <div class="modal-backdrop-in fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4" onclick="window.__app.closeRacePicker()">
        <div class="modal-panel-in w-full max-w-lg rounded-3xl glass-panel p-5 sm:p-6 shadow-2xl space-y-4" onclick="event.stopPropagation()">
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-10 h-10 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0">
                ${ICONS.trophy}
              </div>
              <div class="min-w-0">
                <h3 class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white truncate">${escapeHtml(title)}</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${escapeHtml(desc)}</p>
              </div>
            </div>
            <button type="button" onclick="window.__app.closeRacePicker()" class="btn btn-glass px-3 py-1.5 text-xs shrink-0">Đóng</button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${LESSONS.map((l, idx) => {
              const count = ALL_QUESTIONS.filter((q) => q.lessonId === l.id).length;
              const acc = LESSON_ACCENTS[idx % LESSON_ACCENTS.length];
              return `
                <button
                  type="button"
                  onclick="window.__app.startQuiz('full', '${l.id}')"
                  class="ux-glow-card btn-glide hover-lift active:scale-[0.98] group text-left p-4 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] hover:bg-white dark:hover:bg-white/[0.08] ${acc.ring}"
                >
                  <div class="flex items-center justify-between gap-2 mb-1.5">
                    <span class="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider ${acc.text}">
                      <span class="w-2 h-2 rounded-full ${acc.dot}"></span>
                      ${escapeHtml(l.name)}
                    </span>
                    <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300">
                      ${count} câu
                    </span>
                  </div>
                  <div class="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">${escapeHtml(l.title || "")}</div>
                </button>
              `;
            }).join("")}
          </div>

          <div class="pt-1 flex items-center justify-between gap-2 border-t border-slate-200/70 dark:border-white/10">
            <span class="text-[11px] text-slate-500 dark:text-slate-400">Hoặc thử vận may với 1 mã đề ngẫu nhiên:</span>
            <button
              type="button"
              onclick="window.__app.startRandomRaceLesson()"
              class="btn btn-primary px-3.5 py-1.5 text-xs shrink-0"
            >
              ${ICONS.sparkles}
              <span>Chọn ngẫu nhiên</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderDanhAuthModal() {
    if (!state.danhAuthModal) return "";
    const m = state.danhAuthModal;
    return `
      <div class="modal-backdrop-in fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4" onclick="window.__app.closeDanhAuthModal()">
        <div class="modal-panel-in w-full max-w-md glass-panel rounded-3xl p-6 sm:p-7 text-center space-y-5 shadow-2xl border border-amber-400/30" onclick="event.stopPropagation()">
          <div class="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-600/30 via-rose-700/25 to-amber-500/30 border border-amber-400/45 flex items-center justify-center mx-auto shadow-lg">
            <span class="vip-danh-crown text-2xl">${VN_FLAG_SVG}</span>
          </div>
          <div class="space-y-1.5">
            <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">Xác Thực Tên "${escapeHtml(m.targetName)}"</h3>
            <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Tên <strong>Danh</strong> được bảo vệ bằng mật khẩu Admin. Xác thực thành công sẽ mở hiệu ứng <span class="vip-danh-text font-extrabold">Đỏ Vàng Sao Việt Nam</span> &amp; cờ Việt Nam trên BXH!
            </p>
          </div>
          <div class="space-y-2.5 text-left">
            <input
              id="danh-auth-pin-input"
              type="text"
              autocomplete="off"
              spellcheck="false"
              placeholder="Nhập mật khẩu Admin..."
              style="-webkit-text-security: disc;"
              onkeydown="if(event.key==='Enter') window.__app.submitDanhAuth()"
              class="w-full h-11 px-4 rounded-full bg-slate-100 dark:bg-black/50 border border-slate-300 dark:border-white/15 text-sm text-center text-slate-900 dark:text-white focus:outline-none focus:border-amber-400"
            />
            ${m.error ? `<div class="text-xs font-semibold text-rose-500 dark:text-rose-400 text-center">${escapeHtml(m.error)}</div>` : ""}
          </div>
          <div class="flex items-center justify-end gap-2 pt-1">
            <button type="button" onclick="window.__app.closeDanhAuthModal()" class="btn btn-glass px-4 py-2 text-xs">Hủy / Đổi tên khác</button>
            <button type="button" onclick="window.__app.submitDanhAuth()" ${m.loading ? "disabled" : ""} class="btn btn-primary px-5 py-2 text-xs">
              ${m.loading ? "Đang kiểm tra..." : "Mở Khóa 👑"}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderModal() {
    const modalRoot = document.getElementById("modal-root");
    if (!modalRoot) return;
    modalRoot.innerHTML = renderDynamicIsland() + renderLeaderboardModal() + renderSetupModal() + renderMobileNavModal() + renderHonorModal() + renderHistoryModal() + renderRacePickerModal() + renderDanhAuthModal();
  }

  function renderQuiz15Home() {
    const draft = restoreDraftIfAny();
    const mcqCount = QUIZ_15M_QUESTIONS.filter((q) => q.type === "mcq").length;
    const tfCount = QUIZ_15M_QUESTIONS.filter((q) => q.type === "tf").length;
    const totalPts = countTotalPoints(QUIZ_15M_QUESTIONS);

    return `
      <main class="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-4 py-4 sm:py-8 space-y-5 sm:space-y-6">
        ${
          draft
            ? `
            <div class="rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-4 flex flex-wrap items-center justify-between gap-3">
              <div class="text-sm">
                <span class="font-semibold text-indigo-900 dark:text-indigo-200">Bạn đang có bài làm dở</span>
                <span class="text-indigo-700 dark:text-indigo-300"> (${Object.keys(draft.answers || {}).length}/${draft.questions.length} câu • ${formatTimeCompact(draft.elapsedMs)})</span>
              </div>
              <div class="flex items-center gap-2">
                <button onclick="window.__app.clearDraftAndRefresh()" class="btn btn-glass px-3 py-1.5 text-xs">Bỏ qua</button>
                <button onclick="window.__app.resumeDraft()" class="btn btn-primary px-3.5 py-1.5 text-xs">Làm tiếp ngay</button>
              </div>
            </div>
          `
            : ""
        }

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-7 min-w-0">
            <div class="ux-glow-card glide-in rounded-3xl glass-panel p-4 sm:p-7 space-y-5">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                ${ICONS.zap}
                <span>ÔN KIỂM TRA 15 PHÚT • BXH RIÊNG</span>
              </div>

              <div>
                <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  Bộ đề Ôn 15 phút
                </h1>
                <p class="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  Tổng hợp <strong>${mcqCount} câu Trắc nghiệm</strong> và <strong>${tfCount} câu Đúng/Sai (${totalPts} ý)</strong> ôn tập HTML (Danh sách, Bảng, Liên kết, Đa phương tiện, Biểu mẫu). Hoàn thành toàn bộ ${QUIZ_15M_QUESTIONS.length} câu để đua <strong>BXH Ôn 15 phút riêng</strong> (không ảnh hưởng BXH HK1).
                </p>
              </div>

              ${renderProfileBlock()}

              <div class="grid grid-cols-3 gap-2 sm:gap-3">
                <div class="min-w-0 p-2.5 sm:p-3.5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/[0.03]">
                  <div class="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">Tổng câu</div>
                  <div class="text-sm sm:text-lg font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5 truncate">${QUIZ_15M_QUESTIONS.length} câu</div>
                </div>
                <div class="min-w-0 p-2.5 sm:p-3.5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/[0.03]">
                  <div class="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">Tổng ý chấm</div>
                  <div class="text-sm sm:text-lg font-extrabold text-indigo-600 dark:text-indigo-300 tabular-nums mt-0.5 truncate">${totalPts} ý</div>
                </div>
                <div class="min-w-0 p-2.5 sm:p-3.5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/[0.03]">
                  <div class="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">Cấu trúc</div>
                  <div class="text-sm sm:text-lg font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5 truncate">${mcqCount} TN + ${tfCount} Đ/S</div>
                </div>
              </div>

              <button
                onclick="window.__app.startQuiz('quiz15')"
                class="ux-liquid-btn ux-magnetic w-full h-12 text-sm sm:text-base"
              >
                ${ICONS.trophy}
                <span>Đua Top 1 Ôn 15 phút (${QUIZ_15M_QUESTIONS.length} câu)</span>
              </button>

              ${
                getHistoryList().length > 0
                  ? `
              <div class="p-3.5 rounded-2xl border border-sky-500/25 bg-sky-500/[0.07] dark:bg-sky-500/[0.1] flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-300 flex items-center justify-center shrink-0">
                    ${ICONS.clock}
                  </div>
                  <div class="min-w-0">
                    <div class="text-sm font-bold text-slate-900 dark:text-white">Bài đã làm (${getHistoryList().length} lượt)</div>
                    <div class="text-xs text-slate-500 dark:text-slate-400">Xem lại điểm số, đáp án &amp; giải thích các lần thi trước</div>
                  </div>
                </div>
                <div class="flex items-center gap-2 shrink-0 ml-auto">
                  <button type="button" onclick="window.__app.clearHistoryList()" class="btn btn-glass text-xs">Xóa</button>
                  <button type="button" onclick="window.__app.openHistoryModal(true)" class="btn btn-primary text-xs">Xem lại</button>
                </div>
              </div>
              `
                  : ""
              }

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  onclick="window.__app.startQuiz('quiz15_mcq')"
                  class="ux-glow-card btn-glide hover-lift text-left p-4 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] hover:border-indigo-400/60"
                >
                  <div class="flex items-center justify-between mb-1">
                    <span class="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Phần I</span>
                    <span class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300">${mcqCount} câu</span>
                  </div>
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-sm font-semibold text-slate-800 dark:text-slate-100">Trắc nghiệm nhiều lựa chọn</span>
                    <span class="text-slate-400">${ICONS.arrowRight}</span>
                  </div>
                </button>

                <button
                  onclick="window.__app.startQuiz('quiz15_tf')"
                  class="ux-glow-card btn-glide hover-lift text-left p-4 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] hover:border-emerald-400/60"
                >
                  <div class="flex items-center justify-between mb-1">
                    <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Phần II</span>
                    <span class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-300">${tfCount} câu (8 ý)</span>
                  </div>
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-sm font-semibold text-slate-800 dark:text-slate-100">Trắc nghiệm Đúng / Sai</span>
                    <span class="text-slate-400">${ICONS.arrowRight}</span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 glide-in glide-d2 min-w-0">
            ${renderLeaderboardTable(10, false, "15m")}
          </div>
        </div>
      </main>
    `;
  }

  function render() {
    const appEl = document.getElementById("app");
    if (!appEl) return;
    let content = renderHeader();
    if (state.view === "home") content += renderHome();
    else if (state.view === "quiz15") content += renderQuiz15Home();
    else if (state.view === "quiz") content += renderQuiz();
    else if (state.view === "results") content += renderResults();
    appEl.innerHTML = content;
    renderModal();
  }

  window.__app = {
    toggleTheme,
    syncInputsToPlayer,
    saveLoginProfile,
    startEditProfile,
    startQuiz,
    resumeDraft,
    clearDraftAndRefresh: () => {
      clearDraft();
      render();
    },
    setMcqAnswer,
    setShortAnswer,
    setTfAnswer,
    refreshQuestionCard: () => {},
    submitQuiz,
    fetchLeaderboard,
    closeSubmitLbModal,
    openManualLbModal: (open) => {
      state.showManualLbModal = open;
      renderModal();
    },
    copyAchievement,
    retryWrongQuestions: () => {
      if (!state.result || state.result.wrongQuestions.length === 0) return;
      startQuiz("retry", null, [...state.result.wrongQuestions]);
    },
    setReviewFilter: (filter) => {
      state.reviewFilter = filter;
      render();
    },
    toggleMobileNav: () => {
      state.mobileNavOpen = !state.mobileNavOpen;
      renderModal();
    },
    openSetupModal: (open) => {
      state.setupModalOpen = open;
      renderModal();
    },
    openHistoryModal: (open) => {
      state.historyModalOpen = open;
      renderModal();
    },
    closeRacePicker: () => {
      state.racePickerOpen = false;
      renderModal();
    },
    startRandomRaceLesson: () => {
      if (LESSONS.length === 0) return;
      const pick = LESSONS[Math.floor(Math.random() * LESSONS.length)];
      startQuiz("full", pick.id);
    },
    openHistoryAttempt,
    clearHistoryList,
    openHonorModal,
    closeHonorModal,
    openDanhAuthModal: () => openDanhAuthModal(state.player.name || "Danh", () => {
      persistPlayer(state.player);
      state.editingProfile = false;
      render();
    }),
    closeDanhAuthModal,
    submitDanhAuth,
    dismissAdminNotice,
    toggleDynamicIsland,
    dismissCompletedIsland,
    toggleLiteMode: () => {
      if (window.__uxLite) {
        window.__uxLite.toggle();
        const on = window.__uxLite.isOn();
        showToast(on ? "Đã bật Chế độ nhẹ (tối ưu máy yếu)" : "Đã tắt Chế độ nhẹ", "info");
      } else {
        const next = !document.documentElement.classList.contains("lite-mode");
        document.documentElement.classList.toggle("lite-mode", next);
        try { localStorage.setItem("tin12_lite", next ? "1" : "0"); } catch {}
        showToast(next ? "Đã bật Chế độ nhẹ (tối ưu máy yếu)" : "Đã tắt Chế độ nhẹ", "info");
      }
    },
    copyAdminZalo: () => {
      const zalo = "0876516166";
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(zalo).then(() => showToast("Đã sao chép Zalo Admin: 0876516166", "success"));
      } else {
        showToast("Zalo Admin: 0876516166", "info");
      }
    },
    fireConfetti,
    nextStudyTip,
    toggleShuffleQuestions,
    clearWrongBank,
    confirmExitQuiz: () => {
      if (window.confirm("Bạn muốn thoát về trang chủ? Tiến độ đang làm vẫn được lưu tạm.")) {
        stopTimer();
        saveDraft();
        state.view = state.returnView || "home";
        render();
      }
    },
    openTab: (tab) => {
      if (state.view === "quiz") {
        if (!window.confirm("Bạn muốn thoát bài làm hiện tại? Tiến độ đang làm vẫn được lưu tạm.")) {
          return;
        }
        stopTimer();
        saveDraft();
      }
      state.showSubmitLbModal = false;
      state.showManualLbModal = false;
      state.returnView = tab === "quiz15" ? "quiz15" : "home";
      state.view = state.returnView;
      render();
    },
    goHome: () => {
      if (state.view === "quiz") {
        window.__app.confirmExitQuiz();
        return;
      }
      state.showSubmitLbModal = false;
      state.showManualLbModal = false;
      state.view = state.returnView || "home";
      render();
    }
  };

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEYS.PLAYER) syncPlayerAcrossSubjects();
  });
  window.addEventListener("pageshow", syncPlayerAcrossSubjects);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") syncPlayerAcrossSubjects();
  });

  ensureVipDanhStyles();
  applyTheme();
  render();
  fetchLeaderboard("hk1");
  if (QUIZ_15M_QUESTIONS.length > 0) {
    fetchLeaderboard("15m");
  }
})();
