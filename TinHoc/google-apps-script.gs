/**
 * Google Apps Script - Bảng Xếp Hạng Online Đa Môn (Tin Học HK1, Tin Học 15p, Lịch Sử 12)
 * Hướng dẫn nhanh (chỉ cần tạo 1 Google Sheet duy nhất cho cả 3 bảng):
 * 1. Tạo 1 Google Sheet mới -> Tiện ích mở rộng (Extensions) -> Apps Script.
 * 2. Xóa code cũ, dán toàn bộ code này vào, bấm Lưu (Ctrl+S).
 * 3. Triển khai (Deploy) -> Triển khai mới (New deployment) -> Loại: Ứng dụng web (Web app).
 *    - Thực thi dưới dạng (Execute as): Tôi (Me)
 *    - Ai có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 4. Copy URL Web App (dạng https://script.google.com/macros/s/.../exec) và gắn vào config.js:
 *    - Tin Học HK1:  URL + "?board=TinHoc_HK1"
 *    - Tin Học 15p:  URL + "?board=TinHoc_15p"
 *    - Lịch Sử 12:   URL + "?board=LichSu_HK1"
 *    Đổi LEADERBOARD_PROVIDER thành "apps-script".
 */

const ALLOWED_BOARDS = ["TinHoc_HK1", "TinHoc_15p", "LichSu_HK1", "Leaderboard"];

function resolveBoardName(e) {
  const raw = (e && e.parameter && e.parameter.board) ? String(e.parameter.board).trim() : "Leaderboard";
  return ALLOWED_BOARDS.indexOf(raw) >= 0 ? raw : "Leaderboard";
}

function getOrCreateSheet(sheetName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.appendRow(["Name", "Class", "Score10", "Correct", "Total", "TimeMs", "CreatedAt", "IP", "Attempts", "Device"]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  try {
    const sheetName = resolveBoardName(e);
    const sheet = getOrCreateSheet(sheetName);
    const values = sheet.getDataRange().getValues();
    if (values.length <= 1) {
      return jsonResponse({ ok: true, board: sheetName, entries: [] });
    }

    const rows = values.slice(1).map((r) => ({
      name: String(r[0] || "").trim(),
      className: String(r[1] || "").trim(),
      score10: Number(r[2]) || 0,
      correct: Number(r[3]) || 0,
      total: Number(r[4]) || 1,
      timeMs: Number(r[5]) || 999999999,
      createdAt: String(r[6] || ""),
      ip: String(r[7] || "").trim(),
      attempts: Number(r[8]) || 1,
      device: String(r[9] || "").trim()
    })).filter((x) => x.name.length > 0);

    const byIp = {};
    const deduped = [];
    rows.forEach((row) => {
      if (!row.ip) {
        deduped.push(row);
        return;
      }
      const prev = byIp[row.ip];
      if (!prev) {
        byIp[row.ip] = row;
      } else {
        const better = row.correct !== prev.correct ? row.correct > prev.correct : row.timeMs < prev.timeMs;
        if (better) {
          row.attempts = Math.max(row.attempts, prev.attempts);
          byIp[row.ip] = row;
        } else {
          prev.attempts = Math.max(row.attempts, prev.attempts);
        }
      }
    });
    Object.keys(byIp).forEach((k) => deduped.push(byIp[k]));

    deduped.sort((a, b) => {
      if (b.correct !== a.correct) return b.correct - a.correct;
      return a.timeMs - b.timeMs;
    });

    return jsonResponse({
      ok: true,
      board: sheetName,
      entries: deduped.slice(0, 100)
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    const sheetName = resolveBoardName(e);
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const name = String(data.name || "").trim().slice(0, 50);
    const className = String(data.className || "").trim().slice(0, 20);
    const total = Math.max(1, Math.min(300, Number(data.total) || 91));
    const correct = Math.max(0, Math.min(total, Number(data.correct) || 0));
    const score10 = Number(((correct / total) * 10).toFixed(2));
    const timeMs = Math.max(1000, Number(data.timeMs) || 0);
    const ip = String(data.ip || "").trim().slice(0, 64);
    const device = String(data.device || "").trim().slice(0, 80);
    const createdAt = new Date().toISOString();

    if (!name) {
      return jsonResponse({ ok: false, error: "Missing player name" });
    }

    const sheet = getOrCreateSheet(sheetName);
    if (ip) {
      const values = sheet.getDataRange().getValues();
      for (let i = 1; i < values.length; i++) {
        if (String(values[i][7] || "").trim() === ip) {
          const rowIdx = i + 1;
          const prevCorrect = Number(values[i][3]) || 0;
          const prevTime = Number(values[i][5]) || 999999999;
          const nextAttempts = (Number(values[i][8]) || 1) + 1;
          const isBetter = correct !== prevCorrect ? correct > prevCorrect : timeMs < prevTime;

          sheet.getRange(rowIdx, 1).setValue(name);
          sheet.getRange(rowIdx, 2).setValue(className);
          sheet.getRange(rowIdx, 9).setValue(nextAttempts);
          if (device) sheet.getRange(rowIdx, 10).setValue(device);
          if (isBetter) {
            sheet.getRange(rowIdx, 3).setValue(score10);
            sheet.getRange(rowIdx, 4).setValue(correct);
            sheet.getRange(rowIdx, 5).setValue(total);
            sheet.getRange(rowIdx, 6).setValue(timeMs);
            sheet.getRange(rowIdx, 7).setValue(createdAt);
          }
          return jsonResponse({ ok: true, board: sheetName, isNewBest: isBetter });
        }
      }
    }

    sheet.appendRow([name, className, score10, correct, total, timeMs, createdAt, ip, 1, device]);

    return jsonResponse({ ok: true, board: sheetName, isNewBest: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (ignore) {}
  }
}
