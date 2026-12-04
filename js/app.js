/* Contrôleur du portfolio : langue FR/EN, catégories, cartes compactes, fiches détaillées, aperçu des CV */
(function () {
  const D = window.PORTFOLIO_DATA;
  if (!D) return;

  const saved = localStorage.getItem('vg_lang');
  let lang = saved === 'en' || saved === 'fr' ? saved : ((navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en');
  let filter = 'licence';
  let cvLang = lang;
  let openId = null;
  let slide = 0;

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const setText = (id, t) => { const e = $(id); if (e && t !== undefined) e.textContent = t; };

  function counts() {
    const c = { licence: 0, master: 0, perso: 0, all: D.projects.length };
    D.projects.forEach((p) => { if (c[p.category] !== undefined) c[p.category]++; });
    Object.keys(c).forEach((k) => setText('count-' + k, '(' + c[k] + ')'));
  }

  function applyMode() {
    document.body.setAttribute('data-mode', filter);
    setText('mode-context-desc', D.ui[lang].modes[filter].contextDesc);
    document.querySelectorAll('.mode-tab').forEach((b) => b.classList.toggle('active', b.dataset.filter === filter));
  }

  function renderCards() {
    const t = D.ui[lang];
    const list = filter === 'all' ? D.projects : D.projects.filter((p) => p.category === filter);
    $('projects-grid').innerHTML = list.map((p) => {
      const imgCls = p.coverFit === 'contain' ? ' class="contain-diagram"' : '';
      const media = p.cover
        ? `<img src="${esc(p.cover)}" alt="" loading="lazy"${imgCls} />`
        : `<div class="placeholder">${esc(p.tech.slice(0, 3).join(' · '))}</div>`;

      const catPrefix = filter === 'all' ? t.modes[p.category].tab + ' · ' : '';
      const metaLabel = catPrefix + ((p.shortPeriod && p.shortPeriod[lang]) || p.period[lang]);
      const badgeHtml = p.badge && p.badge[lang]
        ? `<span class="card-badge">${esc(p.badge[lang])}</span>`
        : '';
      const cardAbstract = (p.shortSummary && p.shortSummary[lang]) || p.summary[lang];
      const keyMetrics = (p.metrics[lang] || []).slice(0, 2);

      return `<article class="project-card" data-id="${esc(p.id)}" data-cat="${esc(p.category)}" tabindex="0" role="button">
        <div class="card-media">${media}</div>
        <div class="card-body">
          <div class="meta-row"><span class="meta">${esc(metaLabel)}</span>${badgeHtml}</div>
          <h3 class="card-title">${esc(p.title[lang])}</h3>
          <p class="card-summary">${esc(cardAbstract)}</p>
          <ul class="card-results">${keyMetrics.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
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
    setText('cta-cv-fr', lang === 'fr' ? 'CV (français, PDF)' : 'CV (French, PDF)');
    setText('cta-cv-en', lang === 'fr' ? 'CV (anglais, PDF)' : 'CV (English, PDF)');
    $('hero-facts').innerHTML = t.facts.map((f) => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join('');
    ['licence', 'master', 'perso', 'all'].forEach((k) => setText('tab-' + k, t.modes[k].tab));
    setText('cv-title', t.cvTitle);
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
    renderCards();
    updateCv();
    if (openId) renderModal(openId);
  }

  function renderModal(id) {
    const p = D.projects.find((x) => x.id === id);
    if (!p) return;
    const t = D.ui[lang];
    $('modal-eyebrow').textContent = p.period[lang] + (p.badge && p.badge[lang] ? ' · ' + p.badge[lang] : '');

    let figures = '';
    if (p.gallery && p.gallery.length) {
      const i = Math.min(slide, p.gallery.length - 1);
      const g = p.gallery[i];
      const thumbs = p.gallery.length > 1
        ? `<div class="gallery-thumbs">${p.gallery.map((x, k) => `<button type="button" class="gallery-thumb${k === i ? ' active' : ''}" data-slide="${k}"><img src="${esc(x.src)}" alt="" /></button>`).join('')}</div>` : '';
      figures = `<section><h3>${esc(t.secFigures)}</h3><figure class="figure">
        <img src="${esc(g.src)}" alt="${esc(g.caption[lang])}" class="${g.isSvgDiagram ? 'svg-diagram' : ''}" />
        <figcaption>Figure ${i + 1}. ${esc(g.caption[lang])}</figcaption></figure>${thumbs}</section>`;
    }

    const stats = p.stats
      ? `<section><h3>${esc(t.secStats)}</h3><table class="stats-table">${p.stats[lang].map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>
         <p style="font-size:.8rem;margin-top:.5rem;">${lang === 'fr' ? 'Source : API Steam, relevé du 4 décembre 2026.' : 'Source: Steam API, retrieved on 4 December 2026.'}</p></section>` : '';

    const pk = (p.submodules && p.submodules[lang]) || [];
    const pkgs = pk.length
      ? `<section><h3>${esc(t.submodulesTitle)}</h3>${pk.map((s) => `<div class="pkg"><span class="tag">${esc(s.tag)}</span><div><strong>${esc(s.title)}</strong><span class="d">${esc(s.desc)}</span></div></div>`).join('')}</section>` : '';

    const links = (p.links && p.links.length)
      ? `<div class="modal-links">${p.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label[lang])} ↗</a>`).join('')}</div>` : '';

    $('modal-body').innerHTML = `
      <div><h2>${esc(p.title[lang])}</h2>
        <div class="tech-tags" style="margin-top:.5rem;">${p.tech.map((x) => `<span class="tech-tag">${esc(x)}</span>`).join('')}</div></div>
      <section><h3>${esc(t.secContext)}</h3><p>${esc(p.summary[lang])}</p></section>
      <section><h3>${esc(t.secResults)}</h3><ul class="result-list">${p.metrics[lang].map((m) => `<li>${esc(m)}</li>`).join('')}</ul></section>
      ${stats}${figures}${pkgs}${links}`;
    $('modal-body').querySelectorAll('[data-slide]').forEach((b) => b.addEventListener('click', () => { slide = +b.dataset.slide; renderModal(id); }));
  }

  function openModal(id) {
    openId = id; slide = 0; renderModal(id);
    $('project-modal').classList.add('open');
    $('project-modal').setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    openId = null;
    $('project-modal').classList.remove('open');
    $('project-modal').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.lang !== lang) { lang = b.dataset.lang; cvLang = lang; localStorage.setItem('vg_lang', lang); renderAll(); }
  }));
  document.querySelectorAll('.mode-tab').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.filter !== filter) { filter = b.dataset.filter; applyMode(); renderCards(); }
  }));
  document.querySelectorAll('[data-cv]').forEach((b) => b.addEventListener('click', () => { cvLang = b.dataset.cv; updateCv(); }));
  $('modal-close-btn').addEventListener('click', closeModal);
  $('project-modal').addEventListener('click', (e) => { if (e.target.id === 'project-modal') closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && openId) closeModal(); });

  counts();
  renderAll();
})();
