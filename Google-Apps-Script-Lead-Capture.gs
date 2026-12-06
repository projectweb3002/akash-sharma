/**
 * Akash Sharma Portfolio — Google Sheets lead capture
 *
 * 1. Create a Google Sheet and copy its spreadsheet ID from the URL.
 * 2. In Extensions > Apps Script, paste this code.
 * 3. Replace SPREADSHEET_ID below with your ID.
 * 4. Deploy > New deployment > Web app.
 *    Execute as: Me
 *    Who has access: Anyone
 * 5. Copy the Web App URL ending in /exec into js/main.js.
 */
const SPREADSHEET_ID = 'PASTE_YOUR_GOOGLE_SHEET_ID_HERE';
const SHEET_NAME = 'Website Leads';

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, message: 'Portfolio lead endpoint is running.' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
      sheet.appendRow([
        'Timestamp', 'Name', 'Email', 'Phone',
        'Services', 'Project Brief', 'Source Page', 'Client Submitted At'
      ]);
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      new Date(),
      data.name || '',
      data.email || '',
      data.phone || '',
      data.services || '',
      data.brief || '',
      data.page || '',
      data.submittedAt || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(error) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
