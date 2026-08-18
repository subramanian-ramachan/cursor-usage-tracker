async function fetchUsage() {
  try {
    const res = await fetch("https://cursor.com/api/usage-summary");
    if (!res.ok) {
      console.error("Failed to fetch Cursor usage summary:", res.status);
      chrome.action.setBadgeText({ text: "ERR" });
      chrome.action.setBadgeBackgroundColor({ color: "#FF0000" });
      return;
    }
    const data = await res.json();

    // Usage is usually returned in cents or a base unit.
    // Replace this mapping based on the exact JSON structure of usage-summary.
    const usedCents = data?.individualUsage?.overall?.used || 0;
    const dollars = (usedCents / 100).toFixed(2);

    chrome.storage.local.set({ lastUsage: dollars, lastUpdated: Date.now() });

    // Update the extension badge
    chrome.action.setBadgeText({ text: "$" + dollars });
    chrome.action.setBadgeBackgroundColor({ color: "#28a745" });
  } catch (error) {
    console.error("Error fetching Cursor usage:", error);
    chrome.action.setBadgeText({ text: "ERR" });
    chrome.action.setBadgeBackgroundColor({ color: "#FF0000" });
  }
}

// Listen for alarms
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "fetchCursorUsage") {
    fetchUsage();
  }
});

// Update the alarm when options change
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && changes.refreshInterval) {
    setupAlarm(changes.refreshInterval.newValue);
  }
});

function setupAlarm(intervalMinutes) {
  chrome.alarms.clear("fetchCursorUsage", () => {
    const minutes = intervalMinutes || 15;
    chrome.alarms.create("fetchCursorUsage", {
      periodInMinutes: minutes
    });
  });
}

// Initial setup
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get(["refreshInterval"], (result) => {
    setupAlarm(result.refreshInterval || 15);
    fetchUsage();
  });
});

// Run once on startup
chrome.runtime.onStartup.addListener(() => {
  fetchUsage();
});

// Listen for manual refresh from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "fetchUsage") {
    fetchUsage().then(() => sendResponse({status: "done"}));
    return true; // Keep channel open for async response
  }
});
