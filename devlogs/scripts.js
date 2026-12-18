const container = document.getElementById("latest");
const all_devlogs_container = document.getElementById("all_devlogs");

function display_latest_devlog(logs) {
    container.innerHTML = "";

    const entry = document.createElement("div");
    entry.classList.add("devlog");
    entry.innerHTML = `
        <div class="devlog_header">
            <h1>${devlogs.at(-1).title}</h1>
            <p id="devlog_date" style="display: inline;">${devlogs.at(-1).date}</p>
        </div>
        <p id="" style="display: inline; color: rgb(112, 126, 156);">revision ${devlogs.at(-1).revision}</p>
        <p id="devlog_content">${devlogs.at(-1).content}</p>
    `;
    container.appendChild(entry);
}

function display_all_devlogs(logs) {
    all_devlogs_container.innerHTML = "";
    logs.forEach(log => {
        const entry = document.createElement("div");
        entry.classList.add("devlog");
        entry.innerHTML = `
            <div class="devlog_header">
                <h1>${log.title}</h1>
                <p id="devlog_date" style="display: inline;">${log.date}</p>
            </div>
            <p id="" style="display: inline; color: rgb(112, 126, 156);">revision ${log.revision}</p>
            <p id="devlog_content">${log.content}</p>
        `;
        all_devlogs_container.appendChild(entry);
    });
}

display_latest_devlog(devlogs);
display_all_devlogs(devlogs);