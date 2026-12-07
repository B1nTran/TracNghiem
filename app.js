(function () {
  "use strict";

  const QUESTIONS = window.QUIZ_QUESTIONS || [];
  const CHAPTERS = window.QUIZ_CHAPTERS || [];
  const CHAPTER_MAP = Object.fromEntries(CHAPTERS.map((c) => [c.id, c]));
  const LETTERS = ["A", "B", "C", "D"];

  const CHAPTER_VISUALS = {
    1: {
      accent: "#e11d48",
      bg: "rgba(225, 29, 72, 0.12)",
      svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/><path d="M7 12h2.5l1.5-3 2 6 1.5-3H17"/></svg>'
    },
    2: {
      accent: "#0284c7",
      bg: "rgba(2, 132, 199, 0.12)",
      svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v7"/><path d="M12 10l-4 3v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5c0-2 2-4 6-4"/><path d="M12 10l4 3v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-5c0-2-2-4-6-4"/></svg>'
    },
    3: {
      accent: "#4f46e5",
      bg: "rgba(79, 70, 229, 0.12)",
      svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-3 4-6 7.5-6 11a6 6 0 0 0 12 0c0-3.5-3-7-6-11z"/><path d="M9 15c1.5 1 4.5 1 6 0"/></svg>'
    },
    4: {
      accent: "#d97706",
      bg: "rgba(217, 119, 6, 0.12)",
      svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="3" width="10" height="11" rx="2"/><path d="M12 6v5M9.5 8.5h5M12 14v7M9 21h6"/></svg>'
    },
    5: {
      accent: "#9333ea",
      bg: "rgba(147, 51, 234, 0.12)",
      svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 4a4.5 4.5 0 0 0-4 6.5A4 4 0 0 0 6 18h6V4h-2.5z"/><path d="M14.5 4a4.5 4.5 0 0 1 4 6.5A4 4 0 0 1 18 18h-6V4h2.5z"/></svg>'
    },
    6: {
      accent: "#0d9488",
      bg: "rgba(13, 148, 136, 0.12)",
      svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.5"/></svg>'
    },
    7: {
      accent: "#ea580c",
      bg: "rgba(234, 88, 12, 0.12)",
      svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v5l-4.5 8A2 2 0 0 0 7.2 19h9.6a2 2 0 0 0 1.7-3L14 8V3"/><path d="M7.5 14h9"/></svg>'
    },
    8: {
      accent: "#16a34a",
      bg: "rgba(22, 163, 74, 0.12)",
      svg: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16"/><path d="M8 7c0-1.5 2-2.5 4-2.5s4 1 4 2.5-4 2.5-4 4 4 2.5 4 4-2 2.5-4 2.5-4-1-4-2.5"/></svg>'
    }
  };

  const STORAGE_THEME = "tracnghiem_theme";
  const STORAGE_ANSWERS = "tracnghiem_answers";
  const STORAGE_VIEW_MODE = "tracnghiem_view_mode";

  // Safe storage wrapper so private browsing does not crash
  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (_) {
        return fallback;
      }
    },
    set(key, val) {
      try {
        localStorage.setItem(key, JSON.stringify(val));
      } catch (_) {}
    }
  };

  let savedViewMode = "scroll";
  try {
    const rawMode = localStorage.getItem(STORAGE_VIEW_MODE);
    if (rawMode === "single" || rawMode === "scroll") savedViewMode = rawMode;
  } catch (_) {}

  const state = {
    answers: store.get(STORAGE_ANSWERS, {}),
    view: "home",
    viewMode: savedViewMode,
    modeTitle: "Tất cả 300 câu",
    baseList: [],
    activeList: [],
    currentIndex: 0,
    shuffled: false,
    gridFilter: "all",
    lookupChapter: 0,
    lookupQuery: "",
    lookupWrongOnly: false
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);
  const el = {
    btnBack: $("btn-back"),
    headerTitle: $("header-title"),
    btnTheme: $("btn-theme"),
    iconSun: $("icon-sun"),
    iconMoon: $("icon-moon"),
    viewHome: $("view-home"),
    viewQuiz: $("view-quiz"),
    viewLookup: $("view-lookup"),
    homeAnswered: $("home-answered"),
    homeAccuracy: $("home-accuracy"),
    homeWrongCount: $("home-wrong-count"),
    homeProgressBar: $("home-progress-bar"),
    btnAll: $("btn-all"),
    btnWrong: $("btn-wrong"),
    btnWrongNum: $("btn-wrong-num"),
    btnLookup: $("btn-lookup"),
    chapterGrid: $("chapter-grid"),
    quizChapterName: $("quiz-chapter-name"),
    quizPos: $("quiz-pos"),
    quizRight: $("quiz-right"),
    quizWrong: $("quiz-wrong"),
    modeSwitch: $("mode-switch"),
    btnShuffle: $("btn-shuffle"),
    btnResetChapter: $("btn-reset-chapter"),
    quizProgressBar: $("quiz-progress-bar"),
    questionCard: $("question-card"),
    scrollList: $("scroll-list"),
    qBadgeNum: $("q-badge-num"),
    qBadgeCh: $("q-badge-ch"),
    qText: $("q-text"),
    optionsList: $("options-list"),
    explanationBox: $("explanation-box"),
    expStatus: $("exp-status"),
    expText: $("exp-text"),
    btnRetryQ: $("btn-retry-q"),
    btnPrev: $("btn-prev"),
    btnGrid: $("btn-grid"),
    btnNext: $("btn-next"),
    gridModal: $("grid-modal"),
    gridBackdrop: $("grid-backdrop"),
    btnCloseGrid: $("btn-close-grid"),
    gridFilters: $("grid-filters"),
    gridNumbers: $("grid-numbers"),
    lookupSearch: $("lookup-search"),
    lookupChapters: $("lookup-chapters"),
    lookupWrongOnly: $("lookup-wrong-only"),
    lookupCount: $("lookup-count"),
    lookupList: $("lookup-list")
  };

  // Theme management
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    el.iconSun.classList.toggle("hidden", !isDark);
    el.iconMoon.classList.toggle("hidden", isDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", isDark ? "#131c31" : "#0f766e");
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_THEME);
    } catch (_) {}
    if (!saved) {
      saved = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    applyTheme(saved);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_THEME, next);
    } catch (_) {}
  }

  // Stats helpers
  function isAnswered(q) {
    return Object.prototype.hasOwnProperty.call(state.answers, q.id);
  }

  function isCorrect(q) {
    return state.answers[q.id] === q.ans;
  }

  function getWrongQuestions() {
    return QUESTIONS.filter((q) => isAnswered(q) && !isCorrect(q));
  }

  function saveAnswers() {
    store.set(STORAGE_ANSWERS, state.answers);
  }

  // View switching
  function switchView(viewName, title) {
    state.view = viewName;
    el.viewHome.classList.toggle("hidden", viewName !== "home");
    el.viewQuiz.classList.toggle("hidden", viewName !== "quiz");
    el.viewLookup.classList.toggle("hidden", viewName !== "lookup");
    el.btnBack.classList.toggle("hidden", viewName === "home");
    el.headerTitle.textContent = title || "Cấp Cứu & Hồi Sức";
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // Render Home
  function renderHome() {
    const total = QUESTIONS.length;
    let answered = 0;
    let right = 0;
    let wrong = 0;

    for (const q of QUESTIONS) {
      if (isAnswered(q)) {
        answered++;
        if (isCorrect(q)) right++;
        else wrong++;
      }
    }

    const accuracy = answered ? Math.round((right / answered) * 100) : 0;
    const pct = total ? Math.round((answered / total) * 100) : 0;

    el.homeAnswered.textContent = answered;
    el.homeAccuracy.textContent = `${accuracy}%`;
    el.homeWrongCount.textContent = wrong;
    el.btnWrongNum.textContent = wrong;
    el.homeProgressBar.style.width = `${pct}%`;

    el.chapterGrid.innerHTML = "";
    for (const ch of CHAPTERS) {
      const chQs = QUESTIONS.filter((q) => q.ch === ch.id);
      const chAns = chQs.filter(isAnswered).length;
      const chRight = chQs.filter((q) => isAnswered(q) && isCorrect(q)).length;
      const chPct = chQs.length ? Math.round((chAns / chQs.length) * 100) : 0;

      const vis = CHAPTER_VISUALS[ch.id] || { accent: "var(--primary)", bg: "var(--primary-soft)", svg: "" };
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "card chapter-card";
      btn.style.setProperty("--ch-accent", vis.accent);
      btn.style.setProperty("--ch-bg", vis.bg);
      btn.innerHTML = `
        <div class="chapter-top">
          <div class="chapter-head-left">
            <span class="ch-illus" aria-hidden="true">${vis.svg}</span>
            <div>
              <span class="chapter-num">Chương ${ch.id}</span>
              <div class="chapter-name">${ch.name}</div>
            </div>
          </div>
          <span class="chapter-count">${chAns}/${chQs.length}</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${chPct}%"></div>
        </div>
        <div class="chapter-foot">
          <span>Đúng: ${chRight}</span>
          <span>${chPct}% hoàn thành</span>
        </div>
      `;
      btn.addEventListener("click", () => startQuiz(chQs, `Chương ${ch.id}: ${ch.short}`));
      el.chapterGrid.appendChild(btn);
    }
  }

  // Quiz logic
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startQuiz(list, title) {
    if (!list.length) return;
    state.baseList = list.slice();
    state.shuffled = false;
    el.btnShuffle.classList.remove("active");
    el.btnShuffle.setAttribute("aria-pressed", "false");
    state.activeList = list.slice();
    state.modeTitle = title;

    const firstUnanswered = state.activeList.findIndex((q) => !isAnswered(q));
    state.currentIndex = firstUnanswered >= 0 ? firstUnanswered : 0;

    switchView("quiz", title);
    renderQuiz();
  }

  function renderQuizStats() {
    const total = state.activeList.length;
    let right = 0;
    let wrong = 0;
    let answered = 0;
    for (const q of state.activeList) {
      if (isAnswered(q)) {
        answered++;
        if (isCorrect(q)) right++;
        else wrong++;
      }
    }
    el.quizChapterName.textContent = state.modeTitle;
    el.quizPos.textContent =
      state.viewMode === "scroll"
        ? `Đã làm ${answered}/${total}`
        : `Câu ${state.currentIndex + 1}/${total}`;
    el.quizRight.textContent = right;
    el.quizWrong.textContent = wrong;
    el.quizProgressBar.style.width = `${total ? Math.round((answered / total) * 100) : 0}%`;
  }

  function renderModeSwitch() {
    for (const btn of el.modeSwitch.querySelectorAll(".mode-btn")) {
      btn.classList.toggle("active", btn.dataset.mode === state.viewMode);
    }
  }

  function renderQuestionInto(cardEl, q, onAfterChange) {
    const ch = CHAPTER_MAP[q.ch];
    const answered = isAnswered(q);
    const chosen = state.answers[q.id];

    cardEl.innerHTML = "";

    const vis = CHAPTER_VISUALS[q.ch] || { accent: "var(--primary)", svg: "" };
    const badges = document.createElement("div");
    badges.className = "q-badges";
    badges.innerHTML = `
      <span class="badge badge-primary">Câu ${q.id}</span>
      <span class="badge badge-muted" style="--ch-accent: ${vis.accent}"><span class="q-illus" aria-hidden="true">${vis.svg}</span>${ch ? `Ch.${ch.id}: ${ch.short}` : ""}</span>
    `;
    cardEl.appendChild(badges);

    const qHeading = document.createElement("h2");
    qHeading.className = "q-text";
    qHeading.textContent = q.q;
    cardEl.appendChild(qHeading);

    const optsWrap = document.createElement("div");
    optsWrap.className = "options-list";
    optsWrap.setAttribute("role", "radiogroup");
    optsWrap.setAttribute("aria-label", "Các phương án trả lời");

    q.opts.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.disabled = answered;

      if (answered) {
        if (idx === q.ans) btn.classList.add("is-correct");
        else if (idx === chosen) btn.classList.add("is-wrong");
      }

      btn.innerHTML = `
        <span class="opt-key">${LETTERS[idx]}</span>
        <span class="opt-label">${optText}</span>
      `;
      if (!answered) {
        btn.addEventListener("click", () => {
          state.answers[q.id] = idx;
          saveAnswers();
          onAfterChange();
        });
      }
      optsWrap.appendChild(btn);
    });
    cardEl.appendChild(optsWrap);

    if (answered) {
      const right = chosen === q.ans;
      const expBox = document.createElement("div");
      expBox.className = `explanation-box ${right ? "exp-right" : "exp-wrong"}`;
      expBox.setAttribute("aria-live", "polite");

      const expHeader = document.createElement("div");
      expHeader.className = "exp-header";
      const statusSpan = document.createElement("span");
      statusSpan.className = "exp-status";
      statusSpan.textContent = right
        ? `Chính xác! (Đáp án ${LETTERS[q.ans]})`
        : `Chưa đúng · Đáp án đúng là ${LETTERS[q.ans]}`;

      const retryBtn = document.createElement("button");
      retryBtn.type = "button";
      retryBtn.className = "link-btn";
      retryBtn.textContent = "Làm lại câu này";
      retryBtn.addEventListener("click", () => {
        delete state.answers[q.id];
        saveAnswers();
        onAfterChange();
      });

      expHeader.appendChild(statusSpan);
      expHeader.appendChild(retryBtn);

      const expP = document.createElement("p");
      expP.className = "exp-text";
      expP.textContent = q.exp;

      expBox.appendChild(expHeader);
      expBox.appendChild(expP);
      cardEl.appendChild(expBox);
    }
  }

  function scrollToCardById(qId, instant) {
    const target = document.getElementById(`q-card-${qId}`);
    if (!target) return;
    target.scrollIntoView({ behavior: instant ? "instant" : "smooth", block: "start" });
    target.classList.remove("flash-highlight");
    void target.offsetWidth;
    target.classList.add("flash-highlight");
    setTimeout(() => target.classList.remove("flash-highlight"), 1100);
  }

  function renderQuiz() {
    renderModeSwitch();
    renderQuizStats();

    const isScroll = state.viewMode === "scroll";
    el.questionCard.classList.toggle("hidden", isScroll);
    el.scrollList.classList.toggle("hidden", !isScroll);
    el.btnPrev.classList.toggle("hidden", isScroll);
    el.btnNext.classList.toggle("hidden", isScroll);

    if (!isScroll) {
      const q = state.activeList[state.currentIndex];
      if (!q) return;
      renderQuestionInto(el.questionCard, q, renderQuiz);
      el.btnPrev.disabled = state.currentIndex === 0;
      el.btnNext.disabled = state.currentIndex >= state.activeList.length - 1;
      return;
    }

    el.scrollList.innerHTML = "";
    const frag = document.createDocumentFragment();
    state.activeList.forEach((q, idx) => {
      const card = document.createElement("article");
      card.id = `q-card-${q.id}`;
      card.className = "card question-card scroll-item";
      const refreshCard = () => {
        state.currentIndex = idx;
        renderQuestionInto(card, q, refreshCard);
        renderQuizStats();
      };
      renderQuestionInto(card, q, refreshCard);
      frag.appendChild(card);
    });
    el.scrollList.appendChild(frag);
  }

  function selectAnswer(q, idx) {
    state.answers[q.id] = idx;
    saveAnswers();
    renderQuiz();
  }

  function toggleShuffle() {
    state.shuffled = !state.shuffled;
    el.btnShuffle.classList.toggle("active", state.shuffled);
    el.btnShuffle.setAttribute("aria-pressed", String(state.shuffled));
    const currentQ = state.activeList[state.currentIndex];
    state.activeList = state.shuffled ? shuffleArray(state.baseList) : state.baseList.slice();
    const newIdx = currentQ ? state.activeList.findIndex((q) => q.id === currentQ.id) : 0;
    state.currentIndex = newIdx >= 0 ? newIdx : 0;
    renderQuiz();
  }

  function resetActiveList() {
    if (!confirm("Bạn muốn xóa toàn bộ kết quả đã làm của phần này để làm lại từ đầu?")) return;
    for (const q of state.activeList) {
      delete state.answers[q.id];
    }
    saveAnswers();
    state.currentIndex = 0;
    renderQuiz();
  }

  // Question Grid Modal
  function openGridModal() {
    el.gridModal.classList.remove("hidden");
    renderGridNumbers();
  }

  function closeGridModal() {
    el.gridModal.classList.add("hidden");
  }

  function renderGridNumbers() {
    el.gridNumbers.innerHTML = "";
    state.activeList.forEach((q, idx) => {
      const answered = isAnswered(q);
      const right = answered && isCorrect(q);

      if (state.gridFilter === "unanswered" && answered) return;
      if (state.gridFilter === "right" && (!answered || !right)) return;
      if (state.gridFilter === "wrong" && (!answered || right)) return;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "grid-num-btn";
      if (idx === state.currentIndex) btn.classList.add("is-current");
      if (answered) btn.classList.add(right ? "is-right" : "is-wrong");
      btn.textContent = q.id;
      btn.addEventListener("click", () => {
        state.currentIndex = idx;
        closeGridModal();
        if (state.viewMode === "scroll") {
          scrollToCardById(q.id, false);
        } else {
          renderQuiz();
        }
      });
      el.gridNumbers.appendChild(btn);
    });

    if (!el.gridNumbers.children.length) {
      el.gridNumbers.innerHTML = `<div class="empty-state" style="grid-column: 1/-1">Không có câu nào trong mục lọc này.</div>`;
    }
  }

  // Lookup View
  function renderLookupChips() {
    el.lookupChapters.innerHTML = "";
    const allChip = document.createElement("button");
    allChip.type = "button";
    allChip.className = `chip-btn${state.lookupChapter === 0 ? " active" : ""}`;
    allChip.textContent = "Tất cả";
    allChip.addEventListener("click", () => {
      state.lookupChapter = 0;
      renderLookupChips();
      renderLookupList();
    });
    el.lookupChapters.appendChild(allChip);

    for (const ch of CHAPTERS) {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `chip-btn${state.lookupChapter === ch.id ? " active" : ""}`;
      chip.textContent = `${ch.id}. ${ch.short}`;
      chip.addEventListener("click", () => {
        state.lookupChapter = ch.id;
        renderLookupChips();
        renderLookupList();
      });
      el.lookupChapters.appendChild(chip);
    }
  }

  function renderLookupList() {
    const rawQ = state.lookupQuery.trim().toLowerCase();
    const numMatch = rawQ.match(/^(?:câu\s*)?(\d+)$/i);

    const filtered = QUESTIONS.filter((q) => {
      if (state.lookupChapter !== 0 && q.ch !== state.lookupChapter) return false;
      if (state.lookupWrongOnly && (!isAnswered(q) || isCorrect(q))) return false;
      if (!rawQ) return true;
      if (numMatch) return q.id === Number(numMatch[1]);
      return (
        q.q.toLowerCase().includes(rawQ) ||
        q.exp.toLowerCase().includes(rawQ) ||
        q.opts.some((o) => o.toLowerCase().includes(rawQ))
      );
    });

    el.lookupCount.textContent = `${filtered.length} câu`;
    el.lookupList.innerHTML = "";

    if (!filtered.length) {
      el.lookupList.innerHTML = `<div class="card empty-state">Không tìm thấy câu hỏi phù hợp.</div>`;
      return;
    }

    const frag = document.createDocumentFragment();
    for (const q of filtered) {
      const ch = CHAPTER_MAP[q.ch];
      const answered = isAnswered(q);
      const chosen = state.answers[q.id];

      const item = document.createElement("article");
      item.className = "card lookup-item";

      const optsHtml = q.opts
        .map((opt, idx) => {
          let cls = "lookup-opt";
          if (idx === q.ans) cls += " is-right";
          else if (answered && idx === chosen) cls += " is-user-wrong";
          return `<div class="${cls}"><strong>${LETTERS[idx]}.</strong> ${opt}${idx === q.ans ? " ✓" : ""}</div>`;
        })
        .join("");

      const vis = CHAPTER_VISUALS[q.ch] || { accent: "var(--primary)", svg: "" };
      item.innerHTML = `
        <div class="q-badges">
          <span class="badge badge-primary">Câu ${q.id}</span>
          <span class="badge badge-muted" style="--ch-accent: ${vis.accent}"><span class="q-illus" aria-hidden="true">${vis.svg}</span>${ch ? ch.short : ""}</span>
        </div>
        <div class="lookup-item-q">${q.q}</div>
        <div class="lookup-opts">${optsHtml}</div>
        <p class="lookup-exp"><strong>Giải thích:</strong> ${q.exp}</p>
      `;
      frag.appendChild(item);
    }
    el.lookupList.appendChild(frag);
  }

  // Event bindings
  function bindEvents() {
    el.btnTheme.addEventListener("click", toggleTheme);

    el.btnBack.addEventListener("click", () => {
      switchView("home", "Cấp Cứu & Hồi Sức");
      renderHome();
    });

    el.btnAll.addEventListener("click", () => startQuiz(QUESTIONS, "Tất cả 300 câu"));

    el.btnWrong.addEventListener("click", () => {
      const wrongList = getWrongQuestions();
      if (!wrongList.length) {
        alert("Bạn chưa có câu nào làm sai để ôn lại!");
        return;
      }
      startQuiz(wrongList, `Ôn lại câu sai (${wrongList.length})`);
    });

    el.btnLookup.addEventListener("click", () => {
      switchView("lookup", "Tra cứu & Dò nhanh");
      renderLookupChips();
      renderLookupList();
    });

    el.btnPrev.addEventListener("click", () => {
      if (state.currentIndex > 0) {
        state.currentIndex--;
        renderQuiz();
      }
    });

    el.btnNext.addEventListener("click", () => {
      if (state.currentIndex < state.activeList.length - 1) {
        state.currentIndex++;
        renderQuiz();
      }
    });

    el.modeSwitch.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-mode]");
      if (!btn || btn.dataset.mode === state.viewMode) return;
      state.viewMode = btn.dataset.mode;
      try {
        localStorage.setItem(STORAGE_VIEW_MODE, state.viewMode);
      } catch (_) {}
      renderQuiz();
      if (state.viewMode === "scroll" && state.activeList[state.currentIndex]) {
        scrollToCardById(state.activeList[state.currentIndex].id, true);
      }
    });

    el.btnShuffle.addEventListener("click", toggleShuffle);
    el.btnResetChapter.addEventListener("click", resetActiveList);

    el.btnGrid.addEventListener("click", openGridModal);
    el.btnCloseGrid.addEventListener("click", closeGridModal);
    el.gridBackdrop.addEventListener("click", closeGridModal);

    el.gridFilters.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      state.gridFilter = btn.dataset.filter;
      for (const b of el.gridFilters.querySelectorAll("button")) {
        b.classList.toggle("active", b === btn);
      }
      renderGridNumbers();
    });

    el.lookupSearch.addEventListener("input", (e) => {
      state.lookupQuery = e.target.value;
      renderLookupList();
    });

    el.lookupWrongOnly.addEventListener("change", (e) => {
      state.lookupWrongOnly = e.target.checked;
      renderLookupList();
    });

    // Desktop keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !el.gridModal.classList.contains("hidden")) {
        closeGridModal();
        return;
      }
      if (state.view !== "quiz" || !el.gridModal.classList.contains("hidden")) return;
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

      const q = state.activeList[state.currentIndex];
      if (!q) return;

      const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
      const k = e.key.toLowerCase();
      if (Object.prototype.hasOwnProperty.call(keyMap, k) && !isAnswered(q)) {
        selectAnswer(q, keyMap[k]);
      } else if (e.key === "ArrowLeft" && state.currentIndex > 0) {
        state.currentIndex--;
        renderQuiz();
      } else if (e.key === "ArrowRight" && state.currentIndex < state.activeList.length - 1) {
        state.currentIndex++;
        renderQuiz();
      }
    });
  }

  // Init
  initTheme();
  bindEvents();
  renderHome();
})();
