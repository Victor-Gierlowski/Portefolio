/* ==========================================================================
   Victor Gierlowski — Bilingual Portfolio Data (FR / EN)
   Curated across Master (Rendering, HPC & AI), Licence (Systems & Web), Perso
   ========================================================================== */

window.PORTFOLIO_DATA = {
  ui: {
    fr: {
      navRole: "M2 Image & 3D · Unistra",
      navProjects: "Projets",
      navCv: "Parcours & CV",
      navRoadmap: "Feuille de route",
      headerCvBtn: "CV PDF",
      cvPdfHref: "assets/cv/CV_Victor_Gierlowski_FR.pdf",

      heroStatus: "Recherche de stage de fin d'études — Recherche / R&D Rendu 3D, HPC & IA",
      heroTitle: "Rendu physique, <span class=\"accent-text\">calcul haute performance</span> &amp; architectures temps réel.",
      heroLead: "Étudiant en Master 2 Informatique — Image et 3D à l'Université de Strasbourg. Je développe des moteurs de synthèse d'images (OptiX, OpenGL/GLSL), des pipelines d'inférence distribués (C, OpenMP, MPI, AVX2) et des applications interactives.",
      ctaExplore: "Explorer les projets",
      ctaCvFr: "CV Français (LaTeX)",
      ctaCvEn: "English CV (LaTeX)",

      stats: [
        { value: "55.45×", label: "Speedup MPI/AVX2 sur LLM 24B (20/20)" },
        { value: "−75 %", label: "Empreinte VRAM (Qwen-14B sur GPU 10 Go)" },
        { value: "OptiX · GLSL", label: "Path Tracing Monte Carlo & Rendu PBR" }
      ],

      modes: {
        master: {
          tab: "Master · Rendu & HPC",
          contextTitle: "Mode Master — Synthèse d'Images, Calcul Parallèle & IA",
          contextDesc: "Rendu photoréaliste par lancer de chemins (OptiX, Cook-Torrance GGX), shaders OpenGL/Compute, géométrie implicite SDF, parallélisation MPI/AVX2 et quantification de LLM.",
          shaderLabel: "<strong>GLSL</strong> · Ray-Tracing Cook-Torrance GGX &amp; Diélectrique",
          shaderHint: "Souris : direction lumineuse",
          paramLabel: "α (GGX)"
        },
        licence: {
          tab: "Licence · Systèmes & Web",
          contextTitle: "Mode Licence — Ingénierie Logicielle, Concurrence & Fondamentaux",
          contextDesc: "Architecture temps réel full-stack (Sunglass Poker), ensembles de Julia sous OpenMP/MPI, modélisation géométrique 3D, systèmes POSIX et pile réseau TCP/UDP.",
          shaderLabel: "<strong>GLSL</strong> · Ensemble Fractal de Julia Temps Réel",
          shaderHint: "Souris : constante complexe c",
          paramLabel: "Zoom"
        },
        perso: {
          tab: "Perso · Outils & Modding",
          contextTitle: "Mode Perso — Outils Joueurs, API Locales & Modding C#",
          contextDesc: "Projets personnels aboutis sur GitHub : compagnon web/WebSocket connecté à l'API locale Riot LCU et mod d'interface complet en C# (.NET 8 / Harmony) pour Barotrauma.",
          shaderLabel: "<strong>GLSL</strong> · Cristal SDF par Ray-Marching",
          shaderHint: "Souris : orbite 3D",
          paramLabel: "Morph SDF"
        },
        all: {
          tab: "Tout voir",
          contextTitle: "Vue Globale — Master, Licence & Projets Personnels",
          contextDesc: "Sélection complète des projets académiques, de recherche et personnels les plus représentatifs.",
          shaderLabel: "<strong>GLSL</strong> · Ray-Tracing Cook-Torrance GGX &amp; Diélectrique",
          shaderHint: "Souris : direction lumineuse",
          paramLabel: "α (GGX)"
        }
      },

      openDetails: "Détails & visuels →",
      submodulesTitle: "Sous-systèmes & briques techniques",
      techHighlightTitle: "Extrait technique / Formulation",
      cvEyebrow: "Parcours Académique & Compétences",
      cvTitle: "Formation, Expériences & CV LaTeX",
      cvSubtitle: "Consultez ou téléchargez directement mon CV académique composé en LaTeX (versions française et anglaise, avec code source .tex disponible dans le dépôt).",
      cvTabFr: "Version Française",
      cvTabEn: "English Version",
      cvDownload: "Télécharger PDF",
      cvSource: "Source .tex",

      todoEyebrow: "Suivi & Prochaines Étapes",
      todoTitle: "TODO — Feuille de route du portfolio",
      todoSubtitle: "Points identifiés pour enrichir progressivement ce portfolio au fil de la fin du Master 2 (voir également le fichier TODO.md versionné).",
      footerNote: "Master 2 Image & 3D — Université de Strasbourg"
    },

    en: {
      navRole: "M.Sc. Computer Graphics · Unistra",
      navProjects: "Projects",
      navCv: "Background & CV",
      navRoadmap: "Roadmap",
      headerCvBtn: "CV PDF",
      cvPdfHref: "assets/cv/CV_Victor_Gierlowski_EN.pdf",

      heroStatus: "Seeking a Research-Oriented End-of-Studies Internship (3D Rendering, HPC & AI)",
      heroTitle: "Physically-based rendering, <span class=\"accent-text\">high-performance computing</span> &amp; real-time systems.",
      heroLead: "2nd-year Master's student in Image & 3D Computer Graphics at the University of Strasbourg. I build Monte Carlo & real-time renderers (OptiX, OpenGL/GLSL), distributed LLM inference engines (C, OpenMP, MPI, AVX2), and interactive software.",
      ctaExplore: "Explore projects",
      ctaCvFr: "French CV (LaTeX)",
      ctaCvEn: "English CV (LaTeX)",

      stats: [
        { value: "55.45×", label: "MPI/AVX2 Speedup on 24B LLM (20/20)" },
        { value: "−75%", label: "VRAM footprint (Qwen-14B on 10 GB GPU)" },
        { value: "OptiX · GLSL", label: "Monte Carlo Path Tracing & PBR Shading" }
      ],

      modes: {
        master: {
          tab: "Master's · Rendering & HPC",
          contextTitle: "Master's Mode — Computer Graphics, Parallel Computing & AI",
          contextDesc: "Photorealistic Monte Carlo path tracing (OptiX, Cook-Torrance GGX), OpenGL/Compute shaders, SDF implicit geometry, MPI/AVX2 parallelization, and LLM quantization.",
          shaderLabel: "<strong>GLSL</strong> · Cook-Torrance GGX &amp; Dielectric Ray-Tracing",
          shaderHint: "Move mouse: light direction",
          paramLabel: "α (GGX)"
        },
        licence: {
          tab: "Bachelor's · Systems & Web",
          contextTitle: "Bachelor's Mode — Software Engineering, Concurrency & Foundations",
          contextDesc: "Full-stack real-time multiplayer architecture (Sunglass Poker), OpenMP/MPI Julia fractals, 3D geometric modeling, POSIX concurrency, and C TCP/UDP networking.",
          shaderLabel: "<strong>GLSL</strong> · Real-Time Julia Fractal Explorer",
          shaderHint: "Move mouse: complex constant c",
          paramLabel: "Zoom"
        },
        perso: {
          tab: "Personal · Tools & Modding",
          contextTitle: "Personal Mode — Player Tooling, Local APIs & C# Modding",
          contextDesc: "Completed personal repositories on GitHub: static web tracker paired with a local Riot LCU WebSocket bridge, and a full C# (.NET 8 / Harmony) in-game HUD mod for Barotrauma.",
          shaderLabel: "<strong>GLSL</strong> · Ray-Marched SDF Crystal",
          shaderHint: "Move mouse: 3D orbit",
          paramLabel: "SDF Morph"
        },
        all: {
          tab: "All Projects",
          contextTitle: "Full Archive — Master's, Bachelor's & Personal Work",
          contextDesc: "Complete curated selection of research, academic, and personal engineering projects.",
          shaderLabel: "<strong>GLSL</strong> · Cook-Torrance GGX &amp; Dielectric Ray-Tracing",
          shaderHint: "Move mouse: light direction",
          paramLabel: "α (GGX)"
        }
      },

      openDetails: "Details & visuals →",
      submodulesTitle: "Sub-systems & technical breakdown",
      techHighlightTitle: "Technical snippet / Formulation",
      cvEyebrow: "Academic Background & Skills",
      cvTitle: "Education, Experience & LaTeX CV",
      cvSubtitle: "Preview or download my research-oriented LaTeX CV directly (both French and English editions, along with .tex source files in the repository).",
      cvTabFr: "Version Française",
      cvTabEn: "English Version",
      cvDownload: "Download PDF",
      cvSource: "Source .tex",

      todoEyebrow: "Next Steps & Maintenance",
      todoTitle: "TODO — Portfolio Roadmap",
      todoSubtitle: "Planned additions to keep expanding this portfolio throughout the end of my Master's degree (also tracked in root TODO.md).",
      footerNote: "M.Sc. in Image & 3D Computer Graphics — University of Strasbourg"
    }
  },

  timeline: {
    fr: [
      {
        role: "Master Informatique — Image et 3D (I3D)",
        date: "2025 – Présent",
        org: "UFR de Mathématique et d'Informatique · Université de Strasbourg",
        desc: "Majeures : Programmation graphique 3D, Rendu & Textures (OptiX), Programmation parallèle (OpenMP/MPI/SIMD), C++ avancé, Géométrie numérique, Réalité virtuelle, Apprentissage pour l'image."
      },
      {
        role: "Licence Informatique",
        date: "2020 – 2024",
        org: "UFR de Mathématique et d'Informatique · Université de Strasbourg",
        desc: "Points forts : Architecture des Systèmes d'Exploitation (C, POSIX, assembleur), Graphes & Réseaux, Géométrie 3D, Traitement du signal, Projet Intégrateur (Sunglass Poker)."
      },
      {
        role: "Enseignant à domicile (Mathématiques & Informatique)",
        date: "2020 – 2022",
        org: "Indépendant · Strasbourg",
        desc: "Accompagnement pédagogique individuel, préparation aux examens et adaptation des méthodes de travail."
      },
      {
        role: "Assistant technicien de laboratoire & Emplois étudiants",
        date: "2019 – 2024",
        org: "IGBMC (Strasbourg), ENI, Groupe PSA",
        desc: "Immersion en environnement de recherche à l'IGBMC (été 2021) et activité salariée régulière en parallèle de la Licence."
      }
    ],
    en: [
      {
        role: "M.Sc. in Computer Science — Image & 3D Computer Graphics (I3D)",
        date: "2025 – Present",
        org: "Faculty of Mathematics and Computer Science · University of Strasbourg",
        desc: "Core focus: 3D Graphics Programming, Physically-Based Rendering (OptiX), Parallel Programming (OpenMP/MPI/SIMD), Advanced C++, Digital Geometry, Virtual Reality, Deep Learning for Vision."
      },
      {
        role: "B.Sc. in Computer Science",
        date: "2020 – 2024",
        org: "Faculty of Mathematics and Computer Science · University of Strasbourg",
        desc: "Key topics: Operating Systems Architecture (C, POSIX, Assembly), Graph Theory & Networking, 3D Geometry, Signal Processing, Capstone Project (Sunglass Poker)."
      },
      {
        role: "Private Tutor (Mathematics & Computer Science)",
        date: "2020 – 2022",
        org: "Freelance · Strasbourg",
        desc: "Individual academic mentoring, exam preparation, and tailored problem-solving methodologies."
      },
      {
        role: "Laboratory Assistant Technician & Student Employment",
        date: "2019 – 2024",
        org: "IGBMC (Strasbourg), ENI, Groupe PSA",
        desc: "Summer research lab support at IGBMC (2021) alongside steady part-time employment throughout undergraduate studies."
      }
    ]
  },

  skills: {
    fr: [
      { title: "Rendu 3D & Géométrie", items: ["NVIDIA OptiX", "CUDA", "OpenGL 4 / GLSL", "Compute Shaders", "libigl (SDF / BVH)", "Unity 6 (URP / XR)", "Unreal MetaHuman"] },
      { title: "HPC & Systèmes", items: ["C / C++17", "OpenMP", "MPI", "AVX2 / FMA SIMD", "Pthreads / POSIX", "Valgrind & gdb", "CMake / Linux"] },
      { title: "IA & Vision", items: ["PyTorch", "TensorFlow / Keras", "llama.cpp / GGUF", "Quantification PTQ", "Scikit-Learn", "Python"] },
      { title: "Web, Outillage & Doc", items: ["Node.js / Socket.IO", "React & Redux", "C# (.NET 8 / Harmony)", "Git / CI", "LaTeX"] }
    ],
    en: [
      { title: "3D Rendering & Geometry", items: ["NVIDIA OptiX", "CUDA", "OpenGL 4 / GLSL", "Compute Shaders", "libigl (SDF / BVH)", "Unity 6 (URP / XR)", "Unreal MetaHuman"] },
      { title: "HPC & Systems", items: ["C / C++17", "OpenMP", "MPI", "AVX2 / FMA SIMD", "Pthreads / POSIX", "Valgrind & gdb", "CMake / Linux"] },
      { title: "AI & Computer Vision", items: ["PyTorch", "TensorFlow / Keras", "llama.cpp / GGUF", "PTQ Quantization", "Scikit-Learn", "Python"] },
      { title: "Web, Tooling & Writing", items: ["Node.js / Socket.IO", "React & Redux", "C# (.NET 8 / Harmony)", "Git / CI", "LaTeX"] }
    ]
  },

  todos: {
    fr: [
      {
        title: "Dépôts GitHub & GitLab Unistra",
        items: [
          "Basculer en public (ou miroirs propres sur GitHub) les dépôts clés triés en Licence-* et Master-* (OptiX Path Tracer, StrasGPT, TER Code, Digital Geometry).",
          "Ajouter des README illustrés avec instructions de build reproductibles sur les dépôts Unistra exportés.",
          "Lier chaque bouton code directement vers le miroir public correspondant."
        ]
      },
      {
        title: "Captures, Démos & Projets M2",
        items: [
          "Mettre à jour la fiche du Projet 150h VR (Âgisme — ICube) après la livraison finale V2.0 (contrôle FACS, vêtements et scène unifiée).",
          "Ajouter des captures vidéo/GIF temps réel des TPs OpenGL (Terrain/Eau, nuages volumétriques Compute Shader) et de l'éditeur SDF/Marching Cubes.",
          "Ajouter une capture en jeu du mod TooManyBaro et du Tower Defense C++/SDL2."
        ]
      },
      {
        title: "Stage Recherche M2 & Finitions",
        items: [
          "Intégrer la section dédiée au stage de fin d'études M2 (sujet de recherche, publications ou résultats associés).",
          "Compiler une démo WebAssembly / WebGL autonome pour l'éditeur implicite SDF ou un visualiseur de maillages.",
          "Activer le domaine personnalisé ou finaliser les métadonnées OpenGraph après déploiement GitHub Pages."
        ]
      }
    ],
    en: [
      {
        title: "GitHub & Unistra Repositories",
        items: [
          "Publish clean public mirrors on GitHub for private Licence-* and Master-* repositories (OptiX Path Tracer, StrasGPT, TER Code, Digital Geometry).",
          "Add illustrated READMEs and reproducible CMake/Makefile instructions to exported Unistra repositories.",
          "Wire remaining repository links once public mirrors are live."
        ]
      },
      {
        title: "Visual Captures & M2 Milestones",
        items: [
          "Update the M2 150h ICube VR Ageism project entry upon V2.0 completion (real-time FACS blendshapes, unified city scene, Quest profiling).",
          "Capture short WebM/PNG showcases from OpenGL 4 shaders (Terrain/Water, volumetric cloud ray-marching) and the SDF/BVH editor.",
          "Add in-game screenshots for the TooManyBaro HUD mod and the C++/SDL2 Tower Defense engine."
        ]
      },
      {
        title: "M2 Research Internship & Polish",
        items: [
          "Add a dedicated case study for the upcoming M2 research internship.",
          "Embed an interactive WebAssembly / WebGL build of the implicit SDF modeler.",
          "Verify OpenGraph social preview cards once GitHub Pages URL is active."
        ]
      }
    ]
  },

  projects: [
    /* ======================================================================
       MASTER PROJECTS
       ====================================================================== */
    {
      id: "optix-pathtracer",
      category: "master",
      featured: true,
      period: { fr: "Master 2 I3D · Rendu & Textures", en: "M.Sc. Year 2 · Rendering & Textures" },
      badge: { fr: "Rendu Photoréaliste", en: "Physically-Based Rendering", type: "highlight" },
      title: {
        fr: "Path Tracer Monte Carlo sous NVIDIA OptiX",
        en: "Monte Carlo Path Tracer with NVIDIA OptiX"
      },
      summary: {
        fr: "Implémentation en C++/CUDA d'un moteur de lancer de chemins par intégration de Monte Carlo sous OptiX : illumination globale avec roulette russe, BRDF à microfacettes de Cook-Torrance (échantillonnage par importance GGX), réfraction diélectrique de Fresnel et cartes d'environnement HDR sur la scène Amazon Lumberyard Bistro.",
        en: "C++/CUDA Monte Carlo path tracer built on NVIDIA OptiX: global illumination with Russian roulette termination, Cook-Torrance microfacet BRDF (GGX importance sampling), Fresnel dielectric refraction, and HDR environment lighting evaluated on Amazon Lumberyard Bistro."
      },
      metrics: {
        fr: ["Monte Carlo + Roulette Russe", "BRDF Cook-Torrance GGX", "Réfraction Fresnel (N vs Ng)", "Scène Bistro & HDR"],
        en: ["Monte Carlo + Russian Roulette", "Cook-Torrance GGX BRDF", "Fresnel Refraction (N vs Ng)", "Bistro Scene & HDR"]
      },
      tech: ["C++", "CUDA", "NVIDIA OptiX", "GLSL", "CMake"],
      cover: "assets/images/optix/bistro-custom.jpg",
      gallery: [
        {
          src: "assets/images/optix/bistro-custom.jpg",
          caption: {
            fr: "Scène Amazon Lumberyard Bistro — Illumination globale complète, verres diélectriques et métaux GGX.",
            en: "Amazon Lumberyard Bistro — Full global illumination, dielectric glassware, and GGX metals."
          }
        },
        {
          src: "assets/images/optix/bistro-glass-mix.jpg",
          caption: {
            fr: "Étude des matériaux transparents : mélange entre normale de shading (N) et normale géométrique (Ng) sur les verres.",
            en: "Transparent dielectric study: blending shading normal (N) and geometric normal (Ng) on low-poly glassware."
          }
        },
        {
          src: "assets/images/optix/bistro-glass-geo.jpg",
          caption: {
            fr: "Comparaison en normale géométrique pure (Ng) mettant en évidence les facettes lors de la réfraction.",
            en: "Pure geometric normal (Ng) comparison highlighting mesh faceting under multi-bounce refraction."
          }
        },
        {
          src: "assets/images/optix/cornell-ggx.jpg",
          caption: {
            fr: "Boîte de Cornell — Sphère conductrice dorée (Cook-Torrance GGX), miroir spéculaire et source surfacique.",
            en: "Cornell Box — Conductive gold sphere (Cook-Torrance GGX), specular mirror, and area light."
          }
        },
        {
          src: "assets/images/optix/bistro-night.jpg",
          caption: {
            fr: "Rendu extérieur nocturne : sources émissives multiples et gestion des fireflies spéculaires.",
            en: "Exterior night scene: emissive street string-lights and specular firefly analysis."
          }
        },
        {
          src: "assets/images/optix/sampling-ggx.jpg",
          caption: {
            fr: "Validation visuelle de l'échantillonnage par importance selon la distribution normale GGX.",
            en: "Visual validation of importance sampling following the GGX microfacet normal distribution."
          }
        }
      ],
      submodules: {
        fr: [
          { tag: "TP1–2", title: "Rayons d'ombre & sources surfaciques", desc: "Lancer de rayons primaires, échantillonnage stochastique d'aires lumineuses (ombres douces) et accumulation temporelle progressive." },
          { tag: "TP3", title: "Diélectriques, réflexion & réfraction", desc: "Calcul exact/Schlick du coefficient de Fresnel, loi de Snell-Descartes et analyse de l'impact des normales N vs Ng à l'interface air/verre." },
          { tag: "TP4", title: "Microfacettes Cook-Torrance & GGX", desc: "Distribution de rugosité GGX, masquage-ombrage de Smith et échantillonnage par importance réduisant drastiquement la variance." },
          { tag: "Projet", title: "Path Tracer unifié & scène Bistro", desc: "Parcours récursif/itératif à rebonds multiples avec roulette russe sans biais, textures alpha/émissives et carte d'environnement sphérique HDR." }
        ],
        en: [
          { tag: "Lab 1–2", title: "Shadow rays & stochastic area lights", desc: "Primary ray generation, Monte Carlo area-light sampling for soft penumbrae, and progressive temporal accumulation." },
          { tag: "Lab 3", title: "Dielectrics, reflection & refraction", desc: "Fresnel reflectance, Snell's law transmission, and comparative artifacts of shading normals (N) vs geometric normals (Ng)." },
          { tag: "Lab 4", title: "Cook-Torrance microfacets & GGX", desc: "GGX normal distribution, Smith masking-shadowing, and importance sampling for low-variance glossy transport." },
          { tag: "Final", title: "Unified Path Tracer on Bistro", desc: "Unbiased multi-bounce light transport with Russian roulette, emissive meshes, and HDR environment map lighting." }
        ]
      },
      callout: "Lo(p, ωo) = Le(p, ωo) + ∫Ω f_CookTorrance(p, ωi, ωo) · Li(p, ωi) · |n · ωi| dωi\n// GGX Importance Sampling + Unbiased Russian Roulette in CUDA/OptiX closest-hit & raygen programs",
      links: [
        { label: { fr: "Rapport complet (PDF)", en: "Full Technical Report (PDF)" }, url: "assets/docs/Rapport_OptiX_PathTracer.pdf", primary: true }
      ]
    },

    {
      id: "strasgpt-hpc",
      category: "master",
      featured: false,
      period: { fr: "Master 1 S1 · Programmation Parallèle", en: "M.Sc. Year 1 · Parallel Programming" },
      badge: { fr: "Note : 20/20", en: "Grade: 20/20", type: "highlight" },
      title: {
        fr: "StrasGPT — Inférence Parallèle de LLM en C (OpenMP, MPI & AVX2)",
        en: "StrasGPT — Parallel C LLM Inference Engine (OpenMP, MPI & AVX2)"
      },
      summary: {
        fr: "Parallélisation multi-niveaux d'une implémentation C de l'architecture Transformer (Llama 3 / Mistral, de 1B à 24B paramètres) sur cluster CPU AMD EPYC : vectorisation AVX2/FMA, ordonnancement OpenMP NUMA et architecture MPI hybride combinant Pipeline et Tensor Parallelism.",
        en: "Multi-level parallelization of a pure-C Transformer inference engine (Llama 3 / Mistral from 1B to 24B parameters) on AMD EPYC nodes: custom AVX2/FMA SIMD kernels, NUMA-aware OpenMP, and a configurable hybrid Pipeline + Tensor-Parallel MPI cluster."
      },
      metrics: {
        fr: ["55.45× Speedup Prefill (24B)", "22.15× Speedup Decode", "−58 % RAM par élimination doublons", "AVX2 + FMA (znver3)"],
        en: ["55.45× Prefill Speedup (24B)", "22.15× Decode Speedup", "−58% RAM footprint", "AVX2 + FMA (znver3)"]
      },
      tech: ["C", "MPI", "OpenMP", "AVX2 / FMA", "AMD EPYC"],
      graphicType: "bars",
      graphicData: [
        { label: "Mistral 24B", pct: 100, val: "55.5×" },
        { label: "Mistral 12B", pct: 92, val: "51.1×" },
        { label: "Llama 3.1 8B", pct: 75, val: "41.5×" },
        { label: "Llama 3.2 1B", pct: 54, val: "29.5×" },
        { label: "Decode 24B", pct: 40, val: "22.2×" }
      ],
      submodules: {
        fr: [
          { tag: "SIMD", title: "Vectorisation manuelle AVX2 & FMA", desc: "Réécriture de produits scalaires alignés (dot_32f) et d'accumulations pondérées d'attention (kvector) avec _mm256_fmadd_ps sur cible znver3." },
          { tag: "OpenMP", title: "Parallélisme intra-nœud & topologie NUMA", desc: "Analyse de scalabilité de 2 à 18 threads, collapse(2) statique sur l'attention multi-têtes et découpage 4 processus × 4 threads adapté aux domaines NUMA EPYC Milan." },
          { tag: "MPI Pipeline", title: "Partitionnement inter-couches & mémoire", desc: "Répartition équilibrée des couches Transformer (set_layers_split) et suppression des allocations redondantes d'embeddings (−58 % RAM : 41.9 Go → 24.3 Go sur 12B)." },
          { tag: "Clusters -cs", title: "Architecture hybride Pipeline + Tensor Parallelism", desc: "Division sur kv_heads et hidden_dim ne nécessitant que 2 MPI_Allreduce par couche, paramétrable dynamiquement via -cs <taille_cluster>." }
        ],
        en: [
          { tag: "SIMD", title: "Hand-tuned AVX2 & FMA intrinsics", desc: "32-byte aligned dot_32f and weighted value-cache accumulation (kvector) using _mm256_fmadd_ps compiled for AMD znver3." },
          { tag: "OpenMP", title: "Intra-node scaling & NUMA binding", desc: "Thread scaling study (2–18 threads), static collapsed loops over KV heads, and 4 ranks × 4 threads mapping across EPYC Milan NUMA domains." },
          { tag: "MPI Pipeline", title: "Layer partitioning & 58% RAM cut", desc: "Balanced layer slicing across nodes and rank-specific allocation pruning, cutting Mistral-12B total RAM from 41.9 GB to 24.3 GB." },
          { tag: "Hybrid -cs", title: "Unified Pipeline & Tensor-Parallel clusters", desc: "Sharding kv_heads and FFN hidden_dim with only 2 MPI_Allreduce ops per layer, dynamically tunable at runtime via -cs <cluster_size>." }
        ]
      },
      callout: "static inline void kvector(size_t head_dim, float att[restrict], float score, const float v[restrict]) {\n  __m256 s = _mm256_set1_ps(score);\n  for (size_t h = 0; h + 31 < head_dim; h += 32) {\n    __m256 sum0 = _mm256_fmadd_ps(s, _mm256_load_ps(&v[h]), _mm256_load_ps(&att[h]));\n    _mm256_store_ps(&att[h], sum0); /* unrolled x4 (32 floats / iter) */\n  }\n}",
      links: [
        { label: { fr: "Rapport technique (PDF)", en: "Technical Report (PDF)" }, url: "assets/docs/Rapport_StrasGPT_MPI_OpenMP.pdf", primary: true }
      ]
    },

    {
      id: "ter-llm-quant",
      category: "master",
      featured: false,
      period: { fr: "Master 1 S2 · Travail d'Étude et de Recherche (TER)", en: "M.Sc. Year 1 · Research Study Project (TER)" },
      badge: { fr: "Papier de Recherche", en: "Research Paper", type: "highlight" },
      title: {
        fr: "Tolérance des LLM à l'Approximation Numérique : Quantification Mixte Guidée",
        en: "Numerical Approximation Tolerance in LLMs: Sensitivity-Aware Mixed Quantization"
      },
      summary: {
        fr: "Étude systématique supervisée par C. Bastoul sur la sensibilité tensorielle des LLM (Llama-2, Mistral, Qwen). Conception d'une heuristique hybride légère mêlant distribution d'outliers des poids (ZD) et divergence angulaire des activations (LIM) pour allouer automatiquement des précisions mixtes GGUF sous contrainte stricte de VRAM.",
        en: "Research study supervised by Prof. C. Bastoul analyzing tensor-level precision sensitivity across Llama-2, Mistral, and Qwen. Proposed a low-cost hybrid heuristic combining static weight outlier ratios (ZD) and dynamic activation cosine-shift (LIM) to guide greedy mixed-precision GGUF allocation."
      },
      metrics: {
        fr: ["Qwen-14B : 28 Go → 7.09 Go (−75 %)", "4.05 BPW sur GPU 10 Go", "Score Hybride α·ZD + (1−α)·LIM", "Speedup GPU ~3× à 10×"],
        en: ["Qwen-14B: 28 GB → 7.09 GB (−75%)", "4.05 BPW on 10 GB GPU", "Hybrid α·ZD + (1−α)·LIM", "3×–10× GPU Speedup"]
      },
      tech: ["Python", "llama.cpp", "GGUF", "PyTorch", "CUDA", "LaTeX"],
      cover: "assets/images/ter/pareto-comparison.png",
      gallery: [
        {
          src: "assets/images/ter/pareto-comparison.png",
          caption: {
            fr: "Front de Pareto : Perplexité (Wikitext-2) et précision Zero-Shot (PIQA / HellaSwag) selon le nombre de bits par poids (BPW).",
            en: "Pareto frontier: Wikitext-2 Perplexity and Zero-Shot Accuracy (PIQA / HellaSwag) across effective Bits Per Weight (BPW)."
          }
        },
        {
          src: "assets/images/ter/qwen7b-mix-heatmap.png",
          caption: {
            fr: "Heatmap du score d'importance hybride (α = 0.5) par couche et par opérateur sur Qwen2-7B : courbe en « U » protégeant les extrémités.",
            en: "Hybrid importance score heatmap (α = 0.5) across layers and tensor operators on Qwen2-7B, revealing the U-shaped sensitivity curve."
          }
        },
        {
          src: "assets/images/ter/llama13b-mix-heatmap.png",
          caption: {
            fr: "Profilage hybride (brut vs classé par rang) des projections MLP et Attention sur Llama-2-13B.",
            en: "Raw vs rank-normalized hybrid sensitivity profiling across MLP and Attention projections on Llama-2-13B."
          }
        },
        {
          src: "assets/images/ter/qwen14b-active-tensors.png",
          caption: {
            fr: "Carte d'allocation binaire Q8_0 / Q2_K permettant de faire tenir Qwen-2.5-14B dans 7.09 Go de VRAM (4.05 BPW).",
            en: "Active Q8_0 / Q2_K tensor upgrade map fitting Qwen-2.5-14B into 7.09 GB VRAM (4.05 BPW) on a 10 GB RTX 3080."
          }
        }
      ],
      submodules: {
        fr: [
          { tag: "Statique", title: "Score ZD (Z-Distribution des poids)", desc: "Mesure sans calibration de la proportion d'outliers statistiques (|w − μ| / σ > 1.0) au niveau de chaque tenseur individuel." },
          { tag: "Dynamique", title: "Score LIM (Layer Importance Metric)", desc: "Évaluation sur corpus multi-domaine (Code, Math, PG19, Wikitext) de la transformation angulaire par similarité cosinus entre entrée et sortie de couche." },
          { tag: "Allocation", title: "Algorithme glouton sous budget VRAM", desc: "Normalisation Min-Max hybride et promotion prioritaire des tenseurs critiques (couches initiale/finale, projections clés) en Q8_0/Q6_K vs Q2_K/Q3_K." },
          { tag: "Validation", title: "Pipeline automatisé & déploiement 10 Go", desc: "Orchestration complète de génération GGUF, mesure de perplexité/PIQA/MMLU et validation qualitative interactive de Qwen-14B sur RTX 3080 10 Go." }
        ],
        en: [
          { tag: "Static", title: "Per-tensor ZD outlier profiling", desc: "Zero-cost statistical dispersion metric counting parameters exceeding 1σ from the tensor mean to detect wide dynamic ranges." },
          { tag: "Dynamic", title: "Multi-domain LIM activation shift", desc: "Calibration across 4 domains (MBPP Code, Math, PG19, Wikitext) measuring cosine angular remapping between layer inputs and outputs." },
          { tag: "Greedy", title: "VRAM-budgeted mixed-precision solver", desc: "Min-Max normalized Score_hybrid = α·ZD + (1−α)·LIM driving selective tensor upgrades (Q8_0/Q6_K over Q2_K/Q3_K base templates)." },
          { tag: "Benchmark", title: "14B deployment on consumer 10 GB GPU", desc: "End-to-end evaluation pipeline (Perplexity, PIQA, MMLU, interactive CLI) compressing Qwen-2.5-14B by 75% while preserving coherent generation." }
        ]
      },
      callout: "ZD(W) = |{ w_i ∈ W : |w_i − μ| / σ > 1.0 }| / N\nLIM(L) = − (1/M) Σ_j (x_j · y_j) / (||x_j|| · ||y_j||)\nScore_hybrid(W, L) = α · Norm(ZD(W)) + (1 − α) · Norm(LIM(L))",
      links: [
        { label: { fr: "Article de recherche EN (PDF)", en: "Read Research Paper (PDF)" }, url: "assets/docs/Paper_TER_LLM_Quantization.pdf", primary: true }
      ]
    },

    {
      id: "agisme-vr-icube",
      category: "master",
      featured: false,
      period: { fr: "Master 2 I3D · Projet Recherche 150h (ICube / GAIA)", en: "M.Sc. Year 2 · 150h Applied Research (ICube / GAIA)" },
      badge: { fr: "En cours · M2", en: "Ongoing · M2", type: "wip" },
      title: {
        fr: "Plateforme VR d'Étude de l'Âgisme — Avatars MetaHuman & Incarnation",
        en: "VR Experimental Platform for Ageism Research — MetaHuman & Embodiment"
      },
      summary: {
        fr: "Projet de recherche appliquée (150h) pour le laboratoire ICube (équipe GAIA) sous Unity 6 URP et Meta Quest 2/3. Responsable du pôle Avatars 3D réalistes, pipeline de conversion Unreal MetaHuman vers Unity/Mixamo, Showroom d'animations et incarnation corporelle du participant en VR.",
        en: "150-hour applied research platform for the ICube laboratory (GAIA team) built with Unity 6 URP and Meta Quest 2/3. Leading the realistic 3D Avatar & VR Embodiment workstream: Unreal 5.7 MetaHuman-to-Unity pipeline, Mixamo skeletal retargeting, and full-body player avatar."
      },
      metrics: {
        fr: ["Labo ICube (UMR 7357)", "Pipeline UE 5.7 → Unity 6", "Retargeting Mixamo & VR", "Équipe de 4 · Gitflow"],
        en: ["ICube Lab (CNRS 7357)", "UE 5.7 → Unity 6 Pipeline", "Mixamo & XR Retargeting", "Team of 4 · Gitflow"]
      },
      tech: ["Unity 6 (URP)", "C#", "Meta XR SDK", "Unreal 5.7 MetaHuman", "Blender"],
      cover: "assets/images/agisme/metahuman-unreal.jpg",
      gallery: [
        {
          src: "assets/images/agisme/metahuman-unreal.jpg",
          caption: {
            fr: "Conception d'avatar senior photoréaliste (textures 2K/4K, rides et micro-relief cutané) sous Unreal Engine 5.7 MetaHuman.",
            en: "Photorealistic senior avatar authoring in Unreal Engine 5.7 MetaHuman prior to cross-engine conversion."
          }
        },
        {
          src: "assets/images/agisme/metahuman-unity.jpg",
          caption: {
            fr: "Résultat après pipeline d'export Blender et réassignation automatisée des matériaux dans Unity 6 URP.",
            en: "Converted MetaHuman inside Unity 6 URP after custom Blender export and automated C# material remapping."
          }
        },
        {
          src: "assets/images/agisme/avatar-showroom.jpg",
          caption: {
            fr: "Scène Showroom interactive permettant de comparer les modèles (MetaHuman, Character Creator) et leurs animations (Idle, Waiting, Walk).",
            en: "Interactive Unity Showroom scene built to benchmark avatar fidelity and animations across generation tools."
          }
        },
        {
          src: "assets/images/agisme/vr-embodiment.jpg",
          caption: {
            fr: "Incarnation corporelle en casque Meta Quest avec déclenchement dynamique de la marche sur le bas du corps.",
            en: "First-person full-body VR embodiment on Meta Quest with joystick-driven lower-body locomotion blending."
          }
        }
      ],
      submodules: {
        fr: [
          { tag: "Étude", title: "Benchmark de solutions d'avatars 3D", desc: "Évaluation comparative de MakeHuman, Avaturn, Character Creator 5 et MetaHuman selon le réalisme intergénérationnel et le coût matériel en VR." },
          { tag: "Outillage C#", title: "Conversion Unreal 5.7 → Blender → Unity", desc: "Développement de scripts d'import et de correction de matériaux (MetaHumanImporter, MateHumanMaterialFixer) palliant l'absence d'exporteur officiel." },
          { tag: "Squelette", title: "Retargeting vers rig Mixamo léger", desc: "Simplification du squelette facial/musculaire lourd d'Unreal vers une hiérarchie compatible Meta XR et animations Mixamo/CC." },
          { tag: "VR", title: "Corps virtuel joueur & Showroom", desc: "Prefab XR tout-en-un avec VRLocomotionRetargeterBridge pour synchroniser le suivi haut du corps et la marche procédurale/animée." }
        ],
        en: [
          { tag: "Study", title: "3D avatar generation benchmark", desc: "Evaluated MakeHuman, Avaturn, Character Creator, and MetaHuman for age-contrast realism vs standalone VR performance constraints." },
          { tag: "C# Tools", title: "Unreal 5.7 → Blender → Unity pipeline", desc: "Authored editor scripts (MetaHumanImporter, MateHumanMaterialFixer) automating 4K texture/shader rebinding in Unity 6 URP." },
          { tag: "Rigging", title: "Skeletal retargeting to Mixamo", desc: "Converted dense Unreal facial/muscle rigs into lightweight humanoid hierarchies compatible with Unity XR and shared animations." },
          { tag: "XR Body", title: "Full-body VR embodiment & Showroom", desc: "Built an all-in-one XR player prefab with VRLocomotionRetargeterBridge coupling Quest tracking with lower-body walk animations." }
        ]
      },
      links: []
    },

    {
      id: "opengl-realtime-shaders",
      category: "master",
      featured: false,
      period: { fr: "Master 1 I3D · Programmation Graphique 3D", en: "M.Sc. Year 1 · 3D Graphics Programming" },
      badge: { fr: "Temps Réel & GPGPU", en: "Real-Time & GPGPU", type: "normal" },
      title: {
        fr: "Rendu Temps Réel & Compute Shaders sous OpenGL 4",
        en: "Real-Time Rendering & GPGPU Compute Shaders in OpenGL 4"
      },
      summary: {
        fr: "Ensemble d'applications C++ / OpenGL 4 (EasyCPPOGL) couvrant l'intégralité du pipeline graphique moderne : scène extérieure complète (terrain procédural, skybox et eau animée), Deferred Shading, Shadow Mapping, Geometry/Tessellation Shaders et ray-marching volumétrique par Compute Shaders.",
        en: "Comprehensive C++ / OpenGL 4 rendering suite (EasyCPPOGL) spanning the modern programmable pipeline: procedural terrain & reflective water scene, Deferred Shading, Shadow Mapping, Tessellation/Geometry shaders, and 3D volumetric ray-marching in Compute Shaders."
      },
      metrics: {
        fr: ["Pipeline complet VS/TCS/TES/GS/FS", "Compute Shaders 3D (.raw)", "Deferred Shading & Ombres", "Terrain + Eau + Skybox"],
        en: ["Full VS/TCS/TES/GS/FS Pipeline", "3D Compute Ray-Marching", "Deferred Shading & Shadows", "Terrain + Water + Skybox"]
      },
      tech: ["C++", "OpenGL 4", "GLSL", "Compute Shaders", "CMake"],
      graphicType: "code",
      graphicCode: "// OpenGL 4.3 Compute Shader — Volumetric Ray-Marching\nlayout(local_size_x = 16, local_size_y = 16) in;\nlayout(rgba32f, binding = 0) uniform image2D img_out;\nuniform sampler3D u_volume; // clouds_250x307x189.raw\n\n// + Deferred G-Buffer, Shadow Mapping, Terrain & Water DUDV",
      submodules: {
        fr: [
          { tag: "Projet", title: "Scène Terrain, Skybox & Surface d'eau", desc: "Déplacement par heightmap, cubemap atmosphérique et shader d'eau combinant carte de distorsion DUDV, réflexions et atténuation de profondeur." },
          { tag: "Éclairage", title: "Forward vs Deferred Shading & Shadow Maps", desc: "Construction de G-Buffers multi-cibles (positions, normales, albédo) et projection de cartes de profondeur pour les ombres portées dynamiques." },
          { tag: "Géométrie", title: "Tessellation & Geometry Shaders", desc: "Subdivision adaptative sur GPU (.tcs/.tes), génération de végétation par billboards orientés caméra et transformation géométrique par primitive." },
          { tag: "GPGPU", title: "Compute Shaders : Fractales & Volumes 3D", desc: "Calcul massivement parallèle d'ensembles de Mandelbrot et ray-marching à travers des grilles scalaires 3D (nuages, atome d'hydrogène, heptane)." }
        ],
        en: [
          { tag: "Scene", title: "Procedural Terrain, Skybox & Water", desc: "Heightmap terrain displacement, cubemap sky, and animated water surface with DUDV distortion and Fresnel reflections." },
          { tag: "Lighting", title: "Deferred Shading & Shadow Mapping", desc: "Multi-render-target G-Buffer pass decoupled from lighting evaluation, plus depth-pass shadow mapping." },
          { tag: "Stages", title: "Tessellation & Geometry Shaders", desc: "Hardware surface subdivision (.tcs/.tes), camera-facing foliage billboards, and per-primitive geometry amplification." },
          { tag: "GPGPU", title: "Compute Shaders: Fractals & 3D Volumes", desc: "Image-load/store compute kernels for interactive Mandelbrot exploration and 3D scalar volume ray-marching (clouds, heptane)." }
        ]
      },
      links: []
    },

    {
      id: "digital-geometry-sdf",
      category: "master",
      featured: false,
      period: { fr: "Master 1 I3D · Géométrie Numérique", en: "M.Sc. Year 1 · Digital Geometry" },
      badge: { fr: "Modélisation Implicite", en: "Implicit Modeling", type: "normal" },
      title: {
        fr: "Modeleur Implicite SDF, Hiérarchie BVH & Marching Cubes",
        en: "Implicit SDF Modeler, BVH Acceleration & Marching Cubes"
      },
      summary: {
        fr: "Développement en équipe (3 étudiants) d'un éditeur interactif de surfaces implicites définies par fonctions de distance signée (SDF) en C++ : opérations CSG lissées à paramètre ajustable, accélération spatiale par arbre BVH dynamique et reconstruction de maillage triangulaire par Marching Cubes.",
        en: "3-person C++ interactive implicit surface modeler based on Signed Distance Functions (SDF): smooth CSG blending with live parameter control, Bounding Volume Hierarchy (BVH) spatial acceleration, 3D gizmo transforms, and Marching Cubes polygonization."
      },
      metrics: {
        fr: ["CSG lissé (Smooth Union)", "Arbre d'accélération BVH", "Marching Cubes (libigl)", "Gizmos 3D ImGuizmo"],
        en: ["Smooth CSG Blending", "BVH Spatial Tree", "Marching Cubes (libigl)", "ImGuizmo 3D Controls"]
      },
      tech: ["C++", "libigl", "ImGui / ImGuizmo", "OpenGL", "CMake"],
      graphicType: "code",
      graphicCode: "// Smooth CSG Union + BVH-accelerated SDF evaluation\nfloat opSmoothUnion(float d1, float d2, float k) {\n  float h = clamp(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0);\n  return mix(d2, d1, h) - k * h * (1.0 - h);\n}\n// -> Polygonized on grid via Marching Cubes",
      submodules: {
        fr: [
          { tag: "SDF", title: "Primitives analytiques & Smooth CSG", desc: "Combinaisons booléennes organiques (union, intersection, soustraction lissées) avec contrôle interactif du rayon de fusion." },
          { tag: "BVH", title: "Hiérarchie de boîtes englobantes & transformations", desc: "Élagage spatial accélérant l'évaluation de la grille implicite, avec prise en charge exacte des rotations/échelles locales des primitives." },
          { tag: "Maillage", title: "Extraction isosurface par Marching Cubes", desc: "Reconstruction temps réel d'un maillage triangulaire propre via libigl et manipulation directe dans la vue 3D avec ImGuizmo." }
        ],
        en: [
          { tag: "SDF", title: "Analytic primitives & Smooth CSG", desc: "Parametric primitives combined through smooth boolean operators with real-time blend-radius adjustment." },
          { tag: "BVH", title: "Bounding Volume Hierarchy & transforms", desc: "Spatial pruning structure supporting full local rigid/scale transformations via interactive 3D gizmos." },
          { tag: "Meshing", title: "Marching Cubes isosurface extraction", desc: "Zero-level-set polygonization using libigl for immediate shaded mesh inspection and export." }
        ]
      },
      links: []
    },

    {
      id: "cnn-fibsem",
      category: "master",
      featured: false,
      period: { fr: "Master 1 · Apprentissage pour l'Image", en: "M.Sc. Year 1 · Deep Learning for Vision" },
      badge: { fr: "Vision & Bio-Imagerie", en: "Bio-Medical Vision", type: "normal" },
      title: {
        fr: "Classification Automatisée d'Images Cellulaires FIB/SEM par CNN",
        en: "Automated FIB/SEM Cellular Organelle Classification with CNNs"
      },
      summary: {
        fr: "Conception d'une chaîne complète de classification d'imagettes de microscopie électronique FIB/SEM en 5 structures subcellulaires (mitochondries, réticulum, membranes). Architecture convolutive compacte préservant l'alignement du pixel central et augmentation géométrique isotrope à 360°.",
        en: "End-to-end deep learning pipeline classifying FIB/SEM electron microscopy patches into 5 subcellular classes (mitochondria, ER, nuclear/cell membranes). Center-aligned odd-dimension CNN paired with 360° isotropic augmentation and class-imbalance mitigation."
      },
      metrics: {
        fr: ["F1 0.99 Mitochondries", "Rappel 100 % Réticulum & Noyau", "Modèle réduit : 150 → 16.7 Mo", "Dimensions impaires (2n+1)"],
        en: ["0.99 F1 on Mitochondria", "100% Recall on ER & Nuclear", "Model shrunk: 150 → 16.7 MB", "Odd spatial dims (2n+1)"]
      },
      tech: ["Python", "TensorFlow / Keras", "Scikit-Learn", "AdamW", "NumPy"],
      cover: "assets/images/api/fibsem-augmentation.jpg",
      gallery: [
        {
          src: "assets/images/api/fibsem-augmentation.jpg",
          caption: {
            fr: "Augmentation géométrique isotrope (rotations 360° et retournements) préservant rigoureusement le pixel central d'intérêt.",
            en: "360° isotropic rotation and flip augmentation preserving exact center-pixel organelle alignment."
          }
        },
        {
          src: "assets/images/api/confusion-matrix.png",
          caption: {
            fr: "Matrice de confusion sur le jeu de validation : détection quasi parfaite des mitochondries (567/568), du réticulum (229/229) et de la membrane nucléaire (104/104).",
            en: "Validation confusion matrix showing near-perfect recall across mitochondria (567/568), ER (229/229), and nuclear membrane (104/104)."
          }
        },
        {
          src: "assets/images/api/learning-curves.png",
          caption: {
            fr: "Convergence stable de la perte et de la précision sur 45 époques avec BatchNormalization, LeakyReLU et Dropout.",
            en: "Smooth validation loss and accuracy convergence using BatchNormalization, LeakyReLU, and Dropout."
          }
        }
      ],
      submodules: {
        fr: [
          { tag: "Données", title: "Rééchantillonnage centré & rééquilibrage", desc: "Passage de 257×257 à 129×129 sans perte de précision, sur-échantillonnage de la classe rare (membrane cellulaire) et pondération sklearn." },
          { tag: "Modèle", title: "CNN compact à préservation du centre", desc: "5 blocs Conv2D + BatchNorm + LeakyReLU maintenant des tailles impaires (129 → 65 → 33 → 17 → 9 → 5), réduisant l'empreinte de 150 Mo à 16.67 Mo." },
          { tag: "Analyse", title: "Étude d'optimiseurs & perspectives 3D", desc: "Comparaison Adam vs AdamW à fort weight decay pour sortir des minima locaux, et analyse critique vers la segmentation U-Net 3D." }
        ],
        en: [
          { tag: "Data", title: "Center-preserving crop & class balancing", desc: "257×257 to 129×129 input optimization, minority-class oversampling, and balanced class weights." },
          { tag: "CNN", title: "Odd-dimension 16.7 MB architecture", desc: "5 Conv2D+BatchNorm+LeakyReLU stages maintaining 2n+1 spatial parity (129 → 5), shrinking model size 9× over initial baselines." },
          { tag: "Analysis", title: "Optimizer dynamics & error breakdown", desc: "Compared low-LR Adam vs high-decay AdamW and analyzed thin-membrane boundary ambiguities." }
        ]
      },
      links: [
        { label: { fr: "Rapport d'étude (PDF)", en: "Study Report (PDF)" }, url: "assets/docs/Rapport_CNN_FIB_SEM.pdf", primary: true }
      ]
    },

    {
      id: "cpp-tower-defense",
      category: "master",
      featured: false,
      period: { fr: "Master 1 · Programmation Avancée C++", en: "M.Sc. Year 1 · Advanced C++ Programming" },
      badge: { fr: "Architecture C++", en: "C++ Architecture", type: "normal" },
      title: {
        fr: "Moteur 2D Modulaire de Tower Defense en C++17 & SDL2",
        en: "Modular 2D Tower Defense Engine in C++17 & SDL2"
      },
      summary: {
        fr: "Conception en binôme d'un jeu et moteur 2D complet en C++17 sous SDL2 sans moteur tiers : architecture orientée objet modulaire, tours spécialisées à effets d'état, système d'événements/UI maison, gestion audio et compilation croisée Linux / Windows.",
        en: "2-person custom 2D Tower Defense game engine written from scratch in C++17 and SDL2: decoupled OOP entity hierarchy, specialized tower archetypes, custom UI/sprite rendering layer, sound system, and Linux/MinGW cross-platform CMake build."
      },
      metrics: {
        fr: ["C++17 & SDL2 natif", "5 archétypes de tours", "UI & Audio intégrés", "CMake Linux + MinGW"],
        en: ["Native C++17 & SDL2", "5 Tower Archetypes", "Custom UI & Audio", "Linux + MinGW CMake"]
      },
      tech: ["C++17", "SDL2", "CMake", "OOP"],
      graphicType: "code",
      graphicCode: "// Modular Entity & Session Architecture (C++17 / SDL2)\nSession\n ├── Map & Wave Loader (custom map files)\n ├── Entities: Tower (Basic, Sniper, Canon, Freezing, AntiAir)\n ├── Projectiles & Flying/Ground Enemy targeting\n └── Custom SDL2 UI (Window, Buttons, Sprites, Audio)",
      submodules: {
        fr: [
          { tag: "Gameplay", title: "Entités polymorphes & ciblage spécialisé", desc: "Tours à comportements distincts : portée longue (Sniper), cadence élevée (Canon), ralentissement (Freezing) et filtrage d'unités aériennes (Anti-Air)." },
          { tag: "Moteur", title: "Couche graphique, UI et boucle d'événements", desc: "Encapsulation propre de SDL2 (fenêtrage, primitives géométriques, textes, boutons interactifs, effets sonores) et chargement de cartes externes." }
        ],
        en: [
          { tag: "Gameplay", title: "Polymorphic entities & targeting logic", desc: "Distinct tower behaviors including long-range Sniper, rapid Canon, slow-debuff Freezing, and air-only Anti-Air." },
          { tag: "Engine", title: "Custom SDL2 rendering, UI & map loader", desc: "Clean C++ wrappers for sprites, geometric primitives, buttons, audio playback, and text-based level files." }
        ]
      },
      links: []
    },

    /* ======================================================================
       LICENCE PROJECTS
       ====================================================================== */
    {
      id: "sunglass-poker",
      category: "licence",
      featured: true,
      period: { fr: "Licence 3 S6 · Projet Intégrateur (Projet Phare)", en: "B.Sc. Year 3 · Capstone Team Project (Flagship)" },
      badge: { fr: "Projet Phare Licence", en: "Bachelor's Capstone", type: "highlight" },
      title: {
        fr: "Sunglass Poker — Poker Texas Hold'em Multijoueur en Temps Réel",
        en: "Sunglass Poker — Real-Time Multiplayer Texas Hold'em Platform"
      },
      summary: {
        fr: "Projet intégrateur majeur de fin de Licence réalisé au sein de l'équipe Sun Games Studio (~290 commits personnels). Plateforme web complète de Texas Hold'em multijoueur temps réel : moteur de jeu et de combinaisons, synchronisation d'état Redux ↔ Socket.IO, boutique d'avatars/lunettes, classement, chat et déploiement multi-environnement.",
        en: "Major end-of-Bachelor software engineering capstone built with Sun Games Studio (~290 personal commits). Full-stack real-time Texas Hold'em web platform featuring a custom server game state machine, Redux ↔ Socket.IO action synchronization, cosmetic shop, rankings, live chat, and multi-environment deployment."
      },
      metrics: {
        fr: ["~290 commits personnels", "Temps réel Socket.IO + Redux", "Moteur Texas Hold'em complet", "MongoDB + VM Unistra + JSDoc"],
        en: ["~290 personal commits", "Socket.IO + Redux Sync", "Full Texas Hold'em Engine", "MongoDB + VM Deploy + JSDoc"]
      },
      tech: ["Node.js", "Socket.IO", "React", "Redux", "MongoDB", "Express", "JSDoc"],
      cover: "assets/images/sunglass/poker-table-clean.jpg",
      gallery: [
        {
          src: "assets/images/sunglass/poker-table-clean.jpg",
          caption: {
            fr: "Table de jeu multijoueur en direct : gestion des pots, tours de parole chronométrés, statuts (All-In, Raised, Checked) et révélation sélective des cartes.",
            en: "Live multiplayer table: pot tracking, timed betting turns, player action badges (All-In, Raised, Checked), and card reveal controls."
          }
        },
        {
          src: "assets/images/sunglass/betting-ui.jpg",
          caption: {
            fr: "Interface d'enchères rapide (Min, 1/4, 1/2, 3/4, All-In) et avatars personnalisés autour de la table.",
            en: "Ergonomic betting controls (Min, 1/4, 1/2, 3/4, All-In) and custom player avatars."
          }
        },
        {
          src: "assets/images/sunglass/sunglasses-store.jpg",
          caption: {
            fr: "Boutique cosmétique intégrée : personnalisation d'avatars, couleurs et lunettes pixel-art déblocables avec les jetons (SC).",
            en: "In-game cosmetic store for unlocking pixel-art sunglasses, avatars, and themes using earned chips."
          }
        },
        {
          src: "assets/images/sunglass/login-screen.jpg",
          caption: {
            fr: "Écran d'accueil et d'authentification de Sunglass Poker (direction artistique Sun Games Studio).",
            en: "Sunglass Poker welcome and authentication screen."
          }
        },
        {
          src: "assets/images/sunglass/arch-communication.svg",
          isSvgDiagram: true,
          caption: {
            fr: "Schéma d'architecture issu du rapport : communication temps réel entre clients React/Redux, serveur Node/Socket.IO et MongoDB.",
            en: "Report architecture diagram: real-time event flow across React/Redux clients, Node/Socket.IO server, and MongoDB."
          }
        },
        {
          src: "assets/images/sunglass/arch-action-path.svg",
          isSvgDiagram: true,
          caption: {
            fr: "Cheminement d'une action de jeu à travers le middleware WebSocket, les contrôleurs métier et l'hydratation ciblée des joueurs.",
            en: "End-to-end lifecycle of a player action through socket middleware, server store reducers, and targeted state hydration."
          }
        },
        {
          src: "assets/images/sunglass/arch-proxy.svg",
          isSvgDiagram: true,
          caption: {
            fr: "Architecture réseau et routage inverse (Proxy) pour le déploiement sur l'infrastructure virtuelle de l'université.",
            en: "Reverse-proxy and network routing topology for deployment on University virtual machines."
          }
        }
      ],
      submodules: {
        fr: [
          { tag: "Serveur", title: "Moteur de jeu & synchronisation Redux / Socket.IO", desc: "Orchestration des phases du Texas Hold'em (blinds, flop/turn/river, tapis/side-pots), hydratation sélective pour ne jamais exposer les mains adverses sur le réseau." },
          { tag: "Résilience", title: "Gestion AFK, reconnexion & relance auto", desc: "Purge automatique des sockets fantômes (3s), mise en cache des avatars, bascule de relance automatique de manche et journalisation structurée." },
          { tag: "DevOps", title: "Exécution multi-environnement & JSDoc", desc: "Scripts d'automatisation post-build séparant les modes local, base MongoDB partagée et déploiement VM Unistra + génération documentaire JSDoc complète." }
        ],
        en: [
          { tag: "Backend", title: "Game state machine & Redux / Socket.IO sync", desc: "Authoritative Texas Hold'em turn/betting controller with per-player state hydration ensuring hidden hole cards never leak to other clients." },
          { tag: "Reliability", title: "AFK handling, avatar caching & auto-restart", desc: "3-second dead-socket cleanup, server-side avatar caching, configurable table auto-restart toggle, and crash-safe state guards." },
          { tag: "Tooling", title: "Multi-environment builds & full JSDoc", desc: "Automated build pipelines targeting local MongoDB, shared remote DB, and University VMs, backed by full JSDoc API documentation." }
        ]
      },
      links: [
        { label: { fr: "Dépôt GitHub", en: "GitHub Repository" }, url: "https://github.com/Victor-Gierlowski/Licence-ProjetIntegrateur", primary: true }
      ]
    },

    {
      id: "julia-openmp-mpi",
      category: "licence",
      featured: false,
      period: { fr: "Licence 3 · Programmation Parallèle", en: "B.Sc. Year 3 · Parallel Programming" },
      badge: { fr: "OpenMP & MPI", en: "OpenMP & MPI", type: "normal" },
      title: {
        fr: "Ensembles Fractals de Julia — Équilibrage de Charge OpenMP & MPI",
        en: "Julia Fractal Sets — OpenMP Load Balancing & Hybrid MPI"
      },
      summary: {
        fr: "Parallélisation en C d'un générateur haute résolution d'ensembles fractals de Julia. Démonstration expérimentale du déséquilibre de charge d'une répartition statique par blocs (zones à divergence rapide vs lente) et résolution par ordonnancement dynamique OpenMP et distribution MPI.",
        en: "C parallelization of a high-resolution Julia fractal renderer. Demonstrated severe thread load-imbalance under naive block partitioning and resolved it via dynamic OpenMP scheduling and multi-process MPI work distribution."
      },
      metrics: {
        fr: ["Rendu BMP 144 Mo", "Analyse déséquilibre statique", "OpenMP dynamique + MPI", "Mesures de speedup"],
        en: ["144 MB High-Res BMP", "Load-imbalance study", "Dynamic OpenMP + MPI", "Speedup benchmarks"]
      },
      tech: ["C", "OpenMP", "MPI", "Makefile"],
      cover: "assets/images/licence/julia-fractal.jpg",
      gallery: [
        {
          src: "assets/images/licence/julia-fractal.jpg",
          caption: {
            fr: "Ensemble fractal de Julia généré par l'implémentation parallèle C (zones centrales très coûteuses en itérations vs bords immédiats).",
            en: "Julia fractal rendered by the parallel C implementation, illustrating spatially non-uniform iteration cost."
          }
        }
      ],
      submodules: {
        fr: [
          { tag: "OpenMP", title: "Version naïve vs équilibrage dynamique", desc: "Comparaison quantitative entre un découpage fixe par tranches et une distribution dynamique éliminant l'attente des threads." },
          { tag: "MPI", title: "Distribution inter-processus", desc: "Découpage maître/travailleurs par lignes/blocs avec agrégation finale de l'image bitmap haute définition." }
        ],
        en: [
          { tag: "OpenMP", title: "Naive block split vs dynamic scheduling", desc: "Benchmarked thread idle time on dense fractal spirals and eliminated bottlenecks using dynamic chunk scheduling." },
          { tag: "MPI", title: "Multi-process image synthesis", desc: "Distributed row/tile computation across MPI ranks and gathered the final 144 MB uncompressed BMP frame." }
        ]
      },
      links: []
    },

    {
      id: "l3-geom3d",
      category: "licence",
      featured: false,
      period: { fr: "Licence 3 · Géométrie 3D & FAIN", en: "B.Sc. Year 3 · 3D Geometry" },
      badge: { fr: "Maillages & OpenGL", en: "Meshes & OpenGL", type: "normal" },
      title: {
        fr: "Modélisation Géométrique 3D — Triangulation & Surfaces de Révolution",
        en: "3D Geometric Modeling — Polygon Triangulation & Surfaces of Revolution"
      },
      summary: {
        fr: "Fondamentaux de l'informatique graphique en C++ (QGLViewer) et C : transformations matricielles homogènes, triangulation de polygones, extrusion et génération procédurale de maillages triangulaires par révolution, complétés par un éditeur polygonal 2D (Bresenham & remplissage).",
        en: "Foundational C++/QGLViewer and C graphics projects covering 4×4 homogeneous transformations, 2D polygon triangulation, 3D extrusion, procedural surfaces of revolution, and interactive scanline/Bresenham polygon rasterization."
      },
      metrics: {
        fr: ["C++ & QGLViewer", "Triangulation & Extrusion", "Surfaces de révolution", "Bresenham & Remplissage"],
        en: ["C++ & QGLViewer", "Triangulation & Extrusion", "Surfaces of Revolution", "Bresenham & Scanline Fill"]
      },
      tech: ["C++", "C", "OpenGL", "QGLViewer", "Qt"],
      cover: "assets/images/licence/fain-polygon.png",
      gallery: [
        {
          src: "assets/images/licence/fain-polygon.png",
          caption: {
            fr: "Éditeur interactif de polygones 2D en C (sélection d'arêtes, modification de sommets et remplissage de régions).",
            en: "Interactive 2D polygon editor in C featuring vertex/edge manipulation and region filling."
          }
        }
      ],
      submodules: {
        fr: [
          { tag: "3D", title: "Maillages triangulaires & révolution", desc: "Construction de profils polygonaux et balayage angulaire générant un maillage 3D fermé (MeshTri) avec calcul des normales." },
          { tag: "2D", title: "Tracé de segments & remplissage polygonal", desc: "Algorithme de Bresenham, édition interactive à la souris et remplissage couleur en C." }
        ],
        en: [
          { tag: "3D", title: "Triangular meshes & revolution sweep", desc: "Constructed 2D polygonal profiles swept rotationally into indexed 3D triangle meshes with normal computation." },
          { tag: "2D", title: "Bresenham rasterization & polygon fill", desc: "Interactive C canvas supporting vertex insertion, edge selection, and polygon scanline filling." }
        ]
      },
      links: []
    },

    {
      id: "l3-ia-ml",
      category: "licence",
      featured: false,
      period: { fr: "Licence 3 · Intelligence Artificielle", en: "B.Sc. Year 3 · Artificial Intelligence" },
      badge: { fr: "ML sans framework", en: "From-Scratch ML", type: "normal" },
      title: {
        fr: "Apprentissage Supervisé from Scratch — Arbres de Décision & MLP",
        en: "Supervised Learning from Scratch — Decision Trees & Neural Network"
      },
      summary: {
        fr: "Implémentation complète en Python (sans bibliothèque d'apprentissage haut niveau) d'un algorithme d'arbres de décision avec contrôle de profondeur (3 à 8 branches) et d'un réseau de neurones artificiels sur données tabulaires normalisées.",
        en: "Pure-Python implementation of decision tree induction (with depth pruning from 3 to 8 levels and Graphviz export) alongside a custom multi-layer neural network evaluated on normalized tabular datasets."
      },
      metrics: {
        fr: ["Arbres de décision (prof. 3–8)", "Perceptron multicouche", "Normalisation & Validation", "Export visuel d'arbre"],
        en: ["Decision Trees (depth 3–8)", "Custom Neural Network", "Feature Normalization", "Visual Tree Export"]
      },
      tech: ["Python", "NumPy", "Graphviz"],
      cover: "assets/images/licence/decision-tree.png",
      gallery: [
        {
          src: "assets/images/licence/decision-tree.png",
          caption: {
            fr: "Visualisation automatique d'un arbre de décision généré par notre implémentation Python.",
            en: "Decision tree classifier automatically generated and exported by the Python implementation."
          }
        }
      ],
      submodules: {
        fr: [
          { tag: "Arbres", title: "Induction récursive & impact de la profondeur", desc: "Critères de partitionnement, sérialisation d'arbres de 3 à 8 niveaux et analyse du compromis biais / sur-apprentissage." },
          { tag: "Neurones", title: "Réseau de neurones & pré-traitement", desc: "Rétropropagation du gradient, normalisation des attributs continus et comparaison des prédictions finales." }
        ],
        en: [
          { tag: "Trees", title: "Recursive splitting & depth pruning", desc: "Evaluated generalization vs overfitting across serialized trees ranging from 3 to 8 levels." },
          { tag: "MLP", title: "Backpropagation & feature scaling", desc: "Implemented forward/backward passes and input normalization on synthetic classification benchmarks." }
        ]
      },
      links: []
    },

    {
      id: "l3-systems-networks",
      category: "licence",
      featured: false,
      period: { fr: "Licence 3 · Systèmes (ASE) & Réseaux", en: "B.Sc. Year 3 · OS Architecture & Networking" },
      badge: { fr: "C · POSIX · Sockets", en: "C · POSIX · Sockets", type: "normal" },
      title: {
        fr: "Concurrence POSIX, Assembleur Zorglub33 & Protocoles Réseaux C",
        en: "POSIX Concurrency, Assembly & C IPv4/IPv6 Socket Programming"
      },
      summary: {
        fr: "Travaux approfondis en programmation système et réseau sous Linux : routines en assembleur Zorglub33, synchronisation multi-threads POSIX (mutex, sémaphores, variables de condition, mémoire partagée) et pile d'applications UDP/TCP IPv4 & IPv6 validée sous Docker.",
        en: "Low-level Linux systems and network programming in C: Zorglub33 assembly routines, POSIX thread synchronization (fine-grained mutexes, semaphores, condition variables, shared memory), and IPv4/IPv6 UDP/TCP file-transfer & chat servers."
      },
      metrics: {
        fr: ["Pthreads, Mutex & Sémaphores", "Mémoire partagée POSIX", "Sockets TCP/UDP IPv4 & IPv6", "Tests CI & Docker"],
        en: ["Pthreads, Mutex & Semaphores", "POSIX Shared Memory", "IPv4/IPv6 TCP/UDP Sockets", "Docker & CI Testing"]
      },
      tech: ["C", "POSIX Threads", "Sockets C", "Assembly", "Docker"],
      graphicType: "code",
      graphicCode: "// Low-level Systems & Network Stack (C / Linux)\n[ASE] Zorglub33 ASM · Pthread Barriers · Fine-grained Mutex\n      Semaphores (Prod/Cons, Barber) · CondVars · POSIX shm\n[NET] UDPv4/v6 · TCPv4/v6 File Transfer · Multi-client Chat",
      submodules: {
        fr: [
          { tag: "ASE", title: "Synchronisation multi-threads & IPC", desc: "Résolution des problèmes classiques de concurrence (producteurs-consommateurs, philosophes, barrières, granularité de verrous) et appels en assembleur." },
          { tag: "Réseaux", title: "API Socket C dual-stack IPv4 / IPv6", desc: "12 modules progressifs allant de l'émetteur UDP brut au transfert fiable de fichiers en TCPv6 et serveur de chat multi-utilisateurs." }
        ],
        en: [
          { tag: "OS", title: "Multi-threaded synchronization & IPC", desc: "Implemented barriers, fine-grained locking, producer-consumer queues, dining philosophers in shared memory, and assembly routines." },
          { tag: "Net", title: "Dual-stack IPv4 / IPv6 C sockets", desc: "12 progressive modules culminating in reliable TCPv6 file transfer and a concurrent multi-client TCP chat server." }
        ]
      },
      links: []
    },

    /* ======================================================================
       PERSONAL GITHUB PROJECTS
       ====================================================================== */
    {
      id: "league-arena-tracker",
      category: "perso",
      featured: true,
      period: { fr: "Projet Personnel · Web & API Locale", en: "Personal Project · Web & Local API Bridge" },
      badge: { fr: "Déployé · GitHub Pages", en: "Deployed · GitHub Pages", type: "highlight" },
      title: {
        fr: "League Arena Tracker & Scanner Temps Réel LCU",
        en: "League Arena Tracker & Local LCU WebSocket Bridge"
      },
      summary: {
        fr: "Application web légère de suivi de progression des champions en mode Arena sur League of Legends, accompagnée d'un pont local en Python (compilé en exécutable autonome) écoutant les WebSockets de l'API locale du client Riot (LCU) pour valider automatiquement les parties.",
        en: "Fast static web tracker for League of Legends Arena mode progression, paired with a standalone Python local bridge scanning Riot's League Client Update (LCU) API and WebSockets for zero-click synchronization."
      },
      metrics: {
        fr: ["Frontend statique zéro dépendance", "Pont Python REST / WebSocket LCU", "Exécutable Windows PyInstaller", "CI GitHub Pages"],
        en: ["Zero-dependency Static Web", "Python LCU WebSocket Bridge", "Standalone PyInstaller .exe", "GitHub Pages CI"]
      },
      tech: ["JavaScript", "HTML5 / CSS3", "Python", "WebSockets (LCU)", "GitHub Actions"],
      graphicType: "code",
      graphicCode: "// Local Riot LCU Client <-> Static Web App Bridge\n[Riot Client Lockfile] ──(HTTPS/WSS)──> ws_scanner.py / server.py\n                                              │ (local sync)\n[GitHub Pages UI] <── localStorage + DataDragon JSON (160+ champs)",
      submodules: {
        fr: [
          { tag: "Web UI", title: "Interface double colonne & recherche instantanée", desc: "Séparation claire champions restants / validés, filtrage rapide sur les données Data Dragon allégées et persistance localStorage." },
          { tag: "LCU API", title: "Connecteur local Python & packaging .exe", desc: "Détection automatique des identifiants dynamiques du client Riot, écoute d'événements WebSocket et distribution sous forme d'exécutable Windows." }
        ],
        en: [
          { tag: "Web UI", title: "Dual-column tracker & instant filtering", desc: "Responsive split view (pending vs completed champions) powered by trimmed Data Dragon JSON and persistent localStorage state." },
          { tag: "LCU API", title: "Automated Riot client connector", desc: "Python server & WebSocket scanner reading local LCU lockfile credentials, packaged into a standalone Windows executable via PyInstaller." }
        ]
      },
      links: [
        { label: { fr: "Dépôt GitHub", en: "GitHub Repository" }, url: "https://github.com/Victor-Gierlowski/league_arena", primary: true }
      ]
    },

    {
      id: "toomanybaro",
      category: "perso",
      featured: false,
      period: { fr: "Projet Personnel · Modding C# / .NET 8", en: "Personal Project · C# / .NET 8 Game Mod" },
      badge: { fr: "Mod Complet · 5 Langues", en: "Full Mod · 5 Languages", type: "highlight" },
      title: {
        fr: "TooManyBaro — HUD Inspecteur de Recettes & Économie (Barotrauma)",
        en: "TooManyBaro — In-Game Recipe, Deconstruct & Economy HUD (Barotrauma)"
      },
      summary: {
        fr: "Mod C# (.NET 8) pour Barotrauma basé sur LuaCsForBarotrauma et Harmony. Ajoute une interface en jeu complète inspirée de JEI/TooManyItems : consultation récursive des recettes de fabrication, résultats de déconstruction, prix par faction/réputation et moteur de recherche.",
        en: "C# (.NET 8) client/server mod for Barotrauma built on LuaCsForBarotrauma and Harmony patching. Adds a full in-game JEI-style HUD for recursive crafting trees, deconstruction yields, merchant/faction pricing, and instant item search."
      },
      metrics: {
        fr: ["C# .NET 8 & Patchs Harmony", "Arbres de craft & déconstruction", "Infos marchands & réputation", "Traduit en FR, EN, ES, RU, ZH"],
        en: ["C# .NET 8 & Harmony Patches", "Crafting & Deconstruct Trees", "Merchant & Reputation Infos", "Localized: FR, EN, ES, RU, ZH"]
      },
      tech: ["C# (.NET 8)", "Harmony", "MonoGame UI", "Lua", "XML"],
      graphicType: "code",
      graphicCode: "// TooManyBaro — Client/Server Plugin Architecture (.NET 8)\nHarmony InventoryPatch + KeyBoardInput (customizable keybind)\n ├── GUIrecipes.cs     (Target & Ingredient sub-recipe cycling)\n ├── GUIdeconstruct.cs (Deconstruction outputs & conditions)\n ├── GUIinfos.cs       (Buy/Sell prices, Faction & Reputation)\n └── GUIsearch.cs + GUIoptions.cs (5 XML locales)",
      submodules: {
        fr: [
          { tag: "UI & Craft", title: "Navigation récursive des recettes & déconstruction", desc: "Affichage des recettes utilisant l'objet comme cible ou ingrédient avec rotation temporelle automatique des sous-ingrédients alternatifs." },
          { tag: "Injection", title: "Patchs Harmony, raccourcis & internationalisation", desc: "Intégration native à l'UI MonoGame de Barotrauma, configuration persistante du raccourci d'ouverture et support complet de 5 langues." }
        ],
        en: [
          { tag: "UI & Craft", title: "Recursive crafting & deconstruction browser", desc: "Inspects items both as crafting targets and ingredients, with timed cycling for multi-variant sub-ingredients and condition thresholds." },
          { tag: "Patching", title: "Harmony hooks, custom keybinds & 5 locales", desc: "Seamless MonoGame HUD integration, configurable options tab, and full XML localization across English, French, Spanish, Russian, and Chinese." }
        ]
      },
      links: [
        { label: { fr: "Dépôt GitHub", en: "GitHub Repository" }, url: "https://github.com/Victor-Gierlowski/barotrauma", primary: true }
      ]
    }
  ]
};
