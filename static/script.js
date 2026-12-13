(() => {
    "use strict";

    const $ = (selector) => document.querySelector(selector);
    const $$ = (selector) => [...document.querySelectorAll(selector)];
    const today = () => {
        const date = new Date();
        date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
        return date.toISOString().slice(0, 10);
    };
    const formatDate = (value) => {
        const date = String(value ?? "");
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
        return match ? `${match[2]}/${match[3]}/${match[1]}` : date;
    };
    const nowTime = (date = new Date()) => {
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${hours}:${minutes}`;
    };

    let debounceTimer = null;
    const debounce = (callback, delay = 300) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(callback, delay);
    };

    const seedDocs = [
        {
            id: "SDO-2026-0048",
            dateReceived: "2026-12-12",
            timeReceived: "08:42",
            description: "Request for certified true copy of enrollment records",
            sender: "Maria Santos",
            department: "Registrar",
            priority: "High",
            status: "Processing",
            receivedBy: "J. Dela Cruz",
            dateSigned: "2026-12-12",
            timeSigned: "09:10",
            dateOut: "",
            timeOut: "",
            receivedByRelease: "",
            releasedBy: "",
            remarks: "For verification of student records.",
            history: [
                ["Document Received", "SDO", "J. Dela Cruz", "2026-12-12", "08:42", "Logged at receiving desk"],
                ["Forwarded to Department", "Registrar", "J. Dela Cruz", "2026-12-12", "09:10", "Sent for records verification"],
            ],
        },
        {
            id: "SDO-2026-0047",
            dateReceived: "2026-12-12",
            timeReceived: "08:16",
            description: "Purchase request for office supplies - Q1",
            sender: "Procurement Office",
            department: "Administrative",
            priority: "Normal",
            status: "Pending",
            receivedBy: "A. Reyes",
            dateSigned: "",
            timeSigned: "",
            dateOut: "",
            timeOut: "",
            receivedByRelease: "",
            releasedBy: "",
            remarks: "",
            history: [["Document Received", "SDO", "A. Reyes", "2026-12-12", "08:16", "Registered"]],
        },
        {
            id: "SDO-2026-0046",
            dateReceived: "2026-12-11",
            timeReceived: "15:32",
            description: "Urgent: Annual campus safety inspection report",
            sender: "Facilities Management",
            department: "Central Office",
            priority: "Urgent",
            status: "Completed",
            receivedBy: "J. Dela Cruz",
            dateSigned: "2026-12-11",
            timeSigned: "16:02",
            dateOut: "",
            timeOut: "",
            receivedByRelease: "",
            releasedBy: "",
            remarks: "Inspection findings reviewed.",
            history: [
                ["Document Received", "SDO", "J. Dela Cruz", "2026-12-11", "15:32", "Marked urgent"],
                ["Under Processing", "Central Office", "M. Flores", "2026-12-11", "16:02", "Review started"],
                ["Completed", "Central Office", "M. Flores", "2026-12-12", "08:00", "Review complete"],
            ],
        },
        {
            id: "SDO-2026-0045",
            dateReceived: "2026-12-11",
            timeReceived: "14:05",
            description: "Faculty workload certification - 2nd semester",
            sender: "College of Business",
            department: "Administrative",
            priority: "Normal",
            status: "Released",
            receivedBy: "A. Reyes",
            dateSigned: "2026-12-11",
            timeSigned: "14:24",
            dateOut: "2026-12-12",
            timeOut: "09:18",
            receivedByRelease: "R. Villanueva",
            releasedBy: "A. Reyes",
            remarks: "Released to authorized representative.",
            history: [
                ["Document Received", "SDO", "A. Reyes", "2026-12-11", "14:05", "Registered"],
                ["Completed", "Administrative", "L. Cruz", "2026-12-12", "08:10", "Approved"],
                ["Released", "SDO", "A. Reyes", "2026-12-12", "09:18", "Released to R. Villanueva"],
            ],
        },
        {
            id: "SDO-2026-0044",
            dateReceived: "2026-12-10",
            timeReceived: "11:20",
            description: "Student organization event permit application",
            sender: "Student Affairs",
            department: "PIO",
            priority: "Low",
            status: "Pending",
            receivedBy: "J. Dela Cruz",
            dateSigned: "",
            timeSigned: "",
            dateOut: "",
            timeOut: "",
            receivedByRelease: "",
            releasedBy: "",
            remarks: "Awaiting supporting documents.",
            history: [["Document Received", "SDO", "J. Dela Cruz", "2026-12-10", "11:20", "Registered"]],
        },
        {
            id: "SDO-2026-0043",
            dateReceived: "2026-12-10",
            timeReceived: "10:02",
            description: "Request for transcript of records",
            sender: "Jose Ramirez",
            department: "Registrar",
            priority: "High",
            status: "Processing",
            receivedBy: "A. Reyes",
            dateSigned: "2026-12-10",
            timeSigned: "10:45",
            dateOut: "",
            timeOut: "",
            receivedByRelease: "",
            releasedBy: "",
            remarks: "",
            history: [
                ["Document Received", "SDO", "A. Reyes", "2026-12-10", "10:02", "Registered"],
                ["Under Processing", "Registrar", "P. Mendoza", "2026-12-10", "10:45", "Records retrieval"],
            ],
        },
        {
            id: "SDO-2026-0042",
            dateReceived: "2026-12-09",
            timeReceived: "16:14",
            description: "Library resource acquisition proposal",
            sender: "University Library",
            department: "Library",
            priority: "Normal",
            status: "Released",
            receivedBy: "J. Dela Cruz",
            dateSigned: "2026-12-09",
            timeSigned: "16:30",
            dateOut: "2026-12-10",
            timeOut: "13:30",
            receivedByRelease: "C. Garcia",
            releasedBy: "J. Dela Cruz",
            remarks: "",
            history: [
                ["Document Received", "SDO", "J. Dela Cruz", "2026-12-09", "16:14", "Registered"],
                ["Released", "SDO", "J. Dela Cruz", "2026-12-10", "13:30", "Released to C. Garcia"],
            ],
        },
        {
            id: "SDO-2026-0041",
            dateReceived: "2026-12-08",
            timeReceived: "09:05",
            description: "Monthly enrollment summary - November",
            sender: "Registrar",
            department: "Registrar",
            priority: "Low",
            status: "Completed",
            receivedBy: "A. Reyes",
            dateSigned: "2026-12-08",
            timeSigned: "10:20",
            dateOut: "",
            timeOut: "",
            receivedByRelease: "",
            releasedBy: "",
            remarks: "Filed for monthly reporting.",
            history: [
                ["Document Received", "SDO", "A. Reyes", "2026-12-08", "09:05", "Registered"],
                ["Completed", "Registrar", "P. Mendoza", "2026-12-08", "10:20", "Filed"],
            ],
        },
        {
            id: "SDO-2026-0040",
            dateReceived: "2026-12-05",
            timeReceived: "13:40",
            description: "Request for facility use",
            sender: "Alumni Association",
            department: "Administrative",
            priority: "Normal",
            status: "Pending",
            receivedBy: "J. Dela Cruz",
            dateSigned: "",
            timeSigned: "",
            dateOut: "",
            timeOut: "",
            receivedByRelease: "",
            releasedBy: "",
            remarks: "",
            history: [["Document Received", "SDO", "J. Dela Cruz", "2026-12-05", "13:40", "Registered"]],
        },
        {
            id: "SDO-2026-0039",
            dateReceived: "2026-12-04",
            timeReceived: "10:11",
            description: "Incident report: south campus access gate",
            sender: "Campus Security",
            department: "Central Office",
            priority: "Urgent",
            status: "Processing",
            receivedBy: "A. Reyes",
            dateSigned: "2026-12-04",
            timeSigned: "10:30",
            dateOut: "",
            timeOut: "",
            receivedByRelease: "",
            releasedBy: "",
            remarks: "Under review.",
            history: [
                ["Document Received", "SDO", "A. Reyes", "2026-12-04", "10:11", "Urgent"],
                ["Under Processing", "Central Office", "M. Flores", "2026-12-04", "10:30", "Review"],
            ],
        },
    ];

    let docs = JSON.parse(localStorage.getItem("uphDocs") || "null") || seedDocs;
    let depts =
        JSON.parse(localStorage.getItem("uphDepts") || "null") ||
        ["SDO", "PIO", "Administrative", "Registrar", "Library", "Central Office", "Student Affairs"].map(
            (name, index) => ({
                name,
                code: ["SDO", "PIO", "ADM", "REG", "LIB", "CO", "SA"][index],
                active: true,
            }),
        );
    let page = "dashboard";
    let pageNum = 1;
    let recordFilterKey = null;
    let sort = { key: "dateReceived", dir: "desc" };
    let selectedId = null;
    let detailsReturnPage = "records";
    let deptEditing = null;
    let department = "";
    let trackingDepartment = "";
    let trackingStatus = "";
    let trackingQuery = "";
    let priority = "";
    let from = "";
    let to = "";
    let analyticsFilterState = {
        start: "",
        end: "",
        department: "",
        priority: "",
        status: "",
    };

    const save = () => {
        localStorage.setItem("uphDocs", JSON.stringify(docs));
        localStorage.setItem("uphDepts", JSON.stringify(depts));
    };

    const esc = (value) =>
        String(value ?? "").replace(/[&<>"']/g, (character) => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;",
        })[character]);

    const opts = (items, selected, first = "Select") =>
        `<option value="">${first}</option>${items
            .map((item) => `<option value="${esc(item)}" ${item === selected ? "selected" : ""}>${esc(item)}</option>`)
            .join("")}`;

    const badge = (value) =>
        `<span class="badge badge-${String(value).toLowerCase()}">${esc(value)}</span>`;

    const statCategories = {
        total: {
            label: "Total Documents",
            viewLabel: "All Documents",
            matches: () => true,
        },
        today: {
            label: "Received Today",
            matches: (doc) => doc.dateReceived === today(),
        },
        important: {
            label: "Important Documents",
            matches: (doc) => ["Urgent", "High"].includes(doc.priority),
        },
        overdue: {
            label: "Overdue Documents",
            matches: (doc) => {
                if (["Completed", "Released"].includes(doc.status)) {
                    return false;
                }

                const receivedDate = Date.parse(`${doc.dateReceived}T00:00:00Z`);
                const currentDate = Date.parse(`${today()}T00:00:00Z`);

                return Number.isFinite(receivedDate) && currentDate - receivedDate > 3 * 864e5;
            },
        },
        pending: {
            label: "Pending Documents",
            matches: (doc) => doc.status === "Pending",
        },
        processing: {
            label: "Processing Documents",
            matches: (doc) => doc.status === "Processing",
        },
        completed: {
            label: "Completed Documents",
            matches: (doc) => doc.status === "Completed",
        },
        released: {
            label: "Released Documents",
            matches: (doc) => doc.status === "Released",
        },
    };

    const stats = () =>
        Object.keys(statCategories).reduce((summary, key) => {
            summary[key] = docs.filter(statCategories[key].matches).length;
            return summary;
        }, {});

    const pageMeta = {
        dashboard: ["Dashboard", "Overview of document activity and office workload."],
        records: ["Document Records", "Search, review, and manage all registered documents."],
        receive: ["Receive Document", "Register a new incoming document."],
        release: ["Completed Document", "View and manage completed documents."],
        tracking: ["Document Tracking", "Follow document movements and status history."],
        departments: ["Department Management", "Maintain the office department directory."],
        analytics: ["Analytics", "Explore document volumes, status, and processing trends."],
        reports: ["Reports", "Generate and export document activity reports."],
        details: ["Document Details", "Full record information and movement history."],
    };

    function header(title, description, actions = "") {
        return `
            <div class="page-heading">
                <div>
                    <h1>${title}</h1>
                    <p>${description}</p>
                </div>
                <div class="heading-actions">${actions}</div>
            </div>`;
    }

    function statCard(key, label, value, icon, note = "") {
        return `
            <button type="button" class="stat-card" data-stat-filter="${key}" aria-label="View ${label} records">
                <div class="stat-top">
                    <span class="stat-label">${label}</span>
                    <span class="stat-icon">${icon}</span>
                </div>
                <div class="stat-value">${value}</div>
                ${note ? `<div class="stat-note">${note}</div>` : ""}
            </button>`;
    }

    function metricCard(label, value, icon) {
        return `
            <div class="stat-card stat-card-static">
                <div class="stat-top">
                    <span class="stat-label">${label}</span>
                    <span class="stat-icon">${icon}</span>
                </div>
                <div class="stat-value">${value}</div>
            </div>`;
    }

    function dashboard() {
        const summary = stats();
        const recentDocs = docs
            .slice()
            .sort(
                (a, b) =>
                    b.dateReceived.localeCompare(a.dateReceived) ||
                    b.timeReceived.localeCompare(a.timeReceived),
            )
            .slice(0, 5);

        return (
            header(
                ...pageMeta.dashboard,
                `<button class="btn" onclick="window.print()">Print overview</button>
                <button class="btn btn-primary" onclick="go('receive')">＋ Receive document</button>`,
            ) +
            `<div class="stats-grid">
                ${statCard("total", statCategories.total.label, summary.total, "▤", "All records")}
                ${statCard("today", statCategories.today.label, summary.today, "＋", "Today")}
                ${statCard("important", statCategories.important.label, summary.important, "⚑", "Urgent and high")}
                ${statCard("pending", statCategories.pending.label, summary.pending, "◷", "Awaiting action")}
                ${statCard("processing", statCategories.processing.label, summary.processing, "↻", "In progress")}
                ${statCard("completed", statCategories.completed.label, summary.completed, "✓", "Ready for release")}
                ${statCard("released", statCategories.released.label, summary.released, "↗", "Handed over")}
                ${statCard("overdue", statCategories.overdue.label, summary.overdue, "!", "Over 3 days open")}
            </div>
            <div class="dashboard-grid">
                <div class="card">
                    <div class="card-head">
                        <div>
                            <h2>Documents Received Per Month</h2>
                            <div class="card-subtitle">Monthly registration volume</div>
                        </div>
                        <div class="card-tools">
                            <select class="compact-select" id="monthYear">
                                <option>2026</option>
                                <option>2025</option>
                            </select>
                        </div>
                    </div>
                    <div class="chart-box"><canvas id="monthlyChart"></canvas></div>
                </div>
                <div class="card">
                    <div class="card-head">
                        <div>
                            <h2>Documents Per Department</h2>
                            <div class="card-subtitle">Records by assigned department</div>
                        </div>
                    </div>
                    <div class="chart-box"><canvas id="deptChart"></canvas></div>
                </div>
            </div>
            <div class="split-charts">
                <div class="card">
                    <div class="card-head">
                        <div>
                            <h2>Priority Distribution</h2>
                            <div class="card-subtitle">Current record mix</div>
                        </div>
                    </div>
                    <div class="chart-box short"><canvas id="priorityChart"></canvas></div>
                </div>
                <div class="card">
                    <div class="card-head">
                        <div>
                            <h2>Status Distribution</h2>
                            <div class="card-subtitle">Current workflow status</div>
                        </div>
                    </div>
                    <div class="chart-box short"><canvas id="statusChart"></canvas></div>
                </div>
            </div>
            <div class="card">
                <div class="card-head">
                    <div>
                        <h2>Recent Document Activity</h2>
                        <div class="card-subtitle">Latest registrations and status updates</div>
                    </div>
                    <button class="text-btn" onclick="go('records')">View all →</button>
                </div>
                <div class="table-wrap">
                    <table class="activity-table">
                        <thead>
                            <tr>
                                <th>Control number</th>
                                <th>Document</th>
                                <th>Department</th>
                                <th>Last updated</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${recentDocs
                                .map((doc) => {
                                    const lastEvent = doc.history.at(-1);
                                    return `
                                        <tr>
                                            <td><button class="text-btn" onclick="details('${doc.id}')">${doc.id}</button></td>
                                            <td>${esc(doc.description)}</td>
                                            <td>${esc(doc.department)}</td>
                                            <td>${formatDate(
                                                lastEvent?.[3] || doc.dateReceived,
                                            )} ${lastEvent?.[4] || doc.timeReceived}</td>
                                            <td>${badge(doc.status)}</td>
                                        </tr>`;
                                })
                                .join("")}
                        </tbody>
                    </table>
                </div>
            </div>`
        );
    }

    function docRow(doc) {
        return `
            <tr>
                <td><button class="text-btn" onclick="details('${doc.id}')">${esc(doc.id)}</button></td>
                <td>${formatDate(doc.dateReceived)}</td>
                <td>${doc.timeReceived}</td>
                <td class="desc-cell">${esc(doc.description)}</td>
                <td>${esc(doc.sender)}</td>
                <td>${esc(doc.department)}</td>
                <td>${badge(doc.priority)}</td>
                <td>${badge(doc.status)}</td>
                <td>${esc(doc.receivedBy)}</td>
                <td>${doc.dateOut ? formatDate(doc.dateOut) : "—"}</td>
                <td>
                    <div class="row-actions">
                        <button class="text-btn" title="View" onclick="details('${doc.id}')">View</button>
                        <button class="text-btn" title="Edit" onclick="editDoc('${doc.id}')">Edit</button>
                        <button class="text-btn" title="More" onclick="statusMenu('${doc.id}')">•••</button>
                    </div>
                </td>
            </tr>`;
    }

    function records() {
        const query = ($("#recordSearch")?.value || "").toLowerCase();
        const selectedCategoryKey = recordFilterKey || "total";
        const selectedCategory = statCategories[selectedCategoryKey];
        const departmentControl = $("#filterDept");
        const priorityControl = $("#filterPri");
        const fromControl = $("#filterFrom");
        const toControl = $("#filterTo");
        const departmentOptions = [
            ...new Set([...depts.map((item) => item.name), ...docs.map((doc) => doc.department)]),
        ];
        if (departmentControl) {
            department = departmentControl.value;
        }
        if (priorityControl) {
            priority = priorityControl.value;
        }
        if (fromControl) {
            from = fromControl.value;
        }
        if (toControl) {
            to = toControl.value;
        }
        const categoryOptions = Object.entries(statCategories)
            .map(
                ([key, category]) =>
                    `<option value="${key}" ${
                        key === selectedCategoryKey ? "selected" : ""
                    }>${esc(category.viewLabel || category.label)}</option>`,
            )
            .join("");
        const filteredDocs = docs.filter(
            (doc) =>
                selectedCategory.matches(doc) &&
                (!query ||
                    [doc.id, doc.description, doc.sender].some((value) =>
                        String(value).toLowerCase().includes(query),
                    )) &&
                (!department || doc.department === department) &&
                (!priority || doc.priority === priority) &&
                (!from || doc.dateReceived >= from) &&
                (!to || doc.dateReceived <= to),
        );

        filteredDocs.sort(
            (a, b) =>
                String(a[sort.key] || "").localeCompare(String(b[sort.key] || "")) * sort.dir,
        );

        const totalPages = Math.max(1, Math.ceil(filteredDocs.length / 8));
        pageNum = Math.min(pageNum, totalPages);

        const visibleDocs = filteredDocs.slice((pageNum - 1) * 8, pageNum * 8);
        const pageTitle =
            selectedCategoryKey === "total" && department
                ? `${esc(department)} Documents`
                : selectedCategory.viewLabel || selectedCategory.label;
        const departmentSummary = department ? ` for ${esc(department)}` : "";
        const headers = [
            ["id", "Control number"],
            ["dateReceived", "Date received"],
            ["timeReceived", "Time"],
            ["description", "Document description"],
            ["sender", "Sender / client"],
            ["department", "Department"],
            ["priority", "Priority"],
            ["status", "Status"],
            ["receivedBy", "Received by"],
            ["dateOut", "Date out"],
            ["", "Actions"],
        ];

        return (
            header(
                pageTitle,
                `${filteredDocs.length} matching document${filteredDocs.length === 1 ? "" : "s"}${departmentSummary}. ${pageMeta.records[1]}`,
                `<button class="btn" onclick="exportCSV()">↓ Export CSV</button>
                <button class="btn btn-primary" onclick="go('receive')">＋ Receive document</button>`,
            ) +
            `<div class="card">
                <div class="toolbar">
                    <div class="filters">
                        <input class="search-field" id="recordSearch" placeholder="Control number, description, sender" value="${esc(query)}">
                        <select class="control" id="filterDept">${opts(departmentOptions, department, "All departments")}</select>
                        <select class="control" id="filterPri">${opts(["Urgent", "High", "Normal", "Low"], priority, "All priorities")}</select>
                        <select class="control" id="filterCategory" aria-label="Document Category / View">
                            ${categoryOptions}
                        </select>
                        <input type="date" class="control" id="filterFrom" value="${from}" title="From date">
                        <input type="date" class="control" id="filterTo" value="${to}" title="To date">
                    </div>
                    <button class="btn btn-sm" onclick="clearFilters()">${
                        selectedCategoryKey === "total" ? "Clear filters" : "Clear filter"
                    }</button>
                </div>
                <div class="table-wrap">
                    <table class="data-table">
                        <thead>
                            <tr>
                                ${headers
                                    .map(
                                        ([key, label]) =>
                                            `<th ${key ? `data-sort="${key}"` : ""}>${label}${
                                                sort.key === key ? (sort.dir === 1 ? " ↑" : " ↓") : ""
                                            }</th>`,
                                    )
                                    .join("")}
                            </tr>
                        </thead>
                        <tbody>
                            ${
                                visibleDocs.map(docRow).join("") ||
                                '<tr><td colspan="11" class="empty-state">No documents match these filters.</td></tr>'
                            }
                        </tbody>
                    </table>
                </div>
                <div class="table-footer">
                    <span>Showing ${filteredDocs.length ? (pageNum - 1) * 8 + 1 : 0}–${Math.min(
                        pageNum * 8,
                        filteredDocs.length,
                    )} of ${filteredDocs.length} records</span>
                    <div class="pagination">
                        <button class="page-btn" onclick="setPage(${Math.max(1, pageNum - 1)})">‹</button>
                        ${Array.from({ length: totalPages }, (_, index) => {
                            const pageNumber = index + 1;
                            return `<button class="page-btn ${
                                pageNum === pageNumber ? "active" : ""
                            }" onclick="setPage(${pageNumber})">${pageNumber}</button>`;
                        }).join("")}
                        <button class="page-btn" onclick="setPage(${Math.min(
                            totalPages,
                            pageNum + 1,
                        )})">›</button>
                    </div>
                </div>
            </div>`
        );
    }

    function field(label, name, value = "", type = "text", required = false, more = "") {
        const timeAttributes =
            type === "time"
                ? 'inputmode="text" maxlength="5" pattern="(?:[01]\\d|2[0-3]):[0-5]\\d" placeholder="HH:MM"'
                : "";
        const inputType = type === "time" ? "text" : type;

        return `
            <div class="field">
                <label for="${name}">${label}${required ? " <em>*</em>" : ""}</label>
                <input id="${name}" name="${name}" type="${inputType}" value="${esc(value)}" ${timeAttributes} ${
                    required ? "required" : ""
                } ${more}>
            </div>`;
    }

    function receive() {
        const nextNumber =
            Math.max(48, ...docs.map((doc) => +(doc.id.match(/(\d+)$/) || [0, 0])[1])) + 1;
        const doc = docs.find((item) => item.id === selectedId);

        return (
            header(...pageMeta.receive) +
            `<form id="receiveForm" class="card">
                <div class="card-head">
                    <div>
                        <h2>Document registration</h2>
                        <div class="card-subtitle">Fields marked <em style="color:#b54747">*</em> are required.</div>
                    </div>
                    <span class="badge badge-normal">New incoming record</span>
                </div>
                <div class="form-section">
                    <h2>Document information</h2>
                    <div class="form-grid">
                        ${field(
                            "Control Number",
                            "f_id",
                            doc?.id || `SDO-2026-${String(nextNumber).padStart(4, "0")}`,
                            "text",
                            true,
                            "readonly",
                        )}
                        ${field("Date Received", "f_date", doc?.dateReceived || today(), "date", true)}
                        ${field("Time Received", "f_time", doc?.timeReceived || nowTime(), "time", true)}
                        ${field("Document Description", "f_desc", doc?.description || "", "text", true)}
                        ${field("Sender / Client Name", "f_sender", doc?.sender || "", "text", true)}
                        <div class="field">
                            <label>Document Category <em>*</em></label>
                            <select id="f_category" required class="control" style="width:100%">
                                ${opts(
                                    ["Correspondence", "Request", "Report", "Memorandum", "Application", "Other"],
                                    doc?.category,
                                    "Select category",
                                )}
                            </select>
                        </div>
                        <div class="field">
                            <label>Priority Level <em>*</em></label>
                            <select id="f_priority" required class="control" style="width:100%">
                                ${opts(["Urgent", "High", "Normal", "Low"], doc?.priority || "Normal", "Select priority")}
                            </select>
                        </div>
                    </div>
                </div>
                <div class="form-section">
                    <h2>Receiving information</h2>
                    <div class="form-grid">
                        ${field("Received By SDO Staff", "f_received", doc?.receivedBy || "", "text", true)}
                        <div class="field">
                            <label>Department <em>*</em></label>
                            <select id="f_department" required class="control" style="width:100%">
                                ${opts(
                                    depts.filter((item) => item.active).map((item) => item.name),
                                    doc?.department,
                                    "Select department",
                                )}
                            </select>
                        </div>
                        ${field("Date Signed", "f_signed", doc?.dateSigned || today(), "date")}
                        ${field("Time Signed", "f_signedtime", doc?.timeSigned || nowTime(), "time")}
                    </div>
                </div>
                ${doc?.dateOut || doc?.timeOut || doc?.receivedByRelease || doc?.releasedBy ? `
                <div class="form-section">
                    <h2>Release information <span style="font-weight:400;color:#888">(optional)</span></h2>
                    <div class="form-grid">
                        ${field("Date Out", "f_outdate", doc?.dateOut || "", "date")}
                        ${field("Time Out", "f_outtime", doc?.timeOut || "", "time")}
                        ${field("Received By", "f_releaseby", doc?.receivedByRelease || "")}
                        ${field("Released By", "f_releasedby", doc?.releasedBy || "")}
                    </div>
                </div>` : ""}
                </div>
                <div class="form-section">
                    <h2>Additional information</h2>
                    <div class="form-grid">
                        <div class="field">
                            <label>Document Status</label>
                            <select id="f_status" class="control" style="width:100%">
                                ${opts(["Pending", "Processing", "Completed", "Released"], doc?.status || "Pending")}
                            </select>
                        </div>
                        <div class="field span-2">
                            <label>Remarks</label>
                            <textarea id="f_remarks">${esc(doc?.remarks || "")}</textarea>
                        </div>
                    </div>
                </div>
                <div class="form-actions">
                    <button class="btn" type="button" onclick="go('records')">Cancel</button>
                    <button class="btn" type="button" onclick="confirmClearForm()">Clear form</button>
                    <button class="btn btn-primary" type="submit">${doc ? "Save changes" : "Save document"}</button>
                </div>
            </form>`
        );
    }

    function release() {
        const availableDocs = docs.filter((doc) => doc.status === "Completed");
        const selectedDoc = availableDocs.find((doc) => doc.id === selectedId);

        return (
            header(...pageMeta.release) +
            `<div class="two-column">
                <div class="card">
                    <div class="card-head">
                        <div>
                            <h2>Completed document</h2>
                            <div class="card-subtitle">View and manage completed documents.</div>
                        </div>
                    </div>
                    <form id="releaseForm">
                        <div class="form-grid" style="grid-template-columns:1fr 1fr">
                            <div class="field span-2">
                                <label>Search control number or title</label>
                                <input class="control" style="width:100%" id="releaseSearch" placeholder="Search completed records">
                            </div>
                            <div class="field span-2">
                                <label>Select document <em style="color:#b54747">*</em></label>
                                <select class="control" style="width:100%" id="releaseDoc" required>
                                    ${opts(
                                        availableDocs.map((doc) => `${doc.id} — ${doc.description} (${doc.department})`),
                                        selectedDoc ? `${selectedDoc.id} — ${selectedDoc.description} (${selectedDoc.department})` : "",
                                        "Select document",
                                    )}
                                </select>
                            </div>
                            ${field("Date Released", "r_date", today(), "date", true)}
                            ${field("Time Released", "r_time", nowTime(), "time", true)}
                            ${field("Received By", "r_received", "", "text", true)}
                            ${field("Released By", "r_released", "", "text", true)}
                            <div class="field span-2">
                                <label>Remarks</label>
                                <textarea id="r_remarks"></textarea>
                            </div>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn" onclick="go('records')">Cancel</button>
                            <button type="submit" class="btn btn-primary">Review release</button>
                        </div>
                    </form>
                </div>
                <div class="card">
                    <div class="card-head">
                        <h2>Release queue</h2>
                        <span class="badge badge-pending">${availableDocs.length} ready</span>
                    </div>
                    <div class="table-wrap">
                        <table class="activity-table">
                            <thead>
                                <tr><th>Document</th><th>Date Received</th><th>Time Received</th><th>Department</th><th>Status</th></tr>
                            </thead>
                            <tbody>
                                ${
                                    availableDocs
                                        .map(
                                            (doc) => `
                                                <tr>
                                                    <td>
                                                        <button class="text-btn" onclick="details('${doc.id}')">${doc.id}</button>
                                                        <small style="display:block;color:#777;max-width:240px;overflow:hidden;text-overflow:ellipsis">${esc(
                                                            doc.description,
                                                        )}</small>
                                                    </td>
                                                    <td>${formatDate(doc.dateReceived)}</td>
                                                    <td>${doc.timeReceived}</td>
                                                    <td>${esc(doc.department)}</td>
                                                    <td>${badge(doc.status)}</td>
                                                </tr>`,
                                        )
                                        .join("") ||
                                    '<tr><td colspan="5" class="empty-state">No completed documents are ready for release.</td></tr>'
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>`
        );
    }

    function tracking() {
        trackingQuery = $("#trackSearch")?.value ?? trackingQuery;
        const query = trackingQuery.toLowerCase();
        const departmentOptions = [
            ...new Set([...depts.map((item) => item.name), ...docs.map((doc) => doc.department)]),
        ];
        const filteredDocs = docs.filter(
            (doc) =>
                (!trackingDepartment || doc.department === trackingDepartment) &&
                (!trackingStatus || doc.status === trackingStatus) &&
                (!query ||
                    [doc.id, doc.description, doc.status].some((value) =>
                        String(value).toLowerCase().includes(query),
                    )),
        );

        return (
            header(...pageMeta.tracking) +
            `<div class="card">
                <div class="card-head">
                    <div>
                        <h2>Tracked Documents</h2>
                        <div class="card-subtitle">${filteredDocs.length} matching document${
                            filteredDocs.length === 1 ? "" : "s"
                        }.</div>
                    </div>
                </div>
                <div class="tracking-filters">
                    <input class="search-field" id="trackSearch" placeholder="Search control number or title" value="${esc(
                        trackingQuery,
                    )}">
                    <select class="control" id="trackDepartment" aria-label="Filter by department">
                        ${opts(departmentOptions, trackingDepartment, "All departments")}
                    </select>
                    <select class="control" id="trackStatus" aria-label="Filter by status">
                        ${opts(
                            ["Pending", "Processing", "Completed", "Released"],
                            trackingStatus,
                            "All statuses",
                        )}
                    </select>
                </div>
                <div class="table-wrap">
                    <table class="activity-table tracking-table">
                        <thead>
                            <tr>
                                <th>Control number</th>
                                <th>Received</th>
                                <th>Document</th>
                                <th>Department</th>
                                <th>Sender / Client</th>
                                <th>Priority</th>
                                <th>Status</th>
                                <th>Last activity</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${filteredDocs
                                .map((doc) => {
                                    const lastEvent = doc.history?.at(-1);
                                    return `
                                        <tr>
                                            <td><button class="text-btn" title="Open full details" onclick="details('${doc.id}')">${esc(
                                                doc.id,
                                            )}</button></td>
                                            <td>${esc(formatDate(doc.dateReceived))} ${esc(
                                                doc.timeReceived,
                                            )}</td>
                                            <td><button class="text-btn tracking-document-link" title="Open full details" onclick="details('${
                                                doc.id
                                            }')">${esc(doc.description)}</button></td>
                                            <td>${esc(doc.department)}</td>
                                            <td>${esc(doc.sender)}</td>
                                            <td>${badge(doc.priority)}</td>
                                            <td>${badge(doc.status)}</td>
                                            <td>${esc(
                                                formatDate(lastEvent?.[3] || doc.dateReceived),
                                            )} ${esc(lastEvent?.[4] || doc.timeReceived)}</td>
                                        </tr>`;
                                })
                                .join("") ||
                            '<tr><td colspan="8" class="empty-state">No documents match these filters.</td></tr>'}
                        </tbody>
                    </table>
                </div>
            </div>`
        );
    }

    function departments() {
        const query = ($("#deptSearch")?.value || "").toLowerCase();
        const status = $("#deptFilter")?.value || "";
        const filteredDepts = depts.filter(
            (department) =>
                (department.name.toLowerCase().includes(query) ||
                    department.code.toLowerCase().includes(query)) &&
                (!status || (status === "Active") === department.active),
        );

        return (
            header(...pageMeta.departments, '<button class="btn btn-primary" onclick="deptModal()">＋ Add department</button>') +
            `<div class="card">
                <div class="toolbar">
                    <input class="search-field" id="deptSearch" placeholder="Search departments" value="${esc(query)}">
                    <select class="control" id="deptFilter">${opts(["Active", "Inactive"], status, "All statuses")}</select>
                </div>
                <div class="table-wrap">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Department name</th>
                                <th>Code</th>
                                <th>Documents</th>
                                <th>Pending</th>
                                <th>Completed</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${
                                filteredDepts
                                    .map((department) => {
                                        const departmentDocs = docs.filter(
                                            (doc) => doc.department === department.name,
                                        );
                                        return `
                                            <tr>
                                                <td><button class="text-btn" onclick="viewDeptDocs('${esc(department.name)}')">${esc(department.name)}</button></td>
                                                <td>${esc(department.code)}</td>
                                                <td><button class="text-btn" onclick="viewDeptDocs('${esc(department.name)}')">${departmentDocs.length}</button></td>
                                                <td>${departmentDocs.filter((doc) => doc.status === "Pending").length}</td>
                                                <td>${departmentDocs.filter((doc) => doc.status === "Completed").length}</td>
                                                <td>${
                                                    department.active
                                                        ? badge("Active")
                                                        : badge("Inactive")
                                                }</td>
                                                <td>
                                                    <button class="text-btn" onclick="deptModal('${esc(
                                                        department.code,
                                                    )}')">Edit</button>
                                                    <button class="text-btn" onclick="toggleDept('${esc(
                                                        department.code,
                                                    )}')">${department.active ? "Disable" : "Enable"}</button>
                                                </td>
                                            </tr>`;
                                    })
                                    .join("") ||
                                '<tr><td colspan="7" class="empty-state">No departments match these filters.</td></tr>'
                            }
                        </tbody>
                    </table>
                </div>
            </div>`
        );
    }

    function detail() {
        const returnPage = ["dashboard", "tracking", "release"].includes(detailsReturnPage)
            ? detailsReturnPage
            : "records";
        const returnLabel =
            returnPage === "dashboard"
                ? "dashboard"
                : returnPage === "tracking"
                  ? "document tracking"
                  : returnPage === "release"
                    ? "completed document"
                    : "records";
        const backButton = `<button class="btn" onclick="go('${returnPage}')">← Back to ${returnLabel}</button>`;
        const doc = docs.find((item) => item.id === selectedId);

        if (!doc) {
            return header(
                "Document not found",
                "The selected record is no longer available.",
                backButton,
            );
        }

        const details = [
            ["Sender / Client", doc.sender],
            ["Department", doc.department],
            ["Priority", doc.priority],
            ["Received by SDO staff", doc.receivedBy],
            ["Date received", formatDate(doc.dateReceived)],
            ["Time received", doc.timeReceived],
            ["Date signed", doc.dateSigned ? formatDate(doc.dateSigned) : "—"],
            ["Time signed", doc.timeSigned || "—"],
            ["Date out", doc.dateOut ? formatDate(doc.dateOut) : "—"],
            ["Time out", doc.timeOut || "—"],
            ["Received by", doc.receivedByRelease || "—"],
            ["Released by", doc.releasedBy || "—"],
            ["Category", doc.category || "—"],
        ];

        return (
            header(
                ...pageMeta.details,
                `${backButton}
                <button class="btn" onclick="window.print()">Print</button>
                <button class="btn btn-primary" onclick="editDoc('${doc.id}')">Edit document</button>`,
            ) +
            `<div class="two-column">
                <div class="card">
                    <div class="card-head">
                        <div>
                            <h2>${esc(doc.id)}</h2>
                            <div class="card-subtitle">${esc(doc.description)}</div>
                        </div>
                        ${badge(doc.status)}
                    </div>
                    <div class="detail-list">
                        ${details
                            .map(
                                ([label, value]) => `
                                    <div class="detail-item">
                                        <small>${label}</small>
                                        <strong>${esc(value)}</strong>
                                    </div>`,
                            )
                            .join("")}
                    </div>
                    <div class="form-section">
                        <h2>Remarks</h2>
                        <div style="font-size:12px;color:#555">${esc(doc.remarks || "No remarks recorded.")}</div>
                    </div>
                    <div class="form-actions">
                        <button class="btn btn-sm" onclick="statusMenu('${doc.id}')">Update status</button>
                    </div>
                </div>
                <div class="card">
                    <div class="card-head">
                        <div>
                            <h2>Document history</h2>
                            <div class="card-subtitle">Chronological movement timeline</div>
                        </div>
                    </div>
                    <div class="timeline">
                        ${(doc.history || [])
                            .slice()
                            .reverse()
                            .map(
                                (event) => `
                                    <div class="timeline-item">
                                        <strong>${esc(event[0])} · ${esc(event[1])}</strong>
                                        <small>${esc(formatDate(event[3]))} at ${esc(event[4])} · ${esc(event[2])}</small>
                                        <div style="font-size:11px;margin-top:4px">${esc(event[5])}</div>
                                    </div>`,
                            )
                            .join("")}
                    </div>
                </div>
            </div>`
        );
    }

    function filteredAnalyticsDocs() {
        return docs.filter(
            (doc) =>
                (!analyticsFilterState.start || doc.dateReceived >= analyticsFilterState.start) &&
                (!analyticsFilterState.end || doc.dateReceived <= analyticsFilterState.end) &&
                (!analyticsFilterState.department ||
                    doc.department === analyticsFilterState.department) &&
                (!analyticsFilterState.priority || doc.priority === analyticsFilterState.priority) &&
                (!analyticsFilterState.status || doc.status === analyticsFilterState.status),
        );
    }

    function analytics() {
        if ($("#anStart")) {
            analyticsFilterState = {
                start: $("#anStart").value,
                end: $("#anEnd").value,
                department: $("#anDeptFilter").value,
                priority: $("#anPriority").value,
                status: $("#anStatusFilter").value,
            };
        }

        const filteredDocs = filteredAnalyticsDocs();
        const completedDocs = filteredDocs.filter(
            (doc) => doc.dateOut || doc.status === "Completed",
        );
        const averageDays = completedDocs.length
            ? (
                  completedDocs.reduce(
                      (total, doc) =>
                          total +
                          Math.max(
                              0,
                              (new Date(doc.dateOut || doc.dateReceived) -
                                  new Date(doc.dateReceived)) /
                                  864e5,
                          ),
                      0,
                  ) / completedDocs.length
              ).toFixed(1)
            : "—";

        if (window.Chart) {
            ["anDaily", "anDept", "anPri", "anStatusChart"].forEach((id) =>
                Chart.getChart(id)?.destroy(),
            );
        }

        return (
            header(...pageMeta.analytics) +
            `<div class="toolbar card" style="padding:10px;margin-bottom:14px">
                <div class="filters">
                    <input type="date" class="control" id="anStart" value="${analyticsFilterState.start}">
                    <input type="date" class="control" id="anEnd" value="${analyticsFilterState.end}">
                    <select class="control" id="anDeptFilter">
                        ${opts(
                            [...new Set(docs.map((doc) => doc.department))],
                            analyticsFilterState.department,
                            "All departments",
                        )}
                    </select>
                    <select class="control" id="anPriority">
                        ${opts(["Urgent", "High", "Normal", "Low"], analyticsFilterState.priority, "All priorities")}
                    </select>
                    <select class="control" id="anStatusFilter">
                        ${opts(
                            ["Pending", "Processing", "Completed", "Released"],
                            analyticsFilterState.status,
                            "All statuses",
                        )}
                    </select>
                </div>
                <button class="btn btn-sm" onclick="render()">Apply filters</button>
            </div>
            <div class="stats-grid">
                ${statCard("total", statCategories.total.label, filteredDocs.length, "▤", "All records")}
                ${statCard("released", statCategories.released.label, filteredDocs.filter((doc) => doc.status === "Released").length, "↗", "Handed over")}
                ${metricCard("Avg. Processing", `${averageDays} days`, "◷")}
                ${statCard("overdue", statCategories.overdue.label, filteredDocs.filter(statCategories.overdue.matches).length, "!", "Over 3 days open")}
            </div>
            <div class="dashboard-grid">
                <div class="card">
                    <div class="card-head"><h2>Daily Document Volume</h2></div>
                    <div class="chart-box"><canvas id="anDaily"></canvas></div>
                </div>
                <div class="card">
                    <div class="card-head"><h2>Department Processing Comparison</h2></div>
                    <div class="chart-box"><canvas id="anDept"></canvas></div>
                </div>
            </div>
            <div class="split-charts">
                <div class="card">
                    <div class="card-head"><h2>Priority Analytics</h2></div>
                    <div class="chart-box short"><canvas id="anPri"></canvas></div>
                </div>
                <div class="card">
                    <div class="card-head"><h2>Status Analytics</h2></div>
                    <div class="chart-box short"><canvas id="anStatusChart"></canvas></div>
                </div>
            </div>`
        );
    }

    function reports() {
        return (
            header(...pageMeta.reports, '<button class="btn" onclick="window.print()">Print report</button>') +
            `<div class="two-column">
                <div class="card">
                    <div class="card-head">
                        <div>
                            <h2>Report parameters</h2>
                            <div class="card-subtitle">Choose report type and filters.</div>
                        </div>
                    </div>
                    <div class="form-grid" style="grid-template-columns:1fr 1fr">
                        <div class="field span-2">
                            <label>Report type</label>
                            <select class="control" style="width:100%" id="reportType">
                                ${opts(
                                    [
                                        "Daily Document Report",
                                        "Weekly Document Report",
                                        "Monthly Document Report",
                                        "Yearly Document Report",
                                        "Department Report",
                                        "Important Document Report",
                                        "Pending Document Report",
                                        "Released Document Report",
                                    ],
                                    "Monthly Document Report",
                                )}
                            </select>
                        </div>
                        ${field("Start date", "reportFrom", "", "date")}
                        ${field("End date", "reportTo", "", "date")}
                        <div class="field">
                            <label>Department</label>
                            <select class="control" style="width:100%" id="reportDept">
                                ${opts([...new Set(docs.map((doc) => doc.department))], "", "All departments")}
                            </select>
                        </div>
                        <div class="field">
                            <label>Priority</label>
                            <select class="control" style="width:100%" id="reportPri">
                                ${opts(["Urgent", "High", "Normal", "Low"], "", "All priorities")}
                            </select>
                        </div>
                        <div class="field span-2">
                            <label>Status</label>
                            <select class="control" style="width:100%" id="reportStatus">
                                ${opts(["Pending", "Processing", "Completed", "Released"], "", "All statuses")}
                            </select>
                        </div>
                    </div>
                    <div class="form-actions">
                        <button class="btn btn-primary" onclick="generateReport()">Generate preview</button>
                    </div>
                </div>
                <div class="card" id="reportPreview">
                    <div class="empty-state">Set report parameters and generate a preview.</div>
                </div>
            </div>`
        );
    }

    function render() {
        const root = $("#pageRoot");
        const pages = {
            dashboard,
            records,
            receive,
            release,
            tracking,
            departments,
            analytics,
            reports,
            details: detail,
        };

        root.innerHTML = pages[page]();
        bindPage();

        if (page === "dashboard") {
            chartsDashboard();
        }

        if (page === "analytics") {
            chartsAnalytics();
        }
    }

    function bindPage() {
        if (page === "records") {
            $("#recordSearch")?.addEventListener("input", () => {
                pageNum = 1;
                debounce(() => render());
            });

            ["filterDept", "filterPri", "filterFrom", "filterTo"].forEach(
                (id) => {
                    $(`#${id}`)?.addEventListener("input", () => {
                        pageNum = 1;
                        render();
                    });
                },
            );

            $("#filterCategory")?.addEventListener("change", (event) => {
                recordFilterKey = event.target.value;
                pageNum = 1;
                render();
            });

            $$("[data-sort]").forEach((heading) => {
                heading.onclick = () => {
                    sort = {
                        key: heading.dataset.sort,
                        dir: sort.key === heading.dataset.sort ? -sort.dir : 1,
                    };
                    render();
                };
            });
        }

        if (page === "receive") {
            $("#receiveForm").onsubmit = (event) => {
                event.preventDefault();
                const summary = `
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 16px">
                        <div colspan="2" style="grid-column: 1 / -1; font-weight: 700; color: var(--maroon); margin-bottom: 4px;">Document Information</div>
                        <div><strong>Control Number:</strong></div><div>${$("#f_id").value}</div>
                        <div><strong>Description:</strong></div><div>${$("#f_desc").value}</div>
                        <div><strong>Sender:</strong></div><div>${$("#f_sender").value}</div>
                        <div><strong>Category:</strong></div><div>${$("#f_category").value}</div>
                        <div><strong>Priority:</strong></div><div>${$("#f_priority").value}</div>
                        <div colspan="2" style="grid-column: 1 / -1; font-weight: 700; color: var(--maroon); margin: 12px 0 4px;">Receiving Information</div>
                        <div><strong>Department:</strong></div><div>${$("#f_department").value}</div>
                        <div><strong>Received By:</strong></div><div>${$("#f_received").value}</div>
                        <div><strong>Date Received:</strong></div><div>${$("#f_date").value}</div>
                        <div><strong>Time Received:</strong></div><div>${$("#f_time").value}</div>
                        <div><strong>Date Signed:</strong></div><div>${$("#f_signed").value || "-"}</div>
                        <div><strong>Time Signed:</strong></div><div>${$("#f_signedtime").value || "-"}</div>
                        ${$("#f_outdate") ? `
                        <div colspan="2" style="grid-column: 1 / -1; font-weight: 700; color: var(--maroon); margin: 12px 0 4px;">Release Information</div>
                        <div><strong>Date Out:</strong></div><div>${$("#f_outdate").value || "-"}</div>
                        <div><strong>Time Out:</strong></div><div>${$("#f_outtime").value || "-"}</div>
                        <div><strong>Received By:</strong></div><div>${$("#f_releaseby").value || "-"}</div>
                        <div><strong>Released By:</strong></div><div>${$("#f_releasedby").value || "-"}</div>` : ""}
                        <div colspan="2" style="grid-column: 1 / -1; font-weight: 700; color: var(--maroon); margin: 12px 0 4px;">Additional Information</div>
                        <div><strong>Status:</strong></div><div>${$("#f_status").value}</div>
                    </div>
                `;
                confirmModal(
                    selectedId ? "Save changes" : "Save document",
                    `<p>${selectedId ? "Update this browser demo record?" : "Add this document to the browser demo records?"}</p>
                    <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e0e0e0;">
                    <div style="margin-top:16px;padding:16px;background:#f8f5f6;border:1px solid #e8d8da;border-radius:6px;font-size:13px;color:#333">
                        ${summary}
                    </div>`,
                    () => saveReceived(),
                );
            };
        }

        if (page === "release") {
            $("#releaseForm").onsubmit = (event) => {
                event.preventDefault();
                const summary = `
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 16px">
                        <div><strong>Document:</strong></div><div>${$("#releaseDoc").value}</div>
                        <div><strong>Date Released:</strong></div><div>${$("#r_date").value}</div>
                        <div><strong>Time Released:</strong></div><div>${$("#r_time").value}</div>
                        <div><strong>Received By:</strong></div><div>${$("#r_received").value}</div>
                        <div><strong>Released By:</strong></div><div>${$("#r_released").value}</div>
                    </div>
                `;
                confirmModal(
                    "Confirm document release",
                    `<p>This will mark the selected document as released.</p>
                    <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e0e0e0;">
                    <div style="margin-top:16px;padding:16px;background:#f8f5f6;border:1px solid #e8d8da;border-radius:6px;font-size:13px;color:#333">
                        ${summary}
                    </div>`,
                    () => releaseDoc(),
                );
            };
            $("#releaseSearch").oninput = () => {
                const query = $("#releaseSearch").value.toLowerCase();
                $$("#releaseDoc option").forEach((option) => {
                    option.hidden = option.value && !option.text.toLowerCase().includes(query);
                });
            };
        }

        if (page === "tracking") {
            $("#trackSearch").oninput = (event) => {
                trackingQuery = event.target.value;
                render();
            };
            const updateTrackingFilters = () => {
                trackingDepartment = $("#trackDepartment").value;
                trackingStatus = $("#trackStatus").value;
                render();
            };
            $("#trackDepartment").onchange = updateTrackingFilters;
            $("#trackStatus").onchange = updateTrackingFilters;
        }

        if (page === "departments") {
            $("#deptSearch").oninput = () => debounce(() => render());
            $("#deptFilter").onchange = () => render();
        }
    }

    function chartsDashboard() {
        if (!window.Chart) {
            return;
        }

        const colors = ["#800020", "#e5b93f", "#a52a3a", "#6c8499", "#52916f", "#aa7747", "#765587"];
        const baseOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        boxWidth: 9,
                        usePointStyle: true,
                        font: { size: 10 },
                    },
                },
            },
        };
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

        new Chart($("#monthlyChart"), {
            type: "bar",
            data: {
                labels: months,
                datasets: [
                    {
                        label: "Documents",
                        data: months.map((_, index) =>
                            docs.filter(
                                (doc) =>
                                    +doc.dateReceived.slice(5, 7) === index + 1 &&
                                    doc.dateReceived.startsWith($("#monthYear")?.value || "2026"),
                            ).length,
                        ),
                        backgroundColor: "#800020",
                        borderRadius: 3,
                        maxBarThickness: 24,
                    },
                ],
            },
            options: {
                ...baseOptions,
                plugins: { legend: { display: false } },
                onClick: (event, elements) => {
                    if (elements.length > 0) {
                        const index = elements[0].index;
                        const month = String(index + 1).padStart(2, '0');
                        const year = $("#monthYear")?.value || "2026";
                        from = `${year}-${month}-01`;
                        to = `${year}-${month}-31`;
                        page = "records";
                        render();
                    }
                },
                scales: {
                    x: { grid: { display: false }, ticks: { font: { size: 10 } } },
                    y: {
                        beginAtZero: true,
                        ticks: { precision: 0, font: { size: 10 } },
                        grid: { color: "#eee" },
                    },
                },
            },
        });

        const departments = [...new Set(docs.map((doc) => doc.department))];
        new Chart($("#deptChart"), {
            type: "bar",
            data: {
                labels: departments,
                datasets: [
                    {
                        label: "Documents",
                        data: departments.map(
                            (department) =>
                                docs.filter((doc) => doc.department === department).length,
                        ),
                        backgroundColor: "#e5b93f",
                        borderRadius: 3,
                    },
                ],
            },
            options: {
                ...baseOptions,
                indexAxis: "y",
                plugins: { legend: { display: false } },
                onClick: (event, elements) => {
                    if (elements.length > 0) {
                        const index = elements[0].index;
                        department = departments[index];
                        page = "records";
                        render();
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        ticks: { precision: 0, font: { size: 10 } },
                        grid: { color: "#eee" },
                    },
                    y: { grid: { display: false }, ticks: { font: { size: 10 } } },
                },
            },
        });

        [
            ["priorityChart", "priority", ["Urgent", "High", "Normal", "Low"]],
            ["statusChart", "status", ["Pending", "Processing", "Completed", "Released"]],
        ].forEach(([id, key, labels]) => {
            new Chart($(`#${id}`), {
                type: "doughnut",
                data: {
                    labels,
                    datasets: [
                        {
                            data: labels.map(
                                (label) => docs.filter((doc) => doc[key] === label).length,
                            ),
                            backgroundColor: colors,
                            borderWidth: 2,
                            borderColor: "#fff",
                        },
                    ],
                },
                options: {
                    ...baseOptions,
                    cutout: "64%",
                    onClick: (event, elements) => {
                        if (elements.length > 0) {
                            const index = elements[0].index;
                            const value = labels[index];
                            if (key === "priority") {
                                priority = value;
                            } else if (key === "status") {
                                recordFilterKey = value.toLowerCase();
                            }
                            page = "records";
                            render();
                        }
                    },
                },
            });
        });
    }

    function chartsAnalytics() {
        if (!window.Chart) {
            return;
        }

        const filteredDocs = filteredAnalyticsDocs();
        const dates = [...new Set(filteredDocs.map((doc) => doc.dateReceived))].sort();
        const colors = ["#800020", "#e5b93f", "#a52a3a", "#6c8499"];
        const baseOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { display: false } },
                y: { beginAtZero: true, ticks: { precision: 0 } },
            },
        };

        new Chart($("#anDaily"), {
            type: "bar",
            data: {
                labels: dates.map(formatDate),
                datasets: [
                    {
                        data: dates.map(
                            (date) => filteredDocs.filter((doc) => doc.dateReceived === date).length,
                        ),
                        backgroundColor: "#800020",
                    },
                ],
            },
            options: {
                ...baseOptions,
                onClick: (event, elements) => {
                    if (elements.length > 0) {
                        const index = elements[0].index;
                        from = dates[index];
                        to = dates[index];
                        page = "records";
                        render();
                    }
                },
            },
        });

        const departments = [...new Set(filteredDocs.map((doc) => doc.department))];
        new Chart($("#anDept"), {
            type: "bar",
            data: {
                labels: departments,
                datasets: [
                    {
                        label: "Completed or released",
                        data: departments.map(
                            (department) =>
                                filteredDocs.filter(
                                    (doc) =>
                                        doc.department === department &&
                                        ["Completed", "Released"].includes(doc.status),
                                ).length,
                        ),
                        backgroundColor: "#e5b93f",
                    },
                    {
                        label: "Open",
                        data: departments.map(
                            (department) =>
                                filteredDocs.filter(
                                    (doc) =>
                                        doc.department === department &&
                                        ["Pending", "Processing"].includes(doc.status),
                                ).length,
                        ),
                        backgroundColor: "#800020",
                    },
                ],
            },
            options: {
                ...baseOptions,
                plugins: { legend: { display: true, position: "bottom" } },
                onClick: (event, elements) => {
                    if (elements.length > 0) {
                        const index = elements[0].index;
                        department = departments[index];
                        page = "records";
                        render();
                    }
                },
            },
        });

        [
            ["anPri", "priority", ["Urgent", "High", "Normal", "Low"]],
            ["anStatusChart", "status", ["Pending", "Processing", "Completed", "Released"]],
        ].forEach(([id, key, labels]) => {
            new Chart($(`#${id}`), {
                type: "doughnut",
                data: {
                    labels,
                    datasets: [
                        {
                            data: labels.map(
                                (label) =>
                                    filteredDocs.filter((doc) => doc[key] === label).length,
                            ),
                            backgroundColor: colors,
                        },
                    ],
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { position: "bottom" } },
                    onClick: (event, elements) => {
                        if (elements.length > 0) {
                            const index = elements[0].index;
                            const value = labels[index];
                            if (key === "priority") {
                                priority = value;
                            } else if (key === "status") {
                                recordFilterKey = value.toLowerCase();
                            }
                            page = "records";
                            render();
                        }
                    },
                },
            });
        });
    }

    function toast(message, error = false) {
        const element = document.createElement("div");
        element.className = `toast${error ? " error" : ""}`;
        element.textContent = message;
        $("#toastHost").append(element);
        setTimeout(() => element.remove(), 3200);
    }

    function modal(html) {
        $("#modalCard").innerHTML = html;
        $("#modalLayer").classList.add("open");
        $("#modalLayer").setAttribute("aria-hidden", "false");
    }

    function closeModal() {
        $("#modalLayer").classList.remove("open");
        $("#modalLayer").setAttribute("aria-hidden", "true");
    }

    function confirmModal(title, text, action) {
        modal(`
            <div class="modal-head">
                <h2>${title}</h2>
                <button class="icon-btn" onclick="closeModal()">×</button>
            </div>
            <div class="modal-body">${text}</div>
            <div class="modal-foot">
                <button class="btn" onclick="closeModal()">Cancel</button>
                <button class="btn btn-primary" id="confirmAction">Confirm</button>
            </div>`);
        $("#confirmAction").onclick = () => {
            closeModal();
            action();
        };
    }

    function confirmClearForm() {
        confirmModal(
            "Clear form",
            "<p>This will clear all fields in the form. Are you sure?</p>",
            () => {
                $("#receiveForm").reset();
                toast("Form cleared");
            },
        );
    }

    function saveReceived() {
        const doc = {
            id: $("#f_id").value,
            dateReceived: $("#f_date").value,
            timeReceived: $("#f_time").value,
            description: $("#f_desc").value,
            sender: $("#f_sender").value,
            category: $("#f_category").value,
            priority: $("#f_priority").value,
            receivedBy: $("#f_received").value,
            department: $("#f_department").value,
            dateSigned: $("#f_signed").value,
            timeSigned: $("#f_signedtime").value,
            dateOut: $("#f_outdate")?.value || "",
            timeOut: $("#f_outtime")?.value || "",
            receivedByRelease: $("#f_releaseby")?.value || "",
            releasedBy: $("#f_releasedby")?.value || "",
            status: $("#f_status").value,
            remarks: $("#f_remarks").value,
            history: [
                [
                    "Document Received",
                    "SDO",
                    $("#f_received").value,
                    $("#f_date").value,
                    $("#f_time").value,
                    "Registered at receiving desk",
                ],
            ],
        };

        if (selectedId) {
            const oldIndex = docs.findIndex((item) => item.id === selectedId);
            doc.history = docs[oldIndex].history;
            docs[oldIndex] = doc;
            selectedId = null;
        } else {
            docs.unshift(doc);
        }

        save();
        toast("Document saved successfully");
        go("records");
    }

    function releaseDoc() {
        const id = $("#releaseDoc").value.split(" — ")[0];
        const doc = docs.find((item) => item.id === id);

        if (!doc || doc.status !== "Completed") {
            return toast("Only completed documents can be released.", true);
        }

        doc.status = "Released";
        doc.dateOut = $("#r_date").value;
        doc.timeOut = $("#r_time").value;
        doc.receivedByRelease = $("#r_received").value;
        doc.releasedBy = $("#r_released").value;
        doc.remarks = $("#r_remarks").value || doc.remarks;
        doc.history.push([
            "Released",
            "SDO",
            doc.releasedBy,
            doc.dateOut,
            doc.timeOut,
            `Released to ${doc.receivedByRelease}`,
        ]);

        save();
        toast("Document released successfully");
        render();
    }

    function go(nextPage, categoryKey = null) {
        selectedId = null;
        page = nextPage;
        const requestedCategory = categoryKey || "total";
        recordFilterKey =
            nextPage === "records" &&
            Object.prototype.hasOwnProperty.call(statCategories, requestedCategory)
                ? requestedCategory
                : null;
        pageNum = 1;
        $$(".nav-item").forEach((item) => {
            item.classList.toggle("active", item.dataset.page === nextPage);
        });
        render();
        window.scrollTo(0, 0);
    }

    function details(id) {
        detailsReturnPage = ["dashboard", "tracking", "release"].includes(page) ? page : "records";
        selectedId = id;
        page = "details";
        render();
    }

    function viewDeptDocs(departmentName) {
        department = departmentName;
        priority = "";
        from = "";
        to = "";
        go("records", "total");
    }

    function editDoc(id) {
        selectedId = id;
        page = "receive";
        render();
    }

    function setPage(number) {
        pageNum = number;
        render();
    }

    function clearFilters() {
        recordFilterKey = "total";
        department = "";
        priority = "";
        from = "";
        to = "";
        pageNum = 1;

        ["recordSearch", "filterDept", "filterPri", "filterFrom", "filterTo"].forEach(
            (id) => {
                const control = $(`#${id}`);

                if (control) {
                    control.value = "";
                }
            },
        );

        render();
    }

    function selectRelease(id) {
        selectedId = id;
        render();
    }

    function statusMenu(id) {
        const doc = docs.find((item) => item.id === id);

        modal(`
            <div class="modal-head">
                <h2>Update document status</h2>
                <button class="icon-btn" onclick="closeModal()">×</button>
            </div>
            <div class="modal-body">
                <p style="margin-bottom:16px;padding:12px;background:#f8f5f6;border-radius:6px;font-size:13px">
                    <strong>${esc(doc.id)}</strong><br>
                    ${esc(doc.description)}
                </p>
                <label style="display:block;font-size:12px;margin-bottom:6px;font-weight:600">New status</label>
                <select id="newStatus" class="control" style="width:100%">
                    ${opts(["Pending", "Processing", "Completed", "Released"], doc.status)}
                </select>
                <div style="margin-top:12px">
                    <label style="display:block;font-size:12px;margin-bottom:6px;font-weight:600">Update note</label>
                    <input id="statusNote" class="control" style="width:100%" placeholder="Optional note">
                </div>
            </div>
            <div class="modal-foot">
                <button class="btn" onclick="closeModal()">Cancel</button>
                <button class="btn btn-primary" onclick="updateStatus('${id}')">Update status</button>
            </div>`);
    }

    function updateStatus(id) {
        const doc = docs.find((item) => item.id === id);
        const status = $("#newStatus").value;
        const note = $("#statusNote").value || `Status changed to ${status}`;

        doc.status = status;
        doc.history.push([status, doc.department, doc.receivedBy, today(), nowTime(), note]);
        save();
        closeModal();
        toast("Document status updated");
        render();
    }

    function deptModal(code = "") {
        deptEditing = depts.find((department) => department.code === code) || null;
        const department = deptEditing || { name: "", code: "", active: true };

        modal(`
            <div class="modal-head">
                <h2>${deptEditing ? "Edit" : "Add"} department</h2>
                <button class="icon-btn" onclick="closeModal()">×</button>
            </div>
            <div class="modal-body">
                <div class="field">
                    <label style="display:block;font-size:12px;margin-bottom:6px;font-weight:600">Department name <em style="color:#b54747">*</em></label>
                    <input id="deptName" class="control" style="width:100%" value="${esc(
                        department.name,
                    )}" required>
                </div>
                <div class="field" style="margin-top:16px">
                    <label style="display:block;font-size:12px;margin-bottom:6px;font-weight:600">Department code <em style="color:#b54747">*</em></label>
                    <input id="deptCode" class="control" style="width:100%" value="${esc(
                        department.code,
                    )}" required>
                </div>
            </div>
            <div class="modal-foot">
                <button class="btn" onclick="closeModal()">Cancel</button>
                <button class="btn btn-primary" onclick="confirmDeptSave()">Save department</button>
            </div>`);
    }

    function confirmDeptSave() {
        const name = $("#deptName").value.trim();
        const code = $("#deptCode").value.trim().toUpperCase();

        if (!name || !code) {
            return toast("Complete both department fields.", true);
        }

        const summary = `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 16px">
                <div><strong>Department Name:</strong></div><div>${name}</div>
                <div><strong>Department Code:</strong></div><div>${code}</div>
            </div>
        `;
        closeModal();
        confirmModal(
            deptEditing ? "Update department" : "Add department",
            `<p>${deptEditing ? "Update this department?" : "Add this department?"}</p>
            <hr style="margin: 16px 0; border: 0; border-top: 1px solid #e0e0e0;">
            <div style="margin-top:16px;padding:16px;background:#f8f5f6;border:1px solid #e8d8da;border-radius:6px;font-size:13px;color:#333">
                ${summary}
            </div>`,
            () => saveDept(),
        );
    }

    function saveDept() {
        const name = $("#deptName").value.trim();
        const code = $("#deptCode").value.trim().toUpperCase();

        if (!name || !code) {
            return toast("Complete both department fields.", true);
        }

        if (depts.some((department) => department.code === code && department !== deptEditing)) {
            return toast("That department code is already in use.", true);
        }

        if (deptEditing) {
            deptEditing.name = name;
            deptEditing.code = code;
        } else {
            depts.push({ name, code, active: true });
        }

        save();
        closeModal();
        toast("Department saved");
        render();
    }

    function toggleDept(code) {
        const department = depts.find((item) => item.code === code);
        department.active = !department.active;
        save();
        toast("Department status updated");
        render();
    }

    function exportCSV() {
        const reportTable = page === "reports" ? $("#reportPreview table") : null;
        const rows = reportTable
            ? [
                  ["Control number", "Date", "Description", "Department", "Priority", "Status"],
                  ...Array.from(reportTable.querySelectorAll("tbody tr"))
                      .filter((row) => !row.querySelector("[colspan]"))
                      .map((row) => Array.from(row.cells).map((cell) => cell.textContent.trim())),
              ]
            : [
                  [
                      "Control Number",
                      "Date Received",
                      "Time Received",
                      "Document Description",
                      "Sender / Client Name",
                      "Department",
                      "Priority",
                      "Status",
                      "Received By",
                      "Date Out",
                  ],
                  ...docs.map((doc) => [
                      doc.id,
                      formatDate(doc.dateReceived),
                      doc.timeReceived,
                      doc.description,
                      doc.sender,
                      doc.department,
                      doc.priority,
                      doc.status,
                      doc.receivedBy,
                      doc.dateOut ? formatDate(doc.dateOut) : "",
                  ]),
              ];
        const csv = rows
            .map((row) =>
                row.map((value) => `"${String(value || "").replaceAll('"', '""')}"`).join(","),
            )
            .join("\r\n");
        const link = document.createElement("a");

        link.href = URL.createObjectURL(
            new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }),
        );
        link.download =
            page === "reports" && reportTable ? "document-report.csv" : "document-records.csv";
        link.click();
        URL.revokeObjectURL(link.href);
        toast("CSV exported");
    }

    function generateReport() {
        let reportDocs = docs.filter(
            (doc) =>
                (!$("#reportFrom").value || doc.dateReceived >= $("#reportFrom").value) &&
                (!$("#reportTo").value || doc.dateReceived <= $("#reportTo").value) &&
                (!$("#reportDept").value || doc.department === $("#reportDept").value) &&
                (!$("#reportPri").value || doc.priority === $("#reportPri").value) &&
                (!$("#reportStatus").value || doc.status === $("#reportStatus").value),
        );
        const type = $("#reportType").value;

        if (type === "Important Document Report") {
            reportDocs = reportDocs.filter((doc) => ["Urgent", "High"].includes(doc.priority));
        }

        if (type === "Pending Document Report") {
            reportDocs = reportDocs.filter((doc) => doc.status === "Pending");
        }

        if (type === "Released Document Report") {
            reportDocs = reportDocs.filter((doc) => doc.status === "Released");
        }

        const generatedAt = new Date();
        $("#reportPreview").innerHTML = `
            <div class="card-head">
                <div>
                    <h2>UPHSD · ${esc(type)}</h2>
                    <div class="card-subtitle">Generated ${formatDate(today())} ${nowTime(generatedAt)} · ${
                        reportDocs.length
                    } records</div>
                </div>
                <button class="btn btn-sm" onclick="exportCSV()">Export CSV</button>
            </div>
            <div class="table-wrap">
                <table class="activity-table">
                    <thead>
                        <tr>
                            <th>Control number</th>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Department</th>
                            <th>Priority</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${
                            reportDocs
                                .map(
                                    (doc) => `
                                        <tr>
                                            <td>${esc(doc.id)}</td>
                                            <td>${esc(formatDate(doc.dateReceived))}</td>
                                            <td>${esc(doc.description)}</td>
                                            <td>${esc(doc.department)}</td>
                                            <td>${esc(doc.priority)}</td>
                                            <td>${esc(doc.status)}</td>
                                        </tr>`,
                                )
                                .join("") ||
                            '<tr><td colspan="6" class="empty-state">No records in this report.</td></tr>'
                        }
                    </tbody>
                </table>
            </div>`;
    }

    $("#pageRoot").addEventListener("click", (event) => {
        const card = event.target.closest("[data-stat-filter]");

        if (card && (page === "dashboard" || page === "analytics")) {
            department = "";
            priority = "";
            from = "";
            to = "";
            analyticsFilterState = { start: "", end: "", department: "", priority: "", status: "" };
            go("records", card.dataset.statFilter);
        }
    });

    $("#navigation").addEventListener("click", (event) => {
        const button = event.target.closest("[data-page]");

        if (!button) {
            return;
        }

        go(button.dataset.page);
    });

    $("#navigation").addEventListener("click", () => {
        document.body.classList.remove("mobile-open");
    });

    $("#sidebarToggle").onclick = () => document.body.classList.toggle("collapsed");
    $("#mobileMenu").onclick = () => document.body.classList.toggle("mobile-open");
    $("#modalLayer").addEventListener("click", (event) => {
        if (event.target.id === "modalLayer") {
            closeModal();
        }
    });
    $("#globalSearch").addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            const query = event.target.value;
            go("records");
            setTimeout(() => {
                const search = $("#recordSearch");

                if (search) {
                    search.value = query;
                    search.dispatchEvent(new Event("input"));
                }
            }, 0);
        }
    });
    $("#pageRoot").addEventListener("change", (event) => {
        if (event.target.id !== "monthYear" || !window.Chart) {
            return;
        }

        const chart = Chart.getChart("monthlyChart");

        if (!chart) {
            return;
        }

        chart.data.datasets[0].data = [
            "01",
            "02",
            "03",
            "04",
            "05",
            "06",
            "07",
            "08",
            "09",
            "10",
            "11",
            "12",
        ].map((month) =>
            docs.filter((doc) => doc.dateReceived.startsWith(`${event.target.value}-${month}`)).length,
        );
        chart.update();
    });

    const updateClock = () => {
        const now = new Date();
        $("#dateNow").textContent = formatDate(today());
        $("#timeNow").textContent = nowTime(now);
    };

    updateClock();
    window.setInterval(updateClock, 1000);
    $("#profileButton").onclick = () =>
        toast("Signed in as J. Dela Cruz · Demo administrator");

    Object.assign(window, {
        go,
        details,
        editDoc,
        viewDeptDocs,
        setPage,
        clearFilters,
        closeModal,
        toast,
        exportCSV,
        statusMenu,
        updateStatus,
        deptModal,
        saveDept,
        toggleDept,
        selectRelease,
        confirmClearForm,
        generateReport,
        render,
    });

    render();
})();
