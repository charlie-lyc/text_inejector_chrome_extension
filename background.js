let targetTabId = null;

chrome.action.onClicked.addListener(async () => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  targetTabId = tab.id;

  const currentWindow = await chrome.windows.getCurrent();

  const PANEL_WIDTH = 400;
  const PANEL_HEIGHT = 1000;
  const MARGIN = 10;

  chrome.windows.create({
    url: "panel.html",
    type: "popup",
    width: PANEL_WIDTH,
    height: PANEL_HEIGHT,
    left: currentWindow.left + currentWindow.width - PANEL_WIDTH - MARGIN,
    top: currentWindow.top + MARGIN
  });
});

// panel → content 중계
chrome.runtime.onMessage.addListener((message) => {
    // if (message.type === "SET_TEXT" && targetTabId) {
    //     chrome.tabs.sendMessage(targetTabId, message);
    // }

    ////////////////////////////////////////////////////////
    if (!targetTabId) return;
    chrome.tabs.sendMessage(targetTabId, message);
});

