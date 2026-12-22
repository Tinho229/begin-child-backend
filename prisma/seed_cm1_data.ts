import type { SeedSubject } from "./seed_curriculum_types.js";

export const CLASS_LEVEL_CM1 = "CM1";

export const CM1_FRENCH_CURRICULUM: SeedSubject[] = [
  // =========================================================================
  // 1. GRAMMAIRE — 3 chapitres, 21 leçons (Manuel CM1 pp. 14–41)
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
        description:
          "Le nom, le déterminant, l'adjectif, le verbe, le pronom, l'adverbe et la préposition.",
        lessons: [
          {
            number: 1,
            slug: "cm1-grammaire-01-a-quoi-sert-la-grammaire",
            title: "À quoi sert la grammaire ?",
            objective:
              "Comprendre l'utilité de la grammaire et le vocabulaire de l'analyse (nature, fonction).",
            rule: "La grammaire est l'ensemble des règles qui permettent de parler, de lire et d'écrire correctement le français. Grâce à elle, on peut reconnaître la nature des mots (nom, déterminant, adjectif qualificatif, verbe, pronom, adverbe, préposition) et leur fonction dans la phrase (groupe-sujet, groupe-verbe, compléments...). Chaque mot a une nature, c'est-à-dire ce qu'il est, et une fonction, c'est-à-dire le rôle qu'il joue dans la phrase.",
            examples: [
              { label: "La nature", sentence: "un navire (nom), il (pronom), rapidement (adverbe)" },
              { label: "La fonction", sentence: "Le capitaine (sujet) donne (verbe) un ordre (COD)." },
              { label: "Le code couleur", sentence: "nom souligné en orange, déterminant entouré en orange, verbe entouré en rouge" },
              { label: "Pourquoi la grammaire ?", sentence: "Elle aide à construire des phrases correctes et à se faire comprendre." },
            ],
            tip: "Pour analyser un mot, demande-toi d'abord : quelle est sa nature ? puis : quelle est sa fonction dans la phrase ?",
            quickCheck: {
              question: "Qu'étudie la grammaire ?",
              options: [
                "La nature et la fonction des mots",
                "Seulement l'orthographe des mots",
                "Les nombres et les calculs",
              ],
              correctOption: "La nature et la fonction des mots",
            },
            songTitle: "La ronde des mots",
            songLyrics:
              "Chaque mot a sa nature et son rôle,\nNom, verbe, adjectif, chacun son signe.\nLe nom se souligne, le verbe s'entoure,\nLa phrase s'organise comme un beau jour !\nSujet, verbe, compléments, tout a sa place,\nLa grammaire guide nos phrases avec grâce !",
            activities: [
              {
                title: "Nature ou fonction ?",
                prompt: "« Nom » est une :",
                options: ["Nature", "Fonction"],
                correctOption: "Nature",
                explanation: "« Nom » répond à la question « qu'est-ce que c'est ? » : c'est une nature.",
              },
              {
                title: "Nature ou fonction ?",
                prompt: "« Sujet » est une :",
                options: ["Fonction", "Nature"],
                correctOption: "Fonction",
                explanation: "« Sujet » répond à la question « quel rôle joue-t-il dans la phrase ? » : c'est une fonction.",
              },
            ],
            exercises: [
              {
                question: "Quelle est la nature du mot « capitaine » ?",
                options: ["Un nom", "Un adjectif", "Un adverbe"],
                correctOption: "Un nom",
                sentenceComplete: "Le capitaine donne des ordres.",
                explanationSteps: [
                  "On peut mettre « un » devant « capitaine ».",
                  "Le mot désigne une personne : c'est un nom commun masculin.",
                ],
                tip: "La nature d'un mot ne change pas : un nom reste un nom dans toutes les phrases.",
              },
            ],
          },
          {
            number: 2,
            slug: "cm1-grammaire-02-nom",
            title: "Le nom",
            objective:
              "Reconnaître un nom, distinguer nom propre et nom commun, genre et nombre.",
            rule: "Un nom désigne une personne, un animal ou une chose. Un nom propre désigne une personne, un animal ou un lieu particulier : il porte toujours une majuscule (Copenhague, Poséidon, le Danemark). Un nom commun désigne une personne, un animal ou une chose en la nommant de façon générale (cet écrivain, le dieu, la capitale, des écailles). Un nom est masculin si le déterminant peut être « un », féminin si le déterminant peut être « une ». Il est au singulier quand il désigne un seul être ou une seule chose, au pluriel quand il en désigne plusieurs.",
            examples: [
              { label: "Nom propre", sentence: "Copenhague, Poséidon, le Danemark" },
              { label: "Nom commun", sentence: "un navire, des poissons, un capitaine, des écailles" },
              { label: "Genre", sentence: "un vaisseau, un crabe (masculin) / une voile, une baleine (féminin)" },
              { label: "Nombre", sentence: "une vague / des vagues, un prince / des princes" },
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
            activities: [
              {
                title: "Nom propre ou nom commun ?",
                prompt: "Dans « le Danemark », le mot « Danemark » est un :",
                options: ["Nom propre", "Nom commun", "Déterminant"],
                correctOption: "Nom propre",
                explanation: "« Danemark » est un lieu particulier et prend une majuscule : c'est un nom propre.",
              },
              {
                title: "Genre et nombre",
                prompt: "Quel est le genre et le nombre de « des orages » ?",
                options: ["Masculin pluriel", "Masculin singulier", "Féminin pluriel"],
                correctOption: "Masculin pluriel",
                explanation: "On dit « un orage » (masculin) et « des » annonce plusieurs orages : masculin pluriel.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est un nom propre ?",
                options: ["Poséidon", "un capitaine", "une baleine"],
                correctOption: "Poséidon",
                sentenceComplete: "Poséidon est un nom propre.",
                explanationSteps: [
                  "Un nom propre désigne un être ou un lieu particulier.",
                  "Il commence toujours par une majuscule : Poséidon.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm1-grammaire-03-determinant",
            title: "Le déterminant",
            objective:
              "Connaître les différentes familles de déterminants et leur rôle.",
            rule: "Un déterminant détermine le genre et le nombre du nom. Il est toujours placé avant ce nom. On distingue : les articles définis (le, la, l', les) et indéfinis (un, une, des) ; les articles définis contractés (au, aux, du, des) ; les adjectifs démonstratifs (ce, cet, cette, ces) ; les adjectifs possessifs (mon, ma, mes, ton, ta, tes, son, sa, ses, notre, votre, leur...) ; les adjectifs interrogatifs ou exclamatifs (quel, quelle, quels, quelles) ; les adjectifs indéfinis (quelques, plusieurs, chaque...) ; les adjectifs numéraux (deux, trois, dix...).",
            examples: [
              { label: "Articles définis", sentence: "le vaisseau, la mer, l'écume, les coraux" },
              { label: "Articles indéfinis", sentence: "un royaume, une grotte, des chants" },
              { label: "Articles définis contractés", sentence: "au rocher, aux rochers, du navire, des coquillages" },
              { label: "Démonstratifs", sentence: "ce rivage, cet oiseau, cette plage, ces mouettes" },
              { label: "Possessifs", sentence: "mon rêve, ma voix, mes idées, leur navire" },
              { label: "Interrogatifs / exclamatifs", sentence: "Quel marin ? Quelle tempête !" },
            ],
            tip: "Le déterminant et le nom forment un groupe : ils s'accordent toujours ensemble !",
            quickCheck: {
              question: "Quel déterminant est un article défini contracté ?",
              options: ["au", "un", "ce"],
              correctOption: "au",
            },
            activities: [
              {
                title: "Reconnaître la famille",
                prompt: "Dans « cet oiseau », quel type de déterminant est « cet » ?",
                options: ["Un adjectif démonstratif", "Un article indéfini", "Un adjectif possessif"],
                correctOption: "Un adjectif démonstratif",
                explanation: "« cet » montre l'oiseau : c'est un adjectif démonstratif.",
              },
              {
                title: "Article contracté",
                prompt: "Dans « Je reviens du port. », « du » est :",
                options: ["Un article défini contracté", "Un adjectif numéral", "Un article indéfini"],
                correctOption: "Un article défini contracté",
                explanation: "« du » remplace « de + le » : c'est un article défini contracté.",
              },
            ],
            exercises: [
              {
                question: "Quels sont les déterminants dans « Les mouettes suivent le navire. » ?",
                options: ["Les et le", "mouettes et navire", "suivent"],
                correctOption: "Les et le",
                sentenceComplete: "Les (mouettes) et le (navire) sont des déterminants.",
                explanationSteps: [
                  "Le déterminant est toujours placé devant un nom.",
                  "« Les » annonce « mouettes » et « le » annonce « navire ».",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm1-grammaire-04-adjectif",
            title: "L'adjectif qualificatif",
            objective:
              "Repérer l'adjectif qualificatif, son accord et ses différentes sortes.",
            rule: "Les adjectifs qualificatifs précisent les particularités (qualités, défauts, etc.) de la personne, de l'animal ou de la chose désignée par le nom. Un adjectif se rapporte toujours à un nom et s'accorde en genre et en nombre avec lui. Il peut être placé dans un groupe nominal (une vieille carpe goulue) ou derrière un verbe d'état (les sentiers paraissent abrupts). Il existe plusieurs sortes d'adjectifs : les adjectifs qualificatifs, les adjectifs verbaux (participes présents employés comme adjectifs : un torrent bouillonnant) et les adjectifs dérivés du participe passé (des orangers bien taillés).",
            examples: [
              { label: "Dans le groupe nominal", sentence: "Nous lisons un conte vietnamien où un jeune étudiant rencontre une vieille carpe goulue." },
              { label: "Derrière un verbe d'état", sentence: "Les sentiers paraissent abrupts." },
              { label: "Accord", sentence: "des plantes tropicales, les sentiers abrupts" },
              { label: "Adjectif verbal", sentence: "un torrent bouillonnant, un message encourageant" },
              { label: "Adjectif dérivé du participe passé", sentence: "des orangers bien taillés, un trésor caché" },
            ],
            tip: "Pose la question « Comment est... ? » : la réponse donne souvent l'adjectif qualificatif !",
            quickCheck: {
              question: "Comment s'appelle l'adjectif formé sur le participe présent d'un verbe ?",
              options: ["Un adjectif verbal", "Un adjectif possessif", "Un adverbe"],
              correctOption: "Un adjectif verbal",
            },
            activities: [
              {
                title: "Trouver l'adjectif",
                prompt: "Dans « une vieille carpe goulue », quels sont les adjectifs ?",
                options: ["vieille et goulue", "carpe et goulue", "une et vieille"],
                correctOption: "vieille et goulue",
                explanation: "« vieille » et « goulue » précisent comment est la carpe : ce sont des adjectifs.",
              },
              {
                title: "Accorder l'adjectif",
                prompt: "Complète : « des sentiers ... » (abrupt)",
                options: ["abrupts", "abrupt", "abruptes"],
                correctOption: "abrupts",
                explanation: "« sentiers » est masculin pluriel : l'adjectif prend un -s.",
              },
            ],
            exercises: [
              {
                question: "Quel adjectif s'accorde correctement avec « des plantes » ?",
                options: ["tropicales", "tropical", "tropicaux"],
                correctOption: "tropicales",
                sentenceComplete: "des plantes tropicales",
                explanationSteps: [
                  "« plantes » est un nom féminin pluriel.",
                  "L'adjectif s'accorde en genre et en nombre : -es.",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "cm1-grammaire-05-verbe",
            title: "Le verbe",
            objective:
              "Distinguer verbes d'action et verbes d'état, comprendre la conjugaison du verbe.",
            rule: "Un verbe est un mot qui exprime en général une action : montrer, apprendre, franchir. Les verbes qui, par leur sens, ressemblent au verbe être sont appelés les verbes d'état : sembler, devenir, paraître, rester, se montrer, demeurer. Les verbes se conjuguent : ils se transforment selon le temps, le mode et la personne de conjugaison. Pour certains temps, appelés temps composés, les verbes ont besoin d'un auxiliaire de conjugaison : être ou avoir. Certains verbes peuvent se conjuguer avec un pronom réfléchi (me, te, se, nous, vous, se) : ce sont les verbes pronominaux.",
            examples: [
              { label: "Verbe d'action", sentence: "Montrer, apprendre, franchir" },
              { label: "Verbe d'état", sentence: "Le ciel semble couvert. / Il devient grand." },
              { label: "Temps composé", sentence: "Nous avons lu. / Elles se sont rappelées ce souvenir." },
              { label: "Verbe pronominal", sentence: "Elles se rappellent ce voyage." },
            ],
            tip: "Encadre la phrase par « ne... pas » : le verbe se trouve entre les deux petits mots !",
            quickCheck: {
              question: "Quels sont les deux auxiliaires de conjugaison ?",
              options: ["être et avoir", "être et faire", "avoir et aller"],
              correctOption: "être et avoir",
            },
            activities: [
              {
                title: "Verbe d'action ou d'état ?",
                prompt: "Dans « Le ciel semble couvert. », quel type de verbe est « semble » ?",
                options: ["Un verbe d'état", "Un verbe d'action", "Un auxiliaire"],
                correctOption: "Un verbe d'état",
                explanation: "« Sembler » ressemble à « être » par son sens : c'est un verbe d'état.",
              },
              {
                title: "Repérer le verbe",
                prompt: "Dans « Tu entoures le verbe. », quel est le verbe ?",
                options: ["entoures", "Tu", "verbe"],
                correctOption: "entoures",
                explanation: "« entoures » exprime l'action et se conjugue : c'est le verbe.",
              },
            ],
            exercises: [
              {
                question: "Quel est le groupe-verbe dans « Nous avons lu un conte. » ?",
                options: ["avons lu", "Nous", "un conte"],
                correctOption: "avons lu",
                sentenceComplete: "Nous [avons lu] un conte.",
                explanationSteps: [
                  "Le verbe est conjugué au passé composé.",
                  "Il est formé de l'auxiliaire « avons » et du participe passé « lu ».",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "cm1-grammaire-06-pronom",
            title: "Le pronom",
            objective:
              "Reconnaître les différentes sortes de pronoms et savoir ce qu'ils remplacent.",
            rule: "Un pronom remplace un nom ou un groupe nominal pour éviter les répétitions. Il existe plusieurs sortes de pronoms : les pronoms personnels (je, tu, il, elle, nous, vous, ils, elles ; me, te, le, la, les, lui, leur...) ; les pronoms possessifs (le mien, la tienne, les nôtres...) ; les pronoms démonstratifs (celui-ci, celle-là, ceux-là...) ; les pronoms relatifs (qui, que, dont, où...) ; les pronoms indéfinis (chacun, plusieurs, rien...) et les pronoms interrogatifs (qui ? que ?).",
            examples: [
              { label: "Pronom personnel sujet", sentence: "Elle les attend." },
              { label: "Pronom personnel complément", sentence: "Vous lui parlez. Je leur indique la route." },
              { label: "Pronom possessif", sentence: "J'ai pris le mien." },
              { label: "Pronom relatif", sentence: "Le conte dont je parle est passionnant." },
            ],
            tip: "Le pronom remplace un nom : il évite de le répéter dans la phrase suivante !",
            quickCheck: {
              question: "Quel est le rôle du pronom ?",
              options: [
                "Remplacer un nom pour éviter les répétitions",
                "Préciser le genre du nom",
                "Indiquer une action",
              ],
              correctOption: "Remplacer un nom pour éviter les répétitions",
            },
            activities: [
              {
                title: "Que remplace le pronom ?",
                prompt: "Dans « Le navire est arrivé : il est immense. », que remplace « il » ?",
                options: ["Le navire", "La mer", "Le port"],
                correctOption: "Le navire",
                explanation: "Le pronom « il » représente « le navire » pour éviter la répétition.",
              },
              {
                title: "Reconnaître la sorte de pronom",
                prompt: "Dans « Le capitaine lui parle. », le mot « lui » est :",
                options: ["Un pronom personnel complément", "Un pronom possessif", "Un pronom relatif"],
                correctOption: "Un pronom personnel complément",
                explanation: "« lui » remplace un nom complément : c'est un pronom personnel complément.",
              },
            ],
            exercises: [
              {
                question: "Dans « Je leur indique la route. », que remplace « leur » ?",
                options: ["À plusieurs personnes", "Une seule personne", "La route"],
                correctOption: "À plusieurs personnes",
                sentenceComplete: "Je leur indique la route.",
                explanationSteps: [
                  "« leur » est un pronom personnel complément.",
                  "Il remplace un groupe introduit par « à » désignant plusieurs personnes.",
                ],
              },
            ],
          },
          {
            number: 7,
            slug: "cm1-grammaire-07-adverbe",
            title: "L'adverbe",
            objective:
              "Reconnaître un adverbe et comprendre qu'il est invariable.",
            rule: "Un adverbe est un mot invariable qui nuance le sens d'un verbe, d'un adjectif ou d'un autre adverbe. De nombreux adverbes se terminent en -ment (lentement, doucement, vraiment) ; d'autres indiquent le temps (hier, demain, maintenant), le lieu (ici, là, loin), la quantité (beaucoup, très, trop, assez) ou la manière. L'adverbe ne s'accorde jamais.",
            examples: [
              { label: "Avec un verbe", sentence: "Elle avance très lentement." },
              { label: "Avec un adjectif", sentence: "Il est vraiment rapide." },
              { label: "Avec un autre adverbe", sentence: "Il marche beaucoup trop vite." },
              { label: "Invariable", sentence: "vite, ici, demain, très, souvent" },
            ],
            tip: "L'adverbe est invariable : il ne prend ni -s ni -e, jamais !",
            quickCheck: {
              question: "Comment s'accorde l'adverbe ?",
              options: [
                "Il ne s'accorde jamais : c'est un mot invariable",
                "Avec le nom qu'il précise",
                "Avec le sujet de la phrase",
              ],
              correctOption: "Il ne s'accorde jamais : c'est un mot invariable",
            },
            activities: [
              {
                title: "Trouver l'adverbe",
                prompt: "Dans « Elle avance très lentement. », quels sont les adverbes ?",
                options: ["très et lentement", "avance et lentement", "Elle et très"],
                correctOption: "très et lentement",
                explanation: "« très » nuance « lentement », qui nuance le verbe « avance ».",
              },
              {
                title: "Adverbe ou adjectif ?",
                prompt: "Dans « Il est vraiment rapide. », quel mot est un adverbe ?",
                options: ["vraiment", "rapide", "est"],
                correctOption: "vraiment",
                explanation: "« vraiment » nuance l'adjectif « rapide » : c'est un adverbe.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est un adverbe ?",
                options: ["doucement", "douce", "douceur"],
                correctOption: "doucement",
                sentenceComplete: "Le chat avance doucement.",
                explanationSteps: [
                  "« doucement » précise comment avance le chat.",
                  "Sa terminaison en -ment et son invariabilité montrent que c'est un adverbe.",
                ],
              },
            ],
          },
          {
            number: 8,
            slug: "cm1-grammaire-08-preposition",
            title: "La préposition",
            objective:
              "Reconnaître les prépositions et comprendre leur rôle de liaison.",
            rule: "Une préposition est un petit mot invariable qui met en rapport deux groupes de mots : une boîte en carton, une machine à laver. Les prépositions les plus courantes sont : à, de, dans, en, sur, sous, avec, pour, par, sans, chez, vers, entre, contre, pendant, depuis. Devant les articles le, les, « à » se contracte en au, aux et « de » se contracte en du, des.",
            examples: [
              { label: "en", sentence: "une boîte en carton" },
              { label: "à", sentence: "une machine à laver" },
              { label: "Autres prépositions", sentence: "dans la mer, sur le sable, avec une boussole, vers le port" },
              { label: "Contractions", sentence: "au port (à + le), des ports (de + les)" },
            ],
            tip: "La préposition est un petit mot de liaison : retire-la et regarde si les deux groupes tiennent encore ensemble !",
            quickCheck: {
              question: "Quelle est la nature du mot « dans » ?",
              options: ["Une préposition", "Un adverbe", "Un déterminant"],
              correctOption: "Une préposition",
            },
            activities: [
              {
                title: "Repérer la préposition",
                prompt: "Dans « un voyage sur la mer », quel mot est une préposition ?",
                options: ["sur", "voyage", "mer"],
                correctOption: "sur",
                explanation: "« sur » met en rapport « un voyage » et « la mer » : c'est une préposition.",
              },
              {
                title: "Préposition contractée",
                prompt: "Dans « Je vais au port. », « au » est la contraction de :",
                options: ["à + le", "de + le", "à + les"],
                correctOption: "à + le",
                explanation: "« au » remplace « à + le » : c'est une contraction de préposition et d'article.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est une préposition dans « Il part sans son manteau. » ?",
                options: ["sans", "part", "manteau"],
                correctOption: "sans",
                sentenceComplete: "Il part [sans] son manteau.",
                explanationSteps: [
                  "« sans » est un petit mot invariable qui relie deux groupes.",
                  "C'est une préposition.",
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
          "Le groupe-verbe, le groupe-sujet, le COD, l'attribut du sujet, les compléments circonstanciels, le COI et les fonctions de l'adjectif.",
        lessons: [
          {
            number: 1,
            slug: "cm1-grammaire-09-groupe-verbe",
            title: "Le groupe-verbe",
            objective:
              "Identifier le groupe-verbe et savoir ce qu'il contient.",
            rule: "Le groupe-verbe est le groupe de mots le plus important de la phrase : il traduit l'action ou l'état. On le reconnaît parce qu'il peut se conjuguer. Dans le groupe-verbe, on inclut le verbe conjugué (avec son auxiliaire être ou avoir aux temps composés) et les petits mots de négation (ne... pas, ne... plus, ne... jamais).",
            examples: [
              { label: "Un seul mot", sentence: "La Lune [brille] dans le ciel." },
              { label: "Avec auxiliaire", sentence: "Nous [avons lu] un conte." },
              { label: "Avec négation", sentence: "Il [ne partira pas] demain." },
              { label: "Verbe d'état", sentence: "Le ciel [est] couvert." },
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
                prompt: "Dans « Les marins du port rentrent au phare. », quel est le groupe-verbe ?",
                options: ["rentrent", "Les marins du port", "au phare"],
                correctOption: "rentrent",
                explanation: "« rentrent » traduit l'action et peut se conjuguer : c'est le groupe-verbe.",
              },
              {
                title: "Groupe-verbe avec négation",
                prompt: "Dans « Le navire ne quitte plus le port. », quel est le groupe-verbe ?",
                options: ["ne quitte plus", "le navire", "le port"],
                correctOption: "ne quitte plus",
                explanation: "Les mots de négation « ne... plus » entourent le verbe : ils font partie du groupe-verbe.",
              },
            ],
            exercises: [
              {
                question: "Quel est le groupe-verbe dans « Nous avons lu un conte. » ?",
                options: ["avons lu", "Nous", "un conte"],
                correctOption: "avons lu",
                sentenceComplete: "Nous [avons lu] un conte.",
                explanationSteps: [
                  "Un groupe-verbe peut comprendre plusieurs mots.",
                  "Ici, il est formé de l'auxiliaire « avons » et du participe passé « lu ».",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm1-grammaire-10-groupe-sujet",
            title: "Le groupe-sujet",
            objective:
              "Trouver le groupe-sujet avec la question « Qui est-ce qui... ? ».",
            rule: "Le groupe-sujet est le groupe de mots qui fait l'action du verbe. On le trouve en posant la question : « Qui est-ce qui + verbe ? ». Quand un groupe-sujet contient plusieurs mots, le sujet grammatical est le mot le plus important de ce groupe. Le groupe-sujet n'est pas toujours placé juste devant le groupe-verbe : il peut se trouver derrière, on l'appelle alors un sujet inversé.",
            examples: [
              { label: "Question", sentence: "Le jeune navigateur observe les étoiles. → Qui est-ce qui observe ? Le jeune navigateur" },
              { label: "Sujet grammatical", sentence: "Les marins du port rentrent au phare. → sujet grammatical : marins" },
              { label: "Sujet inversé", sentence: "Comment vas-tu ? / Dans le ciel brillent les étoiles." },
            ],
            tip: "Cherche d'abord le groupe-verbe, puis demande « Qui est-ce qui... ? ».",
            quickCheck: {
              question: "Quel est le sujet grammatical dans « Les marins du port rentrent au phare. » ?",
              options: ["marins", "port", "phare"],
              correctOption: "marins",
            },
            activities: [
              {
                title: "Trouver le groupe-sujet",
                prompt: "Dans « Le jeune navigateur observe les étoiles. », quel est le groupe-sujet ?",
                options: ["Le jeune navigateur", "les étoiles", "observe"],
                correctOption: "Le jeune navigateur",
                explanation: "Qui est-ce qui observe ? Le jeune navigateur : c'est le groupe-sujet.",
              },
              {
                title: "Repérer un sujet inversé",
                prompt: "Dans « Dans le ciel brillent les étoiles. », quel est le groupe-sujet ?",
                options: ["les étoiles", "le ciel", "Dans le ciel"],
                correctOption: "les étoiles",
                explanation: "Qui est-ce qui brille ? Les étoiles, placées après le verbe : sujet inversé.",
              },
            ],
            exercises: [
              {
                question: "Quel est le groupe-sujet dans « Les vagues secouent le navire. » ?",
                options: ["Les vagues", "le navire", "secouent"],
                correctOption: "Les vagues",
                sentenceComplete: "Les vagues secouent le navire.",
                explanationSteps: [
                  "Le groupe-verbe est « secouent ».",
                  "On pose la question : qui est-ce qui secoue ? Les vagues.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm1-grammaire-11-cod",
            title: "Le complément d'objet direct",
            objective:
              "Trouver le COD en posant la question « qui ? » ou « quoi ? ».",
            rule: "Le complément d'objet direct (c.o.d.) est le groupe de mots qui complète le groupe-verbe. On le trouve en posant la question « qui ? » ou « quoi ? » après le groupe-verbe et le groupe-sujet. Il est le plus souvent constitué d'un groupe nominal placé derrière le groupe-verbe, ou d'un pronom (le, la, l', les...) placé devant le verbe. Derrière le verbe être, il n'y a jamais de complément d'objet direct.",
            examples: [
              { label: "quoi ?", sentence: "Le navigateur trace sa route. → trace quoi ? sa route" },
              { label: "qui ?", sentence: "Le capitaine appelle son équipage. → appelle qui ? son équipage" },
              { label: "Pronom", sentence: "Le navigateur la trace. / Le capitaine les appelle." },
              { label: "Avec être", sentence: "Le capitaine est un marin. (pas de COD)" },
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
                prompt: "Dans « Le navigateur trace sa route. », quel est le COD ?",
                options: ["sa route", "Le navigateur", "trace"],
                correctOption: "sa route",
                explanation: "Le navigateur trace quoi ? Sa route.",
              },
              {
                title: "COD ou pronom ?",
                prompt: "Dans « Le capitaine les appelle. », quel mot est le COD ?",
                options: ["les", "capitaine", "appelle"],
                correctOption: "les",
                explanation: "Le pronom « les », placé devant le verbe, remplace le COD.",
              },
            ],
            exercises: [
              {
                question: "Quel est le COD dans « Les marins attachent la voile. » ?",
                options: ["la voile", "Les marins", "attachent"],
                correctOption: "la voile",
                sentenceComplete: "Les marins attachent quoi ? → la voile.",
                explanationSteps: [
                  "Le groupe-sujet est « Les marins », le groupe-verbe est « attachent ».",
                  "On pose la question : attachent quoi ? La voile.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm1-grammaire-12-attribut-sujet",
            title: "L'attribut du sujet",
            objective:
              "Reconnaître l'attribut du sujet derrière un verbe d'état.",
            rule: "L'attribut du sujet est le groupe de mots qui donne une information sur le sujet par l'intermédiaire d'un verbe d'état : être, sembler, paraître, devenir, rester, se montrer, demeurer. On le trouve en posant la question « le sujet est comment ? qui ? quoi ? » après le verbe d'état. L'attribut du sujet peut être un adjectif, un nom, un groupe nominal ou un pronom.",
            examples: [
              { label: "Adjectif", sentence: "La mer est calme." },
              { label: "Nom", sentence: "Mon oncle est capitaine." },
              { label: "Groupe nominal", sentence: "Ce navire reste un excellent voilier." },
              { label: "Pronom", sentence: "Le port est celui du Sud." },
            ],
            tip: "S'il y a un verbe d'état, ne cherche pas de COD : cherche plutôt l'attribut du sujet !",
            quickCheck: {
              question: "Quel verbe introduit l'attribut du sujet ?",
              options: ["Un verbe d'état", "Un verbe d'action", "Un auxiliaire seulement"],
              correctOption: "Un verbe d'état",
            },
            activities: [
              {
                title: "Trouver l'attribut",
                prompt: "Dans « La mer est calme. », quel est l'attribut du sujet ?",
                options: ["calme", "La mer", "est"],
                correctOption: "calme",
                explanation: "Le verbe « est » est un verbe d'état : « calme » donne une information sur la mer.",
              },
              {
                title: "Nature de l'attribut",
                prompt: "Dans « Mon oncle est capitaine. », quel est l'attribut du sujet ?",
                options: ["capitaine", "Mon oncle", "est"],
                correctOption: "capitaine",
                explanation: "« capitaine » est un nom attribut du sujet « Mon oncle ».",
              },
            ],
            exercises: [
              {
                question: "Quel est l'attribut du sujet dans « Les sentiers paraissent abrupts. » ?",
                options: ["abrupts", "Les sentiers", "paraissent"],
                correctOption: "abrupts",
                sentenceComplete: "Les sentiers paraissent abrupts.",
                explanationSteps: [
                  "« paraissent » est un verbe d'état.",
                  "Le sujet est « Les sentiers » : les sentiers sont comment ? abrupts.",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "cm1-grammaire-13-complements-circonstanciels",
            title: "Les compléments circonstanciels",
            objective:
              "Repérer et classer les compléments circonstanciels de lieu, de temps et de manière.",
            rule: "Les compléments circonstanciels sont les groupes de mots qui précisent les circonstances de l'action. On les cherche après avoir trouvé le groupe-verbe, le groupe-sujet et le complément d'objet direct. On pose alors les questions : « où ? » (complément circonstanciel de lieu), « quand ? » (complément circonstanciel de temps), « comment ? » (complément circonstanciel de manière). Ils peuvent souvent être déplacés ou supprimés.",
            examples: [
              { label: "Lieu (où ?)", sentence: "Dans le port, les bateaux attendent la marée." },
              { label: "Temps (quand ?)", sentence: "Demain, nous partirons." },
              { label: "Manière (comment ?)", sentence: "Le marin attache son bateau soigneusement." },
              { label: "Déplaçable", sentence: "Demain, nous partirons. / Nous partirons demain." },
            ],
            tip: "Après le sujet, le verbe et le COD, pose « où ? quand ? comment ? » pour trouver les circonstances.",
            quickCheck: {
              question: "Quel complément répond à la question « quand ? » ?",
              options: [
                "Le complément circonstanciel de temps",
                "Le complément circonstanciel de lieu",
                "Le complément circonstanciel de manière",
              ],
              correctOption: "Le complément circonstanciel de temps",
            },
            activities: [
              {
                title: "Type de complément",
                prompt: "Dans « Sur le sable, les crabes courent vite. », que précise « Sur le sable » ?",
                options: ["Le lieu (où ?)", "Le temps (quand ?)", "La manière (comment ?)"],
                correctOption: "Le lieu (où ?)",
                explanation: "« Sur le sable » répond à la question « où ? » : c'est un complément circonstanciel de lieu.",
              },
              {
                title: "Repérer le complément",
                prompt: "Dans « Le marin attache son bateau soigneusement. », quel mot est un complément de manière ?",
                options: ["soigneusement", "marin", "bateau"],
                correctOption: "soigneusement",
                explanation: "« soigneusement » répond à la question « comment ? ».",
              },
            ],
            exercises: [
              {
                question: "Dans « Demain, le bateau quittera le port. », quel est le complément circonstanciel ?",
                options: ["Demain", "le bateau", "le port"],
                correctOption: "Demain",
                sentenceComplete: "Demain (temps), le bateau quittera le port.",
                explanationSteps: [
                  "« Demain » répond à la question « quand ? ».",
                  "C'est un complément circonstanciel de temps.",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "cm1-grammaire-14-coi",
            title: "Le complément d'objet indirect",
            objective:
              "Trouver le COI en posant la question « à qui ? à quoi ? de qui ? de quoi ? ».",
            rule: "Le complément d'objet indirect (c.o.i.) est le groupe de mots qui complète le groupe-verbe. On le trouve en posant la question « à qui ? à quoi ? de qui ? de quoi ? » après le groupe-verbe. Il est le plus souvent constitué de la préposition « à » ou « de » suivie d'un nom ou d'un groupe nominal, ou bien d'un pronom (lui, leur, y, en...).",
            examples: [
              { label: "à qui ?", sentence: "Le capitaine parle à son équipage. → parle à qui ? à son équipage" },
              { label: "de quoi ?", sentence: "Il se souvient de cette tempête. → se souvient de quoi ? de cette tempête" },
              { label: "Pronom", sentence: "Je lui indique la route. / Il leur parle." },
              { label: "Contraster avec le COD", sentence: "Il offre un cadeau (COD) à son ami (COI)." },
            ],
            tip: "Si la réponse à « à qui ? de quoi ? » commence par une préposition (à, de...), c'est un COI !",
            quickCheck: {
              question: "Quelles questions permettent de trouver le COI ?",
              options: [
                "à qui ? à quoi ? de qui ? de quoi ?",
                "qui ? quoi ?",
                "où ? quand ?",
              ],
              correctOption: "à qui ? à quoi ? de qui ? de quoi ?",
            },
            activities: [
              {
                title: "Identifier le COI",
                prompt: "Dans « Le capitaine parle à son équipage. », quel est le COI ?",
                options: ["à son équipage", "Le capitaine", "parle"],
                correctOption: "à son équipage",
                explanation: "Le capitaine parle à qui ? À son équipage : c'est le COI.",
              },
              {
                title: "COI ou COD ?",
                prompt: "Dans « Il offre un cadeau à son ami. », quel est le COI ?",
                options: ["à son ami", "un cadeau", "Il"],
                correctOption: "à son ami",
                explanation: "« un cadeau » répond à « quoi ? » (COD) et « à son ami » à « à qui ? » (COI).",
              },
            ],
            exercises: [
              {
                question: "Quel est le COI dans « Il se souvient de cette tempête. » ?",
                options: ["de cette tempête", "Il", "se souvient"],
                correctOption: "de cette tempête",
                sentenceComplete: "Il se souvient de quoi ? → de cette tempête.",
                explanationSteps: [
                  "Le groupe-verbe est « se souvient ».",
                  "On pose la question : se souvient de quoi ? De cette tempête.",
                ],
              },
            ],
          },
          {
            number: 7,
            slug: "cm1-grammaire-15-fonctions-adjectif",
            title: "Les fonctions de l'adjectif",
            objective:
              "Distinguer l'adjectif épithète et l'adjectif attribut du sujet.",
            rule: "L'adjectif qualificatif a deux fonctions principales. Lorsqu'il est placé directement dans le groupe nominal, à côté du nom, il est épithète du nom : une vieille carpe goulue. Lorsqu'il est relié au sujet par un verbe d'état, il est attribut du sujet : les sentiers paraissent abrupts. L'adjectif épithète peut souvent être supprimé sans rendre la phrase incorrecte.",
            examples: [
              { label: "Épithète", sentence: "Une vieille carpe goulue nage dans l'étang." },
              { label: "Épithète après le nom", sentence: "Les sentiers abrupts grimpent vers le sommet." },
              { label: "Attribut du sujet", sentence: "Les sentiers paraissent abrupts." },
              { label: "Attribut du sujet", sentence: "Cette carpe semble goulue." },
            ],
            tip: "Pas de verbe d'état à côté = épithète ; relié au sujet par un verbe d'état = attribut du sujet !",
            quickCheck: {
              question: "Dans « Les sentiers paraissent abrupts. », quelle est la fonction de « abrupts » ?",
              options: ["Attribut du sujet", "Épithète du nom", "Complément circonstanciel"],
              correctOption: "Attribut du sujet",
            },
            activities: [
              {
                title: "Épithète ou attribut ?",
                prompt: "Dans « Une vieille carpe goulue nage », quelle est la fonction de « goulue » ?",
                options: ["Épithète du nom", "Attribut du sujet", "COD"],
                correctOption: "Épithète du nom",
                explanation: "« goulue » est placé dans le groupe nominal, à côté de « carpe » : c'est une épithète.",
              },
              {
                title: "Épithète ou attribut ?",
                prompt: "Dans « Cette carpe semble goulue. », quelle est la fonction de « goulue » ?",
                options: ["Attribut du sujet", "Épithète du nom", "COI"],
                correctOption: "Attribut du sujet",
                explanation: "« goulue » est relié au sujet par le verbe d'état « semble » : c'est un attribut du sujet.",
              },
            ],
            exercises: [
              {
                question: "Quelle est la fonction de « abrupts » dans « Les sentiers abrupts sont dangereux. » ?",
                options: ["Épithète du nom", "Attribut du sujet", "Sujet"],
                correctOption: "Épithète du nom",
                sentenceComplete: "Les sentiers abrupts (épithète) sont dangereux (attribut du sujet).",
                explanationSteps: [
                  "« abrupts » est placé directement à côté du nom « sentiers ».",
                  "C'est une épithète du nom ; « dangereux », relié par « sont », est attribut du sujet.",
                ],
              },
            ],
          },
        ],
      },      {
        number: 3,
        title: "La phrase",
        description:
          "Les formes et les types de phrases, la ponctuation, la voix active et passive, les propositions et la fin de ligne.",
        lessons: [
          {
            number: 1,
            slug: "cm1-grammaire-16-formes-phrases",
            title: "Les formes de phrases",
            objective:
              "Distinguer la forme affirmative et la forme négative d'une phrase.",
            rule: "Une phrase est à la forme négative quand le verbe conjugué est entouré par deux petits mots invariables : ne... pas, ne... plus, ne... jamais, ne... rien, ne... personne. Une phrase est à la forme affirmative quand le verbe conjugué n'est pas entouré par ces deux mots de négation.",
            examples: [
              { label: "Forme affirmative", sentence: "Le navire quitte le port." },
              { label: "Forme négative", sentence: "Le navire ne quitte pas le port." },
              { label: "ne... jamais", sentence: "Les matelots ne dorment jamais pendant la tempête." },
              { label: "ne... plus", sentence: "Il ne reste plus de vivres dans le bateau." },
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
                prompt: "« Les marins ne quittent jamais le port la nuit. » est une phrase :",
                options: ["Négative", "Affirmative"],
                correctOption: "Négative",
                explanation: "Le verbe « quittent » est entouré par « ne... jamais » : la phrase est négative.",
              },
              {
                title: "Transformer la phrase",
                prompt: "Comment mettre « Le vent pousse le navire. » à la forme négative ?",
                options: [
                  "Le vent ne pousse pas le navire.",
                  "Le vent pousse plus le navire.",
                  "Le vent ne pousse le navire.",
                ],
                correctOption: "Le vent ne pousse pas le navire.",
                explanation: "On encadre le verbe conjugué par « ne... pas ».",
              },
            ],
            exercises: [
              {
                question: "Quelle phrase est à la forme négative ?",
                options: [
                  "Le capitaine ne voit rien sur l'horizon.",
                  "Le capitaine voit quelque chose sur l'horizon.",
                  "Le capitaine regarde l'horizon.",
                ],
                correctOption: "Le capitaine ne voit rien sur l'horizon.",
                sentenceComplete: "Le capitaine ne voit rien sur l'horizon.",
                explanationSteps: [
                  "Le verbe conjugué est « voit ».",
                  "Il est entouré par les deux mots de négation « ne... rien ».",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm1-grammaire-17-types-phrases",
            title: "Les types de phrases",
            objective:
              "Distinguer les quatre types de phrases et reconnaître l'interrogation totale ou partielle.",
            rule: "On classe les phrases en quatre types : la phrase déclarative déclare, énonce ou décrit (elle se termine par un point) ; la phrase interrogative pose une question (point d'interrogation) ; la phrase impérative donne un ordre ou un conseil (point ou point d'exclamation) ; la phrase exclamative exprime une émotion forte (point d'exclamation). L'interrogation est totale quand on peut répondre par oui ou non ; elle est partielle quand on pose une question sur une information précise (qui ? que ? quand ? où ? pourquoi ? comment ?).",
            examples: [
              { label: "Déclarative", sentence: "Le navire arrive au port." },
              { label: "Interrogative", sentence: "Le navire arrive-t-il au port ?" },
              { label: "Impérative", sentence: "Attachez les cordages !" },
              { label: "Exclamative", sentence: "Quelle tempête !" },
              { label: "Interrogation partielle", sentence: "Quand le navire arrive-t-il ?" },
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
                prompt: "« Le navire arrive-t-il au port ? » est une phrase :",
                options: ["Interrogative", "Déclarative", "Exclamative"],
                correctOption: "Interrogative",
                explanation: "Elle pose une question et se termine par un point d'interrogation.",
              },
              {
                title: "Interrogation totale ou partielle ?",
                prompt: "« Quand le navire arrive-t-il ? » est une interrogation :",
                options: ["Partielle", "Totale"],
                correctOption: "Partielle",
                explanation: "On ne peut pas répondre par oui ou non : on demande une information précise.",
              },
            ],
            exercises: [
              {
                question: "Quel est le type de la phrase « Attachez les cordages ! » ?",
                options: ["Impérative", "Déclarative", "Interrogative"],
                correctOption: "Impérative",
                sentenceComplete: "Attachez les cordages !",
                explanationSteps: [
                  "La phrase donne un ordre : « attachez » est un verbe à l'impératif.",
                  "Une phrase qui donne un ordre ou un conseil est une phrase impérative.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm1-grammaire-18-ponctuation",
            title: "La ponctuation",
            objective:
              "Connaître le rôle de chaque signe de ponctuation.",
            rule: "La ponctuation organise le texte et rend la lecture plus facile. Le point marque la fin d'une phrase déclarative ou impérative ; le point d'interrogation marque une question ; le point d'exclamation exprime une émotion ou un ordre ; les points de suspension marquent un temps d'hésitation ou une énumération inachevée. La virgule sépare les groupes de la phrase ; le point-virgule sépare des phrases proches ; les deux-points introduisent une explication, une énumération ou une parole rapportée. Les guillemets encadrent les paroles, le tiret marque le changement d'interlocuteur et les parenthèses isolent une information.",
            examples: [
              { label: "Le point", sentence: "Le navire quitte le port." },
              { label: "Point d'interrogation", sentence: "Où allons-nous ?" },
              { label: "Point d'exclamation", sentence: "Attention au rocher !" },
              { label: "Les deux-points", sentence: "Le capitaine annonça : « Nous partons demain. »" },
              { label: "La virgule", sentence: "Demain, dès l'aube, nous lèverons l'ancre." },
              { label: "Points-virgules et parenthèses", sentence: "Le vent se lève ; les vagues grossissent. Le capitaine (un vieux marin) sourit." },
            ],
            tip: "Chaque phrase commence par une majuscule et se termine par un signe de ponctuation fort (., ?, ! ou ...).",
            quickCheck: {
              question: "Quel signe introduit une explication, une énumération ou une parole rapportée ?",
              options: ["Les deux-points", "La virgule", "Les parenthèses"],
              correctOption: "Les deux-points",
            },
            activities: [
              {
                title: "Choisir le bon signe",
                prompt: "Quel signe met-on à la fin de « Où allons-nous » ?",
                options: ["?", "!", "..."],
                correctOption: "?",
                explanation: "La phrase pose une question : elle se termine par un point d'interrogation.",
              },
              {
                title: "Rôle des deux-points",
                prompt: "Dans « Le capitaine annonça : nous partons. », à quoi servent les deux-points ?",
                options: [
                  "À introduire les paroles rapportées",
                  "À séparer deux sujets",
                  "À marquer la fin du texte",
                ],
                correctOption: "À introduire les paroles rapportées",
                explanation: "Les deux-points annoncent les paroles prononcées.",
              },
            ],
            exercises: [
              {
                question: "Quel signe encadre les paroles d'un dialogue ?",
                options: ["Les guillemets « »", "Le point-virgule ;", "La parenthèse ( )"],
                correctOption: "Les guillemets « »",
                sentenceComplete: "Le capitaine annonça : « Nous partons demain. »",
                explanationSteps: [
                  "Les guillemets s'ouvrent avant la première parole.",
                  "Ils se ferment après la dernière parole.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm1-grammaire-19-voix-active-passive",
            title: "La voix active et la voix passive",
            objective:
              "Distinguer la voix active et la voix passive et repérer le complément d'agent.",
            rule: "Une phrase est à la voix active quand le sujet fait l'action : le vent pousse les nuages. Elle est à la voix passive quand le sujet subit l'action : les nuages sont poussés par le vent. À la voix passive, le verbe est conjugué avec l'auxiliaire être et l'action est souvent précisée par un complément d'agent introduit par « par » ou « de ».",
            examples: [
              { label: "Voix active", sentence: "Le vent pousse les nuages." },
              { label: "Voix passive", sentence: "Les nuages sont poussés par le vent." },
              { label: "Complément d'agent", sentence: "Le tableau a été peint par un artiste." },
              { label: "Sans complément d'agent", sentence: "La maison a été repeinte." },
            ],
            tip: "À la voix passive, le sujet subit l'action et le verbe est conjugué avec l'auxiliaire être !",
            quickCheck: {
              question: "À la voix passive, de quel auxiliaire le verbe est-il accompagné ?",
              options: ["être", "avoir", "aller"],
              correctOption: "être",
            },
            activities: [
              {
                title: "Reconnaître la voix",
                prompt: "« Les nuages sont poussés par le vent. » est une phrase :",
                options: ["À la voix passive", "À la voix active"],
                correctOption: "À la voix passive",
                explanation: "Le sujet « les nuages » subit l'action et le verbe est conjugué avec « être ».",
              },
              {
                title: "Repérer le complément d'agent",
                prompt: "Dans « Le tableau a été peint par un artiste. », quel est le complément d'agent ?",
                options: ["par un artiste", "Le tableau", "a été peint"],
                correctOption: "par un artiste",
                explanation: "Le complément d'agent, introduit par « par », indique qui fait l'action.",
              },
            ],
            exercises: [
              {
                question: "Quelle phrase est à la voix passive ?",
                options: [
                  "Les cordages sont attachés par les marins.",
                  "Les marins attachent les cordages.",
                  "Les marins n'attachent pas les cordages.",
                ],
                correctOption: "Les cordages sont attachés par les marins.",
                sentenceComplete: "Les cordages sont attachés par les marins (complément d'agent).",
                explanationSteps: [
                  "Le sujet « les cordages » subit l'action.",
                  "Le verbe est conjugué avec l'auxiliaire être : « sont attachés ».",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "cm1-grammaire-20-propositions",
            title: "Les propositions",
            objective:
              "Distinguer phrase simple et phrase complexe et repérer les propositions.",
            rule: "Une phrase simple contient un seul verbe conjugué : elle ne forme qu'une seule proposition. Une phrase complexe contient plusieurs verbes conjugués : elle est formée de plusieurs propositions. Les propositions peuvent être reliées par la ponctuation, par une conjonction de coordination (mais, ou, et, donc, or, ni, car) ou par un mot subordonnant (quand, que, qui, parce que...).",
            examples: [
              { label: "Phrase simple", sentence: "Le navire quitte le port." },
              { label: "Phrase complexe avec « et »", sentence: "Le navire quitte le port et les marins s'installent." },
              { label: "Phrase complexe avec deux-points", sentence: "Le vent se lève : les vagues grossissent." },
              { label: "Phrase complexe avec subordonnant", sentence: "Quand la tempête arrive, les bateaux rentrent au port." },
            ],
            tip: "Compte les verbes conjugués : un verbe = une proposition !",
            quickCheck: {
              question: "Combien de propositions contient une phrase avec deux verbes conjugués ?",
              options: ["Deux propositions", "Une seule proposition", "Trois propositions"],
              correctOption: "Deux propositions",
            },
            activities: [
              {
                title: "Phrase simple ou complexe ?",
                prompt: "« Le navire quitte le port. » est une phrase :",
                options: ["Simple", "Complexe"],
                correctOption: "Simple",
                explanation: "Il n'y a qu'un seul verbe conjugué : « quitte ».",
              },
              {
                title: "Compter les propositions",
                prompt: "Combien de propositions dans « Le vent se lève et les vagues grossissent. » ?",
                options: ["Deux", "Une", "Trois"],
                correctOption: "Deux",
                explanation: "Il y a deux verbes conjugués (« se lève » et « grossissent ») : deux propositions.",
              },
            ],
            exercises: [
              {
                question: "Quelle phrase est complexe ?",
                options: [
                  "Le vent se lève et les vagues grossissent.",
                  "Le vent se lève.",
                  "Les vagues grossissent.",
                ],
                correctOption: "Le vent se lève et les vagues grossissent.",
                sentenceComplete: "Le vent se lève (proposition 1) et les vagues grossissent (proposition 2).",
                explanationSteps: [
                  "La phrase contient deux verbes conjugués.",
                  "Elle est formée de deux propositions reliées par « et ».",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "cm1-grammaire-21-fin-de-ligne",
            title: "En fin de ligne",
            objective:
              "Savoir où couper un mot en fin de ligne et où placer la ponctuation.",
            rule: "En fin de ligne, on peut couper un mot entre deux syllabes ou entre deux consonnes doubles. La coupure est marquée par un trait d'union en fin de ligne ; on n'en met jamais au début de la ligne suivante. On ne coupe pas : les mots d'une seule syllabe, les noms propres et les noms de famille. La ponctuation ne doit jamais apparaître en début de ligne et on ne laisse jamais une apostrophe seule en fin de ligne. On peut aussi couper un mot déjà composé à son trait d'union.",
            examples: [
              { label: "Entre syllabes", sentence: "un navigateur → un navi- / gateur" },
              { label: "Consonnes doubles", sentence: "une tempête → une tem- / pête" },
              { label: "À ne pas couper", sentence: "le port, un marin, Copenhague, Jules Verne" },
              { label: "Aux traits d'union", sentence: "c'est-à-dire → c'est- / à-dire" },
            ],
            tip: "Tape dans tes mains pour trouver les syllabes, puis coupe entre deux syllabes !",
            quickCheck: {
              question: "Où peut-on couper le mot « navigateur » ?",
              options: ["navi- / gateur", "navig- / ateur", "n- / avigateur"],
              correctOption: "navi- / gateur",
            },
            activities: [
              {
                title: "Couper un mot",
                prompt: "Quelle coupure est correcte pour « capitaine » ?",
                options: ["capi- / taine", "capit- / aine", "c- / apitaine"],
                correctOption: "capi- / taine",
                explanation: "On coupe entre deux syllabes : ca / pi / taine.",
              },
              {
                title: "Peut-on couper ?",
                prompt: "Quel mot ne peut pas être coupé en fin de ligne ?",
                options: ["port", "capitaine", "navigateur"],
                correctOption: "port",
                explanation: "On ne coupe jamais un mot d'une seule syllabe.",
              },
            ],
            exercises: [
              {
                question: "Quelle coupure de « tempête » est correcte ?",
                options: ["tem- / pête", "temp- / ête", "t- / empête"],
                correctOption: "tem- / pête",
                sentenceComplete: "une tem- / pête",
                explanationSteps: [
                  "« tempête » se coupe entre la consonne m et la consonne p.",
                  "On écrit donc tem- en fin de ligne et pête au début de la suivante.",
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
  // 2. ORTHOGRAPHE — 2 chapitres, 29 leçons (Manuel CM1 pp. 44–68)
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
          "L'écriture des mots : invariables, homonymes, sons, dérivation, accents et terminaisons.",
        lessons: [
          {
            number: 1,
            slug: "cm1-ortho-01-a-quoi-sert-orthographe",
            title: "À quoi sert l'orthographe ?",
            objective:
              "Comprendre l'importance de l'orthographe et connaître les outils pour l'améliorer.",
            rule: "L'orthographe réunit les règles qui permettent d'écrire correctement les mots et les phrases. Bien orthographier permet d'être compris sans hésitation et de montrer que l'on maîtrise la langue. Pour progresser, on apprend les règles, on relit son texte, on utilise le dictionnaire et les fiches outils, et on corrige ses erreurs en les classant : erreurs de son, de lettre muette, d'accent, d'accord, de conjugaison...",
            examples: [
              { label: "Orthographe lexicale", sentence: "L'écriture des mots : un navire, une tempête, l'horizon" },
              { label: "Orthographe grammaticale", sentence: "Les accords et les homophones : les marins sont arrivés" },
              { label: "Les outils", sentence: "le dictionnaire, les fiches outils, les tableaux de conjugaison" },
              { label: "Se relire", sentence: "Relire son texte permet de repérer ses erreurs." },
            ],
            tip: "Relis toujours ton texte à voix basse et vérifie : les sons, les accents, les accords et les majuscules !",
            quickCheck: {
              question: "À quoi sert l'orthographe ?",
              options: [
                "À écrire correctement pour être bien compris",
                "À écrire seulement plus vite",
                "À compter les mots d'un texte",
              ],
              correctOption: "À écrire correctement pour être bien compris",
            },
            songTitle: "Le chant de l'orthographe",
            songLyrics:
              "Un mot s'écrit avec attention,\nSes lettres, ses accents, son compagnon.\nAccord ou son, majuscule ou trait,\nJe relis mon texte et je progresse vraiment !\nLe dictionnaire est mon ami fidèle,\nIl éclaire mes mots d'une lumière nouvelle !",
            activities: [
              {
                title: "Classer une erreur",
                prompt: "Dans « les marin sont parti », quelle erreur a été commise ?",
                options: ["Un accord au pluriel", "Une erreur de son", "Une erreur d'accent"],
                correctOption: "Un accord au pluriel",
                explanation: "Les noms et les participes passés doivent s'accorder au pluriel : les marins sont partis.",
              },
              {
                title: "Les outils",
                prompt: "Quel outil utilise-t-on pour vérifier l'orthographe d'un mot ?",
                options: ["Le dictionnaire", "Le compas", "Le chronomètre"],
                correctOption: "Le dictionnaire",
                explanation: "Le dictionnaire donne l'orthographe exacte des mots.",
              },
            ],
            exercises: [
              {
                question: "Quel est le meilleur réflexe après avoir écrit un texte ?",
                options: ["Se relire pour repérer ses erreurs", "Recopier le texte sans le lire", "Effacer les mots difficiles"],
                correctOption: "Se relire pour repérer ses erreurs",
                sentenceComplete: "Je me relis pour corriger mes erreurs.",
                explanationSteps: [
                  "Se relire permet de vérifier les sons, les accents et les accords.",
                  "On progresse en comprenant et en corrigeant ses erreurs.",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm1-ortho-02-mots-invariables",
            title: "Mots et locutions invariables",
            objective:
              "Reconnaître et écrire correctement les mots et locutions invariables.",
            rule: "Les mots invariables ne changent jamais d'orthographe, quels que soient le genre, le nombre ou le temps de la phrase. Beaucoup de prépositions, d'adverbes et de conjonctions sont invariables : hier, aujourd'hui, demain, tôt, tard, ici, là, loin, très, trop, beaucoup, souvent, toujours, jamais, quand, comment, pourquoi, parce que, autrefois, aussitôt, peut-être. Une locution est un groupe de mots qui joue le rôle d'un seul mot : au-dessus, au-dessous, c'est-à-dire, tout à coup, à travers, par ici.",
            examples: [
              { label: "Mots invariables", sentence: "hier, tôt, tard, très, trop, souvent, jamais" },
              { label: "Locutions invariables", sentence: "au-dessus, au-dessous, tout à coup, à travers" },
              { label: "Conjonctions", sentence: "quand, parce que, pour que, afin que" },
              { label: "Locution avec trait d'union", sentence: "c'est-à-dire, peut-être, jusqu'à" },
            ],
            tip: "Les mots invariables s'apprennent par cœur : ils ne prennent jamais de marque d'accord !",
            quickCheck: {
              question: "Pourquoi « demain » est-il un mot invariable ?",
              options: [
                "Parce qu'il ne change jamais d'orthographe",
                "Parce qu'il est toujours au pluriel",
                "Parce qu'il prend toujours un accent",
              ],
              correctOption: "Parce qu'il ne change jamais d'orthographe",
            },
            activities: [
              {
                title: "Bien orthographier une locution",
                prompt: "Quelle locution est correctement orthographiée ?",
                options: ["tout à coup", "tout a coup", "tous à coup"],
                correctOption: "tout à coup",
                explanation: "« tout à coup » est une locution invariable : tout, à et coup gardent leur orthographe.",
              },
              {
                title: "Repérer un mot invariable",
                prompt: "Dans « Il part tôt à travers les champs. », quels mots sont invariables ?",
                options: ["tôt et à travers", "part et champs", "Il et les"],
                correctOption: "tôt et à travers",
                explanation: "« tôt » et la locution « à travers » ne changent jamais d'orthographe.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["peut-être", "peut être", "peût-être"],
                correctOption: "peut-être",
                sentenceComplete: "Peut-être reviendra-t-il demain.",
                explanationSteps: [
                  "« peut-être » est une locution invariable qui prend un trait d'union.",
                  "On ne l'écrit jamais avec un espace.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm1-ortho-03-infinitif-3e-groupe",
            title: "L'infinitif des verbes du 3e groupe",
            objective:
              "Reconnaître et écrire correctement l'infinitif des verbes du 3e groupe.",
            rule: "Les verbes du 3e groupe ont un infinitif en -ir, en -oir ou en -re (parfois -ire ou -ire). Leur conjugaison est irrégulière : il faut apprendre leur infinitif par cœur. On les reconnaît aux lettres finales de l'infinitif : -dre (prendre, vendre, perdre, rendre), -tre (mettre, connaître, naître), -ivre/-uire (vivre, suivre, conduire, construire), -oir (voir, pouvoir, vouloir, devoir, savoir, recevoir), -ir (partir, venir, tenir, ouvrir, offrir, courir), -ire (écrire, dire, lire, rire), -aire (plaire, faire).",
            examples: [
              { label: "-dre", sentence: "prendre, vendre, perdre, rendre, entendre" },
              { label: "-tre", sentence: "mettre, connaître, naître, battre" },
              { label: "-oir", sentence: "voir, pouvoir, vouloir, devoir, savoir, recevoir" },
              { label: "-ir", sentence: "partir, venir, tenir, ouvrir, offrir, courir" },
              { label: "-ire / -uire", sentence: "écrire, dire, lire, conduire, construire" },
            ],
            tip: "Les verbes du 3e groupe ne prennent jamais -er ni -issons : leur infinitif est irrégulier !",
            quickCheck: {
              question: "À quel groupe appartient le verbe « prendre » ?",
              options: ["3e groupe", "1er groupe", "2e groupe"],
              correctOption: "3e groupe",
            },
            activities: [
              {
                title: "Trouver l'infinitif",
                prompt: "Quel est l'infinitif du verbe « il écrit » ?",
                options: ["écrire", "écrir", "écrier"],
                correctOption: "écrire",
                explanation: "Le verbe « écrire » se termine par -ire : c'est un verbe du 3e groupe.",
              },
              {
                title: "Reconnaître le groupe",
                prompt: "Quel verbe appartient au 3e groupe ?",
                options: ["vendre", "chanter", "grandir (nous grandissons)"],
                correctOption: "vendre",
                explanation: "« vendre » se termine par -dre : c'est un verbe du 3e groupe.",
              },
            ],
            exercises: [
              {
                question: "Quel est l'infinitif du verbe « nous partons » ?",
                options: ["partir", "partre", "partoir"],
                correctOption: "partir",
                sentenceComplete: "Quitter un endroit, c'est partir.",
                explanationSteps: [
                  "On utilise la formule « il faut... » : il faut partir.",
                  "« partir » se termine par -ir sans former « nous -issons » : c'est un verbe du 3e groupe.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm1-ortho-04-pluriel-noms",
            title: "Le pluriel des noms",
            objective:
              "Appliquer les règles générales et particulières du pluriel des noms.",
            rule: "En général, les noms au pluriel prennent un -s : les navires, les vagues. Les noms terminés par -s, -x ou -z ne changent pas : un pays → des pays, une croix → des croix. Les noms en -eau et en -au prennent un -x : un château → des châteaux, un tuyau → des tuyaux. Les noms en -al prennent -aux : un animal → des animaux, sauf quelques exceptions comme bal, carnaval, festival, récital, chacal qui prennent un -s. Les noms en -ou prennent -s, sauf bijou, caillou, chou, genou, hibou, joujou et pou qui prennent un -x.",
            examples: [
              { label: "Règle générale", sentence: "les navires, les vagues, les marins" },
              { label: "-s, -x, -z invariables", sentence: "un pays → des pays, une croix → des croix" },
              { label: "-eau, -au → -x", sentence: "un château → des châteaux, un tuyau → des tuyaux" },
              { label: "-al → -aux", sentence: "un animal → des animaux, un cheval → des chevaux" },
              { label: "-ou → -s (sauf 7 mots)", sentence: "un bijou → des bijoux, un clou → des clous" },
            ],
            tip: "Presque tous les noms prennent un -s au pluriel : attention aux -eau, -au, -al et aux 7 noms en -ou !",
            quickCheck: {
              question: "Quel est le pluriel de « un château » ?",
              options: ["des châteaux", "des châteaus", "des châtaux"],
              correctOption: "des châteaux",
            },
            activities: [
              {
                title: "Mettre au pluriel",
                prompt: "Quel est le pluriel de « un journal » ?",
                options: ["des journaux", "des journals", "des journales"],
                correctOption: "des journaux",
                explanation: "Les noms en -al prennent -aux : des journaux.",
              },
              {
                title: "Les exceptions",
                prompt: "Quel est le pluriel de « un festival » ?",
                options: ["des festivals", "des festivaux", "des festivales"],
                correctOption: "des festivals",
                explanation: "« festival » fait partie des exceptions en -al qui prennent un -s.",
              },
            ],
            exercises: [
              {
                question: "Quel est le pluriel de « un caillou » ?",
                options: ["des cailloux", "des caillous", "des caillou"],
                correctOption: "des cailloux",
                sentenceComplete: "un caillou → des cailloux",
                explanationSteps: [
                  "« caillou » fait partie des 7 noms en -ou qui prennent un -x.",
                  "On écrit donc « des cailloux ».",
                ],
                tip: "Retiens : bijou, caillou, chou, genou, hibou, joujou, pou.",
              },
            ],
          },
          {
            number: 5,
            slug: "cm1-ortho-05-feminin-adjectifs",
            title: "Le féminin des adjectifs",
            objective:
              "Appliquer les règles de formation du féminin des adjectifs.",
            rule: "L'adjectif au masculin s'écrit comme dans le dictionnaire ; au féminin, il prend en général un -e (certain → certaine, chaud → chaude). Les adjectifs en -er font -ère (léger → légère), ceux en -eux font -euse (mystérieux → mystérieuse, respectueux → respectueuse), ceux en -f font -ve (vif → vive, neuf → neuve), ceux en -on/-on font -onne (mignon → mignonne, bon → bonne). Les adjectifs en -et, -el, -en doublent la consonne finale : douillet → douillette, annuel → annuelle, ancien → ancienne. Beaucoup d'adjectifs sont irréguliers : bas → basse, épais → épaisse, gros → grosse, doux → douce, faux → fausse, frais → fraîche, sec → sèche, blanc → blanche, complet → complète, discret → discrète, aigu → aiguë, beau → belle, vieux → vieille, gentil → gentille.",
            examples: [
              { label: "+ e", sentence: "certain → certaine, chaud → chaude" },
              { label: "-er → -ère", sentence: "léger → légère, fier → fière" },
              { label: "-eux → -euse", sentence: "mystérieux → mystérieuse, respectueux → respectueuse" },
              { label: "-f → -ve", sentence: "vif → vive, neuf → neuve" },
              { label: "Consonne doublée", sentence: "douillet → douillette, annuel → annuelle, ancien → ancienne, mignon → mignonne" },
              { label: "Adjectifs irréguliers", sentence: "bas → basse, doux → douce, faux → fausse, frais → fraîche, blanc → blanche, gentil → gentille, vieux → vieille" },
            ],
            tip: "Cherche le féminin que tu entends, puis vérifie comment la consonne finale se transforme !",
            quickCheck: {
              question: "Quel est le féminin de « vif » ?",
              options: ["vive", "vife", "vifve"],
              correctOption: "vive",
            },
            activities: [
              {
                title: "Féminin en -euse",
                prompt: "Quel est le féminin de « mystérieux » ?",
                options: ["mystérieuse", "mystérieuxe", "mystérieux"],
                correctOption: "mystérieuse",
                explanation: "Les adjectifs en -eux deviennent -euse au féminin.",
              },
              {
                title: "Féminin en -enne",
                prompt: "Quel est le féminin de « ancien » ?",
                options: ["ancienne", "anciene", "anciennes"],
                correctOption: "ancienne",
                explanation: "Les adjectifs en -en doublent la consonne finale : ancienne.",
              },
            ],
            exercises: [
              {
                question: "Quel est le féminin de « blanc » ?",
                options: ["blanche", "blance", "blanque"],
                correctOption: "blanche",
                sentenceComplete: "une voile blanche",
                explanationSteps: [
                  "« blanc » est un adjectif irrégulier.",
                  "Son féminin s'écrit « blanche ».",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "cm1-ortho-06-pluriel-adjectifs",
            title: "Le pluriel des adjectifs",
            objective:
              "Accorder les adjectifs au pluriel en genre et en nombre.",
            rule: "Avant de marquer le nombre sur un adjectif, il faut avoir marqué son genre. En général, la marque du pluriel sur un adjectif est un -s (des plantes vigoureuses, des fleurs bleues). Au masculin, les adjectifs terminés par -s ou -x ne changent pas (un écrivain chinois → des écrivains chinois ; un élève paresseux → des élèves paresseux) ; ceux terminés par -al font -aux (un colis postal → des colis postaux) ; ceux terminés par -eau font -eaux (un nouveau projet → des nouveaux projets). Au féminin, la marque du pluriel s'ajoute à la marque du féminin : une plante vigoureuse → des plantes vigoureuses.",
            examples: [
              { label: "Masculin + s", sentence: "un marin hardi → des marins hardis" },
              { label: "-s / -x invariables", sentence: "un écrivain chinois → des écrivains chinois ; un élève paresseux → des élèves paresseux" },
              { label: "-al → -aux", sentence: "un colis postal → des colis postaux" },
              { label: "-eau → -eaux", sentence: "un nouveau projet → des nouveaux projets" },
              { label: "Féminin pluriel", sentence: "une plante vigoureuse → des plantes vigoureuses" },
            ],
            tip: "D'abord le genre, ensuite le nombre : on ajoute la marque du pluriel après celle du féminin !",
            quickCheck: {
              question: "Quel est le pluriel de « un colis postal » ?",
              options: ["des colis postaux", "des colis postals", "des colis postales"],
              correctOption: "des colis postaux",
            },
            activities: [
              {
                title: "Accorder au pluriel",
                prompt: "Quel est le pluriel de « un nouveau projet » ?",
                options: ["des nouveaux projets", "des nouveaux projet", "des nouveauxs projets"],
                correctOption: "des nouveaux projets",
                explanation: "Les adjectifs en -eau font -eaux au masculin pluriel : nouveaux.",
              },
              {
                title: "Adjectif en -eux",
                prompt: "Quel est le pluriel de « un élève paresseux » ?",
                options: ["des élèves paresseux", "des élèves paresseuses", "des élèves paresseus"],
                correctOption: "des élèves paresseux",
                explanation: "L'adjectif en -x ne change pas au masculin pluriel.",
              },
            ],
            exercises: [
              {
                question: "Quel est le pluriel de « une plante vigoureuse » ?",
                options: ["des plantes vigoureuses", "des plantes vigoureux", "des plantes vigoureuse"],
                correctOption: "des plantes vigoureuses",
                sentenceComplete: "des plantes vigoureuses",
                explanationSteps: [
                  "Le nom « plante » est féminin.",
                  "On marque le féminin puis le pluriel : vigoureuses.",
                ],
              },
            ],
          },
          {
            number: 7,
            slug: "cm1-ortho-07-homonymes",
            title: "Les homonymes",
            objective:
              "Reconnaître les homonymes et les distinguer par le sens et la nature.",
            rule: "Les homonymes sont des mots qui se prononcent de la même façon, mais qui n'ont pas le même sens. Le plus souvent, ils n'ont pas la même orthographe et ils peuvent être de natures différentes. Pour les distinguer, on regarde le contexte de la phrase et on remplace le mot par un autre ou on change le genre, le nombre ou le temps.",
            examples: [
              { label: "air / aire / ère / erre", sentence: "l'air que l'on respire (n. m.) ; l'aire d'un aéroport (n. f.) ; une ère nouvelle ; il erre sans but (verbe)" },
              { label: "un champ / un chant", sentence: "un champ de blé / un chant d'oiseau" },
              { label: "le père / perds / perd", sentence: "le père de famille / tu perds ton temps / il perd son livre" },
              { label: "pair / paire", sentence: "un pair d'amis / une paire de chaussures" },
            ],
            tip: "Pour distinguer les homonymes, regarde le sens du mot dans la phrase !",
            quickCheck: {
              question: "Que sont des homonymes ?",
              options: [
                "Des mots qui se prononcent pareil mais n'ont pas le même sens",
                "Des mots qui ont le même sens",
                "Des mots qui s'écrivent toujours pareil",
              ],
              correctOption: "Des mots qui se prononcent pareil mais n'ont pas le même sens",
            },
            activities: [
              {
                title: "Choisir le bon homonyme",
                prompt: "Complète : « L'oiseau chante un ... »",
                options: ["un chant", "un champ"],
                correctOption: "un chant",
                explanation: "« chant » désigne une mélodie ; « champ » désigne un terrain.",
              },
              {
                title: "Choisir le bon homonyme",
                prompt: "Complète : « Les vaches paissent dans le ... »",
                options: ["un champ", "un chant"],
                correctOption: "un champ",
                explanation: "Le champ est une étendue de terre.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Il ... sans but dans la ville. » (errer)",
                options: ["erre", "aire", "ère"],
                correctOption: "erre",
                sentenceComplete: "Il erre sans but dans la ville.",
                explanationSteps: [
                  "Le mot est un verbe : on peut le conjuguer.",
                  "Le verbe « errer » s'écrit « erre » avec deux r.",
                ],
              },
            ],
          },
          {
            number: 8,
            slug: "cm1-ortho-08-mots-acc-aff-app-arr-att",
            title: "Les mots commençant par acc-, aff-, app-, arr-, att-",
            objective:
              "Écrire correctement les mots commençant par acc-, aff-, app-, arr-, att-.",
            rule: "Les mots commençant par le son [a] suivi du son [k], [f], [p] ou [t] s'écrivent très souvent avec une consonne double : acc– (accompagner, un accord, accrocher, l'accueil), aff– (une affaire, affamé, une affiche, affreux), app– (un appareil, l'appel, apporter, apprendre), arr– (arracher, arranger, un arrêt, arroser), att– (attacher, une attaque, atteindre, attirer, attraper). Exceptions : l'académie, l'acajou, l'acrobate, africain, apaiser, apercevoir, l'apéritif, l'apostrophe, arabe, l'araignée, une arête, un atelier, un atome, un atout, atroce.",
            examples: [
              { label: "acc–", sentence: "accompagner, un accord, accrocher, l'accueil" },
              { label: "aff–", sentence: "une affaire, affamé, une affiche, affreux" },
              { label: "app–", sentence: "un appareil, l'appel, apporter, apprendre" },
              { label: "arr–", sentence: "arracher, arranger, un arrêt, arroser" },
              { label: "att–", sentence: "attacher, une attaque, atteindre, attirer, attraper" },
              { label: "Exceptions", sentence: "l'apostrophe, l'araignée, un atelier, atroce, africain" },
            ],
            tip: "On écrit le plus souvent deux consonnes : ac-c, af-f, ap-p, ar-r, at-t !",
            quickCheck: {
              question: "Quel mot est correctement orthographié ?",
              options: ["apprendre", "aprendre", "appprendre"],
              correctOption: "apprendre",
            },
            activities: [
              {
                title: "Choisir la consonne double",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["attraper", "atraper", "attrapper"],
                correctOption: "attraper",
                explanation: "« attraper » prend deux t, mais un seul p.",
              },
              {
                title: "Reconnaître une exception",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["un atelier", "un attelier", "un atellier"],
                correctOption: "un atelier",
                explanation: "« atelier » est une exception : il ne prend qu'un seul t.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["l'araignée", "l'arraignée", "l'araigné"],
                correctOption: "l'araignée",
                sentenceComplete: "l'araignée",
                explanationSteps: [
                  "« araignée » est une exception : elle ne prend qu'un seul r.",
                  "On écrit donc « l'araignée ».",
                ],
              },
            ],
          },          {
            number: 9,
            slug: "cm1-ortho-09-mots-en-h",
            title: "Les mots commençant par h",
            objective:
              "Distinguer le h aspiré du h muet et choisir le bon déterminant.",
            rule: "En français, le h initial peut être aspiré ou muet. Le h aspiré compte comme une consonne : on ne fait pas d'élision et on écrit « le hochet, ce hochet, la hauteur, sa hauteur ». Le h muet compte comme la voyelle qui le suit : on fait l'élision et la liaison, et on écrit « l'hôtel, cet hôtel, l'histoire, ton histoire ». Dans le dictionnaire, les mots à h aspiré sont signalés par un astérisque ou un h en couleur.",
            examples: [
              { label: "h aspiré", sentence: "une hache, une haie, un haricot, un héros, un homard, un hublot, une hutte" },
              { label: "h muet", sentence: "habile, un habit, un hameçon, une hirondelle, une histoire, heureux" },
              { label: "h muet", sentence: "un honneur, un hôpital, un hôtel, une huître, une hygiène" },
              { label: "Déterminants", sentence: "le *hochet, ce *hochet / l'hôtel, cet hôtel / l'histoire, ton histoire" },
            ],
            tip: "Devant un h muet, on dit « l' » ; devant un h aspiré, on dit « le » ou « la » !",
            quickCheck: {
              question: "Comment dit-on correctement ?",
              options: ["l'hôtel", "le hôtel", "le *hôtel"],
              correctOption: "l'hôtel",
            },
            activities: [
              {
                title: "Choisir le déterminant",
                prompt: "Complète : « ... histoire est passionnante. »",
                options: ["Ton", "Ta", "Le"],
                correctOption: "Ton",
                explanation: "Le h de « histoire » est muet : on écrit « ton histoire », comme « l'histoire ».",
              },
              {
                title: "h aspiré ou h muet ?",
                prompt: "Dans « le homard », le h est :",
                options: ["Aspiré", "Muet"],
                correctOption: "Aspiré",
                explanation: "On dit « le homard » et non « l'homard » : le h est aspiré.",
              },
            ],
            exercises: [
              {
                question: "Quel mot s'écrit avec « l' » devant lui ?",
                options: ["l'hôpital", "le hôpital", "la hôpital"],
                correctOption: "l'hôpital",
                sentenceComplete: "Je vais à l'hôpital.",
                explanationSteps: [
                  "Le h de « hôpital » est muet.",
                  "On fait l'élision : l'hôpital.",
                ],
              },
            ],
          },
          {
            number: 10,
            slug: "cm1-ortho-10-son-s",
            title: "Le son [s]",
            objective:
              "Connaître toutes les écritures du son [s] : s, x, c, ss, sc, t, ç.",
            rule: "Le son [s] s'écrit : avec la lettre -s- entre une voyelle et une consonne ou entre deux consonnes (un astre, la dépense, un disque, un escalier, une personne) ; avec -x- dans quelques mots (dix, six, soixante) ; avec -c- devant e et i (un exercice, la douceur, le médecin, la recette) ; avec -ss- entre deux voyelles (un bassin, un hérisson, essayer, un fossé) ; avec -sc- (un adolescent, la piscine, la science) ; avec -t- (attention, une correction, la patience) ; avec -ç- devant a, o et u (agaçant, un soupçon, un glaçon, un commerçant, une façade).",
            examples: [
              { label: "-s-", sentence: "un astre, la dépense, un escalier, une personne" },
              { label: "-x-", sentence: "dix, six, soixante" },
              { label: "-c-", sentence: "un exercice, la douceur, la recette, le médecin" },
              { label: "-ss-", sentence: "un bassin, un hérisson, essayer, un fossé" },
              { label: "-sc-", sentence: "un adolescent, la piscine, la science" },
              { label: "-t-", sentence: "attention, une correction, la patience" },
              { label: "-ç-", sentence: "agaçant, un soupçon, un glaçon, un commerçant, une façade" },
            ],
            tip: "Entre deux voyelles, -ss- pour [s], -s- pour [z] !",
            quickCheck: {
              question: "Comment écrit-on le son [s] devant a, o ou u ?",
              options: ["Avec ç", "Avec c", "Avec ss"],
              correctOption: "Avec ç",
            },
            activities: [
              {
                title: "Repérer l'écriture du son [s]",
                prompt: "Dans « un hérisson », comment écrit-on le son [s] ?",
                options: ["-ss-", "-s-", "-ç-"],
                correctOption: "-ss-",
                explanation: "Le son [s] est entre deux voyelles : on écrit -ss-.",
              },
              {
                title: "Le son [s] en -t-",
                prompt: "Dans « la patience », quelle lettre fait le son [s] ?",
                options: ["t", "c", "s"],
                correctOption: "t",
                explanation: "Dans « patience », c'est la lettre t qui se prononce [s].",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["un soupçon", "un soupcon", "un soupson"],
                correctOption: "un soupçon",
                sentenceComplete: "un soupçon",
                explanationSteps: [
                  "Le son [s] est placé devant o.",
                  "Devant o, il faut une cédille : soupçon.",
                ],
              },
            ],
          },
          {
            number: 11,
            slug: "cm1-ortho-11-son-k",
            title: "Le son [k]",
            objective:
              "Connaître les écritures du son [k] : c, cc, qu, cqu, q, k, ck, ch.",
            rule: "Le son [k] s'écrit : avec la lettre c devant a, o, u ou une consonne (le côté, exact, une activité) ou avec -cc- (accompagner, l'accordéon, accuser, l'occasion, succulent) ; avec -qu- (la queue, un quartier, une perruque, quotidien, le squelette, la banque) ou -cqu- (acquérir, acquiescer) ; avec -q à la fin de quelques mots (cinq, le coq) ; avec -k- dans des mots venus d'autres langues (un joker, le karaté, un képi, un kilomètre, un kimono, un ticket) ou -ck- (le hockey, un ticket) ; avec -ch- (la chorale, un chronomètre, l'orchestre, archaïque). Dans une même famille, on peut trouver -qu- et -c- : compliquer / une complication, la banque / bancaire.",
            examples: [
              { label: "-c-", sentence: "le côté, exact, une activité, une infection" },
              { label: "-cc-", sentence: "accompagner, l'accordéon, accuser, l'occasion, succulent" },
              { label: "-qu- / -cqu-", sentence: "la queue, un quartier, la banque / acquérir, acquiescer" },
              { label: "-q", sentence: "cinq, le coq" },
              { label: "-k- / -ck-", sentence: "un joker, le karaté, un képi, un kilomètre, un ticket, le hockey" },
              { label: "-ch-", sentence: "la chorale, un chronomètre, l'orchestre" },
            ],
            tip: "Le son [k] s'écrit le plus souvent « c » ou « qu » ; le « k » se trouve surtout dans les mots étrangers !",
            quickCheck: {
              question: "Comment s'écrit le son [k] dans « un kilomètre » ?",
              options: ["Avec la lettre k", "Avec la lettre c", "Avec les lettres qu"],
              correctOption: "Avec la lettre k",
            },
            activities: [
              {
                title: "Choisir l'écriture du son [k]",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["une perruque", "une perruqe", "une perrucque"],
                correctOption: "une perruque",
                explanation: "Le son [k] devant e s'écrit -qu- : perruque.",
              },
              {
                title: "La même famille",
                prompt: "Dans « une explication », le son [k] s'écrit avec :",
                options: ["c", "qu", "k"],
                correctOption: "c",
                explanation: "On écrit « expliquer » mais « une explication » : le son [k] change d'écriture dans la famille.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["un chronomètre", "un kronomètre", "un chronomaitre"],
                correctOption: "un chronomètre",
                sentenceComplete: "un chronomètre",
                explanationSteps: [
                  "Dans « chronomètre », le son [k] s'écrit avec « ch ».",
                  "On écrit donc « un chronomètre ».",
                ],
              },
            ],
          },
          {
            number: 12,
            slug: "cm1-ortho-12-e-devant-deux-consonnes",
            title: "e devant deux consonnes",
            objective:
              "Savoir quand mettre ou ne pas mettre d'accent sur le e placé devant deux consonnes.",
            rule: "En règle générale, lorsque la lettre e se trouve devant deux consonnes dans un mot, elle se prononce [ɛ] : il n'y a donc pas besoin d'accent (une bicyclette, un effort, l'étincelle, la gardienne, un insecte, la permission, la silhouette). En fin de mot, devant deux consonnes différentes qui se prononcent ensemble (cl, gl, br, tr, vr, ch...), le e porte un accent grave ou circonflexe : une chèvre, une fenêtre, une règle, un siècle, un zèbre. Si l'on entend le son [e] devant deux consonnes, il faut mettre un accent aigu : un écran, déplier, le détroit, une épreuve. La lettre x compte pour deux consonnes : un examen.",
            examples: [
              { label: "e + deux consonnes = [ɛ]", sentence: "une bicyclette, un effort, un insecte, la permission" },
              { label: "En fin de mot", sentence: "une chèvre, une fenêtre, une règle, un siècle, un zèbre" },
              { label: "Son [e] : accent aigu", sentence: "un écran, déplier, le détroit, une épreuve" },
              { label: "Le x compte pour deux consonnes", sentence: "un examen" },
            ],
            tip: "Devant deux consonnes, le e se prononce [ɛ] : pas besoin d'accent, sauf en fin de mot ou si tu entends [e] !",
            quickCheck: {
              question: "Combien de consonnes compte la lettre x ?",
              options: ["Deux consonnes", "Une consonne", "Trois consonnes"],
              correctOption: "Deux consonnes",
            },
            activities: [
              {
                title: "Faut-il un accent ?",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["un insecte", "un insècte", "un insécte"],
                correctOption: "un insecte",
                explanation: "Devant deux consonnes, le e se prononce [ɛ] sans accent : insecte.",
              },
              {
                title: "En fin de mot",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["une fenêtre", "une fenetre", "une fenétre"],
                correctOption: "une fenêtre",
                explanation: "En fin de mot, devant tr, le e porte un accent circonflexe : fenêtre.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["un écran", "un ècran", "un ecran"],
                correctOption: "un écran",
                sentenceComplete: "un écran",
                explanationSteps: [
                  "On entend le son [e] devant cr.",
                  "Il faut donc un accent aigu : un écran.",
                ],
              },
            ],
          },
          {
            number: 13,
            slug: "cm1-ortho-13-derivation-on-onn",
            title: "La dérivation -on / -onn-",
            objective:
              "Écrire les mots dérivés des noms terminés par -on.",
            rule: "De nombreux noms terminés par -on forment leurs mots dérivés avec -onn- (deux n en plus) : une addition → additionner ; une cloison → cloisonner ; une collection → collectionner, un collectionneur ; une prison → un prisonnier, emprisonner ; une question → un questionnaire ; le savon → savonner, une savonnette ; un son → sonner, une sonnette ; un soupçon → soupçonner, soupçonneux ; un vallon → vallonné. Exceptions : un son → sonore, un violon → un violoniste, une région → régional, une nation → national.",
            examples: [
              { label: "-on → -onn-", sentence: "une addition → additionner" },
              { label: "-on → -onn-", sentence: "une prison → un prisonnier, emprisonner" },
              { label: "-on → -onn-", sentence: "un son → sonner, une sonnette" },
              { label: "-on → -onn-", sentence: "un soupçon → soupçonner, soupçonneux" },
              { label: "Exceptions", sentence: "un son → sonore ; un violon → violoniste ; une nation → national" },
            ],
            tip: "Quand le nom en -on donne un mot dérivé, il double souvent le n : son → sonner !",
            quickCheck: {
              question: "Quel mot est correctement orthographié ?",
              options: ["sonner", "soner", "sonnner"],
              correctOption: "sonner",
            },
            activities: [
              {
                title: "Former le dérivé",
                prompt: "Quel est le mot dérivé de « une addition » ?",
                options: ["additionner", "aditioner", "additioner"],
                correctOption: "additionner",
                explanation: "Le nom « addition » se termine par -on : le dérivé prend deux n.",
              },
              {
                title: "Reconnaître l'exception",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["un violoniste", "un violonniste", "un violonistte"],
                correctOption: "un violoniste",
                explanation: "« violoniste » est une exception : il ne prend qu'un seul n.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["emprisonner", "emprisoner", "emprisonnner"],
                correctOption: "emprisonner",
                sentenceComplete: "Il faut emprisonner le brigand.",
                explanationSteps: [
                  "Le dérivé de « prison » s'écrit avec deux n.",
                  "On écrit donc « emprisonner ».",
                ],
              },
            ],
          },
          {
            number: 14,
            slug: "cm1-ortho-14-noms-masculins-ar",
            title: "Les noms masculins terminés en -ar",
            objective:
              "Orthographier les noms masculins terminés par le son [aʀ].",
            rule: "Les noms masculins terminés par le son [aʀ] s'écrivent le plus souvent -ard : un boulevard, le brouillard, un buvard, un chauffard, un clochard, un dossard, le hasard, un homard, le lard, le léopard, un placard, un poignard, un vieillard. On trouve aussi -ar (un bazar, un car, un cauchemar, un char, un hangar, un nénuphar), -are (un cigare, un phare), -ars (un jars), -arre (un tintamarre) et -art (l'art, le départ, un quart, un rempart).",
            examples: [
              { label: "-ard", sentence: "un boulevard, le brouillard, un placard, un poignard, un vieillard" },
              { label: "-ar", sentence: "un bazar, un cauchemar, un hangar, un nénuphar" },
              { label: "-are / -ars / -arre", sentence: "un cigare, un phare / un jars / un tintamarre" },
              { label: "-art", sentence: "l'art, le départ, un quart, un rempart" },
            ],
            tip: "Le son [aʀ] à la fin d'un nom masculin s'écrit le plus souvent -ard !",
            quickCheck: {
              question: "Comment s'écrit le nom « un placard » ?",
              options: ["-ard", "-ar", "-art"],
              correctOption: "-ard",
            },
            activities: [
              {
                title: "Reconnaître la terminaison",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["un brouillard", "un brouillar", "un brouillart"],
                correctOption: "un brouillard",
                explanation: "« brouillard » se termine par -ard.",
              },
              {
                title: "Une exception",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["un nénuphar", "un nénuphard", "un nénufar"],
                correctOption: "un nénuphar",
                explanation: "« nénuphar » se termine par -ar.",
              },
            ],
            exercises: [
              {
                question: "Quel nom s'écrit avec -art ?",
                options: ["le départ", "le brouillard", "le placard"],
                correctOption: "le départ",
                sentenceComplete: "le départ",
                explanationSteps: [
                  "« départ » se termine par le son [aʀ].",
                  "Il s'écrit avec -art.",
                ],
              },
            ],
          },
          {
            number: 15,
            slug: "cm1-ortho-15-noms-masculins-o",
            title: "Les noms masculins terminés en [o]",
            objective:
              "Connaître les terminaisons des noms masculins en [o] : -eau, -ot, -o, -au, -aud, -aut...",
            rule: "Les noms masculins terminés par le son [o] s'écrivent : -eau (un anneau, un château, un flambeau, un gâteau, un hameau, un râteau, un seau, un taureau, un tonneau, un traîneau, un vaisseau) ; -ot (un bibelot, un canot, le chariot, du gigot, un grelot, un îlot, un lot, un paquebot, un rabot, un sanglot) ; -o (l'écho, un halo, un studio) ; -oc (les crocs, un escroc) ; -op (le galop, du sirop) ; -os (un enclos, un héros, le repos) ; -au (un étau, un joyau, un landau, un noyau, un tuyau) ; -aud (un badaud, un réchaud) ; -aut (un artichaut, un défaut, un saut) ; -aux (un taux). Le suffixe -eau est souvent un diminutif : un lapereau (un petit lapin), un pruneau (une petite prune).",
            examples: [
              { label: "-eau", sentence: "un anneau, un château, un gâteau, un vaisseau, un traîneau" },
              { label: "-ot", sentence: "un canot, un grelot, un paquebot, un rabot" },
              { label: "-o / -oc / -op / -os", sentence: "l'écho, un studio / un escroc / du sirop / le repos, un héros" },
              { label: "-au / -aud / -aut / -aux", sentence: "un tuyau, un joyau / un réchaud / un saut, un défaut / un taux" },
            ],
            tip: "Le son [o] à la fin d'un nom masculin s'écrit souvent -eau ou -ot !",
            quickCheck: {
              question: "Comment s'écrit le son [o] dans « un château » ?",
              options: ["-eau", "-au", "-ot"],
              correctOption: "-eau",
            },
            activities: [
              {
                title: "Reconnaître la terminaison",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["un paquebot", "un paquebeau", "un paquebaut"],
                correctOption: "un paquebot",
                explanation: "« paquebot » se termine par -ot.",
              },
              {
                title: "Le suffixe diminutif",
                prompt: "Quel mot désigne un petit lapin ?",
                options: ["un lapereau", "un lapineau", "un lapero"],
                correctOption: "un lapereau",
                explanation: "Le suffixe -eau forme un diminutif : un lapereau est un petit lapin.",
              },
            ],
            exercises: [
              {
                question: "Quel nom s'écrit avec -au ?",
                options: ["un tuyau", "un château", "un bateau"],
                correctOption: "un tuyau",
                sentenceComplete: "un tuyau",
                explanationSteps: [
                  "« tuyau » se termine par le son [o].",
                  "Il s'écrit avec -au.",
                ],
              },
            ],
          },
          {
            number: 16,
            slug: "cm1-ortho-16-noms-en-war",
            title: "Les noms terminés en [waʀ]",
            objective:
              "Distinguer les noms masculins en -oir et les noms féminins en -oire.",
            rule: "Les noms masculins terminés par le son [waʀ] s'écrivent le plus souvent -oir : un abreuvoir, un accoudoir, un arrosoir, un comptoir, un égouttoir, un entonnoir, un hachoir, un miroir, un perchoir, un tiroir, un trottoir. Les noms féminins s'écrivent -oire : une baignoire, une balançoire, une bouilloire, la gloire, une histoire, une mâchoire, la mémoire, une nageoire, une passoire, une trajectoire, une victoire. Exceptions : quelques noms masculins s'écrivent aussi -oire (un accessoire, un conservatoire, l'ivoire, un laboratoire, un observatoire, un répertoire, un territoire).",
            examples: [
              { label: "Masculins en -oir", sentence: "un arrosoir, un comptoir, un miroir, un tiroir, un trottoir" },
              { label: "Féminins en -oire", sentence: "une baignoire, une balançoire, une histoire, une victoire" },
              { label: "Exceptions masculines", sentence: "un accessoire, un laboratoire, un répertoire, un territoire" },
            ],
            tip: "Masculin = -oir, féminin = -oire : un miroir / une histoire !",
            quickCheck: {
              question: "Comment s'écrit le nom féminin « une ... » (histoire) ?",
              options: ["une histoire", "une histoir", "une histoired"],
              correctOption: "une histoire",
            },
            activities: [
              {
                title: "Masculin ou féminin ?",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["un tiroir", "un tiroire", "un tiroirre"],
                correctOption: "un tiroir",
                explanation: "« tiroir » est un nom masculin : il s'écrit -oir.",
              },
              {
                title: "Une exception masculine",
                prompt: "Quel nom masculin s'écrit avec -oire ?",
                options: ["un laboratoire", "un miroir", "un arrosoir"],
                correctOption: "un laboratoire",
                explanation: "« laboratoire » est une exception : c'est un nom masculin en -oire.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["une nageoire", "une nageoir", "une naghoire"],
                correctOption: "une nageoire",
                sentenceComplete: "une nageoire",
                explanationSteps: [
                  "« nageoire » est un nom féminin.",
                  "Les noms féminins en [waʀ] s'écrivent -oire.",
                ],
              },
            ],
          },
          {
            number: 17,
            slug: "cm1-ortho-17-adverbes-en-ment",
            title: "Les adverbes terminés en -ment",
            objective:
              "Former correctement les adverbes en -ment à partir des adjectifs.",
            rule: "De très nombreux adverbes sont formés à partir d'un adjectif-racine et se terminent par -ment. En règle générale, l'adverbe est formé sur le féminin de l'adjectif : affectueux → affectueusement, amical → amicalement, actif → activement, cruel → cruellement, doux → doucement, fier → fièrement, fou → follement. Pour les adjectifs terminés par -é, -i ou -u, l'adverbe est formé sur le masculin : absolu → absolument, aisé → aisément, hardi → hardiment. Exceptions : gentiment, gaiement.",
            examples: [
              { label: "Féminin de l'adjectif", sentence: "affectueux → affectueusement, doux → doucement" },
              { label: "Féminin de l'adjectif", sentence: "actif → activement, cruel → cruellement, fier → fièrement" },
              { label: "Adjectif en -é, -i, -u", sentence: "absolu → absolument, aisé → aisément, hardi → hardiment" },
              { label: "Exceptions", sentence: "gentil → gentiment, gai → gaiement" },
            ],
            tip: "La plupart du temps, l'adverbe en -ment se forme sur le féminin de l'adjectif !",
            quickCheck: {
              question: "Comment se forme en général un adverbe en -ment ?",
              options: [
                "Sur le féminin de l'adjectif",
                "Sur le masculin de l'adjectif",
                "Sur l'infinitif du verbe",
              ],
              correctOption: "Sur le féminin de l'adjectif",
            },
            activities: [
              {
                title: "Former l'adverbe",
                prompt: "Quel est l'adverbe formé sur « doux » ?",
                options: ["doucement", "douxement", "dousement"],
                correctOption: "doucement",
                explanation: "L'adverbe se forme sur le féminin « douce » : doucement.",
              },
              {
                title: "Adverbe sur le masculin",
                prompt: "Quel est l'adverbe formé sur « aisé » ?",
                options: ["aisément", "aiséement", "aisémment"],
                correctOption: "aisément",
                explanation: "Pour les adjectifs en -é, l'adverbe se forme sur le masculin : aisément.",
              },
            ],
            exercises: [
              {
                question: "Quel est l'adverbe formé sur « cruel » ?",
                options: ["cruellement", "cruelment", "cruelement"],
                correctOption: "cruellement",
                sentenceComplete: "Il traita son adversaire cruellement.",
                explanationSteps: [
                  "Le féminin de « cruel » est « cruelle ».",
                  "On ajoute -ment : cruellement.",
                ],
              },
            ],
          },
          {
            number: 18,
            slug: "cm1-ortho-18-trema",
            title: "Le tréma",
            objective:
              "Savoir quand et où placer le tréma.",
            rule: "Le tréma marque la prononciation séparée de deux voyelles : il se place sur la seconde voyelle et indique qu'elle forme une syllabe à part. On le trouve sur e, i et u : un aïeul, des aïeux, aiguë, une coïncidence, égoïste, exiguë, haïr, l'héroïne, inouï, Israël, la mosaïque, naïf, l'ouïe.",
            examples: [
              { label: "e", sentence: "un aïeul, des aïeux, Israël" },
              { label: "i", sentence: "une coïncidence, égoïste, haïr, l'héroïne, inouï, la mosaïque, naïf" },
              { label: "u", sentence: "aiguë, exiguë, l'ouïe" },
            ],
            tip: "Le tréma se place toujours sur la deuxième des deux voyelles que l'on prononce séparément !",
            quickCheck: {
              question: "Sur quelle voyelle se place le tréma dans « naïf » ?",
              options: ["Le i", "Le a", "Le f"],
              correctOption: "Le i",
            },
            activities: [
              {
                title: "Placer le tréma",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["naïf", "naif", "naîf"],
                correctOption: "naïf",
                explanation: "Le i se prononce séparément du a : il porte un tréma.",
              },
              {
                title: "Tréma sur un u",
                prompt: "Quel mot est correctement orthographié ?",
                options: ["l'ouïe", "l'ouie", "l'oüie"],
                correctOption: "l'ouïe",
                explanation: "Dans « ouïe », le i se prononce séparément du u : le tréma est sur le i.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["une coïncidence", "une coincidence", "une coïncidance"],
                correctOption: "une coïncidence",
                sentenceComplete: "une coïncidence",
                explanationSteps: [
                  "Le i doit être prononcé séparément du o.",
                  "On place donc un tréma sur le i : coïncidence.",
                ],
              },
            ],
          },
          {
            number: 19,
            slug: "cm1-ortho-19-accent-circonflexe",
            title: "L'accent circonflexe",
            objective:
              "Connaître l'emploi de l'accent circonflexe et distinguer des homonymes.",
            rule: "L'accent circonflexe se place sur une voyelle (sauf sur le y). Sur le a et sur le o, il rend ces voyelles longues : drôle, pâle, une voûte. Sur le e, -ê- se prononce [ɛ] : une fenêtre, un hêtre, un rôle, le théâtre. Grâce à l'accent circonflexe, on distingue certains homonymes : sûr / sur, un mur / mûr, notre / le nôtre, il croît / il croit. L'accent circonflexe reflète souvent l'histoire du mot : il marque la disparition d'une lettre, en général un s, que l'on retrouve dans un mot de la même famille : un ancêtre / un geste ancestral, croître / la croissance.",
            examples: [
              { label: "Sur a, o : voyelle longue", sentence: "drôle, pâle, une voûte, un rôle" },
              { label: "Sur e : [ɛ]", sentence: "un hêtre, une fenêtre, le théâtre, une chaîne" },
              { label: "Homonymes", sentence: "sûr / sur, un mur / mûr, notre / le nôtre, il croît / il croit" },
              { label: "Lettre disparue", sentence: "un ancêtre → ancestral ; croître → la croissance" },
            ],
            tip: "L'accent circonflexe sur le a ou le o allonge la voyelle ; sur le e, il se prononce [ɛ] !",
            quickCheck: {
              question: "Sur quelle lettre l'accent circonflexe ne se met-il jamais ?",
              options: ["Le y", "Le a", "Le e"],
              correctOption: "Le y",
            },
            activities: [
              {
                title: "Distinguer des homonymes",
                prompt: "Complète : « Il est ... de lui. »",
                options: ["sûr", "sur"],
                correctOption: "sûr",
                explanation: "« sûr » avec accent circonflexe signifie « certain ».",
              },
              {
                title: "Retrouver la lettre disparue",
                prompt: "Dans « un ancêtre », quel mot de la même famille montre la lettre disparue ?",
                options: ["ancestral", "ancrage", "ancien"],
                correctOption: "ancestral",
                explanation: "L'accent circonflexe de « ancêtre » remplace un s que l'on retrouve dans « ancestral ».",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["le théâtre", "le theatre", "le théatre"],
                correctOption: "le théâtre",
                sentenceComplete: "le théâtre",
                explanationSteps: [
                  "Le a de « théâtre » porte un accent circonflexe.",
                  "On écrit donc « le théâtre ».",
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
          "Les homophones grammaticaux : et/es/est, ou/où, son/sont, à/a/as, ont/on, ce/se...",
        lessons: [
          {
            number: 1,
            slug: "cm1-ortho-20-et-es-est",
            title: "et, es ou est",
            objective:
              "Distinguer « et », « es » et « est » grâce aux remplacements.",
            rule: "« et » est un mot invariable qui relie deux mots ou deux groupes : on peut le remplacer par « et puis ». « est » est le verbe être avec « il, elle, on » : on peut le remplacer par « était ». « es » est le verbe être avec « tu » : on peut le remplacer par « étais ».",
            examples: [
              { label: "est = était", sentence: "Le roman est passionnant. → était passionnant" },
              { label: "es = étais", sentence: "Tu es captivé. → tu étais captivé" },
              { label: "et = et puis", sentence: "Tu lis matin et soir. → matin et puis soir" },
            ],
            tip: "Remplace par « était » ou « étais » : si ça marche, c'est le verbe être ; sinon, écris « et » !",
            quickCheck: {
              question: "Dans « Tu ... captivé », quel mot choisir ?",
              options: ["es", "est", "et"],
              correctOption: "es",
            },
            activities: [
              {
                title: "et = et puis",
                prompt: "Choisis : « Il lit ... relit son texte. »",
                options: ["et", "est", "es"],
                correctOption: "et",
                explanation: "On peut dire « et puis » : c'est le mot invariable « et ».",
              },
              {
                title: "est = était",
                prompt: "Choisis : « Ce roman ... passionnant. »",
                options: ["est", "et", "es"],
                correctOption: "est",
                explanation: "On peut dire « était passionnant » : c'est le verbe être avec « ce roman ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « Tu ... attentif en classe. »",
                options: ["es", "est", "et"],
                correctOption: "es",
                sentenceComplete: "Tu es attentif en classe.",
                explanationSteps: [
                  "Le sujet est « tu ».",
                  "Le verbe être avec « tu » s'écrit « es » (tu étais).",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm1-ortho-21-ou-ou",
            title: "ou ou où",
            objective:
              "Distinguer « ou » (ou bien) de « où » (lieu ou moment).",
            rule: "« ou » sans accent est un mot invariable qui relie deux mots ou deux groupes : on peut le remplacer par « ou bien ». « où » avec accent est un mot invariable qui indique un lieu ou un moment : il ne peut pas être remplacé par « ou bien ».",
            examples: [
              { label: "ou = ou bien", sentence: "À droite ou à gauche ? (= ou bien)" },
              { label: "où = lieu", sentence: "Je ne sais plus où aller." },
              { label: "où = moment", sentence: "Le jour où il est arrivé." },
            ],
            tip: "Si tu peux dire « ou bien », écris « ou » sans accent !",
            quickCheck: {
              question: "Dans « Je ne sais plus ... aller », quel mot choisir ?",
              options: ["où", "ou"],
              correctOption: "où",
            },
            activities: [
              {
                title: "ou = ou bien",
                prompt: "Choisis : « Tu veux du thé ... du café ? »",
                options: ["ou", "où"],
                correctOption: "ou",
                explanation: "On peut dire « ou bien » : il n'y a pas d'accent.",
              },
              {
                title: "où = lieu",
                prompt: "Choisis : « ... as-tu mis ton cartable ? »",
                options: ["Où", "Ou"],
                correctOption: "Où",
                explanation: "Le mot indique un lieu : il prend un accent.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Il ne sait pas ... il a laissé ses affaires. »",
                options: ["où", "ou"],
                correctOption: "où",
                sentenceComplete: "Il ne sait pas où il a laissé ses affaires.",
                explanationSteps: [
                  "On ne peut pas remplacer par « ou bien ».",
                  "Le mot indique un lieu : il s'écrit « où » avec un accent.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm1-ortho-22-son-sont",
            title: "son ou sont",
            objective:
              "Distinguer le déterminant possessif « son » du verbe « sont ».",
            rule: "« son » est un déterminant possessif : il est placé devant un nom et on peut le remplacer par « mon ». « sont » est le verbe être conjugué au présent avec le sujet « ils » ou « elles » : on peut le remplacer par « étaient ».",
            examples: [
              { label: "son = mon", sentence: "Il range son cartable. → mon cartable" },
              { label: "sont = étaient", sentence: "Les élèves sont attentifs. → étaient attentifs" },
              { label: "Devant un nom", sentence: "son cartable (un seul cartable) / ils sont attentifs (verbe être)" },
            ],
            tip: "Remplace par « étaient » : si c'est possible, écris « sont » !",
            quickCheck: {
              question: "Dans « Les livres ... neufs », quel mot choisir ?",
              options: ["sont", "son"],
              correctOption: "sont",
            },
            activities: [
              {
                title: "son (mon)",
                prompt: "Choisis : « Léa a oublié ... cahier. »",
                options: ["son", "sont"],
                correctOption: "son",
                explanation: "On peut dire « mon cahier » : c'est le déterminant possessif « son ».",
              },
              {
                title: "sont (étaient)",
                prompt: "Choisis : « Les enfants ... dans la cour. »",
                options: ["sont", "son"],
                correctOption: "sont",
                explanation: "On peut dire « étaient dans la cour » : c'est le verbe être.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Paul et Marie ... amis. »",
                options: ["sont", "son"],
                correctOption: "sont",
                sentenceComplete: "Paul et Marie sont amis.",
                explanationSteps: [
                  "On peut remplacer par « étaient amis ».",
                  "Le verbe être avec « ils » s'écrit « sont ».",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm1-ortho-23-a-a-as",
            title: "à, a ou as",
            objective:
              "Distinguer « à » (mot invariable) de « a » et « as » (verbe avoir).",
            rule: "« a » est le verbe avoir avec « il, elle, on » : on peut le remplacer par « avait ». « as » est le verbe avoir avec « tu » : on peut le remplacer par « avais ». « à » avec accent est un mot invariable qui indique souvent un lieu, un moment ou un moyen : il ne peut pas être remplacé par « avait ».",
            examples: [
              { label: "a = avait", sentence: "Il a un livre. → il avait un livre" },
              { label: "as = avais", sentence: "Tu as un livre. → tu avais un livre" },
              { label: "à (invariable)", sentence: "Je vais à la bibliothèque. / un sac à dos" },
            ],
            tip: "Remplace par « avait » : si ça marche, écris « a » ; sinon, écris « à » !",
            quickCheck: {
              question: "Dans « Il ... un beau cartable », quel mot choisir pour le verbe ?",
              options: ["a", "à", "as"],
              correctOption: "a",
            },
            activities: [
              {
                title: "a = avait",
                prompt: "Choisis : « Elle ... un nouveau vélo. »",
                options: ["a", "à", "as"],
                correctOption: "a",
                explanation: "On peut dire « avait » : c'est le verbe avoir.",
              },
              {
                title: "à = invariable",
                prompt: "Choisis : « Je vais ... l'école. »",
                options: ["à", "a", "as"],
                correctOption: "à",
                explanation: "On ne peut pas dire « avait » : c'est le mot invariable « à ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « Tu ... raison. »",
                options: ["as", "a", "à"],
                correctOption: "as",
                sentenceComplete: "Tu as raison.",
                explanationSteps: [
                  "Le sujet est « tu ».",
                  "Le verbe avoir avec « tu » s'écrit « as » (tu avais).",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "cm1-ortho-24-ont-on",
            title: "ont, on, on n'",
            objective:
              "Distinguer le verbe « ont » du pronom « on » et de sa forme négative « on n' ».",
            rule: "« ont » est le verbe avoir avec « ils » ou « elles » : on peut le remplacer par « avaient ». « on » est un pronom personnel indéfini à la 3e personne du singulier : on peut le remplacer par « il » (ou par un autre sujet singulier). À la forme négative, le pronom « on » s'écrit « on n' » devant une voyelle ou un h muet : on n'a pas, on n'oublie pas.",
            examples: [
              { label: "ont = avaient", sentence: "Les élèves ont un cahier. → avaient un cahier" },
              { label: "on = il", sentence: "On travaille en silence. → il travaille en silence" },
              { label: "on n' (négation)", sentence: "On n'a pas le temps. / On n'oublie jamais cette leçon." },
            ],
            tip: "Remplace par « avaient » : si ça marche, écris « ont » ; sinon, c'est « on » !",
            quickCheck: {
              question: "Dans « Les enfants ... faim », quel mot choisir ?",
              options: ["ont", "on"],
              correctOption: "ont",
            },
            activities: [
              {
                title: "ont = avaient",
                prompt: "Choisis : « Ils ... beaucoup de travail. »",
                options: ["ont", "on"],
                correctOption: "ont",
                explanation: "On peut dire « avaient beaucoup de travail » : c'est le verbe avoir.",
              },
              {
                title: "on = il",
                prompt: "Choisis : « ... travaille en silence. »",
                options: ["On", "Ont"],
                correctOption: "On",
                explanation: "On peut dire « il travaille en silence » : c'est le pronom « on ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « ... n'a pas le droit de crier. »",
                options: ["On", "Ont"],
                correctOption: "On",
                sentenceComplete: "On n'a pas le droit de crier.",
                explanationSteps: [
                  "Le mot est le pronom personnel sujet « on ».",
                  "À la forme négative, on écrit « on n' » devant la voyelle : on n'a pas.",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "cm1-ortho-25-ce-se",
            title: "ce, se",
            objective:
              "Distinguer le déterminant démonstratif « ce » du pronom réfléchi « se ».",
            rule: "« ce » est un déterminant démonstratif placé devant un nom masculin singulier : ce sportif, ce livre, ce matin. On peut le remplacer par « le » (ou « cet » devant une voyelle). « ce » peut aussi être un pronom démonstratif qui signifie « cela » : ce sera le début de la course. « se » est un pronom réfléchi qui fait partie d'un verbe pronominal : il se concentre, elle se lave, ils se sont échappés. Il se place toujours devant un verbe. Devant un nom, on écrit « ce » ; devant un verbe pronominal, on écrit « se ».",
            examples: [
              { label: "ce = déterminant", sentence: "Ce sportif se concentre. → le sportif" },
              { label: "ce = cela", sentence: "Bientôt, ce sera le début de la course. → cela sera le début" },
              { label: "se = pronom réfléchi", sentence: "Il se prépare. → je me prépare, tu te prépares : le pronom suit la personne" },
              { label: "Devant un nom", sentence: "Ce matin, le ciel est dégagé." },
            ],
            tip: "Devant un nom, écris « ce » (remplaçable par « le ») ; devant un verbe pronominal, écris « se ».",
            quickCheck: {
              question: "Dans « Il ... concentre sur son exercice », quel mot écrire ?",
              options: ["se", "ce"],
              correctOption: "se",
            },
            activities: [
              {
                title: "ce = déterminant",
                prompt: "Choisis : « ... livre est passionnant. »",
                options: ["Ce", "Se"],
                correctOption: "Ce",
                explanation: "On peut dire « le livre » : c'est le déterminant démonstratif « ce ».",
              },
              {
                title: "se = pronom réfléchi",
                prompt: "Choisis : « Les élèves ... préparent à l'examen. »",
                options: ["se", "ce"],
                correctOption: "se",
                explanation: "Il fait partie du verbe pronominal « se préparer ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « Julie ... demande si elle a bien révisé. »",
                options: ["se", "ce"],
                correctOption: "se",
                sentenceComplete: "Julie se demande si elle a bien révisé.",
                explanationSteps: [
                  "Le mot accompagne le verbe pronominal « se demander ».",
                  "Devant un verbe, on écrit le pronom réfléchi « se ».",
                ],
              },
            ],
          },
          {
            number: 7,
            slug: "cm1-ortho-26-peu-peux-peut",
            title: "peu, peux, peut",
            objective:
              "Distinguer l'adverbe « peu » du verbe pouvoir au présent (« peux », « peut »).",
            rule: "« peux » et « peut » sont le verbe pouvoir au présent : « peux » avec je et tu (je peux, tu peux), « peut » avec il, elle, on (il peut, elle peut, on peut). On peut les remplacer par « pouvais » ou « pouvait ». « peu » est un adverbe de quantité invariable : il signifie « pas beaucoup » (il est peu méfiant). Il fait partie de locutions : à peu près, peu à peu, depuis peu, sous peu, un peu.",
            examples: [
              { label: "peux = je, tu", sentence: "Je peux descendre dans le puits. / Tu peux m'aider ?" },
              { label: "peut = il, elle, on", sentence: "Le Bouc peut-il sortir seul du puits ?" },
              { label: "peu = pas beaucoup", sentence: "Le Bouc est peu méfiant. → pas beaucoup méfiant" },
              { label: "Locutions", sentence: "à peu près, peu à peu, depuis peu, sous peu, un peu" },
            ],
            tip: "Remplace par « pouvais » ou « pouvait » : si ça marche, c'est le verbe pouvoir (« peux » ou « peut ») ; sinon, c'est l'adverbe « peu ».",
            quickCheck: {
              question: "Dans « Il ... venir avec nous », quel mot choisir ?",
              options: ["peut", "peux", "peu"],
              correctOption: "peut",
            },
            activities: [
              {
                title: "peu = pas beaucoup",
                prompt: "Choisis : « Il mange ... de légumes. »",
                options: ["peu", "peux", "peut"],
                correctOption: "peu",
                explanation: "On ne peut pas dire « mange pouvait » : « peu » est un adverbe de quantité, toujours invariable.",
              },
              {
                title: "peux = tu",
                prompt: "Choisis : « Tu ... fermer la fenêtre, s'il te plaît ? »",
                options: ["peux", "peut", "peu"],
                correctOption: "peux",
                explanation: "Avec « tu », le verbe pouvoir s'écrit « peux » (tu pouvais).",
              },
            ],
            exercises: [
              {
                question: "Complète : « Je ... participer à la sortie scolaire. »",
                options: ["peux", "peut", "peu"],
                correctOption: "peux",
                sentenceComplete: "Je peux participer à la sortie scolaire.",
                explanationSteps: [
                  "Le sujet est « je ».",
                  "Le verbe pouvoir au présent s'écrit « peux » (je pouvais).",
                ],
              },
            ],
          },
          {
            number: 8,
            slug: "cm1-ortho-27-la-la",
            title: "la, l'a, l'as, là, las",
            objective:
              "Distinguer les différents mots qui se prononcent [la] : la, l'a, l'as, là, las.",
            rule: "« la » peut être un déterminant devant un nom féminin (la tante de Tom) ou un pronom personnel COD devant un verbe (ils la rejoignent). « l'a » et « l'as » sont formés du pronom « le/la » élidé et du verbe avoir : « l'a » avec il, elle, on (il l'a mis → il l'avait mis), « l'as » avec tu (tu l'as vu → tu l'avais vu). « là » est un adverbe de lieu invariable : qui est là ? ces aventures-là. « las » est un adjectif qui signifie « fatigué » : le maître d'école est las.",
            examples: [
              { label: "la = déterminant", sentence: "Emily est la tante de Tom. → une tante" },
              { label: "la = pronom", sentence: "Les enfants la rejoignent. → les enfants le rejoignent" },
              { label: "l'a / l'as = avoir", sentence: "Il l'a mis dans une boîte. → il l'avait mis / Tu l'as déjà rencontré ? → tu l'avais déjà rencontré" },
              { label: "là = lieu", sentence: "Qui est là ? / Ces aventures-là sont passionnantes !" },
              { label: "las = fatigué", sentence: "Le maître d'école est las." },
            ],
            tip: "Remplace par « avais » ou « avait » : si ça marche, écris « l'as » ou « l'a » ; si c'est un lieu, écris « là ».",
            quickCheck: {
              question: "Dans « Tu ... vu ce matin ? » (tu l'avais vu), quel mot écrire ?",
              options: ["l'as", "la", "là"],
              correctOption: "l'as",
            },
            activities: [
              {
                title: "l'a = il l'avait",
                prompt: "Choisis : « Tom a ramassé un grillon et il ... mis dans une boîte. »",
                options: ["l'a", "la", "là"],
                correctOption: "l'a",
                explanation: "On peut dire « il l'avait mis » : c'est le pronom « l' » suivi de l'auxiliaire avoir.",
              },
              {
                title: "là = lieu",
                prompt: "Choisis : « Qui est ... ? »",
                options: ["là", "la", "l'a"],
                correctOption: "là",
                explanation: "« là » est un adverbe de lieu invariable.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Les enfants ... rejoignent après l'école. »",
                options: ["la", "l'a", "là"],
                correctOption: "la",
                sentenceComplete: "Les enfants la rejoignent après l'école.",
                explanationSteps: [
                  "Le mot remplace un nom féminin devant un verbe.",
                  "C'est le pronom personnel COD « la » (les enfants le rejoignent).",
                ],
              },
            ],
          },
          {
            number: 9,
            slug: "cm1-ortho-28-leur-leurs",
            title: "leur, leurs",
            objective:
              "Distinguer le déterminant possessif « leur / leurs » du pronom personnel « leur ».",
            rule: "« leur » est un déterminant possessif au singulier : il ne prend jamais de s devant un nom singulier (leur chef, leur lance). « leurs » est le déterminant possessif au pluriel devant un nom au pluriel (leurs voisins, leurs questions). Placé devant un verbe, « leur » est un pronom personnel invariable : il leur montre des moutons (on peut le remplacer par « lui » : il lui montre).",
            examples: [
              { label: "leur + nom singulier", sentence: "Les Lilliputiens obéissent à leur chef. / Ils menacent Gulliver de leur lance." },
              { label: "leurs + nom pluriel", sentence: "Ils agacent Gulliver avec leurs questions." },
              { label: "leur pronom", sentence: "Il leur montre des moutons miniatures. → il lui montre des moutons" },
            ],
            tip: "Devant un verbe, « leur » ne prend jamais de s. Devant un nom au pluriel, on écrit « leurs ».",
            quickCheck: {
              question: "Dans « Ils rangent ... affaires », quel mot choisir ?",
              options: ["leurs", "leur"],
              correctOption: "leurs",
            },
            activities: [
              {
                title: "leur + nom singulier",
                prompt: "Choisis : « Les élèves obéissent à ... maître. »",
                options: ["leur", "leurs"],
                correctOption: "leur",
                explanation: "Le nom « maître » est au singulier : le déterminant possessif ne prend pas de s.",
              },
              {
                title: "leur + verbe",
                prompt: "Choisis : « Le maître ... donne les consignes. »",
                options: ["leur", "leurs"],
                correctOption: "leur",
                explanation: "Placé devant un verbe, « leur » est un pronom personnel invariable.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Les enfants préparent ... cartables. »",
                options: ["leurs", "leur"],
                correctOption: "leurs",
                sentenceComplete: "Les enfants préparent leurs cartables.",
                explanationSteps: [
                  "Le déterminant possessif est placé devant un nom au pluriel : « cartables ».",
                  "Il s'accorde avec le nom : on écrit « leurs ».",
                ],
              },
            ],
          },
          {
            number: 10,
            slug: "cm1-ortho-29-ses-ces",
            title: "ses, ces, s'est, c'est, sais, sait",
            objective:
              "Distinguer les homophones « ses / ces / s'est / c'est / sais / sait ».",
            rule: "« ses » est un déterminant possessif : il indique le possesseur (Crin Blanc a échappé à ses gardiens). « ces » est un déterminant démonstratif : il montre (ces marais). « s'est » est formé du pronom réfléchi « s' » et de l'auxiliaire être : il s'est échappé (forme négative : il ne s'est pas échappé). « c'est » est formé du pronom démonstratif « c' » et du verbe être : il signifie « cela est » (c'est Crin Blanc qui rue ; forme négative : ce n'est pas). « sais » et « sait » sont le verbe savoir au présent : « sais » avec je et tu, « sait » avec il, elle, on.",
            examples: [
              { label: "ses = les siens", sentence: "Crin Blanc a échappé à ses gardiens. → à les gardiens de Crin Blanc" },
              { label: "ces = ceux-là", sentence: "Comme ces marais sont immenses ! → ces marais-là" },
              { label: "s'est = s'était", sentence: "Crin Blanc s'est échappé. → Crin Blanc s'était échappé" },
              { label: "c'est = cela est", sentence: "C'est Crin Blanc qui rue dans son box. → cela est Crin Blanc" },
              { label: "sais / sait = savoir", sentence: "Sais-tu dompter un cheval ? / Folco sait que Crin Blanc est fougueux." },
            ],
            tip: "Remplace « s'est » par « s'était » et « c'est » par « cela est » : si ça marche, ils s'écrivent avec une apostrophe !",
            quickCheck: {
              question: "Dans « ... marais sont immenses ! », quel mot écrire ?",
              options: ["Ces", "Ses"],
              correctOption: "Ces",
            },
            activities: [
              {
                title: "s'est = s'était",
                prompt: "Choisis : « Le cheval ... échappé du pré. »",
                options: ["s'est", "c'est", "ses"],
                correctOption: "s'est",
                explanation: "On peut dire « s'était échappé » : c'est le pronom réfléchi + l'auxiliaire être.",
              },
              {
                title: "c'est = cela est",
                prompt: "Choisis : « ... le cheval qui a gagné ! »",
                options: ["C'est", "S'est", "Ces"],
                correctOption: "C'est",
                explanation: "On peut dire « cela est » : c'est le pronom démonstratif + le verbe être.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Folco ... que Crin Blanc est fougueux. »",
                options: ["sait", "sais", "s'est"],
                correctOption: "sait",
                sentenceComplete: "Folco sait que Crin Blanc est fougueux.",
                explanationSteps: [
                  "Le sujet est « Folco » : il peut être remplacé par « il ».",
                  "Le verbe savoir au présent avec « il » s'écrit « sait ».",
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. CONJUGAISON — 2 chapitres, 15 leçons (Manuel CM1 pp. 73–94)
  // =========================================================================
  {
    slug: "conjugaison",
    name: "Conjugaison",
    description: "Conjugue les verbes aux temps et aux modes du CM1.",
    accentColor: "#BE185D",
    softBgColor: "#FFF2F7",
    imageAsset: "assets/images/subjects/conjugation.png",
    position: 3,
    chapters: [
      {
        number: 1,
        title: "Les bases du verbe",
        description:
          "La conjugaison, les personnes, les temps et les modes, le présent de l'indicatif.",
        lessons: [
          {
            number: 1,
            slug: "cm1-conj-01-qu-est-ce-que-la-conjugaison",
            title: "Qu'est-ce que la conjugaison ?",
            objective:
              "Comprendre ce qu'est la conjugaison et savoir classer un verbe dans son groupe.",
            rule: "La conjugaison modifie les verbes selon leur mode, leur temps et leur personne de conjugaison. Un verbe se transforme selon la personne (je parle, tu parles, vous parlez, ils parlent) et selon le temps (aujourd'hui je déjeune, hier je déjeunais, demain je déjeunerai). Pour conjuguer un verbe, on cherche d'abord son infinitif avec la formule « il faut... » (elle buvait → il faut boire), puis on le classe dans son groupe : 1er groupe, infinitif en -er (chanter) ; 2e groupe, infinitif en -ir et « nous -issons » au présent (grandir → nous grandissons) ; 3e groupe, les autres verbes en -ir, -re, -oir ou -tre (partir, prendre, voir) ; les verbes être, avoir, aller et faire ont une conjugaison particulière. Pour les verbes des 1er et 2e groupes, on prend le radical du verbe et on ajoute la terminaison qui correspond au mode, au temps et à la personne.",
            examples: [
              { label: "Selon la personne", sentence: "tu parles, vous parlez, ils parlent" },
              { label: "Selon le temps", sentence: "Aujourd'hui, je déjeune. Hier, je déjeunais. Demain, je déjeunerai." },
              { label: "L'infinitif", sentence: "elle buvait → « il faut boire » : c'est le verbe boire" },
              { label: "Les groupes", sentence: "chanter (1er groupe), grandir (2e groupe), prendre (3e groupe)" },
              { label: "Conjugaison particulière", sentence: "être, avoir, aller, faire" },
            ],
            tip: "Pour trouver l'infinitif d'un verbe conjugué, mets-le dans la phrase « il faut... » : il faut chanter, il faut finir, il faut prendre.",
            quickCheck: {
              question: "Quel verbe fait partie du 2e groupe ?",
              options: ["grandir", "chanter", "prendre"],
              correctOption: "grandir",
            },
            songTitle: "Les verbes en mouvement",
            songLyrics:
              "Je, tu, il, nous, vous, ils dansent,\nLes verbes changent selon la personne.\nPrésent, imparfait, futur s'élancent,\nChaque terminaison résonne et sonne.\nTu parles, vous parlez, ils parlent fort,\nLa conjugaison donne au verbe son corps !",
            activities: [
              {
                title: "Classer le verbe",
                prompt: "Dans quel groupe se trouve « chanter » ?",
                options: ["1er groupe", "2e groupe", "3e groupe"],
                correctOption: "1er groupe",
                explanation: "Son infinitif se termine par -er : c'est un verbe du 1er groupe.",
              },
              {
                title: "Trouver l'infinitif",
                prompt: "Elle BUVAIT : quel est l'infinitif de ce verbe ?",
                options: ["boire", "buvir", "buver"],
                correctOption: "boire",
                explanation: "On dit « il faut boire » : l'infinitif est « boire ».",
              },
            ],
            exercises: [
              {
                question: "Dans quel groupe se trouve le verbe « grandir » ?",
                options: ["2e groupe", "1er groupe", "3e groupe"],
                correctOption: "2e groupe",
                sentenceComplete: "Grandir est un verbe du 2e groupe : nous grandissons.",
                explanationSteps: [
                  "L'infinitif se termine par -ir.",
                  "Au présent, on dit « nous grandissons » : le verbe appartient donc au 2e groupe.",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm1-conj-02-personnes-de-conjugaison",
            title: "Les personnes de conjugaison",
            objective: "Reconnaître les six personnes de conjugaison et trouver la personne d'un verbe.",
            rule: "On utilise les personnes de conjugaison selon celui qui parle (1re personne : je, nous), celui à qui l'on parle (2e personne : tu, vous) et celui ou celle de qui l'on parle (3e personne : il, elle, on, ils, elles). Les six personnes sont : 1re personne du singulier (je), 2e personne du singulier (tu), 3e personne du singulier (il, elle, on), 1re personne du pluriel (nous), 2e personne du pluriel (vous), 3e personne du pluriel (ils, elles). Pour trouver la personne de conjugaison, on remplace le groupe-sujet par un pronom personnel. Le « vous de politesse » s'utilise pour s'adresser à une personne que l'on ne connaît pas ou à qui l'on veut témoigner du respect. Le pronom « on » est à la 3e personne du singulier et s'utilise pour des actions générales : quand on s'entraîne, on progresse.",
            examples: [
              { label: "1re personne", sentence: "Je chante. / Nous chantons." },
              { label: "2e personne", sentence: "Tu chantes. / Vous chantez." },
              { label: "3e personne", sentence: "Il, elle, on chante. / Ils, elles chantent." },
              { label: "Vous de politesse", sentence: "Madame, pouvez-vous m'aider ?" },
              { label: "Le pronom on", sentence: "Quand on s'entraîne, on progresse. → il progresse" },
            ],
            tip: "Pour trouver la personne d'un verbe, remplace le groupe-sujet par un pronom : je, tu, il, nous, vous, ils.",
            quickCheck: {
              question: "À quelle personne est le verbe dans « Les enfants chantent » ?",
              options: ["3e personne du pluriel", "3e personne du singulier", "1re personne du pluriel"],
              correctOption: "3e personne du pluriel",
            },
            activities: [
              {
                title: "Trouver la personne",
                prompt: "Dans « Nous travaillons », le verbe est à :",
                options: ["1re personne du pluriel", "2e personne du pluriel", "3e personne du pluriel"],
                correctOption: "1re personne du pluriel",
                explanation: "Le sujet « nous » correspond à la 1re personne du pluriel.",
              },
              {
                title: "Remplacer le sujet",
                prompt: "Par quel pronom peut-on remplacer « Les élèves » ?",
                options: ["Ils", "Il", "Nous"],
                correctOption: "Ils",
                explanation: "Il y a plusieurs élèves : on remplace par « ils », 3e personne du pluriel.",
              },
            ],
            exercises: [
              {
                question: "À quelle personne est le verbe dans « Madame, vous êtes gentille » ?",
                options: ["2e personne du pluriel", "1re personne du pluriel", "3e personne du singulier"],
                correctOption: "2e personne du pluriel",
                sentenceComplete: "Madame, vous êtes gentille.",
                explanationSteps: [
                  "On s'adresse à une seule personne avec le « vous » de politesse.",
                  "Le pronom « vous » correspond toujours à la 2e personne du pluriel.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm1-conj-03-temps-et-modes",
            title: "Les temps et les modes des verbes",
            objective:
              "Distinguer les modes non conjugués et les modes conjugués, les temps simples et les temps composés.",
            rule: "Le verbe s'emploie sous différents modes. Les modes non conjugués ne se conjuguent pas selon les personnes : l'infinitif (venir, avoir), le participe présent (venant, ayant) et le participe passé (venu, eu). Les modes conjugués se conjuguent aux six personnes : au CM1, on apprend l'indicatif et l'impératif. À l'indicatif, les temps simples n'ont qu'une seule forme : le présent, l'imparfait, le futur, le passé simple. Les temps composés ont deux formes : un auxiliaire (être ou avoir) conjugué au temps simple + le participe passé du verbe. Ce sont le passé composé (j'ai chanté) et le plus-que-parfait (j'avais chanté). Quand les verbes être et avoir servent à construire les temps composés, on les appelle des auxiliaires.",
            examples: [
              { label: "Modes non conjugués", sentence: "infinitif : venir ; participe présent : venant ; participe passé : venu" },
              { label: "Modes conjugués", sentence: "indicatif : je viens ; impératif : viens !" },
              { label: "Temps simples", sentence: "le présent, l'imparfait, le futur, le passé simple" },
              { label: "Temps composés", sentence: "le passé composé (j'ai chanté), le plus-que-parfait (j'avais chanté)" },
            ],
            tip: "Un temps composé se reconnaît à son auxiliaire : être ou avoir + participe passé.",
            quickCheck: {
              question: "Quel temps est un temps composé ?",
              options: ["Le plus-que-parfait", "L'imparfait", "Le futur"],
              correctOption: "Le plus-que-parfait",
            },
            activities: [
              {
                title: "Mode conjugué ou non ?",
                prompt: "« venant » est :",
                options: ["Un participe présent (mode non conjugué)", "Un verbe conjugué à l'indicatif"],
                correctOption: "Un participe présent (mode non conjugué)",
                explanation: "Le participe présent est un mode non conjugué : il ne change pas selon les personnes.",
              },
              {
                title: "Temps simple ou composé ?",
                prompt: "« J'ai chanté » est :",
                options: ["Un temps composé", "Un temps simple"],
                correctOption: "Un temps composé",
                explanation: "L'auxiliaire avoir + le participe passé forment un temps composé.",
              },
            ],
            exercises: [
              {
                question: "Quel est l'auxiliaire dans « Nous étions partis » ?",
                options: ["être", "avoir", "partir"],
                correctOption: "être",
                sentenceComplete: "Nous étions partis.",
                explanationSteps: [
                  "Dans un temps composé, l'auxiliaire est le verbe conjugué : ici « étions ».",
                  "« étions » vient du verbe être : l'auxiliaire est donc être.",
                ],
              },
            ],
          },          {
            number: 4,
            slug: "cm1-conj-04-present",
            title: "Le présent",
            objective:
              "Reconnaître les emplois du présent et conjuguer être, avoir, aller, faire et les verbes des 1er et 2e groupes.",
            rule: "Le présent de l'indicatif est un temps simple qui exprime une vérité générale (La Lune est un satellite de la Terre), une habitude (Nous soulignons les adjectifs en orange), un récit dans un texte au présent (Un cyclone arrive et emporte la maisonnette), ou une action immédiate (En ce moment, nous travaillons la conjugaison). Au présent, les terminaisons des verbes des 1er et 2e groupes sont : -e, -es, -e, -ons, -ez, -ent (je chante, tu chantes, il chante, nous chantons, vous chantez, ils chantent ; je grandis, tu grandis, il grandit, nous grandissons, vous grandissez, ils grandissent). Les verbes être, avoir, aller et faire ont une conjugaison irrégulière.",
            examples: [
              { label: "Être", sentence: "je suis, tu es, il/elle/on est, nous sommes, vous êtes, ils/elles sont" },
              { label: "Avoir", sentence: "j'ai, tu as, il/elle/on a, nous avons, vous avez, ils/elles ont" },
              { label: "Aller", sentence: "je vais, tu vas, il/elle/on va, nous allons, vous allez, ils/elles vont" },
              { label: "Faire", sentence: "je fais, tu fais, il/elle/on fait, nous faisons, vous faites, ils/elles font" },
              { label: "1er et 2e groupes", sentence: "je chante, nous chantons ; je grandis, nous grandissons" },
            ],
            tip: "À la 3e personne du pluriel, les verbes des 1er et 2e groupes se terminent par -ent : ils chantent, elles grandissent.",
            quickCheck: {
              question: "Quelle est la forme correcte ?",
              options: ["Ils font leurs devoirs", "Ils fonts leurs devoirs", "Ils fond leurs devoirs"],
              correctOption: "Ils font leurs devoirs",
            },
            activities: [
              {
                title: "Conjuguer être",
                prompt: "Quelle est la forme correcte avec « nous » ?",
                options: ["nous sommes", "nous êtes", "nous sont"],
                correctOption: "nous sommes",
                explanation: "Au présent, le verbe être avec « nous » donne « nous sommes ».",
              },
              {
                title: "Conjuguer aller",
                prompt: "Quelle est la forme correcte avec « ils » ?",
                options: ["ils vont", "ils allent", "ils vonts"],
                correctOption: "ils vont",
                explanation: "Le verbe aller au présent : je vais, tu vas, il va, nous allons, vous allez, ils vont.",
              },
            ],
            exercises: [
              {
                question: "Complète : « En ce moment, nous ... la conjugaison. »",
                options: ["travaillons", "travaillez", "travaille"],
                correctOption: "travaillons",
                sentenceComplete: "En ce moment, nous travaillons la conjugaison.",
                explanationSteps: [
                  "Le sujet est « nous ».",
                  "Au présent, les verbes du 1er groupe prennent -ons avec nous : nous travaillons.",
                ],
              },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Les temps et les modes",
        description:
          "Le présent des verbes du 3e groupe, le passé composé, l'imparfait, le plus-que-parfait, le passé simple, le futur, l'impératif, le participe présent et les verbes pronominaux.",
        lessons: [
          {
            number: 1,
            slug: "cm1-conj-05-present-3e-groupe-terminaisons",
            title: "Le présent : les terminaisons des verbes du 3e groupe",
            objective:
              "Connaître les terminaisons du présent des verbes du 3e groupe.",
            rule: "Comme tous les verbes au présent, les verbes du 3e groupe prennent les terminaisons -s, -s, -t au singulier et -ons, -ez, -ent au pluriel. Beaucoup changent de radical entre le singulier et le pluriel : pouvoir (je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent), vouloir (je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent), valoir (je vaux, tu vaux, il vaut, nous valons, vous valez, ils valent), prendre (je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent), mettre (je mets, tu mets, il met, nous mettons, vous mettez, ils mettent), battre (je bats, tu bats, il bat, nous battons, vous battez, ils battent). Les verbes comme ouvrir, offrir, souffrir, cueillir ou accueillir se conjuguent comme les verbes du 1er groupe : j'ouvre, tu ouvres, il ouvre, nous ouvrons, vous ouvrez, ils ouvrent.",
            examples: [
              { label: "Pouvoir / vouloir / valoir", sentence: "je peux, il peut, nous pouvons ; je veux, il veut, nous voulons ; je vaux, il vaut, nous valons" },
              { label: "Prendre", sentence: "je prends, tu prends, il prend, nous prenons, vous prenez, ils prennent" },
              { label: "Mettre / battre", sentence: "je mets, il met, nous mettons ; je bats, il bat, nous battons" },
              { label: "Comme le 1er groupe", sentence: "j'ouvre, tu ouvres, il ouvre, nous ouvrons, ils ouvrent" },
            ],
            tip: "Au singulier, ces verbes perdent souvent une consonne ou changent de radical : je peux, il prend, je mets.",
            quickCheck: {
              question: "Quelle est la forme correcte avec « tu » ?",
              options: ["tu peux", "tu peut", "tu peuvs"],
              correctOption: "tu peux",
            },
            activities: [
              {
                title: "Verbe pouvoir",
                prompt: "Complète : « Nous ... vous aider. »",
                options: ["pouvons", "pouvont", "peuvons"],
                correctOption: "pouvons",
                explanation: "Au pluriel, le radical est « pouv- » : nous pouvons.",
              },
              {
                title: "Verbe prendre",
                prompt: "Complète : « Ils ... le bus le matin. »",
                options: ["prennent", "prendent", "prends"],
                correctOption: "prennent",
                explanation: "Au pluriel, prendre s'écrit avec un seul d et la terminaison -ent : ils prennent.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Tu ... m'apporter ton cahier ? »",
                options: ["peux", "peut", "pouves"],
                correctOption: "peux",
                sentenceComplete: "Tu peux m'apporter ton cahier ?",
                explanationSteps: [
                  "Le sujet est « tu ».",
                  "Le verbe pouvoir au présent avec « tu » s'écrit « peux ».",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm1-conj-06-present-3e-groupe-irregularites",
            title: "Le présent : les irrégularités des verbes du 3e groupe",
            objective:
              "Conjuguer au présent les verbes irréguliers du 3e groupe.",
            rule: "Certains verbes du 3e groupe changent beaucoup au présent. Les verbes en -crire : je décris, tu décris, il décrit, nous décrivons, vous décrivez, ils décrivent. Les verbes en -prendre : je prends, il prend, nous prenons, ils prennent. Les verbes en -tenir et -venir : je tiens, il tient, nous tenons, ils tiennent ; je viens, il vient, nous venons, ils viennent. Les verbes en -cevoir : je reçois, il reçoit, nous recevons, ils reçoivent. Les verbes en -aindre, -eindre, -oindre : je crains, il craint, nous craignons, ils craignent ; j'éteins, il éteint, nous éteignons, ils éteignent ; je joins, il joint, nous joignons, ils joignent. D'autres verbes ont des formes particulières : voir (je vois), croire (je crois), boire (je bois, nous buvons), dire (je dis, vous dites), lire (je lis, nous lisons), savoir (je sais), devoir (je dois, ils doivent), plaire (je plais, nous plaisons).",
            examples: [
              { label: "-crire", sentence: "j'écris, tu écris, il écrit, nous écrivons, vous écrivez, ils écrivent" },
              { label: "-cevoir", sentence: "je reçois, tu reçois, il reçoit, nous recevons, vous recevez, ils reçoivent" },
              { label: "-aindre / -eindre", sentence: "je crains, nous craignons ; j'éteins, nous éteignons" },
              { label: "Autres", sentence: "je vois, je crois, je bois, je lis, je sais, je dois" },
              { label: "Vous dites", sentence: "Vous dites bonjour. (et non « vous disez »)" },
            ],
            tip: "Souvent, le radical change au pluriel : je reçois → nous recevons ; je viens → nous venons.",
            quickCheck: {
              question: "Quelle est la forme correcte avec « nous » ?",
              options: ["nous écrivons", "nous écrivent", "nous écrivez"],
              correctOption: "nous écrivons",
            },
            activities: [
              {
                title: "Verbe recevoir",
                prompt: "Complète : « Je ... une lettre. »",
                options: ["reçois", "reçoit", "recevois"],
                correctOption: "reçois",
                explanation: "Avec « je », recevoir s'écrit « reçois ».",
              },
              {
                title: "Verbe dire",
                prompt: "Complète : « Vous ... la vérité. »",
                options: ["dites", "disez", "disent"],
                correctOption: "dites",
                explanation: "Le verbe dire fait « vous dites » au présent.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Ils ... leurs leçons par cœur. »",
                options: ["apprennent", "apprendent", "apprend"],
                correctOption: "apprennent",
                sentenceComplete: "Ils apprennent leurs leçons par cœur.",
                explanationSteps: [
                  "Le sujet est « ils », au pluriel.",
                  "Le verbe apprendre au présent avec « ils » s'écrit « apprennent ».",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm1-conj-07-passe-compose",
            title: "Le passé composé",
            objective:
              "Comprendre comment se forme le passé composé et connaître le participe passé.",
            rule: "Le passé composé est un temps composé qui exprime une action complètement achevée : Perrette a posé sur sa tête un pot à lait. Il est formé de deux parties : l'auxiliaire avoir ou être conjugué au présent, et le participe passé du verbe (j'ai chanté, nous avons fini, elle est partie). Avec l'auxiliaire avoir, le participe passé ne s'accorde jamais en genre et en nombre avec le sujet : elle a chanté, ils ont fini. Le participe passé des verbes du 1er groupe se termine par -é (chanté), celui des verbes du 2e groupe par -i (grandi). Ceux du 3e groupe se terminent par -i, -is, -it, -u, -int ou -ert (dormi, pris, écrit, reçu, craint, ouvert).",
            examples: [
              { label: "Avec avoir", sentence: "j'ai chanté, tu as chanté, il a chanté, nous avons chanté, vous avez chanté, ils ont chanté" },
              { label: "Pas d'accord avec avoir", sentence: "Elle a chanté. / Ils ont fini. Le participe passé ne change pas." },
              { label: "Participe passé en -é / -i", sentence: "chanter → chanté ; grandir → grandi" },
              { label: "Participe passé du 3e groupe", sentence: "dormi, pris, écrit, reçu, craint, ouvert" },
            ],
            tip: "Le passé composé = auxiliaire au présent + participe passé. Avec « avoir », le participe passé ne s'accorde pas avec le sujet.",
            quickCheck: {
              question: "Quelle est la forme correcte ?",
              options: ["Elle a chanté", "Elle a chantée", "Elle a chantés"],
              correctOption: "Elle a chanté",
            },
            activities: [
              {
                title: "Former le participe passé",
                prompt: "Quel est le participe passé de « finir » ?",
                options: ["fini", "finé", "finit"],
                correctOption: "fini",
                explanation: "Les verbes du 2e groupe font leur participe passé en -i : fini.",
              },
              {
                title: "Auxiliaire avoir",
                prompt: "Complète : « Nous ... regardé un film. »",
                options: ["avons", "sommes", "avez"],
                correctOption: "avons",
                explanation: "Avec « nous », l'auxiliaire avoir s'écrit « avons » : nous avons regardé.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Elles ... écrit une lettre. »",
                options: ["ont", "sont", "ons"],
                correctOption: "ont",
                sentenceComplete: "Elles ont écrit une lettre.",
                explanationSteps: [
                  "Le verbe écrire se conjugue au passé composé avec l'auxiliaire avoir.",
                  "Avec « elles », l'auxiliaire avoir au présent s'écrit « ont ».",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm1-conj-08-passe-compose-etre",
            title: "Le passé composé avec l'auxiliaire être",
            objective:
              "Conjuguer au passé composé les verbes qui se construisent avec être et accorder le participe passé.",
            rule: "Certains verbes se conjuguent au passé composé avec l'auxiliaire être : les parents sont partis, les garçons sont tombés. Ce sont surtout des verbes de déplacement ou de changement d'état : arriver, descendre, devenir, entrer, monter, naître, partir, parvenir, passer, rentrer, rester, retourner, sortir, tomber, venir, aller, mourir... (et les verbes pronominaux, comme dans la leçon sur les verbes pronominaux). Avec l'auxiliaire être, le participe passé s'accorde en genre et en nombre avec le sujet : il est tombé, elle est tombée, nous sommes tombés, elles sont tombées. Avec l'auxiliaire avoir, il ne s'accorde pas : elle a désobéi.",
            examples: [
              { label: "Masculin singulier", sentence: "Il est tombé." },
              { label: "Féminin singulier", sentence: "Elle est tombée." },
              { label: "Masculin pluriel", sentence: "Ils sont tombés." },
              { label: "Féminin pluriel", sentence: "Elles sont tombées." },
              { label: "Avec avoir : pas d'accord", sentence: "Les enfants ont désobéi." },
            ],
            tip: "Avec être, le participe passé s'accorde avec le sujet : ajoute -e au féminin, -s au pluriel.",
            quickCheck: {
              question: "Quelle est la forme correcte ?",
              options: ["Elles sont parties", "Elles sont parti", "Elles sont partis"],
              correctOption: "Elles sont parties",
            },
            activities: [
              {
                title: "Accorder avec le sujet",
                prompt: "Complète : « Les garçons sont ... » (tomber)",
                options: ["tombés", "tombé", "tombées"],
                correctOption: "tombés",
                explanation: "Sujet masculin pluriel : le participe passé prend un -s.",
              },
              {
                title: "Féminin pluriel",
                prompt: "Complète : « Les filles sont ... » (arriver)",
                options: ["arrivées", "arrivés", "arrivée"],
                correctOption: "arrivées",
                explanation: "Sujet féminin pluriel : le participe passé prend -es.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Ma sœur est ... à la bibliothèque. » (aller)",
                options: ["allée", "allé", "allés"],
                correctOption: "allée",
                sentenceComplete: "Ma sœur est allée à la bibliothèque.",
                explanationSteps: [
                  "Le verbe aller se conjugue au passé composé avec l'auxiliaire être.",
                  "Le sujet « ma sœur » est féminin singulier : on écrit « allée ».",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "cm1-conj-09-imparfait",
            title: "L'imparfait",
            objective:
              "Connaître la formation et les emplois de l'imparfait de l'indicatif.",
            rule: "L'imparfait est un temps simple du passé. Il s'utilise pour décrire une situation, un décor, une habitude ou une action qui a duré dans le passé : Les enfants possédaient un cheval à roulettes. Pour former l'imparfait, on prend le radical du verbe avec « nous » au présent et on ajoute les terminaisons -ais, -ais, -ait, -ions, -iez, -aient : chanter → nous chantons → je chantais, tu chantais, il chantait, nous chantions, vous chantiez, ils chantaient ; grandir → nous grandissons → je grandissais, nous grandissions... Les verbes en -cer prennent une cédille (je plaçais) et les verbes en -ger gardent le e (je plongeais). Le verbe être est irrégulier : j'étais, tu étais, il était, nous étions, vous étiez, ils étaient.",
            examples: [
              { label: "1er groupe", sentence: "je chantais, tu chantais, il chantait, nous chantions, vous chantiez, ils chantaient" },
              { label: "2e groupe", sentence: "je grandissais, tu grandissais, il grandissait, nous grandissions, vous grandissiez, ils grandissaient" },
              { label: "Être", sentence: "j'étais, tu étais, il était, nous étions, vous étiez, ils étaient" },
              { label: "Emploi", sentence: "Les enfants possédaient un cheval à roulettes. (description)" },
              { label: "-cer / -ger", sentence: "je plaçais, nous placions ; je plongeais, nous plongions" },
            ],
            tip: "Prends le radical de « nous » au présent (nous chantons → chant-), puis ajoute -ais, -ais, -ait, -ions, -iez, -aient.",
            quickCheck: {
              question: "Complète : « Quand j'étais petit, je ... souvent chez mes grands-parents. » (aller)",
              options: ["allais", "allait", "allai"],
              correctOption: "allais",
            },
            activities: [
              {
                title: "Former l'imparfait",
                prompt: "Complète : « Il ... tous les jours. » (chanter)",
                options: ["chantait", "chantais", "chanté"],
                correctOption: "chantait",
                explanation: "Avec « il », la terminaison de l'imparfait est -ait.",
              },
              {
                title: "Verbe être",
                prompt: "Complète : « Quand j'... petit, je jouais au ballon. »",
                options: ["étais", "était", "seras"],
                correctOption: "étais",
                explanation: "L'imparfait du verbe être avec « je » s'écrit « étais ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « Nous ... souvent dans la cour. » (jouer)",
                options: ["jouions", "jouons", "jouer"],
                correctOption: "jouions",
                sentenceComplete: "Nous jouions souvent dans la cour.",
                explanationSteps: [
                  "Le sujet est « nous ».",
                  "À l'imparfait, les verbes du 1er groupe prennent -ions avec nous : nous jouions.",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "cm1-conj-10-plus-que-parfait",
            title: "Le plus-que-parfait",
            objective:
              "Comprendre la formation et l'emploi du plus-que-parfait de l'indicatif.",
            rule: "Le plus-que-parfait est un temps composé du passé. Il exprime une action achevée avant une autre action passée : Quand les enfants sont arrivés, les malfaiteurs étaient déjà partis. Comme tous les temps composés, il est formé de l'auxiliaire (être ou avoir) conjugué à l'imparfait + le participe passé du verbe : j'avais chanté, tu avais fini, il était parti, nous étions tombés, vous aviez écrit, ils avaient compris. Avec l'auxiliaire avoir, le participe passé ne s'accorde pas avec le sujet ; avec l'auxiliaire être, il s'accorde en genre et en nombre avec le sujet.",
            examples: [
              { label: "Avec avoir", sentence: "j'avais chanté, tu avais chanté, il avait chanté, nous avions chanté, vous aviez chanté, ils avaient chanté" },
              { label: "Avec être (masculin)", sentence: "j'étais parti, tu étais parti, il était parti, nous étions partis, vous étiez partis, ils étaient partis" },
              { label: "Avec être (féminin)", sentence: "j'étais partie, elle était partie, nous étions parties, elles étaient parties" },
              { label: "Emploi", sentence: "Ils avaient déjà mangé quand nous sommes arrivés." },
            ],
            tip: "Le plus-que-parfait = auxiliaire à l'imparfait (avais, avait, étions...) + participe passé.",
            quickCheck: {
              question: "Quelle est la forme correcte du plus-que-parfait ?",
              options: ["j'avais fini", "j'ai fini", "j'aurai fini"],
              correctOption: "j'avais fini",
            },
            activities: [
              {
                title: "Reconnaître le plus-que-parfait",
                prompt: "Dans « Elle avait oublié son cartable », l'auxiliaire est :",
                options: ["avoir à l'imparfait", "avoir au présent", "être à l'imparfait"],
                correctOption: "avoir à l'imparfait",
                explanation: "« avait » est le verbe avoir à l'imparfait : le temps est bien le plus-que-parfait.",
              },
              {
                title: "Former le plus-que-parfait",
                prompt: "Quel est le plus-que-parfait de « nous finissons » ?",
                options: ["nous avions fini", "nous avons fini", "nous finissions"],
                correctOption: "nous avions fini",
                explanation: "Auxiliaire avoir à l'imparfait (avions) + participe passé (fini).",
              },
            ],
            exercises: [
              {
                question: "Complète : « Quand il est arrivé, le film ... déjà commencé. »",
                options: ["avait", "a", "avais"],
                correctOption: "avait",
                sentenceComplete: "Quand il est arrivé, le film avait déjà commencé.",
                explanationSteps: [
                  "L'action de commencer est antérieure à l'arrivée : on utilise le plus-que-parfait.",
                  "L'auxiliaire avoir à l'imparfait, avec « le film », s'écrit « avait ».",
                ],
              },
            ],
          },
          {
            number: 7,
            slug: "cm1-conj-11-passe-simple",
            title: "Le passé simple",
            objective:
              "Connaître les terminaisons du passé simple et comprendre son emploi dans les récits.",
            rule: "Le passé simple est un temps simple du passé. Il exprime une action passée complètement achevée, qui a duré peu de temps ou qui ne s'est produite qu'une seule fois : Chaque enfant décida de protéger ce cheval. On l'utilise surtout à l'écrit, dans les récits et les contes, souvent avec l'imparfait qui décrit le décor ou une action qui dure. Pour les verbes du 1er groupe : je chantai, tu chantas, il chanta, nous chantâmes, vous chantâtes, ils chantèrent. Pour les verbes du 2e groupe : je grandis, tu grandis, il grandit, nous grandîmes, vous grandîtes, ils grandirent. Les verbes du 3e groupe ont souvent un passé simple en -i- (sortir : je sortis, il sortit, ils sortirent), en -in- (venir : il vint, ils vinrent) ou en -u- (courir : il courut, ils coururent). Être et avoir sont irréguliers : je fus, il fut, ils furent ; j'eus, il eut, ils eurent.",
            examples: [
              { label: "1er groupe", sentence: "je chantai, tu chantas, il chanta, nous chantâmes, vous chantâtes, ils chantèrent" },
              { label: "2e groupe", sentence: "je grandis, tu grandis, il grandit, nous grandîmes, vous grandîtes, ils grandirent" },
              { label: "3e groupe", sentence: "il vint, ils vinrent ; il courut, ils coururent ; il sortit, ils sortirent" },
              { label: "Être / avoir", sentence: "je fus, il fut, ils furent ; j'eus, il eut, ils eurent" },
              { label: "Emploi", sentence: "Chaque enfant décida de protéger ce cheval. (récit)" },
            ],
            tip: "À la 3e personne du pluriel, le passé simple se termine souvent par -èrent (1er groupe) ou -irent (2e groupe et beaucoup de verbes du 3e groupe).",
            quickCheck: {
              question: "Quelle est la forme correcte du passé simple avec « il » ? (chanter)",
              options: ["il chanta", "il chantait", "il chanté"],
              correctOption: "il chanta",
            },
            activities: [
              {
                title: "1er groupe",
                prompt: "Complète : « Chaque enfant ... de protéger le cheval. » (décider)",
                options: ["décida", "décidait", "décidera"],
                correctOption: "décida",
                explanation: "Au passé simple, le 1er groupe prend -a avec « il » : il décida.",
              },
              {
                title: "Verbe être",
                prompt: "Complète : « Il ... très fier de son cheval. » (être au passé simple)",
                options: ["fut", "était", "sera"],
                correctOption: "fut",
                explanation: "Le passé simple de être à la 3e personne du singulier est « il fut ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « Les malfaiteurs ... autour du cheval. » (rôder)",
                options: ["rôdèrent", "rôdaient", "rôder"],
                correctOption: "rôdèrent",
                sentenceComplete: "Les malfaiteurs rôdèrent autour du cheval.",
                explanationSteps: [
                  "Le sujet est « les malfaiteurs » : ils.",
                  "Au passé simple, les verbes du 1er groupe prennent -èrent avec « ils » : ils rôdèrent.",
                ],
              },
            ],
          },
          {
            number: 8,
            slug: "cm1-conj-12-futur",
            title: "Le futur",
            objective:
              "Former et utiliser le futur simple de l'indicatif.",
            rule: "Le futur simple est un temps simple qui exprime une action ou un événement qui n'a pas encore eu lieu : Quand je serai adulte, j'exercerai un métier. On le forme en ajoutant les terminaisons -ai, -as, -a, -ons, -ez, -ont à l'infinitif du verbe : chanter → je chanterai, tu chanteras, il chantera, nous chanterons, vous chanterez, ils chanteront ; grandir → je grandirai, tu grandiras, il grandira, nous grandirons, vous grandirez, ils grandiront. Pour les verbes en -re, on enlève le e final : prendre → je prendrai. Attention aux verbes irréguliers : être (je serai), avoir (j'aurai), aller (j'irai), faire (je ferai), pouvoir (je pourrai), voir (je verrai), tenir (je tiendrai), venir (je viendrai). Les verbes en -ier, -ouer, -uer gardent leur i ou leur u : je plierai, tu plieras, il pliera.",
            examples: [
              { label: "1er groupe", sentence: "je chanterai, tu chanteras, il chantera, nous chanterons, vous chanterez, ils chanteront" },
              { label: "2e groupe", sentence: "je grandirai, tu grandiras, il grandira, nous grandirons, vous grandirez, ils grandiront" },
              { label: "Irréguliers", sentence: "je serai, j'aurai, j'irai, je ferai, je pourrai" },
              { label: "En -voir / -tenir / -venir", sentence: "je verrai, je tiendrai, je viendrai" },
              { label: "En -ier", sentence: "je plierai, tu plieras, il pliera" },
            ],
            tip: "Le futur = infinitif + -ai, -as, -a, -ons, -ez, -ont. Pour les verbes en -re, on enlève le e : je prendrai.",
            quickCheck: {
              question: "Quelle est la forme correcte du futur ?",
              options: ["je pourrai", "je pourai", "je pouvoir"],
              correctOption: "je pourrai",
            },
            activities: [
              {
                title: "Verbe être",
                prompt: "Complète : « Quand je ... adulte, j'exercerai un métier. »",
                options: ["serai", "serais", "suis"],
                correctOption: "serai",
                explanation: "Au futur, le verbe être s'écrit « je serai ».",
              },
              {
                title: "Verbe prendre",
                prompt: "Complète : « Nous ... le train demain matin. »",
                options: ["prendrons", "prendrerons", "prenons"],
                correctOption: "prendrons",
                explanation: "Au futur, on enlève le e de « prendre » et on ajoute -ons : nous prendrons.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Demain, il ... beau. » (faire)",
                options: ["fera", "feras", "faire"],
                correctOption: "fera",
                sentenceComplete: "Demain, il fera beau.",
                explanationSteps: [
                  "Le sujet est « il ».",
                  "Le verbe faire au futur s'écrit « fera » (je ferai, tu feras, il fera).",
                ],
              },
            ],
          },
          {
            number: 9,
            slug: "cm1-conj-13-imperatif",
            title: "L'impératif",
            objective:
              "Conjuguer un verbe à l'impératif présent et reconnaître ses trois personnes.",
            rule: "L'impératif est un mode de conjugaison employé pour donner des ordres ou des conseils. Il est utilisé dans les dialogues : Apporte des cordages ! Il n'est conjugué qu'à trois personnes : la 2e personne du singulier (tu), la 1re personne du pluriel (nous) et la 2e personne du pluriel (vous). Le sujet n'est pas exprimé. À l'impératif, les verbes du 1er groupe ne prennent ni -s ni -es à la 2e personne du singulier : marcher → marche ! marchons ! marchez ! Les verbes des 2e et 3e groupes gardent leur terminaison : ralentir → ralentis ! ralentissons ! ralentissez ! ; offrir → offre ! offrons ! offrez ! ; prendre → prends ! prenons ! prenez ! ; descendre → descends ! descendons ! descendez ! ; dormir → dors ! dormons ! dormez !. Verbes irréguliers : être (sois, soyons, soyez), avoir (aie, ayons, ayez), aller (va, allons, allez), faire (fais, faisons, faites), savoir (sache, sachons, sachez), vouloir (veuillez).",
            examples: [
              { label: "1er groupe", sentence: "Marche ! Marchons ! Marchez !" },
              { label: "2e et 3e groupes", sentence: "Ralentis ! Ralentissons ! Ralentissez ! / Prends ! Prenons ! Prenez !" },
              { label: "Être / avoir", sentence: "Sois sage ! Soyons sages ! Soyez sages ! / Aie confiance ! Ayons confiance ! Ayez confiance !" },
              { label: "Aller / faire", sentence: "Va ! Allons ! Allez ! / Fais ! Faisons ! Faites !" },
              { label: "Savoir / vouloir", sentence: "Sache ! Sachons ! Sachez ! / Veuillez patienter." },
            ],
            tip: "À l'impératif, le sujet n'est pas écrit. Les verbes en -er ne prennent pas de s à la 2e personne du singulier : marche !",
            quickCheck: {
              question: "Quelle est la forme correcte ?",
              options: ["Marche !", "Marches !", "Tu marches !"],
              correctOption: "Marche !",
            },
            activities: [
              {
                title: "2e personne du singulier",
                prompt: "Complète : « ... ton exercice ! » (finir)",
                options: ["Finis", "Fini", "Finir"],
                correctOption: "Finis",
                explanation: "Les verbes du 2e groupe gardent le s à l'impératif : finis !",
              },
              {
                title: "Impératif du verbe aller",
                prompt: "Complète : « ... à l'école ! » (aller)",
                options: ["Va", "Vas", "Vais"],
                correctOption: "Va",
                explanation: "Le verbe aller à l'impératif, à la 2e personne du singulier, s'écrit « va ! ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « ... attentifs ! » (être, avec « vous »)",
                options: ["Soyez", "Êtes", "Soyons"],
                correctOption: "Soyez",
                sentenceComplete: "Soyez attentifs !",
                explanationSteps: [
                  "L'impératif ne s'emploie qu'à tu, nous et vous : ici, on s'adresse à « vous ».",
                  "L'impératif du verbe être avec « vous » est « soyez ».",
                ],
              },
            ],
          },
          {
            number: 10,
            slug: "cm1-conj-14-participe-present",
            title: "Le participe présent",
            objective:
              "Reconnaître et former le participe présent, un mode non conjugué du verbe.",
            rule: "Le participe présent est un mode non conjugué du verbe. Il est invariable. Le participe présent d'un verbe se termine toujours par -ant. On le forme à partir du radical de « nous » au présent : travailler → nous travaillons → travaillant ; ralentir → nous ralentissons → ralentissant ; prendre → nous prenons → prenant ; mettre → nous mettons → mettant ; joindre → nous joignons → joignant ; voir → nous voyons → voyant ; savoir → sachant ; connaître → connaissant. Être → étant ; avoir → ayant ; faire → faisant. Derrière la préposition « en », un verbe est au participe présent : Le petit Nils découvrit la Suède en voyageant sur le dos d'une oie sauvage.",
            examples: [
              { label: "1er groupe", sentence: "(en) travaillant, (en) remplaçant, (en) prolongeant" },
              { label: "2e groupe", sentence: "(en) ralentissant, (en) grandissant" },
              { label: "3e groupe", sentence: "(en) prenant, (en) mettant, (en) joignant, (en) voyant, (en) sachant, (en) connaissant" },
              { label: "Être / avoir / faire", sentence: "(en) étant, (en) ayant, (en) faisant" },
              { label: "Derrière « en »", sentence: "Il apprend en écoutant. (participe présent invariable)" },
            ],
            tip: "Le participe présent se termine toujours par -ant et ne s'accorde jamais : des enfants courant dans la cour.",
            quickCheck: {
              question: "Quel est le participe présent de « savoir » ?",
              options: ["sachant", "savent", "savoir"],
              correctOption: "sachant",
            },
            activities: [
              {
                title: "Former le participe présent",
                prompt: "Quel est le participe présent de « prendre » ?",
                options: ["prenant", "prendant", "pris"],
                correctOption: "prenant",
                explanation: "On part de « nous prenons » : le participe présent est « prenant ».",
              },
              {
                title: "Derrière la préposition « en »",
                prompt: "Complète : « Il apprend ... écoutant. » (écouter)",
                options: ["en", "à", "de"],
                correctOption: "en",
                explanation: "Derrière la préposition « en », le verbe est au participe présent : en écoutant.",
              },
            ],
            exercises: [
              {
                question: "Quel est le participe présent de « remplacer » ?",
                options: ["remplaçant", "remplacant", "remplacé"],
                correctOption: "remplaçant",
                sentenceComplete: "Le participe présent de remplacer est remplaçant.",
                explanationSteps: [
                  "On part du radical de « nous remplaçons » : remplaç-.",
                  "On ajoute -ant, en gardant la cédille devant le a : remplaçant.",
                ],
              },
            ],
          },
          {
            number: 11,
            slug: "cm1-conj-15-verbes-pronominaux",
            title: "Les verbes pronominaux",
            objective:
              "Reconnaître et conjuguer les verbes pronominaux aux temps simples et aux temps composés.",
            rule: "À l'infinitif, un verbe pronominal est constitué de deux parties : un pronom réfléchi + un verbe (se concentrer, s'amuser, se lever, se dépenser, se laver, s'accorder). Le pronom réfléchi renvoie à la même personne que le sujet. Quand on conjugue un verbe pronominal, le pronom réfléchi change selon les personnes : je me prépare, tu te prépares, il/elle/on se prépare, nous nous préparons, vous vous préparez, ils/elles se préparent. Quand on conjugue un verbe pronominal aux temps composés, on emploie toujours l'auxiliaire être : le participe passé s'accorde donc en genre et en nombre avec le sujet du verbe. Ainsi : elle s'est levée, ils se sont levés, elles se sont levées ; elle s'était levée, ils s'étaient levés, elles s'étaient levées.",
            examples: [
              { label: "Au présent", sentence: "je me prépare, tu te prépares, il se prépare, nous nous préparons, vous vous préparez, ils se préparent" },
              { label: "Passé composé (masculin)", sentence: "je me suis levé, il s'est levé, nous nous sommes levés, ils se sont levés" },
              { label: "Passé composé (féminin)", sentence: "je me suis levée, elle s'est levée, nous nous sommes levées, elles se sont levées" },
              { label: "Plus-que-parfait", sentence: "je m'étais levé(e), il s'était levé, elles s'étaient levées" },
              { label: "Sens du pronom", sentence: "L'enfant se lave : le pronom « se » renvoie au sujet." },
            ],
            tip: "Aux temps composés, un verbe pronominal se conjugue toujours avec être : le participe passé s'accorde avec le sujet.",
            quickCheck: {
              question: "Quelle est la forme correcte ?",
              options: ["Elle s'est levée", "Elle s'est levé", "Elle s'est levés"],
              correctOption: "Elle s'est levée",
            },
            activities: [
              {
                title: "Le pronom réfléchi",
                prompt: "Complète : « Nous ... préparons à l'examen. »",
                options: ["nous", "se", "te"],
                correctOption: "nous",
                explanation: "À la 1re personne du pluriel, le pronom réfléchi est « nous » : nous nous préparons.",
              },
              {
                title: "Accord au passé composé",
                prompt: "Complète : « Les filles se sont ... tôt. » (lever)",
                options: ["levées", "levés", "levé"],
                correctOption: "levées",
                explanation: "Le sujet est féminin pluriel : le participe passé s'accorde en -es.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Ils se sont ... dans le parc. » (promener)",
                options: ["promenés", "promené", "promenées"],
                correctOption: "promenés",
                sentenceComplete: "Ils se sont promenés dans le parc.",
                explanationSteps: [
                  "Le verbe pronominal se conjugue au passé composé avec l'auxiliaire être.",
                  "Le sujet « ils » est masculin pluriel : le participe passé prend un -s.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. VOCABULAIRE — 2 chapitres, 10 leçons (Manuel CM1 pp. 98–116)
  // =========================================================================
  {
    slug: "vocabulaire",
    name: "Vocabulaire",
    description: "Enrichis ton vocabulaire et comprends le sens des mots.",
    accentColor: "#C2410C",
    softBgColor: "#FFF3EB",
    imageAsset: "assets/images/subjects/dictation.png",
    position: 4,
    chapters: [
      {
        number: 1,
        title: "Le vocabulaire et le dictionnaire",
        description:
          "L'utilité du vocabulaire, les noms génériques et l'utilisation du dictionnaire.",
        lessons: [
          {
            number: 1,
            slug: "cm1-vocab-01-a-quoi-sert-le-vocabulaire",
            title: "À quoi sert le vocabulaire ?",
            objective:
              "Comprendre pourquoi il faut enrichir son vocabulaire et s'exprimer avec précision.",
            rule: "Le vocabulaire est l'ensemble des mots que l'on connaît et que l'on emploie. Plus on connaît de mots, plus on s'exprime avec précision et plus on comprend ce que l'on lit. Un même objet peut être désigné par un mot général ou par un mot très précis : un instrument de musique (une guitare, un hautbois, une clarinette, un piano, une flûte), un outil (une lime, une clé, une pince, un tournevis, un marteau). Pour enrichir son vocabulaire, on lit régulièrement, on utilise le dictionnaire et on classe les mots par thèmes.",
            examples: [
              { label: "Instruments de musique", sentence: "une guitare, un hautbois, une clarinette, un piano, une flûte" },
              { label: "Outils", sentence: "une lime, une clé, une pince, un tournevis, un marteau" },
              { label: "Pourquoi apprendre des mots ?", sentence: "Un vocabulaire riche rend l'expression plus précise et plus variée." },
              { label: "Comment enrichir son vocabulaire ?", sentence: "lire, chercher dans le dictionnaire, apprendre des mots par thèmes" },
            ],
            tip: "Plus tu connais de mots précis, mieux tu peux dire exactement ce que tu penses et ce que tu ressens.",
            quickCheck: {
              question: "À quoi sert un vocabulaire précis ?",
              options: [
                "À s'exprimer et à comprendre avec exactitude",
                "À parler plus fort",
                "À écrire plus vite",
              ],
              correctOption: "À s'exprimer et à comprendre avec exactitude",
            },
            songTitle: "Le bal des mots",
            songLyrics:
              "Les mots dansent dans ma mémoire,\nChaque mot précis raconte une histoire.\nUne guitare, un piano, une clarinette,\nUn marteau, une pince, une clé secrète.\nPlus j'apprends de mots, plus je comprends,\nLe monde devient grand et éclatant !",
            activities: [
              {
                title: "Nommer précisément",
                prompt: "Lequel est un instrument de musique ?",
                options: ["une clarinette", "une pince", "un tournevis"],
                correctOption: "une clarinette",
                explanation: "La clarinette est un instrument de musique ; les deux autres mots désignent des outils.",
              },
              {
                title: "Mot général ou précis ?",
                prompt: "Dans « un outil », le mot a un sens :",
                options: ["très général", "très précis"],
                correctOption: "très général",
                explanation: "« Outil » regroupe la lime, la pince, le marteau... : son sens est général.",
              },
            ],
            exercises: [
              {
                question: "Quel mot désigne un outil ?",
                options: ["un marteau", "un piano", "une flûte"],
                correctOption: "un marteau",
                sentenceComplete: "Le marteau est un outil.",
                explanationSteps: [
                  "Un outil sert à fabriquer ou à réparer.",
                  "Le marteau est un outil ; le piano et la flûte sont des instruments de musique.",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm1-vocab-02-noms-generiques",
            title: "Les noms génériques",
            objective:
              "Reconnaître un nom générique et un nom de sens particulier.",
            rule: "Les noms génériques ont un sens très général. Ils peuvent être précisés par des noms de sens particulier : mammifères (chien, chat, lion, baleine), chaussures (bottes, baskets, sandales, mocassins, ballerines), céréales (blé, riz, maïs, avoine). Quand on donne la définition d'un nom dans le dictionnaire, on commence souvent par un nom générique : tournevis (n. m.) : outil qui sert à visser ; triangle (n. m.) : figure à trois côtés.",
            examples: [
              { label: "mammifères", sentence: "le chien, le chat, le lion, la baleine" },
              { label: "chaussures", sentence: "des bottes, des baskets, des sandales, des mocassins, des ballerines" },
              { label: "céréales", sentence: "le blé, le riz, le maïs, l'avoine" },
              { label: "Dans une définition", sentence: "tournevis (n. m.) : outil qui sert à visser" },
            ],
            tip: "Pour trouver un nom générique, demande-toi à quelle grande catégorie appartient l'objet : le chêne est un arbre.",
            quickCheck: {
              question: "Quel est le nom générique de « bottes, sandales, baskets » ?",
              options: ["Chaussures", "Vêtements", "Jouets"],
              correctOption: "Chaussures",
            },
            activities: [
              {
                title: "Trouver le générique",
                prompt: "« Blé, maïs, riz » appartiennent aux :",
                options: ["céréales", "légumes", "fruits"],
                correctOption: "céréales",
                explanation: "Le nom générique « céréales » regroupe le blé, le maïs, le riz, etc.",
              },
              {
                title: "Générique ou particulier ?",
                prompt: "Dans « un outil », le nom est :",
                options: ["générique", "particulier"],
                correctOption: "générique",
                explanation: "« Outil » est un nom très général : c'est un nom générique.",
              },
            ],
            exercises: [
              {
                question: "Quel nom générique peut regrouper « un chêne, un sapin, un pommier » ?",
                options: ["un arbre", "un animal", "un fruit"],
                correctOption: "un arbre",
                sentenceComplete: "Le chêne, le sapin et le pommier sont des arbres.",
                explanationSteps: [
                  "Le chêne, le sapin et le pommier sont de grands végétaux à tronc.",
                  "Le nom générique qui les regroupe est « arbre ».",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm1-vocab-03-dictionnaire",
            title: "Que nous indique le dictionnaire ?",
            objective:
              "Savoir lire un article de dictionnaire et y chercher un mot.",
            rule: "Le dictionnaire donne de nombreux renseignements sur un mot : son orthographe ; sa nature (n. m., n. f., adj., v.) et son genre quand c'est un nom ; sa prononciation entre crochets en alphabet phonétique [pwal] ; son origine entre parenthèses : corps (lat. corpus), vasistas (all.) ; et son sens, avec des définitions numérotées quand le mot a plusieurs sens, des exemples en italique, des synonymes (syn.), des contraires (contr.) et parfois le domaine où le mot est employé. Le dictionnaire indique aussi le niveau de langage (fam., pop.) et le sens figuré (fig.). Les verbes sont écrits à l'infinitif, les noms au singulier et les adjectifs au masculin singulier : pour trouver « canaux », on cherche « canal » ; pour « inventives », on cherche « inventif ».",
            examples: [
              { label: "Orthographe et nature", sentence: "tour (n. m.) ou tour (n. f.)" },
              { label: "Prononciation", sentence: "poil [pwal]" },
              { label: "Origine", sentence: "corps (lat. corpus) / vasistas (all.)" },
              { label: "Sens numérotés", sentence: "tour (n. m.) : 1. pourtour ; 2. action de tourner ; 3. promenade..." },
              { label: "Niveau de langage et figuré", sentence: "navet (fam.) ; percer un mystère (fig.)" },
            ],
            tip: "Cherche toujours un verbe à l'infinitif, un nom au singulier et un adjectif au masculin singulier.",
            quickCheck: {
              question: "À quelle entrée du dictionnaire chercher « canaux » ?",
              options: ["canal", "canaux", "canard"],
              correctOption: "canal",
            },
            activities: [
              {
                title: "Chercher le bon mot",
                prompt: "Pour trouver « inventives », on cherche :",
                options: ["inventif", "inventive", "inventives"],
                correctOption: "inventif",
                explanation: "Les adjectifs sont écrits au masculin singulier : inventif.",
              },
              {
                title: "Lire la nature",
                prompt: "Que signifie « n. f. » dans un dictionnaire ?",
                options: ["nom féminin", "niveau familier", "nouveau mot"],
                correctOption: "nom féminin",
                explanation: "n. m. = nom masculin, n. f. = nom féminin, adj. = adjectif, v. = verbe.",
              },
            ],
            exercises: [
              {
                question: "Dans le dictionnaire, à quel mot cherche-t-on le verbe « ils buvaient » ?",
                options: ["boire", "buvir", "buvaient"],
                correctOption: "boire",
                sentenceComplete: "Dans le dictionnaire, on cherche le verbe à l'infinitif : boire.",
                explanationSteps: [
                  "Les verbes sont écrits à l'infinitif dans le dictionnaire.",
                  "L'infinitif de « buvaient » est « boire ».",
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
          "Les familles de mots, les synonymes, le sens propre et le sens figuré, les niveaux de langage, les onomatopées, les thèmes et le lexique de la classe.",
        lessons: [
          {
            number: 1,
            slug: "cm1-vocab-04-familles-mots",
            title: "Les familles de mots",
            objective:
              "Regrouper des mots dans une même famille à partir du mot-racine.",
            rule: "À partir d'un mot appelé « mot-racine », on peut former d'autres mots de la même famille. Devant le mot-racine, on peut ajouter un préfixe (herbe → désherber) ; derrière le mot-racine, on peut ajouter un suffixe (herbe → herbage, herbeux). Certains mots se ressemblent mais n'appartiennent pas à la même famille : parfait n'est pas de la même famille que parfum ; saler n'est pas de la même famille que salir ; sol n'est pas de la même famille que soleil. D'autres mots sont de la même famille même si l'orthographe du mot-racine n'est pas identique : peau et peler, mer et marin, herbe et herbage.",
            examples: [
              { label: "Avec un préfixe", sentence: "herbe → désherber (dé-)" },
              { label: "Avec un suffixe", sentence: "herbe → herbage, herbeux" },
              { label: "Racine qui change", sentence: "peau → peler ; mer → marin" },
              { label: "Faux amis", sentence: "parfait / parfum ; saler / salir ; sol / soleil" },
            ],
            tip: "Des mots d'une même famille se partagent le mot-racine et un sens commun.",
            quickCheck: {
              question: "Quel mot appartient à la famille de « mer » ?",
              options: ["marin", "mère", "mesure"],
              correctOption: "marin",
            },
            activities: [
              {
                title: "Reconnaître une famille",
                prompt: "Quel mot est de la même famille que « sel » ?",
                options: ["saler", "salir", "saluer"],
                correctOption: "saler",
                explanation: "« Saler » contient le mot-racine « sel » et a le même sens : ajouter du sel.",
              },
              {
                title: "Préfixe ou suffixe ?",
                prompt: "Dans « désherber », « dé- » est :",
                options: ["un préfixe", "un suffixe"],
                correctOption: "un préfixe",
                explanation: "Il est placé devant le mot-racine « herbe » : c'est un préfixe.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est de la même famille que « terre » ?",
                options: ["terrain", "terrible", "tête"],
                correctOption: "terrain",
                sentenceComplete: "Terrain fait partie de la famille de terre.",
                explanationSteps: [
                  "« Terrain » contient le mot-racine « terre ».",
                  "Il désigne une étendue de terre : le sens est bien de la même famille.",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm1-vocab-05-synonymes",
            title: "Les synonymes",
            objective:
              "Reconnaître et utiliser des synonymes en respectant la nature des mots.",
            rule: "Deux mots sont synonymes quand ils ont à peu près le même sens. Il faut être attentif à la nature des mots : un nom a pour synonyme un nom (un foyer / un feu), un adjectif a pour synonyme un adjectif (incandescent / brûlant ; carbonisé / brûlé), un verbe a pour synonyme un verbe (se consumer / brûler). Les synonymes permettent d'éviter les répétitions et de préciser sa pensée.",
            examples: [
              { label: "Noms", sentence: "un foyer / un feu" },
              { label: "Verbes", sentence: "se consumer / brûler" },
              { label: "Adjectifs", sentence: "incandescent / brûlant ; carbonisé / brûlé" },
              { label: "Respecter la nature", sentence: "un feu (nom) ne se remplace pas par « brûlant » (adjectif)" },
            ],
            tip: "Deux synonymes ont la même nature : un nom se remplace par un nom, un verbe par un verbe.",
            quickCheck: {
              question: "Quel est le synonyme de « brûler » ?",
              options: ["se consumer", "brûlant", "un feu"],
              correctOption: "se consumer",
            },
            activities: [
              {
                title: "Trouver le synonyme",
                prompt: "Quel mot est le synonyme de « rapide » ?",
                options: ["pressé", "vite", "courir"],
                correctOption: "pressé",
                explanation: "« Pressé » est un adjectif comme « rapide » ; « vite » est un adverbe et « courir » un verbe.",
              },
              {
                title: "Même nature",
                prompt: "Le synonyme de « un foyer » est :",
                options: ["un feu", "brûler", "brûlant"],
                correctOption: "un feu",
                explanation: "« Un feu » est un nom, comme « un foyer ».",
              },
            ],
            exercises: [
              {
                question: "Quel est le synonyme de « joyeux » ?",
                options: ["content", "joie", "sourire"],
                correctOption: "content",
                sentenceComplete: "Joyeux et content sont synonymes.",
                explanationSteps: [
                  "« Joyeux » est un adjectif : son synonyme doit être un adjectif.",
                  "« Content » est un adjectif ; « joie » et « sourire » sont des noms.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm1-vocab-06-sens-propre-figure",
            title: "Sens propre / sens figuré",
            objective:
              "Distinguer le sens propre et le sens figuré d'un mot et comprendre des expressions imagées.",
            rule: "Le sens propre d'un mot est son sens premier : Le loup dévore sa proie. Le sens figuré est un sens détourné, né d'une comparaison : Cet enfant dévore les livres. Dans le dictionnaire, le sens propre se trouve toujours en premier ; le sens figuré apparaît en dernier, précédé de la mention (fig.). De nombreuses expressions utilisent des mots au sens figuré : avoir la main verte (être bon jardinier), donner un coup de main (aider), avoir la langue bien pendue (être bavard), avoir un mot sur le bout de la langue (penser à un mot sans arriver à le dire), les bras m'en tombent (être étonné), être le bras droit (être l'assistant), avoir le cœur gros (être triste), avoir le cœur sur la main (être généreux).",
            examples: [
              { label: "Sens propre", sentence: "Le loup dévore sa proie. (il la mange)" },
              { label: "Sens figuré", sentence: "Cet enfant dévore les livres. (il lit beaucoup, très vite)" },
              { label: "Avoir la main verte", sentence: "être bon jardinier" },
              { label: "Avoir le cœur sur la main", sentence: "être généreux" },
              { label: "Avoir la langue bien pendue", sentence: "être bavard" },
            ],
            tip: "Dans le dictionnaire, le sens propre est donné en premier ; le sens figuré est souvent signalé par (fig.).",
            quickCheck: {
              question: "Dans « avoir le cœur gros », le mot « cœur » est employé au sens :",
              options: ["figuré", "propre"],
              correctOption: "figuré",
            },
            activities: [
              {
                title: "Sens propre ou figuré ?",
                prompt: "Dans « Il a un mot sur le bout de la langue », le sens est :",
                options: ["figuré", "propre"],
                correctOption: "figuré",
                explanation: "Il ne s'agit pas d'un vrai mot posé sur la langue : l'expression signifie ne pas retrouver un mot.",
              },
              {
                title: "Comprendre une expression",
                prompt: "Que signifie « donner un coup de main » ?",
                options: ["aider", "frapper quelqu'un", "serrer la main"],
                correctOption: "aider",
                explanation: "C'est une expression au sens figuré : donner un coup de main, c'est aider.",
              },
            ],
            exercises: [
              {
                question: "Que signifie « avoir la main verte » ?",
                options: ["être bon jardinier", "avoir les mains sales", "avoir froid aux mains"],
                correctOption: "être bon jardinier",
                sentenceComplete: "Avoir la main verte, c'est être bon jardinier.",
                explanationSteps: [
                  "L'expression est employée au sens figuré.",
                  "Avoir la main verte signifie être bon jardinier.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm1-vocab-07-niveaux-langage",
            title: "Les niveaux de langage",
            objective:
              "Reconnaître le langage soutenu, courant et familier, et adapter son langage à la situation.",
            rule: "Selon la personne à qui l'on s'adresse et le lieu où l'on se trouve, on emploie un niveau de langage différent. On distingue le langage soutenu (recherché), le langage courant et le langage familier ou populaire. Il est recommandé d'utiliser un langage soutenu à l'écrit et le langage courant dans la vie de tous les jours. Exemples : le visage (soutenu), la figure (courant), la tronche (familier) ; s'esclaffer (soutenu), rire (courant), se bidonner, se marrer (familier) ; se cacher (courant), se planquer (familier) ; le vacarme (soutenu), le bruit (courant) ; s'esquiver (soutenu), s'en aller (courant), décamper, se tailler (familier).",
            examples: [
              { label: "Soutenu", sentence: "le visage, s'esclaffer, le vacarme, s'esquiver" },
              { label: "Courant", sentence: "la figure, rire, le bruit, s'en aller" },
              { label: "Familier", sentence: "la tronche, se bidonner, se marrer, se planquer, décamper" },
              { label: "À l'écrit", sentence: "On privilégie le langage soutenu." },
            ],
            tip: "Adapte toujours ton niveau de langage : courant à l'école, soutenu à l'écrit, familier seulement avec ses proches.",
            quickCheck: {
              question: "Quel mot appartient au langage familier ?",
              options: ["la tronche", "le visage", "la figure"],
              correctOption: "la tronche",
            },
            activities: [
              {
                title: "Classer les mots",
                prompt: "« Le visage » appartient au langage :",
                options: ["soutenu", "familier", "populaire"],
                correctOption: "soutenu",
                explanation: "« Le visage » est le mot du langage soutenu ; « la figure » est courant et « la tronche » familier.",
              },
              {
                title: "Comprendre un mot familier",
                prompt: "Que signifie « se marrer » ?",
                options: ["rire", "se fâcher", "se cacher"],
                correctOption: "rire",
                explanation: "« Se marrer » est un mot familier qui signifie « rire ».",
              },
            ],
            exercises: [
              {
                question: "Quel mot du langage courant peut remplacer « s'esquiver » (soutenu) ?",
                options: ["s'en aller", "se planquer", "se tailler"],
                correctOption: "s'en aller",
                sentenceComplete: "S'esquiver est le synonyme soutenu de s'en aller.",
                explanationSteps: [
                  "« S'esquiver » est un verbe du langage soutenu.",
                  "Son équivalent courant est « s'en aller » ; « se planquer » et « se tailler » sont familiers.",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "cm1-vocab-08-onomatopees",
            title: "Les onomatopées",
            objective:
              "Comprendre ce qu'est une onomatopée et l'utiliser dans un récit.",
            rule: "Une onomatopée est un mot dont le son imite celui de l'action qu'il représente : crac, plouf, boum, meuh, cocorico, miaou, toc-toc, ding-dong, bzz. Les onomatopées sont souvent utilisées dans les bandes dessinées et les récits pour rendre une scène plus vivante. Elles sont invariables.",
            examples: [
              { label: "Un objet qui casse", sentence: "Crac !" },
              { label: "Une chute dans l'eau", sentence: "Plouf !" },
              { label: "Cris d'animaux", sentence: "Meuh ! Cocorico ! Miaou !" },
              { label: "Frapper à la porte", sentence: "Toc, toc, toc !" },
              { label: "Une explosion", sentence: "Boum !" },
            ],
            tip: "Une onomatopée imite un bruit ou un cri : crac, plouf, toc-toc, boum...",
            quickCheck: {
              question: "Quelle onomatopée imite un plongeon dans l'eau ?",
              options: ["Plouf", "Crac", "Meuh"],
              correctOption: "Plouf",
            },
            activities: [
              {
                title: "Associer le son",
                prompt: "Quelle onomatopée imite le cri du chat ?",
                options: ["Miaou", "Meuh", "Cocorico"],
                correctOption: "Miaou",
                explanation: "Le cri du chat est « miaou » ; « meuh » est celui de la vache et « cocorico » celui du coq.",
              },
              {
                title: "Compléter une bande dessinée",
                prompt: "Quelle onomatopée convient quand une assiette tombe et se casse ?",
                options: ["Crac", "Plouf", "Toc-toc"],
                correctOption: "Crac",
                explanation: "« Crac » imite le bruit de quelque chose qui se casse.",
              },
            ],
            exercises: [
              {
                question: "Quelle onomatopée imite le bruit d'une porte sur laquelle on frappe ?",
                options: ["Toc-toc", "Bzz", "Cocorico"],
                correctOption: "Toc-toc",
                sentenceComplete: "Toc, toc ! Quelqu'un frappe à la porte.",
                explanationSteps: [
                  "L'onomatopée doit imiter le bruit de l'action représentée.",
                  "Quand on frappe à une porte, on entend « toc-toc ».",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "cm1-vocab-09-themes",
            title: "Autour de thèmes",
            objective:
              "Classer et enrichir les mots autour d'un thème.",
            rule: "Un thème est un sujet autour duquel on regroupe des mots. Classer les mots par thèmes aide à enrichir son vocabulaire et à écrire des textes plus précis. Exemples de thèmes : la mer, le cinéma, les métiers, la photographie, la météo, les saisons, l'eau, le feu, les arbres, les plantes, les animaux, les oiseaux, le loup, l'équitation, le sport, les bateaux, les moyens de transport, la gare, l'agriculture, la pêche, la ferme, l'usine, les maisons, les céréales, les fruits, les légumes, la cuisine, les livres, les couleurs, les métaux, les tissus, les matériaux. Pour un thème donné, on peut chercher des noms, des adjectifs et des verbes.",
            examples: [
              { label: "La mer", sentence: "la vague, l'écume, la voile, le rivage, le phare, le marin" },
              { label: "La météo", sentence: "l'orage, la tempête, le brouillard, la pluie, ensoleillé" },
              { label: "La cuisine", sentence: "la casserole, l'ustensile, mijoter, épicer" },
              { label: "La ferme", sentence: "la grange, la charrue, le tracteur, labourer, l'élevage" },
            ],
            tip: "Quand tu écris un texte, note d'abord le thème, puis cherche des mots précis (noms, adjectifs, verbes) qui s'y rapportent.",
            quickCheck: {
              question: "À quel thème appartient « la vague, l'écume, le rivage » ?",
              options: ["La mer", "La cuisine", "La météo"],
              correctOption: "La mer",
            },
            activities: [
              {
                title: "Reconnaître le thème",
                prompt: "Quel thème regroupe « la grange, le tracteur, la charrue » ?",
                options: ["La ferme", "La mer", "La cuisine"],
                correctOption: "La ferme",
                explanation: "La grange, le tracteur et la charrue font partie du vocabulaire de la ferme.",
              },
              {
                title: "Classer par thème",
                prompt: "Quel mot n'appartient pas au thème de la météo ?",
                options: ["la casserole", "l'orage", "le brouillard"],
                correctOption: "la casserole",
                explanation: "La casserole appartient au thème de la cuisine, pas à celui de la météo.",
              },
            ],
            exercises: [
              {
                question: "Quel mot appartient au thème de la mer ?",
                options: ["le phare", "la casserole", "l'éclair"],
                correctOption: "le phare",
                sentenceComplete: "Le phare appartient au thème de la mer.",
                explanationSteps: [
                  "Il faut choisir le mot qui se rapporte à la mer.",
                  "Le phare guide les bateaux la nuit : il appartient au thème de la mer.",
                ],
              },
            ],
          },
          {
            number: 7,
            slug: "cm1-vocab-10-lexique-classe",
            title: "Lexique de la classe",
            objective:
              "Utiliser le lexique de la classe pour enrichir ses textes et ses rédactions.",
            rule: "Le lexique de la classe est l'ensemble des mots outils et des mots précis que l'on apprend pour lire, écrire et parler. Dans un cahier, on peut classer ce vocabulaire par thèmes ou par nature (noms, adjectifs, verbes) pour le réutiliser dans ses rédactions. Un texte soigné utilise des mots précis, des synonymes pour éviter les répétitions et le mot juste dans chaque situation. Avant d'écrire, on prépare une liste de mots ; après avoir écrit, on relit et on améliore son texte avec des mots plus précis.",
            examples: [
              { label: "Des noms", sentence: "l'écran, le clavier, le cartable, la bibliothèque" },
              { label: "Des adjectifs", sentence: "attentif, appliqué, silencieux, soigneux" },
              { label: "Des verbes", sentence: "copier, souligner, réciter, chercher, relire" },
              { label: "Améliorer son texte", sentence: "« un beau cheval » → « un superbe cheval gris »" },
            ],
            tip: "Range le vocabulaire nouveau dans ton cahier par thème ou par nature : tu pourras le réutiliser dans tes rédactions.",
            quickCheck: {
              question: "Pourquoi classe-t-on le vocabulaire de la classe ?",
              options: [
                "Pour le réutiliser dans les textes",
                "Pour le recopier sans attention",
                "Pour décorer le cahier",
              ],
              correctOption: "Pour le réutiliser dans les textes",
            },
            activities: [
              {
                title: "Choisir le mot précis",
                prompt: "Quel verbe signifie « regarder avec attention » ?",
                options: ["observer", "voir", "regarder"],
                correctOption: "observer",
                explanation: "« Observer », c'est regarder avec attention : c'est le mot le plus précis.",
              },
              {
                title: "Classer par nature",
                prompt: "Quel mot est un adjectif ?",
                options: ["appliqué", "copier", "le cartable"],
                correctOption: "appliqué",
                explanation: "« Appliqué » est un adjectif ; « copier » est un verbe et « le cartable » un nom.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est un verbe du lexique de la classe ?",
                options: ["souligner", "soigneux", "le clavier"],
                correctOption: "souligner",
                sentenceComplete: "Souligner est un verbe du lexique de la classe.",
                explanationSteps: [
                  "Il faut choisir un mot qui appartient au lexique de l'école et à la nature demandée.",
                  "« Souligner » est un verbe ; « soigneux » est un adjectif et « le clavier » un nom.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
