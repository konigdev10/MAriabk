/**
 * Toutes les informations de Maria sont regroupées ici.
 * Remplacez chaque [à compléter] par une vraie information.
 * Il ne faut jamais publier un chiffre ou un témoignage inventé.
 */
export const profile = {
  name: "Maria BAKEKOLO",
  fullName: "BAKEKOLO OTEYBET Guychelvie Maria Germina",
  firstName: "Maria",
  title: "Community Manager freelance & Social Media Manager",
  city: "Brazzaville & à distance",
  promise:
    "Je donne de la visibilité à votre cause, pendant que vous agissez sur le terrain.",
  heroIntro:
    "TikTok, Facebook, LinkedIn : je crée vos contenus, je publie, je réponds à votre communauté. Je travaille uniquement avec des ONG — événements, campagnes, emploi des jeunes, insertion — à Brazzaville et à distance.",
  formationPlaceholder: "[à compléter : formation(s) ou certification(s)]",
  whatsapp: "05 503 93 06",
  whatsappLink: "https://wa.me/242055039306",
  email: "mariabakekolo916@gmail.com",
  facebookUrl: "https://www.facebook.com/share/1KYTNHpwxA/",
  tiktokUrl: "https://www.tiktok.com/@mariabkstudio",
  tiktokHandle: "@mariabkstudio",
  // À compléter avec l'URL du profil LinkedIn de Maria (vide = icône affichée sans lien)
  linkedinUrl: "",
  responseTime: "[à confirmer : délai de réponse habituel]",
  availability: "[à compléter : disponibilité actuelle]",
  photoNote: "Photo de Maria à ajouter",
};

export const experiences = [
  {
    role: "Community Manager",
    place: "Molakisi",
    period: "[à compléter : période]",
  },
  {
    role: "Expérience professionnelle",
    place: "SEOPC",
    period: "[à compléter : poste et période]",
  },
  {
    role: "Social Media Manager",
    place: "Jeune Emploi",
    period: "[à compléter : période]",
  },
];

export const sectors = [
  "ONG",
  "Éducation",
  "Emploi des jeunes",
  "Orientation",
  "Insertion professionnelle",
  "Événements solidaires",
];

export const advantages = [
  {
    title: "Des contenus réguliers",
    text: "Fini les pages qui dorment pendant trois semaines, puis publient cinq fois le même jour. Vos événements et campagnes méritent mieux.",
  },
  {
    title: "Un ton proche de vos publics",
    text: "Des mots simples, en français clair, pour vos bénéficiaires, vos partenaires et vos donateurs — sans jargon.",
  },
  {
    title: "Un point chaque mois",
    text: "Portée, réactions, candidatures ou réponses partenaires : ce qui a marché, ce qu’on ajuste. Vous suivez sans y passer vos soirées.",
  },
];

export type Service = {
  number: string;
  title: string;
  text: string;
  youGet: string;
  accent: "coral" | "violet" | "yellow" | "teal" | "ink" | "pink";
};

export const services: Service[] = [
  {
    number: "01",
    title: "Gestion de pages",
    text: "Je publie sur TikTok, Facebook et LinkedIn vos activités, événements et campagnes, et je garde le contact avec votre communauté organisé.",
    youGet: "Vous recevez : des pages tenues à jour, sans y penser.",
    accent: "coral",
  },
  {
    number: "02",
    title: "Calendrier éditorial",
    text: "Un mois de contenus prévu à l’avance : temps forts de votre ONG, événements, campagnes en cours, légendes et jours de publication.",
    youGet: "Vous recevez : un planning clair, validé par vous.",
    accent: "violet",
  },
  {
    number: "03",
    title: "Visuels & photos",
    text: "Affiches d’événements, appels à candidature, appels aux partenaires, annonces de programme : des visuels nets, lisibles sur téléphone.",
    youGet: "Vous recevez : des images prêtes à publier, dans vos couleurs.",
    accent: "yellow",
  },
  {
    number: "04",
    title: "Vidéos courtes",
    text: "TikTok et formats courts Facebook : présentation d’un projet, coulisses d’un événement, question-réponse utile pour vos bénéficiaires, en 15 à 60 secondes.",
    youGet: "Vous recevez : des vidéos courtes montées sur CapCut, sous-titrées.",
    accent: "teal",
  },
  {
    number: "05",
    title: "Publicité Meta",
    text: "Campagnes Facebook via Meta Business Suite pour toucher participants, partenaires ou donateurs, à Brazzaville ou à distance : objectif, zone et budget définis avec vous.",
    youGet: "Vous recevez : un rapport simple sur ce que la publicité a rapporté.",
    accent: "pink",
  },
  {
    number: "06",
    title: "Modération",
    text: "Commentaires et questions de bénéficiaires, partenaires ou donateurs : je réponds vite, poliment, et je vous alerte dès qu’il faut votre décision.",
    youGet: "Vous recevez : des abonnés écoutés, une image soignée.",
    accent: "ink",
  },
];

export const processSteps = [
  {
    step: "1",
    title: "On fait le point",
    text: "20 minutes pour parler de votre ONG, de vos publics et de l’événement ou de la campagne à faire connaître.",
  },
  {
    step: "2",
    title: "Je vous propose un plan",
    text: "Réseaux prioritaires, types de contenus et planning du premier mois. Sans engagement caché.",
  },
  {
    step: "3",
    title: "On publie, on ajuste",
    text: "Vous validez, je publie. Chaque mois, on regarde les résultats et on améliore.",
  },
];

export type CaseStudy = {
  id: string;
  tabLabel: string;
  sector: string;
  client: string;
  period: string;
  problem: string;
  actions: string[];
  results: { label: string; before: string; after: string }[];
  screenshotNote: string;
  /** Visuel réel dans /public */
  image?: string;
  imageAlt?: string;
  accent: "coral" | "violet" | "teal";
};

export const caseStudies: CaseStudy[] = [
  {
    id: "seopc",
    tabLabel: "SEOPC",
    sector: "ONG — Éducation, orientation & insertion professionnelle",
    client: "SEOPC — Salon de l’Éducation, de l’Orientation scolaire et de l’Insertion Professionnelle au Congo",
    period: "[à compléter : poste occupé et période]",
    problem:
      "[à compléter : la situation au départ — ex. événements à faire connaître, appels à candidature peu visibles, page irrégulière…]",
    actions: [
      "[à compléter : les actions réellement menées (affiches d’événements, publications, calendrier…)]",
      "[à compléter : réseaux utilisés et rythme de publication]",
      "[à compléter : réponse aux questions des jeunes et des partenaires, si menée]",
    ],
    results: [
      { label: "Portée des publications", before: "[à compléter]", after: "[à compléter]" },
      { label: "Interactions", before: "[avant]", after: "[après]" },
      { label: "Candidatures / inscriptions", before: "[avant]", after: "[après]" },
    ],
    screenshotNote:
      "Affiche « Les MJV chez vous » (employabilité et orientation). À préciser : plateforme et période de diffusion.",
    image: "/seopc-mjv.jpg",
    imageAlt: "Affiche SEOPC Les MJV chez vous, employabilité et orientation",
    accent: "coral",
  },
  {
    id: "molakisy",
    tabLabel: "Molakisy Center",
    sector: "ONG — Action sociale & solidarité",
    client: "Molakisy Center",
    period: "[à compléter : période en tant que Community Manager]",
    problem:
      "[à compléter : la situation au départ — ex. appel aux partenaires à lancer, action de Noël à faire connaître…]",
    actions: [
      "[à compléter : les actions réellement menées (affiche de l’appel aux partenaires, publications, messages…)]",
      "[à compléter : réseaux utilisés et rythme de publication]",
      "[à compléter : suivi des réponses des partenaires et sponsors, si mené]",
    ],
    results: [
      { label: "Portée des publications", before: "[à compléter]", after: "[à compléter]" },
      { label: "Réponses partenaires / sponsors", before: "[avant]", after: "[après]" },
      { label: "Interactions", before: "[avant]", after: "[après]" },
    ],
    screenshotNote:
      "Affiche de l’appel aux partenaires et sponsors pour un Noël solidaire (Molakisy Center, SEOPC et partenaires).",
    image: "/molakisy-noel-solidaire.jpg",
    imageAlt: "Affiche Molakisy Center d'appel aux partenaires et sponsors pour un Noël solidaire",
    accent: "violet",
  },
  {
    id: "jeune-emploi",
    tabLabel: "Jeune Emploi",
    sector: "ONG / social — Emploi des jeunes",
    client: "Jeune Emploi (Jeunes-Emploi-Congo)",
    period: "[à compléter : période en tant que Social Media Manager]",
    problem:
      "[à compléter : la situation au départ — ex. messages sur l’orientation peu visibles, jeunes peu engagés sur les pages…]",
    actions: [
      "[à compléter : les actions réellement menées (vidéos sur l’orientation, publications, calendrier…)]",
      "[à compléter : réseaux utilisés et rythme de publication]",
      "[à compléter : réponse aux questions des jeunes, si menée]",
    ],
    results: [
      { label: "Vues des vidéos", before: "[à compléter]", after: "[à compléter]" },
      { label: "Interactions", before: "[avant]", after: "[après]" },
      { label: "Questions reçues des jeunes", before: "[avant]", after: "[après]" },
    ],
    screenshotNote:
      "Vidéo motion design « Que te manque-t-il ? Orientation ? » (28 s) — à voir en lecture dans la galerie ci-dessous.",
    image: "/video-jeunes-emploi-poster.jpg",
    imageAlt: "Vidéo Jeunes-Emploi-Congo sur l'orientation des jeunes",
    accent: "teal",
  },
];

export type GalleryItem = {
  id: string;
  format: "photo" | "video";
  formatLabel: string;
  title: string;
  caption: string;
  network: string;
  /** Fichier dans /public (ex. "/seopc-mjv.jpg") */
  src: string;
  /** Image d'aperçu pour les vidéos */
  poster?: string;
  duration?: string;
  alt: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "seopc-mjv",
    format: "photo",
    formatLabel: "Affiche",
    title: "SEOPC — Les MJV chez vous",
    caption:
      "Affiche verte pour les MJV : employabilité et orientation, « 3 jours » de programme Pitch - Stage - Emploi, avec QR code. [À préciser : plateforme et période de diffusion]",
    network: "SEOPC · Facebook",
    src: "/seopc-mjv.jpg",
    alt: "Affiche SEOPC verte annonçant les MJV chez vous, employabilité et orientation, trois jours de programme pitch, stage et emploi",
  },
  {
    id: "jibc-candidature",
    format: "photo",
    formatLabel: "Affiche",
    title: "JiBC — Appel à candidature",
    caption:
      "Affiche JiBC (2e édition) du SEOPC : appel à candidature pour étudiants entrepreneurs en agro-tech et sciences alimentaires, avec les critères et la date limite. [À préciser : plateforme et nombre de candidatures, si relevé]",
    network: "JiBC · SEOPC · Tech & agro",
    src: "/jibc-appel-candidature.jpg",
    alt: "Affiche JiBC du SEOPC appelant les étudiants entrepreneurs agro-tech et sciences alimentaires à candidater",
  },
  {
    id: "molakisy-noel",
    format: "photo",
    formatLabel: "Affiche",
    title: "Molakisy — Noël solidaire",
    caption:
      "Affiche d’appel aux partenaires et sponsors pour un Noël solidaire, avec Molakisy Center et le SEOPC en haut de page, et les façons de contribuer (cadeaux, soutien financier, logistique). [À préciser : plateforme et résultats]",
    network: "Molakisy Center · SEOPC",
    src: "/molakisy-noel-solidaire.jpg",
    alt: "Affiche rouge d'appel aux partenaires et sponsors pour un Noël solidaire, avec Molakisy Center et le SEOPC",
  },
  {
    id: "video-jeunes-emploi",
    format: "video",
    formatLabel: "Vidéo",
    title: "Jeunes-Emploi-Congo — « Que te manque-t-il ? »",
    caption:
      "Vidéo motion design de 28 secondes pour Jeunes-Emploi-Congo : « Que te manque-t-il ? Orientation ? » — un format court et animé pour parler emploi et orientation aux jeunes. [À préciser : plateforme de diffusion]",
    network: "Jeune Emploi · Vidéo",
    src: "/video-jeunes-emploi.mp4",
    poster: "/video-jeunes-emploi-poster.jpg",
    duration: "0:28",
    alt: "Vidéo Jeunes-Emploi-Congo intitulée Que te manque-t-il, sur l'orientation des jeunes",
  },
  {
    id: "video-reussir-congo",
    format: "video",
    formatLabel: "Vidéo",
    title: "Réussir au Congo — vidéo événement",
    caption:
      "Vidéo promotionnelle de 57 secondes pour la 3e édition de « Réussir au Congo » : montage d’affiches, d’intervenants et de photos d’événements, avec le programme et le QR code d’inscription. [À préciser : plateforme de diffusion]",
    network: "Événementiel · Vidéo",
    src: "/video-reussir-au-congo.mp4",
    poster: "/video-reussir-au-congo-poster.jpg",
    duration: "0:57",
    alt: "Vidéo promotionnelle de la troisième édition de Réussir au Congo, avec intervenants et programme de l'événement",
  },
];

export const skills = {
  networks: ["TikTok", "Facebook", "LinkedIn"],
  tools: ["Canva", "CapCut", "Meta Business Suite", "[à compléter : autres outils utilisés]"],
  knowHow: [
    "Calendrier éditorial d’ONG (événements & campagnes)",
    "Affiches d’événements et appels à partenaires",
    "Légendes courtes et claires en français",
    "Montage de vidéos courtes sur CapCut",
    "Réponse et modération de la communauté",
    "Lecture des statistiques Meta Business Suite",
  ],
};

export const testimonials = [
  {
    quote: "[à compléter : citation exacte d’un client, avec son accord]",
    author: "[Prénom Nom]",
    role: "[Fonction, nom de l’ONG]",
    project: "[à compléter : projet concerné et période]",
  },
  {
    quote: "[à compléter : citation exacte d’un client, avec son accord]",
    author: "[Prénom Nom]",
    role: "[Fonction, nom de l’ONG]",
    project: "[à compléter : projet concerné et période]",
  },
];
