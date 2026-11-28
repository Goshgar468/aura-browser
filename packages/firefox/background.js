browser.commands.onCommand.addListener(async (command) => {
  if (command === 'open-aura-search') {
    await browser.tabs.create({ url: browser.runtime.getURL('apps/floating-search/search.html') });
  }
});
