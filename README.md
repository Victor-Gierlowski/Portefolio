# Portfolio — Victor Gierlowski

Site statique bilingue (français / anglais) présentant une sélection de travaux achevés de Licence, de Master Image et 3D (Université de Strasbourg) et de projets personnels. Sans dépendance ni étape de build.

## Structure

- `index.html`, `css/styles.css` : page unique claire de style académique, adaptative selon la sélection (`Licence`, `Master`, `Personnel`, `Tout`) en grille 3–4 colonnes
- `js/data.js` : catalogue bilingue (17 projets : 6 Licence, 9 Master, 2 Personnel), parcours et compétences
- `js/app.js` : changement de langue FR/EN, filtrage par catégorie, fiches détaillées modales, aperçu des CV
- `assets/` : CV compilés (PDF), rapports de recherche (PDF), captures et schémas techniques (PNG/SVG/JPG)
- `cv_latex/` : sources LaTeX des CV

## Aperçu local

    python -m http.server 8000

## Publication (GitHub Pages)

1. `git push -u origin main`
2. Sur GitHub : Settings, Pages, Source : **GitHub Actions**.
3. Le workflow `.github/workflows/deploy-pages.yml` déploie uniquement les fichiers du site statique (les notes locales comme `TODO.md` restent ignorées).
