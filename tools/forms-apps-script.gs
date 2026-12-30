/**
 * פניות מהאתר tamirfinance.co.il
 * מקבל פנייה מהאתר, בודק הגנה מספאם, שומר שורה בגיליון ושולח מייל למשרד.
 * הגדרה חד-פעמית (Project Settings > Script properties):
 *   TURNSTILE_SECRET = המפתח הסודי של Turnstile מ-Cloudflare
 */
const SHEET_NAME = 'פניות';
const MAIL_TO = 'tamir@tamirfinance.co.il';
const FORMS = {pniya: 'אתר: פגישת היכרות', bdika: 'אתר: בדיקה פיננסית', kartis: 'כרטיס ביקור'};

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.hp) return out_({ok: true});                       // שדה מלכודת מולא: בוט, לא שומרים
    const name = clean_(d.n, 80), phone = clean_(d.p, 20);
    if (!name || !/^[0-9+\-\s()]{9,15}$/.test(phone)) return out_({ok: false, err: 'fields'});
    if (!checkTurnstile_(d.token)) return out_({ok: false, err: 'captcha'});
    const form = FORMS[d.form] ? d.form : 'pniya';
    const row = {
      when: new Date(), source: FORMS[form], name: name, phone: phone,
      topic: clean_(d.s, 80), msg: clean_(d.m, 1500), score: clean_(d.score, 10),
      topics: clean_(d.topics, 300), page: clean_(d.page, 200)
    };
    row.wa = wa_(phone);
    const lock = LockService.getScriptLock(); lock.waitLock(10000);
    try {
      const sh = sheet_();
      if (!sh.getRange(1, 11).getValue()) sh.getRange(1, 11).setValue('וואטסאפ');
      sh.appendRow([row.when, row.source, cell_(row.name), "'" + row.phone, cell_(row.topic), cell_(row.msg), cell_(row.score), cell_(row.topics), cell_(row.page), 'חדש',
        row.wa ? '=HYPERLINK("' + row.wa + '","שליחת וואטסאפ")' : '']);
    }
    finally { lock.releaseLock(); }
    mail_(row);
    return out_({ok: true});
  } catch (err) {
    console.error(err);
    return out_({ok: false, err: 'server'});
  }
}

function doGet() { return out_({ok: true, service: 'tamirfinance-forms'}); }

function checkTurnstile_(token) {
  const secret = PropertiesService.getScriptProperties().getProperty('TURNSTILE_SECRET');
  if (!secret) return true;                                   // לפני שהוגדר מפתח: לא חוסמים
  if (!token) return false;
  const r = UrlFetchApp.fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'post', payload: {secret: secret, response: token}, muteHttpExceptions: true});
  try { return JSON.parse(r.getContentText()).success === true; } catch (x) { return false; }
}

function sheet_() {
  const id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
  const ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['תאריך', 'מקור', 'שם', 'טלפון', 'נושא', 'הודעה', 'ציון בדיקה', 'נושאים שעלו', 'עמוד', 'סטטוס']);
    sh.setFrozenRows(1); sh.setRightToLeft(true);
    sh.getRange('A:A').setNumberFormat('dd/MM/yyyy HH:mm');
  }
  return sh;
}

function mail_(r) {
  const digits = r.phone.replace(/\D/g, '');
  const rows = [['מקור', r.source], ['שם', r.name], ['טלפון', r.phone], ['נושא', r.topic],
    ['הודעה', r.msg], ['ציון בדיקה', r.score], ['נושאים שעלו', r.topics]]
    .filter(x => x[1])
    .map(x => '<tr><td style="padding:6px 10px;color:#5b6b7c;white-space:nowrap">' + x[0] +
      '</td><td style="padding:6px 10px;font-weight:600;color:#0b2545">' + esc_(x[1]).replace(/\n/g, '<br>') + '</td></tr>').join('');
  const btn = (href, txt, bg) => '<a href="' + href + '" style="display:inline-block;margin:0 0 0 8px;padding:12px 20px;border-radius:10px;background:' +
    bg + ';color:#fff;text-decoration:none;font-weight:700">' + txt + '</a>';
  const html = '<div dir="rtl" style="font-family:Arial,sans-serif;font-size:15px;line-height:1.5">' +
    '<h2 style="margin:0 0 12px;color:#0b2545">פנייה חדשה מהאתר</h2>' +
    '<table style="border-collapse:collapse;background:#f5f7fa;border-radius:10px">' + rows + '</table>' +
    '<p style="margin:18px 0">' + (r.wa ? btn(r.wa, 'שליחת וואטסאפ ל' + esc_(r.name), '#15803d') : '') +
    btn('tel:' + digits, 'התקשרות ' + esc_(r.phone), '#0b2545') + '</p>' +
    '<p style="color:#8a97a5;font-size:12px">נשלח אוטומטית מהטפסים באתר tamirfinance.co.il ונשמר בגיליון "פניות מהאתר".</p></div>';
  MailApp.sendEmail({
    to: MAIL_TO, name: 'אתר תמיר ביטוח ופיננסים',
    subject: 'פנייה חדשה מהאתר: ' + r.name,
    htmlBody: html,
    body: rows ? 'פנייה חדשה מהאתר\n' + r.source + '\n' + r.name + ' ' + r.phone + '\n' + r.topic + '\n' + r.msg : ''
  });
}

function clean_(v, max) { return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max); }
// a value that starts with = + - @ (or tab / line break) would be read by Sheets as a formula: store it as plain text
function cell_(v) { return /^[=+\-@\t\r\n]/.test(v) ? "'" + v : v; }
// WhatsApp link from the phone the visitor typed: 05X / +972 / 972, digits only; no link if it doesn't look like an Israeli number
function wa_(phone) {
  let d = String(phone || '').replace(/\D/g, '');
  if (d.startsWith('00972')) d = d.slice(2);
  if (d.startsWith('9720')) d = '972' + d.slice(4);
  else if (d.startsWith('0')) d = '972' + d.slice(1);
  return /^972[2-9]\d{7,8}$/.test(d) ? 'https://wa.me/' + d : '';
}
function esc_(s) { return String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c])); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/** בדיקה ידנית מתוך העורך: שולח פנייה לדוגמה (בלי Turnstile) */
function testRun() {
  const props = PropertiesService.getScriptProperties();
  const s = props.getProperty('TURNSTILE_SECRET'); if (s) props.deleteProperty('TURNSTILE_SECRET');
  try { doPost({postData: {contents: JSON.stringify({form: 'pniya', n: 'בדיקת מערכת', p: '054-2273544', s: 'בדיקה', m: 'פנייה לבדיקה'})}}); }
  finally { if (s) props.setProperty('TURNSTILE_SECRET', s); }
}
