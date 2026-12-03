/* ==========================================================================
   Victor Gierlowski — Portfolio Interactive Controller
   Handles FR/EN i18n, Mode Switching (Master | Licence | Perso | All),
   Project Card Rendering, Detail Modal + Image Carousel, and CV Switcher
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  // State
  const savedLang = localStorage.getItem('vg_lang');
  let currentLang = savedLang === 'en' || savedLang === 'fr'
    ? savedLang
    : ((navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en');

  let currentFilter = 'master'; // Default focus on Master & Rendering per user request
  let activeCvLang = currentLang;
  let openProjectId = null;
  let activeSlideIdx = 0;

  // DOM Elements
  const body = document.body;
  const projectsGrid = document.getElementById('projects-grid');
  const heroStats = document.getElementById('hero-stats');
  const timelineList = document.getElementById('timeline-list');
  const skillsMatrix = document.getElementById('skills-matrix');
  const todoGrid = document.getElementById('todo-grid');

  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  const cvIframe = document.getElementById('cv-iframe');
  const cvDownloadBtn = document.getElementById('cv-download-active');
  const cvTexLink = document.getElementById('cv-tex-link');

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && text !== undefined) el.textContent = text;
  }

  function setHtml(id, html) {
    const el = document.getElementById(id);
    if (el && html !== undefined) el.innerHTML = html;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
     Category Counts
     ------------------------------------------------------------------------ */
  function updateCounts() {
    const counts = { master: 0, licence: 0, perso: 0, all: DATA.projects.length };
    DATA.projects.forEach((p) => {
      if (counts[p.category] !== undefined) counts[p.category]++;
    });
    setText('count-master', counts.master);
    setText('count-licence', counts.licence);
    setText('count-perso', counts.perso);
    setText('count-all', counts.all);
  }

  /* ------------------------------------------------------------------------
     Visual Theme & Mode Context
     ------------------------------------------------------------------------ */
  function applyModeTheme() {
    const visualMode = currentFilter === 'all' ? 'master' : currentFilter;
    body.setAttribute('data-mode', visualMode);

    if (typeof window.setViewportShaderMode === 'function') {
      window.setViewportShaderMode(visualMode);
    }

    const t = DATA.ui[currentLang];
    const modeInfo = t.modes[currentFilter] || t.modes.master;
    setText('mode-context-title', modeInfo.contextTitle);
    setText('mode-context-desc', modeInfo.contextDesc);
    setHtml('hud-shader-label', modeInfo.shaderLabel);
    setText('hud-hint', modeInfo.shaderHint);
    setText('hud-param-label', modeInfo.paramLabel);

    document.querySelectorAll('.mode-tab').forEach((btn) => {
      const isAct = btn.getAttribute('data-filter') === currentFilter;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
  }

  /* ------------------------------------------------------------------------
     Render Card Media (Image or Structured Graphic Preview)
     ------------------------------------------------------------------------ */
  function buildCardMedia(project) {
    const b = project.badge;
    const badgeClass = b.type === 'highlight' ? 'badge badge-highlight' : (b.type === 'wip' ? 'badge badge-wip' : 'badge');
    const topBadges = `
      <div class="card-badges-top">
        <span class="${badgeClass}">${escapeHtml(b[currentLang])}</span>
        ${project.gallery && project.gallery.length > 1
          ? `<span class="badge">${project.gallery.length} ${currentLang === 'fr' ? 'visuels' : 'visuals'}</span>`
          : ''}
      </div>
    `;

    if (project.cover) {
      return `
        <div class="card-media">
          <img src="${escapeHtml(project.cover)}" alt="${escapeHtml(project.title[currentLang])}" loading="lazy" />
          ${topBadges}
        </div>
      `;
    }

    if (project.graphicType === 'bars' && Array.isArray(project.graphicData)) {
      const rows = project.graphicData.map((r) => `
        <div class="gbar-row">
          <span>${escapeHtml(r.label)}</span>
          <div class="gbar-track"><div class="gbar-fill" style="width:${r.pct}%"></div></div>
          <span class="gbar-val">${escapeHtml(r.val)}</span>
        </div>
      `).join('');
      return `
        <div class="card-media">
          <div class="card-graphic">
            <div style="height:1.4rem;"></div>
            <div class="graphic-bars">${rows}</div>
          </div>
          ${topBadges}
        </div>
      `;
    }

    return `
      <div class="card-media">
        <div class="card-graphic">
          <div style="height:1.4rem;"></div>
          <pre class="graphic-code">${escapeHtml(project.graphicCode || '')}</pre>
        </div>
        ${topBadges}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Render Projects Grid
     ------------------------------------------------------------------------ */
  function renderProjects() {
    const t = DATA.ui[currentLang];
    const filtered = currentFilter === 'all'
      ? DATA.projects
      : DATA.projects.filter((p) => p.category === currentFilter);

    projectsGrid.innerHTML = filtered.map((p) => {
      // Only expand featured layout when viewing its specific mode (or keep flagship OptiX & Sunglass Poker prominent)
      const isFeatured = Boolean(p.featured) && (currentFilter !== 'all' || p.id === 'optix-pathtracer');
      const metricsHtml = (p.metrics[currentLang] || [])
        .map((m) => `<span class="metric-chip">${escapeHtml(m)}</span>`)
        .join('');
      const techHtml = (p.tech || []).slice(0, 5)
        .map((tg) => `<span class="tech-tag">${escapeHtml(tg)}</span>`)
        .join('');

      return `
        <article class="project-card${isFeatured ? ' featured' : ''}" data-project-id="${escapeHtml(p.id)}" tabindex="0" role="button" aria-label="${escapeHtml(p.title[currentLang])}">
          ${buildCardMedia(p)}
          <div class="card-body">
            <div class="card-meta">
              <span>${escapeHtml(p.period[currentLang])}</span>
            </div>
            <h3 class="card-title">${escapeHtml(p.title[currentLang])}</h3>
            <p class="card-summary">${escapeHtml(p.summary[currentLang])}</p>
            <div class="card-metrics">${metricsHtml}</div>
            <div class="card-footer">
              <div class="tech-tags">${techHtml}</div>
              <span class="card-open-hint">${escapeHtml(t.openDetails)}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    projectsGrid.querySelectorAll('.project-card').forEach((card) => {
      const pid = card.getAttribute('data-project-id');
      card.addEventListener('click', () => openModal(pid));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openModal(pid);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Render Static Sections (Stats, Timeline, Skills, CV, Roadmap TODO)
     ------------------------------------------------------------------------ */
  function updateCvViewer() {
    const t = DATA.ui[currentLang];
    const pdfPath = activeCvLang === 'en'
      ? 'assets/cv/CV_Victor_Gierlowski_EN.pdf'
      : 'assets/cv/CV_Victor_Gierlowski_FR.pdf';
    const texPath = activeCvLang === 'en'
      ? 'cv_latex/cv_en.tex'
      : 'cv_latex/cv_fr.tex';

    if (cvIframe && !cvIframe.getAttribute('src').startsWith(pdfPath)) {
      cvIframe.setAttribute('src', `${pdfPath}#view=FitH`);
    }
    if (cvDownloadBtn) {
      cvDownloadBtn.setAttribute('href', pdfPath);
      cvDownloadBtn.textContent = t.cvDownload;
    }
    if (cvTexLink) {
      cvTexLink.setAttribute('href', texPath);
      cvTexLink.textContent = t.cvSource;
    }
    document.querySelectorAll('[data-cv]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-cv') === activeCvLang);
    });
  }

  function renderAllTranslations() {
    document.documentElement.lang = currentLang;
    const t = DATA.ui[currentLang];

    setText('nav-role', t.navRole);
    setText('nav-projects', t.navProjects);
    setText('nav-cv', t.navCv);
    setText('nav-roadmap', t.navRoadmap);
    setText('header-cv-btn', t.headerCvBtn);
    const headerCv = document.getElementById('header-cv-btn');
    if (headerCv) headerCv.setAttribute('href', t.cvPdfHref);

    setText('hero-status', t.heroStatus);
    setHtml('hero-title', t.heroTitle);
    setText('hero-lead', t.heroLead);
    setText('cta-explore', t.ctaExplore);
    setText('cta-cv-fr', t.ctaCvFr);
    setText('cta-cv-en', t.ctaCvEn);

    setText('tab-master', t.modes.master.tab);
    setText('tab-licence', t.modes.licence.tab);
    setText('tab-perso', t.modes.perso.tab);
    setText('tab-all', t.modes.all.tab);

    setText('cv-eyebrow', t.cvEyebrow);
    setText('cv-title', t.cvTitle);
    setText('cv-subtitle', t.cvSubtitle);
    setText('cv-tab-fr', t.cvTabFr);
    setText('cv-tab-en', t.cvTabEn);

    setText('todo-eyebrow', t.todoEyebrow);
    setText('todo-title', t.todoTitle);
    setText('todo-subtitle', t.todoSubtitle);
    setText('footer-note', t.footerNote);

    // Hero stats
    if (heroStats) {
      heroStats.innerHTML = t.stats.map((s) => `
        <div class="stat-item">
          <span class="stat-value">${escapeHtml(s.value)}</span>
          <span class="stat-label">${escapeHtml(s.label)}</span>
        </div>
      `).join('');
    }

    // Timeline
    if (timelineList) {
      timelineList.innerHTML = DATA.timeline[currentLang].map((item) => `
        <div class="timeline-card">
          <div class="timeline-top">
            <span class="timeline-role">${escapeHtml(item.role)}</span>
            <span class="timeline-date">${escapeHtml(item.date)}</span>
          </div>
          <div class="timeline-org">${escapeHtml(item.org)}</div>
          <p class="timeline-desc">${escapeHtml(item.desc)}</p>
        </div>
      `).join('');
    }

    // Skills
    if (skillsMatrix) {
      skillsMatrix.innerHTML = DATA.skills[currentLang].map((grp) => `
        <div class="skill-group">
          <h4>${escapeHtml(grp.title)}</h4>
          <div class="tech-tags">
            ${grp.items.map((it) => `<span class="tech-tag">${escapeHtml(it)}</span>`).join('')}
          </div>
        </div>
      `).join('');
    }

    // Roadmap TODOs
    if (todoGrid) {
      todoGrid.innerHTML = DATA.todos[currentLang].map((col) => `
        <div class="todo-col">
          <h3>${escapeHtml(col.title)}</h3>
          <ul class="todo-items">
            ${col.items.map((li) => `
              <li>
                <span class="todo-check">[ ]</span>
                <span>${escapeHtml(li)}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      `).join('');
    }

    // Language buttons state
    document.querySelectorAll('[data-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === currentLang);
    });

    applyModeTheme();
    renderProjects();
    updateCvViewer();

    if (openProjectId) {
      renderModalContent(openProjectId);
    }
  }

  /* ------------------------------------------------------------------------
     Project Detail Modal & Gallery
     ------------------------------------------------------------------------ */
  function renderModalContent(projectId) {
    const p = DATA.projects.find((item) => item.id === projectId);
    if (!p) return;
    const t = DATA.ui[currentLang];

    modalEyebrow.innerHTML = `<span>${escapeHtml(p.period[currentLang])}</span> · <span>${escapeHtml(p.badge[currentLang])}</span>`;

    let galleryHtml = '';
    if (p.gallery && p.gallery.length > 0) {
      const safeIdx = Math.min(activeSlideIdx, p.gallery.length - 1);
      const activeSlide = p.gallery[safeIdx];
      const thumbsHtml = p.gallery.length > 1
        ? `<div class="gallery-thumbs">
            ${p.gallery.map((g, i) => `
              <button type="button" class="gallery-thumb${i === safeIdx ? ' active' : ''}" data-slide="${i}" aria-label="Slide ${i + 1}">
                <img src="${escapeHtml(g.src)}" alt="" loading="lazy" />
              </button>
            `).join('')}
          </div>`
        : '';

      galleryHtml = `
        <div class="modal-gallery">
          <div class="gallery-stage">
            <img src="${escapeHtml(activeSlide.src)}" alt="${escapeHtml(activeSlide.caption[currentLang])}" class="${activeSlide.isSvgDiagram ? 'svg-diagram' : ''}" />
          </div>
          <div class="gallery-caption">${escapeHtml(activeSlide.caption[currentLang])}</div>
          ${thumbsHtml}
        </div>
      `;
    } else if (p.graphicType === 'bars' && Array.isArray(p.graphicData)) {
      const rows = p.graphicData.map((r) => `
        <div class="gbar-row">
          <span>${escapeHtml(r.label)}</span>
          <div class="gbar-track"><div class="gbar-fill" style="width:${r.pct}%"></div></div>
          <span class="gbar-val">${escapeHtml(r.val)}</span>
        </div>
      `).join('');
      galleryHtml = `<div class="card-graphic" style="border-radius:12px; border:1px solid var(--border-subtle); min-height:auto;"><div class="graphic-bars">${rows}</div></div>`;
    }

    const metricsHtml = (p.metrics[currentLang] || [])
      .map((m) => `<span class="metric-chip">${escapeHtml(m)}</span>`)
      .join('');

    const techHtml = (p.tech || [])
      .map((tg) => `<span class="tech-tag">${escapeHtml(tg)}</span>`)
      .join('');

    const submodules = (p.submodules && p.submodules[currentLang]) || [];
    const submodulesHtml = submodules.length > 0
      ? `
        <div>
          <div class="section-eyebrow" style="margin-bottom:0.65rem;">${escapeHtml(t.submodulesTitle)}</div>
          <div class="submodules-grid">
            ${submodules.map((sm) => `
              <div class="submodule-card">
                <h4><span>[${escapeHtml(sm.tag)}]</span> ${escapeHtml(sm.title)}</h4>
                <p>${escapeHtml(sm.desc)}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `
      : '';

    const calloutText = p.callout || p.graphicCode;
    const calloutHtml = calloutText
      ? `
        <div>
          <div class="section-eyebrow" style="margin-bottom:0.5rem;">${escapeHtml(t.techHighlightTitle)}</div>
          <pre class="modal-callout">${escapeHtml(calloutText)}</pre>
        </div>
      `
      : '';

    const linksHtml = (p.links && p.links.length > 0)
      ? `<div class="modal-links">
          ${p.links.map((lnk) => `
            <a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener" class="btn ${lnk.primary ? 'btn-primary' : 'btn-outline'}">
              ${escapeHtml(lnk.label[currentLang])} ↗
            </a>
          `).join('')}
        </div>`
      : '';

    modalBody.innerHTML = `
      <div>
        <h2 class="section-title" style="margin-bottom:0.65rem;">${escapeHtml(p.title[currentLang])}</h2>
        <p class="card-summary" style="font-size:0.97rem;">${escapeHtml(p.summary[currentLang])}</p>
        <div class="card-metrics" style="margin-top:0.95rem;">${metricsHtml}</div>
        <div class="tech-tags" style="margin-top:0.65rem;">${techHtml}</div>
      </div>
      ${galleryHtml}
      ${submodulesHtml}
      ${calloutHtml}
      ${linksHtml}
    `;

    modalBody.querySelectorAll('[data-slide]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSlideIdx = parseInt(btn.getAttribute('data-slide'), 10) || 0;
        renderModalContent(projectId);
      });
    });
  }

  function openModal(projectId) {
    openProjectId = projectId;
    activeSlideIdx = 0;
    renderModalContent(projectId);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    body.style.overflow = 'hidden';
  }

  function closeModal() {
    openProjectId = null;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     Event Listeners
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.getAttribute('data-lang');
      if (next && next !== currentLang) {
        currentLang = next;
        activeCvLang = next;
        localStorage.setItem('vg_lang', currentLang);
        renderAllTranslations();
      }
    });
  });

  document.querySelectorAll('.mode-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-filter');
      if (f && f !== currentFilter) {
        currentFilter = f;
        applyModeTheme();
        renderProjects();
      }
    });
  });

  document.querySelectorAll('[data-cv]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cvLang = btn.getAttribute('data-cv');
      if (cvLang) {
        activeCvLang = cvLang;
        updateCvViewer();
      }
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && openProjectId) closeModal();
  });

  // Boot
  updateCounts();
  renderAllTranslations();
})();
