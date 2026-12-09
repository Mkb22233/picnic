const GOOGLE_SHEET_WEBHOOK = "PASTE_YOUR_WEB_APP_URL_HERE";

async function sendToGoogleSheet(entryData) {
  try {
    await fetch(GOOGLE_SHEET_WEBHOOK, {
      method: "POST",
      mode: "no-cors", // Required for GitHub Pages -> Apps Script requests
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(entryData)
    });
  } catch (err) {
    console.error("Failed to sync with Google Sheet:", err);
  }
}

// Example usage when a form is submitted or data is fetched:
// sendToGoogleSheet({
//   Name: "Rahul",
//   Phone: "9876543210",
//   Guests: 2,
//   Amount: 500
// });