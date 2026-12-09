/**
 * RSVP receiver for the wedding website.
 *
 * Paste this into your Google Sheet: Extensions → Apps Script.
 * Set SECRET below to the same value as RSVP_SECRET on Vercel,
 * then Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).
 *
 * Each reply becomes one row on the "RSVPs" tab. If the same phone number
 * replies again, their existing row is updated instead of adding a duplicate.
 */

const SECRET = 'change-me-to-a-long-random-string';
const SHEET_NAME = 'RSVPs';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const body = JSON.parse(e.postData.contents);
    if (body.secret !== SECRET) return json_({ ok: false, error: 'unauthorized' });

    const row = body.row || {};
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    // Header row: fixed first columns, then whatever the website sends.
    const fixed = ['Submitted at', 'Last updated'];
    let headers = sheet.getLastColumn() > 0
      ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String)
      : [];
    if (headers.length === 0) {
      headers = fixed.slice();
      sheet.appendRow(headers);
      sheet.setFrozenRows(1);
      sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    }
    Object.keys(row).forEach(function (key) {
      if (headers.indexOf(key) === -1) {
        headers.push(key);
        sheet.getRange(1, headers.length).setValue(key).setFontWeight('bold');
      }
    });

    // Find an earlier reply from the same phone number.
    const phoneCol = headers.indexOf('Phone');
    const digits = function (v) { return String(v).replace(/\D/g, '').slice(-10); };
    const target = digits(row.Phone || '');
    let rowIndex = -1;
    if (phoneCol > -1 && target && sheet.getLastRow() > 1) {
      const phones = sheet.getRange(2, phoneCol + 1, sheet.getLastRow() - 1, 1).getValues();
      for (let i = 0; i < phones.length; i++) {
        if (digits(phones[i][0]) === target) { rowIndex = i + 2; break; }
      }
    }

    const now = new Date();
    const existing = rowIndex > 0
      ? sheet.getRange(rowIndex, 1, 1, headers.length).getValues()[0]
      : headers.map(function () { return ''; });

    const values = headers.map(function (h, i) {
      if (h === 'Submitted at') return rowIndex > 0 && existing[i] ? existing[i] : now;
      if (h === 'Last updated') return now;
      if (Object.prototype.hasOwnProperty.call(row, h)) {
        const v = row[h];
        // Keep phone numbers as text so leading zeros and + survive.
        if (h === 'Phone') return "'" + String(v);
        // Stop anything that looks like a formula from running in the sheet.
        if (typeof v === 'string' && /^[=+\-@]/.test(v)) return "'" + v;
        return v;
      }
      return existing[i];
    });

    if (rowIndex > 0) {
      sheet.getRange(rowIndex, 1, 1, values.length).setValues([values]);
      return json_({ ok: true, action: 'updated' });
    }
    sheet.appendRow(values);
    return json_({ ok: true, action: 'added' });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// Visiting the web app URL in a browser shows this — handy to check the deployment works.
function doGet() {
  return json_({ ok: true, message: 'RSVP endpoint is running' });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
