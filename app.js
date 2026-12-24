(function () {
  const DATA = window.SITE_DATA;
  const STORAGE_LANG_KEY = "xinrun_site_lang";
  const STORAGE_THEME_KEY = "xinrun_site_theme";

  const ICONS = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.11-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
    arrowDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14m0 0 5-5m-5 5-5-5"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
  };

  let currentLang = getInitialLang();
  let currentTheme = getInitialTheme();
  const activeProjectTabs = {};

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

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch (_) {}
    const btn = document.getElementById("btn-theme-toggle");
    const copy = DATA[currentLang].nav;
    if (btn) {
      btn.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
      btn.setAttribute("title", theme === "dark" ? copy.themeLight : copy.themeDark);
      btn.setAttribute("aria-label", theme === "dark" ? copy.themeLight : copy.themeDark);
    }
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2200);
  }

  async function copyEmail() {
    const email = DATA.profile.email;
    const msg = DATA[currentLang].hero.actions.emailCopied + ": " + email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(msg);
    } catch (_) {
      const input = document.createElement("input");
      input.value = email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      showToast(msg);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSectionHeader(containerId, titleId, sectionMeta) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = `
      <span class="section-kicker">${escapeHtml(sectionMeta.index)}</span>
      <h2 class="section-title" id="${titleId}">${escapeHtml(sectionMeta.title)}</h2>
      <p class="section-subtitle">${escapeHtml(sectionMeta.subtitle)}</p>
    `;
  }

  function render() {
    const t = DATA[currentLang];
    const profile = DATA.profile;

    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";
    document.title = t.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.meta.description);

    // Brand & Nav
    document.getElementById("brand-name").textContent = t.nav.brand;
    document.getElementById("brand-sub").textContent = t.nav.brandSub;

    const navLinks = document.getElementById("nav-links");
    navLinks.innerHTML = t.nav.links
      .map(
        (link) =>
          `<a class="nav-link" href="#${link.id}" data-section="${link.id}">${escapeHtml(link.label)}</a>`
      )
      .join("");

    document.getElementById("btn-lang-zh").classList.toggle("is-active", currentLang === "zh");
    document.getElementById("btn-lang-en").classList.toggle("is-active", currentLang === "en");
    applyTheme(currentTheme);

    // Hero
    document.getElementById("hero-eyebrow").textContent = t.hero.eyebrow;
    document.getElementById("hero-name").textContent = t.hero.name;
    document.getElementById("hero-role").textContent = t.hero.role;
    document.getElementById("hero-summary").textContent = t.hero.summary;

    document.getElementById("hero-actions").innerHTML = `
      <button type="button" class="btn btn-primary" id="btn-copy-email">
        ${ICONS.mail}
        <span>${escapeHtml(t.hero.actions.copyEmail)} (${escapeHtml(profile.email)})</span>
      </button>
      <a class="btn btn-secondary" id="btn-hero-github" href="${profile.githubUrl}" target="_blank" rel="noopener noreferrer">
        ${ICONS.github}
        <span>${escapeHtml(t.hero.actions.github)}</span>
      </a>
      <a class="btn btn-ghost" href="#projects">
        <span>${escapeHtml(t.hero.actions.viewProjects)}</span>
        ${ICONS.arrowDown}
      </a>
    `;

    document.getElementById("btn-copy-email").addEventListener("click", copyEmail);

    document.getElementById("hero-metrics").innerHTML = t.hero.metrics
      .map(
        (m) => `
        <div class="metric-item">
          <span class="metric-value">${escapeHtml(m.value)}</span>
          <span class="metric-label">${escapeHtml(m.label)}</span>
          <span class="metric-detail">${escapeHtml(m.detail)}</span>
        </div>
      `
      )
      .join("");

    // Projects
    renderSectionHeader("projects-header", "projects-title", t.sections.projects);
    const projectsList = document.getElementById("projects-list");
    projectsList.innerHTML = t.projects
      .map((proj) => {
        const activeIdx = activeProjectTabs[proj.id] || 0;
        const activeMod = proj.modules[activeIdx] || proj.modules[0];
        return `
        <article class="project-card reveal" data-project-id="${proj.id}">
          <div class="project-top">
            <div class="project-meta-left">
              <span>${escapeHtml(proj.number)}</span>
              <span>·</span>
              <span>${escapeHtml(proj.category)}</span>
            </div>
            <span class="project-period">${escapeHtml(proj.role)} · ${escapeHtml(proj.period)}</span>
          </div>
          <h3 class="project-title">${escapeHtml(proj.title)}</h3>
          <p class="project-overview">${escapeHtml(proj.overview)}</p>

          <div class="project-outcomes">
            ${proj.outcomes
              .map(
                (o) => `
              <div class="outcome-cell">
                <span class="outcome-val">${escapeHtml(o.value)}</span>
                <span class="outcome-desc">${escapeHtml(o.label)}</span>
              </div>
            `
              )
              .join("")}
          </div>

          <div class="arch-tabs" role="tablist">
            ${proj.modules
              .map(
                (mod, idx) => `
              <button
                type="button"
                role="tab"
                aria-selected="${idx === activeIdx}"
                class="arch-tab ${idx === activeIdx ? "is-active" : ""}"
                data-project="${proj.id}"
                data-tab-index="${idx}"
              >
                ${escapeHtml(mod.title)}
              </button>
            `
              )
              .join("")}
          </div>
          <div class="arch-panel" role="tabpanel" id="panel-${proj.id}">
            ${escapeHtml(activeMod.detail)}
          </div>

          <div class="tag-row">
            ${proj.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
          </div>
        </article>
      `;
      })
      .join("");

    projectsList.querySelectorAll(".arch-tab").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        const projId = tabBtn.getAttribute("data-project");
        const tabIdx = Number(tabBtn.getAttribute("data-tab-index"));
        activeProjectTabs[projId] = tabIdx;

        const proj = DATA[currentLang].projects.find((p) => p.id === projId);
        if (!proj) return;

        const card = tabBtn.closest(".project-card");
        card.querySelectorAll(".arch-tab").forEach((b, i) => {
          b.classList.toggle("is-active", i === tabIdx);
          b.setAttribute("aria-selected", String(i === tabIdx));
        });
        const panel = card.querySelector(`#panel-${projId}`);
        if (panel) panel.textContent = proj.modules[tabIdx].detail;
      });
    });

    // Experience
    renderSectionHeader("experience-header", "experience-title", t.sections.experience);
    document.getElementById("experience-list").innerHTML = t.experience
      .map(
        (exp) => `
        <article class="exp-card reveal">
          <div class="exp-aside">
            <span class="exp-period">${escapeHtml(exp.period)}</span>
            <h3 class="exp-company">${escapeHtml(exp.company)}</h3>
            <span class="exp-role">${escapeHtml(exp.role)}</span>
            <span class="exp-location">${escapeHtml(exp.location)}</span>
          </div>
          <ul class="exp-highlights">
            ${exp.highlights
              .map(
                (h) => `
              <li>
                <span class="exp-lead">${escapeHtml(h.lead)}${currentLang === "zh" ? "：" : ": "}</span>${escapeHtml(h.text)}
              </li>
            `
              )
              .join("")}
          </ul>
        </article>
      `
      )
      .join("");

    // Skills
    renderSectionHeader("skills-header", "skills-title", t.sections.skills);
    document.getElementById("skills-grid").innerHTML = t.skills
      .map(
        (group) => `
        <div class="skill-group reveal">
          <h3 class="skill-group-title">${escapeHtml(group.category)}</h3>
          <div class="skill-pill-list">
            ${group.items.map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`).join("")}
          </div>
        </div>
      `
      )
      .join("");

    // Open Source
    renderSectionHeader("opensource-header", "opensource-title", t.sections.opensource);
    const ossContainer = document.getElementById("opensource-content");
    if (!t.openSource.items || t.openSource.items.length === 0) {
      ossContainer.innerHTML = `
        <div class="oss-empty-card reveal">
          <div class="oss-empty-body">
            <h3 class="oss-empty-title">${escapeHtml(t.openSource.emptyTitle)}</h3>
            <p class="oss-empty-desc">${escapeHtml(t.openSource.emptyDescription)}</p>
          </div>
          <a class="btn btn-secondary" href="${profile.githubUrl}" target="_blank" rel="noopener noreferrer">
            ${ICONS.github}
            <span>${escapeHtml(t.openSource.ctaLabel)}</span>
            ${ICONS.external}
          </a>
        </div>
      `;
    } else {
      ossContainer.innerHTML = `
        <div class="oss-grid">
          ${t.openSource.items
            .map(
              (repo) => `
            <a class="oss-card reveal" href="${repo.repoUrl}" target="_blank" rel="noopener noreferrer">
              <div>
                <div class="oss-card-header">
                  <h3 class="oss-card-name">${escapeHtml(repo.name)}</h3>
                  ${repo.language ? `<span class="oss-card-lang">${escapeHtml(repo.language)}</span>` : ""}
                </div>
                <p class="oss-card-desc">${escapeHtml(repo.description)}</p>
              </div>
              <div class="tag-row">
                ${(repo.tags || []).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
              </div>
            </a>
          `
            )
            .join("")}
        </div>
      `;
    }

    // Education
    renderSectionHeader("education-header", "education-title", t.sections.education);
    const honorsLabel = currentLang === "zh" ? "荣誉奖项：" : "Honors: ";
    const courseLabel = currentLang === "zh" ? "核心课程：" : "Coursework: ";
    document.getElementById("education-grid").innerHTML = t.education
      .map(
        (edu) => `
        <article class="edu-card reveal">
          <div class="edu-top">
            <h3 class="edu-school">${escapeHtml(edu.school)}</h3>
            <span class="edu-period">${escapeHtml(edu.period)}</span>
          </div>
          <p class="edu-degree">${escapeHtml(edu.degree)}</p>
          <p class="edu-meta">
            <strong>${honorsLabel}</strong>${escapeHtml(edu.honors)}<br />
            <strong>${courseLabel}</strong>${escapeHtml(edu.coursework)}
          </p>
        </article>
      `
      )
      .join("");

    // Footer
    document.getElementById("footer-inner").innerHTML = `
      <div>
        <span>© ${new Date().getFullYear()} ${escapeHtml(t.nav.brand)} · ${escapeHtml(profile.domain)}</span>
        <span style="margin-left: 10px;">${escapeHtml(t.footer.note)}</span>
      </div>
      <div class="footer-links">
        <a class="footer-link" href="mailto:${profile.email}">${escapeHtml(profile.email)}</a>
        <a class="footer-link" href="${profile.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a class="footer-link" href="#top">${escapeHtml(t.footer.backToTop)} ↑</a>
      </div>
    `;

    setupRevealObserver();
    setupScrollSpy();
  }

  function setupRevealObserver() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    items.forEach((el) => observer.observe(el));
  }

  function setupScrollSpy() {
    const sections = document.querySelectorAll("main section[id]");
    const links = document.querySelectorAll(".nav-link");
    if (!sections.length || !links.length) return;

    const onScroll = () => {
      let currentId = "";
      const scrollPos = window.scrollY + 120;
      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      });
      links.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("data-section") === currentId);
      });
    };

    window.removeEventListener("scroll", window._xinrunScrollHandler);
    window._xinrunScrollHandler = onScroll;
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Event Listeners
  document.getElementById("btn-lang-zh").addEventListener("click", () => {
    if (currentLang === "zh") return;
    currentLang = "zh";
    try {
      localStorage.setItem(STORAGE_LANG_KEY, "zh");
    } catch (_) {}
    render();
  });

  document.getElementById("btn-lang-en").addEventListener("click", () => {
    if (currentLang === "en") return;
    currentLang = "en";
    try {
      localStorage.setItem(STORAGE_LANG_KEY, "en");
    } catch (_) {}
    render();
  });

  document.getElementById("btn-theme-toggle").addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
  });

  render();
})();
