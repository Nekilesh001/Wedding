/**
 * Google Apps Script — Wedding RSVP Sheet Receiver
 *
 * Setup:
 * 1. Create a Google Sheet and open Extensions -> Apps Script.
 * 2. Paste this code into Code.gs.
 * 3. Deploy -> New deployment -> Web app:
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web app URL into RSVP_ENDPOINT in script.js.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'Full Name',
        'Attendees',
        'Arrival Date',
        'Events',
        'Dietary / Allergies',
        'Message'
      ]);
    }

    var data = JSON.parse(e.postData.contents || '{}');
    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.name || '',
      data.guests || '',
      data.arrivalDate || '',
      data.events || '',
      data.dietary || '',
      data.message || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
