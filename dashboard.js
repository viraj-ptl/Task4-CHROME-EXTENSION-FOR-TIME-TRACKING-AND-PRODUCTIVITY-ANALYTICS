const productiveSites = [

    "github.com",
    "stackoverflow.com",
    "chat.openai.com",
    "leetcode.com"

];

const unproductiveSites = [

    "youtube.com",
    "instagram.com",
    "facebook.com",
    "tiktok.com"

];

chrome.storage.local.get(null, data => {

    let productive = 0;

    let unproductive = 0;

    let totalSites = 0;

    const table =
    document.getElementById("tableData");

    for(let site in data){

        totalSites++;

        const time =
        Math.floor(data[site] / 60);

        let category = "Neutral";

        if(productiveSites.includes(site)){

            category = "✅ Productive";

            productive += time;
        }

        if(unproductiveSites.includes(site)){

            category = "❌ Unproductive";

            unproductive += time;
        }

        const row =
        document.createElement("tr");

        row.innerHTML = `

            <td>${site}</td>

            <td>${time} mins</td>

            <td>${category}</td>

        `;

        table.appendChild(row);

    }

    document.getElementById(
    "productive"
    ).innerText =
    productive + " mins";

    document.getElementById(
    "unproductive"
    ).innerText =
    unproductive + " mins";

    document.getElementById(
    "sites"
    ).innerText =
    totalSites;

    // Chart

    const ctx =
    document.getElementById("myChart");

    new Chart(ctx, {

        type: "doughnut",

        data: {

            labels: [
                "Productive",
                "Unproductive"
            ],

            datasets: [{

                data: [
                    productive,
                    unproductive
                ],

                backgroundColor: [
                    "#10b981",
                    "#ef4444"
                ]

            }]

        }

    });

});