(() => {
  const GRID_W = 96;
  const GRID_H = 56;

  // Compact 5x5 pixel bitmap font for "MERRY CHRISTMAS"
  const FONT_5X5 = {
    A: ["01110", "10001", "11111", "10001", "10001"],
    C: ["01111", "10000", "10000", "10000", "01111"],
    E: ["11111", "10000", "11110", "10000", "11111"],
    H: ["10001", "10001", "11111", "10001", "10001"],
    I: ["11111", "00100", "00100", "00100", "11111"],
    M: ["10001", "11011", "10101", "10001", "10001"],
    R: ["11110", "10001", "11110", "10100", "10010"],
    S: ["01111", "10000", "01110", "00001", "11110"],
    T: ["11111", "00100", "00100", "00100", "00100"],
    Y: ["10001", "01010", "00100", "00100", "00100"],
    " ": ["000", "000", "000", "000", "000"]
  };

  const STRING_COLORS = [
    [74, 222, 128],  // green
    [250, 204, 21],  // yellow
    [244, 114, 182], // pink
    [56, 189, 248],  // blue
    [251, 113, 133]  // red
  ];

  // String lights wrapped around the cat's body
  const CAT_LIGHTS = [
    [40, 36], [42, 37], [45, 38], [48, 38], [51, 38], [54, 37], [56, 36],
    [39, 41], [42, 42], [45, 43], [48, 43], [51, 43], [54, 42], [57, 41],
    [41, 46], [44, 47], [48, 47], [52, 47], [55, 46]
  ];

  // Tree baubles (red & orange) and fairy lights
  const TREE_BAUBLES = [
    [79, 23, [239, 68, 68]],
    [76, 27, [249, 115, 22]],
    [82, 28, [239, 68, 68]],
    [74, 33, [239, 68, 68]],
    [79, 32, [249, 115, 22]],
    [84, 34, [239, 68, 68]],
    [73, 39, [249, 115, 22]],
    [78, 38, [239, 68, 68]],
    [83, 40, [249, 115, 22]],
    [86, 41, [239, 68, 68]]
  ];

  const TREE_FAIRY = [
    [78, 21], [80, 25], [75, 29], [81, 30], [77, 35],
    [82, 36], [72, 41], [76, 42], [80, 41], [85, 39]
  ];

  const HEART_PIXELS = [
    "01010",
    "11111",
    "11111",
    "01110",
    "00100"
  ];

  let overlayEl = null;
  let rafId = null;
  let onResizeRef = null;
  let onKeyRef = null;

  function clamp01(v) {
    return v < 0 ? 0 : v > 1 ? 1 : v;
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp01((x - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
  }

  function setPx(buf, x, y, r, g, b, alpha = 1) {
    const ix = Math.round(x);
    const iy = Math.round(y);
    if (ix < 0 || ix >= GRID_W || iy < 0 || iy >= GRID_H || alpha <= 0.01) return;
    const i = (iy * GRID_W + ix) * 4;
    if (alpha >= 0.99) {
      buf[i] = r;
      buf[i + 1] = g;
      buf[i + 2] = b;
      buf[i + 3] = 255;
    } else {
      const a = buf[i + 3] / 255;
      const outA = alpha + a * (1 - alpha);
      if (outA <= 0) return;
      buf[i] = Math.round((r * alpha + buf[i] * a * (1 - alpha)) / outA);
      buf[i + 1] = Math.round((g * alpha + buf[i + 1] * a * (1 - alpha)) / outA);
      buf[i + 2] = Math.round((b * alpha + buf[i + 2] * a * (1 - alpha)) / outA);
      buf[i + 3] = Math.round(outA * 255);
    }
  }

  function drawWindow(buf, t, reveal) {
    if (reveal <= 0) return;
    const x0 = 6, y0 = 16, x1 = 27, y1 = 41;
    // Night sky background
    for (let y = y0 + 1; y < y1; y++) {
      for (let x = x0 + 1; x < x1; x++) {
        const grad = (y - y0) / (y1 - y0);
        setPx(buf, x, y, Math.round(11 + grad * 12), Math.round(15 + grad * 16), Math.round(38 + grad * 22), reveal);
      }
    }
    // Twinkling stars
    const stars = [[9, 19], [14, 18], [19, 21], [24, 19], [11, 23], [17, 24]];
    stars.forEach(([sx, sy], idx) => {
      const tw = 0.45 + 0.55 * Math.sin(t * 2.8 + idx * 1.9);
      setPx(buf, sx, sy, 226, 232, 240, reveal * tw);
    });
    // Crescent moon
    const moon = [[22, 20], [23, 20], [21, 21], [21, 22], [22, 23], [23, 23]];
    moon.forEach(([mx, my]) => setPx(buf, mx, my, 254, 240, 138, reveal * 0.95));

    // Cityscape skyline silhouettes + warm windows
    const buildings = [
      { bx: 7, bw: 4, top: 31, wins: [[8, 33], [9, 35], [8, 37]] },
      { bx: 11, bw: 5, top: 27, wins: [[12, 29], [14, 29], [12, 32], [14, 34], [13, 37]] },
      { bx: 16, bw: 4, top: 30, wins: [[17, 32], [18, 35], [17, 38]] },
      { bx: 20, bw: 6, top: 26, wins: [[21, 28], [23, 28], [22, 31], [24, 33], [21, 36], [23, 36]] }
    ];
    buildings.forEach((b) => {
      for (let y = b.top; y < y1; y++) {
        for (let x = b.bx; x < b.bx + b.bw; x++) {
          setPx(buf, x, y, 22, 27, 46, reveal);
        }
      }
      b.wins.forEach(([wx, wy], wi) => {
        const flicker = 0.7 + 0.3 * Math.sin(t * 1.4 + wi * 2.1);
        setPx(buf, wx, wy, 251, 191, 36, reveal * flicker);
      });
    });

    // Window frame & mullions
    for (let x = x0; x <= x1; x++) {
      setPx(buf, x, y0, 100, 116, 139, reveal);
      setPx(buf, x, y1, 100, 116, 139, reveal);
      setPx(buf, x, Math.floor((y0 + y1) / 2), 71, 85, 105, reveal * 0.85);
    }
    for (let y = y0; y <= y1; y++) {
      setPx(buf, x0, y, 100, 116, 139, reveal);
      setPx(buf, x1, y, 100, 116, 139, reveal);
      setPx(buf, Math.floor((x0 + x1) / 2), y, 71, 85, 105, reveal * 0.85);
    }
  }

  function drawTree(buf, t, reveal) {
    if (reveal <= 0) return;
    const cx = 79;
    // Trunk
    for (let y = 44; y <= 49; y++) {
      const rowRev = clamp01((reveal * 50 - (49 - y)) / 6);
      if (rowRev <= 0) continue;
      for (let x = cx - 2; x <= cx + 2; x++) {
        setPx(buf, x, y, 120, 74, 42, rowRev);
      }
    }
    // Pine tiers (bottom y=43 to top y=19)
    for (let y = 19; y <= 43; y++) {
      const rowRev = clamp01((reveal * 34 - (44 - y)) / 6);
      if (rowRev <= 0) continue;
      const tierOffset = (y - 19) % 8;
      const halfW = Math.floor((y - 19) * 0.42 + (tierOffset > 5 ? 1 : 0)) + 1;
      for (let x = cx - halfW; x <= cx + halfW; x++) {
        const edge = Math.abs(x - cx) === halfW;
        const g = edge ? 110 : 145 + ((x + y) % 3) * 12;
        setPx(buf, x, y, 22, g, 64, rowRev);
      }
    }
    // Red & orange baubles
    TREE_BAUBLES.forEach(([bx, by, col], idx) => {
      const bRev = clamp01((reveal * 34 - (44 - by)) / 6);
      if (bRev <= 0) return;
      const pulse = 0.82 + 0.18 * Math.sin(t * 3 + idx);
      setPx(buf, bx, by, col[0], col[1], col[2], bRev * pulse);
    });
    // Twinkling fairy lights
    TREE_FAIRY.forEach(([fx, fy], idx) => {
      const fRev = clamp01((reveal * 34 - (44 - fy)) / 6);
      if (fRev <= 0) return;
      const tw = 0.35 + 0.65 * Math.sin(t * 4.5 + idx * 1.4);
      setPx(buf, fx, fy, 254, 249, 195, fRev * tw);
    });
    // Golden star on top
    const starRev = smoothstep(0.65, 1.0, reveal);
    if (starRev > 0) {
      const glow = 0.82 + 0.18 * Math.sin(t * 4);
      const starPts = [[cx, 15], [cx, 16], [cx - 2, 17], [cx - 1, 17], [cx, 17], [cx + 1, 17], [cx + 2, 17], [cx - 1, 18], [cx + 1, 18]];
      starPts.forEach(([sx, sy]) => setPx(buf, sx, sy, 251, 191, 36, starRev * glow));
      setPx(buf, cx, 17, 254, 249, 195, starRev);
    }
  }

  function drawCat(buf, t, reveal) {
    if (reveal <= 0) return;
    const cx = 48;

    // Curled fluffy tail on the right
    const tailPts = [[57, 47], [59, 46], [61, 44], [62, 41], [62, 38], [61, 36], [60, 36]];
    tailPts.forEach(([tx, ty]) => {
      setPx(buf, tx, ty, 196, 203, 214, reveal);
      setPx(buf, tx - 1, ty, 172, 180, 194, reveal);
    });

    // Fluffy sitting body (y=34..49)
    for (let y = 34; y <= 49; y++) {
      const ny = (y - 42) / 8;
      const rx = 10 - ny * ny * 2.5;
      for (let x = Math.round(cx - rx); x <= Math.round(cx + rx); x++) {
        const dx = Math.abs(x - cx);
        const shade = dx > rx - 1.5 ? 168 : dx < 4 && y > 37 ? 226 : 204;
        setPx(buf, x, y, shade, shade + 4, shade + 10, reveal);
      }
    }
    // Paws
    [43, 44, 45, 51, 52, 53].forEach((px) => {
      setPx(buf, px, 49, 232, 236, 242, reveal);
      setPx(buf, px, 48, 224, 229, 236, reveal);
    });

    // Fluffy head (y=21..34)
    for (let y = 21; y <= 34; y++) {
      const ny = (y - 27.5) / 6.8;
      const rx = Math.sqrt(Math.max(0, 1 - ny * ny)) * 9.5;
      for (let x = Math.round(cx - rx); x <= Math.round(cx + rx); x++) {
        const edge = Math.abs(x - cx) > rx - 1.3;
        const c = edge ? 176 : 216;
        setPx(buf, x, y, c, c + 4, c + 10, reveal);
      }
    }

    // Ears (left & right) with pink inner ear
    for (let dy = 0; dy < 5; dy++) {
      const w = 4 - dy;
      for (let dx = 0; dx <= w; dx++) {
        // Left ear
        setPx(buf, 40 + dx, 21 - dy, 196, 203, 214, reveal);
        // Right ear
        setPx(buf, 56 - dx, 21 - dy, 196, 203, 214, reveal);
      }
    }
    // Pink inner ears
    [[41, 20], [42, 20], [41, 19], [55, 20], [54, 20], [55, 19]].forEach(([ex, ey]) => {
      setPx(buf, ex, ey, 244, 114, 182, reveal);
    });

    // Red bow tie at neck (y=34..36)
    const bowPts = [
      [cx - 3, 34], [cx - 2, 34], [cx + 2, 34], [cx + 3, 34],
      [cx - 3, 35], [cx - 2, 35], [cx - 1, 35], [cx, 35], [cx + 1, 35], [cx + 2, 35], [cx + 3, 35],
      [cx - 3, 36], [cx - 2, 36], [cx + 2, 36], [cx + 3, 36]
    ];
    bowPts.forEach(([bx, by]) => setPx(buf, bx, by, 225, 29, 72, reveal));
    setPx(buf, cx, 35, 251, 113, 133, reveal);

    // Cat face expression cycle (7.4s loop)
    const phase = t % 7.4;
    const isBlink = (phase > 1.3 && phase < 1.48) || (phase > 2.0 && phase < 2.15);
    const isYawn = phase >= 2.4 && phase < 4.0;
    const isHappy = phase >= 4.0;

    // Pink nose
    setPx(buf, cx, 29, 244, 114, 182, reveal);

    if (isYawn) {
      // Squinted eyes (^ ^)
      [[43, 27], [44, 26], [45, 27], [51, 27], [52, 26], [53, 27]].forEach(([x, y]) => {
        setPx(buf, x, y, 30, 41, 59, reveal);
      });
      // Open yawning mouth
      [[47, 30], [48, 30], [49, 30], [47, 31], [48, 31], [49, 31], [48, 32]].forEach(([x, y]) => {
        setPx(buf, x, y, 244, 63, 94, reveal);
      });
    } else if (isHappy) {
      // Big happy sparkling eyes
      for (let dy = 0; dy < 3; dy++) {
        for (let dx = 0; dx < 3; dx++) {
          setPx(buf, 43 + dx, 25 + dy, 15, 23, 42, reveal);
          setPx(buf, 51 + dx, 25 + dy, 15, 23, 42, reveal);
        }
      }
      // Eye sparkles
      setPx(buf, 43, 25, 255, 255, 255, reveal);
      setPx(buf, 51, 25, 255, 255, 255, reveal);
      // Pink blush cheeks
      [[41, 29], [42, 29], [54, 29], [55, 29]].forEach(([x, y]) => setPx(buf, x, y, 244, 114, 182, reveal * 0.85));
      // Happy mouth (:3)
      [[46, 30], [47, 31], [48, 30], [49, 31], [50, 30]].forEach(([x, y]) => setPx(buf, x, y, 51, 65, 85, reveal));

      // Floating pink hearts
      const hp = (phase - 4.0) / 3.4;
      const hearts = [
        { x: 35, y: 24 - hp * 10, a: Math.sin(hp * Math.PI) },
        { x: 58, y: 22 - hp * 12, a: Math.sin(clamp01((hp - 0.12) / 0.88) * Math.PI) },
        { x: 46, y: 17 - hp * 8, a: Math.sin(clamp01((hp - 0.25) / 0.75) * Math.PI) }
      ];
      hearts.forEach((h) => {
        if (h.a <= 0.05) return;
        for (let ry = 0; ry < 5; ry++) {
          for (let rx = 0; rx < 5; rx++) {
            if (HEART_PIXELS[ry][rx] === "1") {
              setPx(buf, h.x + rx, h.y + ry, 244, 114, 182, reveal * h.a);
            }
          }
        }
      });
    } else if (isBlink) {
      // Closed blink lines
      [[43, 27], [44, 27], [45, 27], [51, 27], [52, 27], [53, 27]].forEach(([x, y]) => {
        setPx(buf, x, y, 30, 41, 59, reveal);
      });
      [[47, 31], [48, 30], [49, 31]].forEach(([x, y]) => setPx(buf, x, y, 51, 65, 85, reveal));
    } else {
      // Normal cute eyes
      [[44, 26], [45, 26], [44, 27], [45, 27], [51, 26], [52, 26], [51, 27], [52, 27]].forEach(([x, y]) => {
        setPx(buf, x, y, 15, 23, 42, reveal);
      });
      setPx(buf, 44, 26, 255, 255, 255, reveal * 0.9);
      setPx(buf, 51, 26, 255, 255, 255, reveal * 0.9);
      [[47, 31], [48, 30], [49, 31]].forEach(([x, y]) => setPx(buf, x, y, 51, 65, 85, reveal));
    }

    // Multicolor Christmas string lights wrapped around the cat
    const lightsReveal = smoothstep(0.35, 1.0, reveal);
    if (lightsReveal > 0) {
      CAT_LIGHTS.forEach(([lx, ly], idx) => {
        const col = STRING_COLORS[idx % STRING_COLORS.length];
        const tw = 0.55 + 0.45 * Math.sin(t * 4.2 + idx * 0.9);
        setPx(buf, lx, ly, col[0], col[1], col[2], lightsReveal * tw);
      });
    }
  }

  function drawTitle(buf, t, reveal) {
    if (reveal <= 0) return;
    const text = "MERRY CHRISTMAS";
    let totalW = 0;
    for (let i = 0; i < text.length; i++) {
      totalW += (FONT_5X5[text[i]]?.[0]?.length || 3) + 1;
    }
    totalW -= 1;
    let cursorX = Math.floor((GRID_W - totalW) / 2);
    const startY = 4;
    const shimmer = 0.88 + 0.12 * Math.sin(t * 2.5);

    for (let i = 0; i < text.length; i++) {
      const glyph = FONT_5X5[text[i]];
      if (!glyph) continue;
      for (let ry = 0; ry < 5; ry++) {
        for (let rx = 0; rx < glyph[ry].length; rx++) {
          if (glyph[ry][rx] === "1") {
            setPx(buf, cursorX + rx, startY + ry, 251, 191, 36, reveal * shimmer);
          }
        }
      }
      cursorX += glyph[0].length + 1;
    }
  }

  function drawFloorGlow(buf, reveal) {
    if (reveal <= 0) return;
    for (let x = 32; x <= 90; x += 2) {
      const dist = Math.min(Math.abs(x - 48), Math.abs(x - 79));
      const a = clamp01(1 - dist / 18) * 0.28 * reveal;
      if (a > 0.02) setPx(buf, x, 51, 148, 163, 184, a);
    }
  }

  function close() {
    if (!overlayEl) return;
    const el = overlayEl;
    overlayEl = null;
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
    el.style.opacity = "0";
    el.style.filter = "blur(8px)";
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 360);
  }

  function open() {
    if (overlayEl) return;

    const el = document.createElement("div");
    el.id = "xmas-intro";
    el.className = "fixed inset-0 z-[60] h-[100dvh] bg-[#050508] flex flex-col items-center justify-center p-3 sm:p-4 transition-all duration-300";
    el.style.opacity = "1";
    el.innerHTML = `
      <div class="w-full max-w-5xl flex items-center justify-end gap-2 sm:gap-3 mb-2 sm:mb-3">
        <button type="button" id="xmas-mute-btn" class="btn btn-glass px-3.5 sm:px-4 py-1.5 text-xs">
          Tắt trong 1 tiếng
        </button>
        <button type="button" id="xmas-skip-btn" class="btn btn-glass px-3.5 sm:px-4 py-1.5 text-xs">
          Bỏ qua (Esc)
        </button>
      </div>
      <div class="relative w-full max-w-5xl max-h-[64dvh] aspect-[96/56] mx-auto rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#050508] shadow-2xl shadow-indigo-950/50" style="max-width: min(100%, calc(64dvh * 96 / 56));">
        <canvas id="xmas-canvas" class="w-full h-full block"></canvas>
      </div>
      <div id="xmas-cta-wrap" class="w-full sm:w-auto flex justify-center mt-4 sm:mt-5 transition-all duration-500 opacity-0 translate-y-2">
        <button type="button" id="xmas-enter-btn" class="btn btn-primary btn-sheen w-full max-w-xs sm:w-auto px-6 py-3 text-sm sm:text-base">
          <span>${(window.QUIZ_CONFIG && window.QUIZ_CONFIG.INTRO_CTA) || "Vào ôn tập Tin học 12"}</span>
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </button>
      </div>
    `;
    document.body.appendChild(el);
    overlayEl = el;

    document.getElementById("xmas-mute-btn")?.addEventListener("click", () => {
      try {
        localStorage.setItem("xmas_intro_mute_until", String(Date.now() + 3600000));
      } catch {}
      close();
    });
    document.getElementById("xmas-skip-btn")?.addEventListener("click", close);
    document.getElementById("xmas-enter-btn")?.addEventListener("click", close);

    const canvas = document.getElementById("xmas-canvas");
    const ctx = canvas.getContext("2d", { alpha: false });
    const offCanvas = document.createElement("canvas");
    offCanvas.width = GRID_W;
    offCanvas.height = GRID_H;
    const offCtx = offCanvas.getContext("2d");
    const imgData = offCtx.createImageData(GRID_W, GRID_H);

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(320, Math.floor(rect.width * dpr));
      canvas.height = Math.max(180, Math.floor(rect.height * dpr));
    }
    onResizeRef = resize;
    resize();
    window.addEventListener("resize", onResizeRef);

    onKeyRef = (e) => {
      if (e.key === "Escape" || e.key === "Enter") close();
    };
    window.addEventListener("keydown", onKeyRef);

    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startTs = performance.now();
    let ctaShown = false;

    function renderFrame(now) {
      if (!overlayEl) return;
      const t = reducedMotion ? 4.8 : (now - startTs) / 1000;

      if (!ctaShown && (reducedMotion || t >= 1.6)) {
        ctaShown = true;
        const wrap = document.getElementById("xmas-cta-wrap");
        if (wrap) {
          wrap.classList.remove("opacity-0", "translate-y-2");
          wrap.classList.add("opacity-100", "translate-y-0");
        }
      }

      const buf = imgData.data;
      buf.fill(0);

      const winRev = smoothstep(0.0, 1.0, t);
      const treeRev = smoothstep(0.4, 2.0, t);
      const catRev = smoothstep(0.9, 2.3, t);
      const titleRev = smoothstep(1.8, 3.2, t);

      drawFloorGlow(buf, catRev);
      drawWindow(buf, t, winRev);
      drawTree(buf, t, treeRev);
      drawCat(buf, t, catRev);
      drawTitle(buf, t, titleRev);

      offCtx.putImageData(imgData, 0, 0);

      const cw = canvas.width;
      const ch = canvas.height;
      ctx.fillStyle = "#050508";
      ctx.fillRect(0, 0, cw, ch);

      // Pass 1: Soft additive LED bloom
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.filter = "blur(10px)";
      ctx.globalAlpha = 0.72;
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(offCanvas, 0, 0, cw, ch);
      ctx.restore();

      // Pass 2: Crisp LED pixel dots on grid
      const cellW = cw / GRID_W;
      const cellH = ch / GRID_H;
      const pad = Math.max(0.6, cellW * 0.14);
      const dotW = Math.max(1, cellW - pad * 2);
      const dotH = Math.max(1, cellH - pad * 2);

      for (let y = 0; y < GRID_H; y++) {
        for (let x = 0; x < GRID_W; x++) {
          const i = (y * GRID_W + x) * 4;
          const a = buf[i + 3];
          if (a === 0) {
            ctx.fillStyle = "rgba(255,255,255,0.022)";
          } else {
            ctx.fillStyle = `rgba(${buf[i]},${buf[i + 1]},${buf[i + 2]},${(a / 255).toFixed(2)})`;
          }
          ctx.fillRect(x * cellW + pad, y * cellH + pad, dotW, dotH);
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    }

    rafId = requestAnimationFrame(renderFrame);
  }

  window.__xmasIntro = { open, close };
  let mutedUntil = 0;
  try {
    mutedUntil = Number(localStorage.getItem("xmas_intro_mute_until") || 0);
  } catch {}
  if (Date.now() >= mutedUntil) {
    open();
  }
})();
