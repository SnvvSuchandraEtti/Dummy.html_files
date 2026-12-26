// Demo Dispatch — offline replacement for the NewsAPI tutorial exercise.
// The original hardcoded NewsAPI key was removed for security.
// To use live headlines safely, call NewsAPI from a backend server proxy
// reading NEWS_API_KEY from `.env` (see `.env.example`).

const DEMO_ARTICLES = [
    {
        id: "art-1",
        category: "tech",
        title: "Browser Support for Native Dialog & Popover APIs Simplifies UI Code",
        source: "Demo Wire · Tech Desk",
        publishedAt: "2026-02-12",
        summary: "Front-end learners are replacing fragile custom modal overlays with semantic HTML <dialog> elements, Escape-key handling, and built-in focus management.",
        body: "Native HTML <dialog> reduces boilerplate JavaScript by providing top-layer stacking, backdrop styling via ::backdrop, and Escape dismissal out of the box. In this demo app, clicking any headline opens a native <dialog> element populated safely with textContent instead of raw innerHTML.",
        accent: "#1D4ED8",
        badge: "WEB PLATFORM"
    },
    {
        id: "art-2",
        category: "tech",
        title: "Why Client-Side Bundles Should Never Hold Private API Keys",
        source: "Demo Wire · Security Notes",
        publishedAt: "2026-02-09",
        summary: "Static sites ship all JavaScript directly to visitors. Moving authenticated requests behind a thin serverless proxy prevents credential leaks and quota abuse.",
        body: "Any string hardcoded in browser JavaScript can be copied from DevTools or public git history. Store API keys in server-side environment variables, return only the filtered JSON your UI needs, and commit an .env.example template instead of .env.",
        accent: "#0F766E",
        badge: "SECURITY"
    },
    {
        id: "art-3",
        category: "finance",
        title: "Sample Study: Monthly Budgeting With Three Simple Expense Buckets",
        source: "Demo Wire · Personal Finance",
        publishedAt: "2026-02-07",
        summary: "Splitting fixed needs, flexible spending, and emergency savings helps students track textbooks, transit, and laptop repairs without complex spreadsheets.",
        body: "This fictional tutorial example compares zero-based lists against a three-bucket view. Using clear categories reduces tracking friction and makes monthly adjustments easier to audit in plain local tools.",
        accent: "#B45309",
        badge: "DEMO GUIDE"
    },
    {
        id: "art-4",
        category: "science",
        title: "Grid-Scale Battery Storage Test Focuses on Evening Peak Balancing",
        source: "Demo Wire · Energy Lab",
        publishedAt: "2026-02-04",
        summary: "A fictionalized demo brief illustrating how daytime solar surplus can be shifted into evening demand windows using modular battery racks.",
        body: "Utility engineers evaluate charge-discharge efficiency, thermal limits, and cycle life across seasonal loads. Storing midday generation helps smooth short evening ramps without starting backup turbines immediately.",
        accent: "#15803D",
        badge: "ENERGY DEMO"
    },
    {
        id: "art-5",
        category: "science",
        title: "Citizen Stargazers Map Urban Sky Brightness With Phone Sensors",
        source: "Demo Wire · Astronomy Club",
        publishedAt: "2026-02-01",
        summary: "Local campus clubs demonstrate how shielding outdoor fixtures reduces glare while keeping walkways evenly lit at night.",
        body: "Simple side-by-side sky quality logs allow students to compare unshielded lamps with warm downward-directed LEDs. Even small adjustments reduce upward spill and improve night-sky visibility.",
        accent: "#4338CA",
        badge: "CAMPUS LAB"
    },
    {
        id: "art-6",
        category: "sports",
        title: "Inter-College Mixed Doubles Tournament Adopts Live Scoreboard Cards",
        source: "Demo Wire · Campus Sports",
        publishedAt: "2026-01-29",
        summary: "A static HTML and JavaScript scoreboard prototype replaces handwritten clipboards for weekend badminton and table-tennis brackets.",
        body: "Volunteers update sets using keyboard shortcuts and store match snapshots in localStorage so an accidental browser refresh never clears the bracket.",
        accent: "#BE123C",
        badge: "ATHLETICS"
    },
    {
        id: "art-7",
        category: "finance",
        title: "Checklist: Comparing Open-Source Licenses Before Reusing Code",
        source: "Demo Wire · Engineering Ops",
        publishedAt: "2026-01-25",
        summary: "MIT, Apache-2.0, and GPL carry different attribution and redistribution rules. Keeping upstream credits visible protects learners and authors alike.",
        body: "Whenever adapting tutorial code or sample datasets, retain the author attribution, note what changed, and avoid copying proprietary brand logos or real customer data into practice repositories.",
        accent: "#9A3412",
        badge: "OPEN SOURCE"
    },
    {
        id: "art-8",
        category: "sports",
        title: "Morning 5K Pacing Notes: Using Negative Splits for Consistency",
        source: "Demo Wire · Fitness Log",
        publishedAt: "2026-01-22",
        summary: "Starting comfortably in the first two kilometers often beats an all-out opening sprint when building weekend endurance.",
        body: "This placeholder sports article demonstrates card filtering, date formatting, and search highlighting without fetching remote news servers.",
        accent: "#0E7490",
        badge: "TRAINING"
    },
    {
        id: "art-9",
        category: "tech",
        title: "CSS Grid Auto-Fill vs Auto-Fit Explained in One Layout Recipe",
        source: "Demo Wire · Design Systems",
        publishedAt: "2026-01-19",
        summary: "Combining repeat(auto-fit, minmax(260px, 1fr)) lets news card grids adapt cleanly from 375px phones to 1440px monitors without extra media queries.",
        body: "While auto-fill preserves empty tracks to hold column rhythm, auto-fit collapses unused tracks so remaining cards expand across the row. Try resizing this page to watch the grid reflow.",
        accent: "#1D4ED8",
        badge: "CSS LAYOUT"
    }
];

let activeCategory = "all";
let activeQuery = "";

const cardsContainer = document.getElementById("cards-container");
const emptyState = document.getElementById("empty-state");
const feedHeading = document.getElementById("feed-heading");
const resultCount = document.getElementById("result-count");
const searchForm = document.getElementById("search-form");
const searchText = document.getElementById("search-text");
const clearFiltersBtn = document.getElementById("clear-filters");
const brandReset = document.getElementById("brand-reset");
const categoryButtons = Array.from(document.querySelectorAll(".nav-item"));
const dialog = document.getElementById("article-dialog");
const dialogClose = document.getElementById("dialog-close");

function makeArtwork(article) {
    const wrap = document.createElement("div");
    wrap.className = "card-art";
    wrap.style.setProperty("--art-accent", article.accent);

    const badge = document.createElement("span");
    badge.className = "art-badge";
    badge.textContent = article.badge;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 360 120");
    svg.setAttribute("aria-hidden", "true");
    svg.classList.add("art-pattern");

    const grid = [
        { type: "circle", cx: "290", cy: "36", r: "48", opacity: "0.18" },
        { type: "circle", cx: "320", cy: "98", r: "28", opacity: "0.14" },
        { type: "rect", x: "20", y: "88", width: "92", height: "8", rx: "4", opacity: "0.24" },
        { type: "rect", x: "20", y: "72", width: "148", height: "8", rx: "4", opacity: "0.16" }
    ];
    for (const spec of grid) {
        const el = document.createElementNS(svgNS, spec.type);
        for (const [k, v] of Object.entries(spec)) {
            if (k !== "type") el.setAttribute(k, v);
        }
        el.setAttribute("fill", "#FFFFFF");
        svg.appendChild(el);
    }

    wrap.appendChild(svg);
    wrap.appendChild(badge);
    return wrap;
}

function formatDate(isoDate) {
    const d = new Date(`${isoDate}T00:00:00`);
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

function getFilteredArticles() {
    const q = activeQuery.trim().toLowerCase();
    return DEMO_ARTICLES.filter((article) => {
        const matchesCat = activeCategory === "all" || article.category === activeCategory;
        if (!matchesCat) return false;
        if (!q) return true;
        return (
            article.title.toLowerCase().includes(q) ||
            article.summary.toLowerCase().includes(q) ||
            article.category.toLowerCase().includes(q) ||
            article.badge.toLowerCase().includes(q)
        );
    });
}

function openArticle(article) {
    document.getElementById("dialog-cat").textContent = `${article.category.toUpperCase()} · ${article.badge}`;
    document.getElementById("dialog-title").textContent = article.title;
    document.getElementById("dialog-source").textContent = `${article.source} · ${formatDate(article.publishedAt)}`;
    document.getElementById("dialog-text").textContent = article.body;

    const artSlot = document.getElementById("dialog-art");
    artSlot.innerHTML = "";
    artSlot.appendChild(makeArtwork(article));

    if (typeof dialog.showModal === "function") {
        dialog.showModal();
    }
}

function renderArticles() {
    const items = getFilteredArticles();
    cardsContainer.innerHTML = "";

    const catLabel = activeCategory === "all" ? "All Demo Headlines" : `${activeCategory[0].toUpperCase()}${activeCategory.slice(1)} (Demo)`;
    feedHeading.textContent = activeQuery.trim() ? `Search: "${activeQuery.trim()}"` : catLabel;
    resultCount.textContent = `${items.length} of ${DEMO_ARTICLES.length} local demo articles`;

    emptyState.hidden = items.length > 0;
    cardsContainer.hidden = items.length === 0;

    for (const article of items) {
        const card = document.createElement("article");
        card.className = "card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `Read demo article: ${article.title}`);

        const content = document.createElement("div");
        content.className = "card-content";

        const meta = document.createElement("p");
        meta.className = "news-source";
        meta.textContent = `${article.source} · ${formatDate(article.publishedAt)}`;

        const title = document.createElement("h2");
        title.className = "news-title";
        title.textContent = article.title;

        const desc = document.createElement("p");
        desc.className = "news-desc";
        desc.textContent = article.summary;

        content.append(meta, title, desc);
        card.append(makeArtwork(article), content);

        card.addEventListener("click", () => openArticle(article));
        card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openArticle(article);
            }
        });

        cardsContainer.appendChild(card);
    }
}

function setCategory(cat) {
    activeCategory = cat;
    for (const btn of categoryButtons) {
        btn.classList.toggle("active", btn.dataset.category === cat);
    }
    renderArticles();
}

for (const btn of categoryButtons) {
    btn.addEventListener("click", () => setCategory(btn.dataset.category));
}

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    activeQuery = searchText.value;
    renderArticles();
});

searchText.addEventListener("input", () => {
    activeQuery = searchText.value;
    renderArticles();
});

function resetAll() {
    searchText.value = "";
    activeQuery = "";
    setCategory("all");
}

clearFiltersBtn.addEventListener("click", resetAll);
brandReset.addEventListener("click", resetAll);
dialogClose.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
});

renderArticles();
