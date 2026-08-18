document.addEventListener('DOMContentLoaded', () => {
  // Load current settings
  chrome.storage.local.get(["refreshInterval"], (result) => {
    if (result.refreshInterval) {
      document.getElementById('interval').value = result.refreshInterval;
    }
  });

  // Save settings
  document.getElementById('save').addEventListener('click', () => {
    const interval = parseInt(document.getElementById('interval').value, 10);

    if (interval < 1) {
      alert("Interval must be at least 1 minute.");
      return;
    }

    chrome.storage.local.set({ refreshInterval: interval }, () => {
      const status = document.getElementById('status');
      status.style.display = 'inline';
      setTimeout(() => {
        status.style.display = 'none';
      }, 2000);
    });
  });
});
