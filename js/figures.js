/* Figures et graphes vectoriels générés en JS dans le style pgfplots / TikZ / listings LaTeX */
window.PORTFOLIO_FIGURES = (function () {
  const F = 'Source Serif 4, Georgia, serif';
  const S = 'Inter, -apple-system, sans-serif';
  const M = 'ui-monospace, Consolas, monospace';

  function esc(v) {
    return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function svgShell(w, h, body, cls) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" class="latex-fig ${cls || ''}" role="img">${body}</svg>`;
  }

  /* 1. StrasGPT : graphe pgfplots à deux courbes (Prefill vs Decode selon la taille du modèle) */
  function strasgptPlot(lang, compact) {
    const W = 400, H = compact ? 156 : 220;
    const m = { l: 44, r: 16, t: compact ? 14 : 20, b: compact ? 28 : 34 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const models = ['1B', '3B', '8B', '12B', '24B'];
    const prefill = [29.51, 28.37, 41.52, 51.13, 55.45];
    const decode = [4.22, 4.58, 10.68, 13.59, 22.15];
    const xPos = (i) => m.l + (pw * (i + 0.35)) / (models.length - 0.3);
    const yPos = (v) => m.t + ph * (1 - v / 60);

    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    [0, 20, 40, 60].forEach((yv) => {
      const y = yPos(yv).toFixed(1);
      g += `<line x1="${m.l}" y1="${y}" x2="${W - m.r}" y2="${y}" stroke="#e4e1d9" stroke-dasharray="2,2" stroke-width="0.7"/>`;
      g += `<line x1="${m.l - 3}" y1="${y}" x2="${m.l}" y2="${y}" stroke="#222" stroke-width="0.8"/>`;
      g += `<text x="${m.l - 6}" y="${+y + 3}" text-anchor="end" font-family="${S}" font-size="9" fill="#333">${yv}×</text>`;
    });
    models.forEach((lbl, i) => {
      const x = xPos(i).toFixed(1);
      g += `<line x1="${x}" y1="${m.t}" x2="${x}" y2="${m.t + ph}" stroke="#eeeae2" stroke-dasharray="2,2" stroke-width="0.6"/>`;
      g += `<line x1="${x}" y1="${m.t + ph}" x2="${x}" y2="${m.t + ph + 3}" stroke="#222" stroke-width="0.8"/>`;
      g += `<text x="${x}" y="${m.t + ph + 13}" text-anchor="middle" font-family="${S}" font-size="9" fill="#222">${lbl}</text>`;
    });

    const pPts = prefill.map((v, i) => `${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`).join(' ');
    const dPts = decode.map((v, i) => `${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`).join(' ');
    g += `<polyline fill="none" stroke="var(--fig-accent, #8a4b2a)" stroke-width="1.5" points="${pPts}"/>`;
    g += `<polyline fill="none" stroke="#333" stroke-width="1.2" stroke-dasharray="4,2.5" points="${dPts}"/>`;

    prefill.forEach((v, i) => {
      const x = xPos(i), y = yPos(v);
      g += `<rect x="${(x - 2.6).toFixed(1)}" y="${(y - 2.6).toFixed(1)}" width="5.2" height="5.2" fill="var(--fig-accent, #8a4b2a)"/>`;
      if (!compact) g += `<text x="${x.toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-family="${S}" font-size="8.2" fill="var(--fig-accent, #8a4b2a)">${v}</text>`;
    });
    decode.forEach((v, i) => {
      const x = xPos(i), y = yPos(v);
      g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="#fff" stroke="#222" stroke-width="1.1"/>`;
      if (!compact) g += `<text x="${x.toFixed(1)}" y="${(y + 11).toFixed(1)}" text-anchor="middle" font-family="${S}" font-size="8" fill="#444">${v}</text>`;
    });

    /* Cadre pgfplots + légende */
    g += `<rect x="${m.l}" y="${m.t}" width="${pw}" height="${ph}" fill="none" stroke="#222" stroke-width="0.85"/>`;
    const lx = m.l + 8, ly = m.t + 6;
    g += `<rect x="${lx}" y="${ly}" width="${compact ? 112 : 126}" height="28" fill="#fff" stroke="#999" stroke-width="0.6"/>`;
    g += `<line x1="${lx + 5}" y1="${ly + 9}" x2="${lx + 21}" y2="${ly + 9}" stroke="var(--fig-accent, #8a4b2a)" stroke-width="1.4"/>`;
    g += `<rect x="${lx + 11}" y="${ly + 6.8}" width="4.4" height="4.4" fill="var(--fig-accent, #8a4b2a)"/>`;
    g += `<text x="${lx + 26}" y="${ly + 12}" font-family="${S}" font-size="8.5" fill="#222">${lang === 'fr' ? 'Préremplissage' : 'Prefill'}</text>`;
    g += `<line x1="${lx + 5}" y1="${ly + 20}" x2="${lx + 21}" y2="${ly + 20}" stroke="#222" stroke-width="1.1" stroke-dasharray="3,2"/>`;
    g += `<circle cx="${lx + 13}" cy="${ly + 20}" r="2.2" fill="#fff" stroke="#222" stroke-width="1"/>`;
    g += `<text x="${lx + 26}" y="${ly + 23}" font-family="${S}" font-size="8.5" fill="#222">${lang === 'fr' ? 'Décodage' : 'Decode'}</text>`;

    if (!compact) {
      g += `<text x="${m.l + pw / 2}" y="${H - 4}" text-anchor="middle" font-family="${F}" font-style="italic" font-size="10" fill="#222">${lang === 'fr' ? 'Paramètres du modèle' : 'Model size'}</text>`;
    }
    return svgShell(W, H, g);
  }

  /* 2a. Tower Defense : courbes pgfplots exactes calculées depuis waveCreator.json */
  function towerWavesPlot(lang, compact) {
    const W = 400, H = compact ? 156 : 220;
    const m = { l: 44, r: 16, t: compact ? 14 : 20, b: compact ? 28 : 34 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const rounds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const qReg = rounds.map((r) => 50 + Math.floor(10 * r) + Math.floor(Math.pow(r, 1.05)));
    const qFast = rounds.map((r) => Math.floor(1.5 * r) + Math.floor(Math.pow(r, 3.0)));
    const qHeavy = rounds.map((r) =>
      Math.floor(0.5 * r) + Math.floor(Math.pow(r, 1.2)) +
      Math.floor(1.0 * r) + Math.floor(Math.pow(r, 1.05)) +
      Math.floor(0.5 * r) + Math.floor(Math.pow(r, 1.15)) +
      Math.floor(0.2 * r) + Math.floor(Math.pow(r, 1.25))
    );
    const maxY = 1050;
    const xPos = (i) => m.l + (pw * (i + 0.35)) / (rounds.length - 0.3);
    const yPos = (v) => m.t + ph * (1 - v / maxY);

    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    [0, 250, 500, 750, 1000].forEach((yv) => {
      const y = yPos(yv).toFixed(1);
      g += `<line x1="${m.l}" y1="${y}" x2="${W - m.r}" y2="${y}" stroke="#e4e1d9" stroke-dasharray="2,2" stroke-width="0.7"/>`;
      g += `<text x="${m.l - 5}" y="${+y + 3}" text-anchor="end" font-family="${S}" font-size="8.5" fill="#333">${yv}</text>`;
    });
    rounds.forEach((r, i) => {
      const x = xPos(i).toFixed(1);
      g += `<line x1="${x}" y1="${m.t + ph}" x2="${x}" y2="${m.t + ph + 3}" stroke="#222" stroke-width="0.8"/>`;
      g += `<text x="${x}" y="${m.t + ph + 13}" text-anchor="middle" font-family="${S}" font-size="8.5" fill="#222">${r}</text>`;
    });

    const mkPts = (arr) => arr.map((v, i) => `${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`).join(' ');
    g += `<polyline fill="none" stroke="var(--fig-accent, #8a4b2a)" stroke-width="1.5" points="${mkPts(qFast)}"/>`;
    g += `<polyline fill="none" stroke="#222" stroke-width="1.2" points="${mkPts(qReg)}"/>`;
    g += `<polyline fill="none" stroke="#777" stroke-width="1.1" stroke-dasharray="3.5,2.5" points="${mkPts(qHeavy)}"/>`;

    qFast.forEach((v, i) => {
      g += `<circle cx="${xPos(i).toFixed(1)}" cy="${yPos(v).toFixed(1)}" r="2.2" fill="var(--fig-accent, #8a4b2a)"/>`;
    });
    qReg.forEach((v, i) => {
      g += `<rect x="${(xPos(i) - 2).toFixed(1)}" y="${(yPos(v) - 2).toFixed(1)}" width="4" height="4" fill="#222"/>`;
    });

    /* Point de croisement manche 5 -> 6 */
    const cx = xPos(4.5), cy = yPos(180);
    g += `<line x1="${xPos(5).toFixed(1)}" y1="${m.t}" x2="${xPos(5).toFixed(1)}" y2="${m.t + ph}" stroke="var(--fig-accent, #8a4b2a)" stroke-width="0.6" stroke-dasharray="2,2"/>`;
    g += `<rect x="${m.l}" y="${m.t}" width="${pw}" height="${ph}" fill="none" stroke="#222" stroke-width="0.85"/>`;

    const lx = m.l + 8, ly = m.t + 6;
    g += `<rect x="${lx}" y="${ly}" width="${compact ? 140 : 162}" height="38" fill="#fff" stroke="#999" stroke-width="0.6"/>`;
    g += `<line x1="${lx + 5}" y1="${ly + 9}" x2="${lx + 19}" y2="${ly + 9}" stroke="var(--fig-accent, #8a4b2a)" stroke-width="1.4"/>`;
    g += `<text x="${lx + 24}" y="${ly + 12}" font-family="${S}" font-size="8.2" fill="#222">Fast (1.5r + r³)</text>`;
    g += `<line x1="${lx + 5}" y1="${ly + 20}" x2="${lx + 19}" y2="${ly + 20}" stroke="#222" stroke-width="1.2"/>`;
    g += `<text x="${lx + 24}" y="${ly + 23}" font-family="${S}" font-size="8.2" fill="#222">Regular (50+10r+r¹·⁰⁵)</text>`;
    g += `<line x1="${lx + 5}" y1="${ly + 31}" x2="${lx + 19}" y2="${ly + 31}" stroke="#777" stroke-width="1.1" stroke-dasharray="3,2"/>`;
    g += `<text x="${lx + 24}" y="${ly + 34}" font-family="${S}" font-size="8.2" fill="#444">${lang === 'fr' ? 'Armure & aériens' : 'Armored & flying'}</text>`;

    if (!compact) {
      g += `<text x="${m.l + pw / 2}" y="${H - 4}" text-anchor="middle" font-family="${F}" font-style="italic" font-size="10" fill="#222">${lang === 'fr' ? 'Vague r (waveCreator.json)' : 'Wave index r (waveCreator.json)'}</text>`;
    }
    return svgShell(W, H, g);
  }

  /* 2b. Tower Defense : arbre TikZ réel de sniper.json */
  function towerTreeTikz(lang) {
    const W = 460, H = 190;
    const nodes = [
      { id: 'base', x: 230, y: 24, t: 'Base Sniper (100$)', s: 'Crit, FTLProj' },
      { id: 'hc', x: 120, y: 80, t: 'Heavy Caliber (150$)', s: 'Damage' },
      { id: 'ts', x: 340, y: 80, t: 'Thermal Scope (200$)', s: 'Range' },
      { id: 'am', x: 64, y: 142, t: 'Anti-Materiel', s: 'ArmorPiercing' },
      { id: 'hh', x: 174, y: 142, t: 'Headhunter', s: 'Crit' },
      { id: 'ee', x: 286, y: 142, t: 'Eagle Eye', s: 'SniperScope' },
      { id: 'sw', x: 396, y: 142, t: 'Sky Watcher', s: 'AntiAir' }
    ];
    const edges = [['base', 'hc'], ['base', 'ts'], ['hc', 'am'], ['hc', 'hh'], ['ts', 'ee'], ['ts', 'sw']];
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    edges.forEach(([a, b]) => {
      g += `<line x1="${byId[a].x}" y1="${byId[a].y + 13}" x2="${byId[b].x}" y2="${byId[b].y - 13}" stroke="#444" stroke-width="0.9"/>`;
    });
    nodes.forEach((n) => {
      const w = n.id === 'base' ? 128 : 104;
      g += `<rect x="${n.x - w / 2}" y="${n.y - 13}" width="${w}" height="26" fill="#fff" stroke="var(--fig-accent, #8a4b2a)" stroke-width="0.95"/>`;
      g += `<text x="${n.x}" y="${n.y - 1}" text-anchor="middle" font-family="${S}" font-size="8.2" font-weight="600" fill="#222">${esc(n.t)}</text>`;
      g += `<text x="${n.x}" y="${n.y + 9}" text-anchor="middle" font-family="${M}" font-size="7.4" fill="var(--fig-accent, #8a4b2a)">${esc(n.s)}</text>`;
    });
    g += `<text x="${W / 2}" y="${H - 10}" text-anchor="middle" font-family="${F}" font-style="italic" font-size="9.5" fill="#555">→ leaf children: Hair Trigger (AttackSpeed, 270$)</text>`;
    return svgShell(W, H, g);
  }

  /* 3. AFSTAT : arbre syntaxique minimaliste style TikZ (et extrait code réel dans modale) */
  function afstatAstTikz(lang) {
    const W = 400, H = 156;
    const nodes = [
      { id: 'cmd', x: 200, y: 20, l: 'FILE', mono: true },
      { id: 'src', x: 74, y: 66, l: 'SOURCE', mono: true },
      { id: 'flt', x: 200, y: 66, l: 'FILTER', mono: true },
      { id: 'anz', x: 326, y: 66, l: 'ANALYZE', mono: true },
      { id: 'l1', x: 74, y: 118, l: 'employees.csv', mono: true },
      { id: 'l2', x: 168, y: 118, l: 'dept == "R&D"', mono: true },
      { id: 'l3', x: 256, y: 118, l: 'mean', mono: true },
      { id: 'l4', x: 342, y: 118, l: 'summary salary', mono: true }
    ];
    const edges = [['cmd', 'src'], ['cmd', 'flt'], ['cmd', 'anz'], ['src', 'l1'], ['flt', 'l2'], ['anz', 'l3'], ['anz', 'l4']];
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    edges.forEach(([a, b]) => {
      g += `<line x1="${byId[a].x}" y1="${byId[a].y + 10}" x2="${byId[b].x}" y2="${byId[b].y - 10}" stroke="#333" stroke-width="0.9"/>`;
    });
    nodes.forEach((n, idx) => {
      const w = idx > 3 ? 82 : 66;
      const stroke = idx === 0 ? 'var(--fig-accent, #8a4b2a)' : '#333';
      g += `<rect x="${n.x - w / 2}" y="${n.y - 10}" width="${w}" height="20" fill="#fff" stroke="${stroke}" stroke-width="${idx === 0 ? 1.2 : 0.85}"/>`;
      g += `<text x="${n.x}" y="${n.y + 3}" text-anchor="middle" font-family="${M}" font-size="8.2" fill="#222">${esc(n.l)}</text>`;
    });
    g += `<text x="${W / 2}" y="${H - 8}" text-anchor="middle" font-family="${F}" font-style="italic" font-size="9.5" fill="#555">${lang === 'fr' ? 'Dérivation LALR (afstat.y) avant émission C' : 'LALR derivation (afstat.y) prior to C emission'}</text>`;
    return svgShell(W, H, g);
  }

  /* 4. SDF / BVH / Marching Cubes : isolignes réelles f(x,y) par Marching Squares en JS */
  function sdfIsolinesTikz(lang, compact) {
    const W = 400, H = compact ? 156 : 210;
    const m = { l: 26, r: 16, t: 14, b: 22 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const smin = (a, b, k) => {
      const h = Math.max(k - Math.abs(a - b), 0) / k;
      return Math.min(a, b) - h * h * k * 0.25;
    };
    const sdBox = (x, y, bx, by) => {
      const dx = Math.abs(x) - bx, dy = Math.abs(y) - by;
      return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(Math.max(dx, dy), 0);
    };
    const field = (x, y) => {
      const d1 = Math.hypot(x + 0.55, y) - 0.55;
      const d2 = sdBox(x - 0.52, y, 0.52, 0.44);
      return smin(d1, d2, 0.42);
    };

    const nx = 68, ny = 42;
    const xmin = -1.75, xmax = 1.75, ymin = -1.05, ymax = 1.05;
    const sx = (x) => m.l + ((x - xmin) / (xmax - xmin)) * pw;
    const sy = (y) => m.t + ((ymax - y) / (ymax - ymin)) * ph;

    const vals = [];
    for (let j = 0; j <= ny; j++) {
      const y = ymin + (j / ny) * (ymax - ymin);
      const row = [];
      for (let i = 0; i <= nx; i++) {
        const x = xmin + (i / nx) * (xmax - xmin);
        row.push(field(x, y));
      }
      vals.push(row);
    }

    function contour(iso, color, width, dash) {
      let segs = '';
      for (let j = 0; j < ny; j++) {
        const y0 = ymin + (j / ny) * (ymax - ymin);
        const y1 = ymin + ((j + 1) / ny) * (ymax - ymin);
        for (let i = 0; i < nx; i++) {
          const x0 = xmin + (i / nx) * (xmax - xmin);
          const x1 = xmin + ((i + 1) / nx) * (xmax - xmin);
          const v = [vals[j][i], vals[j][i + 1], vals[j + 1][i + 1], vals[j + 1][i]];
          const p = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
          const pts = [];
          for (let e = 0; e < 4; e++) {
            const a = v[e] - iso, b = v[(e + 1) % 4] - iso;
            if ((a < 0 && b >= 0) || (b < 0 && a >= 0)) {
              const t = a / (a - b);
              pts.push([
                sx(p[e][0] + t * (p[(e + 1) % 4][0] - p[e][0])),
                sy(p[e][1] + t * (p[(e + 1) % 4][1] - p[e][1]))
              ]);
            }
          }
          if (pts.length >= 2) {
            segs += `<line x1="${pts[0][0].toFixed(1)}" y1="${pts[0][1].toFixed(1)}" x2="${pts[1][0].toFixed(1)}" y2="${pts[1][1].toFixed(1)}" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
          }
        }
      }
      return segs;
    }

    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    g += contour(-0.22, '#cfc9be', 0.75, '2,2');
    g += contour(0.18, '#ccc6bb', 0.75, '');
    g += contour(0.42, '#dedad2', 0.7, '');
    g += contour(0.0, 'var(--fig-accent, #8a4b2a)', 1.75, '');

    /* Boîtes BVH des 2 primitives */
    g += `<rect x="${sx(-1.12).toFixed(1)}" y="${sy(0.57).toFixed(1)}" width="${(sx(0.02) - sx(-1.12)).toFixed(1)}" height="${(sy(-0.57) - sy(0.57)).toFixed(1)}" fill="none" stroke="#666" stroke-width="0.7" stroke-dasharray="3,2"/>`;
    g += `<rect x="${sx(-0.02).toFixed(1)}" y="${sy(0.46).toFixed(1)}" width="${(sx(1.06) - sx(-0.02)).toFixed(1)}" height="${(sy(-0.46) - sy(0.46)).toFixed(1)}" fill="none" stroke="#666" stroke-width="0.7" stroke-dasharray="3,2"/>`;
    g += `<rect x="${m.l}" y="${m.t}" width="${pw}" height="${ph}" fill="none" stroke="#222" stroke-width="0.85"/>`;
    g += `<text x="${m.l + 6}" y="${m.t + 12}" font-family="${F}" font-style="italic" font-size="9.5" fill="#222">f(x) = SmoothUnion(d₁, d₂, k) = 0</text>`;
    if (!compact) {
      g += `<text x="${W - m.r - 4}" y="${H - 6}" text-anchor="end" font-family="${S}" font-size="8.2" fill="#555">${lang === 'fr' ? 'Pointillés : AABB BVH · Trait plein : isosurface f = 0' : 'Dashed: BVH AABBs · Solid: zero level-set f = 0'}</text>`;
    }
    return svgShell(W, H, g);
  }

  /* 5. OpenGL 4 : coupe isométrique heightmap + plan d'eau calculée en JS */
  function openglTerrainTikz(lang, compact) {
    const W = 400, H = compact ? 156 : 210;
    const cols = 15, rows = 11;
    const ox = W * 0.5, oy = H * 0.62;
    const scaleX = 11.5, scaleY = 8.0, scaleZ = 22;
    const hVal = (u, v) => {
      const r1 = Math.exp(-((u - 0.35) ** 2 + (v + 0.25) ** 2) * 3.4) * 1.15;
      const r2 = 0.28 * Math.sin(u * 2.4) * Math.cos(v * 2.1);
      return r1 + r2 - 0.12;
    };
    const proj = (x, y, z) => [ox + (x - y) * scaleX, oy + (x + y) * 0.48 * scaleY - z * scaleZ];

    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    /* Plan d'eau z = 0 */
    const wPts = [proj(-5, -4, 0), proj(5, -4, 0), proj(5, 4, 0), proj(-5, 4, 0)]
      .map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    g += `<polygon points="${wPts}" fill="rgba(138, 75, 42, 0.08)" stroke="var(--fig-accent, #8a4b2a)" stroke-width="0.9" stroke-dasharray="3,2"/>`;

    const grid = [];
    for (let j = 0; j <= rows; j++) {
      const row = [];
      for (let i = 0; i <= cols; i++) {
        const u = (i / cols) * 2 - 1, v = (j / rows) * 2 - 1;
        row.push(proj(u * 5, v * 4, hVal(u, v)));
      }
      grid.push(row);
    }
    for (let j = 0; j <= rows; j++) {
      const d = grid[j].map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
      g += `<path d="${d}" fill="none" stroke="#2a2a2a" stroke-width="0.72"/>`;
    }
    for (let i = 0; i <= cols; i++) {
      let d = '';
      for (let j = 0; j <= rows; j++) {
        const p = grid[j][i];
        d += `${j === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)} `;
      }
      g += `<path d="${d}" fill="none" stroke="#666" stroke-width="0.58"/>`;
    }
    g += `<text x="14" y="20" font-family="${F}" font-style="italic" font-size="9.5" fill="#222">z = h(x, y) ${lang === 'fr' ? '· G-Buffer & eau z=0' : '· G-Buffer & water z=0'}</text>`;
    return svgShell(W, H, g);
  }

  /* 6. L3 Géométrie 3D : projection 3D calculée d'une surface de révolution MeshTri */
  function geom3dWireframeTikz(lang, compact) {
    const W = 400, H = compact ? 156 : 210;
    const cx = W * 0.5, cy = H * 0.52;
    const prof = [
      [0.32, -0.78], [0.68, -0.72], [0.56, -0.35], [0.34, 0.0],
      [0.48, 0.36], [0.76, 0.65], [0.64, 0.80]
    ];
    const segs = 16;
    const rotX = 0.42;
    const proj = (x, y, z) => {
      const y1 = y * Math.cos(rotX) - z * Math.sin(rotX);
      return [cx + x * 90, cy + y1 * 75];
    };

    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    g += `<line x1="${cx}" y1="12" x2="${cx}" y2="${H - 12}" stroke="#999" stroke-width="0.75" stroke-dasharray="3,2"/>`;
    g += `<text x="${cx + 6}" y="20" font-family="${F}" font-style="italic" font-size="9.5" fill="#555">Δ</text>`;

    const ringPts = prof.map(([r, y]) => {
      const pts = [];
      for (let k = 0; k <= segs; k++) {
        const a = (k / segs) * Math.PI * 2;
        pts.push(proj(r * Math.cos(a), y, r * Math.sin(a)));
      }
      return pts;
    });

    for (let p = 0; p < ringPts.length; p++) {
      const d = ringPts[p].map((pt, k) => `${k === 0 ? 'M' : 'L'}${pt[0].toFixed(1)},${pt[1].toFixed(1)}`).join(' ');
      g += `<path d="${d}" fill="none" stroke="var(--fig-accent, #2b5b4e)" stroke-width="0.9"/>`;
    }
    for (let k = 0; k < segs; k++) {
      let d = '';
      for (let p = 0; p < ringPts.length; p++) {
        const pt = ringPts[p][k];
        d += `${p === 0 ? 'M' : 'L'}${pt[0].toFixed(1)},${pt[1].toFixed(1)} `;
      }
      g += `<path d="${d}" fill="none" stroke="${k === 0 ? '#111' : '#555'}" stroke-width="${k === 0 ? 1.5 : 0.65}"/>`;
    }
    if (!compact) {
      g += `<text x="14" y="${H - 8}" font-family="${F}" font-style="italic" font-size="9" fill="#333">${lang === 'fr' ? 'Balayage θ ∈ [0, 2π] d\'un profil 2D (MeshTri)' : 'Rotational sweep θ ∈ [0, 2π] from 2D profile (MeshTri)'}</text>`;
    }
    return svgShell(W, H, g);
  }

  /* 7. L3 ASE & Réseaux : diagramme de séquence TikZ minimaliste */
  function aseSeqTikz(lang, compact) {
    const W = 400, H = compact ? 156 : 210;
    const cols = [
      { x: 64, label: 'Client' },
      { x: 176, label: 'Socket TCPv6' },
      { x: 288, label: 'Thread POSIX' },
      { x: 356, label: 'SHM / Mutex' }
    ];
    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    g += `<defs><marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L8,4 L0,7 z" fill="#222"/></marker></defs>`;
    cols.forEach((c) => {
      g += `<rect x="${c.x - 36}" y="12" width="72" height="18" fill="#fff" stroke="#222" stroke-width="0.8"/>`;
      g += `<text x="${c.x}" y="24" text-anchor="middle" font-family="${S}" font-size="8" font-weight="600" fill="#222">${c.label}</text>`;
      g += `<line x1="${c.x}" y1="30" x2="${c.x}" y2="${H - 14}" stroke="#888" stroke-dasharray="3,2" stroke-width="0.75"/>`;
    });
    const msgs = [
      [0, 1, 48, 'getaddrinfo() / connect()', false],
      [1, 2, 74, 'accept() → pthread_create()', false],
      [2, 3, 100, 'sem_wait() + mutex_lock()', true],
      [2, 0, 126, 'send(buf, TCPv6) / ack', false]
    ];
    msgs.forEach(([a, b, y, txt, acc]) => {
      if (y > H - 16) return;
      const x1 = cols[a].x, x2 = cols[b].x;
      const stroke = acc ? 'var(--fig-accent, #2b5b4e)' : '#222';
      g += `<line x1="${x1}" y1="${y}" x2="${x2 + (x2 > x1 ? -3 : 3)}" y2="${y}" stroke="${stroke}" stroke-width="1" marker-end="url(#arr)"/>`;
      g += `<text x="${(x1 + x2) / 2}" y="${y - 4}" text-anchor="middle" font-family="${M}" font-size="7.8" fill="${stroke}">${txt}</text>`;
    });
    return svgShell(W, H, g);
  }

  /* 8. League Arena : entonnoir de filtrage pgfplots en sélection */
  function arenaSetPlot(lang, compact) {
    const W = 400, H = compact ? 156 : 200;
    const m = { l: 108, r: 36, t: 18, b: 24 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const rows = lang === 'fr'
      ? [['Data Dragon', 168], ['À valider', 94], ['Champ-Select LCU', 14], ['Enclumes (/anvils)', 3]]
      : [['Data Dragon', 168], ['Remaining todo', 94], ['LCU Champ-Select', 14], ['Anvil favorites', 3]];
    const step = ph / rows.length;
    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    [0, 50, 100, 150].forEach((xv) => {
      const x = (m.l + (xv / 175) * pw).toFixed(1);
      g += `<line x1="${x}" y1="${m.t}" x2="${x}" y2="${m.t + ph}" stroke="#e4e1d9" stroke-dasharray="2,2" stroke-width="0.7"/>`;
      g += `<text x="${x}" y="${m.t + ph + 13}" text-anchor="middle" font-family="${S}" font-size="8" fill="#444">${xv}</text>`;
    });
    rows.forEach(([lbl, val], i) => {
      const y = m.t + i * step + step * 0.22;
      const bh = step * 0.54;
      const bw = Math.max(4, (val / 175) * pw);
      g += `<text x="${m.l - 6}" y="${(y + bh * 0.72).toFixed(1)}" text-anchor="end" font-family="${S}" font-size="8.4" fill="#222">${lbl}</text>`;
      g += `<rect x="${m.l}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${i >= 2 ? 'var(--fig-accent, #143c6e)' : '#b9c5d4'}"/>`;
      g += `<text x="${(m.l + bw + 5).toFixed(1)}" y="${(y + bh * 0.72).toFixed(1)}" font-family="${M}" font-size="8.4" fill="#222">${val}</text>`;
    });
    g += `<rect x="${m.l}" y="${m.t}" width="${pw}" height="${ph}" fill="none" stroke="#222" stroke-width="0.85"/>`;
    return svgShell(W, H, g);
  }

  /* Bloc comparatif listings LaTeX pour AFSTAT dans la modale */
  function renderCodeComparison(lang) {
    return `<div class="code-compare">
      <div>
        <div class="code-cap">${lang === 'fr' ? 'Entrée : script prog7.afs' : 'Input: prog7.afs script'}</div>
        <pre>source emp "employees.csv";
schema s { id integer; department string; salary float; }
associate s with emp;
filter rd = emp where emp.department == "R&amp;D";
analyze rd { summary salary; }</pre>
      </div>
      <div>
        <div class="code-cap">${lang === 'fr' ? 'Sortie générée : transpiler.c → afstat.c' : 'Emitted C output: transpiler.c → afstat.c'}</div>
        <pre>Table *__t0 = load_csv("employees.csv", &amp;__sch0);
Table *__t1 = filter_str(__t0, "department", OP_EQ, "R&amp;D");
analyze_summary(__t1, "salary");</pre>
      </div>
    </div>`;
  }

  const builders = {
    'strasgpt-pgfplot': strasgptPlot,
    'tower-waves-pgfplot': towerWavesPlot,
    'tower-tree-tikz': (lang) => towerTreeTikz(lang),
    'afstat-ast-tikz': (lang) => afstatAstTikz(lang),
    'sdf-isolines-tikz': sdfIsolinesTikz,
    'opengl-terrain-tikz': openglTerrainTikz,
    'geom3d-wireframe-tikz': geom3dWireframeTikz,
    'ase-seq-tikz': aseSeqTikz,
    'arena-set-tikz': arenaSetPlot
  };

  return {
    render: function (id, lang, compact) {
      const fn = builders[id];
      return fn ? fn(lang || 'fr', !!compact) : '';
    },
    renderCodeComparison: renderCodeComparison
  };
})();
