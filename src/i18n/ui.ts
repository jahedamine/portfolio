// ============================================================
//  TOUS LES TEXTES DU SITE (FR / EN) — modifie ici pour changer le contenu
// ============================================================

export const languages = { fr: 'Français', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';
export const langs = Object.keys(languages) as Lang[];

export function otherLang(lang: Lang): Lang {
  return lang === 'fr' ? 'en' : 'fr';
}

const fr = {
  htmlLang: 'fr',
  ogLocale: 'fr_FR',
  common: {
    skip: 'Aller au contenu',
    menu: 'Menu',
    switchLabel: 'Switch to English',
    switchShort: 'EN',
    backToProjects: '← Tous les projets',
    prev: 'Projet précédent',
    next: 'Projet suivant',
  },
  nav: { home: 'Accueil', about: 'À propos', projects: 'Projets', contact: 'Contact' },
  meta: {
    home: {
      title: 'Jahed Amine — AI Engineer GenAI & RAG autodidacte',
      description:
        "Portfolio de Jahed Amine, AI Engineer autodidacte spécialisé GenAI & RAG : copilotes IA temps réel, LLM en local, machine learning appliqué. Projets : Phantom, détection de fraude, churn, prévision des ventes.",
    },
    about: {
      title: 'À propos — Jahed Amine',
      description:
        "Du service client à l'IA : le parcours de Jahed Amine, AI Engineer autodidacte (GenAI & RAG), et sa façon de construire des produits utiles.",
    },
    projects: {
      title: 'Projets — Jahed Amine',
      description:
        "Projets IA de Jahed Amine : Phantom (copilote temps réel pour centres d'appels), détection de fraude, prédiction du churn, prévision des ventes.",
    },
    contact: {
      title: 'Contact — Jahed Amine',
      description:
        'Contacter Jahed Amine, AI Engineer GenAI & RAG : e-mail, téléphone, GitHub et LinkedIn.',
    },
  },
  hero: {
    badge: 'Disponible pour missions & opportunités',
    hello: 'Salut,',
    iAm: 'Je suis',
    roles: ['AI Engineer', 'GenAI & RAG', 'Machine Learning'],
    role: 'AI Engineer — GenAI & RAG autodidacte',
    intro:
      "Je conçois des produits d'IA qui servent vraiment : copilotes temps réel, RAG, machine learning. Des systèmes fiables, en local quand la confidentialité compte.",
    ctaProjects: 'Voir mes projets',
    ctaContact: 'Me contacter',
    photoAlt: 'Portrait de Jahed Amine',
    chips: ['GenAI', 'RAG', 'LLM en local', 'FastAPI', 'Machine Learning'],
  },
  home: {
    kicker: '// projets',
    featuredTitle: 'Projets phares',
    featuredSub: 'Chaque projet est détaillé : problème, solution, choix techniques, captures et résultats.',
    allProjects: 'Tous les projets →',
    skillsKicker: '// stack',
    skillsTitle: 'Ce que je maîtrise',
    skillsSub: "Des outils choisis pour livrer vite, proprement, et sans dépendre du cloud quand ce n'est pas nécessaire.",
    skills: [
      {
        title: "GenAI & LLM",
        items: ['Transformers', 'Mistral 7B · Qwen2.5', 'Ollama (LLM en local)', 'Prompt Engineering', 'Fine-tuning LoRA / QLoRA', 'Quantification 4 bits'],
      },
      {
        title: "RAG & AI Engineering",
        items: ['Pipelines RAG', 'LangChain / LCEL', 'ChromaDB · FAISS', 'Embeddings & bases vectorielles', 'FastAPI · WebSocket', 'Orchestration d\'agents'],
      },
      {
        title: "Machine Learning",
        items: ['Scikit-learn · XGBoost', 'Random Forest', 'Classification · Régression · Prévision', 'Feature engineering', 'Évaluation des modèles'],
      },
      {
        title: "Développement & Data",
        items: ['Python', 'Git', 'Hugging Face', 'NumPy · Pandas · Matplotlib', 'Tests avec pytest'],
      },
    ],
    aboutKicker: '// à propos',
    aboutTitle: "Du service client à l'IA",
    aboutText:
      "Service client, vente, direction d'une usine de textile, trading forex : j'ai appris sur le terrain avant de me former seul à l'IA pendant un an. Ce parcours me donne un atout rare : comprendre le besoin des équipes avant d'écrire la première ligne de code.",
    aboutCta: 'Lire mon histoire →',
    ctaTitle: 'Un projet IA en tête ?',
    ctaText: "Parlons-en. Je réponds vite et je vous dis honnêtement ce qui est faisable.",
    ctaButton: 'Me contacter',
  },
  about: {
    kicker: '// à propos',
    title: 'Mon histoire',
    lead:
      "Je m'appelle Jahed Amine. Ingénieur IA autodidacte, spécialisé en GenAI et RAG, je suis basé à Settat, au Maroc. Voici comment je suis arrivé là, sans raccourci.",
    photoAlt: "Illustration de Jahed Amine devant ses écrans, avec un assistant IA",
    chapters: [
      {
        year: "2012 — 2018",
        title: "Deux diplômes Bac+2 : technique, puis commerce",
        text: "Un baccalauréat SVT à Settat, puis deux diplômes de technicien spécialisé (Bac+2) : génie climatique à Casablanca (2014), puis commerce à Settat (2018). Une base technique et une base commerciale : les deux me servent encore aujourd'hui.",
      },
      {
        year: "2018 — 2022",
        title: "Le terrain : service client et vente",
        text: "Téléconseiller pour le service technique d'Orange France, puis pour le service client de Total Énergies, agent commercial de gare à l'ONCF, vendeur en usine de textile. J'y ai appris l'essentiel : écouter, reformuler, résoudre un problème en direct, et comprendre ce qui frustre vraiment un client.",
      },
      {
        year: "2022 — 2024",
        title: "Gérant d'usine et trader forex indépendant",
        text: "Je dirige une usine de textile à Casablanca (novembre 2022 – août 2024) et je trade le marché forex en indépendant. Discipline, gestion du risque, décisions à partir de données : une école exigeante, et c'est elle qui m'amène à la programmation.",
      },
      {
        year: "2023",
        title: "Le déclic du code",
        text: "Pour automatiser mes idées de trading, je me mets à programmer : Python, HTML, CSS, avec mes premiers certificats SoloLearn et Kaggle. Le déclic est immédiat : construire des outils qui fonctionnent, c'est exactement ce que je veux faire.",
      },
      {
        year: "Déc. 2024 — nov. 2025",
        title: "Un an de formation intensive en IA",
        text: "Je m'engage dans une formation autodidacte d'un an : machine learning, deep learning, LLM, RAG, fine-tuning. Pas de diplôme d'école d'ingénieur, mais des pipelines ML, DL et GenAI implémentés, des projets concrets et des certifications (voir plus bas).",
      },
      {
        year: "Depuis 2026",
        title: "Je construis Phantom et je livre des projets ML",
        text: "Je fonde Phantom (février 2026), un copilote IA temps réel pour les centres d'appels, et je construis mes systèmes de machine learning : détection de fraude, prédiction du churn, prévision des ventes, recommandation. Mon passé au contact des clients m'aide à parler le même langage que les équipes que je veux aider. Aujourd'hui, je cherche un poste ou un stage en IA.",
      },
    ],
    valuesTitle: 'Ma façon de travailler',
    values: [
      { title: 'Utile avant tout', text: "Un projet doit résoudre un vrai problème. Je commence par le terrain, pas par la techno." },
      { title: 'Local & confidentiel', text: "Quand les données sont sensibles, je privilégie des architectures qui tournent en local, sans envoi dans le cloud." },
      { title: 'Mesuré, pas promis', text: "Je teste, je mesure (latence, métriques) et je dis ce qui marche — et ce qui reste à améliorer." },
    ],
    educationTitle: 'Formation',
    education: "Deux diplômes de technicien spécialisé (Bac+2) : génie climatique (2014) et commerce (2018), puis une formation autodidacte intensive en IA (déc. 2024 – nov. 2025).",
    certsKicker: "// certifications",
    certsTitle: "Certifications",
    certsSub: "Formations suivies en ligne sur Kaggle Learn, SoloLearn et Heure IA. Cliquez sur un certificat pour l'agrandir.",
    ctaText: 'Envie de collaborer ?',
    ctaButton: 'Me contacter',
  },
  projects: {
    kicker: '// projets',
    title: 'Projets',
    sub: "Ces projets ne sont pas hébergés en ligne : chaque page détaille le problème, la solution, l'architecture, avec des captures du fonctionnement et des résultats.",
    view: 'Voir le projet',
    stack: 'Stack',
    results: 'En chiffres',
    gallery: 'Captures & résultats',
    galleryHint: 'Cliquez sur une image pour l’agrandir.',
    links: 'Liens',
    close: 'Fermer',
    empty: 'Aucun projet pour le moment.',
  },
  contact: {
    kicker: '// contact',
    title: 'Parlons de votre projet',
    sub: "Un projet, une mission, une opportunité ou juste une question : écrivez-moi, je réponds rapidement.",
    email: 'E-mail',
    phone: 'Téléphone',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    emailCta: 'Envoyer un e-mail',
    phoneCta: 'Appeler',
    githubCta: 'Voir mes dépôts',
    linkedinCta: 'Me suivre / me contacter',
    availabilityTitle: 'Disponibilité',
    availabilityText: "Poste ou stage en IA, missions freelance GenAI/RAG et collaborations. Basé à Settat (Maroc), je travaille à distance ou sur place partout dans le Monde.",
  },
  footer: {
    rights: 'Tous droits réservés.',
    built: 'Conçu et développé par Jahed Amine',
  },
};

const en: typeof fr = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  common: {
    skip: 'Skip to content',
    menu: 'Menu',
    switchLabel: 'Passer en français',
    switchShort: 'FR',
    backToProjects: '← All projects',
    prev: 'Previous project',
    next: 'Next project',
  },
  nav: { home: 'Home', about: 'About', projects: 'Projects', contact: 'Contact' },
  meta: {
    home: {
      title: 'Jahed Amine — Self-taught AI Engineer, GenAI & RAG',
      description:
        "Portfolio of Jahed Amine, a self-taught AI Engineer specialised in GenAI & RAG: real-time AI copilots, local LLMs, applied machine learning. Projects: Phantom, fraud detection, churn, sales forecasting.",
    },
    about: {
      title: 'About — Jahed Amine',
      description:
        "From customer service to AI: the journey of Jahed Amine, self-taught AI Engineer (GenAI & RAG), and how he builds useful products.",
    },
    projects: {
      title: 'Projects — Jahed Amine',
      description:
        "AI projects by Jahed Amine: Phantom (real-time copilot for call centers), fraud detection, churn prediction, sales forecasting.",
    },
    contact: {
      title: 'Contact — Jahed Amine',
      description:
        'Get in touch with Jahed Amine, GenAI & RAG AI Engineer: email, phone, GitHub and LinkedIn.',
    },
  },
  hero: {
    badge: 'Available for missions & opportunities',
    hello: 'Hi,',
    iAm: "I'm",
    roles: ['AI Engineer', 'GenAI & RAG', 'Machine Learning'],
    role: 'Self-taught AI Engineer — GenAI & RAG',
    intro:
      "I design AI products that actually matter: real-time copilots, RAG, machine learning. Reliable systems, running locally when privacy matters.",
    ctaProjects: 'See my projects',
    ctaContact: 'Get in touch',
    photoAlt: 'Portrait of Jahed Amine',
    chips: ['GenAI', 'RAG', 'Local LLMs', 'FastAPI', 'Machine Learning'],
  },
  home: {
    kicker: '// projects',
    featuredTitle: 'Featured projects',
    featuredSub: 'Each project is detailed: problem, solution, technical choices, screenshots and results.',
    allProjects: 'All projects →',
    skillsKicker: '// stack',
    skillsTitle: 'What I work with',
    skillsSub: "Tools picked to ship fast, cleanly, and without depending on the cloud when it isn't needed.",
    skills: [
      {
        title: "GenAI & LLM",
        items: ['Transformers', 'Mistral 7B · Qwen2.5', 'Ollama (local LLMs)', 'Prompt Engineering', 'LoRA / QLoRA fine-tuning', '4-bit quantization'],
      },
      {
        title: "RAG & AI Engineering",
        items: ['RAG pipelines', 'LangChain / LCEL', 'ChromaDB · FAISS', 'Embeddings & vector databases', 'FastAPI · WebSocket', 'Agent orchestration'],
      },
      {
        title: "Machine Learning",
        items: ['Scikit-learn · XGBoost', 'Random Forest', 'Classification · Regression · Forecasting', 'Feature engineering', 'Model evaluation'],
      },
      {
        title: "Development & Data",
        items: ['Python', 'Git', 'Hugging Face', 'NumPy · Pandas · Matplotlib', 'Testing with pytest'],
      },
    ],
    aboutKicker: '// about',
    aboutTitle: 'From customer service to AI',
    aboutText:
      "Customer service, sales, running a textile factory, forex trading: I learned on the ground before teaching myself AI for a year. That path gives me a rare edge: understanding what teams need before writing the first line of code.",
    aboutCta: 'Read my story →',
    ctaTitle: 'Got an AI project in mind?',
    ctaText: "Let's talk. I reply fast and I'll tell you honestly what is feasible.",
    ctaButton: 'Get in touch',
  },
  about: {
    kicker: '// about',
    title: 'My story',
    lead:
      "I'm Jahed Amine, a self-taught AI Engineer specialised in GenAI and RAG, based in Settat, Morocco. Here's how I got here, no shortcuts.",
    photoAlt: "Illustration of Jahed Amine at his desk with an AI assistant",
    chapters: [
      {
        year: "2012 — 2018",
        title: "Two Bac+2 diplomas: technical, then business",
        text: "A science baccalaureate in Settat, then two specialised technician diplomas (Bac+2): HVAC engineering in Casablanca (2014), then business in Settat (2018). A technical base and a commercial base: I still use both today.",
      },
      {
        year: "2018 — 2022",
        title: "The field: customer service and sales",
        text: "Phone advisor for Orange France's technical support, then for Total Énergies' customer service, railway station sales agent at ONCF, salesperson in a textile factory. I learned the essentials there: listening, rephrasing, solving a problem live, and understanding what really frustrates a customer.",
      },
      {
        year: "2022 — 2024",
        title: "Factory manager and independent forex trader",
        text: "I run a textile factory in Casablanca (November 2022 – August 2024) and trade the forex market independently. Discipline, risk management, decisions driven by data: a demanding school, and the one that led me to programming.",
      },
      {
        year: "2023",
        title: "The spark of code",
        text: "To automate my trading ideas, I started to code: Python, HTML, CSS, with my first SoloLearn and Kaggle certificates. The spark was immediate: building tools that work is exactly what I want to do.",
      },
      {
        year: "Dec. 2024 — Nov. 2025",
        title: "One year of intensive AI training",
        text: "I committed to a year of self-taught training: machine learning, deep learning, LLMs, RAG, fine-tuning. No engineering-school diploma, but ML, DL and GenAI pipelines actually implemented, concrete projects and certifications (see below).",
      },
      {
        year: "Since 2026",
        title: "Building Phantom and delivering ML projects",
        text: "I founded Phantom (February 2026), a real-time AI copilot for call centers, and I build my machine learning systems: fraud detection, churn prediction, sales forecasting, recommendation. My customer-facing past helps me speak the same language as the teams I want to help. Today, I'm looking for an AI position or internship.",
      },
    ],
    valuesTitle: 'How I work',
    values: [
      { title: 'Useful first', text: "A project must solve a real problem. I start from the field, not from the tech." },
      { title: 'Local & confidential', text: "When data is sensitive, I favour architectures that run locally, with nothing sent to the cloud." },
      { title: 'Measured, not promised', text: "I test, I measure (latency, metrics) and I say what works — and what still needs improvement." },
    ],
    educationTitle: 'Education',
    education: "Two specialised technician diplomas (Bac+2): HVAC engineering (2014) and business (2018), then intensive self-taught AI training (Dec. 2024 – Nov. 2025).",
    certsKicker: "// certifications",
    certsTitle: "Certifications",
    certsSub: "Courses completed online on Kaggle Learn, SoloLearn and Heure IA. Click a certificate to enlarge it.",
    ctaText: 'Want to work together?',
    ctaButton: 'Get in touch',
  },
  projects: {
    kicker: '// projects',
    title: 'Projects',
    sub: "These projects are not hosted online: each page details the problem, the solution and the architecture, with screenshots of how it works and what it achieves.",
    view: 'View project',
    stack: 'Stack',
    results: 'Key figures',
    gallery: 'Screenshots & results',
    galleryHint: 'Click an image to enlarge it.',
    links: 'Links',
    close: 'Close',
    empty: 'No projects yet.',
  },
  contact: {
    kicker: '// contact',
    title: "Let's talk about your project",
    sub: "A project, a mission, an opportunity or just a question: write to me, I reply quickly.",
    email: 'Email',
    phone: 'Phone',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    emailCta: 'Send an email',
    phoneCta: 'Call',
    githubCta: 'Browse my repos',
    linkedinCta: 'Follow / connect',
    availabilityTitle: 'Availability',
    availabilityText: "AI position or internship, freelance GenAI/RAG missions and collaborations. Based in Settat (Morocco), I work remotely or on site in the world.",
  },
  footer: {
    rights: 'All rights reserved.',
    built: 'Designed and built by Jahed Amine',
  },
};

export const ui = { fr, en } as const;
export type UI = typeof fr;

export function getUI(lang: Lang): UI {
  return ui[lang];
}

/** Chemin de la page courante dans l'autre langue (simple échange du préfixe /fr/ ↔ /en/). */
export function swapLangPath(pathname: string, to: Lang): string {
  return pathname.replace(/^\/(fr|en)(\/|$)/, `/${to}$2`);
}
