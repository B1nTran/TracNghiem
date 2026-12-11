/**
 * Google Apps Script - Bảng Xếp Hạng Online cho Web Ôn Tập Tin Học 12 (HK1 2026-2027)
 * Hướng dẫn:
 * 1. Tạo 1 Google Sheet mới -> Tiện ích mở rộng (Extensions) -> Apps Script.
 * 2. Dán toàn bộ code này vào, bấm Lưu (Ctrl+S).
 * 3. Triển khai (Deploy) -> Triển khai mới (New deployment) -> Loại: Ứng dụng web (Web app).
 *    - Thực thi dưới dạng (Execute as): Tôi (Me)
 *    - Ai có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 * 4. Copy URL Web App dán vào `LEADERBOARD_API_URL` trong file `config.js`.
 */

const SHEET_NAME = "Leaderboard";

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow(["Name", "Class", "Score10", "Correct", "Total", "TimeMs", "CreatedAt", "IP", "Attempts"]);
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
    const sheet = getOrCreateSheet();
    const values = sheet.getDataRange().getValues();
    if (values.length <= 1) {
      return jsonResponse({ ok: true, entries: [] });
    }

    const rows = values.slice(1).map((r) => ({
      name: String(r[0] || "").trim(),
      className: String(r[1] || "").trim(),
      score10: Number(r[2]) || 0,
      correct: Number(r[3]) || 0,
      total: Number(r[4]) || 91,
      timeMs: Number(r[5]) || 999999999,
      createdAt: String(r[6] || ""),
      ip: String(r[7] || "").trim(),
      attempts: Number(r[8]) || 1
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
      entries: deduped.slice(0, 100)
    });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    const data = JSON.parse(raw);

    const name = String(data.name || "").trim().slice(0, 50);
    const className = String(data.className || "").trim().slice(0, 20);
    const correct = Math.max(0, Math.min(91, Number(data.correct) || 0));
    const total = Math.max(1, Number(data.total) || 91);
    const score10 = Number(((correct / total) * 10).toFixed(2));
    const timeMs = Math.max(1000, Number(data.timeMs) || 0);
    const ip = String(data.ip || "").trim().slice(0, 64);
    const createdAt = new Date().toISOString();

    if (!name) {
      return jsonResponse({ ok: false, error: "Missing player name" });
    }

    const sheet = getOrCreateSheet();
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
          if (isBetter) {
            sheet.getRange(rowIdx, 3).setValue(score10);
            sheet.getRange(rowIdx, 4).setValue(correct);
            sheet.getRange(rowIdx, 5).setValue(total);
            sheet.getRange(rowIdx, 6).setValue(timeMs);
            sheet.getRange(rowIdx, 7).setValue(createdAt);
          }
          return jsonResponse({ ok: true, isNewBest: isBetter });
        }
      }
    }

    sheet.appendRow([name, className, score10, correct, total, timeMs, createdAt, ip, 1]);

    return jsonResponse({ ok: true, isNewBest: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}
