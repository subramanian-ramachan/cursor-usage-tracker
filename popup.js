document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get(["lastUsage", "lastUpdated"], (result) => {
    if (result.lastUsage !== undefined) {
      document.getElementById("usage-amount").textContent = `$${result.lastUsage}`;
    } else {
      document.getElementById("usage-amount").textContent = "Please log in.";
    }

    if (result.lastUpdated) {
      const date = new Date(result.lastUpdated);
      document.getElementById("last-updated").textContent = date.toLocaleTimeString();
    }
  });

  document.getElementById("open-options").addEventListener("click", (e) => {
    e.preventDefault();
    if (chrome.runtime.openOptionsPage) {
      chrome.runtime.openOptionsPage();
    } else {
      window.open(chrome.runtime.getURL('options.html'));
    }
  });
});
