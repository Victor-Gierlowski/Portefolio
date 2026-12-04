# Portfolio — Victor Gierlowski

Site statique bilingue (français / anglais) présentant les projets de Licence, de Master Image et 3D (Université de Strasbourg) et les projets personnels. Sans dépendance ni étape de build.

## Structure

- `index.html`, `css/styles.css` : page unique, thème clair adaptatif (Licence, Master, Personnel)
- `js/data.js` : contenu bilingue (projets, parcours, compétences)
- `js/app.js` : langue, catégories, fiches détaillées, aperçu des CV
- `assets/` : CV (PDF), rapports (PDF), figures
- `cv_latex/` : sources LaTeX des CV

## Aperçu local

    python -m http.server 8000

## Publication (GitHub Pages)

1. `git push -u origin main`
2. Sur GitHub : Settings, Pages, Source : **GitHub Actions**.
3. Le workflow `.github/workflows/deploy-pages.yml` publie uniquement le site (pas les notes locales).
