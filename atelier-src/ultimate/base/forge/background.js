chrome.action.onClicked.addListener(() => { chrome.windows.create({ url: chrome.runtime.getURL("forge.html"), type: "popup", width: 1280, height: 820 }); });
