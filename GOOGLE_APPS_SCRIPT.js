/**
 * GOOGLE APPS SCRIPT — Save C3 Studio Bookings to Google Sheet
 * ═══════════════════════════════════════════════════════════════
 *
 * SETUP INSTRUCTIONS (takes ~5 minutes):
 * ────────────────────────────────────────
 * 1. Create a new Google Sheet at sheets.google.com
 *    Name it: "C3 Studio Bookings"
 *
 * 2. In Row 1, add these headers exactly:
 *    Name | Phone | Email | Budget | Quantity | Event Date | Occasion | Location | Submitted At | Device | Browser
 *
 * 3. Open Extensions → Apps Script
 *
 * 4. Delete all existing code and paste this entire file
 *
 * 5. Click "Deploy" → "New deployment"
 *    - Type: Web App
 *    - Execute as: Me
 *    - Who has access: Anyone
 *
 * 6. Click Deploy, authorize the app
 *
 * 7. Copy the Web App URL shown after deployment
 *
 * 8. Paste it in your .env file as VITE_GOOGLE_SHEET_URL
 * ────────────────────────────────────────────────────
 */

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.from_name      || '',
      data.from_phone     || '',
      data.from_email     || '',
      data.budget         || '',
      data.quantity       || '',
      data.event_date     || '',
      data.occasion       || '',
      data.location       || '',
      data.submitted_at   || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      data.device         || '',
      data.browser        || '',
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test function — run this inside Apps Script to verify the sheet works
function testDoPost() {
  const testData = {
    postData: {
      contents: JSON.stringify({
        from_name: 'Test User',
        from_phone: '9876543210',
        from_email: 'test@example.com',
        budget: '₹700 – ₹1000',
        quantity: '5 Hampers',
        event_date: '15 August 2025',
        occasion: 'Festival',
        location: 'Delhi',
        submitted_at: new Date().toLocaleString('en-IN'),
        device: 'Desktop',
        browser: 'Chrome',
      })
    }
  };
  const result = doPost(testData);
  Logger.log(result.getContent());
}
