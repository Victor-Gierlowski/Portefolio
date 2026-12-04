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
    const W = compact ? 360 : 400, H = compact ? 215 : 225;
    const m = { l: compact ? 42 : 44, r: 16, t: compact ? 16 : 20, b: compact ? 32 : 34 };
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
      g += `<text x="${m.l - 6}" y="${+y + 3}" text-anchor="end" font-family="${S}" font-size="9.5" fill="#333">${yv}×</text>`;
    });
    models.forEach((lbl, i) => {
      const x = xPos(i).toFixed(1);
      g += `<line x1="${x}" y1="${m.t}" x2="${x}" y2="${m.t + ph}" stroke="#eeeae2" stroke-dasharray="2,2" stroke-width="0.6"/>`;
      g += `<line x1="${x}" y1="${m.t + ph}" x2="${x}" y2="${m.t + ph + 3}" stroke="#222" stroke-width="0.8"/>`;
      g += `<text x="${x}" y="${m.t + ph + 14}" text-anchor="middle" font-family="${S}" font-size="9.5" fill="#222">${lbl}</text>`;
    });

    const pPts = prefill.map((v, i) => `${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`).join(' ');
    const dPts = decode.map((v, i) => `${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`).join(' ');
    g += `<polyline fill="none" stroke="var(--fig-accent, #8a4b2a)" stroke-width="1.65" points="${pPts}"/>`;
    g += `<polyline fill="none" stroke="#333" stroke-width="1.25" stroke-dasharray="4,2.5" points="${dPts}"/>`;

    prefill.forEach((v, i) => {
      const x = xPos(i), y = yPos(v);
      g += `<rect x="${(x - 2.8).toFixed(1)}" y="${(y - 2.8).toFixed(1)}" width="5.6" height="5.6" fill="var(--fig-accent, #8a4b2a)"/>`;
      if (!compact) g += `<text x="${x.toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-family="${S}" font-size="8.5" fill="var(--fig-accent, #8a4b2a)">${v}</text>`;
    });
    decode.forEach((v, i) => {
      const x = xPos(i), y = yPos(v);
      g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.8" fill="#fff" stroke="#222" stroke-width="1.1"/>`;
      if (!compact) g += `<text x="${x.toFixed(1)}" y="${(y + 12).toFixed(1)}" text-anchor="middle" font-family="${S}" font-size="8.2" fill="#444">${v}</text>`;
    });

    g += `<rect x="${m.l}" y="${m.t}" width="${pw}" height="${ph}" fill="none" stroke="#222" stroke-width="0.9"/>`;
    const lx = m.l + 8, ly = m.t + 7;
    g += `<rect x="${lx}" y="${ly}" width="${compact ? 118 : 130}" height="31" fill="#fff" stroke="#999" stroke-width="0.65"/>`;
    g += `<line x1="${lx + 6}" y1="${ly + 10}" x2="${lx + 22}" y2="${ly + 10}" stroke="var(--fig-accent, #8a4b2a)" stroke-width="1.5"/>`;
    g += `<rect x="${lx + 11.8}" y="${ly + 7.8}" width="4.4" height="4.4" fill="var(--fig-accent, #8a4b2a)"/>`;
    g += `<text x="${lx + 27}" y="${ly + 13}" font-family="${S}" font-size="9" fill="#222">${lang === 'fr' ? 'Préremplissage' : 'Prefill'}</text>`;
    g += `<line x1="${lx + 6}" y1="${ly + 22}" x2="${lx + 22}" y2="${ly + 22}" stroke="#222" stroke-width="1.15" stroke-dasharray="3,2"/>`;
    g += `<circle cx="${lx + 14}" cy="${ly + 22}" r="2.3" fill="#fff" stroke="#222" stroke-width="1"/>`;
    g += `<text x="${lx + 27}" y="${ly + 25}" font-family="${S}" font-size="9" fill="#222">${lang === 'fr' ? 'Décodage' : 'Decode'}</text>`;

    if (!compact) {
      g += `<text x="${m.l + pw / 2}" y="${H - 4}" text-anchor="middle" font-family="${F}" font-style="italic" font-size="10" fill="#222">${lang === 'fr' ? 'Paramètres du modèle' : 'Model size'}</text>`;
    }
    return svgShell(W, H, g);
  }

  /* 2a. Tower Defense : courbes pgfplots exactes calculées depuis waveCreator.json */
  function towerWavesPlot(lang, compact) {
    const W = compact ? 360 : 400, H = compact ? 215 : 225;
    const m = { l: compact ? 42 : 44, r: 16, t: compact ? 16 : 20, b: compact ? 32 : 34 };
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
      g += `<text x="${m.l - 5}" y="${+y + 3}" text-anchor="end" font-family="${S}" font-size="9" fill="#333">${yv}</text>`;
    });
    rounds.forEach((r, i) => {
      const x = xPos(i).toFixed(1);
      g += `<line x1="${x}" y1="${m.t + ph}" x2="${x}" y2="${m.t + ph + 3}" stroke="#222" stroke-width="0.8"/>`;
      g += `<text x="${x}" y="${m.t + ph + 14}" text-anchor="middle" font-family="${S}" font-size="9" fill="#222">${r}</text>`;
    });

    const mkPts = (arr) => arr.map((v, i) => `${xPos(i).toFixed(1)},${yPos(v).toFixed(1)}`).join(' ');
    g += `<polyline fill="none" stroke="var(--fig-accent, #8a4b2a)" stroke-width="1.65" points="${mkPts(qFast)}"/>`;
    g += `<polyline fill="none" stroke="#222" stroke-width="1.25" points="${mkPts(qReg)}"/>`;
    g += `<polyline fill="none" stroke="#777" stroke-width="1.15" stroke-dasharray="3.5,2.5" points="${mkPts(qHeavy)}"/>`;

    qFast.forEach((v, i) => {
      g += `<circle cx="${xPos(i).toFixed(1)}" cy="${yPos(v).toFixed(1)}" r="2.4" fill="var(--fig-accent, #8a4b2a)"/>`;
    });
    qReg.forEach((v, i) => {
      g += `<rect x="${(xPos(i) - 2.1).toFixed(1)}" y="${(yPos(v) - 2.1).toFixed(1)}" width="4.2" height="4.2" fill="#222"/>`;
    });

    g += `<line x1="${xPos(5).toFixed(1)}" y1="${m.t}" x2="${xPos(5).toFixed(1)}" y2="${m.t + ph}" stroke="var(--fig-accent, #8a4b2a)" stroke-width="0.6" stroke-dasharray="2,2"/>`;
    g += `<rect x="${m.l}" y="${m.t}" width="${pw}" height="${ph}" fill="none" stroke="#222" stroke-width="0.9"/>`;

    const lx = m.l + 8, ly = m.t + 7;
    g += `<rect x="${lx}" y="${ly}" width="${compact ? 150 : 165}" height="42" fill="#fff" stroke="#999" stroke-width="0.65"/>`;
    g += `<line x1="${lx + 6}" y1="${ly + 10}" x2="${lx + 20}" y2="${ly + 10}" stroke="var(--fig-accent, #8a4b2a)" stroke-width="1.5"/>`;
    g += `<text x="${lx + 25}" y="${ly + 13}" font-family="${S}" font-size="8.8" fill="#222">Fast (1.5r + r³)</text>`;
    g += `<line x1="${lx + 6}" y1="${ly + 22}" x2="${lx + 20}" y2="${ly + 22}" stroke="#222" stroke-width="1.25"/>`;
    g += `<text x="${lx + 25}" y="${ly + 25}" font-family="${S}" font-size="8.8" fill="#222">Regular (50+10r+r¹·⁰⁵)</text>`;
    g += `<line x1="${lx + 6}" y1="${ly + 34}" x2="${lx + 20}" y2="${ly + 34}" stroke="#777" stroke-width="1.15" stroke-dasharray="3,2"/>`;
    g += `<text x="${lx + 25}" y="${ly + 37}" font-family="${S}" font-size="8.8" fill="#444">${lang === 'fr' ? 'Armure & aériens' : 'Armored & flying'}</text>`;

    if (!compact) {
      g += `<text x="${m.l + pw / 2}" y="${H - 4}" text-anchor="middle" font-family="${F}" font-style="italic" font-size="10" fill="#222">${lang === 'fr' ? 'Vague r (waveCreator.json)' : 'Wave index r (waveCreator.json)'}</text>`;
    }
    return svgShell(W, H, g);
  }

  /* 2b. Tower Defense : arbre TikZ réel de sniper.json */
  function towerTreeTikz(lang) {
    const W = 460, H = 195;
    const nodes = [
      { id: 'base', x: 230, y: 24, t: 'Base Sniper (100$)', s: 'Crit, FTLProj' },
      { id: 'hc', x: 120, y: 82, t: 'Heavy Caliber (150$)', s: 'Damage' },
      { id: 'ts', x: 340, y: 82, t: 'Thermal Scope (200$)', s: 'Range' },
      { id: 'am', x: 64, y: 144, t: 'Anti-Materiel', s: 'ArmorPiercing' },
      { id: 'hh', x: 174, y: 144, t: 'Headhunter', s: 'Crit' },
      { id: 'ee', x: 286, y: 144, t: 'Eagle Eye', s: 'SniperScope' },
      { id: 'sw', x: 396, y: 144, t: 'Sky Watcher', s: 'AntiAir' }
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
      g += `<text x="${n.x}" y="${n.y - 1}" text-anchor="middle" font-family="${S}" font-size="8.4" font-weight="600" fill="#222">${esc(n.t)}</text>`;
      g += `<text x="${n.x}" y="${n.y + 9}" text-anchor="middle" font-family="${M}" font-size="7.6" fill="var(--fig-accent, #8a4b2a)">${esc(n.s)}</text>`;
    });
    g += `<text x="${W / 2}" y="${H - 10}" text-anchor="middle" font-family="${F}" font-style="italic" font-size="9.5" fill="#555">→ leaf children: Hair Trigger (AttackSpeed, 270$)</text>`;
    return svgShell(W, H, g);
  }

  /* 3. AFSTAT : arbre syntaxique minimaliste style TikZ */
  function afstatAstTikz(lang, compact) {
    const W = compact ? 360 : 400, H = compact ? 215 : 190;
    const cx = W / 2;
    const nodes = [
      { id: 'cmd', x: cx, y: 28, l: 'FILE', w: 66 },
      { id: 'src', x: cx - 108, y: 88, l: 'SOURCE', w: 66 },
      { id: 'flt', x: cx, y: 88, l: 'FILTER', w: 66 },
      { id: 'anz', x: cx + 108, y: 88, l: 'ANALYZE', w: 66 },
      { id: 'l1', x: cx - 108, y: 150, l: 'employees.csv', w: 86 },
      { id: 'l2', x: cx - 18, y: 150, l: 'dept == "R&D"', w: 84 },
      { id: 'l3', x: cx + 70, y: 150, l: 'mean', w: 54 },
      { id: 'l4', x: cx + 136, y: 150, l: 'summary', w: 64 }
    ];
    const edges = [['cmd', 'src'], ['cmd', 'flt'], ['cmd', 'anz'], ['src', 'l1'], ['flt', 'l2'], ['anz', 'l3'], ['anz', 'l4']];
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    edges.forEach(([a, b]) => {
      g += `<line x1="${byId[a].x}" y1="${byId[a].y + 11}" x2="${byId[b].x}" y2="${byId[b].y - 11}" stroke="#333" stroke-width="0.95"/>`;
    });
    nodes.forEach((n, idx) => {
      const stroke = idx === 0 ? 'var(--fig-accent, #8a4b2a)' : '#333';
      g += `<rect x="${n.x - n.w / 2}" y="${n.y - 11}" width="${n.w}" height="22" fill="#fff" stroke="${stroke}" stroke-width="${idx === 0 ? 1.25 : 0.9}"/>`;
      g += `<text x="${n.x}" y="${n.y + 3.5}" text-anchor="middle" font-family="${M}" font-size="8.6" fill="#222">${esc(n.l)}</text>`;
    });
    g += `<text x="${cx}" y="${H - 12}" text-anchor="middle" font-family="${F}" font-style="italic" font-size="9.8" fill="#555">${lang === 'fr' ? 'Dérivation LALR (afstat.y) avant émission C' : 'LALR derivation (afstat.y) prior to C emission'}</text>`;
    return svgShell(W, H, g);
  }

  /* 4. SDF / BVH / Marching Cubes : isolignes réelles f(x,y) par Marching Squares en JS */
  function sdfIsolinesTikz(lang, compact) {
    const W = compact ? 360 : 400, H = compact ? 215 : 220;
    const m = { l: 22, r: 16, t: 16, b: 24 };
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

    const nx = 68, ny = 44;
    const xmin = -1.72, xmax = 1.72, ymin = -1.12, ymax = 1.12;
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
    g += contour(-0.22, '#cfc9be', 0.8, '2,2');
    g += contour(0.18, '#ccc6bb', 0.8, '');
    g += contour(0.42, '#dedad2', 0.75, '');
    g += contour(0.0, 'var(--fig-accent, #8a4b2a)', 1.85, '');

    g += `<rect x="${sx(-1.12).toFixed(1)}" y="${sy(0.57).toFixed(1)}" width="${(sx(0.02) - sx(-1.12)).toFixed(1)}" height="${(sy(-0.57) - sy(0.57)).toFixed(1)}" fill="none" stroke="#666" stroke-width="0.75" stroke-dasharray="3,2"/>`;
    g += `<rect x="${sx(-0.02).toFixed(1)}" y="${sy(0.46).toFixed(1)}" width="${(sx(1.06) - sx(-0.02)).toFixed(1)}" height="${(sy(-0.46) - sy(0.46)).toFixed(1)}" fill="none" stroke="#666" stroke-width="0.75" stroke-dasharray="3,2"/>`;
    g += `<rect x="${m.l}" y="${m.t}" width="${pw}" height="${ph}" fill="none" stroke="#222" stroke-width="0.9"/>`;
    g += `<text x="${m.l + 8}" y="${m.t + 14}" font-family="${F}" font-style="italic" font-size="10" fill="#222">f(x) = SmoothUnion(d₁, d₂, k) = 0</text>`;
    g += `<text x="${W - m.r - 4}" y="${H - 7}" text-anchor="end" font-family="${S}" font-size="8.6" fill="#555">${lang === 'fr' ? 'Pointillés : AABB BVH · Trait fort : f = 0' : 'Dashed: BVH AABBs · Solid: level-set f = 0'}</text>`;
    return svgShell(W, H, g);
  }

  /* 5. OpenGL 4 : coupe isométrique heightmap + plan d'eau calculée en JS */
  function openglTerrainTikz(lang, compact) {
    const W = compact ? 360 : 400, H = compact ? 215 : 220;
    const cols = 15, rows = 11;
    const ox = W * 0.5, oy = H * 0.61;
    const scaleX = compact ? 11.2 : 12.0, scaleY = compact ? 8.2 : 8.6, scaleZ = compact ? 26 : 26;
    const hVal = (u, v) => {
      const r1 = Math.exp(-((u - 0.35) ** 2 + (v + 0.25) ** 2) * 3.4) * 1.15;
      const r2 = 0.28 * Math.sin(u * 2.4) * Math.cos(v * 2.1);
      return r1 + r2 - 0.12;
    };
    const proj = (x, y, z) => [ox + (x - y) * scaleX, oy + (x + y) * 0.48 * scaleY - z * scaleZ];

    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    const wPts = [proj(-5, -4, 0), proj(5, -4, 0), proj(5, 4, 0), proj(-5, 4, 0)]
      .map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    g += `<polygon points="${wPts}" fill="rgba(138, 75, 42, 0.08)" stroke="var(--fig-accent, #8a4b2a)" stroke-width="0.95" stroke-dasharray="3,2"/>`;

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
      g += `<path d="${d}" fill="none" stroke="#2a2a2a" stroke-width="0.78"/>`;
    }
    for (let i = 0; i <= cols; i++) {
      let d = '';
      for (let j = 0; j <= rows; j++) {
        const p = grid[j][i];
        d += `${j === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)} `;
      }
      g += `<path d="${d}" fill="none" stroke="#666" stroke-width="0.62"/>`;
    }
    g += `<text x="14" y="21" font-family="${F}" font-style="italic" font-size="10" fill="#222">z = h(x, y) ${lang === 'fr' ? '· G-Buffer & eau z=0' : '· G-Buffer & water z=0'}</text>`;
    return svgShell(W, H, g);
  }

  /* 6. L3 Géométrie 3D : projection 3D calculée d'une surface de révolution MeshTri */
  function geom3dWireframeTikz(lang, compact) {
    const W = compact ? 360 : 400, H = compact ? 215 : 220;
    const cx = W * 0.5, cy = H * 0.50;
    const prof = [
      [0.32, -0.78], [0.68, -0.72], [0.56, -0.35], [0.34, 0.0],
      [0.48, 0.36], [0.76, 0.65], [0.64, 0.80]
    ];
    const segs = 16;
    const rotX = 0.42;
    const proj = (x, y, z) => {
      const y1 = y * Math.cos(rotX) - z * Math.sin(rotX);
      return [cx + x * 96, cy + y1 * 88];
    };

    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    g += `<line x1="${cx}" y1="14" x2="${cx}" y2="${H - 20}" stroke="#999" stroke-width="0.8" stroke-dasharray="3,2"/>`;
    g += `<text x="${cx + 7}" y="22" font-family="${F}" font-style="italic" font-size="10" fill="#555">Δ</text>`;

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
      g += `<path d="${d}" fill="none" stroke="var(--fig-accent, #2b5b4e)" stroke-width="0.95"/>`;
    }
    for (let k = 0; k < segs; k++) {
      let d = '';
      for (let p = 0; p < ringPts.length; p++) {
        const pt = ringPts[p][k];
        d += `${p === 0 ? 'M' : 'L'}${pt[0].toFixed(1)},${pt[1].toFixed(1)} `;
      }
      g += `<path d="${d}" fill="none" stroke="${k === 0 ? '#111' : '#555'}" stroke-width="${k === 0 ? 1.55 : 0.7}"/>`;
    }
    g += `<text x="14" y="${H - 8}" font-family="${F}" font-style="italic" font-size="9.5" fill="#333">${lang === 'fr' ? 'Balayage θ ∈ [0, 2π] (MeshTri)' : 'Rotational sweep θ ∈ [0, 2π] (MeshTri)'}</text>`;
    return svgShell(W, H, g);
  }

  /* 7a. L3 ASE POSIX : architecture concurrence + Zorglub33 */
  function asePosixArch(lang, compact) {
    const items = [
      { id: 't1', x: 14, y: 12, w: 102, h: 38, t: 'Thread POSIX A', l: ['pthread_create'] },
      { id: 't2', x: 244, y: 12, w: 102, h: 38, t: 'Thread POSIX B', l: ['barrières / files'] },
      { id: 'sy', x: 118, y: 68, w: 124, h: 46, t: 'Synchronisation', l: ['mutex, sem_t, cond'], acc: true },
      { id: 'shm', x: 14, y: 136, w: 158, h: 46, t: 'Mémoire partagée IPC', l: ['shm_open / mmap / philo'], acc: true },
      { id: 'z33', x: 188, y: 136, w: 158, h: 46, t: 'Assembleur Zorglub33', l: ['pile, PGCD, coroutines'] }
    ];
    const arrows = [
      ['t1', 'sy', 'lock / wait', false],
      ['t2', 'sy', 'signal / post', false],
      ['sy', 'shm', 'section critique', false],
      ['sy', 'z33', 'appels / bas niveau', true]
    ];
    return boxes(360, 215, items, arrows, lang === 'fr' ? 'Concurrence POSIX, IPC partagé et assembleur Zorglub33' : 'POSIX concurrency, shared IPC and Zorglub33 assembly');
  }

  /* 7b. L3 Réseaux : protocoles fiables UDP (medium) & sockets IPv4/IPv6 */
  function netProtocolsSeq(lang, compact) {
    const W = compact ? 360 : 400, H = compact ? 215 : 220;
    const cols = compact
      ? [{ x: 56, label: 'Émetteur' }, { x: 180, label: 'Canal (medium)' }, { x: 304, label: 'Récepteur' }]
      : [{ x: 64, label: 'Émetteur' }, { x: 200, label: 'Canal (medium)' }, { x: 336, label: 'Récepteur' }];
    if (lang === 'en') {
      cols[0].label = 'Sender'; cols[1].label = 'Lossy Medium'; cols[2].label = 'Receiver';
    }
    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    g += `<defs><marker id="arr2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L8,4 L0,7 z" fill="#222"/></marker></defs>`;
    cols.forEach((c) => {
      g += `<rect x="${c.x - 42}" y="12" width="84" height="20" fill="#fff" stroke="#222" stroke-width="0.85"/>`;
      g += `<text x="${c.x}" y="25" text-anchor="middle" font-family="${S}" font-size="8.2" font-weight="600" fill="#222">${c.label}</text>`;
      g += `<line x1="${c.x}" y1="32" x2="${c.x}" y2="${H - 22}" stroke="#888" stroke-dasharray="3,2" stroke-width="0.8"/>`;
    });
    const x0 = cols[0].x, xm = cols[1].x, x1 = cols[2].x;
    g += `<line x1="${x0}" y1="54" x2="${x1 - 4}" y2="54" stroke="#222" stroke-width="1" marker-end="url(#arr2)"/>`;
    g += `<text x="${(x0 + xm) / 2}" y="49" text-anchor="middle" font-family="${M}" font-size="8" fill="#222">DATA[0] (UDP)</text>`;
    g += `<line x1="${x1}" y1="80" x2="${x0 + 4}" y2="80" stroke="var(--fig-accent, #2b5b4e)" stroke-width="1" marker-end="url(#arr2)"/>`;
    g += `<text x="${(x0 + xm) / 2}" y="75" text-anchor="middle" font-family="${M}" font-size="8" fill="var(--fig-accent, #2b5b4e)">ACK[0]</text>`;
    g += `<line x1="${x0}" y1="108" x2="${xm - 4}" y2="108" stroke="#999" stroke-width="1" stroke-dasharray="3,2" marker-end="url(#arr2)"/>`;
    g += `<text x="${xm + 6}" y="111" font-family="${M}" font-size="8" fill="#a33">× ${lang === 'fr' ? 'perte (timeout)' : 'drop (timeout)'}</text>`;
    g += `<line x1="${x0}" y1="138" x2="${x1 - 4}" y2="138" stroke="var(--fig-accent, #2b5b4e)" stroke-width="1.15" marker-end="url(#arr2)"/>`;
    g += `<text x="${(x0 + xm) / 2}" y="133" text-anchor="middle" font-family="${M}" font-size="8" fill="var(--fig-accent, #2b5b4e)">${lang === 'fr' ? 'retransm. DATA[1]' : 'resend DATA[1]'}</text>`;
    g += `<line x1="${x0}" y1="170" x2="${x1 - 4}" y2="170" stroke="#222" stroke-width="1" marker-end="url(#arr2)"/>`;
    g += `<text x="${xm}" y="165" text-anchor="middle" font-family="${M}" font-size="7.8" fill="#222">${lang === 'fr' ? 'Sockets TCPv6 : transfert fichier & chat' : 'TCPv6 sockets: file transfer & chat'}</text>`;
    g += `<text x="${W / 2}" y="${H - 7}" text-anchor="middle" font-family="${F}" font-style="italic" font-size="9" fill="#555">${lang === 'fr' ? 'Bit alterné / fenêtre glissante sur UDP et sockets IPv4/IPv6' : 'Alternating bit / sliding window over UDP & IPv4/IPv6 sockets'}</text>`;
    return svgShell(W, H, g);
  }

  /* 8. League Arena : entonnoir de filtrage pgfplots en sélection */
  function arenaSetPlot(lang, compact) {
    const W = compact ? 360 : 400, H = compact ? 215 : 215;
    const m = { l: compact ? 104 : 112, r: 34, t: 18, b: 28 };
    const pw = W - m.l - m.r, ph = H - m.t - m.b;
    const rows = lang === 'fr'
      ? [['Data Dragon', 168], ['À valider', 94], ['Champ-Select LCU', 14], ['Enclumes (/anvils)', 3]]
      : [['Data Dragon', 168], ['Remaining todo', 94], ['LCU Champ-Select', 14], ['Anvil favorites', 3]];
    const step = ph / rows.length;
    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    [0, 50, 100, 150].forEach((xv) => {
      const x = (m.l + (xv / 175) * pw).toFixed(1);
      g += `<line x1="${x}" y1="${m.t}" x2="${x}" y2="${m.t + ph}" stroke="#e4e1d9" stroke-dasharray="2,2" stroke-width="0.7"/>`;
      g += `<text x="${x}" y="${m.t + ph + 14}" text-anchor="middle" font-family="${S}" font-size="8.5" fill="#444">${xv}</text>`;
    });
    rows.forEach(([lbl, val], i) => {
      const y = m.t + i * step + step * 0.22;
      const bh = step * 0.54;
      const bw = Math.max(5, (val / 175) * pw);
      g += `<text x="${m.l - 6}" y="${(y + bh * 0.7).toFixed(1)}" text-anchor="end" font-family="${S}" font-size="8.8" fill="#222">${lbl}</text>`;
      g += `<rect x="${m.l}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${i >= 2 ? 'var(--fig-accent, #143c6e)' : '#b9c5d4'}"/>`;
      g += `<text x="${(m.l + bw + 5).toFixed(1)}" y="${(y + bh * 0.7).toFixed(1)}" font-family="${M}" font-size="8.8" fill="#222">${val}</text>`;
    });
    g += `<rect x="${m.l}" y="${m.t}" width="${pw}" height="${ph}" fill="none" stroke="#222" stroke-width="0.9"/>`;
    return svgShell(W, H, g);
  }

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

  /* Boîtes + flèches génériques style TikZ */
  function boxes(W, H, items, arrows, cap) {
    let g = `<rect width="${W}" height="${H}" fill="#fff"/><defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L8,4 L0,7 z" fill="#333"/></marker></defs>`;
    const by = {};
    items.forEach((b) => { by[b.id] = b; });
    arrows.forEach(([a, b, label, dash]) => {
      const A = by[a], B = by[b];
      const ax = A.x + A.w / 2, ay = A.y + A.h / 2, bx = B.x + B.w / 2, by2 = B.y + B.h / 2;
      let x1 = ax, y1 = ay, x2 = bx, y2 = by2;
      if (Math.abs(bx - ax) > Math.abs(by2 - ay)) { x1 = bx > ax ? A.x + A.w : A.x; x2 = bx > ax ? B.x : B.x + B.w; }
      else { y1 = by2 > ay ? A.y + A.h : A.y; y2 = by2 > ay ? B.y : B.y + B.h; }
      g += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#333" stroke-width="0.9"${dash ? ' stroke-dasharray="3,2"' : ''} marker-end="url(#ah)"/>`;
      if (label) g += `<text x="${(x1 + x2) / 2 + 3}" y="${(y1 + y2) / 2 - 3}" font-family="${S}" font-size="7.6" fill="#555">${esc(label)}</text>`;
    });
    items.forEach((b) => {
      g += `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="#fff" stroke="${b.acc ? 'var(--fig-accent, #8a4b2a)' : '#333'}" stroke-width="${b.acc ? 1.2 : 0.9}"/>`;
      g += `<text x="${b.x + b.w / 2}" y="${b.y + 12}" text-anchor="middle" font-family="${M}" font-size="8.6" font-weight="700" fill="#222">${esc(b.t)}</text>`;
      (b.l || []).forEach((ln, i) => {
        g += `<text x="${b.x + 6}" y="${b.y + 25 + i * 10}" font-family="${M}" font-size="7.4" fill="#555">${esc(ln)}</text>`;
      });
    });
    if (cap) g += `<text x="${W / 2}" y="${H - 6}" text-anchor="middle" font-family="${F}" font-style="italic" font-size="9" fill="#555">${esc(cap)}</text>`;
    return svgShell(W, H, g);
  }

  /* Tower Defense : diagramme des objets (classes) */
  function towerObjects(lang, compact) {
    const items = [
      { id: 's', x: 130, y: 10, w: 100, h: 34, t: 'Session', l: ['vague, argent, PV'], acc: true },
      { id: 'm', x: 10, y: 10, w: 80, h: 34, t: 'Map', l: ['map*.txt'] },
      { id: 'tt', x: 10, y: 80, w: 100, h: 46, t: 'TowerTree', l: ['UpgradeNode*', 'Towers/*.json'], acc: true },
      { id: 't', x: 130, y: 80, w: 100, h: 46, t: 'Tower', l: ['niveau, XP', 'Augment[]'] },
      { id: 'a', x: 250, y: 80, w: 100, h: 46, t: 'Augment', l: ['hooks prefix /', 'postfix'], acc: true },
      { id: 'p', x: 250, y: 150, w: 100, h: 34, t: 'Projectile', l: ['Effect[]'] },
      { id: 'eb', x: 10, y: 150, w: 100, h: 46, t: 'EnemyBlueprint', l: ['Enemies/*.json', 'waveCreator'] },
      { id: 'e', x: 130, y: 150, w: 100, h: 34, t: 'Enemy', l: ['Effect[]'] },
      { id: 'q', x: 250, y: 10, w: 100, h: 34, t: 'QuadTree', l: ['requêtes de portée'] }
    ];
    const arrows = [['s', 'm'], ['s', 'q'], ['s', 'tt', 'instancie'], ['tt', 't', 'crée'], ['t', 'a', 'possède'], ['t', 'p', 'tire'], ['eb', 'e', 'crée'], ['p', 'e', 'touche', true], ['q', 'e', '', true], ['s', 't']];
    return boxes(360, compact ? 215 : 215, items, arrows, lang === 'fr' ? 'Objets du moteur et relations' : 'Engine objects and relations');
  }

  /* Tower Defense : fichiers JSON et structure des améliorations */
  function towerJson(lang) {
    const W = 460, H = 215;
    let g = `<rect width="${W}" height="${H}" fill="#fff"/>`;
    const files = [['Towers/sniper.json', 'baseRange, baseDamage, baseAs,'], ['', 'formes[], upgrades{name,cost,'], ['', 'augments[], children[]}'], ['Enemies/E_Fast.json', 'vitesse, PV, armure, vol, couleur'], ['waveCreator.json', 'type, baseQuantity, linear,'], ['', 'exponentialScaler'], ['map1.txt', 'grille : chemin / tour / mur']];
    g += `<rect x="10" y="12" width="190" height="168" fill="#fff" stroke="#333" stroke-width="0.9"/>`;
    let y = 28;
    files.forEach(([n, d]) => {
      if (n) { y += 4; g += `<text x="18" y="${y}" font-family="${M}" font-size="8.8" font-weight="700" fill="var(--fig-accent, #8a4b2a)">${n}</text>`; y += 11; }
      g += `<text x="26" y="${y}" font-family="${M}" font-size="7.8" fill="#555">${esc(d)}</text>`; y += 11;
    });
    g += `<defs><marker id="ah2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1 L8,4 L0,7 z" fill="#333"/></marker></defs>`;
    g += `<line x1="200" y1="96" x2="232" y2="96" stroke="#333" marker-end="url(#ah2)"/>`;
    g += `<text x="216" y="90" text-anchor="middle" font-family="${M}" font-size="7" fill="#555">load</text>`;
    /* arbre d'upgrades */
    const N = [[345, 24, 'Base (100$)'], [290, 76, 'Heavy (150$)'], [400, 76, 'Scope (200$)'], [262, 128, 'Anti-Mat.'], [320, 128, 'Headhunter'], [380, 128, 'Eagle Eye'], [434, 128, 'Sky Watcher']];
    [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].forEach(([a, b]) => {
      g += `<line x1="${N[a][0]}" y1="${N[a][1] + 9}" x2="${N[b][0]}" y2="${N[b][1] - 9}" stroke="#444" stroke-width="0.8"/>`;
    });
    N.forEach(([x, yy, t]) => {
      g += `<rect x="${x - 28}" y="${yy - 9}" width="56" height="18" fill="#fff" stroke="var(--fig-accent, #8a4b2a)" stroke-width="0.9"/>`;
      g += `<text x="${x}" y="${yy + 3}" text-anchor="middle" font-family="${S}" font-size="7.4" fill="#222">${t}</text>`;
    });
    g += `<text x="345" y="172" text-anchor="middle" font-family="${F}" font-style="italic" font-size="9" fill="#555">UpgradeNode : arbre N-aire, augments par nœud</text>`;
    g += `<text x="${W / 2}" y="${H - 12}" text-anchor="middle" font-family="${F}" font-style="italic" font-size="9.5" fill="#555">${lang === 'fr' ? 'Fichiers de configuration → TowerTree::loadFromFile' : 'Config files → TowerTree::loadFromFile'}</text>`;
    return svgShell(W, H, g);
  }

  /* League Arena : communication client LCU / serveur local / GitHub Pages statique */
  function lcuBridge(lang, compact) {
    const items = [
      { id: 'lol', x: 8, y: 70, w: 100, h: 64, t: 'Client LoL', l: ['LCU HTTPS+WS', 'lockfile : port, mdp'], acc: false },
      { id: 'srv', x: 130, y: 70, w: 100, h: 64, t: 'Serveur local', l: ['Flask 127.0.0.1:5000', 'CORS autorisé'], acc: true },
      { id: 'web', x: 252, y: 70, w: 100, h: 64, t: 'Page statique', l: ['GitHub Pages', 'localStorage'] },
      { id: 'gh', x: 252, y: 10, w: 100, h: 34, t: 'GitHub', l: ['hébergement HTTPS'] }
    ];
    const arrows = [['srv', 'lol', 'lit lockfile + GET', false], ['web', 'srv', 'fetch /api/...', false], ['gh', 'web', 'sert HTML/JS', true]];
    let svg = boxes(360, 215, items, arrows, lang === 'fr' ? 'Les requêtes partent du navigateur, pas de GitHub' : 'Requests originate from the browser, not GitHub');
    return svg;
  }

  const builders = {
    'tower-objects': towerObjects,
    'tower-json': (l) => towerJson(l),
    'lcu-bridge': lcuBridge,
    'strasgpt-pgfplot': strasgptPlot,
    'tower-waves-pgfplot': towerWavesPlot,
    'tower-tree-tikz': (lang) => towerTreeTikz(lang),
    'afstat-ast-tikz': afstatAstTikz,
    'sdf-isolines-tikz': sdfIsolinesTikz,
    'opengl-terrain-tikz': openglTerrainTikz,
    'geom3d-wireframe-tikz': geom3dWireframeTikz,
    'ase-posix-arch': asePosixArch,
    'net-protocols-seq': netProtocolsSeq,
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
