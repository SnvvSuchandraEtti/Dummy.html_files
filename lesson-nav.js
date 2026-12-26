/* Shared theme, lesson completion tracking, and safe JS sandbox runner */
(function () {
  const THEME_KEY = "webdev_guide_theme";
  const DONE_KEY = "webdev_guide_completed";

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(theme === "dark"));
      btn.textContent = theme === "dark" ? "Light theme" : "Dark theme";
    });
  }

  function loadTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function loadDone() {
    try {
      const parsed = JSON.parse(localStorage.getItem(DONE_KEY) || "[]");
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveDone(set) {
    localStorage.setItem(DONE_KEY, JSON.stringify(Array.from(set)));
  }

  function formatValue(val) {
    if (typeof val === "string") return val;
    if (val === undefined) return "undefined";
    if (val === null) return "null";
    if (val instanceof Error) return `${val.name}: ${val.message}`;
    if (typeof val === "function") return `[Function ${val.name || "anonymous"}]`;
    try {
      return JSON.stringify(val);
    } catch {
      return String(val);
    }
  }

  window.WebDevGuide = {
    getDoneSet: loadDone,
    initTheme() {
      applyTheme(loadTheme());
      document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
          localStorage.setItem(THEME_KEY, next);
          applyTheme(next);
        });
      });
    },
    initDoneButton(lessonId) {
      const btn = document.querySelector("[data-mark-done]");
      if (!btn || !lessonId) return;
      const sync = () => {
        const done = loadDone().has(lessonId);
        btn.classList.toggle("is-done", done);
        btn.setAttribute("aria-pressed", String(done));
        btn.textContent = done ? "Completed (saved)" : "Mark complete";
      };
      sync();
      btn.addEventListener("click", () => {
        const set = loadDone();
        if (set.has(lessonId)) set.delete(lessonId);
        else set.add(lessonId);
        saveDone(set);
        sync();
      });
    },
    initCopyButtons() {
      document.querySelectorAll("[data-copy-target]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const target = document.getElementById(btn.getAttribute("data-copy-target"));
          if (!target) return;
          const text = "value" in target ? target.value : target.textContent;
          try {
            await navigator.clipboard.writeText(text);
            const prev = btn.textContent;
            btn.textContent = "Copied";
            setTimeout(() => { btn.textContent = prev; }, 1200);
          } catch {
            btn.textContent = "Copy manually";
          }
        });
      });
    },
    initJsRunner({ editorId, outputId, runId, resetId, initialCode, extraContext }) {
      const editor = document.getElementById(editorId);
      const output = document.getElementById(outputId);
      const runBtn = document.getElementById(runId);
      const resetBtn = document.getElementById(resetId);
      if (!editor || !output || !runBtn) return;

      editor.value = initialCode;

      async function execute() {
        output.innerHTML = "";
        const lines = [];
        const pushLine = (text, isErr) => {
          lines.push({ text, isErr });
          const div = document.createElement("div");
          div.textContent = text;
          if (isErr) div.className = "log-err";
          output.appendChild(div);
        };

        const fakeConsole = {
          log: (...args) => pushLine(args.map(formatValue).join(" "), false),
          warn: (...args) => pushLine("[warn] " + args.map(formatValue).join(" "), false),
          error: (...args) => pushLine("[error] " + args.map(formatValue).join(" "), true),
          table: (data) => pushLine(formatValue(data), false)
        };

        try {
          const ctx = extraContext || {};
          const keys = ["console", ...Object.keys(ctx)];
          const vals = [fakeConsole, ...Object.values(ctx)];
          const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
          const fn = new AsyncFunction(...keys, editor.value);
          await fn(...vals);
          if (lines.length === 0) {
            pushLine("(Ran with no console output)", false);
          }
        } catch (err) {
          pushLine(formatValue(err), true);
        }
      }

      runBtn.addEventListener("click", execute);
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          editor.value = initialCode;
          execute();
        });
      }
      execute();
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    window.WebDevGuide.initTheme();
    window.WebDevGuide.initCopyButtons();
    const pageId = document.body.getAttribute("data-lesson-id");
    if (pageId) window.WebDevGuide.initDoneButton(pageId);
  });
})();
