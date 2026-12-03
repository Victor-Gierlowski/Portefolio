# TODO — Feuille de route du Portfolio

Ce document recense ce qu'il reste à compléter, enrichir ou mettre à jour au fil de l'année de **Master 2 Image & 3D**.

---

## 1. Dépôts GitHub & Miroirs GitLab Unistra
- [ ] **Rendre publics (ou exporter proprement sur GitHub)** les dépôts triés en `Master-*` et `Licence-*` actuellement privés ou hébergés uniquement sur `git.unistra.fr` :
  - [ ] `rendutexture` / `Projet_Path_Tracing` (OptiX Path Tracer — attention à exclure les modèles 3D lourds type *Bistro* via `.gitignore` / Git LFS)
  - [ ] `strasgpt-m-1-progpara` (Inférence LLM parallèle MPI/OpenMP/AVX2 — sans les poids `.safetensors`/`.gguf`)
  - [ ] `ter_code` (Pipeline de quantification mixte ZD/LIM — sans les fichiers `.gguf` de plusieurs Go)
  - [ ] `digital-geo-project` (Modeleur implicite SDF + BVH + Marching Cubes)
  - [ ] `m1proggraphique` (Sélection propre des shaders OpenGL 4 : Terrain/Eau, Deferred, Nuages volumétriques Compute)
  - [ ] `projet_tower_def` (Tower Defense C++17 / SDL2)
- [ ] **Ajouter les URL publiques** correspondantes dans le tableau `links` de `js/data.js` une fois les dépôts nettoyés.
- [ ] **Rédiger un `README.md` court avec captures** sur les dépôts qui ont encore le template GitLab par défaut.

## 2. Illustrations & Démos Visuelles Manquantes
- [ ] **OpenGL 4 / Programmation Graphique (`opengl-realtime-shaders`)** : capturer 2–3 images ou courts WebM (scène Terrain + Eau réfléchissante, nuages volumétriques Compute Shader `TP11`, fractale de Mandelbrot `TP10`) et les placer dans `assets/images/opengl/`.
- [ ] **Géométrie Numérique SDF (`digital-geometry-sdf`)** : capturer l'interface ImGui/ImGuizmo montrant une Smooth Union interactive et le maillage Marching Cubes résultant (`assets/images/sdf/`).
- [ ] **Tower Defense C++ (`cpp-tower-defense`)** : prendre une capture d'écran d'une vague en jeu sous SDL2.
- [ ] **TooManyBaro (`toomanybaro`)** & **League Arena (`league-arena-tracker`)** : ajouter une capture d'écran de l'interface en situation réelle dans `assets/images/perso/` pour remplacer l'aperçu d'architecture textuel sur la carte principale.

## 3. Suivi des Projets de Master 2 & Stage
- [ ] **Projet 150h RV — Étude de l'Âgisme (ICube / GAIA)** :
  - [ ] Remplacer le badge `En cours · M2` par la version finale après le jalon V2.0 (fin décembre 2026).
  - [ ] Ajouter les rendus finaux de la scène urbaine unifiée, des expressions faciales **FACS** temps réel et du rapport final.
- [ ] **Stage de fin d'études M2 (2027)** :
  - [ ] Mettre à jour le bandeau de statut en haut du site (`heroStatus` dans `js/data.js`) une fois le stage trouvé puis terminé.
  - [ ] Ajouter une fiche dédiée au sujet de recherche du stage M2 et mettre à jour `cv_latex/cv_fr.tex` & `cv_latex/cv_en.tex` (puis recompiler les PDF dans `assets/cv/`).

## 4. Déploiement GitHub Pages & Finitions Techniques
- [ ] Pousser la branche `main` sur `git@github.com:Victor-Gierlowski/Portefolio.git`.
- [ ] Dans **Settings → Pages** sur GitHub, sélectionner **Source : GitHub Actions** (le workflow `.github/workflows/deploy-pages.yml` est déjà prêt).
- [ ] Ajouter une image d'aperçu social OpenGraph (`og:image`, ex. `assets/images/optix/bistro-custom.jpg`) avec l'URL finale GitHub Pages.
- [ ] *(Optionnel)* Compiler une petite démo WebAssembly (Emscripten) d'un projet C++/OpenGL ou SDF directement jouable dans un onglet dédié.
