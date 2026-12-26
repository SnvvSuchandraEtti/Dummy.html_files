const LESSONS = [
  // CSS Track (1-12)
  { id: "css-1", track: "css", num: "01", title: "Introduction to CSS", desc: "Inline, internal, and external stylesheets plus cascade order.", href: "learncss/1.%20introduction/index.html", badge: "Updated" },
  { id: "css-2", track: "css", num: "02", title: "Selectors & Specificity", desc: "Type, class, ID, combinators, and interactive specificity scoring.", href: "learncss/2.%20selectors%20and%20specificity/index.html", badge: "New" },
  { id: "css-3", track: "css", num: "03", title: "Colors, Units & Typography", desc: "Hex/HSL colors, px vs rem vs em, clamp(), and readable measure.", href: "learncss/3.%20colors%20units%20and%20typography/index.html", badge: "New" },
  { id: "css-4", track: "css", num: "04", title: "The Box Model", desc: "Live margin, border, padding, and box-sizing visualizer.", href: "learncss/4.%20box%20model/index.html", badge: "New" },
  { id: "css-5", track: "css", num: "05", title: "Display & Positioning", desc: "Block, inline, inline-block, relative, absolute, and sticky demos.", href: "learncss/5.%20display%20and%20positioning/index.html", badge: "New" },
  { id: "css-6", track: "css", num: "06", title: "Backgrounds, Borders & Shadows", desc: "Layered fills, border-radius, subtle shadows, and outlines.", href: "learncss/6.%20backgrounds%20borders%20and%20shadows/index.html", badge: "New" },
  { id: "css-7", track: "css", num: "07", title: "Pseudo-Classes & Pseudo-Elements", desc: "Hover, focus-visible, nth-child, ::before, and ::after states.", href: "learncss/7.%20pseudo%20classes%20and%20elements/index.html", badge: "New" },
  { id: "css-8", track: "css", num: "08", title: "CSS Variables & Media Queries", desc: "Custom properties, theming tokens, and responsive breakpoints.", href: "learncss/8.%20variables%20and%20media%20queries/index.html", badge: "New" },
  { id: "css-9", track: "css", num: "09", title: "CSS Grid & Transitions", desc: "Auto-fit tracks, fr units, grid-template-areas, and motion.", href: "learncss/9.%20grid%20and%20transitions/index.html", badge: "New" },
  { id: "css-10", track: "css", num: "10", title: "Mini Project: Signup Form", desc: "Demo-only signup page with live validation and no credential storage.", href: "learncss/10.%20mini%20project%20signup/index.html", badge: "Demo" },
  { id: "css-11", track: "css", num: "11", title: "Flexbox Playground", desc: "Interactive direction, wrap, justify, align, and gap controls.", href: "learncss/11.%20flexbox/index.html", badge: "Updated" },
  { id: "css-12", track: "css", num: "12", title: "Flex Landing Page: Northstar Flow", desc: "Rebuilt responsive landing page using an original practice brand.", href: "learncss/12.%20flex%20complete%20landing%20page/index.html", badge: "Rebuilt" },

  // JS Track (1-18)
  { id: "js-1", track: "js", num: "01", title: "Introduction to JavaScript", desc: "Variables, let vs const, and printing to the console.", href: "learnjs/1.%20Introduction%20To%20Javascript/index.html", badge: "Interactive" },
  { id: "js-2", track: "js", num: "02", title: "Data Types", desc: "Primitives, typeof checks, and explicit type conversion.", href: "learnjs/2.%20Data%20Types/index.html", badge: "Interactive" },
  { id: "js-3", track: "js", num: "03", title: "Operators", desc: "Arithmetic, assignment, strict equality, and logical checks.", href: "learnjs/3.%20Operators/index.html", badge: "Interactive" },
  { id: "js-4", track: "js", num: "04", title: "Conditional Statements", desc: "if / else if / else branching and ternary expressions.", href: "learnjs/4.%20Conditional%20Statements/index.html", badge: "Interactive" },
  { id: "js-5", track: "js", num: "05", title: "Switch Statement", desc: "Multi-branch matching, break discipline, and default cases.", href: "learnjs/5.%20Switch%20statement/index.html", badge: "Interactive" },
  { id: "js-6", track: "js", num: "06", title: "Loops", desc: "for, while, do...while, for...of, break, and continue.", href: "learnjs/6.%20Loops/index.html", badge: "Interactive" },
  { id: "js-7", track: "js", num: "07", title: "Arrays", desc: "Indexing, mutating vs non-mutating methods, sorting, and slicing.", href: "learnjs/7.%20Arrays/index.html", badge: "Interactive" },
  { id: "js-8", track: "js", num: "08", title: "Functions Basics", desc: "Declarations, expressions, parameters, return values, and nesting.", href: "learnjs/8.%20Functions%20Basics/index.html", badge: "Interactive" },
  { id: "js-9", track: "js", num: "09", title: "Functions Advanced", desc: "Arrow functions, callbacks, find, findIndex, and forEach.", href: "learnjs/9.%20Functions%20Advanced/index.html", badge: "Interactive" },
  { id: "js-10", track: "js", num: "10", title: "Callback Hell", desc: "Why deeply nested async callbacks hurt readability.", href: "learnjs/10.%20Callback%20Hell/index.html", badge: "Interactive" },
  { id: "js-11", track: "js", num: "11", title: "Promises & Async/Await", desc: "Chaining then/catch/finally and the pizza promise flow.", href: "learnjs/11.%20Promises/index.html", badge: "Interactive" },
  { id: "js-12", track: "js", num: "12", title: "DOM Manipulation", desc: "Selecting nodes, toggling classes, and creating elements live.", href: "learnjs/12.%20DOM%20Manipulation/index.html", badge: "Interactive" },
  { id: "js-13", track: "js", num: "13", title: "Events", desc: "Click, input, keyboard, and bubbling vs capturing listeners.", href: "learnjs/13.%20Events/index.html", badge: "Interactive" },
  { id: "js-14", track: "js", num: "14", title: "Mini Project: Accordion", desc: "Accessible expandable FAQ panel with keyboard support.", href: "learnjs/14.%20Mini%20Project%20-%20Accordian/index.html", badge: "Interactive" },
  { id: "js-15", track: "js", num: "15", title: "News App (Demo Data)", desc: "Offline headline reader with API key removed and native dialog.", href: "learnjs/15.%20News%20App/index.html", badge: "Secured" },
  { id: "js-16", track: "js", num: "16", title: "Filters & Maps", desc: "Transforming and filtering sample arrays without mutating them.", href: "learnjs/16.%20Filters%20and%20Maps/index.html", badge: "Interactive" },
  { id: "js-17", track: "js", num: "17", title: "ES Modules (import/export)", desc: "Named and default exports running with module imports.", href: "learnjs/17.%20Import,%20export%20in%20modules/index.html", badge: "Interactive" },
  { id: "js-18", track: "js", num: "18", title: "Error Handling", desc: "try, catch, finally, throwing Errors, and safe fallbacks.", href: "learnjs/18.%20Error%20Handling/index.html", badge: "Interactive" },

  // Collections
  { id: "lab-index", track: "labs", num: "52", title: "Lab Experiments Catalog", desc: "Searchable index of all 52 college HTML, JS, and Node.js lab files.", href: "Lab%20Experiments/index.html", badge: "Catalog" },
  { id: "lab-octype", track: "labs", num: "DEMO", title: "Anonymized Directory Grid", desc: "Privacy-cleaned demo replacing legacy college photo URL loop.", href: "Lab%20Experiments/OCTYPE.html", badge: "Cleaned" },
  { id: "mcw-wiki", track: "pages", num: "HTML", title: "Blockchain Wiki Exercise", desc: "Early HTML semantics exercise from mycoolwebsite/.", href: "mycoolwebsite/index.html", badge: "Page" },
  { id: "mcw-school", track: "pages", num: "HTML", title: "School Table & Lists", desc: "Nested lists, colgroup, thead, tbody, and tfoot demo.", href: "mycoolwebsite/school.html", badge: "Page" },
  { id: "mcw-portfolio", track: "pages", num: "IMG", title: "Responsive srcset Images", desc: "Multi-width srcset and sizes image loading experiment.", href: "mycoolwebsite/portfolio.html", badge: "Page" },
  { id: "mcw-contact", track: "pages", num: "FORM", title: "HTML Form Inputs Showcase", desc: "Text, date, email, radio, select, color, and textarea controls.", href: "mycoolwebsite/contactDetails.html", badge: "Page" },
  { id: "mcw-resume", track: "pages", num: "CV", title: "Sample Tutorial Resume", desc: "Classic HTML resume layout (demo contact values, tutorial credited).", href: "mycoolwebsite/resume/index.html", badge: "Page" }
];

const TRACKS = [
  { key: "css", title: "CSS Foundations (12 Lessons)", sub: "Original repo had 1, 10, 11, and empty assets in 12; lessons 2–9 and 12 are now complete." },
  { key: "js", title: "JavaScript Series (18 Lessons)", sub: "Every lesson includes an editable runner capturing console output right in the page." },
  { key: "labs", title: "College Lab Experiments (52 Files)", sub: "Original files preserved, indexed, and privacy-cleaned where real roll numbers appeared." },
  { key: "pages", title: "Starter HTML Pages (mycoolwebsite/)", sub: "Early practice pages preserved with tutorial credit and sanitized demo contact fields." }
];

let activeTrack = "all";
let searchTerm = "";

function renderHub() {
  const container = document.getElementById("tracks-root");
  const emptyEl = document.getElementById("empty-hub");
  const doneSet = window.WebDevGuide.getDoneSet();
  const q = searchTerm.trim().toLowerCase();

  // Progress bar tracks the 30 structured lessons (12 CSS + 18 JS)
  const coreLessons = LESSONS.filter((l) => l.track === "css" || l.track === "js");
  const doneCount = coreLessons.filter((l) => doneSet.has(l.id)).length;
  const pct = coreLessons.length ? Math.round((doneCount / coreLessons.length) * 100) : 0;
  document.getElementById("progress-fill").style.width = `${pct}%`;
  document.getElementById("progress-text").textContent = `${doneCount} / ${coreLessons.length} CSS & JS lessons completed (${pct}%)`;

  container.innerHTML = "";
  let totalShown = 0;

  for (const track of TRACKS) {
    if (activeTrack !== "all" && activeTrack !== track.key) continue;
    const items = LESSONS.filter((l) => {
      if (l.track !== track.key) return false;
      if (!q) return true;
      return l.title.toLowerCase().includes(q) || l.desc.toLowerCase().includes(q) || l.num.toLowerCase().includes(q);
    });
    if (items.length === 0) continue;
    totalShown += items.length;

    const section = document.createElement("section");
    section.className = "track-section";

    const head = document.createElement("div");
    head.className = "track-head";
    const h2 = document.createElement("h2");
    h2.textContent = track.title;
    const sub = document.createElement("p");
    sub.textContent = track.sub;
    head.append(h2, sub);

    const grid = document.createElement("div");
    grid.className = "card-grid";

    for (const item of items) {
      const a = document.createElement("a");
      a.className = "lesson-card";
      a.href = item.href;

      const top = document.createElement("div");
      top.className = "lesson-card-top";

      const num = document.createElement("span");
      num.className = "badge";
      num.textContent = `${track.key.toUpperCase()} ${item.num}`;

      const status = document.createElement("span");
      const isDone = doneSet.has(item.id);
      status.className = isDone ? "badge done" : item.badge === "New" || item.badge === "Secured" || item.badge === "Rebuilt" ? "badge new" : "badge";
      status.textContent = isDone ? "Done" : item.badge;

      top.append(num, status);

      const h3 = document.createElement("h3");
      h3.textContent = item.title;

      const desc = document.createElement("p");
      desc.textContent = item.desc;

      a.append(top, h3, desc);
      grid.appendChild(a);
    }

    section.append(head, grid);
    container.appendChild(section);
  }

  emptyEl.hidden = totalShown > 0;
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".filter-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTrack = btn.dataset.track;
      document.querySelectorAll(".filter-tab").forEach((b) => b.classList.toggle("active", b === btn));
      renderHub();
    });
  });

  const searchInput = document.getElementById("hub-search");
  searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value;
    renderHub();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && document.activeElement !== searchInput) {
      event.preventDefault();
      searchInput.focus();
    }
  });

  document.getElementById("reset-progress").addEventListener("click", () => {
    localStorage.removeItem("webdev_guide_completed");
    renderHub();
  });

  renderHub();
});
