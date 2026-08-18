const API_URL = 'https://cursor.com/api/usage-summary';

// Sync data implicitly from the API
async function syncUsage() {
  try {
    // The browser automatically attaches your cursor.com session cookies here!
    const response = await fetch(API_URL, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        chrome.action.setBadgeText({ text: 'Auth!' });
        chrome.action.setBadgeBackgroundColor({ color: '#FF0000' });
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    // Parse the overall individual usage limit (value comes in cents e.g., 2267 = $22.67)
    const overall = data?.individualUsage?.overall;
    if (overall) {
      const usedDollars = overall.used / 100;
      const limitDollars = overall.limit ? overall.limit / 100 : 0;
      
      // Save data locally
      await chrome.storage.local.set({ 
        used: usedDollars,
        limit: limitDollars,
        lastUpdated: new Date().toISOString() 
      });

      // Update the badge to show current spend (e.g., "$22") on the icon!
      chrome.action.setBadgeText({ text: `$${Math.floor(usedDollars)}` });
      chrome.action.setBadgeBackgroundColor({ color: '#1F8A65' }); // Green color
    }
  } catch (error) {
    console.error("Cursor Usage Sync Failed:", error);
  }
}

// Fire when extension is installed/updated
chrome.runtime.onInstalled.addListener(() => {
  // Set alarm to fetch every 15 minutes implicitly
  chrome.alarms.create('syncCursorUsage', { periodInMinutes: 15 });
  syncUsage(); // Sync immediately on install
});

// Listen for the alarm to trigger periodic syncs
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'syncCursorUsage') {
    syncUsage();
  }
});

// Allow popup to force a manual sync
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'forceSync') {
    syncUsage().then(() => sendResponse({ success: true }));
    return true; // Keep message channel open for async response
  }
});
