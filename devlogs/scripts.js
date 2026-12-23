const container = document.getElementById("latest");
const all_devlogs_container = document.getElementById("all_devlogs");
const sorting_label = document.getElementById("sorting_label");

function display_latest_devlog(logs) {
    container.innerHTML = "";

    const entry = document.createElement("div");
    entry.classList.add("devlog");
    entry.innerHTML = `
        <div class="devlog_header">
            <h1>${logs.at(-1).title}</h1>
            <p id="devlog_date" style="display: inline;">${devlogs.at(-1).date}</p>
        </div>
        <p id="" style="display: inline; color: rgb(112, 126, 156);">revision ${devlogs.at(-1).revision} - tags: ${logs.at(-1).tags}</p>
        <p id="devlog_content"><md-block>${devlogs.at(-1).content}</md-block></p>
    `;

    if (devlogs.at(-1).image_paths?.length > 0) {
        devlogs.at(-1).image_paths?.forEach(image =>
            entry.innerHTML += `
            <img id="devlog_img" src="${image}" alt="devlogimage">
            `   
        )
    }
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
            <p id="" style="display: inline; color: rgb(112, 126, 156);">revision ${log.revision} - tags: ${log.tags}</p>
            <p id="devlog_content"><md-block>${log.content}</md-block></p>
        `;
        if (log.image_paths?.length > 0) {
            log.image_paths?.forEach(image =>
                entry.innerHTML += `
                <img id="devlog_img" src="${image}" alt="devlogimage">
                `   
            )
        }
        all_devlogs_container.appendChild(entry);
    });
}

function filter_devlogs() {
    const selected_tag = document.getElementById("tag_filter").value;
    const selected_revision = document.getElementById("revision_filter").value;

    const filtered_logs = devlogs.filter(log => {
        const matches_tag = selected_tag === "all" || log.tags.includes(selected_tag);

        const matches_revision = selected_revision === "all" || log.revision === Number(selected_revision);

        return matches_tag && matches_revision;
    });

    sorting_label.innerHTML = `(sorting by <b>tag "${selected_tag}"</b> and <b>"revision ${selected_revision}"</b>)`;

    display_all_devlogs(filtered_logs);
}

display_latest_devlog(devlogs);
display_all_devlogs(devlogs);

document.getElementById("tag_filter").addEventListener("change", filter_devlogs);
document.getElementById("revision_filter").addEventListener("change", filter_devlogs);