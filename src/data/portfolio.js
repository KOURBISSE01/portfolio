export const profile = {
  name: "Aymane KOURBISSE",
  role: "Développeur IA et applications",
  location: "Casablanca, Maroc",
  education:
    "Licence d’Excellence en Intelligence Artificielle — FSBM Casablanca ; première année du Master d’Excellence en IA.",
  description:
    "Je combine Machine Learning, GenAI et développement d’applications pour transformer les données en solutions concrètes. J’aime explorer la vision par ordinateur, le RAG et les systèmes multi-agents, puis les relier à des interfaces web et mobiles.",
  email: "Aymane.kourbisse@gmail.com",
  github: "https://github.com/KOURBISSE01",
  linkedin: "https://www.linkedin.com/in/aymane-kourbisse/",
};

export const achievements = [
  {
    eyebrow: "Build with Gemma · 2026",
    title: "2e place · NutriVision",
    description: "NutriVision, assistant nutritionnel multi-agents.",
    projectId: "nutrivision",
  },
  {
    eyebrow: "GoMyCode × NVIDIA",
    title: "Participation · NAJDDA",
    description: "Participation avec un prototype d’assistance en santé.",
    projectId: "najdda",
  },
  {
    eyebrow: "NASA Space Apps Challenge · 2026",
    title: "LUNAPOLE · Défi CLPS",
    description:
      "LUNAPOLE explore l’éclairement solaire et la visibilité de la Terre au pôle Sud lunaire.",
    projectId: "lunapole",
  },
];

export const skillGroups = [
  {
    title: "IA & apprentissage automatique",
    icon: "brain",
    items: [
      "Machine Learning",
      "Deep Learning",
      "LSTM",
      "TensorFlow",
      "scikit-learn",
      "RAG",
      "Vision par ordinateur",
      "LLM",
      "LangGraph",
    ],
  },
  {
    title: "Langages & développement",
    icon: "code",
    items: [
      "Python",
      "Java",
      "Kotlin",
      "C / C++",
      "JavaScript",
      "SQL",
      "React",
      "Node.js",
      "Flutter",
      "Expo",
      "Flask",
    ],
  },
  {
    title: "Données & analyse",
    icon: "chart",
    items: ["NumPy", "Pandas", "Matplotlib", "Power BI"],
  },
  {
    title: "Outils & plateformes",
    icon: "wrench",
    items: [
      "Firebase",
      "PostgreSQL",
      "ChromaDB",
      "n8n",
      "Git",
      "Linux",
      "Oracle SQL",
    ],
  },
];

export const projects = [
  {
    id: "nutrivision",
    title: "NutriVision",
    category: "IA · Nutrition",
    event: "Build with Gemma 2026 · 2e place",
    summary:
      "Sur une photo, YOLOv8 reconnaît 70 catégories de plats marocains. Gemma explique ensuite leur apport nutritionnel.",
    description:
      "Prototype d’assistant nutritionnel qui combine la détection de plats marocains, l’analyse par Gemma 4B et des recommandations tenant compte de conditions de santé.",
    stack: [
      "YOLOv8",
      "Gemma 4B",
      "RAG",
      "ChromaDB",
      "React",
      "Flask",
      "Firebase",
    ],
    highlights: [
      "Modèle YOLOv8 couvrant 70 catégories de plats marocains.",
      "Architecture multi-agents avec recherche documentaire RAG.",
      "Recommandations nutritionnelles adaptées aux conditions de santé.",
    ],
    source: "https://github.com/BLD933/NutriVision",
    featured: true,
    video: "https://www.youtube.com/watch?v=kTj1RHPtZTc",
  },
  {
    id: "najdda",
    title: "NAJDDA",
    category: "IA · Assistance en santé",
    event: "GoMyCode × NVIDIA",
    summary:
      "Prototype multilingue d’assistance et d’orientation en santé, avec des parcours spécialisés.",
    description:
      "Prototype d’assistance en santé qui couvre le triage, l’aide au diagnostic et des parcours pour la pharmacie, la grossesse, la pédiatrie et les allergies. Il prend en charge l’arabe, la darija, le français et l’anglais.",
    stack: [
      "LangGraph",
      "Gemini",
      "Node.js",
      "React",
      "Expo",
      "PostgreSQL",
      "n8n",
    ],
    highlights: [
      "Parcours d’assistance pour plusieurs besoins de santé.",
      "Échanges en arabe, darija, français et anglais.",
      "Automatisations SOS et WhatsApp avec n8n.",
    ],
    source: "https://github.com/BLD933/najdda",
    featured: false,
    notice:
      "Prototype d’assistance ; ce projet n’est pas un service clinique certifié.",
  },
  {
    id: "air-quality",
    title: "Prévision de la qualité de l’air",
    category: "Deep Learning · Séries temporelles",
    event: "Projet de fin de module · FSBM",
    summary:
      "Prévision des concentrations de PM2.5 à Delhi et alertes AQI à partir de données environnementales.",
    description:
      "Projet de prévision des concentrations de PM2.5 à Delhi par réseaux LSTM, avec imputation MICE pour le prétraitement des données et un système d’alerte AQI.",
    stack: ["Python", "TensorFlow", "scikit-learn", "Pandas", "LSTM", "MICE"],
    highlights: [
      "Prévision de PM2.5 à partir de séries temporelles environnementales.",
      "Prétraitement avec imputation MICE.",
      "Alertes AQI pour signaler les pics de pollution.",
    ],
    source:
      "https://github.com/KOURBISSE01/Pr-diction-de-la-Qualit-de-l-Air-par-Deep-Learning",
    featured: false,
  },
  {
    id: "fsbm",
    title: "WhatsApp FSBM",
    category: "Chatbot · RAG",
    event: "Projet de fin d’études · FSBM",
    summary:
      "Sur WhatsApp, les étudiants posent leurs questions et reçoivent une réponse tirée des pages de la faculté.",
    description:
      "Chatbot WhatsApp basé sur Rasa et un pipeline RAG pour retrouver des informations sur les formations, départements et actualités de la faculté.",
    stack: [
      "Rasa",
      "RAG",
      "ChromaDB",
      "sentence-transformers",
      "Groq",
      "WhatsApp",
    ],
    highlights: [
      "Réponses aux questions sur la vie universitaire à la FSBM.",
      "Recherche documentaire avec ChromaDB et sentence-transformers.",
      "Informations issues d’une base de connaissances universitaire.",
    ],
    source: "https://github.com/KOURBISSE01/Chatbot-Intelligent-WhatsApp-FSBM",
    featured: true,
  },
  {
    id: "lunapole",
    title: "LUNAPOLE",
    category: "Sciences spatiales · Visualisation",
    event: "NASA Space Apps Challenge 2026",
    summary: "Notre carte montre quand le Soleil et la Terre sont visibles au-dessus du relief du pôle Sud lunaire.",
    description: "Pour le défi CLPS Lunar Mission Browser, nous avons combiné les données topographiques LOLA et les éphémérides NAIF/SPICE pour calculer l’horizon local.",
    stack: ["Python", "NumPy", "SpiceyPy", "Rasterio", "JavaScript", "Three.js"],
    highlights: ["Prise en compte du relief, de la courbure lunaire et de la libration.", "Analyse de l’ensoleillement et de la visibilité de la Terre."],
    source: "https://github.com/nasa-space-apps-2026/lunapole",
    featured: true,
    notice: "Prototype de démonstration, pas un logiciel de vol.",
  },
  {
    id: "marche-maroc",
    title: "Marchés du Maroc",
    category: "Machine Learning · Immobilier et automobile",
    event: "",
    summary: "Deux modèles estiment les prix affichés sur les annonces automobiles et immobilières au Maroc.",
    description: "L’application Streamlit permet de comparer les annonces par ville, de repérer les données atypiques et de visualiser les facteurs qui influencent chaque estimation.",
    stack: ["Python", "scikit-learn", "DBSCAN", "Streamlit", "Docker"],
    highlights: ["Modèles distincts pour les deux marchés.", "Audit des données et détection des doublons.", "Évaluation sur un jeu de test réservé."],
    source: "https://github.com/KOURBISSE01/marche-maroc",
    featured: false,
  },
  {
    id: "brats",
    title: "BraTS Tumor Agent",
    category: "Vision 3D · Recherche",
    event: "",
    summary: "Extraction de 11 biomarqueurs à partir de segmentations 3D d’IRM cérébrales et génération d’un rapport sourcé.",
    description: "Le prototype associe des mesures sur les volumes segmentés à une recherche documentaire pour produire un rapport de recherche.",
    stack: ["Python", "NumPy", "Pydantic", "RAG", "MCP"],
    highlights: ["Mesures calculées sur les segmentations BraTS 2023.", "Recherche de passages pertinents avec BM25."],
    notice: "Prototype de recherche sans usage clinique.",
    source: "https://github.com/KOURBISSE01/brats-tumor-agent",
    featured: false,
  },
  {
    id: "rpa",
    title: "Automatisation RPA · Bot WhatsApp",
    category: "Automatisation · RPA",
    event: "",
    summary:
      "Automatisation de convocations personnalisées pour le flux de recrutement d’un club.",
    description:
      "Script Python qui traite les données des candidats et automatise l’envoi de convocations personnalisées via WhatsApp Web.",
    stack: ["Python", "Selenium", "Pandas", "WhatsApp Web"],
    highlights: [
      "Lecture et traitement des données des candidats.",
      "Envoi de messages de convocation personnalisés.",
      "Automatisation d’une étape du recrutement du club.",
    ],
    source: "https://github.com/KOURBISSE01/Automatisation-RPA-Bot-WhatsApp",
    featured: false,
  },
  {
    id: "events",
    title: "Application mobile de gestion événementielle",
    category: "Application mobile",
    event: "",
    summary: "Gestion d’événements et suivi de présence par QR code.",
    description:
      "Application mobile Flutter connectée à Firebase pour gérer des événements, enregistrer les présences par scan de QR code et exporter les données.",
    stack: ["Flutter", "Firebase", "QR code", "Riverpod", "Excel"],
    highlights: [
      "Création et gestion d’événements.",
      "Enregistrement des présences par scan de QR code.",
      "Export des données de présence vers Excel.",
    ],
    source:
      "https://github.com/KOURBISSE01/Application-Mobile-de-Gestion-v-nementielle",
    featured: false,
  },
];
