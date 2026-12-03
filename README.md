# Portfolio — Victor Gierlowski

Portfolio statique bilingue (**Français / Anglais**) présentant mes projets de **Master Image & 3D**, de **Licence Informatique** (Université de Strasbourg) et mes **projets personnels**.

Conçu sans framework lourd ni étape de build obligatoire afin d'être hébergé directement et durablement sur **GitHub Pages**.

---

## Aperçu des fonctionnalités

- **3 modes thématiques adaptés aux projets** :
  - **Master · Rendu & HPC** *(par défaut)* : esthétique studio sombre orientée synthèse d'images, accompagnée d'un viewport **WebGL / GLSL interactif** en temps réel (sphère conductrice Cook-Torrance GGX + sphère diélectrique réfractive).
  - **Licence · Systèmes & Web** : thème architectural bleu/émeraude mettant en avant le projet intégrateur **Sunglass Poker** ainsi que les projets C / OpenMP / MPI / POSIX, avec explorateur GLSL d'ensembles de Julia.
  - **Perso · Outils & Modding** : thème dédié aux outils et mods aboutis (**League Arena LCU Tracker**, **TooManyBaro** en C#/.NET 8) avec ray-marching SDF temps réel.
- **Bilingue FR / EN instantané** : textes, métriques, sous-systèmes techniques, légendes des galeries et sélection automatique du CV.
- **CV LaTeX intégrés** : versions PDF compilées (`assets/cv/`) et sources LaTeX complètes (`cv_latex/cv_fr.tex`, `cv_latex/cv_en.tex`).
- **Fiches projets détaillées** : carrousels d'illustrations et de rendus, schémas d'architecture SVG, barres de speedup, extraits techniques et liens vers les rapports PDF.

---

## Structure du dépôt

```text
.
├── index.html                  # Point d'entrée statique unique
├── css/
│   └── styles.css              # Design system responsive & thèmes (Master / Licence / Perso)
├── js/
│   ├── data.js                 # Catalogue bilingue (FR/EN) des projets, parcours et TODO
│   ├── shader-viewport.js      # Shaders GLSL temps réel (GGX PBR, Julia, SDF)
│   └── app.js                  # Contrôleur UI (i18n, filtres, modales, visionneuse CV)
├── assets/
│   ├── cv/                     # CV PDF compilés (FR & EN)
│   ├── docs/                   # Rapports académiques et papier de recherche (PDF)
│   └── images/                 # Rendus OptiX, heatmaps TER, captures et diagrammes SVG
├── cv_latex/                   # Sources LaTeX (.tex) des CV français et anglais
├── TODO.md                     # Feuille de route des ajouts restants
└── .github/workflows/
    └── deploy-pages.yml        # Déploiement automatique vers GitHub Pages
```

---

## Lancer en local

N'importe quel serveur HTTP statique suffit :

```bash
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

---

## Déploiement sur GitHub Pages

1. Pousser la branche `main` sur GitHub (`Victor-Gierlowski/Portefolio`).
2. Dans **Settings → Pages**, choisir **Build and deployment → Source : GitHub Actions**.
3. Chaque `git push` sur `main` déploie automatiquement le site via `.github/workflows/deploy-pages.yml`.
