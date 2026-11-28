chrome.commands.onCommand.addListener(async (command) => {
  if (command === 'open-aura-search') {
    await chrome.tabs.create({ url: chrome.runtime.getURL('apps/floating-search/search.html') });
  }
});
