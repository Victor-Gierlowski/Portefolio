# Portfolio — Victor Gierlowski

Site statique bilingue (français / anglais) présentant une sélection de travaux achevés de Master Image et 3D, de Licence (Université de Strasbourg) et de projets personnels. Sans dépendance ni étape de build.

## Structure

- `index.html`, `css/styles.css` : entête latéral fixe, défilement capturé par section (`Projets` / `Parcours & CV`), thèmes clairs adaptatifs (`Master`, `Licence`, `Personnel`, `Tout`)
- `js/figures.js` : figures et graphes vectoriels générés en JS dans le style LaTeX (`pgfplots`, `TikZ`, `listings`)
- `js/data.js` : catalogue bilingue (17 projets : 8 Master, 7 Licence, 2 Personnel), parcours et compétences
- `js/app.js` : changement de langue FR/EN, filtrage, navigation clavier/molette entre sections, modales et aperçu CV
- `assets/` : CV compilés (PDF), rapports de recherche (PDF), captures (et photo de profil optionnelle `assets/images/photo.jpg`)
- `cv_latex/` : sources LaTeX des CV

## Aperçu local

    python -m http.server 8000

## Publication (GitHub Pages)

1. `git push -u origin main`
2. Sur GitHub : Settings, Pages, Source : **GitHub Actions**.
3. Le workflow `.github/workflows/deploy-pages.yml` déploie uniquement les fichiers du site statique (les notes locales comme `TODO.md` restent ignorées).
