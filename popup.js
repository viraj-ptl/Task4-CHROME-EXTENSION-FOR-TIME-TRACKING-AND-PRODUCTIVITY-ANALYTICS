document.getElementById(
"viewDashboard"
).addEventListener("click", () => {

    chrome.tabs.create({

        url:
        chrome.runtime.getURL(
        "dashboard.html"
        )

    });

});

chrome.storage.local.get(null, data => {

    let total = 0;

    let count = 0;

    for(let site in data){

        total += data[site];

        count++;
    }

    document.getElementById(
    "totalTime"
    ).innerText =
    Math.floor(total / 3600) + "h";

    document.getElementById(
    "siteCount"
    ).innerText =
    count;

});