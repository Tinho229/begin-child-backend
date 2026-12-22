export interface SeedExample {
  label: string;
  sentence: string;
  highlight?: string;
}

export interface SeedQuickCheck {
  question: string;
  options: string[];
  correctOption: string;
}

export interface SeedActivity {
  title: string;
  prompt: string;
  sentence?: string;
  hint?: string;
  options: string[];
  correctOption: string;
  explanation: string;
}

export interface SeedExercise {
  question: string;
  options: string[];
  correctOption: string;
  sentenceComplete?: string;
  explanationSteps: string[];
  tip?: string;
}

export interface SeedLesson {
  number: number;
  slug: string;
  title: string;
  objective: string;
  rule: string;
  examples: SeedExample[];
  tip: string;
  quickCheck?: SeedQuickCheck;
  songTitle?: string;
  songLyrics?: string;
  points?: number;
  activities: SeedActivity[];
  exercises: SeedExercise[];
}

export interface SeedChapter {
  number: number;
  title: string;
  description?: string;
  lessons: SeedLesson[];
}

export interface SeedSubject {
  slug: string;
  name: string;
  description: string;
  accentColor: string;
  softBgColor: string;
  imageAsset: string;
  position: number;
  chapters: SeedChapter[];
}

export const CLASS_LEVEL_CE1 = "CE1";

export const CE1_FRENCH_CURRICULUM: SeedSubject[] = [
  // =========================================================================
  // 1. GRAMMAIRE — 4 chapitres, 15 leçons (Manuel CE1 pp. 12–31)
  // =========================================================================
  {
    slug: "grammaire",
    name: "Grammaire",
    description: "Comprends comment construire les phrases.",
    accentColor: "#15803D",
    softBgColor: "#ECFDF5",
    imageAsset: "assets/images/subjects/grammar.png",
    position: 1,
    chapters: [
      {
        number: 1,
        title: "Écrire les mots",
        description: "Alphabet, mots, syllabes, apostrophe, accents et coupure de mots.",
        lessons: [
          {
            number: 1,
            slug: "ce1-grammaire-01-alphabet",
            title: "L'alphabet",
            objective: "Connaître les 26 lettres de l'alphabet et distinguer voyelles et consonnes.",
            rule: "Pour écrire tous les mots, nous utilisons 26 lettres rangées dans l'ordre de l'alphabet. Les 6 voyelles (a, e, i, o, u, y) peuvent se prononcer seules. Les 20 consonnes ont besoin d'une voyelle pour être prononcées.",
            examples: [
              { label: "Voyelles", sentence: "a, e, i, o, u, y" },
              { label: "Consonnes", sentence: "b, c, d, f, g, h, j, k, l, m, n, p, q, r, s, t, v, w, x, z" },
            ],
            tip: "Il y a 6 voyelles à retenir par cœur : a, e, i, o, u, y !",
            quickCheck: {
              question: "Combien de lettres y a-t-il dans l'alphabet français ?",
              options: ["26", "24", "28"],
              correctOption: "26",
            },
            songTitle: "Le chant de l'alphabet",
            songLyrics: "Vingt-six lettres bien rangées,\nDe A jusqu'à Z pour tout écrire.\nSix voyelles pour chanter,\nEt vingt consonnes pour les unir !",
            activities: [
              {
                title: "Reconnaître une voyelle",
                prompt: "Laquelle de ces lettres est une voyelle ?",
                options: ["b", "e", "m"],
                correctOption: "e",
                explanation: "« e » fait partie des 6 voyelles : a, e, i, o, u, y.",
              },
              {
                title: "Reconnaître une consonne",
                prompt: "Laquelle de ces lettres est une consonne ?",
                options: ["a", "o", "t"],
                correctOption: "t",
                explanation: "« t » est une consonne : elle a besoin d'une voyelle pour être prononcée.",
              },
            ],
            exercises: [
              {
                question: "Quelle série contient uniquement des voyelles ?",
                options: ["a, e, i, o, u, y", "a, b, e, i", "c, d, f, g"],
                correctOption: "a, e, i, o, u, y",
                sentenceComplete: "Les 6 voyelles sont : a, e, i, o, u, y.",
                explanationSteps: [
                  "Les voyelles peuvent se prononcer toutes seules.",
                  "Il en existe exactement 6 en français : a, e, i, o, u, y.",
                ],
                tip: "Toutes les autres lettres de l'alphabet sont des consonnes.",
              },
            ],
          },
          {
            number: 2,
            slug: "ce1-grammaire-02-mots",
            title: "Les mots",
            objective: "Reconnaître et compter les mots dans une phrase.",
            rule: "Quand nous parlons ou écrivons, nous utilisons des mots. Dans chaque mot, il y a une ou plusieurs lettres. Les mots sont séparés par des espaces.",
            examples: [
              { label: "Phrase", sentence: "Une nuit, un vilain crapaud entra dans le jardin." },
              { label: "Mot court / long", sentence: "« a » (1 lettre), « Poucette » (8 lettres)" },
            ],
            tip: "Compte les espaces entre les mots pour ne jamais en oublier !",
            quickCheck: {
              question: "De quoi est formé un mot ?",
              options: ["D'une ou plusieurs lettres", "Uniquement de voyelles"],
              correctOption: "D'une ou plusieurs lettres",
            },
            activities: [
              {
                title: "Compter les mots",
                prompt: "Combien de mots y a-t-il dans : « Le chat dort. » ?",
                options: ["2", "3", "4"],
                correctOption: "3",
                explanation: "Les 3 mots sont : Le / chat / dort.",
              },
            ],
            exercises: [
              {
                question: "Combien de mots compte la phrase : « Un crapaud entre dans le jardin. » ?",
                options: ["5", "6", "7"],
                correctOption: "6",
                sentenceComplete: "Un (1) crapaud (2) entre (3) dans (4) le (5) jardin (6).",
                explanationSteps: [
                  "Chaque groupe de lettres séparé par un espace forme un mot.",
                  "On compte : Un, crapaud, entre, dans, le, jardin → 6 mots.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "ce1-grammaire-03-syllabes",
            title: "Les syllabes",
            objective: "Découper un mot en syllabes à l'oral et à l'écrit.",
            rule: "Une syllabe est un groupe de lettres que l'on prononce en une seule fois.",
            examples: [
              { label: "3 syllabes", sentence: "dé / po / sa", highlight: "3 syllabes" },
              { label: "2 syllabes", sentence: "co / que", highlight: "2 syllabes" },
              { label: "1 syllabe", sentence: "sur", highlight: "1 syllabe" },
            ],
            tip: "Tape dans tes mains à chaque son que tu prononces pour compter les syllabes !",
            quickCheck: {
              question: "Combien de syllabes a le mot « nénuphar » ?",
              options: ["2", "3", "4"],
              correctOption: "3",
            },
            activities: [
              {
                title: "Compter les syllabes",
                prompt: "Combien de syllabes a « morceau » ?",
                options: ["1", "2", "3"],
                correctOption: "2",
                explanation: "On prononce : mor / ceau → 2 syllabes.",
              },
            ],
            exercises: [
              {
                question: "Combien de syllabes contient le mot « sangloter » ?",
                options: ["2", "3", "4"],
                correctOption: "3",
                sentenceComplete: "san / glo / ter → 3 syllabes.",
                explanationSteps: [
                  "Prononce le mot lentement.",
                  "Tu entends 3 groupes de sons : san - glo - ter.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "ce1-grammaire-04-apostrophe",
            title: "L'apostrophe",
            objective: "Savoir utiliser l'apostrophe pour éviter deux voyelles voisines.",
            rule: "L'apostrophe (’) est un petit signe qui montre qu'on a ôté une lettre (souvent e ou a), pour éviter que deux voyelles soient voisines.",
            examples: [
              { label: "le → l’", sentence: "le ogre → l’ogre" },
              { label: "la → l’", sentence: "la avoine → l’avoine" },
              { label: "ne → n’", sentence: "La fillette ne arrête pas → n’arrête pas." },
            ],
            tip: "Si le petit mot (le, la, ne, me, te, se) est suivi d'une voyelle, il perd sa voyelle et met une apostrophe !",
            quickCheck: {
              question: "Comment écrit-on « le arbre » ?",
              options: ["l'arbre", "le arbre"],
              correctOption: "l'arbre",
            },
            activities: [
              {
                title: "Placer l'apostrophe",
                prompt: "Transforme : « Les enfants se abritent. »",
                options: ["Les enfants s'abritent.", "Les enfants se'abritent."],
                correctOption: "Les enfants s'abritent.",
                explanation: "On enlève le « e » de « se » devant la voyelle « a ».",
              },
            ],
            exercises: [
              {
                question: "Quelle phrase est correctement écrite ?",
                options: ["Le maître m'encourage.", "Le maître me encourage.", "Le maître m' encourage."],
                correctOption: "Le maître m'encourage.",
                sentenceComplete: "Le maître m'encourage.",
                explanationSteps: [
                  "« me » se termine par la voyelle e et « encourage » commence par e.",
                  "On remplace le e de « me » par une apostrophe : m'encourage.",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "ce1-grammaire-05-accents",
            title: "Les accents",
            objective: "Reconnaître les 4 signes : accent aigu, grave, circonflexe et tréma.",
            rule: "L'accent est un petit signe qui s'écrit au-dessus d'une voyelle. Il modifie le son de la voyelle ou le sens du mot.",
            examples: [
              { label: "Accent aigu (´)", sentence: "une fée, un pétale, un épi" },
              { label: "Accent grave (`)", sentence: "un mystère, où, à, inquiète" },
              { label: "Circonflexe (^)", sentence: "la forêt, la tête, un château" },
              { label: "Tréma (¨)", sentence: "Noël, du maïs" },
            ],
            tip: "L'accent aigu monte vers la droite (é), l'accent grave descend (è), et le circonflexe fait un petit chapeau (ê) !",
            quickCheck: {
              question: "Quel accent porte le mot « forêt » ?",
              options: ["Accent circonflexe", "Accent aigu"],
              correctOption: "Accent circonflexe",
            },
            activities: [
              {
                title: "Identifier l'accent",
                prompt: "Quel accent trouve-t-on dans « Noël » ?",
                options: ["Tréma", "Accent grave", "Accent aigu"],
                correctOption: "Tréma",
                explanation: "Les deux points sur le ë forment un tréma.",
              },
            ],
            exercises: [
              {
                question: "Quel mot contient un accent aigu ?",
                options: ["un épi", "la tête", "du maïs"],
                correctOption: "un épi",
                sentenceComplete: "« un épi » porte un accent aigu sur le e.",
                explanationSteps: [
                  "L'accent aigu s'écrit uniquement sur le e (é).",
                  "Dans « tête » c'est un accent circonflexe, dans « maïs » un tréma.",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "ce1-grammaire-06-couper-mots",
            title: "Couper les mots en fin de ligne",
            objective: "Couper correctement un mot avec un trait d'union en fin de ligne.",
            rule: "En fin de ligne, on peut couper un mot entre deux syllabes ou entre deux lettres identiques (ex. bal/le, com/me). On met un trait d'union (-) après la syllabe.",
            examples: [
              { label: "Entre syllabes", sentence: "in/vi/ta/tion, len/de/main, mar/gue/ri/te" },
              { label: "Doubles lettres", sentence: "com/me, bal/le, gar/çon/net, im/men/se" },
            ],
            tip: "N'oublie jamais le trait d'union en fin de ligne !",
            quickCheck: {
              question: "Où peut-on couper le mot « balle » ?",
              options: ["bal- / le", "ba- / lle"],
              correctOption: "bal- / le",
            },
            activities: [
              {
                title: "Couper un mot",
                prompt: "Quelle coupure est correcte pour « invitation » ?",
                options: ["invi- / tation", "invit- / ation"],
                correctOption: "invi- / tation",
                explanation: "On coupe entre deux syllabes : in/vi/ta/tion.",
              },
            ],
            exercises: [
              {
                question: "Quelle coupure de « immense » est correcte ?",
                options: ["im- / mense", "imm- / ense", "i- / mmense"],
                correctOption: "im- / mense",
                sentenceComplete: "im-mense (coupure entre les deux m identiques).",
                explanationSteps: [
                  "Le mot « immense » contient deux m identiques.",
                  "On coupe entre ces deux lettres : im- / mense.",
                ],
              },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "La nature des mots",
        description: "Le nom, le déterminant, l'adjectif qualificatif et le verbe.",
        lessons: [
          {
            number: 1,
            slug: "ce1-grammaire-07-nom",
            title: "Le nom",
            objective: "Distinguer nom propre / nom commun, masculin / féminin, singulier / pluriel.",
            rule: "Un nom est un mot qui désigne une personne, un animal ou une chose. Le nom propre porte une majuscule (Jacques, France). Le nom commun n'a pas de majuscule (vache, haricots). Il a un genre (masculin ou féminin) et un nombre (singulier ou pluriel).",
            examples: [
              { label: "Nom propre", sentence: "Jacques, la France, Nantes" },
              { label: "Nom commun", sentence: "la mère, une vache, un voyageur, des haricots" },
            ],
            tip: "Si tu peux mettre « un / une / des » devant, c'est un nom commun !",
            quickCheck: {
              question: "« Nantes » est un :",
              options: ["Nom propre", "Nom commun"],
              correctOption: "Nom propre",
            },
            activities: [
              {
                title: "Genre du nom",
                prompt: "Quel est le genre de « fenêtre » ?",
                options: ["Masculin", "Féminin"],
                correctOption: "Féminin",
                explanation: "On dit « une fenêtre » : c'est un nom féminin.",
              },
              {
                title: "Nombre du nom",
                prompt: "« des nuages » est au :",
                options: ["Singulier", "Pluriel"],
                correctOption: "Pluriel",
                explanation: "Il y a plusieurs nuages : c'est du pluriel.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est un nom propre ?",
                options: ["vache", "Jacques", "haricot"],
                correctOption: "Jacques",
                sentenceComplete: "Jacques est un nom propre : il commence par une majuscule.",
                explanationSteps: [
                  "Un nom propre désigne une personne, un animal ou un lieu particulier.",
                  "Il prend toujours une majuscule.",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "ce1-grammaire-08-determinant",
            title: "Le déterminant",
            objective: "Identifier le déterminant devant un nom et connaître son genre et son nombre.",
            rule: "Les déterminants sont des petits mots placés avant un nom. Ils servent à annoncer ce nom et indiquent son genre (masculin ou féminin) ou son nombre (singulier ou pluriel).",
            examples: [
              { label: "Masculin singulier", sentence: "le tailleur, l'oiseau, un géant, son vêtement" },
              { label: "Féminin singulier", sentence: "la campagne, une mouche, sa poche, cette histoire" },
              { label: "Pluriel", sentence: "les aiguilles, des mouches, ses vêtements, ces légendes" },
            ],
            tip: "Le déterminant marche toujours juste devant le nom qu'il annonce !",
            quickCheck: {
              question: "Dans « sa poche », quel est le déterminant ?",
              options: ["sa", "poche"],
              correctOption: "sa",
            },
            activities: [
              {
                title: "Choisir le déterminant",
                prompt: "Quel déterminant est au pluriel ?",
                options: ["un", "cette", "des"],
                correctOption: "des",
                explanation: "« des » annonce plusieurs choses : il est pluriel.",
              },
            ],
            exercises: [
              {
                question: "Quel est le déterminant dans « Le petit tailleur a tué sept mouches. » ?",
                options: ["Le et sept", "petit et mouches", "tué"],
                correctOption: "Le et sept",
                sentenceComplete: "Le (devant tailleur) et sept (devant mouches) sont des déterminants.",
                explanationSteps: [
                  "Le déterminant est placé avant un nom.",
                  "« Le » annonce « tailleur » et « sept » annonce « mouches ».",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "ce1-grammaire-09-adjectif",
            title: "L'adjectif qualificatif",
            objective: "Reconnaître l'adjectif qui précise comment est le nom.",
            rule: "Les adjectifs sont des mots qui accompagnent le nom pour dire comment sont les personnes, les animaux ou les choses.",
            examples: [
              { label: "Comment est le tailleur ?", sentence: "Il est petit." },
              { label: "Comment est la tranche ?", sentence: "Elle est belle." },
              { label: "Comment sont les mouches ?", sentence: "Elles sont gourmandes." },
            ],
            tip: "Pose la question « Comment est... ? » pour trouver l'adjectif qualificatif !",
            quickCheck: {
              question: "Dans « un pain doré », quel est l'adjectif ?",
              options: ["pain", "doré"],
              correctOption: "doré",
            },
            activities: [
              {
                title: "Trouver l'adjectif",
                prompt: "Quel mot dit comment est « la couche » dans « une épaisse couche » ?",
                options: ["une", "épaisse", "couche"],
                correctOption: "épaisse",
                explanation: "Comment est la couche ? Elle est épaisse.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est un adjectif dans « Des mouches gourmandes » ?",
                options: ["Des", "mouches", "gourmandes"],
                correctOption: "gourmandes",
                sentenceComplete: "Des mouches gourmandes.",
                explanationSteps: [
                  "« mouches » est le nom.",
                  "« gourmandes » dit comment sont les mouches : c'est l'adjectif qualificatif.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "ce1-grammaire-10-verbe",
            title: "Le verbe",
            objective: "Repérer le verbe qui indique l'action dans une phrase.",
            rule: "Les verbes sont les mots qui disent ce que font les personnes, les animaux ou les choses.",
            examples: [
              { label: "Action", sentence: "Les hommes chassent le phoque." },
              { label: "Action", sentence: "Les chiens tirent le lourd traîneau." },
            ],
            tip: "Pour trouver le verbe, tu peux encadrer la phrase par « ne ... pas » : le verbe est entre les deux !",
            quickCheck: {
              question: "Dans « La glace fondra », quel est le verbe ?",
              options: ["glace", "fondra"],
              correctOption: "fondra",
            },
            activities: [
              {
                title: "Repérer le verbe",
                prompt: "Quel est le verbe dans « Les enfants jouent sur la glace. » ?",
                options: ["enfants", "jouent", "glace"],
                correctOption: "jouent",
                explanation: "Que font les enfants ? Ils jouent.",
              },
            ],
            exercises: [
              {
                question: "Dans « Apoutsiak préparera son kayak. », quel est le verbe ?",
                options: ["Apoutsiak", "préparera", "kayak"],
                correctOption: "préparera",
                sentenceComplete: "Apoutsiak préparera son kayak.",
                explanationSteps: [
                  "On demande : Que fera Apoutsiak ?",
                  "Il préparera : c'est le verbe de la phrase.",
                ],
              },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "La fonction des groupes de mots",
        description: "Le groupe-verbe, le groupe-sujet et le complément d'objet direct (COD).",
        lessons: [
          {
            number: 1,
            slug: "ce1-grammaire-11-groupe-verbe",
            title: "Le groupe-verbe",
            objective: "Identifier le groupe-verbe (un ou plusieurs mots) dans la phrase.",
            rule: "Le groupe-verbe est le groupe de mots le plus important de la phrase. Il dit ce que fait la personne, l'animal ou la chose. Il peut comprendre un ou plusieurs mots (ex. ne trouve plus, a poussé).",
            examples: [
              { label: "Un mot", sentence: "Boucle d'or [marche] dans la forêt." },
              { label: "Plusieurs mots", sentence: "Elle [a poussé] la porte de la chaumière." },
            ],
            tip: "On cherche toujours le groupe-verbe en premier dans la phrase !",
            quickCheck: {
              question: "Dans « Elle cueille des jacinthes », quel est le groupe-verbe ?",
              options: ["cueille", "Elle"],
              correctOption: "cueille",
            },
            activities: [
              {
                title: "Encadrer le groupe-verbe",
                prompt: "Quel est le groupe-verbe dans « Des ours habitent le grand bois. » ?",
                options: ["Des ours", "habitent", "le grand bois"],
                correctOption: "habitent",
                explanation: "Le verbe « habitent » indique l'action.",
              },
            ],
            exercises: [
              {
                question: "Quel est le groupe-verbe dans « Elle a poussé la porte. » ?",
                options: ["Elle", "a poussé", "la porte"],
                correctOption: "a poussé",
                sentenceComplete: "Elle [a poussé] la porte.",
                explanationSteps: [
                  "Un groupe-verbe peut comprendre plusieurs mots.",
                  "Ici, il est composé de l'auxiliaire « a » et de « poussé ».",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "ce1-grammaire-12-groupe-sujet",
            title: "Le groupe-sujet",
            objective: "Trouver le groupe-sujet grâce à la question « Qui est-ce qui... ? ».",
            rule: "Le groupe-sujet est la personne, l'animal ou la chose qui fait l'action exprimée par le verbe. Pour le trouver, on pose la question : « Qui est-ce qui + verbe ? ».",
            examples: [
              { label: "Sujet long", sentence: "La fillette épuisée entre dans la chaumière." },
              { label: "Pronom sujet", sentence: "Elle boit le bol de soupe." },
            ],
            tip: "Cherche d'abord le verbe, puis demande « Qui est-ce qui... ? » devant lui !",
            quickCheck: {
              question: "Dans « Les ours promènent leur ourson », qui est le sujet ?",
              options: ["Les ours", "leur ourson"],
              correctOption: "Les ours",
            },
            activities: [
              {
                title: "Trouver le groupe-sujet",
                prompt: "Qui est-ce qui entre dans « La fillette épuisée entre dans leur maison. » ?",
                options: ["La fillette épuisée", "leur maison"],
                correctOption: "La fillette épuisée",
                explanation: "C'est tout le groupe nominal « La fillette épuisée » qui fait l'action.",
              },
            ],
            exercises: [
              {
                question: "Quel est le groupe-sujet dans « Une jolie petite chaumière apparaît. » ?",
                options: ["apparaît", "Une jolie petite chaumière", "petite"],
                correctOption: "Une jolie petite chaumière",
                sentenceComplete: "Une jolie petite chaumière apparaît.",
                explanationSteps: [
                  "Le verbe est « apparaît ».",
                  "Qui est-ce qui apparaît ? « Une jolie petite chaumière ».",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "ce1-grammaire-13-cod",
            title: "Le complément d'objet direct",
            objective: "Reconnaître le COD en posant la question « qui ? » ou « quoi ? ».",
            rule: "Le complément d'objet direct (COD) est le groupe de mots qui complète le groupe-verbe. Pour le trouver, on pose la question « qui ? » ou « quoi ? » après le groupe-sujet et le groupe-verbe.",
            examples: [
              { label: "quoi ?", sentence: "Elle avale quoi ? → la soupe de l'ourson." },
              { label: "qui ?", sentence: "La maman attend qui ? → Boucle d'or." },
            ],
            tip: "Sujet + Verbe + « qui ? / quoi ? » = COD !",
            quickCheck: {
              question: "Dans « Elle occupe le petit lit », quel est le COD ?",
              options: ["Elle", "le petit lit"],
              correctOption: "le petit lit",
            },
            activities: [
              {
                title: "Identifier le COD",
                prompt: "Dans « Boucle d'or essaie les chaises. », quel est le COD ?",
                options: ["Boucle d'or", "les chaises"],
                correctOption: "les chaises",
                explanation: "Boucle d'or essaie quoi ? « les chaises ».",
              },
            ],
            exercises: [
              {
                question: "Dans « La maman attend Boucle d'or. », quel est le COD ?",
                options: ["La maman", "attend", "Boucle d'or"],
                correctOption: "Boucle d'or",
                sentenceComplete: "La maman attend qui ? → Boucle d'or.",
                explanationSteps: [
                  "Le sujet est « La maman », le verbe est « attend ».",
                  "La maman attend qui ? « Boucle d'or » est le COD.",
                ],
              },
            ],
          },
        ],
      },
      {
        number: 4,
        title: "La phrase",
        description: "Reconnaître une phrase, les points et la ponctuation du dialogue.",
        lessons: [
          {
            number: 1,
            slug: "ce1-grammaire-14-phrase",
            title: "Qu'est-ce qu'une phrase ?",
            objective: "Reconnaître une phrase et les différents signes de ponctuation.",
            rule: "Une phrase commence par une majuscule et se termine par un point (., ?, ! ou ...). C'est un ensemble de mots qui a un sens. À l'intérieur d'une phrase, les virgules (,) marquent une pause.",
            examples: [
              { label: "Point (.)", sentence: "Poulerousse habite une maisonnette." },
              { label: "Interrogation (?)", sentence: "À quoi jouent les deux amies ?" },
              { label: "Exclamation (!)", sentence: "Le renard capture la poule !" },
              { label: "Suspension (...)", sentence: "Mais l'histoire n'est pas finie..." },
            ],
            tip: "Pas de majuscule au début ou pas de point à la fin = pas encore une phrase !",
            quickCheck: {
              question: "Quel point termine une question ?",
              options: ["?", "!"],
              correctOption: "?",
            },
            activities: [
              {
                title: "Choisir la ponctuation",
                prompt: "Quel signe met-on à la fin de « À quoi jouent les deux amies » ?",
                options: [".", "?", ","],
                correctOption: "?",
                explanation: "C'est une question : elle se termine par un point d'interrogation.",
              },
            ],
            exercises: [
              {
                question: "Quel signe permet de marquer une pause à l'intérieur d'une phrase ?",
                options: ["La virgule (,)", "Le point final (.)", "La majuscule"],
                correctOption: "La virgule (,)",
                sentenceComplete: "Il se glisse, sans faire de bruit, dans la cuisine.",
                explanationSteps: [
                  "Les points terminent une phrase.",
                  "La virgule sert à marquer une courte pause à l'intérieur d'une phrase.",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "ce1-grammaire-15-ponctuation-dialogue",
            title: "La ponctuation du dialogue",
            objective: "Utiliser les guillemets et les tirets dans un dialogue.",
            rule: "Dans un texte, quand un personnage parle, on trace des guillemets (« ... ») avant et après les paroles. Si un autre personnage parle à son tour, on trace un tiret (–) avant ses paroles.",
            examples: [
              { label: "Début du dialogue", sentence: "« Je te tiens, ma belle ! »" },
              { label: "Changement de personnage", sentence: "– Vois comme ce sac est lourd !" },
            ],
            tip: "On ouvre les guillemets au début du dialogue et on les ferme à la toute fin !",
            quickCheck: {
              question: "Quel signe annonce qu'un autre personnage répond ?",
              options: ["Un tiret (–)", "Une virgule (,)"],
              correctOption: "Un tiret (–)",
            },
            activities: [
              {
                title: "Repérer les paroles",
                prompt: "Que mettent les guillemets (« ... ») en évidence ?",
                options: ["Les paroles d'un personnage", "Le titre du livre"],
                correctOption: "Les paroles d'un personnage",
                explanation: "Les guillemets encadrent les paroles rapportées.",
              },
            ],
            exercises: [
              {
                question: "Quel signe place-t-on quand un nouveau personnage prend la parole ?",
                options: ["Un tiret (–)", "Un point d'exclamation (!)", "Une apostrophe (’)"],
                correctOption: "Un tiret (–)",
                sentenceComplete: "– Hum, nous allons faire un bon déjeuner. »",
                explanationSteps: [
                  "Les guillemets ouvrent et ferment le dialogue.",
                  "Chaque changement d'interlocuteur est marqué par un tiret en début de ligne.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. ORTHOGRAPHE — 2 chapitres, 25 leçons (Manuel CE1 pp. 32–52)
  // =========================================================================
  {
    slug: "orthographe",
    name: "Orthographe",
    description: "Apprends à écrire correctement les mots.",
    accentColor: "#6D28D9",
    softBgColor: "#F5F3FF",
    imageAsset: "assets/images/subjects/spelling.png",
    position: 2,
    chapters: [
      {
        number: 1,
        title: "Orthographe lexicale",
        description: "Pluriel, féminin, sons, accents et mots invariables.",
        lessons: [
          {
            number: 1,
            slug: "ce1-ortho-01-pluriel-noms",
            title: "Le pluriel des noms",
            objective: "Former le pluriel des noms (-s, -x, -eau → -eaux, -al → -aux).",
            rule: "En général, les noms au pluriel prennent un -s. Les noms déjà terminés par -s ou -x ne changent pas. Les noms en -eau prennent -eaux (des chapeaux). Les noms en -al deviennent -aux (des journaux).",
            examples: [
              { label: "Règle générale", sentence: "un trésor → des trésors" },
              { label: "-s / -x", sentence: "une souris → des souris ; la noix → les noix" },
              { label: "-eau → -eaux", sentence: "un chapeau → les chapeaux ; un oiseau → des oiseaux" },
              { label: "-al → -aux", sentence: "le journal → les journaux ; un cheval → des chevaux" },
            ],
            tip: "Regarde la fin du mot au singulier avant d'ajouter -s ou -x !",
            quickCheck: {
              question: "Quel est le pluriel de « un cheval » ?",
              options: ["des chevaux", "des chevals"],
              correctOption: "des chevaux",
            },
            activities: [
              {
                title: "Pluriel des noms en -eau",
                prompt: "Comment écrit-on « des marteau... » ?",
                options: ["des marteaux", "des marteaus"],
                correctOption: "des marteaux",
                explanation: "Les noms en -eau prennent un -x au pluriel.",
              },
            ],
            exercises: [
              {
                question: "Quel est le pluriel de « le journal » ?",
                options: ["les journals", "les journaux", "les journalx"],
                correctOption: "les journaux",
                sentenceComplete: "le journal → les journaux.",
                explanationSteps: [
                  "Le mot « journal » se termine par -al.",
                  "Au pluriel, -al devient -aux : les journaux.",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "ce1-ortho-02-feminin-adjectifs",
            title: "Le féminin des adjectifs",
            objective: "Former le féminin des adjectifs (-e, -e → -e, -er → -ère, -eux → -euse).",
            rule: "En général, les adjectifs au féminin prennent un -e. Ceux qui finissent déjà par -e ne changent pas. Les adjectifs en -er deviennent -ère et ceux en -eux deviennent -euse.",
            examples: [
              { label: "+ e", sentence: "un vilain sorcier → une vilaine sorcière" },
              { label: "-e → -e", sentence: "un fruit rouge → une pomme rouge" },
              { label: "-er → -ère", sentence: "le premier jour → la première journée" },
              { label: "-eux → -euse", sentence: "un magicien affreux → une sorcière affreuse" },
            ],
            tip: "Dis « une... » devant le nom pour entendre la fin de l'adjectif !",
            quickCheck: {
              question: "Quel est le féminin de « grincheux » ?",
              options: ["grincheuse", "grincheuxe"],
              correctOption: "grincheuse",
            },
            activities: [
              {
                title: "Accorder au féminin",
                prompt: "Quel est le féminin de « profond » ?",
                options: ["profonde", "profond"],
                correctOption: "profonde",
                explanation: "On ajoute un -e : une forêt profonde.",
              },
            ],
            exercises: [
              {
                question: "Quel est le féminin de « le premier jour » ?",
                options: ["la premièr journée", "la première journée", "la premie journée"],
                correctOption: "la première journée",
                sentenceComplete: "le premier jour → la première journée.",
                explanationSteps: [
                  "L'adjectif « premier » se termine par -er.",
                  "Au féminin, -er devient -ère : première.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "ce1-ortho-03-sons-o",
            title: "Les sons [o] et [ɔ]",
            objective: "Écrire le son [o]/[ɔ] avec -o-, -au- ou -eau.",
            rule: "Les sons [o] et [ɔ] dans un mot peuvent s'écrire -o- (une pomme, le dos), -au- (c'est chaud, des chaussures) ou -eau (toujours à la fin d'un mot : un bureau, un râteau).",
            examples: [
              { label: "-o-", sentence: "une brosse, du chocolat, le dos, une rose" },
              { label: "-au-", sentence: "l'aube, c'est chaud, sauter, un restaurant" },
              { label: "-eau", sentence: "un bureau, un museau, le rideau, le veau" },
            ],
            tip: "La graphie -eau est presque toujours à la fin du mot !",
            activities: [
              {
                title: "Choisir la graphie de [o]",
                prompt: "Comment s'écrit la fin de « un bat... » ?",
                options: ["bateau", "bato"],
                correctOption: "bateau",
                explanation: "À la fin des mots, le son [o] s'écrit souvent -eau.",
              },
            ],
            exercises: [
              {
                question: "Quel mot s'écrit avec -au- ?",
                options: ["un restaurant", "un bureau", "une rose"],
                correctOption: "un restaurant",
                explanationSteps: [
                  "« restaurant » contient -au- à l'intérieur du mot.",
                  "« bureau » s'écrit avec -eau et « rose » avec -o-.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "ce1-ortho-04-sons-eu",
            title: "Les sons [œ] et [ø]",
            objective: "Reconnaître les graphies -eu- et -œu-.",
            rule: "Les sons [œ] (ouvert : une fleur, un chanteur, un œuf, ma sœur) et [ø] (fermé : il est bleu, deux, le feu, le jeu, des yeux) s'écrivent avec -eu- ou -œu-.",
            examples: [
              { label: "Son ouvert [œ]", sentence: "un chanteur, une fleur, l'heure, le cœur, un œuf" },
              { label: "Son fermé [ø]", sentence: "il est bleu, deux, le feu, le jeu, des yeux" },
            ],
            tip: "Retiens les mots avec « œ » : un œil, un œuf, le cœur, ma sœur.",
            activities: [
              {
                title: "Trouver la bonne orthographe",
                prompt: "Comment écrit-on le mot « le c...r » ?",
                options: ["cœur", "ceur"],
                correctOption: "cœur",
                explanation: "On écrit « le cœur » avec o-e dans l'o (œ).",
              },
            ],
            exercises: [
              {
                question: "Dans quel mot le son [ø] est-il fermé ?",
                options: ["le feu", "une fleur", "l'heure"],
                correctOption: "le feu",
                explanationSteps: [
                  "« feu », « bleu », « deux », « jeu » se prononcent avec le son fermé [ø].",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "ce1-ortho-05-son-g",
            title: "Le son [g]",
            objective: "Savoir quand écrire g ou gu pour obtenir le son [g].",
            rule: "La lettre -g- fait le son [g] devant a, o, u ou une consonne (gâteau, gare, glace). Devant e ou i, il faut ajouter un u : -gu- (guide, guitare, vague).",
            examples: [
              { label: "g + a/o/u/consonne", sentence: "un gâteau, la gare, un gorille, des légumes" },
              { label: "gu + e/i", sentence: "le guide, une guirlande, une guitare, une vague" },
            ],
            tip: "Devant e et i, la lettre g a besoin de son ami u pour faire [g] !",
            activities: [
              {
                title: "g ou gu ?",
                prompt: "Complète : « une ...itare »",
                options: ["gu", "g"],
                correctOption: "gu",
                explanation: "Devant « i », on écrit « gu » pour entendre [g].",
              },
            ],
            exercises: [
              {
                question: "Quel mot est bien orthographié ?",
                options: ["une guirlande", "une girlande", "un guâteau"],
                correctOption: "une guirlande",
                explanationSteps: [
                  "Devant i, on écrit gu : guirlande.",
                  "Devant a, o, u, on écrit simplement g : gâteau.",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "ce1-ortho-06-son-j",
            title: "Le son [ʒ]",
            objective: "Écrire le son [ʒ] avec j, g ou ge.",
            rule: "Le son [ʒ] s'écrit -j- (bonjour, joli), -g- devant e ou i (girafe, nuage) ou -ge- devant a, o, u (un pigeon, en nageant, nous bougeons).",
            examples: [
              { label: "j", sentence: "bonjour, le déjeuner, le jambon, c'est joli" },
              { label: "g (+ e/i)", sentence: "de l'argent, une bougie, une girafe, un nuage" },
              { label: "ge (+ a/o/u)", sentence: "un bourgeon, un pigeon, nous bougeons" },
            ],
            tip: "Devant a, o, u, il faut glisser un « e » après le « g » : pigeon, nageant !",
            activities: [
              {
                title: "g ou ge ?",
                prompt: "Complète : « un pi...on »",
                options: ["ge", "g"],
                correctOption: "ge",
                explanation: "Devant « o », il faut écrire « ge » pour entendre [ʒ].",
              },
            ],
            exercises: [
              {
                question: "Quelle graphie est correcte ?",
                options: ["nous bougeons", "nous bougons", "une geirafe"],
                correctOption: "nous bougeons",
                explanationSteps: [
                  "Devant le « o » de -ons, on écrit « ge » pour garder le son [ʒ].",
                ],
              },
            ],
          },
          {
            number: 7,
            slug: "ce1-ortho-07-son-gn",
            title: "Le son [ɲ]",
            objective: "Reconnaître et écrire le son [ɲ] avec -gn-.",
            rule: "Le son [ɲ] s'écrit avec les deux lettres -gn-.",
            examples: [
              { label: "-gn-", sentence: "un agneau, un chignon, magnifique, une poignée, un signal" },
            ],
            tip: "G + N ensemble font toujours le son [ɲ] comme dans « montagne » !",
            activities: [
              {
                title: "Compléter avec gn",
                prompt: "Quel mot contient le son [ɲ] ?",
                options: ["un agneau", "un gâteau"],
                correctOption: "un agneau",
                explanation: "« agneau » s'écrit avec « gn ».",
              },
            ],
            exercises: [
              {
                question: "Quelle orthographe est correcte ?",
                options: ["c'est magnifique", "c'est manifique", "c'est magniq"],
                correctOption: "c'est magnifique",
                explanationSteps: ["Le son [ɲ] s'écrit avec les lettres -gn-."],
              },
            ],
          },
          {
            number: 8,
            slug: "ce1-ortho-08-y-ou-ill",
            title: "y ou -ill-",
            objective: "Distinguer l'emploi de -y- et -ill- dans les mots.",
            rule: "La lettre -y- se partage souvent en deux « i » : aboyer → aboi-ier. Avec -ill-, le « i » se lit avec les deux « l » : un caillou → un ca-illou.",
            examples: [
              { label: "-y-", sentence: "balayer, un crayon, essayer, joyeux, un voyage" },
              { label: "-ill-", sentence: "une feuille, un maillot, merveilleux, mouillé" },
            ],
            tip: "Pense à « un crayon » (-y-) et « un caillou » (-ill-) !",
            activities: [
              {
                title: "y ou ill ?",
                prompt: "Comment écrit-on « un cra...on » ?",
                options: ["y", "ill"],
                correctOption: "y",
                explanation: "On écrit « un crayon » avec un y.",
              },
            ],
            exercises: [
              {
                question: "Quel mot s'écrit avec -ill- ?",
                options: ["une feuille", "un voyage", "balayer"],
                correctOption: "une feuille",
                explanationSteps: ["« feuille » contient le son [j] écrit -ill-."],
              },
            ],
          },
          {
            number: 9,
            slug: "ce1-ortho-09-c-ou-cedille",
            title: "-c- ou -ç-",
            objective: "Savoir quand ajouter une cédille au c.",
            rule: "Devant e ou i, la lettre c se prononce [s]. Devant a, o, u, elle se prononce [k], donc il faut une cédille (ç) pour former le son [s].",
            examples: [
              { label: "c (+ e/i)", sentence: "le ciel, du ciment, une glace, un médecin" },
              { label: "ç (+ a/o/u)", sentence: "un garçon, un glaçon, une balançoire, déçu" },
            ],
            tip: "Jamais de cédille devant e ou i !",
            activities: [
              {
                title: "c ou ç ?",
                prompt: "Complète : « un gar...on »",
                options: ["ç", "c"],
                correctOption: "ç",
                explanation: "Devant « o », on met une cédille pour entendre [s].",
              },
            ],
            exercises: [
              {
                question: "Quel mot est bien écrit ?",
                options: ["une balançoire", "une balancoire", "un çiel"],
                correctOption: "une balançoire",
                explanationSteps: ["Devant « o », la cédille permet de prononcer [s]."],
              },
            ],
          },
          {
            number: 10,
            slug: "ce1-ortho-10-s-ou-ss",
            title: "-s- ou -ss-",
            objective: "Savoir quand doubler le s entre deux voyelles.",
            rule: "Entre une voyelle et une consonne, -s- fait [s] (biscuit, danseur). Entre deux voyelles, un seul -s- fait [z] (maison, valise) : il faut deux -ss- pour faire [s] (trousse, casserole).",
            examples: [
              { label: "-s- = [s]", sentence: "une astuce, un biscuit, une chanson, un escalier" },
              { label: "-s- = [z]", sentence: "un blouson, la cuisine, une maison, un trésor" },
              { label: "-ss- = [s]", sentence: "une blessure, une boisson, une casserole, une trousse" },
            ],
            tip: "Entre deux voyelles, le s tout seul siffle [z] : appelle un deuxième s pour faire [s] !",
            activities: [
              {
                title: "s ou ss ?",
                prompt: "Complète : « une mai...on » (son [z])",
                options: ["s", "ss"],
                correctOption: "s",
                explanation: "Un seul « s » entre deux voyelles fait le son [z].",
              },
            ],
            exercises: [
              {
                question: "Comment écrit-on « une ca...erole » (son [s]) ?",
                options: ["casserole", "caserole", "caçerole"],
                correctOption: "casserole",
                explanationSteps: ["Entre les voyelles a et e, il faut -ss- pour faire [s]."],
              },
            ],
          },
          {
            number: 11,
            slug: "ce1-ortho-11-m-devant-b-p",
            title: "m- devant -b ou -p",
            objective: "Appliquer la règle du m devant b ou p.",
            rule: "Devant -b ou -p, il faut écrire m- au lieu de n- (sauf exceptions : un bonbon, ton nom).",
            examples: [
              { label: "m devant b/p", sentence: "un grand nombre, du jambon, un timbre, une longue rampe" },
              { label: "Exceptions", sentence: "un bonbon, ton nom" },
            ],
            tip: "Retiens : M devant M, B, P (sauf bonbon et nom) !",
            activities: [
              {
                title: "m ou n ?",
                prompt: "Complète : « un ti...bre »",
                options: ["m", "n"],
                correctOption: "m",
                explanation: "Devant « b », on écrit « m ».",
              },
            ],
            exercises: [
              {
                question: "Quel mot est une exception à la règle du m devant b/p ?",
                options: ["un bonbon", "du jambon", "une ambulance"],
                correctOption: "un bonbon",
                explanationSteps: ["« bonbon » s'écrit avec un n devant le b."],
              },
            ],
          },
          {
            number: 12,
            slug: "ce1-ortho-12-son-an",
            title: "Le son [ɑ̃]",
            objective: "Connaître les 4 graphies du son [ɑ̃] : an, am, en, em.",
            rule: "Le son [ɑ̃] s'écrit -an- (blanc, branche), -am- devant b/p (ampoule, chambre), -en- (content, dent) ou -em- devant b/p (décembre, le temps).",
            examples: [
              { label: "an / am", sentence: "blanc, une balance ; la campagne, un champignon" },
              { label: "en / em", sentence: "une aventure, content ; novembre, le temps" },
            ],
            tip: "Devant b ou p, le n devient m : chambre, ampoule, temps !",
            activities: [
              {
                title: "am ou an ?",
                prompt: "Complète : « ma ch...bre »",
                options: ["am", "an"],
                correctOption: "am",
                explanation: "Devant « b », on écrit « am ».",
              },
            ],
            exercises: [
              {
                question: "Quel mot s'écrit avec -em- ?",
                options: ["décembre", "content", "une balance"],
                correctOption: "décembre",
                explanationSteps: ["Devant b, on écrit -em- : décembre."],
              },
            ],
          },
          {
            number: 13,
            slug: "ce1-ortho-13-son-in",
            title: "Le son [ɛ̃]",
            objective: "Reconnaître les graphies in, im, ain, ein, en.",
            rule: "Le son [ɛ̃] s'écrit -in- (chemin, singe), -im- devant b/p (imprimer, simple), -ain- (main, pain), -ein- (peintre, plein) ou -en- après i (bien, chien).",
            examples: [
              { label: "in / im", sentence: "le chemin, un lutin ; imprimer, c'est simple" },
              { label: "ain / ein / ien", sentence: "un copain, la main ; un peintre ; un chien" },
            ],
            tip: "Après un « i », le son [ɛ̃] s'écrit souvent -en : bien, chien, rien !",
            activities: [
              {
                title: "in ou im ?",
                prompt: "Complète : « c'est s...ple »",
                options: ["im", "in"],
                correctOption: "im",
                explanation: "Devant « p », on écrit « im ».",
              },
            ],
            exercises: [
              {
                question: "Quel mot s'écrit avec -ain ?",
                options: ["la main", "le chemin", "un chien"],
                correctOption: "la main",
                explanationSteps: ["« main », « bain », « copain », « grain » s'écrivent avec -ain."],
              },
            ],
          },
          {
            number: 14,
            slug: "ce1-ortho-14-son-e-ouvert",
            title: "Le son [ɛ]",
            objective: "Identifier les graphies ai, ei, è, ê, e.",
            rule: "Le son [ɛ] peut s'écrire -ai- (laine, semaine), -ei- (neige, reine), -è- (mère, frère), -ê- (fête, tête) ou -e- suivi de deux consonnes ou d'une consonne finale (mer, sel, veste).",
            examples: [
              { label: "ai / ei", sentence: "de la laine, une semaine ; la neige, treize" },
              { label: "è / ê / e", sentence: "mon frère, la fête, la mer, une veste" },
            ],
            tip: "Le e n'a pas besoin d'accent devant deux consonnes identiques (cassette, ficelle) !",
            activities: [
              {
                title: "Choisir la graphie de [ɛ]",
                prompt: "Comment s'écrit « la n...ge » ?",
                options: ["ei", "ai"],
                correctOption: "ei",
                explanation: "« la neige » s'écrit avec ei.",
              },
            ],
            exercises: [
              {
                question: "Quel mot s'écrit avec -è- ?",
                options: ["ma mère", "la fête", "la neige"],
                correctOption: "ma mère",
                explanationSteps: ["« mère », « frère », « crème » prennent un accent grave."],
              },
            ],
          },
          {
            number: 15,
            slug: "ce1-ortho-15-son-f",
            title: "Le son [f]",
            objective: "Reconnaître les 3 graphies : f, ff et ph.",
            rule: "Le son [f] peut s'écrire -f- (agrafe, gaufre), -ff- (affaire, chiffre, offrir) ou -ph- (alphabet, éléphant, pharmacie, photo).",
            examples: [
              { label: "f / ff", sentence: "une gaufre, refroidir ; un chiffre, offrir" },
              { label: "ph", sentence: "l'alphabet, un éléphant, une photo" },
            ],
            tip: "Les mots comme photo, phoque, pharmacie, éléphant s'écrivent avec ph !",
            activities: [
              {
                title: "f ou ph ?",
                prompt: "Complète : « un élé...ant »",
                options: ["ph", "f"],
                correctOption: "ph",
                explanation: "On écrit « un éléphant » avec ph.",
              },
            ],
            exercises: [
              {
                question: "Quel mot s'écrit avec -ph- ?",
                options: ["une pharmacie", "une gaufre", "un chiffre"],
                correctOption: "une pharmacie",
                explanationSteps: ["« pharmacie » s'écrit avec ph."],
              },
            ],
          },
          {
            number: 16,
            slug: "ce1-ortho-16-son-k",
            title: "Le son [k]",
            objective: "Connaître les graphies du son [k] : c, qu, k, ck, cc, q, ch.",
            rule: "Le son [k] s'écrit le plus souvent -c- (couvercle, directeur) ou -qu- (coquille, paquet). On trouve aussi -k- (kilo), -ck- (ticket), -cc- (occasion), -q (cinq, coq) et -ch- (orchestre, chorale).",
            examples: [
              { label: "c / qu", sentence: "une activité, une rencontre ; un paquet, quelqu'un" },
              { label: "k / ck / q / ch", sentence: "un kilo, un ticket, cinq, un orchestre" },
            ],
            tip: "Après « q », on met presque toujours un « u » (sauf cinq et coq) !",
            activities: [
              {
                title: "Graphie du son [k]",
                prompt: "Complète : « un pa...et »",
                options: ["qu", "c"],
                correctOption: "qu",
                explanation: "Devant « e », on écrit « qu » pour faire [k].",
              },
            ],
            exercises: [
              {
                question: "Dans quel mot -ch- se prononce [k] ?",
                options: ["un orchestre", "un chat", "un cheval"],
                correctOption: "un orchestre",
                explanationSteps: ["Dans « orchestre » et « chorale », -ch- fait le son [k]."],
              },
            ],
          },
          {
            number: 17,
            slug: "ce1-ortho-17-accents",
            title: "Les accents",
            objective: "Distinguer l'accent aigu (é), grave (à, è, ù) et circonflexe (â, ê, î, ô, û).",
            rule: "L'accent aigu se place sur -e- uniquement (un épi, du blé). L'accent grave se place sur a, e, u (à, là-bas, colère, où). L'accent circonflexe se place sur a, e, i, o, u (bâton, arrêt, connaît, hôpital, croûte).",
            examples: [
              { label: "aigu (´)", sentence: "un épi, du blé, la santé, du thé, la vérité" },
              { label: "grave (`)", sentence: "à demain, là-bas, la colère, où ?" },
              { label: "circonflexe (^)", sentence: "un bâton, un arrêt, il connaît, un hôpital" },
            ],
            tip: "On ne met jamais d'accent aigu sur a, i, o, u !",
            activities: [
              {
                title: "Placer le bon accent",
                prompt: "Quel accent met-on sur « un h...pital » ?",
                options: ["circonflexe (ô)", "aigu (ó)"],
                correctOption: "circonflexe (ô)",
                explanation: "On écrit « un hôpital » avec un accent circonflexe.",
              },
            ],
            exercises: [
              {
                question: "Sur quelle voyelle trouve-t-on uniquement l'accent aigu ?",
                options: ["e", "a", "o"],
                correctOption: "e",
                explanationSteps: ["Seule la lettre e peut porter un accent aigu (é)."],
              },
            ],
          },
          {
            number: 18,
            slug: "ce1-ortho-18-noms-en-e",
            title: "Les noms terminés en [e]",
            objective: "Connaître les terminaisons -é, -ée, -er, -ez, -ed.",
            rule: "Le son [e] à la fin d'un nom peut s'écrire -é (beauté, café, liberté), -ée (année, dictée, musée), -er (cahier, pommier), -ez (le nez) ou -ed (le pied).",
            examples: [
              { label: "-é / -ée", sentence: "la beauté, un marché ; une année, une dictée" },
              { label: "-er / -ez / -ed", sentence: "un cahier, un pommier ; le nez ; le pied" },
            ],
            tip: "Exception célèbre : « un musée » prend -ée même s'il est masculin !",
            activities: [
              {
                title: "Terminaison en [e]",
                prompt: "Comment se termine « le pi... » ?",
                options: ["-ed", "-ez"],
                correctOption: "-ed",
                explanation: "On écrit « le pied » avec un d muet.",
              },
            ],
            exercises: [
              {
                question: "Quelle est la bonne écriture ?",
                options: ["une dictée", "une dicté", "une dictez"],
                correctOption: "une dictée",
                explanationSteps: ["La plupart des noms féminins en [e] s'écrivent -ée (sauf la clé, la beauté, la liberté)."],
              },
            ],
          },
          {
            number: 19,
            slug: "ce1-ortho-19-mots-invariables",
            title: "Mots invariables",
            objective: "Mémoriser les mots invariables essentiels du CE1.",
            rule: "Un mot invariable s'écrit toujours de la même façon : il ne change jamais de genre ni de nombre.",
            examples: [
              { label: "Liaison / quantité", sentence: "comme, pour, car, donc, mais, assez, très, aussi, moins, plus" },
              { label: "Lieu / temps", sentence: "devant, derrière, chez, dans, aujourd'hui, demain, hier, toujours, jamais" },
            ],
            tip: "Révise-les par petits groupes de 5 mots pour les retenir sans faute !",
            activities: [
              {
                title: "Orthographe d'un mot invariable",
                prompt: "Quelle orthographe est correcte ?",
                options: ["beaucoup", "baucoup", "beaucoups"],
                correctOption: "beaucoup",
                explanation: "« beaucoup » est un mot invariable terminé par p.",
              },
            ],
            exercises: [
              {
                question: "Quel mot invariable est correctement écrit ?",
                options: ["toujours", "toujour", "toujourt"],
                correctOption: "toujours",
                explanationSteps: ["« toujours » prend toujours un s final, même au singulier."],
              },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Orthographe grammaticale",
        description: "Homophones (ou/où, son/sont, et/est, à/a) et accords.",
        lessons: [
          {
            number: 1,
            slug: "ce1-ortho-20-ou-ou",
            title: "ou / où",
            objective: "Distinguer « ou » (choix) et « où » (lieu).",
            rule: "On écrit « où » avec un accent grave quand on peut le remplacer par « à quel endroit ». On écrit « ou » sans accent quand on peut le remplacer par « ou bien ».",
            examples: [
              { label: "où (lieu)", sentence: "Je cherche où tu es caché." },
              { label: "ou (choix)", sentence: "Derrière la porte ou dans le placard ?" },
            ],
            tip: "Remplace par « ou bien » : si ça marche, pas d'accent !",
            activities: [
              {
                title: "ou ou où ?",
                prompt: "Complète : « Tu veux du lait ... du jus ? »",
                options: ["ou", "où"],
                correctOption: "ou",
                explanation: "On peut dire « ou bien » → ou sans accent.",
              },
            ],
            exercises: [
              {
                question: "Complète : « ... vas-tu ce matin ? »",
                options: ["Où", "Ou"],
                correctOption: "Où",
                sentenceComplete: "Où vas-tu ce matin ?",
                explanationSteps: ["Il s'agit d'un lieu : « À quel endroit vas-tu ? » → Où."],
              },
            ],
          },
          {
            number: 2,
            slug: "ce1-ortho-21-son-sont",
            title: "son / sont",
            objective: "Distinguer « son » (déterminant) et « sont » (verbe être).",
            rule: "« sont » est le verbe être au présent avec ils/elles : on peut le remplacer par « étaient ». « son » est un déterminant : il est toujours devant un nom.",
            examples: [
              { label: "sont (verbe)", sentence: "Les potions sont écrites (étaient écrites)." },
              { label: "son (déterminant)", sentence: "dans son vieux grimoire." },
            ],
            tip: "Si tu peux dire « étaient », écris s-o-n-t !",
            activities: [
              {
                title: "son ou sont ?",
                prompt: "Complète : « Ils ... dans la cour. »",
                options: ["sont", "son"],
                correctOption: "sont",
                explanation: "On peut dire « Ils étaient dans la cour » → sont.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Léo range ... cahier. »",
                options: ["son", "sont"],
                correctOption: "son",
                sentenceComplete: "Léo range son cahier.",
                explanationSteps: ["« son » est placé devant le nom « cahier » : c'est un déterminant."],
              },
            ],
          },
          {
            number: 3,
            slug: "ce1-ortho-22-et-est",
            title: "et / est",
            objective: "Distinguer « et » (mot de liaison) et « est » (verbe être).",
            rule: "« est » est le verbe être au présent avec il/elle : on peut le remplacer par « était ». « et » peut être remplacé par « et puis ».",
            examples: [
              { label: "est (verbe)", sentence: "Le renard est gourmand (était gourmand)." },
              { label: "et (liaison)", sentence: "gourmand et flatteur (et puis flatteur)." },
            ],
            tip: "Teste « était » : si la phrase a un sens, écris e-s-t !",
            activities: [
              {
                title: "et ou est ?",
                prompt: "Complète : « Le chat ... gris. »",
                options: ["est", "et"],
                correctOption: "est",
                explanation: "On peut dire « Le chat était gris » → est.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Paul ... Julie chantent. »",
                options: ["et", "est"],
                correctOption: "et",
                sentenceComplete: "Paul et Julie chantent.",
                explanationSteps: ["On peut dire « Paul et puis Julie » → et."],
              },
            ],
          },
          {
            number: 4,
            slug: "ce1-ortho-23-a-a",
            title: "à / a",
            objective: "Distinguer « a » (verbe avoir) et « à » (mot invariable).",
            rule: "« a » est le verbe avoir au présent avec il/elle : on peut le remplacer par « avait ». « à » (avec accent) est un mot invariable.",
            examples: [
              { label: "a (avoir)", sentence: "Le Chaperon rouge a envie (avait envie)." },
              { label: "à (invariable)", sentence: "rendre visite à sa grand-mère." },
            ],
            tip: "Si tu peux dire « avait », écris « a » sans accent !",
            activities: [
              {
                title: "a ou à ?",
                prompt: "Complète : « Elle ... un beau vélo. »",
                options: ["a", "à"],
                correctOption: "a",
                explanation: "On peut dire « Elle avait un beau vélo » → a.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Je vais ... l'école. »",
                options: ["à", "a"],
                correctOption: "à",
                sentenceComplete: "Je vais à l'école.",
                explanationSteps: ["On ne peut pas dire « Je vais avait l'école » → à."],
              },
            ],
          },
          {
            number: 5,
            slug: "ce1-ortho-24-accord-gn",
            title: "L'accord dans le groupe nominal",
            objective: "Accorder le nom et l'adjectif en genre et en nombre.",
            rule: "Un nom au pluriel prend généralement un -s. Un adjectif s'accorde en genre (masculin/féminin) et en nombre (singulier/pluriel) avec le nom auquel il se rapporte (ex. f. sing. : -e ; m. pl. : -s ; f. pl. : -es).",
            examples: [
              { label: "m. sing.", sentence: "un chien fourbu" },
              { label: "f. sing.", sentence: "une chienne fourbue" },
              { label: "m. pl.", sentence: "des chiens fourbus" },
              { label: "f. pl.", sentence: "des chiennes fourbues" },
            ],
            tip: "Trouve le nom chef du groupe : il commande le déterminant et les adjectifs !",
            activities: [
              {
                title: "Accorder l'adjectif",
                prompt: "Complète : « des auberges délabr... »",
                options: ["ées", "és", "ée"],
                correctOption: "ées",
                explanation: "« auberges » est féminin pluriel → -ées.",
              },
            ],
            exercises: [
              {
                question: "Quelle écriture est correcte ?",
                options: ["des chats maladroits", "des chats maladroit", "des chats maladroites"],
                correctOption: "des chats maladroits",
                explanationSteps: ["« chats » est masculin pluriel, donc l'adjectif prend -s."],
              },
            ],
          },
          {
            number: 6,
            slug: "ce1-ortho-25-accord-attribut",
            title: "L'accord de l'adjectif derrière le verbe être",
            objective: "Accorder l'adjectif attribut avec le nom sujet.",
            rule: "Un adjectif placé derrière le verbe être se rapporte toujours à un nom. Il s'accorde en genre (masculin ou féminin) et en nombre (singulier ou pluriel) avec ce nom.",
            examples: [
              { label: "m. sing.", sentence: "Le chat est très intelligent." },
              { label: "m. pl.", sentence: "Les paysans sont obéissants." },
              { label: "f. pl.", sentence: "Les richesses du marquis sont colossales." },
            ],
            tip: "Cherche toujours de QUI ou de QUOI on parle avant d'accorder l'adjectif !",
            activities: [
              {
                title: "Accorder après être",
                prompt: "Complète : « La ruse du chat est adroit... »",
                options: ["e", "s", "es"],
                correctOption: "e",
                explanation: "C'est « la ruse » (féminin singulier) qui est adroite.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Les richesses du marquis sont ... »",
                options: ["colossales", "colossal", "colossals"],
                correctOption: "colossales",
                sentenceComplete: "Les richesses du marquis sont colossales.",
                explanationSteps: [
                  "L'adjectif se rapporte à « les richesses » (féminin pluriel).",
                  "Il prend donc la marque -es : colossales.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. CONJUGAISON — 2 chapitres, 10 leçons (Manuel CE1 pp. 54–65)
  // =========================================================================
  {
    slug: "conjugaison",
    name: "Conjugaison",
    description: "Apprends à conjuguer les verbes.",
    accentColor: "#BE185D",
    softBgColor: "#FFF2F7",
    imageAsset: "assets/images/subjects/conjugation.png",
    position: 3,
    chapters: [
      {
        number: 1,
        title: "Les bases du verbe",
        description: "Verbe, temps, personnes, infinitif et radical.",
        lessons: [
          {
            number: 1,
            slug: "ce1-conj-01-notion-verbe",
            title: "La notion de verbe",
            objective: "Reconnaître le verbe dans une phrase.",
            rule: "Le verbe est le mot de la phrase qui indique ce que font les personnes, les animaux ou les choses.",
            examples: [
              { label: "Personne", sentence: "Cendrillon nettoie toute la maison." },
              { label: "Animal", sentence: "Les animaux aident Cendrillon." },
              { label: "Chose", sentence: "La pantoufle tombe dans l'escalier !" },
            ],
            tip: "Change le moment de la phrase (hier / aujourd'hui / demain) : le mot qui change est le verbe !",
            activities: [
              {
                title: "Repérer le verbe",
                prompt: "Quel est le verbe dans « Elle prépare les repas. » ?",
                options: ["Elle", "prépare", "repas"],
                correctOption: "prépare",
                explanation: "Que fait-elle ? Elle prépare.",
              },
            ],
            exercises: [
              {
                question: "Quel est le verbe dans « Elles bavardent sans cesse. » ?",
                options: ["Elles", "bavardent", "cesse"],
                correctOption: "bavardent",
                explanationSteps: ["« bavardent » dit ce qu'elles font : c'est le verbe."],
              },
            ],
          },
          {
            number: 2,
            slug: "ce1-conj-02-notion-temps",
            title: "La notion de temps",
            objective: "Distinguer le passé, le présent et le futur.",
            rule: "Le verbe se transforme (se conjugue) selon le moment où se fait l'action : le passé (action terminée), le présent (action commencée, pas terminée) ou le futur (action pas encore commencée).",
            examples: [
              { label: "Passé", sentence: "Petit Pierre a compté ses économies." },
              { label: "Présent", sentence: "Un mystère flotte." },
              { label: "Futur", sentence: "La sorcière sortira du placard." },
            ],
            tip: "Utilise les repères : hier (passé), aujourd'hui (présent), demain (futur) !",
            activities: [
              {
                title: "Identifier le temps",
                prompt: "« Pierre chantera une chanson. » est au :",
                options: ["Passé", "Présent", "Futur"],
                correctOption: "Futur",
                explanation: "L'action n'a pas encore commencé : c'est du futur.",
              },
            ],
            exercises: [
              {
                question: "Quel temps exprime une action déjà terminée ?",
                options: ["Le passé", "Le présent", "Le futur"],
                correctOption: "Le passé",
                explanationSteps: ["Le passé indique que l'action est terminée."],
              },
            ],
          },
          {
            number: 3,
            slug: "ce1-conj-03-personne",
            title: "La notion de personne de conjugaison",
            objective: "Connaître les 6 personnes de conjugaison (singulier et pluriel).",
            rule: "La personne de conjugaison change selon qui parle (je / nous), à qui l'on parle (tu / vous) et de qui ou de quoi l'on parle (il, elle / ils, elles).",
            examples: [
              { label: "Singulier", sentence: "je (1re), tu (2e), il/elle (3e)" },
              { label: "Pluriel", sentence: "nous (1re), vous (2e), ils/elles (3e)" },
            ],
            tip: "Le « vous » de politesse sert à s'adresser à une seule personne avec respect.",
            activities: [
              {
                title: "Associer la personne",
                prompt: "Quelle personne correspond à la 1re personne du pluriel ?",
                options: ["nous", "vous", "je"],
                correctOption: "nous",
                explanation: "« nous » est la 1re personne du pluriel.",
              },
            ],
            exercises: [
              {
                question: "Quel pronom correspond à la 3e personne du pluriel ?",
                options: ["ils, elles", "nous", "il, elle"],
                correctOption: "ils, elles",
                explanationSteps: ["ils et elles désignent plusieurs personnes dont on parle."],
              },
            ],
          },
          {
            number: 4,
            slug: "ce1-conj-04-selon-personne",
            title: "Le verbe se conjugue selon la personne",
            objective: "Remplacer un groupe-sujet par il(s) ou elle(s) pour conjuguer le verbe.",
            rule: "Les terminaisons des verbes changent selon la personne de conjugaison. Pour conjuguer correctement, il faut savoir remplacer un groupe-sujet par il, elle, ils ou elles.",
            examples: [
              { label: "elles", sentence: "Certaines mouettes échappent → Elles échappent." },
              { label: "il", sentence: "Ce chat loyal couvera → Il couvera." },
              { label: "ils", sentence: "Les chats du quartier convoitent → Ils convoitent." },
            ],
            tip: "Regarde le genre (masculin/féminin) et le nombre (singulier/pluriel) du sujet !",
            activities: [
              {
                title: "Remplacer le sujet",
                prompt: "Par quel pronom remplaces-tu « Une mouette imprudente » ?",
                options: ["Elle", "Elles", "Il"],
                correctOption: "Elle",
                explanation: "« Une mouette » est féminin singulier → Elle.",
              },
            ],
            exercises: [
              {
                question: "Par quel pronom remplaces-tu « Les chats du quartier » ?",
                options: ["Ils", "Il", "Elles"],
                correctOption: "Ils",
                explanationSteps: ["« Les chats » est masculin pluriel → Ils."],
              },
            ],
          },
          {
            number: 5,
            slug: "ce1-conj-05-infinitif",
            title: "L'infinitif",
            objective: "Retrouver l'infinitif d'un verbe grâce à « en train de ».",
            rule: "L'infinitif est la forme du verbe sans conjugaison, celle écrite dans le dictionnaire. On la trouve après « en train de ». Un verbe à l'infinitif se termine par -er, -ir ou -re. Les verbes du 1er groupe se terminent par -er.",
            examples: [
              { label: "1er groupe (-er)", sentence: "Le canard barbote → en train de barboter" },
              { label: "-ir / -re", sentence: "Le loup bondit → en train de bondir ; rejoint → en train de rejoindre" },
            ],
            tip: "Avoir et être ont des conjugaisons particulières : ils n'appartiennent à aucun groupe !",
            songTitle: "Le chant de l'infinitif",
            songLyrics: "Le verbe fait l'action, il change tout le temps,\nMais son infinitif reste calme et constant.\nPour le retrouver sans jamais te tromper,\nDis « en train de... » et le voilà trouvé !",
            activities: [
              {
                title: "Trouver l'infinitif",
                prompt: "Pierre grimpe → Il est en train de ...",
                options: ["grimper", "grimpe", "grimpent"],
                correctOption: "grimper",
                explanation: "« grimper » est l'infinitif (1er groupe).",
              },
            ],
            exercises: [
              {
                question: "Quel est l'infinitif du verbe dans « Un oiseau gazouille. » ?",
                options: ["gazouiller", "gazouille", "gazouillons"],
                correctOption: "gazouiller",
                sentenceComplete: "Un oiseau est en train de gazouiller.",
                explanationSteps: [
                  "On place la formule « en train de » devant le verbe.",
                  "On obtient « gazouiller » (-er, 1er groupe).",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "ce1-conj-06-radical",
            title: "Le radical",
            objective: "Séparer le radical de la terminaison d'un verbe du 1er groupe.",
            rule: "Le radical est la partie du verbe qui ne change jamais selon les conjugaisons. Pour les verbes du 1er groupe, on trouve le radical en retirant -er de l'infinitif.",
            examples: [
              { label: "avancer", sentence: "radical : avanc-" },
              { label: "écarter", sentence: "radical : écart-" },
              { label: "tomber", sentence: "radical : tomb-" },
            ],
            tip: "Enlève simplement « -er » à l'infinitif pour garder le radical !",
            activities: [
              {
                title: "Trouver le radical",
                prompt: "Quel est le radical de « replier » ?",
                options: ["repli-", "replier-", "re-"],
                correctOption: "repli-",
                explanation: "On retire -er de « replier » → repli-.",
              },
            ],
            exercises: [
              {
                question: "Quel est le radical du verbe « encourager » ?",
                options: ["encourag-", "encourage-", "courag-"],
                correctOption: "encourag-",
                explanationSteps: ["On enlève la terminaison -er de « encourager » → encourag-."],
              },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Les temps",
        description: "Présent, imparfait, futur et passé composé (avoir, être, 1er groupe).",
        lessons: [
          {
            number: 1,
            slug: "ce1-conj-07-present",
            title: "Le présent",
            objective: "Conjuguer avoir, être et les verbes du 1er groupe au présent.",
            rule: "Le présent exprime ce qui se passe en ce moment, aujourd'hui. Terminaisons du 1er groupe : -e, -es, -e, -ons, -ez, -ent. Avoir : ai, as, a, avons, avez, ont. Être : suis, es, est, sommes, êtes, sont.",
            examples: [
              { label: "marcher", sentence: "je marche, tu marches, il marche, nous marchons, vous marchez, ils marchent" },
              { label: "avoir / être", sentence: "j'ai, tu as... / je suis, tu es..." },
            ],
            tip: "Au présent avec « tu », les verbes du 1er groupe prennent toujours un -s !",
            activities: [
              {
                title: "Conjuguer au présent",
                prompt: "Complète : « Aujourd'hui, nous ... (travailler). »",
                options: ["travaillons", "travaillez", "travaillent"],
                correctOption: "travaillons",
                explanation: "Avec « nous », la terminaison est -ons.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Ils ... (avoir) des tableaux à compléter. »",
                options: ["ont", "sont", "avez"],
                correctOption: "ont",
                sentenceComplete: "Ils ont des tableaux à compléter.",
                explanationSteps: ["Au présent avec « ils », le verbe avoir s'écrit « ont »."],
              },
            ],
          },
          {
            number: 2,
            slug: "ce1-conj-08-imparfait",
            title: "L'imparfait",
            objective: "Conjuguer avoir, être et les verbes du 1er groupe à l'imparfait.",
            rule: "L'imparfait exprime des actions du passé (autrefois, auparavant). Terminaisons identiques pour tous les verbes : -ais, -ais, -ait, -ions, -iez, -aient.",
            examples: [
              { label: "avoir", sentence: "j'avais, tu avais, il avait, nous avions, vous aviez, ils avaient" },
              { label: "être", sentence: "j'étais, tu étais, il était, nous étions, vous étiez, ils étaient" },
              { label: "marcher", sentence: "je marchais, tu marchais, il marchait, nous marchions, vous marchiez, ils marchaient" },
            ],
            tip: "À l'imparfait, on entend toujours [ɛ] ou [jɔ̃]/[je] !",
            activities: [
              {
                title: "Conjuguer à l'imparfait",
                prompt: "Complète : « Quand j'... (être) petit, je marchais. »",
                options: ["étais", "était", "ai été"],
                correctOption: "étais",
                explanation: "Avec « je », l'imparfait se termine par -ais.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Autrefois, nous ... (marcher) longtemps. »",
                options: ["marchions", "marchons", "marchaient"],
                correctOption: "marchions",
                explanationSteps: ["À l'imparfait avec « nous », la terminaison est -ions."],
              },
            ],
          },
          {
            number: 3,
            slug: "ce1-conj-09-futur",
            title: "Le futur",
            objective: "Conjuguer avoir, être et les verbes du 1er groupe au futur.",
            rule: "Le futur exprime des actions qui n'ont pas encore commencé (demain, plus tard). Terminaisons : -rai, -ras, -ra, -rons, -rez, -ront. Avoir : j'aurai... Être : je serai...",
            examples: [
              { label: "avoir", sentence: "j'aurai, tu auras, il aura, nous aurons, vous aurez, ils auront" },
              { label: "être", sentence: "je serai, tu seras, il sera, nous serons, vous serez, ils seront" },
              { label: "marcher", sentence: "je marcherai, tu marcheras, il marchera..." },
            ],
            tip: "Au futur, on entend toujours la lettre « r » avant la terminaison !",
            activities: [
              {
                title: "Conjuguer au futur",
                prompt: "Complète : « Quand je ... (être) grand, j'aurai de la force. »",
                options: ["serai", "suis", "étais"],
                correctOption: "serai",
                explanation: "Au futur avec « je », être se conjugue « serai ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « Demain, je ... (porter) des objets lourds. »",
                options: ["porterai", "porte", "portais"],
                correctOption: "porterai",
                explanationSteps: ["Pour un verbe du 1er groupe au futur, on garde l'infinitif + -ai."],
              },
            ],
          },
          {
            number: 4,
            slug: "ce1-conj-10-passe-compose",
            title: "Le passé composé",
            objective: "Former le passé composé avec l'auxiliaire avoir (ou être) + participe passé.",
            rule: "Le passé composé exprime des actions passées. Il est formé de deux parties : l'auxiliaire (avoir au présent) + le participe passé (eu, été, marché...). Pour certains verbes (arriver, tomber), on emploie l'auxiliaire être.",
            examples: [
              { label: "avoir", sentence: "j'ai eu, tu as eu, il a eu, nous avons eu..." },
              { label: "être", sentence: "j'ai été, tu as été, il a été, nous avons été..." },
              { label: "marcher", sentence: "j'ai marché, tu as marché, nous avons marché..." },
            ],
            tip: "Passé « composé » = composé de DEUX mots (auxiliaire + participe passé) !",
            activities: [
              {
                title: "Former le passé composé",
                prompt: "Complète : « Nous ... du feu dans la cheminée. »",
                options: ["avons allumé", "allumons", "allumerons"],
                correctOption: "avons allumé",
                explanation: "Auxiliaire « avons » + participe passé « allumé ».",
              },
            ],
            exercises: [
              {
                question: "Quel temps est employé dans « Le printemps a été froid. » ?",
                options: ["Le passé composé", "Le présent", "L'imparfait"],
                correctOption: "Le passé composé",
                explanationSteps: ["« a été » est composé de l'auxiliaire avoir (a) + participe passé (été)."],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. VOCABULAIRE — 2 chapitres, 7 leçons (Manuel CE1 pp. 66–86)
  // =========================================================================
  {
    slug: "vocabulaire",
    name: "Vocabulaire",
    description: "Enrichis tes mots et leur sens.",
    accentColor: "#C2410C",
    softBgColor: "#FFF3EB",
    imageAsset: "assets/images/subjects/dictation.png",
    position: 4,
    chapters: [
      {
        number: 1,
        title: "Le dictionnaire",
        description: "Comprendre et utiliser un dictionnaire.",
        lessons: [
          {
            number: 1,
            slug: "ce1-vocab-01-indique-dictionnaire",
            title: "Que nous indique le dictionnaire ?",
            objective: "Lire l'orthographe, la nature, le genre et les sens d'un mot dans le dictionnaire.",
            rule: "Le dictionnaire indique : 1) l'orthographe du mot ; 2) sa nature (v., n., adj.) et le genre d'un nom (m. ou f.) ; 3) le ou les sens du mot avec définition, exemple en italique et synonymes.",
            examples: [
              { label: "fraise (n. f.)", sentence: "1. fruit rouge du fraisier. 2. instrument tournant. 3. col en forme de roue." },
              { label: "clou (n. m.)", sentence: "1. pointe en métal. 2. moment le plus réussi." },
            ],
            tip: "Les abréviations (n. m., n. f., v., adj.) te donnent tout de suite la carte d'identité du mot !",
            activities: [
              {
                title: "Lire une abréviation",
                prompt: "Que signifie « (n. f.) » à côté d'un mot ?",
                options: ["nom féminin", "nom masculin", "verbe"],
                correctOption: "nom féminin",
                explanation: "n. = nom, f. = féminin.",
              },
            ],
            exercises: [
              {
                question: "Quelle information ne trouve-t-on PAS sur la définition d'un nom ?",
                options: ["Sa conjugaison", "Son orthographe", "Son genre (m. ou f.)"],
                correctOption: "Sa conjugaison",
                explanationSteps: ["Seuls les verbes se conjuguent ; le dictionnaire donne l'orthographe, la nature, le genre et les sens."],
              },
            ],
          },
          {
            number: 2,
            slug: "ce1-vocab-02-chercher-dictionnaire",
            title: "Comment chercher un mot dans le dictionnaire ?",
            objective: "Utiliser l'ordre alphabétique et les mots-repères.",
            rule: "Dans le dictionnaire, les mots sont rangés dans l'ordre alphabétique. On utilise les deux mots-repères en haut des pages (premier mot à gauche, dernier mot à droite). On regarde d'abord la 1re lettre, puis la 2e, la 3e, etc.",
            examples: [
              { label: "Mots-repères", sentence: "haut gauche = premier mot ; haut droite = dernier mot" },
            ],
            tip: "Ne lis pas tous les mots de chaque page : regarde d'abord les mots-repères en haut !",
            activities: [
              {
                title: "Ordre alphabétique",
                prompt: "Quel mot vient en premier dans le dictionnaire ?",
                options: ["abricot", "banane", "cerise"],
                correctOption: "abricot",
                explanation: "A vient avant B et C dans l'alphabet.",
              },
            ],
            exercises: [
              {
                question: "Où se trouvent les mots-repères sur une double page ?",
                options: ["En haut à gauche et en haut à droite", "Au milieu de la page", "En bas à gauche"],
                correctOption: "En haut à gauche et en haut à droite",
                explanationSteps: ["Ils encadrent alphabétiquement tous les mots de la double page."],
              },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Sens et formation des mots",
        description: "Mots-étiquettes, mots-racines, synonymes, contraires et lexique.",
        lessons: [
          {
            number: 1,
            slug: "ce1-vocab-03-mots-etiquettes",
            title: "Les mots-étiquettes",
            objective: "Regrouper des mots précis sous un mot-étiquette (nom général).",
            rule: "Un mot-étiquette est un nom général qui regroupe plusieurs noms plus précis appartenant à la même catégorie.",
            examples: [
              { label: "fruits", sentence: "poire, pomme, fraise, banane, cerise, pêche" },
              { label: "couleurs", sentence: "bleu, violet, mauve, vert, rouge, jaune" },
              { label: "vêtements", sentence: "veste, pantalon, chaussette, chemise, jupe" },
            ],
            tip: "Demande-toi : « Dans quelle boîte puis-je ranger tous ces mots ? »",
            activities: [
              {
                title: "Trouver le mot-étiquette",
                prompt: "Quel mot-étiquette correspond à : baleine, chien, tigre, aigle ?",
                options: ["animaux", "fruits", "couleurs"],
                correctOption: "animaux",
                explanation: "Ce sont tous des animaux.",
              },
            ],
            exercises: [
              {
                question: "Quel mot n'appartient PAS au mot-étiquette « vêtements » ?",
                options: ["banane", "veste", "chemise"],
                correctOption: "banane",
                explanationSteps: ["« banane » appartient à la famille des « fruits »."],
              },
            ],
          },
          {
            number: 2,
            slug: "ce1-vocab-04-mots-racines",
            title: "Les mots-racines",
            objective: "Former des mots de la même famille à partir d'un mot-racine.",
            rule: "À partir d'un mot-racine, on peut former d'autres mots en ajoutant des lettres devant ou derrière ce mot-racine.",
            examples: [
              { label: "coupe", sentence: "couper, recouper, découper, découpage, coupure" },
              { label: "laver", sentence: "relaver, délavé, laverie, lavage, lavable" },
              { label: "dent", sentence: "dentition, dentiste, dentifrice, dentaire" },
            ],
            tip: "Les mots d'une même famille partagent une partie commune ET un sens proche !",
            activities: [
              {
                title: "Identifier la racine",
                prompt: "De quel mot-racine vient « agrandissement » ?",
                options: ["grand", "laver", "coupe"],
                correctOption: "grand",
                explanation: "On retrouve la racine « grand ».",
              },
            ],
            exercises: [
              {
                question: "Quel mot appartient à la famille de « laver » ?",
                options: ["un lavoir", "une coupure", "un dentiste"],
                correctOption: "un lavoir",
                explanationSteps: ["« lavoir », « lavage », « lavable » viennent du mot-racine « laver »."],
              },
            ],
          },
          {
            number: 3,
            slug: "ce1-vocab-05-synonymes",
            title: "Les synonymes",
            objective: "Reconnaître et utiliser des mots synonymes (sens proche).",
            rule: "Des mots sont synonymes quand ils ont presque le même sens.",
            examples: [
              { label: "courageux", sentence: "courageux, brave et vaillant sont des synonymes." },
              { label: "inquiet", sentence: "inquiet, anxieux et soucieux sont des synonymes." },
              { label: "robuste", sentence: "robuste est synonyme de résistant." },
            ],
            tip: "Utilise des synonymes pour éviter de répéter le même mot dans un texte !",
            activities: [
              {
                title: "Trouver un synonyme",
                prompt: "Quel mot est synonyme de « farouche » ?",
                options: ["sauvage", "calme", "lent"],
                correctOption: "sauvage",
                explanation: "« farouche » et « sauvage » ont un sens proche.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est synonyme de « courageux » ?",
                options: ["vaillant", "fatigué", "triste"],
                correctOption: "vaillant",
                explanationSteps: ["« courageux », « brave » et « vaillant » sont des synonymes."],
              },
            ],
          },
          {
            number: 4,
            slug: "ce1-vocab-06-contraires",
            title: "Les contraires",
            objective: "Trouver le contraire (antonyme) d'un adjectif qualificatif.",
            rule: "Les adjectifs qualificatifs ont souvent des contraires : deux mots qui veulent dire l'opposé l'un de l'autre.",
            examples: [
              { label: "rapide ≠ lent", sentence: "Le lièvre est rapide / La tortue est lente." },
              { label: "minuscule ≠ énorme", sentence: "La fourmi est minuscule / L'éléphant est énorme." },
              { label: "hardi ≠ timide", sentence: "mélancolique ≠ joyeux" },
            ],
            tip: "Contraire = sens opposé (comme grand et petit) !",
            activities: [
              {
                title: "Trouver le contraire",
                prompt: "Quel est le contraire de « rapide » ?",
                options: ["lent", "énorme", "joyeux"],
                correctOption: "lent",
                explanation: "Le contraire de rapide est lent.",
              },
            ],
            exercises: [
              {
                question: "Quel est le contraire de « minuscule » ?",
                options: ["énorme", "gracieux", "timide"],
                correctOption: "énorme",
                explanationSteps: ["« minuscule » (très petit) est le contraire de « énorme » (très grand)."],
              },
            ],
          },
          {
            number: 5,
            slug: "ce1-vocab-07-lexique-classe",
            title: "Lexique de la classe",
            objective: "Enrichir son vocabulaire avec des mots précis, leurs synonymes et contraires.",
            rule: "Pour bien retenir un nouveau mot, note sa nature (n., adj., v.), sa définition, un exemple, ses synonymes, ses contraires et des mots de la même famille.",
            examples: [
              { label: "brume (n. f.)", sentence: "sorte de brouillard — famille : brumeux, embrumé, brumisateur." },
              { label: "ample (adj.)", sentence: "large — syn. : vaste, grand ; contr. : petit, étroit." },
              { label: "acquérir (v.)", sentence: "1. acheter. 2. obtenir grâce à un effort." },
            ],
            tip: "Réutilise chaque nouveau mot dans une phrase inventée par toi !",
            activities: [
              {
                title: "Comprendre un mot du lexique",
                prompt: "Quel est le synonyme de « ample » ?",
                options: ["large", "étroit", "petit"],
                correctOption: "large",
                explanation: "« ample » signifie « large, vaste ».",
              },
            ],
            exercises: [
              {
                question: "Que signifie le mot « brume » ?",
                options: ["Une sorte de brouillard", "Un grand vent", "Un orage"],
                correctOption: "Une sorte de brouillard",
                explanationSteps: ["Le navire est dans la brume (brouillard léger)."],
              },
            ],
          },
        ],
      },
    ],
  },
];
