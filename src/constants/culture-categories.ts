
export interface CultureCategory {
  name: string;
  slug: string;
  description: string;
  searchTerms: string;
}

export const CULTURE_CATEGORIES: CultureCategory[] = [
  {
    name: "Art",
    slug: "art",
    description: "Découvrir les formes d'art et les artistes.",
    searchTerms: "art peinture dessin sculpture",
  },
  {
    name: "Sport",
    slug: "sport",
    description: "Découvrir les sports et les activités sportives.",
    searchTerms: "sport football basketball athlétisme natation",
  },
  {
    name: "Outils",
    slug: "outils",
    description: "Découvrir les outils et leurs utilisations.",
    searchTerms: "outil marteau tournevis scie pince",
  },
  {
    name: "Inventions",
    slug: "inventions",
    description: "Découvrir les grandes inventions de l'humanité.",
    searchTerms: "invention téléphone vélo imprimerie ampoule",
  },
  {
    name: "Instruments de musique",
    slug: "instruments-musique",
    description: "Découvrir les instruments de musique.",
    searchTerms: "instrument de musique piano guitare tambour flûte",
  },
  {
    name: "Électricité",
    slug: "electricite",
    description: "Comprendre les notions essentielles de l'électricité.",
    searchTerms: "électricité courant électrique circuit électrique",
  },
  {
    name: "Génie civil",
    slug: "genie-civil",
    description: "Découvrir les constructions et les ouvrages.",
    searchTerms: "génie civil pont bâtiment route construction",
  },
  {
    name: "Informatique",
    slug: "informatique",
    description: "Découvrir les ordinateurs et les technologies numériques.",
    searchTerms: "informatique ordinateur clavier souris internet",
  },
  {
    name: "Médecine",
    slug: "medecine",
    description: "Découvrir le corps humain et la médecine.",
    searchTerms: "médecine corps humain organes santé",
  },
];
