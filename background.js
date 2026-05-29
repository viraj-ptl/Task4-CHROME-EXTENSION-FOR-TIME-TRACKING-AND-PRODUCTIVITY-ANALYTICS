let currentTab = "";

let startTime = Date.now();

chrome.tabs.onActivated.addListener(async activeInfo => {

    const tab =
    await chrome.tabs.get(activeInfo.tabId);

    updateTime();

    if(tab.url){

        currentTab =
        new URL(tab.url).hostname;

    }

    startTime = Date.now();

});

chrome.tabs.onUpdated.addListener(
(tabId, changeInfo, tab) => {

    if(changeInfo.status === "complete"
    && tab.active){

        updateTime();

        if(tab.url){

            currentTab =
            new URL(tab.url).hostname;

        }

        startTime = Date.now();
    }

});

function updateTime(){

    if(!currentTab) return;

    const timeSpent =
    Math.floor((Date.now() - startTime) / 1000);

    chrome.storage.local.get(
    [currentTab], result => {

        const previous =
        result[currentTab] || 0;

        chrome.storage.local.set({

            [currentTab]:
            previous + timeSpent

        });

    });

}