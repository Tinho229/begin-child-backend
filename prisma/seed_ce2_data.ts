import type { SeedSubject } from "./seed_curriculum_types.js";

export const CLASS_LEVEL_CE2 = "CE2";

export const CE2_FRENCH_CURRICULUM: SeedSubject[] = [
  // =========================================================================
  // 1. GRAMMAIRE — 3 chapitres, 14 leçons (Manuel CE2 pp. 14–33)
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
        title: "La nature des mots",
        description: "Le nom, le déterminant, l'adjectif qualificatif, le verbe et le pronom.",
        lessons: [
          {
            number: 1,
            slug: "ce2-grammaire-01-nom",
            title: "Le nom",
            objective:
              "Reconnaître un nom et distinguer nom propre, nom commun, genre et nombre.",
            rule: "Un nom désigne une personne, un animal ou une chose. Un nom propre désigne une personne, un animal ou un lieu particulier : il porte toujours une majuscule. Un nom commun désigne une personne, un animal ou une chose en la nommant de façon générale. Un nom est masculin si l'on peut dire « un » devant lui, féminin si l'on peut dire « une ». Un nom est au singulier quand il désigne une seule personne, un seul animal ou une seule chose ; il est au pluriel quand il en désigne plusieurs.",
            examples: [
              { label: "Nom propre", sentence: "Mowgli, Bagheera, l'Inde, Kipling" },
              { label: "Nom commun", sentence: "un gamin, la panthère, un pays, un écrivain" },
              { label: "Genre", sentence: "un éléphant (masculin), une fillette (féminin)" },
              { label: "Nombre", sentence: "un louveteau / des louveteaux, une fougère / des fougères" },
            ],
            tip: "Si tu peux mettre « un », « une » ou « des » devant un mot, c'est un nom commun !",
            quickCheck: {
              question: "Comment reconnaît-on un nom propre ?",
              options: [
                "Il désigne un être ou un lieu particulier et porte une majuscule",
                "Il désigne toujours plusieurs choses",
                "Il est placé devant le déterminant",
              ],
              correctOption: "Il désigne un être ou un lieu particulier et porte une majuscule",
            },
            songTitle: "Le chant des noms",
            songLyrics:
              "Un nom propre a toujours une majuscule,\nMowgli, Bagheera, l'Inde et ses îles.\nUn nom commun nomme sans préciser,\nUn gamin, une panthère, un pays enchanté.\nMasculin ou féminin, singulier ou pluriel,\nLe nom change d'habit selon le déterminant !",
            activities: [
              {
                title: "Nom propre ou nom commun ?",
                prompt: "Dans « un gamin », le mot « gamin » est un :",
                options: ["Nom commun", "Nom propre", "Déterminant"],
                correctOption: "Nom commun",
                explanation:
                  "« gamin » désigne une personne de façon générale, sans majuscule : c'est un nom commun.",
              },
              {
                title: "Genre et nombre",
                prompt: "Quel est le genre et le nombre de « des chasseurs » ?",
                options: ["Masculin pluriel", "Féminin pluriel", "Masculin singulier"],
                correctOption: "Masculin pluriel",
                explanation:
                  "On dit « un chasseur » (masculin) et « des » annonce plusieurs chasseurs : masculin pluriel.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est un nom propre ?",
                options: ["la panthère", "Bagheera", "un pays"],
                correctOption: "Bagheera",
                sentenceComplete: "Bagheera est un nom propre : il désigne un animal précis et porte une majuscule.",
                explanationSteps: [
                  "Un nom propre désigne une personne, un animal ou un lieu particulier.",
                  "Il commence toujours par une majuscule.",
                ],
                tip: "Les noms de personnes, d'animaux célèbres et de lieux prennent une majuscule.",
              },
            ],
          },
          {
            number: 2,
            slug: "ce2-grammaire-02-determinant",
            title: "Le déterminant",
            objective:
              "Reconnaître les différentes familles de déterminants placés devant le nom.",
            rule: "Un déterminant détermine le genre et le nombre du nom. Il est toujours placé avant ce nom. Il existe plusieurs familles de déterminants : les articles définis (le, la, l', les) et indéfinis (un, une, des) ; les déterminants démonstratifs (ce, cet, cette, ces) qui montrent ; les déterminants possessifs (mon, ma, mes, ton, ta, tes, son, sa, ses, notre, votre, leur...) qui disent à qui cela appartient ; les déterminants interrogatifs ou exclamatifs (quel, quelle, quels, quelles) ; les déterminants indéfinis (chaque, plusieurs, quelques, aucun...) ; les déterminants numéraux (deux, trois, dix...).",
            examples: [
              { label: "Articles", sentence: "le tigre, la forêt, l'ami, une araignée, des fruits" },
              { label: "Démonstratifs", sentence: "ce dessin, cet homme, cette rivière, ces branches" },
              { label: "Possessifs", sentence: "mon album, ma carte, ses livres, leurs conseils" },
              { label: "Interrogatifs", sentence: "Quel conseil ? Quelle piste ? Quelles nouvelles ?" },
            ],
            tip: "Le déterminant marche toujours juste devant le nom qu'il annonce !",
            quickCheck: {
              question: "Dans « cette rivière », quel est le déterminant ?",
              options: ["cette", "rivière"],
              correctOption: "cette",
            },
            activities: [
              {
                title: "Reconnaître un déterminant possessif",
                prompt: "Dans « mon album », quel déterminant indique à qui appartient l'album ?",
                options: ["mon", "album", "aucun"],
                correctOption: "mon",
                explanation:
                  "« mon » est un déterminant possessif : il dit que l'album est à moi.",
              },
              {
                title: "Déterminant interrogatif",
                prompt: "Dans « Quelle piste prendre ? », quel mot est un déterminant interrogatif ?",
                options: ["Quelle", "piste", "prendre"],
                correctOption: "Quelle",
                explanation:
                  "« Quelle » accompagne le nom « piste » et sert à poser une question.",
              },
            ],
            exercises: [
              {
                question: "Quels sont les déterminants dans « Les flammes éclairent la barque. » ?",
                options: ["Les et la", "flammes et barque", "éclairent"],
                correctOption: "Les et la",
                sentenceComplete: "Les (devant flammes) et la (devant barque) sont des déterminants.",
                explanationSteps: [
                  "Le déterminant est toujours placé devant un nom.",
                  "« Les » annonce « flammes » et « la » annonce « barque ».",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "ce2-grammaire-03-adjectif",
            title: "L'adjectif qualificatif",
            objective:
              "Repérer l'adjectif et l'accorder en genre et en nombre avec le nom.",
            rule: "Les adjectifs qualificatifs précisent les qualités (ou les défauts, l'aspect, etc.) de la personne, de l'animal ou de la chose désignée par le nom. Un adjectif se rapporte toujours à un nom, parfois éloigné de lui. L'adjectif s'accorde en genre et en nombre avec le nom qu'il accompagne : au masculin singulier il n'a pas de marque, au féminin singulier il prend un -e, au masculin pluriel un -s, au féminin pluriel -es.",
            examples: [
              { label: "Dans le groupe nominal", sentence: "un habile artisan italien" },
              { label: "Adjectif éloigné du nom", sentence: "Trois étranges personnages accompagnent la petite fille résolue." },
              { label: "Accord", sentence: "une fillette hardie, un cyclone brutal, des aventures palpitantes, des animaux turbulents" },
            ],
            tip: "Pose la question « Comment est... ? » : la réponse donne souvent l'adjectif qualificatif !",
            quickCheck: {
              question: "Avec quel mot l'adjectif s'accorde-t-il ?",
              options: [
                "Avec le nom auquel il se rapporte",
                "Avec le verbe de la phrase",
                "Avec le déterminant",
              ],
              correctOption: "Avec le nom auquel il se rapporte",
            },
            activities: [
              {
                title: "Trouver l'adjectif",
                prompt: "Dans « un pantin métallique », quel est l'adjectif qualificatif ?",
                options: ["pantin", "métallique", "un"],
                correctOption: "métallique",
                explanation: "Comment est le pantin ? Il est métallique : « métallique » est l'adjectif.",
              },
              {
                title: "Accorder l'adjectif",
                prompt: "Complète correctement : « des animaux turbul... »",
                options: ["turbulents", "turbulent", "turbulentes"],
                correctOption: "turbulents",
                explanation:
                  "« animaux » est masculin pluriel : l'adjectif prend la marque du masculin pluriel, -s.",
              },
            ],
            exercises: [
              {
                question: "Quel adjectif s'accorde correctement avec « une fillette » ?",
                options: ["hardie", "hardi", "hardis"],
                correctOption: "hardie",
                sentenceComplete: "une fillette hardie.",
                explanationSteps: [
                  "« fillette » est un nom féminin singulier.",
                  "L'adjectif s'accorde en genre et en nombre : on ajoute un -e.",
                ],
                tip: "Cherche d'abord le genre et le nombre du nom avant d'écrire l'adjectif.",
              },
            ],
          },
          {
            number: 4,
            slug: "ce2-grammaire-04-verbe",
            title: "Le verbe",
            objective:
              "Identifier le verbe, comprendre qu'il se conjugue et repérer les auxiliaires.",
            rule: "Un verbe est un mot qui exprime en général une action : obscurcir, rentrer, soulever... Le verbe être est un verbe d'état. Les verbes se conjuguent : ils se transforment selon le mode, le temps et la personne de conjugaison. Pour certains temps, appelés temps composés, les verbes ont besoin d'un auxiliaire : être ou avoir.",
            examples: [
              { label: "Verbes d'action", sentence: "Des nuages obscurcissent le ciel. Le vieil oncle rentre les bêtes à l'étable." },
              { label: "Verbe d'état", sentence: "Le chien Coco est nerveux." },
              { label: "Temps composé", sentence: "La tempête a duré plusieurs heures." },
              { label: "Groupe-verbe", sentence: "Dorothée [partageait] les jeux du petit chien. Le cyclone [n'a pas brisé] la maison." },
            ],
            tip: "Encadre la phrase par « ne... pas » : le verbe se trouve entre les deux petits mots !",
            quickCheck: {
              question: "Quels sont les deux auxiliaires de conjugaison ?",
              options: ["être et avoir", "être et faire", "avoir et aller"],
              correctOption: "être et avoir",
            },
            activities: [
              {
                title: "Trouver le verbe",
                prompt: "Dans « Dorothée partageait les jeux du petit chien. », quel est le verbe ?",
                options: ["Dorothée", "partageait", "jeux"],
                correctOption: "partageait",
                explanation: "Que faisait Dorothée ? Elle partageait : « partageait » est le verbe.",
              },
              {
                title: "Repérer le verbe dans la négation",
                prompt: "Dans « Son oncle et sa tante ne riaient jamais. », où se trouve le verbe ?",
                options: ["oncle", "riaient", "jamais"],
                correctOption: "riaient",
                explanation:
                  "Le verbe est encadré par les mots de négation « ne... jamais » : c'est « riaient ».",
              },
            ],
            exercises: [
              {
                question: "Quel est le groupe-verbe dans « Le cyclone n'a pas brisé la maison. » ?",
                options: ["n'a pas brisé", "cyclone", "la maison"],
                correctOption: "n'a pas brisé",
                sentenceComplete: "Le cyclone [n'a pas brisé] la maison.",
                explanationSteps: [
                  "Le verbe est conjugué au passé composé avec l'auxiliaire avoir.",
                  "À la forme négative, les petits mots « ne... pas » font partie du groupe-verbe.",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "ce2-grammaire-05-pronom",
            title: "Le pronom",
            objective:
              "Comprendre que le pronom remplace un nom pour éviter les répétitions.",
            rule: "Pour éviter de répéter un nom, on peut le remplacer par un pronom. Les pronoms personnels sujets sont : je, tu, il, elle, nous, vous, ils, elles. Les pronoms personnels compléments d'objet direct sont : me, te, le, la, l', nous, vous, les. On rencontre aussi d'autres pronoms comme « on » et « se ».",
            examples: [
              { label: "Pronom sujet", sentence: "La Cigale veut emprunter quelques provisions à la Fourmi. Elle propose de la rembourser après l'hiver." },
              { label: "Pronom COD", sentence: "Le Renard salue le Corbeau, puis il le flatte." },
              { label: "Pronom « on »", sentence: "Les élèves entrent en classe : on s'installe en silence." },
            ],
            tip: "Le pronom remplace un nom : il évite de le répéter dans la phrase suivante !",
            quickCheck: {
              question: "Dans « Elle propose de la rembourser », quel pronom remplace « la Fourmi » ?",
              options: ["la", "Elle", "propose"],
              correctOption: "la",
            },
            activities: [
              {
                title: "Remplacer par un pronom",
                prompt: "Par quel pronom peut-on remplacer « le Corbeau » dans « Le Renard salue le Corbeau » ?",
                options: ["le", "il", "lui"],
                correctOption: "le",
                explanation:
                  "« le Corbeau » est complément d'objet direct : on le remplace par « le », placé devant le verbe.",
              },
              {
                title: "Que remplace le pronom ?",
                prompt: "Dans « Elle propose de la rembourser », que remplace le pronom « Elle » ?",
                options: ["La Cigale", "La Fourmi", "l'hiver"],
                correctOption: "La Cigale",
                explanation: "« Elle » est le sujet du verbe : il remplace « La Cigale ».",
              },
            ],
            exercises: [
              {
                question: "Quel pronom personnel peut être sujet ?",
                options: ["nous", "les", "l'"],
                correctOption: "nous",
                sentenceComplete: "Nous remplaçons un nom sujet placé devant le verbe.",
                explanationSteps: [
                  "Les pronoms sujets sont : je, tu, il, elle, nous, vous, ils, elles.",
                  "« les » et « l' » sont des pronoms compléments d'objet direct.",
                ],
              },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Les fonctions des groupes de mots",
        description:
          "Le groupe-verbe, le groupe-sujet, le complément d'objet direct et les compléments circonstanciels.",
        lessons: [
          {
            number: 1,
            slug: "ce2-grammaire-06-groupe-verbe",
            title: "Le groupe-verbe",
            objective:
              "Identifier le groupe-verbe et savoir ce qu'il faut inclure dedans.",
            rule: "Le groupe-verbe est le groupe de mots le plus important de la phrase : il traduit l'action. On le reconnaît parce qu'il peut se conjuguer. Dans le groupe-verbe, on doit inclure : le verbe conjugué (avec son auxiliaire être ou avoir) et les petits mots de négation ne... pas, ne... plus, ne... jamais...",
            examples: [
              { label: "Un mot", sentence: "Dans son atelier, Geppetto [sculpte] un pantin de bois." },
              { label: "Avec auxiliaire", sentence: "Le carabinier [a attrapé] le pantin par le nez." },
              { label: "Avec négation", sentence: "Pinocchio [n'écoute pas] le sage grillon." },
            ],
            tip: "On cherche toujours le groupe-verbe en premier dans la phrase !",
            quickCheck: {
              question: "Que doit-on inclure dans le groupe-verbe ?",
              options: [
                "Le verbe conjugué, son auxiliaire et les mots de négation",
                "Le déterminant et le nom",
                "Les adjectifs qualificatifs",
              ],
              correctOption: "Le verbe conjugué, son auxiliaire et les mots de négation",
            },
            activities: [
              {
                title: "Trouver le groupe-verbe",
                prompt:
                  "Dans « Le pantin insolent soulève la perruque du sculpteur. », quel est le groupe-verbe ?",
                options: ["Le pantin insolent", "soulève", "la perruque"],
                correctOption: "soulève",
                explanation: "Le verbe « soulève » traduit l'action : c'est le groupe-verbe.",
              },
              {
                title: "Groupe-verbe avec négation",
                prompt:
                  "Dans « Pinocchio n'écoute pas le sage grillon. », quel est le groupe-verbe ?",
                options: ["n'écoute pas", "le sage grillon", "Pinocchio"],
                correctOption: "n'écoute pas",
                explanation:
                  "Les mots de négation « ne... pas » entourent le verbe : ils font partie du groupe-verbe.",
              },
            ],
            exercises: [
              {
                question: "Quel est le groupe-verbe dans « Le carabinier a attrapé le pantin par le nez. » ?",
                options: ["a attrapé", "Le carabinier", "le pantin"],
                correctOption: "a attrapé",
                sentenceComplete: "Le carabinier [a attrapé] le pantin par le nez.",
                explanationSteps: [
                  "Un groupe-verbe peut comprendre plusieurs mots.",
                  "Ici, il est formé de l'auxiliaire « a » et du participe passé « attrapé ».",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "ce2-grammaire-07-groupe-sujet",
            title: "Le groupe-sujet",
            objective:
              "Trouver le groupe-sujet grâce à la question « Qui est-ce qui... ? ».",
            rule: "Le groupe-sujet est le groupe de mots qui fait l'action du verbe. On le trouve en posant la question : « Qui est-ce qui + verbe ? ». Quand un groupe-sujet contient plusieurs mots, le sujet grammatical est le mot le plus important de ce groupe. Le groupe-sujet n'est pas toujours placé juste devant le groupe-verbe ; il peut aussi se trouver derrière : on l'appelle alors un sujet inversé.",
            examples: [
              { label: "Groupe-sujet", sentence: "Le petit pantin aperçoit un théâtre de marionnettes." },
              { label: "Sujet grammatical", sentence: "Toutes les marionnettes du théâtre saluent Pinocchio. → sujet grammatical : marionnettes" },
              { label: "Sujet inversé", sentence: "Comment trouves-tu cette histoire ?" },
            ],
            tip: "Cherche d'abord le groupe-verbe, puis demande « Qui est-ce qui... ? ».",
            quickCheck: {
              question: "Quel est le sujet grammatical dans « Toutes les marionnettes du théâtre saluent Pinocchio. » ?",
              options: ["marionnettes", "théâtre", "Pinocchio"],
              correctOption: "marionnettes",
            },
            activities: [
              {
                title: "Trouver le groupe-sujet",
                prompt: "Qui est-ce qui salue Pinocchio dans « Toutes les marionnettes du théâtre saluent Pinocchio. » ?",
                options: ["Toutes les marionnettes du théâtre", "Pinocchio", "le théâtre"],
                correctOption: "Toutes les marionnettes du théâtre",
                explanation:
                  "Tout le groupe « Toutes les marionnettes du théâtre » fait l'action de saluer.",
              },
              {
                title: "Repérer un sujet inversé",
                prompt: "Dans « Comment trouves-tu cette histoire ? », quel est le groupe-sujet ?",
                options: ["tu", "cette histoire", "Comment"],
                correctOption: "tu",
                explanation:
                  "Le sujet « tu » est placé derrière le verbe « trouves » : c'est un sujet inversé.",
              },
            ],
            exercises: [
              {
                question: "Quel est le groupe-sujet dans « Le montreur de marionnettes lui donne cinq pièces d'or. » ?",
                options: ["Le montreur de marionnettes", "cinq pièces d'or", "lui"],
                correctOption: "Le montreur de marionnettes",
                sentenceComplete: "Le montreur de marionnettes lui donne cinq pièces d'or.",
                explanationSteps: [
                  "Le verbe est « donne ».",
                  "On pose la question : qui est-ce qui donne ? Le montreur de marionnettes.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "ce2-grammaire-08-cod",
            title: "Le complément d'objet direct",
            objective:
              "Reconnaître le COD en posant la question « qui ? » ou « quoi ? ».",
            rule: "Le complément d'objet direct (c.o.d.) est le groupe de mots qui complète le groupe-verbe. On le trouve en posant la question « qui ? » ou « quoi ? » après le groupe-verbe et le groupe-sujet. Il est constitué soit d'un groupe nominal placé derrière le groupe-verbe, soit d'un pronom (le, la, l', les, nous, vous...) placé devant le verbe conjugué. Derrière le verbe être, il n'y a jamais de complément d'objet direct.",
            examples: [
              { label: "quoi ?", sentence: "Sur son chemin, il rencontre un chat et un renard. → il rencontre quoi ?" },
              { label: "Groupe nominal", sentence: "Le Chat et le Renard entraînent Pinocchio au pays des Nigauds." },
              { label: "Pronom", sentence: "Le Chat et le Renard l'entraînent au pays des Nigauds." },
              { label: "Avec être", sentence: "Mangefeu est le marionnettiste. (pas de COD)" },
            ],
            tip: "Sujet + Verbe + « qui ? / quoi ? » = COD !",
            quickCheck: {
              question: "Quelles questions permettent de trouver le COD ?",
              options: ["qui ? ou quoi ?", "où ? ou quand ?", "comment ? ou pourquoi ?"],
              correctOption: "qui ? ou quoi ?",
            },
            activities: [
              {
                title: "Identifier le COD",
                prompt: "Dans « Pinocchio écoute les conseils des compères. », quel est le COD ?",
                options: ["Pinocchio", "les conseils des compères", "écoute"],
                correctOption: "les conseils des compères",
                explanation: "Pinocchio écoute quoi ? Les conseils des compères.",
              },
              {
                title: "COD ou pronom ?",
                prompt: "Dans « Le Chat et le Renard l'entraînent au pays des Nigauds. », quel mot remplace le COD ?",
                options: ["l'", "Renard", "au pays"],
                correctOption: "l'",
                explanation:
                  "Le pronom « l' » placé devant le verbe remplace « Pinocchio » : il est COD.",
              },
            ],
            exercises: [
              {
                question: "Dans « Pinocchio écoute les conseils des compères. », quel est le COD ?",
                options: ["Pinocchio", "les conseils des compères", "écoute"],
                correctOption: "les conseils des compères",
                sentenceComplete: "Pinocchio écoute quoi ? → les conseils des compères.",
                explanationSteps: [
                  "Le groupe-sujet est « Pinocchio », le groupe-verbe est « écoute ».",
                  "On pose la question : écoute quoi ? Les conseils des compères.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "ce2-grammaire-09-complements-circonstanciels",
            title: "Les compléments circonstanciels",
            objective:
              "Repérer les compléments circonstanciels de lieu, de temps et de manière.",
            rule: "Les compléments circonstanciels sont les groupes de mots qui précisent les circonstances de l'action. On les cherche quand on a trouvé le groupe-verbe, le groupe-sujet et le complément d'objet direct. On pose alors les questions : « où ? » (complément circonstanciel de lieu), « quand ? » (complément circonstanciel de temps), « comment ? » (complément circonstanciel de manière).",
            examples: [
              { label: "Lieu (où ?)", sentence: "Dans le champ des miracles, le pantin rêve." },
              { label: "Temps (quand ?)", sentence: "Au crépuscule, le pantin rêve." },
              { label: "Manière (comment ?)", sentence: "Le pantin rêve soigneusement." },
            ],
            tip: "Après le sujet et le verbe, pose « où ? quand ? comment ? » pour trouver les circonstances.",
            quickCheck: {
              question: "Quel complément circonstanciel répond à la question « quand ? » ?",
              options: ["Le complément circonstanciel de temps", "Le complément circonstanciel de lieu", "Le complément circonstanciel de manière"],
              correctOption: "Le complément circonstanciel de temps",
            },
            activities: [
              {
                title: "Type de complément",
                prompt: "Dans « Au crépuscule, le pantin rêve. », que précise « Au crépuscule » ?",
                options: ["Le temps (quand ?)", "Le lieu (où ?)", "La manière (comment ?)"],
                correctOption: "Le temps (quand ?)",
                explanation: "« Au crépuscule » répond à la question « quand ? » : c'est un complément circonstanciel de temps.",
              },
              {
                title: "Repérer le complément",
                prompt: "Dans « Le pantin rêve soigneusement ses pièces d'or. », quel mot est un complément circonstanciel de manière ?",
                options: ["soigneusement", "pantin", "pièces"],
                correctOption: "soigneusement",
                explanation: "« soigneusement » répond à la question « comment ? » : c'est un complément circonstanciel de manière.",
              },
            ],
            exercises: [
              {
                question: "Dans « Dans le champ des miracles, le pantin rêve soigneusement. », quels sont les compléments circonstanciels ?",
                options: ["Dans le champ des miracles et soigneusement", "le pantin et rêve", "des miracles seulement"],
                correctOption: "Dans le champ des miracles et soigneusement",
                sentenceComplete: "Dans le champ des miracles (lieu), le pantin rêve soigneusement (manière).",
                explanationSteps: [
                  "Le groupe-sujet est « le pantin », le groupe-verbe est « rêve ».",
                  "« Dans le champ des miracles » répond à « où ? » et « soigneusement » à « comment ? ».",
                ],
              },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "La phrase",
        description:
          "Les formes et les types de phrases, la ponctuation, le dialogue et la fin de ligne.",
        lessons: [
          {
            number: 1,
            slug: "ce2-grammaire-10-formes-phrases",
            title: "Les formes de phrases",
            objective:
              "Distinguer la forme affirmative et la forme négative d'une phrase.",
            rule: "Une phrase est à la forme négative quand le verbe conjugué est entouré par deux petits mots invariables (ne... pas, ne... plus, ne... jamais, etc.). Ces mots sont appelés adverbes de négation. Une phrase est à la forme affirmative si le verbe conjugué n'est pas entouré par deux petits mots invariables.",
            examples: [
              { label: "Forme affirmative", sentence: "La chèvre tire sur la corde." },
              { label: "Forme négative", sentence: "La chèvre ne tire pas sur la corde." },
              { label: "Forme affirmative", sentence: "Blanquette regarde toujours vers la montagne." },
              { label: "Forme négative", sentence: "Blanquette ne regarde jamais vers la montagne." },
            ],
            tip: "Deux petits mots autour du verbe (ne... pas, ne... jamais, ne... plus) = forme négative !",
            quickCheck: {
              question: "Comment reconnaît-on une phrase à la forme négative ?",
              options: [
                "Le verbe est entouré de deux petits mots comme ne... pas",
                "La phrase se termine par un point d'interrogation",
                "La phrase commence par une majuscule",
              ],
              correctOption: "Le verbe est entouré de deux petits mots comme ne... pas",
            },
            activities: [
              {
                title: "Reconnaître la forme",
                prompt: "« Monsieur Seguin n'avait pas de chance avec ses chèvres. » est à la forme :",
                options: ["Négative", "Affirmative"],
                correctOption: "Négative",
                explanation: "Le verbe « avait » est entouré par « ne... pas » : la phrase est négative.",
              },
              {
                title: "Transformer la phrase",
                prompt: "Comment mettre « À l'aube, la chèvre lutte encore contre le loup. » à la forme négative ?",
                options: [
                  "À l'aube, la chèvre ne lutte plus contre le loup.",
                  "À l'aube, la chèvre lutte plus contre le loup.",
                  "À l'aube, la chèvre ne lutte encore contre le loup.",
                ],
                correctOption: "À l'aube, la chèvre ne lutte plus contre le loup.",
                explanation: "« encore » devient « ne... plus » à la forme négative.",
              },
            ],
            exercises: [
              {
                question: "Quelle phrase est à la forme négative ?",
                options: [
                  "Ses chèvres ne restaient jamais longtemps dans leur enclos.",
                  "Blanquette semblait une chèvre docile.",
                  "La chèvre tire sur la corde.",
                ],
                correctOption: "Ses chèvres ne restaient jamais longtemps dans leur enclos.",
                sentenceComplete: "Ses chèvres ne restaient jamais longtemps dans leur enclos.",
                explanationSteps: [
                  "Le verbe conjugué est « restaient ».",
                  "Il est entouré par les deux mots de négation « ne... jamais ».",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "ce2-grammaire-11-ponctuation",
            title: "La ponctuation",
            objective:
              "Connaître le rôle du point, du point d'interrogation, du point d'exclamation, des points de suspension et de la virgule.",
            rule: "Les signes de ponctuation placés correctement permettent de comprendre les nuances d'une phrase ou d'un texte. Le point, le point d'interrogation, le point d'exclamation et les points de suspension se placent en fin de phrase : ils marquent la fin d'une phrase, une question, une émotion forte ou un ordre, un suspens. La virgule se place à l'intérieur de la phrase : elle sépare les différents groupes de la phrase pour la rendre plus agréable à lire.",
            examples: [
              { label: "Le point", sentence: "Il marque la fin d'une phrase." },
              { label: "Point d'interrogation", sentence: "Ça vous gratouille ou ça vous chatouille ?" },
              { label: "Point d'exclamation", sentence: "Attention !" },
              { label: "Points de suspension", sentence: "Souvent après le dîner, je sens que ça me gratouille..." },
              { label: "La virgule", sentence: "Docteur, souvent après le dîner, je sens que ça me gratouille." },
            ],
            tip: "Chaque phrase commence par une majuscule et se termine par un point (., ?, ! ou ...).",
            quickCheck: {
              question: "Quel signe marque une question ?",
              options: ["Le point d'interrogation", "La virgule", "Le point d'exclamation"],
              correctOption: "Le point d'interrogation",
            },
            activities: [
              {
                title: "Choisir le bon signe",
                prompt: "Quel signe met-on à la fin de « Ça vous gratouille ou ça vous chatouille » ?",
                options: ["?", "!", "..."],
                correctOption: "?",
                explanation: "La phrase pose une question : elle se termine par un point d'interrogation.",
              },
              {
                title: "Rôle de la virgule",
                prompt: "À quoi sert la virgule dans une phrase ?",
                options: [
                  "Elle sépare les différents groupes de la phrase",
                  "Elle marque la fin de la phrase",
                  "Elle remplace la majuscule",
                ],
                correctOption: "Elle sépare les différents groupes de la phrase",
                explanation: "La virgule marque une courte pause à l'intérieur de la phrase.",
              },
            ],
            exercises: [
              {
                question: "Quel signe exprime la joie, la peur ou un ordre ?",
                options: ["Le point d'exclamation", "Le point", "Les points de suspension"],
                correctOption: "Le point d'exclamation",
                sentenceComplete: "Attention ! au loup !",
                explanationSteps: [
                  "Le point d'exclamation s'utilise en fin de phrase.",
                  "Il exprime une émotion forte ou un ordre.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "ce2-grammaire-12-ponctuation-dialogue",
            title: "La ponctuation du dialogue",
            objective:
              "Utiliser les deux-points, les guillemets et le tiret dans un dialogue.",
            rule: "Dans un dialogue, les deux-points sont placés avant les paroles rapportées. Les guillemets encadrent les paroles d'un dialogue : ils s'ouvrent au début et se ferment à la fin. Le tiret marque le changement d'interlocuteur quand un autre personnage se met à parler.",
            examples: [
              { label: "Deux-points", sentence: "Le Lion se réveilla enfin et demanda en bâillant :" },
              { label: "Guillemets", sentence: "« Comment m'avez-vous sorti de là ? »" },
              { label: "Tiret", sentence: "– Poursuivons notre voyage ! dit Dorothée." },
            ],
            tip: "On ouvre les guillemets au début du dialogue et on les ferme à la toute fin !",
            quickCheck: {
              question: "Quel signe marque le changement d'interlocuteur ?",
              options: ["Le tiret (–)", "La virgule (,)", "Le point (.)"],
              correctOption: "Le tiret (–)",
            },
            activities: [
              {
                title: "Reconnaître les signes",
                prompt: "Quels signes encadrent les paroles d'un dialogue ?",
                options: ["Les guillemets « »", "Les parenthèses ( )", "Les deux-points :"],
                correctOption: "Les guillemets « »",
                explanation: "Les guillemets s'ouvrent avant la première parole et se ferment après la dernière.",
              },
              {
                title: "Placer les deux-points",
                prompt: "Où placer les deux-points dans « Le Lion demanda en bâillant » ?",
                options: [
                  "Après « bâillant »",
                  "Après « Lion »",
                  "Après « demanda »",
                ],
                correctOption: "Après « bâillant »",
                explanation: "Les deux-points sont placés juste avant les paroles rapportées.",
              },
            ],
            exercises: [
              {
                question: "Dans un dialogue, à quoi sert le tiret ?",
                options: [
                  "Il indique qu'un autre personnage prend la parole",
                  "Il ferme le dialogue",
                  "Il remplace le point final",
                ],
                correctOption: "Il indique qu'un autre personnage prend la parole",
                sentenceComplete: "– Poursuivons notre voyage ! dit Dorothée.",
                explanationSteps: [
                  "Le tiret se place au début de la réplique.",
                  "Il montre que l'interlocuteur change.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "ce2-grammaire-13-types-phrases",
            title: "Les types de phrases",
            objective:
              "Distinguer les quatre types de phrases : déclarative, interrogative, impérative, exclamative.",
            rule: "On classe les phrases en quatre types selon la nuance à exprimer : la phrase déclarative déclare, énonce, décrit (elle se termine par un point) ; la phrase interrogative pose une question (elle se termine par un point d'interrogation) ; la phrase impérative donne un ordre ou un conseil (elle se termine par un point) ; la phrase exclamative s'exclame, parle avec force (elle se termine par un point d'exclamation).",
            examples: [
              { label: "Déclarative", sentence: "Tu as dessiné un pantin." },
              { label: "Interrogative", sentence: "As-tu dessiné un pantin ?" },
              { label: "Impérative", sentence: "Dessine-moi un pantin." },
              { label: "Exclamative", sentence: "Comme tu dessines bien !" },
            ],
            tip: "Regarde le signe de ponctuation à la fin et ce que la phrase veut dire !",
            quickCheck: {
              question: "Quel type de phrase donne un ordre ou un conseil ?",
              options: ["La phrase impérative", "La phrase déclarative", "La phrase interrogative"],
              correctOption: "La phrase impérative",
            },
            activities: [
              {
                title: "Reconnaître le type",
                prompt: "« As-tu dessiné un pantin ? » est une phrase :",
                options: ["Interrogative", "Déclarative", "Impérative"],
                correctOption: "Interrogative",
                explanation: "Elle pose une question et se termine par un point d'interrogation.",
              },
              {
                title: "Reconnaître le type",
                prompt: "« Comme tu dessines bien ! » est une phrase :",
                options: ["Exclamative", "Interrogative", "Impérative"],
                correctOption: "Exclamative",
                explanation: "Elle exprime une émotion forte et se termine par un point d'exclamation.",
              },
            ],
            exercises: [
              {
                question: "Quel est le type de la phrase « Dessine-moi un pantin. » ?",
                options: ["Impérative", "Déclarative", "Exclamative"],
                correctOption: "Impérative",
                sentenceComplete: "Dessine-moi un pantin.",
                explanationSteps: [
                  "La phrase donne un ordre : « dessine » est un verbe à l'impératif.",
                  "Une phrase qui donne un ordre ou un conseil est une phrase impérative.",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "ce2-grammaire-14-fin-de-ligne",
            title: "En fin de ligne",
            objective:
              "Savoir où couper un mot en fin de ligne et où placer la ponctuation.",
            rule: "En fin de ligne, les mots peuvent être coupés entre deux syllabes ou entre deux consonnes doubles. La coupure est marquée par un trait d'union en fin de ligne ; on n'en met pas au début de la ligne suivante. On ne coupe pas : les mots d'une seule syllabe, les noms propres et les noms de famille. La ponctuation de points ou de virgules ne doit jamais apparaître en début de ligne. On ne laisse jamais une apostrophe seule en fin de ligne.",
            examples: [
              { label: "Entre syllabes", sentence: "un menuisier → un menu- / sier" },
              { label: "Consonnes doubles", sentence: "une marionnette → une marion- / nette" },
              { label: "À ne pas couper", sentence: "le nez, un chat, l'Italie, Gepetto, Collodi" },
              { label: "Ponctuation", sentence: "Quelle naïveté ! → Quelle naïve- / té ! (et non Quelle naïveté / !)" },
            ],
            tip: "Tape dans tes mains pour trouver les syllabes, puis coupe entre deux syllabes !",
            quickCheck: {
              question: "Où peut-on couper le mot « marionnette » ?",
              options: ["marion- / nette", "marionn- / ette", "ma- / rionnette"],
              correctOption: "marion- / nette",
            },
            activities: [
              {
                title: "Couper un mot",
                prompt: "Quelle coupure est correcte pour « charpentier » ?",
                options: ["charpen- / tier", "charpent- / ier", "ch- / arpentier"],
                correctOption: "charpen- / tier",
                explanation: "On coupe entre deux syllabes : char / pen / tier.",
              },
              {
                title: "Peut-on couper ?",
                prompt: "Quel mot ne peut pas être coupé en fin de ligne ?",
                options: ["chat", "marionnette", "menuisier"],
                correctOption: "chat",
                explanation: "On ne coupe jamais un mot d'une seule syllabe.",
              },
            ],
            exercises: [
              {
                question: "Quelle coupure de « village » est correcte ?",
                options: ["vil- / lage", "vill- / age", "v- / illage"],
                correctOption: "vil- / lage",
                sentenceComplete: "un vil- / lage (coupure entre les deux consonnes doubles).",
                explanationSteps: [
                  "« village » contient deux consonnes doubles : l et l.",
                  "On coupe entre ces deux consonnes : vil- / lage.",
                ],
                tip: "On ne met jamais le trait d'union au début de la ligne suivante.",
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. ORTHOGRAPHE — 2 chapitres, 24 leçons (Manuel CE2 pp. 38–55)
  // =========================================================================
  {
    slug: "orthographe",
    name: "Orthographe",
    description: "Écris les mots et les accords sans faire d'erreur.",
    accentColor: "#6D28D9",
    softBgColor: "#F5F3FF",
    imageAsset: "assets/images/subjects/spelling.png",
    position: 2,
    chapters: [
      {
        number: 1,
        title: "Orthographe lexicale",
        description:
          "L'écriture des mots : pluriels, féminins, sons et terminaisons.",
        lessons: [
          {
            number: 1,
            slug: "ce2-ortho-01-pluriel-noms",
            title: "Le pluriel des noms",
            objective:
              "Connaître les règles générales et particulières du pluriel des noms.",
            rule: "En général, les noms au pluriel prennent un -s : les moutons, les chiens, les nuages. Les noms terminés par -s, -x ou -z ne changent pas au pluriel : un pays → des pays, une croix → des croix. Les noms terminés par -eau ou -au prennent un -x : un anneau → des anneaux, un traîneau → des traîneaux. Les noms terminés par -al prennent aussi un -x : un animal → des animaux, un cheval → des chevaux. Les noms terminés par -ou prennent un -s, sauf bijou, caillou, chou, genou, hibou, joujou et pou qui prennent un -x.",
            examples: [
              { label: "Règle générale (-s)", sentence: "les moutons, les chiens, les nuages" },
              { label: "-s, -x, -z invariables", sentence: "un pays → des pays, une croix → des croix" },
              { label: "-eau et -au → -x", sentence: "un anneau → des anneaux, un traîneau → des traîneaux" },
              { label: "-al → -x", sentence: "un animal → des animaux, un cheval → des chevaux" },
              { label: "-ou → -s (sauf 7 mots)", sentence: "un verrou → des verrous, un caillou → des cailloux" },
            ],
            tip: "Presque tous les noms prennent un -s au pluriel : attention aux -eau, -au, -al et aux 7 noms en -ou qui prennent un -x !",
            quickCheck: {
              question: "Comment s'écrit « un caillou » au pluriel ?",
              options: ["des cailloux", "des caillous", "des caillus"],
              correctOption: "des cailloux",
            },
            songTitle: "Le chant du pluriel",
            songLyrics:
              "Au pluriel, un petit -s vient se poser,\nSur les moutons, les chiens et les nuages légers.\nMais les mots en -eau, en -au, en -al,\nPrennent un -x, c'est normal !\nEt les sept amoureux du -x :\nBijou, caillou, chou, genou, hibou, joujou, pou !",
            activities: [
              {
                title: "Mettre au pluriel",
                prompt: "Quel est le pluriel de « un animal » ?",
                options: ["des animaux", "des animals", "des animaus"],
                correctOption: "des animaux",
                explanation:
                  "Les noms terminés par -al prennent un -x au pluriel : des animaux.",
              },
              {
                title: "Le bon pluriel",
                prompt: "Quel est le pluriel de « un bijou » ?",
                options: ["des bijoux", "des bijous", "des bijoues"],
                correctOption: "des bijoux",
                explanation:
                  "« bijou » fait partie des 7 noms en -ou qui prennent un -x : des bijoux.",
              },
            ],
            exercises: [
              {
                question: "Quel est le pluriel de « un cheval » ?",
                options: ["des chevaux", "des chevals", "des chevales"],
                correctOption: "des chevaux",
                sentenceComplete: "un cheval → des chevaux",
                explanationSteps: [
                  "« cheval » se termine par -al.",
                  "Les noms en -al prennent un -x au pluriel : des chevaux.",
                ],
                tip: "Retiens les sept noms en -ou qui prennent un -x : bijou, caillou, chou, genou, hibou, joujou, pou.",
              },
            ],
          },
          {
            number: 2,
            slug: "ce2-ortho-02-feminin-adjectifs",
            title: "Le féminin des adjectifs",
            objective:
              "Écrire les adjectifs au féminin en appliquant les règles d'orthographe.",
            rule: "Un adjectif s'accorde toujours en genre et en nombre avec le nom auquel il se rapporte. Au masculin, il s'écrit comme dans le dictionnaire. Au féminin, en général, il prend un -e : habile → habile, maigre → maigre. Les adjectifs terminés par -er deviennent -ère (cher → chère, fier → fière, léger → légère), ceux terminés par -eux deviennent -euse (dangereux → dangereuse). Ceux terminés par -et, -el ou -en doublent leur consonne finale avant le -e : muet → muette, cruel → cruelle, quotidien → quotidienne.",
            examples: [
              { label: "+ e", sentence: "habile → habile, magnifique → magnifique, maigre → maigre" },
              { label: "-er → -ère", sentence: "cher → chère, fier → fière, léger → légère" },
              { label: "-eux → -euse", sentence: "dangereux → dangereuse, merveilleux → merveilleuse, paresseux → paresseuse" },
              { label: "-et, -el, -en → consonne doublée", sentence: "muet → muette, net → nette, violet → violette, cruel → cruelle, quotidien → quotidienne" },
            ],
            tip: "Au féminin, l'adjectif prend un -e ; parfois la consonne finale double (-ette, -elle, -enne) !",
            quickCheck: {
              question: "Quel est le féminin de l'adjectif « dangereux » ?",
              options: ["dangereuse", "dangereuxe", "dangereux"],
              correctOption: "dangereuse",
            },
            activities: [
              {
                title: "Féminin en -ère",
                prompt: "Quel est le féminin de « léger » ?",
                options: ["légère", "légeuse", "léger"],
                correctOption: "légère",
                explanation: "Les adjectifs terminés par -er deviennent -ère au féminin.",
              },
              {
                title: "Féminin en -elle",
                prompt: "Quel est le féminin de « cruel » ?",
                options: ["cruelle", "cruele", "crueleuse"],
                correctOption: "cruelle",
                explanation:
                  "Les adjectifs en -el doublent la consonne finale avant le -e : cruelle.",
              },
            ],
            exercises: [
              {
                question: "Quel est le féminin de l'adjectif « muet » ?",
                options: ["muette", "muete", "muet"],
                correctOption: "muette",
                sentenceComplete: "une fille muette",
                explanationSteps: [
                  "L'adjectif « muet » se termine par -et.",
                  "On double la consonne finale avant le -e : muette.",
                ],
                tip: "Cherche d'abord le féminin oral, puis demande-toi si la consonne double.",
              },
            ],
          },
          {
            number: 3,
            slug: "ce2-ortho-03-son-s",
            title: "Le son [s]",
            objective:
              "Connaître les différentes écritures du son [s] et choisir la bonne.",
            rule: "Le son [s] peut s'écrire de plusieurs façons : avec la lettre -s- placée entre une voyelle et une consonne (bonsoir, une dépense, une histoire) ; avec -ss- entre deux voyelles (une assiette, la maîtresse, la vaisselle) ; avec -c- devant e, i ou y (une recette, un récit, des cymbales) ; avec -sc- (un escabeau, observer, une descente) ; avec -x- dans quelques mots (dix, six, soixante) ou -t- dans « attention ».",
            examples: [
              { label: "-s-", sentence: "bonsoir, une dépense, une histoire" },
              { label: "-ss-", sentence: "une assiette, la maîtresse, la vaisselle" },
              { label: "-c-", sentence: "une recette, un récit, des cymbales" },
              { label: "-sc-", sentence: "un escabeau, observer, une descente" },
              { label: "-x- / -t-", sentence: "dix, six, soixante, attention" },
            ],
            tip: "Entre deux voyelles, c'est souvent -ss- qui produit le son [s] !",
            quickCheck: {
              question: "Quelle lettre donne le son [s] devant e, i ou y ?",
              options: ["La lettre c", "La lettre g", "La lettre z"],
              correctOption: "La lettre c",
            },
            activities: [
              {
                title: "Repérer l'écriture du son [s]",
                prompt: "Dans « une assiette », comment écrit-on le son [s] ?",
                options: ["-ss-", "-s-", "-c-"],
                correctOption: "-ss-",
                explanation: "Le son [s] est placé entre deux voyelles : on écrit deux s.",
              },
              {
                title: "La lettre c",
                prompt: "Dans « un récit », quelle lettre fait le son [s] ?",
                options: ["c", "s", "t"],
                correctOption: "c",
                explanation: "Devant i, la lettre c se prononce [s].",
              },
            ],
            exercises: [
              {
                question: "Comment écrit-on le son [s] dans « la maîtresse » ?",
                options: ["-ss-", "-s-", "-sc-"],
                correctOption: "-ss-",
                sentenceComplete: "la maîtresse",
                explanationSteps: [
                  "Le son [s] se trouve entre deux voyelles.",
                  "Entre deux voyelles, on écrit -ss- pour faire le son [s].",
                ],
                tip: "Entre deux voyelles : -ss- pour [s], -s- pour [z] !",
              },
            ],
          },
          {
            number: 4,
            slug: "ce2-ortho-04-son-an",
            title: "Le son [ɑ̃]",
            objective:
              "Écrire le son [ɑ̃] avec an, am, en, em ou aon selon le contexte.",
            rule: "Le son [ɑ̃] s'écrit le plus souvent -an- ou -en- devant une consonne : un banc, le chant, une dent, le vent, décembre. Devant les lettres b ou p, il s'écrit avec un m : -am- ou -em- (un camp, un champ, du jambon, un exemple, le printemps). Quelques mots prennent -aon- : un faon, un paon, un taon.",
            examples: [
              { label: "-an-", sentence: "un banc, le chant, du sang, le flanc, le marchand" },
              { label: "-en-", sentence: "une dent, le vent, une tente, gentil, l'enveloppe" },
              { label: "-am- devant b ou p", sentence: "un camp, du jambon, un champ, ramper, gambader" },
              { label: "-em- devant b ou p", sentence: "le printemps, un exemple, apprendre, décembre, novembre" },
              { label: "-aon-", sentence: "un faon, un paon, un taon" },
            ],
            tip: "Devant b ou p, la lettre n se change en m : un camp, un exemple !",
            quickCheck: {
              question: "Comment s'écrit le son [ɑ̃] devant b ou p ?",
              options: ["am ou em", "an ou en", "aon"],
              correctOption: "am ou em",
            },
            activities: [
              {
                title: "Choisir am ou an",
                prompt: "Dans « un jambon », comment s'écrit le son [ɑ̃] ?",
                options: ["-am-", "-an-", "-em-"],
                correctOption: "-am-",
                explanation: "Devant b, le son [ɑ̃] s'écrit -am- : jambon.",
              },
              {
                title: "Choisir en ou an",
                prompt: "Dans « le vent », comment s'écrit le son [ɑ̃] ?",
                options: ["-en-", "-an-", "-am-"],
                correctOption: "-en-",
                explanation: "Ici, le son [ɑ̃] s'écrit -en- devant une consonne.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["un exemple", "un exanple", "un exemplle"],
                correctOption: "un exemple",
                sentenceComplete: "un exemple",
                explanationSteps: [
                  "Devant p, le son [ɑ̃] s'écrit -em-.",
                  "On écrit donc « un exemple ».",
                ],
                tip: "La lettre m remplace toujours le n devant b ou p.",
              },
            ],
          },
          {
            number: 5,
            slug: "ce2-ortho-05-son-in",
            title: "Le son [ɛ̃]",
            objective:
              "Connaître les écritures du son [ɛ̃] : in, ain, ein, en, un, im, ym.",
            rule: "Le son [ɛ̃] s'écrit de plusieurs façons : -in- (le chemin, la fin, un dessin, le voisin), -ain- (du pain, le train, un refrain), -ein- (une ceinture, plein), -en- dans quelques mots comme « un examen, un gardien », -un- (brun, du parfum, emprunter). Devant b ou p, on écrit -im- (simple, impossible, grimper) ou -ym- (le thym, la symphonie). On trouve -aim- dans « j'ai faim » et « un daim ».",
            examples: [
              { label: "-in", sentence: "le chemin, un dessin, le voisin, le pin" },
              { label: "-ain", sentence: "du pain, le train, un refrain, en vain" },
              { label: "-ein", sentence: "une ceinture, plein, le teint" },
              { label: "-en", sentence: "un examen, un gardien, un musicien" },
              { label: "-im / -ym", sentence: "simple, un timbre, le thym, la symphonie" },
              { label: "-un / -aim", sentence: "brun, du parfum, j'ai faim, un daim" },
            ],
            tip: "Devant b ou p, le son [ɛ̃] s'écrit avec un m : simple, impossible !",
            quickCheck: {
              question: "Comment s'écrit le son [ɛ̃] dans « impossible » ?",
              options: ["-im-", "-in-", "-ain-"],
              correctOption: "-im-",
            },
            activities: [
              {
                title: "Le son [ɛ̃] en -ain",
                prompt: "Dans « du pain », comment s'écrit le son [ɛ̃] ?",
                options: ["-ain-", "-in-", "-ein-"],
                correctOption: "-ain-",
                explanation: "« pain » s'écrit avec -ain-.",
              },
              {
                title: "Le son [ɛ̃] en -ein",
                prompt: "Dans « une ceinture », comment s'écrit le son [ɛ̃] ?",
                options: ["-ein-", "-ain-", "-in-"],
                correctOption: "-ein-",
                explanation: "« ceinture » s'écrit avec -ein-.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["simple", "sinple", "sainple"],
                correctOption: "simple",
                sentenceComplete: "simple",
                explanationSteps: [
                  "Devant p, le son [ɛ̃] s'écrit -im-.",
                  "On écrit donc « simple ».",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "ce2-ortho-06-son-g",
            title: "Le son [g]",
            objective:
              "Écrire le son [g] avec g ou gu selon la lettre qui suit.",
            rule: "Le son [g] s'écrit avec la lettre g devant les consonnes (une grappe, la garderie, une règle, aigu) et devant a, o ou u (un gobelet, une gomme, le goûter). Devant e et i, il faut écrire gu : une bague, un catalogue, guérir, un guidon, la langue, se déguiser, une figue, une guêpe.",
            examples: [
              { label: "g + consonne", sentence: "une grappe, la garderie, une règle, aigu" },
              { label: "g + a, o, u", sentence: "un gobelet, une gomme, le goûter" },
              { label: "gu + e, i", sentence: "une bague, un guidon, la langue, une guêpe" },
            ],
            tip: "Devant e et i, le son [g] a besoin d'un u : une bague, un guidon !",
            quickCheck: {
              question: "Comment écrit-on le son [g] devant e et i ?",
              options: ["gu", "g", "ge"],
              correctOption: "gu",
            },
            activities: [
              {
                title: "Le rôle du u",
                prompt: "Dans « une bague », pourquoi y a-t-il un u après le g ?",
                options: [
                  "Pour garder le son [g] devant e",
                  "Pour faire le son [ʒ]",
                  "Parce que le mot est au pluriel",
                ],
                correctOption: "Pour garder le son [g] devant e",
                explanation:
                  "Sans le u, « g » devant e se prononcerait [ʒ]. Le u permet de garder le son [g].",
              },
              {
                title: "Bien orthographier",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["un guidon", "un gidon", "un guidion"],
                correctOption: "un guidon",
                explanation: "Devant i, on écrit -gu- pour faire le son [g].",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["une guêpe", "une gêpe", "une guêppe"],
                correctOption: "une guêpe",
                sentenceComplete: "une guêpe",
                explanationSteps: [
                  "Le son [g] devant e s'écrit -gu-.",
                  "On écrit donc « une guêpe ».",
                ],
              },
            ],
          },
          {
            number: 7,
            slug: "ce2-ortho-07-son-j",
            title: "Le son [ʒ]",
            objective:
              "Écrire le son [ʒ] avec g, ge ou j selon la lettre qui suit.",
            rule: "Le son [ʒ] s'écrit avec la lettre g devant e, i ou y : gentil, fragile, une bougie, un plongeoir, une horloge, la neige, un gyrophare. Devant a, o ou u, il faut écrire ge : nous bougeons, une orangeade, un pigeon, il voyageait. On l'écrit avec la lettre j dans de nombreux mots : le jardin, jaune, jeune, le journal, du jus, un objet, un pyjama, une jupe.",
            examples: [
              { label: "g + e, i, y", sentence: "gentil, une bougie, fragile, une horloge, un gyrophare" },
              { label: "ge + a, o, u", sentence: "nous bougeons, une orangeade, un pigeon, il voyageait" },
              { label: "j", sentence: "le jardin, du jus, un objet, un pyjama, une jupe" },
            ],
            tip: "Devant e, i et y, c'est la lettre g ; devant a, o et u, c'est ge ou j !",
            quickCheck: {
              question: "Quelle lettre fait le son [ʒ] dans « le jardin » et « du jus » ?",
              options: ["j", "g", "ge"],
              correctOption: "j",
            },
            activities: [
              {
                title: "La lettre g",
                prompt: "Dans « une bougie », quelle lettre fait le son [ʒ] ?",
                options: ["g", "j", "ge"],
                correctOption: "g",
                explanation: "Devant i, la lettre g se prononce [ʒ].",
              },
              {
                title: "Le groupe ge",
                prompt: "Dans « nous bougeons », comment fait-on le son [ʒ] ?",
                options: ["ge", "g", "j"],
                correctOption: "ge",
                explanation: "Devant o, il faut écrire -ge- pour faire le son [ʒ].",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["un pigeon", "un pijon", "un pizon"],
                correctOption: "un pigeon",
                sentenceComplete: "un pigeon",
                explanationSteps: [
                  "Devant o, le son [ʒ] s'écrit -ge-.",
                  "On écrit donc « un pigeon ».",
                ],
              },
            ],
          },
          {
            number: 8,
            slug: "ce2-ortho-08-s-ou-ss",
            title: "-s- ou -ss-",
            objective:
              "Distinguer le son [s] du son [z] selon que l'on écrit s ou ss entre deux voyelles.",
            rule: "Entre une voyelle et une consonne, la lettre -s- forme le son [s] : bonsoir, une dépense, une histoire, observer. Entre deux voyelles, la lettre -s- forme le son [z] : un casier, des ciseaux, une noisette, un arrosoir, le paysage. Pour former le son [s] entre deux voyelles, il faut écrire -ss- : une assiette, la maîtresse, la vaisselle, un message, essayer.",
            examples: [
              { label: "-s- = [s]", sentence: "bonsoir, une dépense, une histoire" },
              { label: "-s- = [z]", sentence: "un casier, des ciseaux, une noisette, le paysage" },
              { label: "-ss- = [s]", sentence: "une assiette, la maîtresse, un message, essayer" },
            ],
            tip: "Une seule s entre deux voyelles chante [z] ; deux s chantent [s] !",
            quickCheck: {
              question: "Dans « une noisette », comment se prononce la lettre s ?",
              options: ["[z]", "[s]", "Elle ne se prononce pas"],
              correctOption: "[z]",
            },
            activities: [
              {
                title: "Choisir s ou ss",
                prompt: "Complète correctement : « une ...iette »",
                options: ["une assiette", "une asiette", "une assiete"],
                correctOption: "une assiette",
                explanation:
                  "Entre deux voyelles, on écrit -ss- pour entendre le son [s].",
              },
              {
                title: "Le son [z]",
                prompt: "Dans « le paysage », comment se prononce la lettre s ?",
                options: ["[z]", "[s]"],
                correctOption: "[z]",
                explanation: "Le -s- est placé entre deux voyelles : il se prononce [z].",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["des ciseaux", "des cisseaux", "des cizeaux"],
                correctOption: "des ciseaux",
                sentenceComplete: "des ciseaux",
                explanationSteps: [
                  "Entre deux voyelles, -s- se prononce [z].",
                  "« ciseaux » s'écrit donc avec un seul s.",
                ],
              },
            ],
          },
          {
            number: 9,
            slug: "ce2-ortho-09-c-ou-cedille",
            title: "c ou ç",
            objective:
              "Choisir entre c et ç pour écrire le son [s] ou [k].",
            rule: "Devant e, i et y, la lettre c se prononce [s] : un bracelet, une recette, un récit, des cymbales, l'électricien. Devant a, o et u, la lettre c se prononce [k] : un concert, le commerce, la France. Pour former le son [s] devant a, o ou u, il faut ajouter une cédille sous le c : une façade, une façon, un soupçon, nous annonçons, un commerçant, une remplaçante.",
            examples: [
              { label: "c = [s] devant e, i, y", sentence: "une recette, un récit, des cymbales" },
              { label: "c = [k] devant a, o, u", sentence: "un concert, le commerce, la France" },
              { label: "ç = [s] devant a, o, u", sentence: "une façade, un soupçon, nous annonçons, un commerçant" },
            ],
            tip: "La cédille ne s'écrit jamais devant e ou i : elle sert à faire [s] devant a, o, u !",
            quickCheck: {
              question: "Pourquoi met-on une cédille sous le c de « commerçant » ?",
              options: [
                "Pour faire le son [s] devant a",
                "Pour faire le son [k] devant a",
                "Parce que le mot est au pluriel",
              ],
              correctOption: "Pour faire le son [s] devant a",
            },
            activities: [
              {
                title: "Le c devant o",
                prompt: "Complète : « nous annon...ons »",
                options: ["nous annonçons", "nous annoncons", "nous anonçons"],
                correctOption: "nous annonçons",
                explanation: "Devant o, il faut une cédille pour faire le son [s].",
              },
              {
                title: "Le c devant a",
                prompt: "Complète : « une fa...ade »",
                options: ["une façade", "une facade", "une façadde"],
                correctOption: "une façade",
                explanation: "Le c est devant a : pour faire [s], on ajoute une cédille.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["un commerçant", "un commercant", "un comerçant"],
                correctOption: "un commerçant",
                sentenceComplete: "un commerçant",
                explanationSteps: [
                  "Le c est placé devant a.",
                  "Pour faire le son [s], il prend une cédille : commerçant.",
                ],
              },
            ],
          },          {
            number: 10,
            slug: "ce2-ortho-10-noms-en-a",
            title: "Les noms terminés en [a]",
            objective:
              "Orthographier les noms terminés par le son [a] : -a, -as, -at, -ac.",
            rule: "Les noms terminés par le son [a] s'écrivent le plus souvent avec -a : un agenda, le cinéma, un gala, du mimosa, un opéra, un panda. D'autres s'écrivent -as (le bas, le bras, un compas, un matelas, un pas, un repas, un tas), -at (un chat, le chocolat, un plat, un rat, l'odorat, du nougat) ou -ac (le tabac, un estomac).",
            examples: [
              { label: "-a", sentence: "un agenda, le cinéma, du mimosa, un panda" },
              { label: "-as", sentence: "le bas, un compas, un matelas, un repas" },
              { label: "-at", sentence: "un chat, le chocolat, un plat, du nougat" },
              { label: "-ac", sentence: "le tabac, un estomac" },
            ],
            tip: "Le son [a] à la fin d'un nom s'écrit le plus souvent avec un simple -a !",
            quickCheck: {
              question: "Comment se termine « un chat » ?",
              options: ["-at", "-a", "-as"],
              correctOption: "-at",
            },
            activities: [
              {
                title: "Reconnaître la terminaison",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["le chocolat", "le chocola", "le chocolas"],
                correctOption: "le chocolat",
                explanation: "« chocolat » se termine par -at.",
              },
              {
                title: "Le son [a] en -a",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["un panda", "un pandat", "un pandas"],
                correctOption: "un panda",
                explanation: "Le plus souvent, le son [a] final d'un nom s'écrit -a.",
              },
            ],
            exercises: [
              {
                question: "Quel nom s'écrit avec -as ?",
                options: ["un repas", "un chat", "un panda"],
                correctOption: "un repas",
                sentenceComplete: "un repas",
                explanationSteps: [
                  "« repas » fait partie des noms terminés par -as.",
                  "Il ne change pas au pluriel : des repas.",
                ],
              },
            ],
          },
          {
            number: 11,
            slug: "ce2-ortho-11-noms-en-eur",
            title: "Les noms terminés en [œr]",
            objective:
              "Orthographier les noms terminés par le son [œr] en -eur ou -ceur.",
            rule: "Les noms masculins terminés par le son [œr] s'écrivent en -eur : un auteur, un balayeur, le bonheur, un coiffeur, un professeur, un travailleur, un voyageur. Les noms féminins s'écrivent aussi en -eur : la couleur, la douceur, une erreur, la fleur, la fraîcheur, la hauteur, une odeur. Attention aux exceptions : le beurre et un heurt prennent un -e, tandis que l'heure et la demeure s'écrivent en -eur. Les noms en -ceur s'écrivent avec un c : le cœur, le chœur, ma sœur.",
            examples: [
              { label: "Masculins en -eur", sentence: "un auteur, un coiffeur, un professeur, un voyageur" },
              { label: "Féminins en -eur", sentence: "la couleur, une erreur, la fleur, une odeur" },
              { label: "Exceptions", sentence: "le beurre, un heurt, l'heure, la demeure" },
              { label: "Noms en -ceur", sentence: "le cœur, le chœur, ma sœur" },
            ],
            tip: "La plupart des noms en [œr] s'écrivent -eur, qu'ils soient masculins ou féminins !",
            quickCheck: {
              question: "Quel nom s'écrit avec -ceur ?",
              options: ["le cœur", "la fleur", "la douceur"],
              correctOption: "le cœur",
            },
            activities: [
              {
                title: "Féminin en -eur",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["la fraîcheur", "la fraîcheure", "la fraicheurre"],
                correctOption: "la fraîcheur",
                explanation: "Les noms féminins en [œr] s'écrivent -eur : la fraîcheur.",
              },
              {
                title: "Masculin en -eur",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["un professeur", "un professeure", "un profesceur"],
                correctOption: "un professeur",
                explanation: "« professeur » se termine par -eur.",
              },
            ],
            exercises: [
              {
                question: "Quel nom s'écrit avec -ceur ?",
                options: ["ma sœur", "la fleur", "la hauteur"],
                correctOption: "ma sœur",
                sentenceComplete: "ma sœur",
                explanationSteps: [
                  "La plupart des noms en [œr] s'écrivent -eur.",
                  "« sœur » fait partie des noms en -ceur avec « cœur » et « chœur ».",
                ],
              },
            ],
          },
          {
            number: 12,
            slug: "ce2-ortho-12-noms-en-e",
            title: "Les noms terminés en [e]",
            objective:
              "Reconnaître les différentes terminaisons du son [e] dans les noms.",
            rule: "Les noms terminés par le son [e] s'écrivent de différentes façons : -et (un béret, un billet, un chalet, un œillet, un poulet, un porcelet, un valet), -ai ou -ais (un balai, un essai, un geai, l'engrais, un marais), -ey (un poney, le volley), -êt (la forêt), -ait (le lait, un portrait, un trait), -aix (la paix). Les noms féminins en [e] s'écrivent souvent -aie : la baie, une craie, une monnaie, une plaie, la raie, une oliveraie, une roseraie.",
            examples: [
              { label: "-et", sentence: "un béret, un billet, un chalet, un poulet, un valet" },
              { label: "-ai / -ais", sentence: "un balai, un essai, un geai, l'engrais, un marais" },
              { label: "-ey / -êt / -ait / -aix", sentence: "un poney, la forêt, le lait, un portrait, la paix" },
              { label: "-aie", sentence: "la baie, une craie, une monnaie, une plaie, la raie" },
            ],
            tip: "Il n'y a pas de règle unique pour le son [e] à la fin d'un nom : observe les lettres et retiens les mots !",
            quickCheck: {
              question: "Comment s'écrit « la ... » (forêt) ?",
              options: ["la forêt", "la foret", "la foraie"],
              correctOption: "la forêt",
            },
            activities: [
              {
                title: "Le son [e] en -aie",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["une craie", "une crai", "une craye"],
                correctOption: "une craie",
                explanation: "Les noms féminins en [e] s'écrivent souvent -aie : une craie.",
              },
              {
                title: "Le son [e] en -ey",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["un poney", "un ponei", "un ponet"],
                correctOption: "un poney",
                explanation: "« poney » se termine par -ey.",
              },
            ],
            exercises: [
              {
                question: "Quel nom s'écrit avec -et ?",
                options: ["un poulet", "un balai", "un poney"],
                correctOption: "un poulet",
                sentenceComplete: "un poulet",
                explanationSteps: [
                  "« poulet » fait partie des noms en -et.",
                  "« balai » s'écrit -ai et « poney » -ey.",
                ],
              },
            ],
          },
          {
            number: 13,
            slug: "ce2-ortho-13-noms-en-wa",
            title: "Les noms terminés en [wa]",
            objective:
              "Orthographier les noms terminés par le son [wa] : oi, ois, oix, oit, oigt.",
            rule: "Les noms terminés par le son [wa] s'écrivent le plus souvent -oi (un emploi, la foi, la joie, la loi, une oie, la paroi, une proie, un roi, de la soie, la voie, le tournoi), parfois -ois (un anchois, du bois, un chamois, une fois, un mois, un pois, un Gaulois, un villageois), -oix (le choix, la croix, la noix, la voix), -oit (un endroit, un exploit, le toit), -oigt (le doigt) ou -oids (le poids). Le mot « le froid » s'écrit avec -oid.",
            examples: [
              { label: "-oi", sentence: "un emploi, la joie, une oie, un roi, la voie" },
              { label: "-ois", sentence: "du bois, une fois, un mois, un pois" },
              { label: "-oix", sentence: "le choix, la croix, la noix, la voix" },
              { label: "-oit / -oigt / -oids", sentence: "un endroit, le toit, le doigt, le poids, le froid" },
            ],
            tip: "Le son [wa] s'écrit souvent -oi ; retiens les mots qui prennent une lettre en plus (x, s, t, g, d).",
            quickCheck: {
              question: "Comment s'écrit « le ... » (choix) ?",
              options: ["le choix", "le choi", "le choua"],
              correctOption: "le choix",
            },
            activities: [
              {
                title: "Le son [wa] en -ois",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["du bois", "du boi", "du boix"],
                correctOption: "du bois",
                explanation: "« bois » se termine par -ois.",
              },
              {
                title: "Le son [wa] en -oigt",
                prompt: "Quel mot s'écrit avec -oigt ?",
                options: ["le doigt", "le toit", "le choix"],
                correctOption: "le doigt",
                explanation: "« doigt » s'écrit avec un g muet : -oigt.",
              },
            ],
            exercises: [
              {
                question: "Quel nom s'écrit avec -oix ?",
                options: ["la voix", "la voie", "la joie"],
                correctOption: "la voix",
                sentenceComplete: "la voix",
                explanationSteps: [
                  "« voix » désigne un son produit par la bouche.",
                  "Il se termine par -oix, alors que « voie » s'écrit -oie.",
                ],
              },
            ],
          },
          {
            number: 14,
            slug: "ce2-ortho-14-noms-en-i",
            title: "Les noms terminés en [i]",
            objective:
              "Orthographier les noms terminés par le son [i] selon leur terminaison.",
            rule: "Les noms masculins terminés par le son [i] s'écrivent -i (un abri, un cri, un ennemi, un oubli, un pli, un rôti, le souci), -is (un avis, le fouillis, le logis, un permis, un radis, un rubis, un tapis), -it (l'appétit, un bandit, un biscuit, du bruit, l'esprit, un habit, un lit), -id (un nid), -il (un fusil, du persil, un outil), -ix (le prix) ou -iz (du riz). Quelques noms masculins s'écrivent -ie : un incendie, le parapluie. Les noms féminins s'écrivent le plus souvent -ie : une librairie, la pâtisserie, la pharmacie, une sonnerie. Exceptions : la brebis, la fourmi, la nuit, la perdrix, la souris.",
            examples: [
              { label: "-i", sentence: "un abri, un cri, un oubli, le souci" },
              { label: "-is", sentence: "un avis, un permis, un radis, un tapis" },
              { label: "-it / -id", sentence: "un lit, un habit, du bruit, un nid" },
              { label: "-il / -ix / -iz", sentence: "un outil, du persil, le prix, du riz" },
              { label: "-ie (féminins)", sentence: "une librairie, la pharmacie, une sonnerie" },
              { label: "Exceptions", sentence: "la brebis, la fourmi, la nuit, la perdrix, la souris" },
            ],
            tip: "Les noms féminins en [i] s'écrivent souvent -ie, mais retiens les exceptions comme « la souris » ou « la brebis » !",
            quickCheck: {
              question: "Comment s'écrit le nom féminin « la ... » (souris) ?",
              options: ["la souris", "la souri", "la sourri"],
              correctOption: "la souris",
            },
            activities: [
              {
                title: "Reconnaître la terminaison",
                prompt: "Dans « un avis », comment se termine le mot ?",
                options: ["-is", "-i", "-it"],
                correctOption: "-is",
                explanation: "« avis » se termine par -is.",
              },
              {
                title: "Masculin en -i",
                prompt: "Quel nom est masculin et s'écrit avec -i ?",
                options: ["un abri", "une souris", "la fourmi"],
                correctOption: "un abri",
                explanation: "« un abri » est masculin et se termine par -i.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["la fourmi", "la fourie", "la fourmie"],
                correctOption: "la fourmi",
                sentenceComplete: "la fourmi",
                explanationSteps: [
                  "« fourmi » fait partie des exceptions de noms féminins en [i].",
                  "Il s'écrit avec -mi, comme « la souris » s'écrit -is.",
                ],
              },
            ],
          },
          {
            number: 15,
            slug: "ce2-ortho-15-noms-en-u",
            title: "Les noms terminés en [u]",
            objective:
              "Orthographier les noms terminés par le son [u] en -ou, -oue et leurs exceptions.",
            rule: "Les noms masculins terminés par le son [u] s'écrivent le plus souvent -ou : un bijou, un caillou, un clou, le cou, le coucou, le genou, le hibou, un kangourou, un pou, un trou, un verrou. Exceptions : -oup (le coup, le loup), -ous (le rendez-vous), -out (un bout, le coût, un égout, le goût), -oux (un époux, le houx). Les noms féminins s'écrivent -oue : la boue, la joue, la proue, la roue. Exception : la toux.",
            examples: [
              { label: "-ou", sentence: "un bijou, un clou, le cou, un trou, un verrou" },
              { label: "-oup", sentence: "le coup, le loup" },
              { label: "-ous", sentence: "le rendez-vous" },
              { label: "-out", sentence: "un bout, le coût, un égout, le goût" },
              { label: "-oux", sentence: "un époux, le houx" },
              { label: "-oue (féminins)", sentence: "la boue, la joue, la proue, la roue ; exception : la toux" },
            ],
            tip: "Les noms féminins en [u] prennent presque toujours -oue !",
            quickCheck: {
              question: "Comment s'écrit le nom féminin « la ... » (roue) ?",
              options: ["la roue", "la rou", "la roux"],
              correctOption: "la roue",
            },
            activities: [
              {
                title: "Le son [u] en -out",
                prompt: "Quel nom masculin s'écrit avec -out ?",
                options: ["un bout", "un trou", "un loup"],
                correctOption: "un bout",
                explanation: "« bout » s'écrit avec -out.",
              },
              {
                title: "Le son [u] en -oue",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["la joue", "la jou", "la joux"],
                correctOption: "la joue",
                explanation: "Les noms féminins en [u] prennent -oue : la joue.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["le rendez-vous", "le rende-vous", "le rendez vou"],
                correctOption: "le rendez-vous",
                sentenceComplete: "le rendez-vous",
                explanationSteps: [
                  "« rendez-vous » se termine par le son [u].",
                  "C'est une exception : il s'écrit avec -ous.",
                ],
              },
            ],
          },
          {
            number: 16,
            slug: "ce2-ortho-16-noms-en-ail",
            title: "Les noms terminés en -ail, -eil, -euil, -ouil",
            objective:
              "Distinguer les noms masculins en -il et les noms féminins en -ille.",
            rule: "Les noms masculins terminés par le son [aj] s'écrivent -ail (un détail, un portail, un rail, un travail, un vitrail), ceux terminés par [ɛj] s'écrivent -eil (un appareil, un conseil, un orteil, un réveil, le sommeil), ceux terminés par [œj] s'écrivent -euil (le chevreuil, le seuil, l'écureuil) et ceux terminés par [uj] s'écrivent -ouil (le fenouil). Les noms féminins correspondants s'écrivent -aille (une bataille, une écaille, une médaille, une muraille, la paille), -eille (une bouteille, une corbeille, une groseille, une merveille, une oreille), -euille (la feuille) et -ouille (la citrouille, la gargouille, la grenouille, une nouille). Exceptions : le portefeuille, le chèvrefeuille, l'œil, l'accueil, l'orgueil.",
            examples: [
              { label: "-ail / -aille", sentence: "un détail, un travail / une bataille, une médaille, la paille" },
              { label: "-eil / -eille", sentence: "un conseil, le sommeil / une bouteille, une oreille" },
              { label: "-euil / -euille", sentence: "le chevreuil, un écureuil / la feuille" },
              { label: "-ouil / -ouille", sentence: "le fenouil / la grenouille, une nouille" },
              { label: "Exceptions", sentence: "le portefeuille, le chèvrefeuille, l'œil, l'accueil, l'orgueil" },
            ],
            tip: "Masculin = -il, féminin = -ille : un conseil / une bouteille !",
            quickCheck: {
              question: "Comment s'écrit le nom féminin « une ... » (oreille) ?",
              options: ["une oreille", "une oreil", "une oreile"],
              correctOption: "une oreille",
            },
            activities: [
              {
                title: "Masculin en -ail",
                prompt: "Quel nom est masculin et s'écrit -ail ?",
                options: ["un travail", "une bataille", "une paille"],
                correctOption: "un travail",
                explanation: "Les noms masculins en [aj] s'écrivent -ail.",
              },
              {
                title: "Féminin en -ouille",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["la grenouille", "la grenouil", "la grenouile"],
                correctOption: "la grenouille",
                explanation: "« grenouille » est féminin et s'écrit -ouille.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["un portefeuille", "un portefeille", "un portefeuil"],
                correctOption: "un portefeuille",
                sentenceComplete: "un portefeuille",
                explanationSteps: [
                  "« portefeuille » est une exception : il s'écrit -euille.",
                  "On écrit donc « un portefeuille ».",
                ],
              },
            ],
          },
          {
            number: 17,
            slug: "ce2-ortho-17-noms-en-s-x",
            title: "Les noms terminés par -s ou -x au singulier",
            objective:
              "Reconnaître les noms qui se terminent déjà par -s ou -x au singulier.",
            rule: "Certains noms se terminent par -s ou -x dès le singulier ; ils ne changent pas au pluriel. On trouve par exemple : un colis, un engrais, un palais, le succès, un concours, une fois, un parcours, un taudis, le corps, un héros, un pays, le temps, un cours, le jus, un puits, du velours, un discours, un logis, le repos, le verglas, un choix, du houx, un prix, une noix, un creux, une toux, une croix, la paix, une voix.",
            examples: [
              { label: "Noms en -s", sentence: "un colis, un palais, le succès, le corps, un pays, un puits, le jus" },
              { label: "Noms en -x", sentence: "un choix, du houx, un prix, une noix, un creux, une toux, la paix, une voix" },
              { label: "Au pluriel", sentence: "des colis, des pays, des choix, des voix (rien ne change)" },
            ],
            tip: "Ces noms gardent le même -s ou -x au pluriel : un pays / des pays !",
            quickCheck: {
              question: "Quel nom se termine par -x au singulier ?",
              options: ["un prix", "un colis", "le temps"],
              correctOption: "un prix",
            },
            activities: [
              {
                title: "Former le pluriel",
                prompt: "Complète le pluriel : « un pays → des ... »",
                options: ["des pays", "des payss", "des payx"],
                correctOption: "des pays",
                explanation: "« pays » se termine déjà par -s : il ne change pas au pluriel.",
              },
              {
                title: "Bien orthographier",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["le corps", "le corp", "le corpes"],
                correctOption: "le corps",
                explanation: "« corps » se termine par -s au singulier.",
              },
            ],
            exercises: [
              {
                question: "Quel nom s'écrit avec -s au singulier ?",
                options: ["le temps", "un prix", "la voix"],
                correctOption: "le temps",
                sentenceComplete: "le temps",
                explanationSteps: [
                  "« temps » se termine par -s au singulier.",
                  "C'est pour cela qu'il ne change pas au pluriel : des temps.",
                ],
              },
            ],
          },
          {
            number: 18,
            slug: "ce2-ortho-18-accents",
            title: "Les accents",
            objective:
              "Connaître les quatre accents et savoir dans quels mots les utiliser.",
            rule: "Un accent est un signe écrit au-dessus d'une voyelle pour modifier la prononciation ou le sens d'un mot. L'accent aigu (´) s'écrit uniquement sur le e : du café, l'été, un téléphone, du thé. L'accent grave (`) s'écrit sur a, e, u : une crème, un théâtre, jusqu'à, une règle. L'accent circonflexe (^) s'écrit sur a, e, i, o, u : une enquête, un traîneau, la forêt, une côte, une croûte. Le tréma (¨) s'écrit sur e, i, u : Noël, du maïs, aiguë.",
            examples: [
              { label: "Accent aigu", sentence: "du café, l'été, un téléphone, du thé" },
              { label: "Accent grave", sentence: "une crème, un théâtre, jusqu'à, une règle" },
              { label: "Accent circonflexe", sentence: "une enquête, un traîneau, la forêt, une côte, une croûte" },
              { label: "Tréma", sentence: "Noël, du maïs, aiguë" },
            ],
            tip: "L'accent aigu ne se met que sur le e ; l'accent grave peut se mettre sur a, e et u !",
            quickCheck: {
              question: "Sur quelle voyelle peut-on trouver l'accent aigu ?",
              options: ["Le e uniquement", "Le a, le e et le u", "Toutes les voyelles"],
              correctOption: "Le e uniquement",
            },
            activities: [
              {
                title: "Reconnaître l'accent",
                prompt: "Quel mot s'écrit avec un accent aigu ?",
                options: ["l'été", "une crème", "la forêt"],
                correctOption: "l'été",
                explanation: "L'accent aigu se met sur le e : l'été.",
              },
              {
                title: "Bien placer l'accent",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["un théâtre", "un theatre", "un théatre"],
                correctOption: "un théâtre",
                explanation: "Il faut un accent circonflexe sur le a de « théâtre ».",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["du maïs", "du mais", "du maîs"],
                correctOption: "du maïs",
                sentenceComplete: "du maïs",
                explanationSteps: [
                  "Le tréma se met sur le i pour qu'il soit prononcé séparément du a.",
                  "On écrit donc « du maïs ».",
                ],
              },
            ],
          },
          {
            number: 19,
            slug: "ce2-ortho-19-mots-invariables",
            title: "Les mots invariables",
            objective:
              "Reconnaître et écrire correctement les mots invariables courants.",
            rule: "Les mots invariables s'écrivent toujours de la même façon, quels que soient le genre, le nombre ou le temps de la phrase. Beaucoup de petits mots sont invariables : hier, d'abord, là, tard, tôt, aujourd'hui, pendant, là-bas, quand, demain, puis, voilà, bientôt, comment, alors, avant, ici, aussitôt, pourquoi, après, ensuite, voici, autrefois, combien, encore, mais, presque, tellement, comme, enfin, mieux, aussi, moins, puisque, toujours, très, dans, autant, parce que, trop, dedans, autour, parfois, rien, vers, dehors, jamais, parmi, sans, déjà, jusqu'à, partout, sinon, avec, soudain, vraiment, beaucoup, depuis, peut-être, sous, bien, derrière, plus, souvent, dessous, loin, plusieurs, sur.",
            examples: [
              { label: "Mots en -ment", sentence: "tellement, vraiment, comment, souvent" },
              { label: "Mots composés", sentence: "aujourd'hui, là-bas, peut-être, aussitôt" },
              { label: "Prépositions", sentence: "dans, avant, après, sous, sur, avec, vers, sans" },
              { label: "Attention aux homonymes", sentence: "là (ici) / la (déterminant), tôt (de bonne heure) / trop (beaucoup)" },
            ],
            tip: "Les mots invariables ne prennent jamais de -s, de -e ni d'autre marque : apprends-les par cœur !",
            quickCheck: {
              question: "Pourquoi dit-on que « demain » est un mot invariable ?",
              options: [
                "Parce qu'il ne change jamais d'orthographe",
                "Parce qu'il ne s'écrit jamais avec un accent",
                "Parce qu'il est toujours au pluriel",
              ],
              correctOption: "Parce qu'il ne change jamais d'orthographe",
            },
            activities: [
              {
                title: "Bien orthographier",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["aujourd'hui", "aujour-d'hui", "aujourdhui"],
                correctOption: "aujourd'hui",
                explanation: "« aujourd'hui » prend une apostrophe après le d.",
              },
              {
                title: "Repérer un mot invariable",
                prompt: "Dans « Il part tôt ce matin. », quel mot est invariable ?",
                options: ["tôt", "part", "matin"],
                correctOption: "tôt",
                explanation: "« tôt » est un mot invariable : il garde toujours son accent circonflexe.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["peut-être", "peut être", "peût-être"],
                correctOption: "peut-être",
                sentenceComplete: "peut-être",
                explanationSteps: [
                  "Le mot composé « peut-être » prend un trait d'union.",
                  "Il ne s'écrit jamais « peut être » avec un espace.",
                ],
              },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Orthographe grammaticale",
        description:
          "Les homophones grammaticaux et l'accord dans le groupe nominal.",
        lessons: [
          {
            number: 1,
            slug: "ce2-ortho-20-ou-ou",
            title: "ou ou où",
            objective:
              "Distinguer l'homophone « ou » (ou bien) de « où » (lieu ou moment).",
            rule: "« ou » sans accent est un mot invariable qui relie deux mots ou deux groupes : on peut le remplacer par « ou bien ». « où » avec accent est un mot invariable qui indique un lieu ou un moment : il ne peut pas être remplacé par « ou bien ».",
            examples: [
              { label: "ou = ou bien", sentence: "Tu veux un dessert ou un fruit ? (= ou bien)" },
              { label: "où = lieu", sentence: "Où vas-tu ? / Le village où il habite." },
              { label: "où = moment", sentence: "Le jour où il est arrivé." },
            ],
            tip: "Si tu peux dire « ou bien », écris « ou » sans accent !",
            quickCheck: {
              question: "Dans « le village ... il habite », quel mot choisir ?",
              options: ["où", "ou"],
              correctOption: "où",
            },
            activities: [
              {
                title: "ou = ou bien",
                prompt: "Choisis le bon mot : « Veux-tu du thé ... du café ? »",
                options: ["ou", "où"],
                correctOption: "ou",
                explanation: "On peut dire « ou bien » : il n'y a pas d'accent.",
              },
              {
                title: "où = lieu",
                prompt: "Choisis le bon mot : « ... est la piscine ? »",
                options: ["Où", "Ou"],
                correctOption: "Où",
                explanation: "Le mot indique un lieu : il prend un accent.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Il ne sait pas ... il a mis ses clés. »",
                options: ["où", "ou"],
                correctOption: "où",
                sentenceComplete: "Il ne sait pas où il a mis ses clés.",
                explanationSteps: [
                  "On ne peut pas remplacer par « ou bien ».",
                  "Le mot indique un lieu : on écrit « où » avec un accent.",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "ce2-ortho-21-son-sont",
            title: "son ou sont",
            objective:
              "Distinguer le déterminant possessif « son » du verbe « sont ».",
            rule: "« son » est un déterminant possessif : il est placé devant un nom et on peut le remplacer par « mon ». « sont » est le verbe être conjugué au présent avec le sujet « ils » ou « elles » : on peut le remplacer par « étaient ».",
            examples: [
              { label: "son (possessif)", sentence: "Il a rangé son cartable. → mon cartable" },
              { label: "sont (verbe être)", sentence: "Les enfants sont rentrés. → étaient rentrés" },
              { label: "Devant un nom", sentence: "son cartable (un seul cartable) / ils sont rentrés (verbe être)" },
            ],
            tip: "Remplace par « étaient » : si c'est possible, écris « sont » !",
            quickCheck: {
              question: "Dans « Ils ... dans la cour », quel mot choisir ?",
              options: ["sont", "son"],
              correctOption: "sont",
            },
            activities: [
              {
                title: "son (mon)",
                prompt: "Choisis : « Le chien a perdu ... os. »",
                options: ["son", "sont"],
                correctOption: "son",
                explanation: "On peut dire « mon os » : c'est le déterminant possessif « son ».",
              },
              {
                title: "sont (étaient)",
                prompt: "Choisis : « Les élèves ... en classe. »",
                options: ["sont", "son"],
                correctOption: "sont",
                explanation: "On peut dire « étaient en classe » : c'est le verbe être.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Léo et sa sœur ... partis. »",
                options: ["sont", "son"],
                correctOption: "sont",
                sentenceComplete: "Léo et sa sœur sont partis.",
                explanationSteps: [
                  "On peut remplacer par « étaient partis ».",
                  "Le verbe être avec « ils » s'écrit « sont ».",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "ce2-ortho-22-et-est",
            title: "et, est ou es",
            objective:
              "Distinguer « et », « est » et « es » grâce aux remplacements.",
            rule: "« et » est un mot invariable qui relie deux mots ou deux groupes : on peut le remplacer par « et puis ». « est » est le verbe être avec « il, elle, on » : on peut le remplacer par « était ». « es » est le verbe être avec « tu » : on peut le remplacer par « étais ».",
            examples: [
              { label: "et = et puis", sentence: "Un stylo et une règle. → un stylo et puis une règle" },
              { label: "est = était", sentence: "Le chat est noir. → était noir" },
              { label: "es = étais", sentence: "Tu es prêt. → tu étais prêt" },
            ],
            tip: "Essaie « était » ou « étais » : si la phrase ne marche plus, écris « et » !",
            quickCheck: {
              question: "Dans « Tu ... mon meilleur ami », quel mot choisir ?",
              options: ["es", "est", "et"],
              correctOption: "es",
            },
            activities: [
              {
                title: "et = et puis",
                prompt: "Choisis : « Paul ... Marie arrivent. »",
                options: ["et", "est", "es"],
                correctOption: "et",
                explanation: "On peut dire « et puis » : c'est le mot invariable « et ».",
              },
              {
                title: "est = était",
                prompt: "Choisis : « Il ... très grand. »",
                options: ["est", "et", "es"],
                correctOption: "est",
                explanation: "On peut dire « était très grand » : c'est le verbe être avec « il ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « Tu ... toujours en retard. »",
                options: ["es", "est", "et"],
                correctOption: "es",
                sentenceComplete: "Tu es toujours en retard.",
                explanationSteps: [
                  "Le sujet est « tu ».",
                  "Le verbe être avec « tu » s'écrit « es » (tu étais).",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "ce2-ortho-23-a-a",
            title: "a, as ou à",
            objective:
              "Distinguer le verbe avoir « a / as » du mot invariable « à ».",
            rule: "« a » est le verbe avoir avec « il, elle, on » : on peut le remplacer par « avait ». « as » est le verbe avoir avec « tu » : on peut le remplacer par « avais ». « à » avec accent est un mot invariable qui indique souvent un lieu, un moment ou un moyen : il ne peut pas être remplacé par « avait ».",
            examples: [
              { label: "a = avait", sentence: "Il a un vélo. → il avait un vélo" },
              { label: "as = avais", sentence: "Tu as un vélo. → tu avais un vélo" },
              { label: "à (invariable)", sentence: "Je vais à la piscine. / un sac à dos" },
            ],
            tip: "Remplace par « avait » : si ça marche, écris « a » ; sinon, écris « à » !",
            quickCheck: {
              question: "Dans « Il ... mal à la tête », quel mot choisir pour le verbe ?",
              options: ["a", "à", "as"],
              correctOption: "a",
            },
            activities: [
              {
                title: "a = avait",
                prompt: "Choisis : « Laura ... un nouveau cartable. »",
                options: ["a", "à", "as"],
                correctOption: "a",
                explanation: "On peut dire « avait » : c'est le verbe avoir.",
              },
              {
                title: "à = invariable",
                prompt: "Choisis : « Nous allons ... la mer. »",
                options: ["à", "a", "as"],
                correctOption: "à",
                explanation: "On ne peut pas dire « avait » : c'est le mot invariable « à ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « Tu ... le droit d'essayer. »",
                options: ["as", "a", "à"],
                correctOption: "as",
                sentenceComplete: "Tu as le droit d'essayer.",
                explanationSteps: [
                  "Le sujet est « tu ».",
                  "Le verbe avoir avec « tu » s'écrit « as » (tu avais).",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "ce2-ortho-24-accord-gn",
            title: "L'accord dans le groupe nominal",
            objective:
              "Accorder en genre et en nombre le nom et l'adjectif dans le groupe nominal.",
            rule: "Dans le groupe nominal, le nom s'écrit au singulier comme dans le dictionnaire et, s'il est au pluriel, il prend généralement un -s ou un -x. L'adjectif s'accorde en genre et en nombre avec le nom qu'il accompagne : au masculin singulier il n'a pas de marque, au féminin singulier il prend un -e, au masculin pluriel un -s et au féminin pluriel -es.",
            examples: [
              { label: "Masculin singulier", sentence: "un bâtiment carré" },
              { label: "Féminin singulier", sentence: "une maison carrée" },
              { label: "Masculin pluriel", sentence: "des bâtiments carrés" },
              { label: "Féminin pluriel", sentence: "des maisons carrées" },
            ],
            tip: "Déterminant, nom et adjectif voyagent ensemble : ils s'accordent tous en genre et en nombre !",
            quickCheck: {
              question: "Comment s'accorde l'adjectif dans un groupe nominal ?",
              options: [
                "En genre et en nombre avec le nom",
                "Toujours au masculin singulier",
                "Seulement en nombre avec le déterminant",
              ],
              correctOption: "En genre et en nombre avec le nom",
            },
            activities: [
              {
                title: "Féminin pluriel",
                prompt: "Complète : « des voitures ... » (rapide)",
                options: ["rapides", "rapide", "rapidee"],
                correctOption: "rapides",
                explanation: "« voitures » est féminin pluriel : l'adjectif prend -es.",
              },
              {
                title: "Masculin singulier",
                prompt: "Complète : « un enfant ... » (brésilien)",
                options: ["brésilien", "brésilienne", "brésiliens"],
                correctOption: "brésilien",
                explanation: "« enfant » est masculin singulier : l'adjectif n'a pas de marque.",
              },
            ],
            exercises: [
              {
                question: "Quel groupe nominal est correctement accordé ?",
                options: ["des maisons carrées", "des maisons carrés", "des maison carrées"],
                correctOption: "des maisons carrées",
                sentenceComplete: "des maisons carrées",
                explanationSteps: [
                  "« maisons » est un nom féminin pluriel.",
                  "Le nom prend un -s et l'adjectif un -es : des maisons carrées.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  // =========================================================================
  // 3. CONJUGAISON — 2 chapitres, 8 leçons (Manuel CE2 pp. 58–68)
  // =========================================================================
  {
    slug: "conjugaison",
    name: "Conjugaison",
    description: "Explore les temps et les personnes du verbe.",
    accentColor: "#BE185D",
    softBgColor: "#FFF2F7",
    imageAsset: "assets/images/subjects/conjugation.png",
    position: 3,
    chapters: [
      {
        number: 1,
        title: "Les bases du verbe",
        description:
          "Comprendre ce qu'est la conjugaison, les personnes et le présent.",
        lessons: [
          {
            number: 1,
            slug: "ce2-conj-01-notion-conjugaison",
            title: "Qu'est-ce que la conjugaison ?",
            objective:
              "Comprendre que le verbe se conjugue, savoir trouver son infinitif et son groupe.",
            rule: "La conjugaison sert à modifier les verbes selon le temps et la personne de conjugaison. Un verbe se transforme selon les personnes (tu chuchotes, vous chuchotez, ils chuchotent) et selon les temps (aujourd'hui je réfléchis, hier je réfléchissais, demain je réfléchirai). Pour conjuguer un verbe, je dois d'abord retrouver son infinitif grâce à la formule « il faut... » : elle revisait → il faut réviser. L'infinitif se termine par -er, -ir ou -re. Ensuite, je classe le verbe : infinitif en -er → 1er groupe ; infinitif en -ir qui forme « nous ...issons » au présent → 2e groupe ; infinitif en -ir ou en -re → 3e groupe ; être, avoir, aller et faire ont une conjugaison particulière. Pour les temps simples, j'écris le radical du verbe puis j'ajoute la terminaison qui correspond au temps et à la personne.",
            examples: [
              { label: "Selon la personne", sentence: "tu chuchotes, vous chuchotez, ils chuchotent" },
              { label: "Selon le temps", sentence: "Aujourd'hui je réfléchis, hier je réfléchissais, demain je réfléchirai." },
              { label: "Radical + terminaison", sentence: "colorier, présent, tu → colori- + -es = tu colories" },
              { label: "Infinitif et groupe", sentence: "parler → 1er groupe ; grandir (nous grandissons) → 2e groupe" },
            ],
            tip: "Pour conjuguer, sépare toujours le radical et la terminaison !",
            quickCheck: {
              question: "Avec quelle formule retrouve-t-on l'infinitif d'un verbe ?",
              options: ["« il faut... »", "« il y a... »", "« c'est... »"],
              correctOption: "« il faut... »",
            },
            songTitle: "La chanson du verbe",
            songLyrics:
              "Un verbe change quand on le conjugue,\nQuand le temps passe ou que la personne bouge.\nIl faut chanter : voilà l'infinitif,\nEn -er, en -ir, en -re, c'est l'esprit vif !\nRadical d'un côté, terminaison de l'autre,\nJe colories, nous colorions, vous coloriez... c'est notre lot !",
            activities: [
              {
                title: "Retrouver l'infinitif",
                prompt: "Quel est l'infinitif du verbe « elle revisait » ?",
                options: ["réviser", "revisait", "révision"],
                correctOption: "réviser",
                explanation: "On dit « il faut réviser » : l'infinitif est le verbe « réviser ».",
              },
              {
                title: "Le groupe du verbe",
                prompt: "À quel groupe appartient le verbe « grandir » (nous grandissons) ?",
                options: ["2e groupe", "1er groupe", "3e groupe"],
                correctOption: "2e groupe",
                explanation:
                  "Son infinitif est en -ir et il forme « nous grandissons » au présent : 2e groupe.",
              },
            ],
            exercises: [
              {
                question: "À quel groupe appartient un verbe dont l'infinitif se termine par -er ?",
                options: ["1er groupe", "2e groupe", "3e groupe"],
                correctOption: "1er groupe",
                sentenceComplete: "Les verbes en -er appartiennent au 1er groupe.",
                explanationSteps: [
                  "On regarde la terminaison de l'infinitif.",
                  "Les verbes en -er, comme chanter ou colorier, sont du 1er groupe (sauf « aller »).",
                ],
                tip: "Tous les verbes en -er sont du 1er groupe, sauf le verbe « aller ».",
              },
            ],
          },
          {
            number: 2,
            slug: "ce2-conj-02-personnes",
            title: "Les personnes de conjugaison",
            objective:
              "Repérer la personne de conjugaison d'un verbe grâce aux pronoms personnels.",
            rule: "On utilise le terme « personne de conjugaison » pour indiquer quelle personne parle (1re personne), à qui elle parle (2e personne) et de qui elle parle (3e personne). Il y a six personnes : je (1re du singulier), tu (2e du singulier), il, elle, on (3e du singulier), nous (1re du pluriel), vous (2e du pluriel), ils, elles (3e du pluriel). Pour trouver la personne de conjugaison, on remplace le groupe-sujet par un pronom personnel : Les enfants courent → ils courent (3e personne du pluriel). Le « vous » de politesse s'utilise pour s'adresser à une personne que l'on ne connaît pas ou à qui l'on veut témoigner du respect. Le pronom « on » est à la 3e personne du singulier : il ne remplace pas « nous ».",
            examples: [
              { label: "1re personne", sentence: "je chante (singulier) / nous chantons (pluriel)" },
              { label: "2e personne", sentence: "tu chantes (singulier) / vous chantez (pluriel)" },
              { label: "3e personne", sentence: "il, elle, on chante (singulier) / ils, elles chantent (pluriel)" },
              { label: "Retrouver la personne", sentence: "Les enfants courent. → ils courent (3e personne du pluriel)" },
            ],
            tip: "Remplace le groupe-sujet par un pronom (il, elle, ils, elles) pour trouver la personne de conjugaison !",
            quickCheck: {
              question: "Quelle est la personne de conjugaison de « nous » ?",
              options: [
                "1re personne du pluriel",
                "2e personne du pluriel",
                "3e personne du pluriel",
              ],
              correctOption: "1re personne du pluriel",
            },
            activities: [
              {
                title: "Trouver la personne",
                prompt: "Dans « Les oiseaux chantent. », quelle est la personne de conjugaison ?",
                options: [
                  "3e personne du pluriel",
                  "3e personne du singulier",
                  "1re personne du pluriel",
                ],
                correctOption: "3e personne du pluriel",
                explanation: "On remplace « Les oiseaux » par « ils » : 3e personne du pluriel.",
              },
              {
                title: "Le pronom on",
                prompt: "À quelle personne est le pronom « on » ?",
                options: [
                  "3e personne du singulier",
                  "1re personne du pluriel",
                  "2e personne du singulier",
                ],
                correctOption: "3e personne du singulier",
                explanation:
                  "« On » est toujours à la 3e personne du singulier : on frissonne quand on a de la fièvre.",
              },
            ],
            exercises: [
              {
                question: "Dans « Vous êtes sages. », quelle est la personne de conjugaison ?",
                options: [
                  "2e personne du pluriel",
                  "1re personne du pluriel",
                  "3e personne du pluriel",
                ],
                correctOption: "2e personne du pluriel",
                sentenceComplete: "Vous êtes sages.",
                explanationSteps: [
                  "Le sujet est le pronom « vous ».",
                  "« Vous » est la 2e personne du pluriel (ou le vous de politesse).",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "ce2-conj-03-present",
            title: "Le présent",
            objective:
              "Reconnaître les valeurs du présent et conjuguer les verbes des 1er et 2e groupes.",
            rule: "Le présent est un temps de conjugaison utilisé le plus souvent pour décrire des actions qui se déroulent en même temps qu'on les exprime : en ce moment, nous versons de l'eau. Mais le présent peut aussi exprimer une vérité générale (le Soleil se lève à l'est), une habitude (chaque matin, je me brosse les dents) ou une action dans un récit (soudain, un énorme monstre apparaît). Verbes du 1er groupe (chanter) : je chante, tu chantes, il, elle, on chante, nous chantons, vous chantez, ils, elles chantent. Verbes du 2e groupe (grandir) : je grandis, tu grandis, il, elle, on grandit, nous grandissons, vous grandissez, ils, elles grandissent. Attention aux verbes en -cer (nous plaçons) et en -ger (nous plongeons). Être, avoir, aller et faire ont une conjugaison particulière.",
            examples: [
              { label: "Action en cours", sentence: "En ce moment, nous versons de l'eau." },
              { label: "Vérité générale", sentence: "Le Soleil se lève à l'est." },
              { label: "Habitude", sentence: "Chaque matin, je me brosse les dents." },
              { label: "1er groupe (chanter)", sentence: "je chante, tu chantes, il chante, nous chantons, vous chantez, ils chantent" },
              { label: "2e groupe (grandir)", sentence: "je grandis, tu grandis, il grandit, nous grandissons, vous grandissez, ils grandissent" },
              { label: "Être et avoir", sentence: "je suis / j'ai, tu es / tu as, il est / il a, nous sommes / nous avons" },
              { label: "Aller et faire", sentence: "je vais / je fais, tu vas / tu fais, il va / il fait, nous allons / nous faisons" },
              { label: "Attention", sentence: "verbes en -cer : nous plaçons ; verbes en -ger : nous plongeons" },
            ],
            tip: "Aux 1re, 2e et 3e personnes du singulier, les verbes du 1er groupe ne prennent ni -s ni -t, mais un -e !",
            quickCheck: {
              question: "Quelle terminaison prend « il » au présent pour un verbe du 1er groupe ?",
              options: ["-e", "-s", "-t"],
              correctOption: "-e",
            },
            activities: [
              {
                title: "Valeur du présent",
                prompt: "Dans « Chaque matin, je prends mon petit-déjeuner. », le présent exprime :",
                options: ["Une habitude", "Une action en cours", "Un événement futur"],
                correctOption: "Une habitude",
                explanation: "L'expression « chaque matin » indique que l'action se répète : c'est une habitude.",
              },
              {
                title: "Conjuguer un verbe du 2e groupe",
                prompt: "Complète : « nous ... » (grandir au présent)",
                options: ["grandissons", "grandons", "grandissons pas"],
                correctOption: "grandissons",
                explanation: "Les verbes du 2e groupe forment « nous ...issons » au présent.",
              },
            ],
            exercises: [
              {
                question: "Complète : « je ... » (être au présent)",
                options: ["suis", "es", "est"],
                correctOption: "suis",
                sentenceComplete: "Je suis content.",
                explanationSteps: [
                  "Le verbe être a une conjugaison particulière.",
                  "Avec « je », on écrit « suis ».",
                ],
              },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Les temps de conjugaison",
        description:
          "L'imparfait, le passé composé, le futur et l'impératif.",
        lessons: [
          {
            number: 1,
            slug: "ce2-conj-04-imparfait",
            title: "L'imparfait",
            objective:
              "Comprendre l'emploi de l'imparfait et conjuguer les verbes des 1er et 2e groupes.",
            rule: "L'imparfait exprime des actions qui ont duré dans le passé ou bien qui se sont répétées plusieurs fois. Dans les textes à l'imparfait, on trouve des mots comme autrefois, auparavant, chaque jour, le soir... Pour former l'imparfait d'un verbe du 1er ou du 2e groupe, on prend le radical du verbe et on ajoute les terminaisons : -ais, -ais, -ait, -ions, -iez, -aient (je chantais, tu chantais, il chantait, nous chantions, vous chantiez, ils chantaient ; je grandissais, nous grandissions, vous grandissiez, ils grandissaient). Attention : les verbes en -cer (je plaçais, nous placions) et en -ger (je plongeais, nous plongions).",
            examples: [
              { label: "Action qui dure", sentence: "Un lourd manteau de neige entourait le château fort." },
              { label: "Action répétée", sentence: "Chaque soir, les enfants regardaient les étoiles." },
              { label: "1er groupe (chanter)", sentence: "je chantais, tu chantais, il chantait, nous chantions, vous chantiez, ils chantaient" },
              { label: "2e groupe (grandir)", sentence: "je grandissais, tu grandissais, il grandissait, nous grandissions, vous grandissiez, ils grandissaient" },
              { label: "être et avoir", sentence: "j'étais, tu étais, il était, nous étions, vous étiez, ils étaient / j'avais, tu avais, il avait, nous avions, vous aviez, ils avaient" },
            ],
            tip: "À l'imparfait, toutes les terminaisons commencent par -ai ou -i : -ais, -ais, -ait, -ions, -iez, -aient !",
            quickCheck: {
              question: "Quelle terminaison prend « nous » à l'imparfait ?",
              options: ["-ions", "-ons", "-aient"],
              correctOption: "-ions",
            },
            activities: [
              {
                title: "Reconnaître l'imparfait",
                prompt: "Dans « Autrefois, le loup rôdait autour du village. », quel temps est utilisé ?",
                options: ["L'imparfait", "Le présent", "Le futur"],
                correctOption: "L'imparfait",
                explanation:
                  "L'action a duré dans le passé et le mot « autrefois » est un indice de l'imparfait.",
              },
              {
                title: "Conjuguer à l'imparfait",
                prompt: "Complète : « chaque jour, ils ... » (chanter à l'imparfait)",
                options: ["chantaient", "chantent", "chanteront"],
                correctOption: "chantaient",
                explanation: "L'imparfait de « chanter » avec « ils » est « chantaient ».",
              },
            ],
            exercises: [
              {
                question: "Quelle phrase est à l'imparfait ?",
                options: [
                  "Avant, il pleuvait tous les jours.",
                  "Demain, il pleuvra.",
                  "Aujourd'hui, il pleut.",
                ],
                correctOption: "Avant, il pleuvait tous les jours.",
                sentenceComplete: "Avant, il pleuvait tous les jours.",
                explanationSteps: [
                  "L'action est passée et se répétait.",
                  "« pleuvait » est conjugué à l'imparfait.",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "ce2-conj-05-passe-compose",
            title: "Le passé composé",
            objective:
              "Comprendre la formation du passé composé avec l'auxiliaire avoir.",
            rule: "Le passé composé est un temps de conjugaison qui exprime une action complètement achevée. Le verbe au passé composé est composé de deux parties : l'auxiliaire (avoir ou être) conjugué au présent, et le participe passé du verbe. Verbes du 1er groupe : le participe passé se termine par -é (chanter → j'ai chanté, tu as chanté, il a chanté, nous avons chanté, vous avez chanté, ils ont chanté). Verbes du 2e groupe : le participe passé se termine par -i (grandir → j'ai grandi, tu as grandi, il a grandi, nous avons grandi, vous avez grandi, ils ont grandi).",
            examples: [
              { label: "Action achevée", sentence: "L'été dernier, un violent orage a éclaté pendant la nuit." },
              { label: "Auxiliaire + participe passé", sentence: "La pluie a refroidi l'atmosphère." },
              { label: "1er groupe (chanter)", sentence: "j'ai chanté, tu as chanté, il a chanté, nous avons chanté, vous avez chanté, ils ont chanté" },
              { label: "2e groupe (grandir)", sentence: "j'ai grandi, tu as grandi, il a grandi, nous avons grandi, vous avez grandi, ils ont grandi" },
            ],
            tip: "Le passé composé a deux parties : l'auxiliaire avoir ou être au présent + le participe passé !",
            quickCheck: {
              question: "Quel participe passé correspond au verbe « grandir » ?",
              options: ["grandi", "grandé", "grandit"],
              correctOption: "grandi",
            },
            activities: [
              {
                title: "Repérer l'auxiliaire",
                prompt: "Dans « Hier, il a mangé une pomme. », quel est l'auxiliaire ?",
                options: ["a", "mangé", "il"],
                correctOption: "a",
                explanation: "« a » est l'auxiliaire avoir conjugué au présent.",
              },
              {
                title: "Conjuguer au passé composé",
                prompt: "Quel est le passé composé de « nous chantons » ?",
                options: ["nous avons chanté", "nous chantions", "nous chanterons"],
                correctOption: "nous avons chanté",
                explanation:
                  "On conjugue l'auxiliaire avoir au présent (« nous avons ») et on ajoute le participe passé « chanté ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « J'... mon exercice. » (finir au passé composé)",
                options: ["ai fini", "ai finis", "ai finit"],
                correctOption: "ai fini",
                sentenceComplete: "J'ai fini mon exercice.",
                explanationSteps: [
                  "L'auxiliaire avoir est conjugué au présent : j'ai.",
                  "« finir » est un verbe du 2e groupe : son participe passé est « fini ».",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "ce2-conj-06-passe-compose-etre",
            title: "Le passé composé avec l'auxiliaire être",
            objective:
              "Accorder le participe passé conjugué avec l'auxiliaire être.",
            rule: "Certains verbes se conjuguent au passé composé avec l'auxiliaire être : aller, arriver, monter, rentrer, retourner, entrer, passer, rester, tomber... Avec l'auxiliaire être, le participe passé employé s'accorde en genre et en nombre avec le sujet du verbe : il est allé, elle est allée, ils sont allés, elles sont allées.",
            examples: [
              { label: "Sujet masculin singulier", sentence: "je suis allé, tu es allé, il est allé" },
              { label: "Sujet féminin singulier", sentence: "je suis allée, tu es allée, elle est allée" },
              { label: "Sujet masculin pluriel", sentence: "nous sommes allés, vous êtes allés, ils sont allés" },
              { label: "Sujet féminin pluriel", sentence: "nous sommes allées, vous êtes allées, elles sont allées" },
              { label: "Autres verbes avec être", sentence: "arriver, monter, rentrer, retourner, entrer, passer, rester, tomber" },
            ],
            tip: "Avec être, le participe passé s'accorde avec le sujet : elles sont allées !",
            quickCheck: {
              question: "Comment écrit-on le participe passé pour « elles » avec le verbe aller ?",
              options: ["allées", "allés", "allée"],
              correctOption: "allées",
            },
            activities: [
              {
                title: "Accorder avec le sujet",
                prompt: "Complète : « Marie est ... à l'école. » (aller)",
                options: ["allée", "allé", "allés"],
                correctOption: "allée",
                explanation:
                  "Le sujet « Marie » est féminin singulier : le participe passé prend un -e.",
              },
              {
                title: "Quel auxiliaire ?",
                prompt: "Avec quel auxiliaire conjugue-t-on « tomber » au passé composé ?",
                options: ["être", "avoir"],
                correctOption: "être",
                explanation: "« tomber » fait partie des verbes qui se conjuguent avec être.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Les garçons sont ... dans la cour. » (arriver)",
                options: ["arrivés", "arrivées", "arrivé"],
                correctOption: "arrivés",
                sentenceComplete: "Les garçons sont arrivés dans la cour.",
                explanationSteps: [
                  "Le sujet « les garçons » est masculin pluriel.",
                  "Avec être, le participe passé prend la marque du masculin pluriel : arrivés.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "ce2-conj-07-futur",
            title: "Le futur",
            objective:
              "Connaître l'emploi du futur et conjuguer les verbes des 1er et 2e groupes.",
            rule: "Le futur est un temps qui exprime une action ou un événement qui n'a pas encore eu lieu. Dans les phrases au futur, on trouve des expressions comme demain, plus tard, bientôt. Pour les verbes du 1er et du 2e groupe, on ajoute à l'infinitif les terminaisons : -ai, -as, -a, -ons, -ez, -ont (je chanterai, tu chanteras, il chantera, nous chanterons, vous chanterez, ils chanteront ; je grandirai, tu grandiras, il grandira, nous grandirons, vous grandirez, ils grandiront). Les verbes être, avoir, aller et faire ont une base particulière : je serai, j'aurai, j'irai, je ferai.",
            examples: [
              { label: "Action à venir", sentence: "Demain, j'exercerai un métier. / Plus tard, nous partirons." },
              { label: "1er groupe (chanter)", sentence: "je chanterai, tu chanteras, il chantera, nous chanterons, vous chanterez, ils chanteront" },
              { label: "2e groupe (grandir)", sentence: "je grandirai, tu grandiras, il grandira, nous grandirons, vous grandirez, ils grandiront" },
              { label: "être, avoir, aller, faire", sentence: "je serai / j'aurai / j'irai / je ferai" },
            ],
            tip: "Au futur, le verbe garde son infinitif et reçoit les terminaisons -ai, -as, -a, -ons, -ez, -ont !",
            quickCheck: {
              question: "Quelle terminaison prend « nous » au futur ?",
              options: ["-ons", "-ions", "-aient"],
              correctOption: "-ons",
            },
            activities: [
              {
                title: "Reconnaître le futur",
                prompt: "Dans « Demain, nous partirons. », quel est le temps ?",
                options: ["Le futur", "Le présent", "L'imparfait"],
                correctOption: "Le futur",
                explanation:
                  "Le mot « demain » indique que l'action n'a pas encore eu lieu : c'est le futur.",
              },
              {
                title: "Conjuguer au futur",
                prompt: "Complète : « Tu ... une chanson. » (chanter au futur)",
                options: ["chanteras", "chantes", "chantais"],
                correctOption: "chanteras",
                explanation:
                  "On garde l'infinitif « chanter » et on ajoute la terminaison -as pour « tu ».",
              },
            ],
            exercises: [
              {
                question: "Quel est le futur du verbe « grandir » avec « ils » ?",
                options: ["grandiront", "grandissaient", "grandissent"],
                correctOption: "grandiront",
                sentenceComplete: "Ils grandiront vite.",
                explanationSteps: [
                  "On prend l'infinitif « grandir ».",
                  "On ajoute la terminaison du futur pour « ils » : -ont → grandiront.",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "ce2-conj-08-imperatif",
            title: "L'impératif",
            objective:
              "Reconnaître l'impératif et conjuguer les verbes à ses trois personnes.",
            rule: "L'impératif est un mode de conjugaison du verbe qui permet de donner des ordres ou des conseils. Un verbe à l'impératif n'a pas de sujet visible. Il se conjugue à seulement trois personnes : la 2e personne du singulier, la 1re personne du pluriel et la 2e personne du pluriel. 1er groupe : marche, marchons, marchez. 2e groupe : ralentis, ralentissons, ralentissez. À l'impératif, il n'y a pas de terminaison -s ou -as à la 2e personne du singulier pour les verbes du 1er groupe : on écrit « marche » et non « marches ». Être : sois, soyons, soyez. Avoir : aie, ayons, ayez. Aller : va, allons, allez. Faire : fais, faisons, faites.",
            examples: [
              { label: "1er groupe (marcher)", sentence: "marche, marchons, marchez" },
              { label: "2e groupe (ralentir)", sentence: "ralentis, ralentissons, ralentissez" },
              { label: "être et avoir", sentence: "sois, soyons, soyez / aie, ayons, ayez" },
              { label: "aller et faire", sentence: "va, allons, allez / fais, faisons, faites" },
            ],
            tip: "À l'impératif, pas de sujet devant le verbe ! Et les verbes en -er ne prennent pas de -s à la 2e personne du singulier.",
            quickCheck: {
              question: "Combien de personnes possède l'impératif ?",
              options: ["Trois personnes", "Six personnes", "Deux personnes"],
              correctOption: "Trois personnes",
            },
            activities: [
              {
                title: "Impératif présent",
                prompt: "Quel est l'impératif de « marcher » avec « tu » ?",
                options: ["marche", "marches", "tu marches"],
                correctOption: "marche",
                explanation:
                  "À l'impératif, les verbes du 1er groupe ne prennent pas de -s à la 2e personne du singulier.",
              },
              {
                title: "Impératif de être",
                prompt: "Quel est l'impératif de « être » avec « vous » ?",
                options: ["soyez", "êtes", "soyons"],
                correctOption: "soyez",
                explanation: "Le verbe être donne sois, soyons, soyez à l'impératif.",
              },
            ],
            exercises: [
              {
                question: "Quel est l'impératif de « ralentir » avec « nous » ?",
                options: ["ralentissons", "ralentis", "ralentissez"],
                correctOption: "ralentissons",
                sentenceComplete: "Ralentissons, c'est dangereux !",
                explanationSteps: [
                  "L'impératif n'a pas de sujet visible.",
                  "À la 1re personne du pluriel, « ralentir » donne « ralentissons ».",
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. VOCABULAIRE — 2 chapitres, 7 leçons (Manuel CE2 pp. 70–86)
  // =========================================================================
  {
    slug: "vocabulaire",
    name: "Vocabulaire",
    description: "Enrichis ton vocabulaire pour mieux t'exprimer.",
    accentColor: "#C2410C",
    softBgColor: "#FFF3EB",
    imageAsset: "assets/images/subjects/dictation.png",
    position: 4,
    chapters: [
      {
        number: 1,
        title: "Le vocabulaire et le dictionnaire",
        description:
          "À quoi sert le vocabulaire et que nous apprend le dictionnaire.",
        lessons: [
          {
            number: 1,
            slug: "ce2-vocab-01-a-quoi-sert-vocabulaire",
            title: "À quoi sert le vocabulaire ?",
            objective:
              "Comprendre que plus on connaît de mots, mieux on s'exprime et se fait comprendre.",
            rule: "Le vocabulaire est l'ensemble des mots que l'on connaît. Si je connais beaucoup de mots de vocabulaire, mon expression sera plus riche et plus précise : je me ferai mieux comprendre. Pour parler d'un même domaine, il existe des mots précis : pour un récipient, un bol, une cuvette, un seau, une jatte, un saladier, un godet ; pour un métier, un maçon, une infirmière, un pilote, une couturière, un professeur.",
            examples: [
              { label: "Des récipients", sentence: "un bol, une cuvette, un seau, une jatte, un saladier, un godet" },
              { label: "Des métiers", sentence: "un maçon, une infirmière, un pilote, une couturière, un professeur" },
              { label: "Des adjectifs", sentence: "génial, joyeux, immense, minuscule" },
            ],
            tip: "Plus tu connais de mots, plus ton expression est riche et précise !",
            quickCheck: {
              question: "À quoi sert le vocabulaire ?",
              options: [
                "À mieux s'exprimer et se faire comprendre",
                "À écrire plus vite",
                "À compter sans erreur",
              ],
              correctOption: "À mieux s'exprimer et se faire comprendre",
            },
            songTitle: "Le chant des mots",
            songLyrics:
              "Un mot précis, c'est comme un trésor,\nPlus tu en connais, plus ton langage est fort.\nUn bol, une jatte, un seau, un saladier,\nDis-moi le bon mot, je te comprendrai !\nUn maçon, un pilote, une infirmière,\nLes mots justes éclairent la lumière !",
            activities: [
              {
                title: "Un mot précis",
                prompt: "Quel mot désigne précisément le récipient dans lequel on se lave ?",
                options: ["une cuvette", "un objet", "une chose"],
                correctOption: "une cuvette",
                explanation: "« cuvette » est un mot précis : il enrichit ton vocabulaire.",
              },
              {
                title: "Reconnaître un métier",
                prompt: "Quel mot est un métier ?",
                options: ["une infirmière", "une cuvette", "un saladier"],
                correctOption: "une infirmière",
                explanation: "« une infirmière » désigne un métier, comme « maçon » ou « pilote ».",
              },
            ],
            exercises: [
              {
                question: "Quel mot est le plus précis pour désigner un petit récipient pour boire ?",
                options: ["un bol", "un truc", "une chose"],
                correctOption: "un bol",
                sentenceComplete: "Je bois mon chocolat dans un bol.",
                explanationSteps: [
                  "Un mot précis décrit exactement ce dont on parle.",
                  "« un bol » est plus précis que « un truc » ou « une chose ».",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "ce2-vocab-02-dictionnaire",
            title: "Que nous indique le dictionnaire ?",
            objective:
              "Savoir lire un article de dictionnaire : orthographe, nature, genre et sens.",
            rule: "Le dictionnaire indique l'orthographe d'un mot, sa nature (nom, verbe, adjectif...) et son genre s'il s'agit d'un nom (masculin ou féminin), ainsi que son sens. Un mot peut avoir plusieurs sens : ils sont alors numérotés. Pour chaque sens, le dictionnaire donne toujours une définition, parfois un exemple écrit en italique, des synonymes et des contraires, et parfois des expressions où le mot est employé.",
            examples: [
              { label: "Orthographe", sentence: "un téléphone, du café, une enquête" },
              { label: "Nature et genre", sentence: "côte (n. f.) : nom féminin" },
              { label: "Sens numérotés", sentence: "côte : 1. un os du thorax ; 2. une pente, une montée ; 3. le rivage, le bord de la mer" },
              { label: "Exemple", sentence: "« Il longea la côte pendant des heures. » (en italique dans le dictionnaire)" },
            ],
            tip: "Dans un dictionnaire, les mots sont rangés par ordre alphabétique : sers-toi des lettres de tête !",
            quickCheck: {
              question: "Que trouve-t-on avant la définition d'un nom dans le dictionnaire ?",
              options: [
                "Sa nature et son genre",
                "Son nombre de syllabes",
                "Sa conjugaison",
              ],
              correctOption: "Sa nature et son genre",
            },
            activities: [
              {
                title: "Lire un article",
                prompt: "Que signifie « n. f. » dans un dictionnaire ?",
                options: ["Nom féminin", "Nom familier", "Nouveau mot"],
                correctOption: "Nom féminin",
                explanation: "« n. f. » est l'abréviation de « nom féminin ».",
              },
              {
                title: "Les sens numérotés",
                prompt: "Pourquoi les sens sont-ils numérotés dans un dictionnaire ?",
                options: [
                  "Parce qu'un mot peut avoir plusieurs sens",
                  "Parce qu'il y a plusieurs orthographes",
                  "Parce que le mot est au pluriel",
                ],
                correctOption: "Parce qu'un mot peut avoir plusieurs sens",
                explanation: "Chaque définition correspond à un sens différent, numéroté 1, 2, 3...",
              },
            ],
            exercises: [
              {
                question: "Combien de sens le mot « côte » a-t-il dans l'exemple du dictionnaire ?",
                options: ["Trois", "Un seul", "Deux"],
                correctOption: "Trois",
                sentenceComplete: "Le mot « côte » possède trois sens numérotés.",
                explanationSteps: [
                  "Le dictionnaire numérote les sens d'un mot.",
                  "Pour « côte » : l'os du thorax, une pente, le rivage.",
                ],
              },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Sens et formation des mots",
        description:
          "Les familles de mots, les noms génériques, les synonymes, les thèmes et le lexique.",
        lessons: [
          {
            number: 1,
            slug: "ce2-vocab-03-familles-mots",
            title: "Les familles de mots",
            objective:
              "Former et reconnaître des mots d'une même famille grâce au préfixe et au suffixe.",
            rule: "À partir d'un mot appelé mot-racine, on peut former d'autres mots de la même famille. Devant le mot-racine, on peut ajouter un préfixe ; derrière le mot-racine, on peut ajouter un suffixe. Tous les mots d'une même famille ont le même radical et se rapportent à la même idée : long → longer, allonger, la longueur, prolonger ; saut → sauter, un sauteur, une sauterelle.",
            examples: [
              { label: "Racine « long »", sentence: "long, longer, allonger, la longueur, prolonger" },
              { label: "Racine « saut »", sentence: "un saut, sauter, un sauteur, une sauterelle" },
              { label: "Préfixe", sentence: "allonger, prolonger, refaire, défaire" },
              { label: "Suffixe", sentence: "longueur, sauteur, sauterelle" },
            ],
            tip: "Les mots d'une même famille partagent le même radical et racontent la même idée !",
            quickCheck: {
              question: "Quel mot appartient à la famille du mot « saut » ?",
              options: ["sauterelle", "sauvage", "soupe"],
              correctOption: "sauterelle",
            },
            activities: [
              {
                title: "Reconnaître la famille",
                prompt: "Quel mot est de la même famille que « long » ?",
                options: ["allonger", "alourdir", "lourd"],
                correctOption: "allonger",
                explanation: "« allonger » contient le radical « long » et se rapporte à la même idée.",
              },
              {
                title: "Préfixe ou suffixe",
                prompt: "Quel élément peut-on ajouter devant le radical ?",
                options: ["Un préfixe", "Un suffixe", "Un déterminant"],
                correctOption: "Un préfixe",
                explanation: "Le préfixe se place devant le mot-racine : re-faire, dé-faire, a-longer.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est de la même famille que « saut » ?",
                options: ["un sauteur", "une soupe", "un sauvetage"],
                correctOption: "un sauteur",
                sentenceComplete: "un sauteur",
                explanationSteps: [
                  "Le radical « saut » se retrouve dans « sauteur ».",
                  "Tous deux se rapportent à l'action de sauter.",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "ce2-vocab-04-noms-generiques",
            title: "Les noms génériques",
            objective:
              "Reconnaître un nom générique et le relier aux noms de sens particulier.",
            rule: "Les noms génériques ont un sens très général. Ils peuvent être précisés par des noms de sens particulier. Par exemple, « insecte » est un nom générique : il englobe l'abeille, la mouche, la coccinelle, le moustique, le papillon, la guêpe. De même, « capitale » est le nom générique de Berlin, Paris, Rome, Londres ; « commerce » celui d'épicerie, boulangerie, quincaillerie, papeterie, pharmacie ; « siège » celui d'une chaise, d'un tabouret ou d'un fauteuil.",
            examples: [
              { label: "insecte", sentence: "abeille, mouche, coccinelle, moustique, papillon, guêpe" },
              { label: "capitale", sentence: "Berlin, Paris, Rome, Londres" },
              { label: "commerce", sentence: "épicerie, boulangerie, quincaillerie, papeterie, pharmacie" },
              { label: "siège", sentence: "une chaise, un tabouret, un fauteuil" },
            ],
            tip: "Le nom générique est le « chef de famille » : il regroupe beaucoup de noms particuliers !",
            quickCheck: {
              question: "Quel est le nom générique de « chaise, tabouret, fauteuil » ?",
              options: ["siège", "table", "maison"],
              correctOption: "siège",
            },
            activities: [
              {
                title: "Trouver le nom générique",
                prompt: "Quel est le nom générique de « boulangerie, pharmacie, épicerie » ?",
                options: ["commerce", "capitale", "insecte"],
                correctOption: "commerce",
                explanation: "Une boulangerie, une pharmacie et une épicerie sont des commerces.",
              },
              {
                title: "Trouver les noms particuliers",
                prompt: "Quels noms sont des noms de sens particulier pour « insecte » ?",
                options: [
                  "abeille, mouche, guêpe",
                  "Paris, Rome, Londres",
                  "chaise, tabouret, fauteuil",
                ],
                correctOption: "abeille, mouche, guêpe",
                explanation: "L'abeille, la mouche et la guêpe sont des insectes.",
              },
            ],
            exercises: [
              {
                question: "Quel nom générique peut regrouper « Paris, Rome, Berlin » ?",
                options: ["capitale", "commerce", "insecte"],
                correctOption: "capitale",
                sentenceComplete: "Paris, Rome et Berlin sont des capitales.",
                explanationSteps: [
                  "Un nom générique a un sens très général.",
                  "Paris, Rome et Berlin sont des capitales.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "ce2-vocab-05-synonymes",
            title: "Les synonymes",
            objective:
              "Reconnaître des synonymes et respecter la nature grammaticale des mots.",
            rule: "Deux mots sont synonymes quand ils ont à peu près le même sens. Il faut être attentif à la nature des mots : un nom aura pour synonyme un nom, un adjectif aura pour synonyme un adjectif, un verbe aura pour synonyme un verbe. Exemples : poltron (adjectif) = peureux (adjectif) ; une foule (nom) = une multitude (nom) ; associer (verbe) = relier (verbe) ; un travail (nom) = une tâche (nom).",
            examples: [
              { label: "Adjectifs", sentence: "poltron = peureux" },
              { label: "Noms", sentence: "une foule = une multitude ; un travail = une tâche" },
              { label: "Verbes", sentence: "associer = relier" },
            ],
            tip: "Un synonyme a toujours la même nature grammaticale que le mot qu'il remplace !",
            quickCheck: {
              question: "Quel est le synonyme du verbe « relier » ?",
              options: ["associer", "une tâche", "peureux"],
              correctOption: "associer",
            },
            activities: [
              {
                title: "Synonyme d'un nom",
                prompt: "Quel est le synonyme de « une foule » ?",
                options: ["une multitude", "un travail", "peureux"],
                correctOption: "une multitude",
                explanation: "« une foule » et « une multitude » sont deux noms de même sens.",
              },
              {
                title: "Synonyme d'un adjectif",
                prompt: "Quel mot est le synonyme de l'adjectif « peureux » ?",
                options: ["poltron", "associer", "une tâche"],
                correctOption: "poltron",
                explanation: "« peureux » et « poltron » sont deux adjectifs synonymes.",
              },
            ],
            exercises: [
              {
                question: "Quel est le synonyme du nom « un travail » ?",
                options: ["une tâche", "relier", "peureux"],
                correctOption: "une tâche",
                sentenceComplete: "un travail = une tâche",
                explanationSteps: [
                  "« travail » et « tâche » ont à peu près le même sens.",
                  "Ce sont deux noms : ils sont synonymes.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "ce2-vocab-06-themes",
            title: "Autour de thèmes",
            objective:
              "Regrouper des mots autour d'un même thème pour enrichir un texte.",
            rule: "Un thème est un sujet autour duquel on regroupe des mots. Autour du thème de la mer, on trouve par exemple : la plage, les vagues, le sable, un voilier, le port, un marin, la marée, un coquillage. Autour du thème de l'école : la classe, un cahier, un tableau, une maîtresse, la récréation, un cartable. Plus on regroupe de mots autour d'un thème, plus on enrichit son vocabulaire et plus on écrit facilement un texte sur ce sujet.",
            examples: [
              { label: "Thème de la mer", sentence: "la plage, les vagues, le sable, un voilier, un marin" },
              { label: "Thème de l'école", sentence: "la classe, un cahier, un tableau, la récréation" },
              { label: "Thème de la montagne", sentence: "un sommet, une randonnée, un refuge, la neige" },
            ],
            tip: "Pour écrire un texte, note tous les mots du même thème avant de commencer !",
            quickCheck: {
              question: "Quels mots font partie du thème de la mer ?",
              options: [
                "les vagues, le sable, un voilier",
                "un cahier, un tableau, la classe",
                "un sommet, un refuge, la neige",
              ],
              correctOption: "les vagues, le sable, un voilier",
            },
            activities: [
              {
                title: "Reconnaître le thème",
                prompt: "Quel mot appartient au thème de l'école ?",
                options: ["un cartable", "un voilier", "un refuge"],
                correctOption: "un cartable",
                explanation: "Le cartable est un objet de l'école : il appartient au thème de l'école.",
              },
              {
                title: "Trouver le thème",
                prompt: "Quel thème regroupe « un sommet, une randonnée, un refuge » ?",
                options: ["La montagne", "La mer", "L'école"],
                correctOption: "La montagne",
                explanation: "Tous ces mots évoquent la montagne.",
              },
            ],
            exercises: [
              {
                question: "Quel mot n'appartient pas au thème de la mer ?",
                options: ["un cartable", "les vagues", "un marin"],
                correctOption: "un cartable",
                sentenceComplete: "un cartable (thème de l'école)",
                explanationSteps: [
                  "« un cartable » appartient au thème de l'école.",
                  "Les vagues et le marin appartiennent au thème de la mer.",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "ce2-vocab-07-lexique-classe",
            title: "Le lexique de classe",
            objective:
              "Comprendre comment présenter un mot nouveau dans un lexique de classe.",
            rule: "Le lexique est un ensemble de mots que l'on explique. En classe, on tient un lexique des mots rencontrés dans les textes lus et étudiés. Pour chaque mot, on note sa nature (nom, adjectif, verbe...), sa définition et un exemple de phrase qui aide à comprendre. On précise aussi le genre des noms et, parfois, des synonymes.",
            examples: [
              { label: "Un nom", sentence: "la vision (nom féminin) : la vue ; une idée fausse (un mirage est une vision d'optique)" },
              { label: "Un adjectif", sentence: "génial (adjectif) : très bien, remarquable" },
              { label: "Un nom", sentence: "la brousse (nom féminin) : une végétation d'arbres et de buissons" },
            ],
            tip: "Pour chaque mot du lexique, demande-toi : quelle est sa nature ? quel est son sens ? puis écris un exemple !",
            quickCheck: {
              question: "Que note-t-on pour chaque mot dans un lexique de classe ?",
              options: [
                "Sa nature, sa définition et un exemple",
                "Sa couleur préférée",
                "Son nombre de lettres uniquement",
              ],
              correctOption: "Sa nature, sa définition et un exemple",
            },
            activities: [
              {
                title: "Lire une entrée de lexique",
                prompt: "Que veut dire « nom féminin » dans un lexique ?",
                options: [
                  "C'est un nom qui se prend avec « une »",
                  "C'est un adjectif",
                  "C'est un verbe",
                ],
                correctOption: "C'est un nom qui se prend avec « une »",
                explanation: "On dit « la vision », « une vision » : c'est un nom féminin.",
              },
              {
                title: "Le rôle du lexique",
                prompt: "Quel est le rôle du lexique de classe ?",
                options: [
                  "Expliquer les mots nouveaux rencontrés en classe",
                  "Remplacer le dictionnaire des noms propres",
                  "Apprendre à réciter des nombres",
                ],
                correctOption: "Expliquer les mots nouveaux rencontrés en classe",
                explanation: "Le lexique de classe garde la trace des mots étudiés et de leur sens.",
              },
            ],
            exercises: [
              {
                question: "Comment présente-t-on un mot dans un lexique de classe ?",
                options: [
                  "Le mot, sa nature, sa définition et un exemple",
                  "Seulement le mot",
                  "Le mot et la date de sa rencontre",
                ],
                correctOption: "Le mot, sa nature, sa définition et un exemple",
                sentenceComplete: "la vision (nom féminin) : la vue — exemple : un mirage est une vision d'optique.",
                explanationSteps: [
                  "Le lexique explique le sens du mot.",
                  "Il précise aussi sa nature et donne un exemple d'emploi.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];