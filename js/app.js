/* Contrôleur du portfolio : langue FR/EN, catégories, scroll capturé par section, figures LaTeX JS, modale, CV */
(function () {
  const D = window.PORTFOLIO_DATA;
  const F = window.PORTFOLIO_FIGURES;
  if (!D) return;

  const saved = localStorage.getItem('vg_lang');
  let lang = saved === 'en' || saved === 'fr' ? saved : ((navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en');
  let filter = 'master';
  let cvLang = lang;
  let activeSection = 'projects';
  let openId = null;
  let slide = 0;

  let lastInternalScrollTs = 0;
  let transitionLockUntil = 0;
  let overscrollAccum = 0;

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const setText = (id, t) => { const e = $(id); if (e && t !== undefined) e.textContent = t; };
  const isDesktopDeck = () => window.innerWidth > 960;

  function counts() {
    const c = { master: 0, licence: 0, perso: 0, all: D.projects.length };
    D.projects.forEach((p) => { if (c[p.category] !== undefined) c[p.category]++; });
    Object.keys(c).forEach((k) => setText('count-' + k, '(' + c[k] + ')'));
  }

  function applyMode() {
    document.body.setAttribute('data-mode', filter);
    setText('mode-context-desc', D.ui[lang].modes[filter].contextDesc);
    document.querySelectorAll('.mode-tab').forEach((b) => b.classList.toggle('active', b.dataset.filter === filter));
  }

  function updateSectionUI() {
    const vp = $('deck-viewport');
    if (vp) vp.classList.toggle('in-cv', activeSection === 'cv');
    $('nav-sec-projects')?.classList.toggle('active', activeSection === 'projects');
    $('nav-sec-cv')?.classList.toggle('active', activeSection === 'cv');
    const hint = activeSection === 'projects'
      ? (lang === 'fr' ? 'Voir le CV ↓' : 'Open CV ↓')
      : (lang === 'fr' ? '↑ Retour aux projets' : '↑ Back to projects');
    setText('cv-peek-hint', hint);
  }

  function goToSection(sec) {
    if (!isDesktopDeck()) {
      const target = sec === 'cv' ? $('cv') : $('projects');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      activeSection = sec;
      updateSectionUI();
      return;
    }
    if (sec === activeSection) return;
    activeSection = sec;
    transitionLockUntil = performance.now() + 480;
    overscrollAccum = 0;
    updateSectionUI();
  }

  function renderCards() {
    const t = D.ui[lang];
    const list = filter === 'all' ? D.projects : D.projects.filter((p) => p.category === filter);
    $('projects-grid').innerHTML = list.map((p) => {
      let media = '';
      if (p.cover) {
        media = `<img src="${esc(p.cover)}" alt="" loading="lazy" />`;
      } else if (p.cardFig && F) {
        media = F.render(p.cardFig, lang, true);
      } else {
        media = `<div class="placeholder">${esc(p.tech.slice(0, 3).join(' · '))}</div>`;
      }

      const catPrefix = filter === 'all' ? t.modes[p.category].tab + ' · ' : '';
      const metaLabel = catPrefix + ((p.shortPeriod && p.shortPeriod[lang]) || p.period[lang]);
      const badgeHtml = p.badge && p.badge[lang]
        ? `<span class="card-badge">${esc(p.badge[lang])}</span>`
        : '';
      const cardAbstract = (p.shortSummary && p.shortSummary[lang]) || p.summary[lang];

      return `<article class="project-card" data-id="${esc(p.id)}" data-cat="${esc(p.category)}" tabindex="0" role="button">
        <div class="card-media">${media}</div>
        <div class="card-body">
          <div class="meta-row"><span class="meta">${esc(metaLabel)}</span>${badgeHtml}</div>
          <h3 class="card-title">${esc(p.title[lang])}</h3>
          <p class="card-summary">${esc(cardAbstract)}</p>
          <div class="card-footer">
            <div class="tech-tags">${p.tech.slice(0, 3).map((x) => `<span class="tech-tag">${esc(x)}</span>`).join('')}</div>
            <span class="card-open">${esc(t.openDetails)} →</span>
          </div>
        </div></article>`;
    }).join('');

    document.querySelectorAll('.project-card').forEach((c) => {
      c.addEventListener('click', () => openModal(c.dataset.id));
      c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(c.dataset.id); } });
    });
  }

  function updateCv() {
    const pdf = `assets/cv/CV_Victor_Gierlowski_${cvLang.toUpperCase()}.pdf`;
    const tex = `cv_latex/cv_${cvLang}.tex`;
    const f = $('cv-iframe');
    if (f && !f.getAttribute('src').startsWith(pdf)) f.setAttribute('src', pdf + '#view=FitH');
    $('cv-download-active').setAttribute('href', pdf);
    $('cv-tex-link').setAttribute('href', tex);
    document.querySelectorAll('[data-cv]').forEach((b) => b.classList.toggle('active', b.dataset.cv === cvLang));
  }

  function renderAll() {
    const t = D.ui[lang];
    document.documentElement.lang = lang;
    setText('nav-projects', t.navProjects);
    setText('nav-cv', t.navCv);
    setText('hero-status', t.heroStatus);
    setText('hero-lead', t.heroLead);
    setText('rail-status-title', t.statusTitle);
    setText('rail-status-desc', t.statusDesc);
    setText('rail-domains-title', t.domainsTitle);
    $('rail-domains').innerHTML = t.domains.map((d) => `<span class="rail-domain-tag">${esc(d)}</span>`).join('');
    setText('cta-cv-fr', lang === 'fr' ? 'CV FR (PDF)' : 'French CV (PDF)');
    setText('cta-cv-en', lang === 'fr' ? 'CV EN (PDF)' : 'English CV (PDF)');
    $('hero-facts').innerHTML = t.facts.map((f) => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('');
    ['master', 'licence', 'perso', 'all'].forEach((k) => setText('tab-' + k, t.modes[k].tab));
    setText('cv-title', t.cvTitle);
    setText('cv-peek-sub', t.cvPeekSub);
    setText('cv-tab-fr', lang === 'fr' ? 'Français' : 'French');
    setText('cv-tab-en', lang === 'fr' ? 'Anglais' : 'English');
    setText('footer-note', t.footerNote);

    $('timeline-list').innerHTML = D.timeline[lang].map((i) => `
      <div class="timeline-card">
        <div class="timeline-top"><span class="timeline-role">${esc(i.role)}</span><span class="timeline-date">${esc(i.date)}</span></div>
        <div class="timeline-org">${esc(i.org)}</div><p class="timeline-desc">${esc(i.desc)}</p></div>`).join('');
    $('skills-matrix').innerHTML = D.skills[lang].map((g) => `
      <div class="skill-group"><h4>${esc(g.title)}</h4>
      <div class="tech-tags">${g.items.map((x) => `<span class="tech-tag">${esc(x)}</span>`).join('')}</div></div>`).join('');

    document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
    applyMode();
    updateSectionUI();
    renderCards();
    updateCv();
    if (openId) renderModal(openId, false);
  }

  function visibleList() {
    return filter === 'all' ? D.projects : D.projects.filter((p) => p.category === filter);
  }

  function buildFigureInner(p) {
    const t = D.ui[lang];
    const i = Math.min(slide, p.gallery.length - 1);
    const g = p.gallery[i];
    let visual = '';
    if (g.codeCompare && F) {
      visual = F.renderCodeComparison(lang);
    } else if (g.fig && F) {
      visual = F.render(g.fig, lang, false);
    } else if (g.src) {
      visual = `<img src="${esc(g.src)}" alt="${esc(g.caption[lang])}" class="${g.isSvgDiagram ? 'svg-diagram' : ''}" />`;
    }
    const navBtns = p.gallery.length > 1
      ? `<button type="button" class="fig-nav-btn prev" data-fig-step="-1" aria-label="${lang === 'fr' ? 'Figure précédente' : 'Previous figure'}">‹</button>
         <button type="button" class="fig-nav-btn next" data-fig-step="1" aria-label="${lang === 'fr' ? 'Figure suivante' : 'Next figure'}">›</button>`
      : '';
    const thumbs = p.gallery.length > 1
      ? `<div class="gallery-thumbs">${p.gallery.map((x, k) => {
          const inner = x.src ? `<img src="${esc(x.src)}" alt="" />` : `<span>Fig.${k + 1}</span>`;
          return `<button type="button" class="gallery-thumb${k === i ? ' active' : ''}" data-slide="${k}">${inner}</button>`;
        }).join('')}</div>` : '';
    return `<h3>${esc(t.secFigures)}</h3><figure class="figure"><div class="figure-stage">${navBtns}${visual}</div><figcaption>Figure ${i + 1} / ${p.gallery.length}. ${esc(g.caption[lang])}</figcaption></figure>${thumbs}`;
  }

  function bindFigureControls(id) {
    const sec = $('modal-figures-sec');
    if (!sec) return;
    const p = D.projects.find((x) => x.id === id);
    if (!p || !p.gallery || !p.gallery.length) return;
    const refresh = () => {
      sec.innerHTML = buildFigureInner(p);
      bindFigureControls(id);
    };
    sec.querySelectorAll('[data-slide]').forEach((b) => b.addEventListener('click', () => {
      slide = +b.dataset.slide;
      refresh();
    }));
    sec.querySelectorAll('[data-fig-step]').forEach((b) => b.addEventListener('click', () => {
      const len = p.gallery.length;
      slide = (slide + (+b.dataset.figStep) + len) % len;
      refresh();
    }));
  }

  function renderModal(id, resetScroll) {
    const p = D.projects.find((x) => x.id === id);
    if (!p) return;
    const t = D.ui[lang];
    $('modal-eyebrow').textContent = p.period[lang] + (p.badge && p.badge[lang] ? ' · ' + p.badge[lang] : '');
    const vList = visibleList();
    const prevBtn = $('modal-prev-btn');
    const nextBtn = $('modal-next-btn');
    if (prevBtn) {
      prevBtn.textContent = lang === 'fr' ? '← Fiche préc.' : '← Prev entry';
      prevBtn.disabled = vList.length <= 1;
    }
    if (nextBtn) {
      nextBtn.textContent = lang === 'fr' ? 'Fiche suiv. →' : 'Next entry →';
      nextBtn.disabled = vList.length <= 1;
    }

    const figures = (p.gallery && p.gallery.length)
      ? `<section id="modal-figures-sec">${buildFigureInner(p)}</section>`
      : '';

    const stats = p.stats
      ? `<section><h3>${esc(t.secStats)}</h3><table class="stats-table">${p.stats[lang].map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>
         <p style="font-size:.78rem;margin-top:.45rem;">${lang === 'fr' ? 'Source : API Steam, relevé du 4 décembre 2026.' : 'Source: Steam API, retrieved on 4 December 2026.'}</p></section>` : '';

    const metricsSec = (p.metrics && p.metrics[lang] && p.metrics[lang].length)
      ? `<section><h3>${esc(t.secResults)}</h3><ul class="result-list">${p.metrics[lang].map((m) => `<li>${esc(m)}</li>`).join('')}</ul></section>` : '';

    const pk = (p.submodules && p.submodules[lang]) || [];
    const pkgs = pk.length
      ? `<section><h3>${esc(t.submodulesTitle)}</h3>${pk.map((s) => `<div class="pkg"><span class="tag">${esc(s.tag)}</span><div><strong>${esc(s.title)}</strong><span class="d">${esc(s.desc)}</span></div></div>`).join('')}</section>` : '';

    const links = (p.links && p.links.length)
      ? `<div class="modal-links">${p.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label[lang])} ↗</a>`).join('')}</div>` : '';

    $('modal-body').innerHTML = `
      <div><h2>${esc(p.title[lang])}</h2>
        <div class="tech-tags" style="margin-top:.45rem;">${p.tech.map((x) => `<span class="tech-tag">${esc(x)}</span>`).join('')}</div></div>
      <section><h3>${esc(t.secContext)}</h3><p>${esc(p.summary[lang])}</p></section>
      ${metricsSec}${stats}${figures}${pkgs}${links}`;
    if (resetScroll) $('modal-body').scrollTop = 0;
    bindFigureControls(id);
  }

  function stepModal(delta) {
    if (!openId) return;
    const vList = visibleList();
    if (vList.length <= 1) return;
    const idx = vList.findIndex((x) => x.id === openId);
    const nextIdx = (idx + delta + vList.length) % vList.length;
    openId = vList[nextIdx].id;
    slide = 0;
    renderModal(openId, true);
  }

  function openModal(id) {
    openId = id; slide = 0; renderModal(id, true);
    $('project-modal').classList.add('open');
    $('project-modal').setAttribute('aria-hidden', 'false');
  }
  function closeModal() {
    openId = null;
    $('project-modal').classList.remove('open');
    $('project-modal').setAttribute('aria-hidden', 'true');
  }

  function handleDeckWheel(e) {
    if (!isDesktopDeck() || openId) return;
    const now = performance.now();
    if (now < transitionLockUntil) { e.preventDefault(); return; }
    const dy = e.deltaY;
    if (Math.abs(dy) < 4) return;

    const scroller = activeSection === 'projects' ? $('projects-scroll') : $('cv-scroll');
    if (!scroller) return;

    const atTop = scroller.scrollTop <= 2;
    const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;

    if (activeSection === 'projects') {
      if (dy > 0 && !atBottom) {
        lastInternalScrollTs = now;
        overscrollAccum = 0;
        return;
      }
      if (dy < 0) {
        overscrollAccum = 0;
        return;
      }
      if (dy > 0 && atBottom) {
        e.preventDefault();
        if (now - lastInternalScrollTs < 260) {
          lastInternalScrollTs = now;
          return;
        }
        overscrollAccum += dy;
        if (overscrollAccum >= 45) goToSection('cv');
      }
    } else {
      if (dy < 0 && !atTop) {
        lastInternalScrollTs = now;
        overscrollAccum = 0;
        return;
      }
      if (dy > 0) {
        overscrollAccum = 0;
        return;
      }
      if (dy < 0 && atTop) {
        e.preventDefault();
        if (now - lastInternalScrollTs < 260) {
          lastInternalScrollTs = now;
          return;
        }
        overscrollAccum += Math.abs(dy);
        if (overscrollAccum >= 45) goToSection('projects');
      }
    }
  }

  $('deck-viewport').addEventListener('wheel', handleDeckWheel, { passive: false });
  $('projects-scroll').addEventListener('scroll', () => { lastInternalScrollTs = performance.now(); overscrollAccum = 0; });
  $('cv-scroll').addEventListener('scroll', () => { lastInternalScrollTs = performance.now(); overscrollAccum = 0; });

  $('cv-peek-bar').addEventListener('click', () => goToSection(activeSection === 'projects' ? 'cv' : 'projects'));
  $('cv-peek-bar').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goToSection(activeSection === 'projects' ? 'cv' : 'projects'); }
  });
  $('nav-sec-projects').addEventListener('click', () => goToSection('projects'));
  $('nav-sec-cv').addEventListener('click', () => goToSection('cv'));

  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.lang !== lang) { lang = b.dataset.lang; cvLang = lang; localStorage.setItem('vg_lang', lang); renderAll(); }
  }));
  document.querySelectorAll('.mode-tab').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.filter !== filter) {
      filter = b.dataset.filter;
      applyMode();
      renderCards();
      const ps = $('projects-scroll');
      if (ps) ps.scrollTop = 0;
      if (activeSection !== 'projects') goToSection('projects');
    }
  }));
  document.querySelectorAll('[data-cv]').forEach((b) => b.addEventListener('click', () => { cvLang = b.dataset.cv; updateCv(); }));
  $('modal-prev-btn').addEventListener('click', () => stepModal(-1));
  $('modal-next-btn').addEventListener('click', () => stepModal(1));
  $('modal-close-btn').addEventListener('click', closeModal);
  $('project-modal').addEventListener('click', (e) => { if (e.target.id === 'project-modal') closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (!openId) return;
    if (e.key === 'Escape') closeModal();
    else if (e.key === 'ArrowLeft') stepModal(-1);
    else if (e.key === 'ArrowRight') stepModal(1);
  });

  counts();
  renderAll();
})();
