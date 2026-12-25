const container = document.getElementById("latest");
const all_devlogs_container = document.getElementById("all_devlogs");
const sorting_label = document.getElementById("sorting_label");

let shown = devlogs
let page = 0

function show_page(){
    display_all_devlogs(shown.slice(page, page+1));
    document.getElementById("counter").textContent = shown.length ? `${page + 1} of ${shown.length}` : "no logs match :(";
    document.getElementById("prev").disabled = page <= 0;
    document.getElementById("next").disabled = page >= shown.length - 1;
}

document.getElementById("prev").addEventListener("click", () => { page--; show_page(); });
document.getElementById("next").addEventListener("click", () => { page++; show_page(); });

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
        if (log.image_paths?.length) {
            const images= log.image_paths.map(src=>`<img src="${src}" alt="devlog photo" loading="lazy">`).join("");
            entry.insertAdjacentHTML("beforeend", `<div class="carousel">${images}</div>`);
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

    shown = filtered_logs;
    page = 0;
    show_page();
}

display_latest_devlog(devlogs);
show_page();

document.getElementById("tag_filter").addEventListener("change", filter_devlogs);
document.getElementById("revision_filter").addEventListener("change", filter_devlogs);