(function () {
  const DATA = window.SITE_DATA;
  const STORAGE_LANG_KEY = "xinrun_site_lang";
  const STORAGE_THEME_KEY = "xinrun_site_theme";

  let lang = getInitialLang();
  let theme = getInitialTheme();
  const activeTabs = {};

  function getInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch (_) {}
    return "zh";
  }

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {}
    return "light";
  }

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let toastTimer = null;
  function showToast(text) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = text;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2000);
  }

  function applyTheme(next) {
    theme = next;
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch (_) {}
    const t = DATA[lang];
    const btn = document.getElementById("btn-theme");
    if (btn) btn.textContent = theme === "dark" ? t.themeToLight : t.themeToDark;
  }

  async function copyEmail() {
    const email = DATA.profile.email;
    const msg = DATA[lang].copiedMsg + " · " + email;
    try {
      await navigator.clipboard.writeText(email);
    } catch (_) {
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
    }
    showToast(msg);
  }

  function render() {
    const t = DATA[lang];
    const p = DATA.profile;

    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = t.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && t.description) metaDesc.setAttribute("content", t.description);

    document.getElementById("btn-zh").classList.toggle("is-active", lang === "zh");
    document.getElementById("btn-en").classList.toggle("is-active", lang === "en");
    applyTheme(theme);

    document.getElementById("site-name").textContent = t.name;
    document.getElementById("site-role").textContent = t.role;
    document.getElementById("site-bio").textContent = t.bio;

    document.getElementById("side-nav").innerHTML = t.nav
      .map(
        (n) =>
          `<a class="side-nav-link" href="#${n.id}" data-sec="${n.id}"><span class="side-nav-bar"></span><span class="side-nav-num">${n.num}</span><span>${esc(n.label)}</span></a>`
      )
      .join("");

    document.getElementById("sidebar-footer").innerHTML = `
      <button type="button" class="contact-action" id="btn-copy-mail">
        <span>${esc(p.email)}</span>
        <span class="contact-hint">${esc(t.copyHint)}</span>
      </button>
      <a class="contact-action" href="${p.githubUrl}" target="_blank" rel="noopener noreferrer">
        <span>github.com/${esc(p.githubHandle)}</span>
        <span class="contact-hint">↗</span>
      </a>
    `;

    document.getElementById("btn-copy-mail").addEventListener("click", copyEmail);

    // Section Headers
    t.nav.forEach((n) => {
      document.getElementById("head-" + n.id).innerHTML = `
        <h2 class="sec-title" id="title-${n.id}">${esc(n.label)}</h2>
        <span class="sec-index">${n.num}</span>
      `;
    });

    // Projects
    const listProj = document.getElementById("list-projects");
    listProj.innerHTML = t.projects
      .map((proj, pIdx) => {
        const idx = activeTabs[proj.id] || 0;
        const mod = proj.modules[idx] || proj.modules[0];
        const num = String(pIdx + 1).padStart(2, "0");
        return `
        <article class="proj-entry" data-proj="${proj.id}">
          <div class="proj-aside">
            <span class="proj-num">${num}</span>
            <span class="proj-role">${esc(proj.role)}</span>
            <span class="proj-period">${esc(proj.period)}</span>
          </div>
          <div class="proj-body">
            <div class="proj-header-row">
              <h3 class="proj-title">${esc(proj.title)}</h3>
              ${
                proj.repoUrl
                  ? `<a class="repo-link" href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer">${esc(proj.repoLabel)}</a>`
                  : ""
              }
            </div>
            <p class="proj-overview">${esc(proj.overview)}</p>
            <div class="outcomes-bar">
              ${proj.outcomes
                .map(
                  (o) => `
                <div class="outcome-item">
                  <span class="outcome-val">${esc(o.value)}</span>
                  <span class="outcome-desc">${esc(o.label)}</span>
                </div>
              `
                )
                .join("")}
            </div>
            <div class="mod-tabs" role="tablist">
              ${proj.modules
                .map(
                  (m, i) => `
                <button type="button" role="tab" aria-selected="${i === idx}" class="mod-tab ${i === idx ? "is-active" : ""}" data-proj="${proj.id}" data-idx="${i}">
                  ${esc(m.title)}
                </button>
              `
                )
                .join("")}
            </div>
            <p class="mod-panel" role="tabpanel" id="panel-${proj.id}">${esc(mod.detail)}</p>
            <div class="tech-line">${proj.tags.map(esc).join(" · ")}</div>
            ${proj.id === "wastewater-agent" ? '<div class="copilot-slot" id="copilot-slot"></div>' : ""}
            ${proj.id === "fenton-dosing" ? '<div class="fenton-slot" id="fenton-slot"></div>' : ""}
          </div>
        </article>`;
      })
      .join("");

    if (window.WastewaterCopilotWidget) {
      window.WastewaterCopilotWidget.mount(document.getElementById("copilot-slot"), lang);
    }
    if (window.FentonStoryboardWidget) {
      window.FentonStoryboardWidget.mount(document.getElementById("fenton-slot"), lang);
    }

    listProj.querySelectorAll(".mod-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pid = btn.getAttribute("data-proj");
        const i = Number(btn.getAttribute("data-idx"));
        activeTabs[pid] = i;
        const proj = DATA[lang].projects.find((x) => x.id === pid);
        if (!proj) return;
        const entry = btn.closest(".proj-entry");
        entry.querySelectorAll(".mod-tab").forEach((b, j) => {
          b.classList.toggle("is-active", j === i);
          b.setAttribute("aria-selected", String(j === i));
        });
        entry.querySelector("#panel-" + pid).textContent = proj.modules[i].detail;
      });
    });

    // Experience
    const colon = lang === "zh" ? "：" : ": ";
    document.getElementById("list-experience").innerHTML = t.experience
      .map(
        (e) => `
        <article class="exp-entry">
          <div class="exp-head">
            <h3 class="exp-company">${esc(e.company)}</h3>
            <span class="exp-period">${esc(e.period)}</span>
          </div>
          <p class="exp-sub">${esc(e.role)}</p>
          <ul class="exp-list">
            ${e.highlights
              .map((h) => `<li><span class="exp-lead">${esc(h.lead)}${colon}</span>${esc(h.text)}</li>`)
              .join("")}
          </ul>
        </article>`
      )
      .join("");

    // Open Source
    document.getElementById("list-opensource").innerHTML = t.opensource
      .map(
        (repo) => `
        <a class="oss-row" href="${repo.repoUrl}" target="_blank" rel="noopener noreferrer">
          <div>
            <div class="oss-name-line">
              <span class="oss-name">${esc(repo.name)}</span>
              <span class="oss-lang">${esc(repo.language)}</span>
            </div>
            <p class="oss-desc">${esc(repo.description)}</p>
            <div class="tech-line">${(repo.tags || []).map(esc).join(" · ")}</div>
          </div>
          <span class="oss-arrow">↗</span>
        </a>`
      )
      .join("");

    // Skills
    document.getElementById("list-skills").innerHTML = t.skills
      .map(
        (s) => `
        <div class="cap-row">
          <div class="cap-key">${esc(s.key)}</div>
          <div class="cap-val">${esc(s.val)}</div>
        </div>`
      )
      .join("");

    // Education
    document.getElementById("list-education").innerHTML = t.education
      .map(
        (ed) => `
        <article class="edu-entry">
          <div class="exp-head">
            <h3 class="exp-company">${esc(ed.school)}</h3>
            <span class="exp-period">${esc(ed.period)}</span>
          </div>
          <p class="exp-sub" style="margin-bottom: 6px;">${esc(ed.degree)}</p>
          <p class="edu-meta">
            <strong>${t.honorsLabel}</strong>${esc(ed.honors)}<br />
            <strong>${t.courseLabel}</strong>${esc(ed.coursework)}
          </p>
        </article>`
      )
      .join("");

    // Footer
    document.getElementById("colophon").innerHTML = `
      <span>© ${new Date().getFullYear()} ${esc(t.name)}</span>
      <span>${esc(p.domain)}</span>
    `;

    setupScrollSpy();
  }

  function setupScrollSpy() {
    const secs = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".side-nav-link");
    if (!secs.length || !links.length) return;
    const onScroll = () => {
      let cur = secs[0].id;
      const y = window.scrollY + 140;
      secs.forEach((s) => {
        if (s.offsetTop <= y) cur = s.id;
      });
      links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("data-sec") === cur));
    };
    window.removeEventListener("scroll", window._xinrunSpy);
    window._xinrunSpy = onScroll;
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  document.getElementById("btn-zh").addEventListener("click", () => {
    if (lang === "zh") return;
    lang = "zh";
    try {
      localStorage.setItem(STORAGE_LANG_KEY, "zh");
    } catch (_) {}
    render();
  });

  document.getElementById("btn-en").addEventListener("click", () => {
    if (lang === "en") return;
    lang = "en";
    try {
      localStorage.setItem(STORAGE_LANG_KEY, "en");
    } catch (_) {}
    render();
  });

  document.getElementById("btn-theme").addEventListener("click", () => {
    applyTheme(theme === "dark" ? "light" : "dark");
  });

  render();
})();
