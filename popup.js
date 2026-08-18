function formatCurrency(num) {
  return typeof num === 'number' ? `$${num.toFixed(2)}` : '$--.--';
}

function updateUI() {
  chrome.storage.local.get(['used', 'limit', 'lastUpdated'], (data) => {
    if (data.used !== undefined) {
      document.getElementById('usedAmount').textContent = formatCurrency(data.used);
      document.getElementById('limitAmount').textContent = `/ $${data.limit || 0}`;
      document.getElementById('authWarning').style.display = 'none';
    } else {
      document.getElementById('authWarning').style.display = 'block';
    }

    if (data.lastUpdated) {
      const date = new Date(data.lastUpdated);
      document.getElementById('syncTime').textContent = 
        `Last synced: ${date.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}`;
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateUI();

  const syncBtn = document.getElementById('syncBtn');
  syncBtn.addEventListener('click', () => {
    syncBtn.disabled = true;
    syncBtn.textContent = 'Syncing...';
    
    // Tell background script to hit the API now
    chrome.runtime.sendMessage({ action: 'forceSync' }, (response) => {
      syncBtn.disabled = false;
      syncBtn.textContent = 'Refresh Now';
      updateUI();
    });
  });
});
