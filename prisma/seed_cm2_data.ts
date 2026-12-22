import type { SeedSubject } from "./seed_curriculum_types.js";

export const CLASS_LEVEL_CM2 = "CM2";

export const CM2_FRENCH_CURRICULUM: SeedSubject[] = [
  // =========================================================================
  // 1. GRAMMAIRE — 3 chapitres, 22 leçons (Manuel CM2 pp. 14–43)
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
          "Le nom, le déterminant, l'adjectif qualificatif, le verbe, le pronom, l'adverbe, la préposition et la conjonction.",
        lessons: [
          {
            number: 1,
            slug: "cm2-grammaire-01-le-nom",
            title: "Le nom",
            objective:
              "Reconnaître un nom, distinguer nom propre et nom commun, identifier son genre et son nombre.",
            rule: "Un nom désigne une personne, un animal ou une chose (concrète ou abstraite). Le nom propre désigne une personne, un animal ou un lieu particulier : il porte toujours une majuscule (Jeanne, Médor, la France). Le nom commun désigne une personne, un animal ou une chose en la nommant de façon générale (un prénom, le labrador, un pays). Un nom est masculin si le déterminant peut être « un » (ou si on peut le remplacer par « il » ou « ils »), féminin si le déterminant peut être « une » (ou « elle » ou « elles »). Un nom au singulier désigne un seul être ou une seule chose ; au pluriel, il en désigne plusieurs.",
            examples: [
              { label: "Nom propre", sentence: "Jeanne, Médor, la France" },
              { label: "Nom commun", sentence: "un prénom, le labrador, un pays" },
              { label: "Le genre", sentence: "un violoniste, un coléoptère (masculin) / une opération, une porte (féminin)" },
              { label: "Le nombre", sentence: "un porte-clés (singulier) / des porte-clés (pluriel)" },
            ],
            tip: "Si tu peux mettre « un », « une », « des » ou « le », « la », « les » devant un mot, c'est un nom !",
            quickCheck: {
              question: "Comment reconnaît-on un nom féminin ?",
              options: [
                "On peut le remplacer par « elle » ou « elles »",
                "On peut le remplacer par « il » ou « ils »",
                "Il désigne toujours un lieu particulier",
              ],
              correctOption: "On peut le remplacer par « elle » ou « elles »",
            },
            songTitle: "Le bal des noms",
            songLyrics:
              "Un nom se nomme, un nom désigne,\nPersonne, animal ou chose qui brille.\nPropre, il prend sa majuscule,\nCommun, il reste tout simple et nul.\nMasculin, féminin, singulier ou pluriel,\nLe nom s'accorde et devient éternel !",
            activities: [
              {
                title: "Propre ou commun ?",
                prompt: "Dans « la France », le mot « France » est un :",
                options: ["Nom propre", "Nom commun", "Déterminant"],
                correctOption: "Nom propre",
                explanation: "« France » désigne un lieu particulier et prend une majuscule : c'est un nom propre.",
              },
              {
                title: "Genre et nombre",
                prompt: "Quel est le genre et le nombre de « des opérations » ?",
                options: ["Féminin pluriel", "Masculin pluriel", "Féminin singulier"],
                correctOption: "Féminin pluriel",
                explanation: "On dit « une opération » : le nom est féminin et « des » annonce le pluriel.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est un nom commun ?",
                options: ["un pays", "Médor", "Jeanne"],
                correctOption: "un pays",
                sentenceComplete: "Un pays désigne une chose en la nommant de façon générale.",
                explanationSteps: [
                  "Médor et Jeanne sont des noms propres : ils désignent un animal ou une personne particulière et prennent une majuscule.",
                  "« un pays » désigne une chose de façon générale : c'est un nom commun.",
                ],
                tip: "Le nom propre garde toujours sa majuscule, même au milieu d'une phrase.",
              },
            ],
          },
          {
            number: 2,
            slug: "cm2-grammaire-02-le-determinant",
            title: "Le déterminant",
            objective:
              "Reconnaître les différentes familles de déterminants et comprendre leur rôle auprès du nom.",
            rule: "Un déterminant est un mot toujours placé devant un nom. Il sert à déterminer le genre et le nombre de ce nom. On distingue : les articles définis (le, la, l', les) et indéfinis (un, une, des) ; les articles définis contractés (au, aux, du, des) ; les adjectifs démonstratifs (ce, cet, cette, ces) ; les adjectifs possessifs (mon, ma, mes, ton, ta, tes, son, sa, ses, notre, votre, leur, leurs) ; les adjectifs interrogatifs ou exclamatifs (quel, quelle, quels, quelles) ; les adjectifs indéfinis (quelques, plusieurs, chaque, tout, aucun...) ; les adjectifs numéraux (deux, trois, dix...).",
            examples: [
              { label: "Déterminants variés", sentence: "son opération, quelques personnes, ce travail" },
              { label: "Devant voyelle ou h muet", sentence: "l'œil, l'hexagone, l'affiche, l'harmonie" },
              { label: "Articles définis contractés", sentence: "un travail, au travail, du pinceau, aux cartons" },
              { label: "Démonstratifs", sentence: "ce dessin, cet essai, cet homme, cette gomme, ces tableaux" },
              { label: "Interrogatifs et exclamatifs", sentence: "Quel pinceau ? Quelle brosse ? Quels portraits ? Quelles couleurs ?" },
            ],
            tip: "Le déterminant fait partie du groupe nominal : il s'accorde toujours avec le nom qu'il accompagne.",
            quickCheck: {
              question: "Quel déterminant est un article défini contracté ?",
              options: ["aux", "une", "cet"],
              correctOption: "aux",
            },
            activities: [
              {
                title: "Reconnaître la famille",
                prompt: "Dans « cet essai », quel type de déterminant est « cet » ?",
                options: ["Un adjectif démonstratif", "Un article défini", "Un adjectif possessif"],
                correctOption: "Un adjectif démonstratif",
                explanation: "« cet » désigne précisément l'essai dont on parle : c'est un adjectif démonstratif.",
              },
              {
                title: "Devant un h muet",
                prompt: "Complète : « ... harmonie »",
                options: ["l'", "une", "des"],
                correctOption: "l'",
                explanation: "Devant un nom commençant par une voyelle ou un h muet, le déterminant défini s'écrit « l' ».",
              },
            ],
            exercises: [
              {
                question: "Quels sont les déterminants dans « Les esquisses de ce peintre sont prêtes. » ?",
                options: ["Les, ce", "esquisses, peintre", "sont, prêtes"],
                correctOption: "Les, ce",
                sentenceComplete: "Les (esquisses) et ce (peintre) sont des déterminants.",
                explanationSteps: [
                  "Le déterminant est toujours placé devant un nom.",
                  "« Les » annonce « esquisses » et « ce » annonce « peintre ».",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm2-grammaire-03-l-adjectif-qualificatif",
            title: "L'adjectif qualificatif",
            objective:
              "Repérer l'adjectif qualificatif, sa place, son accord et ses différentes sortes.",
            rule: "L'adjectif qualificatif précise les particularités (qualités, défauts, etc.) de la personne, de l'animal ou de la chose désignée par le nom. Un adjectif se rapporte toujours à un nom (ou à un pronom) et s'accorde en genre et en nombre avec lui. Il peut être placé dans un groupe nominal (un vieux cheval rafistolé), derrière un verbe d'état (les enfants paraissent heureux) ou détaché du nom (Intrépide, Gaby se lance dans la pente !). Il existe plusieurs sortes d'adjectifs : les adjectifs qualificatifs, les adjectifs verbaux (participes présents employés comme adjectifs : un air déplaisant) et les adjectifs dérivés du participe passé (des locaux abandonnés, un mystère résolu).",
            examples: [
              { label: "Dans le groupe nominal", sentence: "un vieux cheval rafistolé, une cachette inattendue" },
              { label: "Derrière un verbe d'état", sentence: "Les enfants paraissent heureux." },
              { label: "Détaché du nom", sentence: "Intrépide, Gaby se lance dans la pente !" },
              { label: "Accord", sentence: "une cachette inattendue, un cheval pommelé, des enquêteurs maladroits" },
              { label: "Adjectif verbal", sentence: "un air déplaisant, des bruits surprenants" },
              { label: "Dérivé du participe passé", sentence: "des locaux abandonnés, un mystère résolu" },
            ],
            tip: "L'adjectif s'accorde toujours avec le nom qu'il accompagne : demande-toi ce que désigne l'adjectif !",
            quickCheck: {
              question: "Comment s'appelle l'adjectif formé sur le participe passé d'un verbe ?",
              options: ["Un adjectif dérivé du participe passé", "Un adjectif verbal", "Un adjectif démonstratif"],
              correctOption: "Un adjectif dérivé du participe passé",
            },
            activities: [
              {
                title: "Quelle sorte d'adjectif ?",
                prompt: "Dans « un air déplaisant », l'adjectif est :",
                options: ["Un adjectif verbal", "Un adjectif dérivé du participe passé", "Un adjectif numéral"],
                correctOption: "Un adjectif verbal",
                explanation: "« déplaisant » est un participe présent employé comme adjectif : c'est un adjectif verbal.",
              },
              {
                title: "Accord de l'adjectif",
                prompt: "Complète : « des enquêteurs ... »",
                options: ["maladroits", "maladroit", "maladroites"],
                correctOption: "maladroits",
                explanation: "« enquêteurs » est masculin pluriel : l'adjectif s'accorde et prend « -s ».",
              },
            ],
            exercises: [
              {
                question: "Dans « Les chutes sont spectaculaires ! », quelle est la fonction de l'adjectif « spectaculaires » ?",
                options: ["Attribut du sujet", "Épithète du nom", "Apposition"],
                correctOption: "Attribut du sujet",
                sentenceComplete: "Les chutes sont spectaculaires : « spectaculaires » est attribut du sujet.",
                explanationSteps: [
                  "L'adjectif est séparé du nom « chutes » par le verbe d'état « sont ».",
                  "Un adjectif placé derrière un verbe d'état est attribut du sujet.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm2-grammaire-04-le-verbe",
            title: "Le verbe",
            objective:
              "Identifier le verbe, distinguer action et état, verbes transitifs, intransitifs et pronominaux.",
            rule: "Un verbe est un mot qui exprime en général une action (hisser, réciter, voyager) ou un état (sembler, devenir, paraître, rester, se montrer, demeurer). Les verbes se conjuguent : ils se transforment selon le temps, le mode et la personne de conjugaison. La plupart des verbes d'action peuvent avoir un complément d'objet direct : ce sont les verbes transitifs (prendre, v.t.). Certains verbes d'action ne peuvent jamais avoir de c.o.d. : ce sont les verbes intransitifs (marcher, v.i.). Certains verbes se conjuguent avec un pronom réfléchi : ce sont les verbes pronominaux (se préparer, je me prépare). Pour certains temps appelés temps composés, les verbes ont besoin d'un auxiliaire : être ou avoir.",
            examples: [
              { label: "Verbe d'action", sentence: "hisser, réciter, voyager" },
              { label: "Verbe d'état", sentence: "sembler, devenir, paraître, rester, se montrer, demeurer" },
              { label: "Verbe transitif", sentence: "prendre (v.t.) : prendre un livre" },
              { label: "Verbe intransitif", sentence: "marcher (v.i.) : il n'a jamais de c.o.d." },
              { label: "Verbe pronominal", sentence: "se préparer : je me prépare, tu te prépares" },
            ],
            tip: "Pour reconnaître un verbe, change sa terminaison : si le mot se transforme au passé ou au futur, c'est un verbe.",
            quickCheck: {
              question: "Qu'appelle-t-on un verbe d'état ?",
              options: [
                "Un verbe qui ressemble par son sens au verbe être",
                "Un verbe qui ne peut jamais être conjugué",
                "Un verbe qui exprime toujours une action violente",
              ],
              correctOption: "Un verbe qui ressemble par son sens au verbe être",
            },
            activities: [
              {
                title: "Action ou état ?",
                prompt: "Dans « Les enfants paraissent heureux. », le verbe « paraissent » est :",
                options: ["Un verbe d'état", "Un verbe d'action", "Un verbe intransitif"],
                correctOption: "Un verbe d'état",
                explanation: "« paraître » ressemble par son sens à « être » : c'est un verbe d'état.",
              },
              {
                title: "Transitif ou intransitif ?",
                prompt: "Le verbe « marcher » est :",
                options: ["Intransitif", "Transitif", "Pronominal"],
                correctOption: "Intransitif",
                explanation: "Il n'a jamais de complément d'objet direct : c'est un verbe intransitif (v.i.).",
              },
            ],
            exercises: [
              {
                question: "Dans « Ils ne se sont jamais trompés dans l'analyse. », quel est le groupe-verbe ?",
                options: ["ne se sont jamais trompés", "Ils", "l'analyse"],
                correctOption: "ne se sont jamais trompés",
                sentenceComplete: "Le groupe-verbe est « ne se sont jamais trompés ».",
                explanationSteps: [
                  "Le groupe-verbe comprend le verbe conjugué avec son auxiliaire : « sont trompés ».",
                  "On y inclut aussi les adverbes de négation « ne ... jamais » et le pronom réfléchi « se ».",
                ],
                tip: "Le groupe-verbe est comme une boîte : on y glisse l'auxiliaire, la négation et le pronom réfléchi.",
              },
            ],
          },
          {
            number: 5,
            slug: "cm2-grammaire-05-le-pronom",
            title: "Le pronom",
            objective:
              "Reconnaître les différentes sortes de pronoms et comprendre leur rôle de remplaçant du nom.",
            rule: "Pour éviter de répéter un nom, on peut le remplacer par un pronom. On distingue : les pronoms personnels (je, tu, il, elle, nous, vous, ils, elles ; me, te, le, la, l', nous, vous, les ; me, moi, te, toi, lui, elle, nous, vous, leur, eux, elles ; y, en) ; les pronoms possessifs (le mien, le tien, le sien, le nôtre, le vôtre, le leur...) ; les pronoms démonstratifs (celui, celle, ceux, celles, celui-ci, celui-là...) ; les pronoms relatifs (qui, que, quoi, dont, où, lequel, laquelle...) : le pronom relatif remplace un nom d'une proposition dans une autre proposition ; d'autres pronoms (on, se, quelqu'un, quelque chose, quiconque...).",
            examples: [
              { label: "Remplace un nom", sentence: "Le Bouc écoute les conseils du Renard qui le laisse ensuite au fond du puits." },
              { label: "Pronom relatif", sentence: "Perrette imaginait des projets qui enrichiraient sa ferme. (« qui » remplace « projets »)" },
              { label: "Pronoms personnels", sentence: "Elle les regarde. Vous en parlez. Je leur prête le mien." },
              { label: "Pronoms démonstratifs", sentence: "celui-ci, celle-là, ceux-là" },
            ],
            tip: "Le pronom évite la répétition : regarde toujours quel nom ou quel groupe de mots il remplace.",
            quickCheck: {
              question: "Quel pronom remplace un nom d'une proposition dans une autre proposition ?",
              options: ["Le pronom relatif", "Le pronom possessif", "Le pronom personnel"],
              correctOption: "Le pronom relatif",
            },
            activities: [
              {
                title: "Quel pronom ?",
                prompt: "Dans « Je leur prête le mien. », le pronom « le mien » est un pronom :",
                options: ["Possessif", "Démonstratif", "Relatif"],
                correctOption: "Possessif",
                explanation: "« le mien » indique la possession : c'est un pronom possessif.",
              },
              {
                title: "Le pronom relatif",
                prompt: "Dans « Perrette imaginait des projets qui enrichiraient sa ferme. », le pronom relatif est :",
                options: ["qui", "des", "sa"],
                correctOption: "qui",
                explanation: "« qui » remplace « projets » et introduit la proposition subordonnée relative.",
              },
            ],
            exercises: [
              {
                question: "Par quel pronom peut-on remplacer « les conseils » dans « Le Bouc écoute les conseils du Renard. » ?",
                options: ["les", "le", "leur"],
                correctOption: "les",
                sentenceComplete: "Le Bouc les écoute.",
                explanationSteps: [
                  "« les conseils » est un groupe nominal au pluriel qui a la fonction de c.o.d.",
                  "Un c.o.d. au pluriel se remplace par le pronom personnel « les », placé devant le verbe.",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "cm2-grammaire-06-l-adverbe",
            title: "L'adverbe",
            objective:
              "Reconnaître l'adverbe, son invariable et les différentes sortes d'adverbes.",
            rule: "L'adverbe est un mot invariable qui nuance le sens soit d'un adjectif (un chargement très suspect), soit d'un verbe (Les matelots embarquent rapidement quelques caisses), soit d'un autre adverbe (Julien leur jouera très volontiers des airs sur son violon). Il existe différentes sortes d'adverbes : les adverbes de lieu, de temps, de quantité, de manière ; les adverbes d'interrogation (comment, combien, pourquoi) ; les adverbes de négation (ne... pas, ne... jamais, ni... ni) ; les adverbes de liaison (alors, aussitôt, soudain, par ailleurs, ensuite).",
            examples: [
              { label: "Nuance un adjectif", sentence: "Le chargement du navire est très suspect." },
              { label: "Nuance un verbe", sentence: "Les matelots embarquent rapidement quelques caisses." },
              { label: "Nuance un autre adverbe", sentence: "Julien leur jouera très volontiers des airs sur son violon." },
              { label: "Adverbes de liaison", sentence: "alors, aussitôt, soudain, ensuite" },
            ],
            tip: "L'adverbe ne change jamais : il est invariable, même quand le verbe ou le nom change de nombre.",
            quickCheck: {
              question: "Qu'est-ce qu'un adverbe ?",
              options: [
                "Un mot invariable qui nuance le sens d'un adjectif, d'un verbe ou d'un autre adverbe",
                "Un mot variable qui s'accorde avec le nom",
                "Un mot qui désigne une personne, un animal ou une chose",
              ],
              correctOption: "Un mot invariable qui nuance le sens d'un adjectif, d'un verbe ou d'un autre adverbe",
            },
            activities: [
              {
                title: "Que nuance l'adverbe ?",
                prompt: "Dans « un roman très connu », l'adverbe « très » nuance :",
                options: ["Un adjectif", "Un verbe", "Un autre adverbe"],
                correctOption: "Un adjectif",
                explanation: "« très » précise l'intensité de l'adjectif « connu ».",
              },
              {
                title: "Adverbe de liaison",
                prompt: "Dans « Soudain, le vent se leva. », « Soudain » est :",
                options: ["Un adverbe de liaison", "Un adverbe de négation", "Un adjectif qualificatif"],
                correctOption: "Un adverbe de liaison",
                explanation: "« Soudain » relie et organise le récit : c'est un adverbe de liaison.",
              },
            ],
            exercises: [
              {
                question: "Dans « Nous travaillons bien. », quelle est la nature du mot « bien » ?",
                options: ["Un adverbe", "Un adjectif", "Un pronom"],
                correctOption: "Un adverbe",
                sentenceComplete: "Dans « Nous travaillons bien. », « bien » est un adverbe.",
                explanationSteps: [
                  "« bien » précise la manière dont nous travaillons : il nuance le verbe.",
                  "Il ne s'accorde pas et ne change jamais de forme : c'est un adverbe.",
                ],
              },
            ],
          },
          {
            number: 7,
            slug: "cm2-grammaire-07-la-preposition",
            title: "La préposition",
            objective:
              "Reconnaître la préposition, ses emplois et les prépositions contractées.",
            rule: "Une préposition est un petit mot invariable qui met en rapport deux groupes de mots. Elle est placée devant un nom seul, un groupe du nom ou un pronom (Le père de Julien a travaillé à Haïti dans une exploitation) ; devant un verbe au participe présent avec la préposition « en » (Julien lut le document officiel en tremblant) ; devant un verbe à l'infinitif avec les prépositions à, de, par, pour, sans (Il se mit à douter). Parfois la préposition se contracte avec un déterminant : à + le = au, à + les = aux, de + le = du, de + les = des. Principales prépositions : à, dans, par, pour, en, vers, avec, de, sans, sous, sur, chez, pendant, contre, entre, parmi, avant, après, devant, derrière.",
            examples: [
              { label: "Devant un groupe nominal", sentence: "Le père de Julien a travaillé à Haïti dans une exploitation." },
              { label: "Devant un participe présent", sentence: "Julien lut le document officiel en tremblant." },
              { label: "Devant un infinitif", sentence: "Il se mit à douter." },
              { label: "Prépositions contractées", sentence: "La fabrique du père de Julien extrait le cacao à partir des fèves." },
            ],
            tip: "La préposition est un petit mot invariable : elle n'a ni genre ni nombre, elle ne change jamais.",
            quickCheck: {
              question: "Quelle est la préposition contractée formée par « à + les » ?",
              options: ["aux", "au", "des"],
              correctOption: "aux",
            },
            activities: [
              {
                title: "Trouver la préposition",
                prompt: "Dans « Il se mit à douter. », la préposition est :",
                options: ["à", "se", "mit"],
                correctOption: "à",
                explanation: "« à » est placée devant le verbe à l'infinitif « douter » : c'est une préposition.",
              },
              {
                title: "Préposition contractée",
                prompt: "Complète : « Il revient ... marché » (de + le)",
                options: ["du", "au", "des"],
                correctOption: "du",
                explanation: "« de + le » se contracte en « du » : il revient du marché.",
              },
            ],
            exercises: [
              {
                question: "Quelles sont les prépositions dans « Le père de Julien a travaillé à Haïti dans une exploitation. » ?",
                options: ["de, à, dans", "père, travaillé, exploitation", "le, une"],
                correctOption: "de, à, dans",
                sentenceComplete: "de, à et dans sont des prépositions.",
                explanationSteps: [
                  "« de » introduit le groupe du nom complément du nom « père ».",
                  "« à » et « dans » introduisent les compléments circonstanciels de lieu.",
                ],
              },
            ],
          },
          {
            number: 8,
            slug: "cm2-grammaire-08-la-conjonction",
            title: "La conjonction",
            objective:
              "Distinguer conjonctions de coordination et de subordination et leur rôle de liaison.",
            rule: "Une conjonction est un petit mot invariable qui attache ensemble deux noms ou deux groupes nominaux, deux adjectifs, deux adverbes, deux pronoms, deux verbes à l'infinitif ou deux propositions. Il existe deux sortes de conjonctions : les conjonctions de coordination (mais, ou, et, donc, or, ni, car), qui relient deux groupes de même « niveau » ; les conjonctions de subordination (que, parce que, pour que, bien que, afin que...), qui relient deux propositions de niveaux différents (une proposition principale et une proposition subordonnée).",
            examples: [
              { label: "Deux groupes nominaux", sentence: "Boris et Natacha montent dans la troïka." },
              { label: "Deux adjectifs", sentence: "Nous lisons un roman court mais passionnant." },
              { label: "Deux propositions", sentence: "La guenon jette la noix et le singe ramasse le fruit." },
              { label: "Conjonction de subordination", sentence: "Nous sortirons bien qu'il pleuve." },
            ],
            tip: "Les conjonctions de coordination se retiennent avec « mais, où, et, donc, or, ni, car » : elles relient des groupes de même niveau.",
            quickCheck: {
              question: "Quelle liste ne contient que des conjonctions de coordination ?",
              options: ["mais, ou, et, donc, or, ni, car", "que, parce que, pour que", "dans, sur, sous, avec"],
              correctOption: "mais, ou, et, donc, or, ni, car",
            },
            activities: [
              {
                title: "Coordination ou subordination ?",
                prompt: "Dans « Nous sortirons bien qu'il pleuve. », « bien que » est une conjonction de :",
                options: ["Subordination", "Coordination", "Négation"],
                correctOption: "Subordination",
                explanation: "« bien que » relie une proposition principale et une proposition subordonnée : c'est une conjonction de subordination.",
              },
              {
                title: "Que relie la conjonction ?",
                prompt: "Dans « Il roule prudemment et lentement. », « et » relie deux :",
                options: ["Adverbes", "Noms", "Pronoms"],
                correctOption: "Adverbes",
                explanation: "« prudemment » et « lentement » sont deux adverbes : « et » les relie.",
              },
            ],
            exercises: [
              {
                question: "Dans « Tu vas grandir et mûrir. », que relie la conjonction « et » ?",
                options: ["Deux verbes à l'infinitif", "Deux noms", "Deux adjectifs"],
                correctOption: "Deux verbes à l'infinitif",
                sentenceComplete: "« et » relie les deux verbes à l'infinitif « grandir » et « mûrir ».",
                explanationSteps: [
                  "« grandir » et « mûrir » sont des verbes à l'infinitif.",
                  "La conjonction « et » les attache ensemble.",
                ],
              },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "La fonction des groupes de mots",
        description:
          "Le groupe-verbe, le groupe-sujet, le c.o.d., l'attribut du sujet, les compléments circonstanciels, le c.o.i., le complément du nom et les fonctions de l'adjectif.",
        lessons: [
          {
            number: 1,
            slug: "cm2-grammaire-09-le-groupe-verbe",
            title: "Le groupe-verbe",
            objective:
              "Identifier le groupe-verbe et les éléments qui le composent.",
            rule: "Les phrases sont construites avec des groupes de mots. Le groupe-verbe est le groupe « moteur » de la phrase parce qu'il traduit l'action. On le reconnaît parce qu'il peut se conjuguer. Dans le groupe-verbe, on inclut : le verbe conjugué (avec son auxiliaire être ou avoir) ; les adverbes de négation (ne... pas, ne... plus, etc.) ; le pronom réfléchi pour les verbes pronominaux. Codage : on encadre le groupe-verbe au stylo rouge.",
            examples: [
              { label: "Verbe simple", sentence: "Dans la ville de Hamelin, les habitants semblaient très accablés." },
              { label: "Avec négation", sentence: "Les habitants ne remercièrent pas le joueur de flûte." },
              { label: "Avec pronom réfléchi", sentence: "Le joueur de flûte se vengera par la suite." },
              { label: "Auxiliaire, négation et pronom réfléchi", sentence: "Les habitants ne se sont pas méfiés de lui." },
            ],
            tip: "Le groupe-verbe est comme une boîte : on y range le verbe conjugué, son auxiliaire, la négation et le pronom réfléchi.",
            quickCheck: {
              question: "Quels éléments peut-on trouver dans le groupe-verbe ?",
              options: [
                "Le verbe conjugué, son auxiliaire, la négation et le pronom réfléchi",
                "Le nom et son déterminant",
                "L'adjectif et le complément du nom",
              ],
              correctOption: "Le verbe conjugué, son auxiliaire, la négation et le pronom réfléchi",
            },
            activities: [
              {
                title: "Repérer le groupe-verbe",
                prompt: "Dans « Les habitants ne remercièrent pas le joueur de flûte. », le groupe-verbe est :",
                options: ["ne remercièrent pas", "les habitants", "le joueur de flûte"],
                correctOption: "ne remercièrent pas",
                explanation: "Le groupe-verbe comprend le verbe « remercièrent » et les adverbes de négation « ne... pas ».",
              },
              {
                title: "Auxiliaire et pronom",
                prompt: "Dans « Les habitants ne se sont pas méfiés de lui. », quel élément n'appartient PAS au groupe-verbe ?",
                options: ["de lui", "ne", "se"],
                correctOption: "de lui",
                explanation: "« de lui » est un complément du verbe : il reste à l'extérieur du groupe-verbe.",
              },
            ],
            exercises: [
              {
                question: "Dans « Le joueur de flûte se vengera par la suite. », quel est le groupe-verbe ?",
                options: ["se vengera", "le joueur de flûte", "par la suite"],
                correctOption: "se vengera",
                sentenceComplete: "Le groupe-verbe est « se vengera ».",
                explanationSteps: [
                  "Le verbe « vengera » se conjugue : il fait partie du groupe-verbe.",
                  "Le pronom réfléchi « se » est inclus dans le groupe-verbe avec le verbe pronominal.",
                ],
                tip: "Pour trouver le groupe-verbe, repère d'abord le verbe conjugué, puis ajoute son auxiliaire, sa négation et son pronom réfléchi.",
              },
            ],
          },
          {
            number: 2,
            slug: "cm2-grammaire-10-le-groupe-sujet",
            title: "Le groupe-sujet",
            objective:
              "Trouver le groupe-sujet, connaître ses places et repérer le sujet grammatical.",
            rule: "Le groupe-sujet est le groupe de mots qui fait l'action du verbe. On le trouve en posant la question « Qui est-ce qui ... ? ». Il doit être recherché quand on a trouvé le groupe-verbe. Un groupe-sujet n'est pas toujours juste devant le groupe-verbe ; il peut se trouver derrière : on l'appelle alors sujet inversé. Un même groupe-sujet peut servir pour plusieurs groupes-verbes. Au sein du groupe-sujet, le mot le plus important est le sujet grammatical (dans « les habitants de la ville », le sujet grammatical est « habitants »). Lorsque le verbe a plusieurs sujets grammaticaux au singulier, il se conjugue à la 3e personne du pluriel. Codage : on souligne le groupe-sujet au stylo rouge.",
            examples: [
              { label: "Groupe-sujet devant", sentence: "Grâce à son instrument, le talentueux flûtiste débarrassa la ville de ses rats." },
              { label: "Sujet inversé", sentence: "Où emmènera-t-il les enfants ?" },
              { label: "Un sujet pour deux verbes", sentence: "Tous les rats sortirent des caves et suivirent le flûtiste." },
              { label: "Sujet grammatical", sentence: "Les habitants de la ville sont ingrats. (sujet grammatical : « habitants »)" },
              { label: "Plusieurs sujets", sentence: "Le bourgmestre et le flûtiste s'accordèrent sur la récompense." },
            ],
            tip: "Le sujet grammatical est le nom principal du groupe-sujet : c'est avec lui que le verbe s'accorde.",
            quickCheck: {
              question: "Quelle question permet de trouver le groupe-sujet ?",
              options: [
                "Qui est-ce qui... ?",
                "Où ? quand ? comment ?",
                "À qui ? à quoi ?",
              ],
              correctOption: "Qui est-ce qui... ?",
            },
            activities: [
              {
                title: "Trouver le groupe-sujet",
                prompt: "Dans « Tous les rats sortirent des caves. », le groupe-sujet est :",
                options: ["Tous les rats", "les caves", "sortirent"],
                correctOption: "Tous les rats",
                explanation: "On pose la question « Qui est-ce qui sortit des caves ? » : tous les rats.",
              },
              {
                title: "Sujet grammatical",
                prompt: "Dans « Les habitants de la ville sont ingrats. », quel est le sujet grammatical ?",
                options: ["habitants", "ville", "Les"],
                correctOption: "habitants",
                explanation: "Le mot principal du groupe-sujet est le nom « habitants » : c'est avec lui que le verbe s'accorde.",
              },
            ],
            exercises: [
              {
                question: "Dans « Où emmènera-t-il les enfants ? », comment appelle-t-on le sujet « il » ?",
                options: ["Un sujet inversé", "Un sujet grammatical", "Un complément d'objet"],
                correctOption: "Un sujet inversé",
                sentenceComplete: "« il » est un sujet inversé, placé derrière le groupe-verbe.",
                explanationSteps: [
                  "Le groupe-verbe est « emmènera ».",
                  "Le pronom « il » est placé derrière le verbe : c'est un sujet inversé.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm2-grammaire-11-le-complement-d-objet-direct",
            title: "Le complément d'objet direct",
            objective:
              "Reconnaître le c.o.d., le trouver grâce aux questions « qui ? quoi ? » et connaître sa nature.",
            rule: "La phrase la plus simple se compose d'un verbe et de son sujet, mais souvent le verbe a besoin d'être complété. Le complément d'objet direct suit directement le verbe, sans préposition. Il indique l'objet de l'action, ce sur quoi ou sur qui s'exerce l'action. Il répond à la question « qui ? quoi ? » posée après le groupe-verbe et le groupe-sujet. Il est constitué soit d'un groupe nominal placé derrière le groupe-verbe, soit d'un pronom (le, la, l', les, nous...) placé devant le verbe conjugué. Derrière un verbe d'état (être, sembler, devenir, paraître...), il n'y a jamais de c.o.d. Codage : on souligne le c.o.d. au stylo bleu.",
            examples: [
              { label: "Groupe nominal", sentence: "Près du torrent, il rencontre une carpe." },
              { label: "Question « qui ? »", sentence: "Sur la montagne, il questionne trois sages vieillards." },
              { label: "Groupe nominal long", sentence: "Le jeune homme traverse aisément le torrent tumultueux." },
              { label: "Pronom placé devant le verbe", sentence: "Le jeune homme le traverse aisément." },
            ],
            tip: "Le c.o.d. répond à « qui ? » ou « quoi ? » posées après le verbe, et il n'est jamais introduit par une préposition.",
            quickCheck: {
              question: "Quelles questions poser pour trouver le c.o.d. ?",
              options: ["Qui ? quoi ?", "Où ? quand ?", "À qui ? de quoi ?"],
              correctOption: "Qui ? quoi ?",
            },
            activities: [
              {
                title: "Trouver le c.o.d.",
                prompt: "Dans « Près du torrent, il rencontre une carpe. », le c.o.d. est :",
                options: ["une carpe", "Près du torrent", "il"],
                correctOption: "une carpe",
                explanation: "Il rencontre quoi ? Une carpe : le c.o.d. suit directement le verbe.",
              },
              {
                title: "Verbe d'état",
                prompt: "Dans « La carpe deviendra un dragon. », le groupe « un dragon » est :",
                options: ["Un attribut du sujet", "Un c.o.d.", "Un complément circonstanciel"],
                correctOption: "Un attribut du sujet",
                explanation: "« devenir » est un verbe d'état : il n'a jamais de c.o.d. « un dragon » désigne la même chose que « la carpe », c'est l'attribut du sujet.",
              },
            ],
            exercises: [
              {
                question: "Dans « Sur son chemin, l'étudiant rencontre un jardinier et une carpe centenaire. », quel est le c.o.d. ?",
                options: ["un jardinier et une carpe centenaire", "Sur son chemin", "l'étudiant"],
                correctOption: "un jardinier et une carpe centenaire",
                sentenceComplete: "L'étudiant rencontre qui ? Un jardinier et une carpe centenaire : c'est le c.o.d.",
                explanationSteps: [
                  "On pose la question « l'étudiant rencontre qui ? » après le groupe-verbe et le groupe-sujet.",
                  "La réponse « un jardinier et une carpe centenaire » suit directement le verbe, sans préposition.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm2-grammaire-12-l-attribut-du-sujet",
            title: "L'attribut du sujet",
            objective:
              "Repérer l'attribut du sujet après un verbe d'état et comprendre son accord.",
            rule: "Après un verbe d'état (être, sembler, devenir, paraître, rester, avoir l'air, etc.), il n'y a jamais de c.o.d. ; il y a généralement un groupe de mots dont la fonction est d'être attribut du sujet. Ce terme signifie que le groupe-sujet et l'attribut du sujet représentent la même personne, la même chose. Lorsque l'attribut du sujet est un adjectif, cet adjectif s'accorde en genre et en nombre avec le nom qu'il accompagne. Il n'y a pas toujours d'attribut du sujet après un verbe d'état. Codage : on souligne l'attribut du sujet au stylo rouge, en pointillés.",
            examples: [
              { label: "Attribut du sujet nom", sentence: "Le jeune homme est un brillant étudiant vietnamien." },
              { label: "Verbe devenir", sentence: "La vieille carpe goulue devint un énorme dragon." },
              { label: "Attribut adjectif", sentence: "L'ermite restera pauvre." },
              { label: "Accord de l'attribut", sentence: "Les remous du torrent étaient impressionnants." },
              { label: "Pas d'attribut", sentence: "Les trois sages restent dans les sommets brumeux." },
            ],
            tip: "Pour reconnaître l'attribut du sujet, demande-toi : est-ce que ce groupe désigne la même personne ou la même chose que le sujet ?",
            quickCheck: {
              question: "Après un verbe d'état, peut-on trouver un c.o.d. ?",
              options: [
                "Non, jamais",
                "Oui, toujours",
                "Seulement lorsqu'il y a un adjectif",
              ],
              correctOption: "Non, jamais",
            },
            activities: [
              {
                title: "Trouver l'attribut du sujet",
                prompt: "Dans « L'ermite restera pauvre. », l'attribut du sujet est :",
                options: ["pauvre", "restera", "L'ermite"],
                correctOption: "pauvre",
                explanation: "« restera » est un verbe d'état : « pauvre » désigne l'état de l'ermite, c'est l'attribut du sujet.",
              },
              {
                title: "Accord de l'attribut",
                prompt: "Complète : « Les remous du torrent étaient ... »",
                options: ["impressionnants", "impressionnant", "impressionnantes"],
                correctOption: "impressionnants",
                explanation: "Le sujet « remous » est masculin pluriel : l'attribut s'accorde et prend « -s ».",
              },
            ],
            exercises: [
              {
                question: "Dans « La vieille carpe goulue devint un énorme dragon. », quelle est la fonction de « un énorme dragon » ?",
                options: ["Attribut du sujet", "C.o.d.", "Complément du nom"],
                correctOption: "Attribut du sujet",
                sentenceComplete: "« un énorme dragon » est attribut du sujet « la vieille carpe goulue ».",
                explanationSteps: [
                  "« devint » est un verbe d'état : il ne peut pas avoir de c.o.d.",
                  "« un énorme dragon » désigne la même chose que le sujet : c'est l'attribut du sujet.",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "cm2-grammaire-13-les-complements-circonstanciels",
            title: "Les compléments circonstanciels",
            objective:
              "Repérer les compléments circonstanciels, leurs questions et leurs différentes natures.",
            rule: "Dans une phrase, les compléments circonstanciels sont les groupes de mots qui précisent les circonstances de l'action. Pour les trouver, on reprend le groupe-verbe et le groupe-sujet, puis on pose les questions : où ? (complément circonstanciel de lieu), quand ? (complément circonstanciel de temps), comment ? (complément circonstanciel de manière). Il peut y avoir un, aucun ou plusieurs compléments circonstanciels. Leur nature peut être : un nom (ou groupe nominal) précédé ou non d'une préposition ; un pronom ; un verbe au participe présent précédé de la préposition « en » ; un adverbe. Le complément circonstanciel de temps peut indiquer une date (quand ?) ou une durée (combien de temps ?). Codage : on souligne ces compléments au stylo noir.",
            examples: [
              { label: "Plusieurs compléments", sentence: "Dans le désert, après une longue discussion, l'aviateur dessine avec impatience une boîte pour le mouton du petit prince." },
              { label: "Groupe nominal", sentence: "Dans le désert, les fennecs chassent la nuit." },
              { label: "Pronom", sentence: "Ils y chassent." },
              { label: "Participe présent", sentence: "L'aviateur discute en dessinant." },
              { label: "Adverbe", sentence: "L'enfant attend patiemment." },
            ],
            tip: "Les compléments circonstanciels peuvent souvent être déplacés ou supprimés : la phrase reste correcte !",
            quickCheck: {
              question: "Quel complément circonstanciel répond à la question « quand ? » ?",
              options: ["Le complément circonstanciel de temps", "Le complément circonstanciel de lieu", "Le complément circonstanciel de manière"],
              correctOption: "Le complément circonstanciel de temps",
            },
            activities: [
              {
                title: "Quelle circonstance ?",
                prompt: "Dans « L'enfant attend patiemment. », le complément circonstanciel est :",
                options: ["patiemment", "L'enfant", "attend"],
                correctOption: "patiemment",
                explanation: "L'enfant attend comment ? Patiemment : c'est un complément circonstanciel de manière.",
              },
              {
                title: "Nature du complément",
                prompt: "Dans « L'aviateur discute en dessinant. », quelle est la nature du complément circonstanciel ?",
                options: ["Un verbe au participe présent", "Un nom", "Un adverbe"],
                correctOption: "Un verbe au participe présent",
                explanation: "« en dessinant » est un verbe au participe présent précédé de la préposition « en ».",
              },
            ],
            exercises: [
              {
                question: "Dans « Dans le désert, les fennecs chassent la nuit. », quels sont les compléments circonstanciels ?",
                options: ["Dans le désert et la nuit", "les fennecs", "chassent"],
                correctOption: "Dans le désert et la nuit",
                sentenceComplete: "Dans le désert (lieu) et la nuit (temps) sont des compléments circonstanciels.",
                explanationSteps: [
                  "Les fennecs chassent où ? Dans le désert : complément circonstanciel de lieu.",
                  "Les fennecs chassent quand ? La nuit : complément circonstanciel de temps.",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "cm2-grammaire-14-le-complement-d-objet-indirect",
            title: "Le complément d'objet indirect",
            objective:
              "Reconnaître le c.o.i., le distinguer du c.o.d. et des compléments circonstanciels.",
            rule: "Le complément d'objet indirect doit être recherché quand on a déjà cherché le complément d'objet direct et les compléments circonstanciels. Il est introduit par une préposition (de, à, pour, par, etc.). Il indique l'objet de l'action, ce sur qui ou sur quoi s'exerce l'action. Il répond aux questions « à qui ?, à quoi ?, de qui ?, de quoi ?, pour qui ?, pour quoi ?, etc. » posées après le groupe-verbe et le groupe-sujet. Sa nature peut être : soit un groupe nominal introduit par une préposition placé après le groupe-verbe, soit un pronom placé devant le verbe conjugué (me, te, lui, nous, vous, leur, en, y, etc.) ; dans ce cas, il n'y a pas de préposition. Codage : on souligne le c.o.i. au stylo vert.",
            examples: [
              { label: "Groupe nominal avec préposition", sentence: "Chaque soir, les grands-parents racontent une histoire à leur petit-fils." },
              { label: "C.o.i. avec « de »", sentence: "Charlie se réjouit toujours de ce moment agréable." },
              { label: "Pronom c.o.i.", sentence: "Les grands-parents lui racontent une histoire." },
              { label: "Pronom « en »", sentence: "Charlie s'en réjouit toujours." },
            ],
            tip: "Le c.o.i. est toujours introduit par une préposition (ou remplacé par un pronom comme lui, leur, en, y) : il ne faut pas le confondre avec le c.o.d.",
            quickCheck: {
              question: "Quelles questions poser pour trouver le c.o.i. ?",
              options: ["À qui ? à quoi ? de qui ? de quoi ?", "Qui ? quoi ?", "Où ? quand ? comment ?"],
              correctOption: "À qui ? à quoi ? de qui ? de quoi ?",
            },
            activities: [
              {
                title: "C.o.d. ou c.o.i. ?",
                prompt: "Dans « Les grands-parents racontent une histoire à leur petit-fils. », le groupe « à leur petit-fils » est :",
                options: ["Un c.o.i.", "Un c.o.d.", "Un attribut du sujet"],
                correctOption: "Un c.o.i.",
                explanation: "On pose la question « racontent une histoire à qui ? » : à leur petit-fils. Le groupe est introduit par la préposition « à ».",
              },
              {
                title: "Pronom c.o.i.",
                prompt: "Dans « Les grands-parents lui racontent une histoire. », le pronom « lui » est :",
                options: ["Un c.o.i.", "Un c.o.d.", "Un sujet"],
                correctOption: "Un c.o.i.",
                explanation: "« lui » remplace « à leur petit-fils » : c'est un pronom c.o.i., sans préposition.",
              },
            ],
            exercises: [
              {
                question: "Dans « Charlie se réjouit toujours de ce moment agréable. », le groupe « de ce moment agréable » est :",
                options: ["Un c.o.i.", "Un c.o.d.", "Un attribut du sujet"],
                correctOption: "Un c.o.i.",
                sentenceComplete: "« de ce moment agréable » est un c.o.i.",
                explanationSteps: [
                  "On pose la question « Charlie se réjouit de quoi ? ».",
                  "Le groupe est introduit par la préposition « de » : c'est un complément d'objet indirect.",
                ],
              },
            ],
          },
          {
            number: 7,
            slug: "cm2-grammaire-15-le-complement-du-nom",
            title: "Le complément du nom",
            objective:
              "Repérer le complément du nom, sa préposition et ses différentes natures.",
            rule: "Un complément du nom est un groupe de mots qui complète un nom, qui est introduit par une préposition (à, de, dans, par, pour, en, etc.) et qui est toujours placé juste derrière ce nom. Sa nature peut être : un nom seul (une table de verre), un groupe nominal (la clé du jardin merveilleux), un verbe à l'infinitif (une carte à jouer).",
            examples: [
              { label: "Complément du nom", sentence: "Au fond du terrier, Alice se retrouva dans une grande salle." },
              { label: "Avec groupe nominal", sentence: "Sur une table de verre, la fillette curieuse saisit la clé du jardin merveilleux." },
              { label: "Avec nom seul", sentence: "une table de verre" },
              { label: "Avec infinitif", sentence: "une carte à jouer" },
            ],
            tip: "Le complément du nom se place toujours juste après le nom et commence par une préposition.",
            quickCheck: {
              question: "Quelle est la place du complément du nom ?",
              options: [
                "Juste derrière le nom qu'il complète",
                "N'importe où dans la phrase",
                "Au début de la phrase",
              ],
              correctOption: "Juste derrière le nom qu'il complète",
            },
            activities: [
              {
                title: "Trouver le complément du nom",
                prompt: "Dans « la clé du jardin merveilleux », le complément du nom est :",
                options: ["du jardin merveilleux", "la clé", "merveilleux"],
                correctOption: "du jardin merveilleux",
                explanation: "« du jardin merveilleux » complète le nom « clé » : il est introduit par la préposition « de ».",
              },
              {
                title: "Nature du complément",
                prompt: "Dans « une carte à jouer », « à jouer » est :",
                options: ["Un verbe à l'infinitif", "Un nom seul", "Un adjectif"],
                correctOption: "Un verbe à l'infinitif",
                explanation: "« jouer » est un verbe à l'infinitif : le complément du nom peut être un infinitif.",
              },
            ],
            exercises: [
              {
                question: "Dans « Au fond du terrier », quel est le complément du nom ?",
                options: ["du terrier", "Au fond", "terrier"],
                correctOption: "du terrier",
                sentenceComplete: "« du terrier » est le complément du nom « fond ».",
                explanationSteps: [
                  "Le complément du nom complète le nom « fond ».",
                  "Il est introduit par la préposition « de » et placé juste derrière le nom.",
                ],
              },
            ],
          },
          {
            number: 8,
            slug: "cm2-grammaire-16-les-fonctions-de-l-adjectif",
            title: "Les fonctions de l'adjectif",
            objective:
              "Distinguer épithète, attribut du sujet et apposition.",
            rule: "Un adjectif se rapporte toujours à un nom ou à un pronom. Selon sa place dans la phrase, l'adjectif peut avoir différentes fonctions : épithète du nom quand il est dans le groupe nominal (L'animal affamé trompa les marchands naïfs) ; attribut du sujet quand il est séparé du groupe nominal par un verbe d'état (Le renard semblait vraiment mort) ; mis en apposition quand il est séparé du groupe nominal par une virgule (Tout fiers, les marchands ramassèrent le renard ; Le voleur s'enfuit, vif et espiègle !).",
            examples: [
              { label: "Épithète du nom", sentence: "« affamé » est épithète du nom « animal »." },
              { label: "Épithète du nom", sentence: "« naïfs » est épithète du nom « marchands »." },
              { label: "Attribut du sujet", sentence: "« mort » est attribut du sujet « renard »." },
              { label: "Attribut du sujet", sentence: "« crédules » est attribut du sujet « marchands »." },
              { label: "Apposition", sentence: "« fiers » est mis en apposition du groupe-sujet « les marchands »." },
            ],
            tip: "Épithète = collé au nom ; attribut = après un verbe d'état ; apposition = séparé par une virgule.",
            quickCheck: {
              question: "Comment appelle-t-on l'adjectif séparé du groupe nominal par une virgule ?",
              options: ["Mis en apposition", "Épithète du nom", "Attribut du sujet"],
              correctOption: "Mis en apposition",
            },
            activities: [
              {
                title: "Quelle fonction ?",
                prompt: "Dans « L'animal affamé trompa les marchands. », l'adjectif « affamé » est :",
                options: ["Épithète du nom", "Attribut du sujet", "Mis en apposition"],
                correctOption: "Épithète du nom",
                explanation: "« affamé » est placé dans le groupe nominal « l'animal affamé » : c'est une épithète du nom.",
              },
              {
                title: "Quelle fonction ?",
                prompt: "Dans « Le renard semblait vraiment mort. », l'adjectif « mort » est :",
                options: ["Attribut du sujet", "Épithète du nom", "Mis en apposition"],
                correctOption: "Attribut du sujet",
                explanation: "L'adjectif est séparé du nom par le verbe d'état « semblait » : c'est un attribut du sujet.",
              },
            ],
            exercises: [
              {
                question: "Dans « Le voleur s'enfuit, vif et espiègle ! », quelle est la fonction des adjectifs « vif » et « espiègle » ?",
                options: ["Mis en apposition", "Attributs du sujet", "Épithètes du nom"],
                correctOption: "Mis en apposition",
                sentenceComplete: "« vif et espiègle » sont mis en apposition du groupe-sujet « le voleur ».",
                explanationSteps: [
                  "Les adjectifs sont séparés du groupe nominal par une virgule.",
                  "Un adjectif détaché par une virgule est mis en apposition.",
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
          "Les formes et les types de phrases, la voix active et la voix passive, les propositions, la ponctuation et la coupure des mots en fin de ligne.",
        lessons: [
          {
            number: 1,
            slug: "cm2-grammaire-17-les-formes-de-phrases",
            title: "Les formes de phrases",
            objective:
              "Distinguer la forme affirmative et la forme négative, et connaître les adverbes de négation.",
            rule: "Dans certaines phrases, le verbe est entouré par deux petits mots invariables (ne... pas, ne... plus, ne... jamais, etc.) : on dit que la phrase est à la forme négative. Si le verbe n'est pas entouré par ces deux mots, la phrase est à la forme affirmative. Les mots utilisés à la forme négative sont appelés adverbes de négation : ne... pas ; ne... plus (encore) ; ne... jamais (déjà, parfois, toujours, souvent) ; ne... rien (quelque chose) ; ne... personne (quelqu'un) ; ne... aucun(e) (un peu de, quelques) ; ne... que (au moins) ; ne... ni... ni... (et, ou). Selon la forme, il faut parfois changer le déterminant (Il a toujours du retard → Il n'a jamais de retard) ou le pronom (Penche-toi ! → Ne te penche pas !).",
            examples: [
              { label: "Forme négative", sentence: "Paul ne parle plus correctement." },
              { label: "Forme négative", sentence: "Ses camarades ne viennent pas au stade cet après-midi." },
              { label: "Forme affirmative", sentence: "Paul a accepté les services de l'homme au parapluie vert." },
              { label: "Changement de déterminant", sentence: "Je regarde un film. → Je ne regarde pas de film." },
              { label: "Changement de pronom", sentence: "Penche-toi ! → Ne te penche pas !" },
            ],
            tip: "À la forme négative, le verbe est toujours encadré par deux mots : ne... pas, ne... plus, ne... jamais, etc.",
            quickCheck: {
              question: "Comment reconnaît-on une phrase à la forme négative ?",
              options: [
                "Le verbe est entouré par deux mots invariables de négation",
                "La phrase se termine toujours par un point d'exclamation",
                "Le sujet est placé derrière le verbe",
              ],
              correctOption: "Le verbe est entouré par deux mots invariables de négation",
            },
            activities: [
              {
                title: "Affirmative ou négative ?",
                prompt: "Dans « Ses camarades ne viennent pas au stade. », la phrase est à la forme :",
                options: ["Négative", "Affirmative", "Interrogative"],
                correctOption: "Négative",
                explanation: "Le verbe « viennent » est encadré par « ne... pas » : la phrase est négative.",
              },
              {
                title: "Transformer la négation",
                prompt: "Transforme : « Il a toujours du retard. »",
                options: ["Il n'a jamais de retard.", "Il n'a jamais du retard.", "Il ne a jamais de retard."],
                correctOption: "Il n'a jamais de retard.",
                explanation: "« toujours » devient « jamais », et le déterminant « du » devient « de » à la forme négative.",
              },
            ],
            exercises: [
              {
                question: "Quelle phrase est à la forme affirmative ?",
                options: [
                  "Paul a accepté les services de l'homme au parapluie vert.",
                  "Paul ne parle plus correctement.",
                  "Personne ne parle.",
                ],
                correctOption: "Paul a accepté les services de l'homme au parapluie vert.",
                sentenceComplete: "« Paul a accepté les services de l'homme au parapluie vert. » est à la forme affirmative.",
                explanationSteps: [
                  "Le verbe « a accepté » n'est entouré d'aucun adverbe de négation.",
                  "Une phrase sans « ne... pas » et ses équivalents est à la forme affirmative.",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm2-grammaire-18-les-types-de-phrases",
            title: "Les types de phrases",
            objective:
              "Reconnaître les quatre types de phrases et comprendre le rôle du trait d'union et du « t » euphonique.",
            rule: "On classe les phrases en quatre types selon la nuance à exprimer : la phrase déclarative : on déclare, on énonce, on décrit ; elle se termine toujours par un point (ou trois points de suspension) ; la phrase interrogative : on pose une question ; elle se termine toujours par un point d'interrogation ; la phrase exclamative : on s'exclame, on parle avec force ; elle se termine toujours par un point d'exclamation ; la phrase injonctive : on donne un ordre, un conseil. Dans les phrases où le verbe et le pronom-sujet sont inversés (surtout dans les phrases interrogatives), on met un trait d'union entre le verbe conjugué et le pronom-sujet. Quand une liaison est nécessaire, on ajoute un « t » euphonique entre deux traits d'union (Parle-t-elle anglais ? Viendra-t-il ?). Il ne faut pas confondre le « t » euphonique avec le « t' » pronom (Quand t'invitera-t-elle ?).",
            examples: [
              { label: "Déclarative", sentence: "Gulliver a échoué sur une île habitée par des géants." },
              { label: "Interrogative", sentence: "Lis-tu volontiers les aventures de Gulliver ?" },
              { label: "Exclamative", sentence: "Comme ces animaux minuscules sont étranges !" },
              { label: "Injonctive", sentence: "Fuyez vite le royaume de Lilliput !" },
              { label: "Trait d'union et t euphonique", sentence: "Parlent-elles anglais ? Parle-t-elle anglais ? Viendra-t-il ?" },
            ],
            tip: "La ponctuation finale aide à reconnaître le type de phrase : point = déclarative, point d'interrogation = interrogative, point d'exclamation = exclamative ou injonctive.",
            quickCheck: {
              question: "Quel type de phrase donne un ordre ou un conseil ?",
              options: ["La phrase injonctive", "La phrase déclarative", "La phrase interrogative"],
              correctOption: "La phrase injonctive",
            },
            activities: [
              {
                title: "Quel type de phrase ?",
                prompt: "« Lis-tu volontiers les aventures de Gulliver ? » est une phrase :",
                options: ["Interrogative", "Déclarative", "Injonctive"],
                correctOption: "Interrogative",
                explanation: "La phrase pose une question et se termine par un point d'interrogation : c'est une phrase interrogative.",
              },
              {
                title: "Le t euphonique",
                prompt: "Complète : « Parle-...-elle anglais ? »",
                options: ["t", "t'", "ne"],
                correctOption: "t",
                explanation: "On ajoute un « t » euphonique entre deux traits d'union pour faciliter la liaison : Parle-t-elle.",
              },
            ],
            exercises: [
              {
                question: "Quel est le type de la phrase « Fuyez vite le royaume de Lilliput ! » ?",
                options: ["Injonctive", "Interrogative", "Déclarative"],
                correctOption: "Injonctive",
                sentenceComplete: "« Fuyez vite le royaume de Lilliput ! » est une phrase injonctive.",
                explanationSteps: [
                  "La phrase donne un ordre : « Fuyez vite ».",
                  "Une phrase qui donne un ordre ou un conseil est injonctive.",
                ],
                tip: "Le verbe d'une phrase injonctive est souvent à l'impératif.",
              },
            ],
          },
          {
            number: 3,
            slug: "cm2-grammaire-19-la-voix-active-la-voix-passive",
            title: "La voix active / la voix passive",
            objective:
              "Distinguer voix active et voix passive et savoir transformer une phrase active en phrase passive.",
            rule: "Dans une phrase à la voix active, le sujet fait l'action, il est actif (Le Loup effraie l'Agneau). Dans une phrase à la voix passive, le sujet subit l'action, il est passif (L'Agneau est effrayé par le Loup). Une phrase à la voix active contenant un complément d'objet direct peut être transformée à la voix passive : le c.o.d. devient le sujet ; le sujet devient le complément d'agent, introduit par la préposition « par ». Le verbe à la voix passive se conjugue avec l'auxiliaire être (conjugué au même temps que le verbe à la voix active) et le participe passé, qui s'accorde en genre et en nombre avec le sujet. Un agent est celui qui agit. Codage : on souligne le complément d'agent au stylo vert pointillé avec une flèche vers le verbe.",
            examples: [
              { label: "Voix active", sentence: "Le Loup effraie l'Agneau." },
              { label: "Voix passive", sentence: "L'Agneau est effrayé par le Loup." },
              { label: "Au passé", sentence: "Les marchands ont attrapé le renard. → Le renard a été attrapé par les marchands." },
              { label: "Accord du participe", sentence: "Les marchandises sont livrées par le camion." },
            ],
            tip: "Pour passer à la voix passive, il faut une phrase active avec un c.o.d. : ce c.o.d. devient sujet, et l'ancien sujet devient complément d'agent.",
            quickCheck: {
              question: "À la voix passive, par quelle préposition le complément d'agent est-il introduit ?",
              options: ["par", "à", "de"],
              correctOption: "par",
            },
            activities: [
              {
                title: "Active ou passive ?",
                prompt: "Dans « L'Agneau est effrayé par le Loup. », la phrase est à la voix :",
                options: ["Passive", "Active", "Injonctive"],
                correctOption: "Passive",
                explanation: "Le sujet « l'Agneau » subit l'action : la phrase est à la voix passive.",
              },
              {
                title: "Transformer",
                prompt: "Transforme à la voix passive : « Le camion livre les marchandises. »",
                options: [
                  "Les marchandises sont livrées par le camion.",
                  "Les marchandises livre par le camion.",
                  "Le camion est livré par les marchandises.",
                ],
                correctOption: "Les marchandises sont livrées par le camion.",
                explanation: "Le c.o.d. « les marchandises » devient sujet, le sujet « le camion » devient complément d'agent.",
              },
            ],
            exercises: [
              {
                question: "Quelle phrase est à la voix active ?",
                options: [
                  "Le Loup effraie l'Agneau.",
                  "L'Agneau est effrayé par le Loup.",
                  "L'Agneau a été effrayé par le Loup.",
                ],
                correctOption: "Le Loup effraie l'Agneau.",
                sentenceComplete: "« Le Loup effraie l'Agneau. » est à la voix active.",
                explanationSteps: [
                  "Le sujet « le Loup » fait l'action d'effrayer.",
                  "Il n'y a ni auxiliaire être ni complément d'agent : la phrase est active.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm2-grammaire-20-les-propositions",
            title: "Les propositions",
            objective:
              "Reconnaître les propositions indépendantes, principales et subordonnées (complétive, circonstancielle, relative).",
            rule: "Chaque verbe conjugué regroupe autour de lui des groupes de mots : l'ensemble forme une proposition. Quand il y a un seul verbe conjugué dans la phrase, on a une seule proposition : c'est une proposition indépendante. Quand il y a plusieurs verbes conjugués, on a plusieurs propositions : c'est une phrase complexe. Si une proposition est plus importante que l'autre du point de vue du sens, elle est appelée proposition principale ; celle qui dépend d'elle est la proposition subordonnée. Si les propositions ont la même importance, chacune est une proposition indépendante. Les propositions subordonnées peuvent être : complétives (elles complètent le verbe de la principale en étant c.o.d. ou c.o.i.) ; circonstancielles (elles complètent le verbe en étant complément circonstanciel : temps, lieu, manière, but, cause, condition...) ; relatives (elles complètent un nom de la principale et sont introduites par un pronom relatif : qui, que, quoi, dont, où, lequel...). Deux propositions indépendantes peuvent être coordonnées (reliées par une conjonction de coordination) ou juxtaposées (séparées par une virgule).",
            examples: [
              { label: "Subordonnée relative", sentence: "Les photographes entourent le sportif qui a gagné." },
              { label: "Subordonnée complétive", sentence: "Les cyclistes ont trouvé que la course était difficile." },
              { label: "Subordonnée circonstancielle", sentence: "Dès que le signal a retenti, les coureurs ont démarré." },
              { label: "Indépendantes coordonnées", sentence: "Le maillot jaune arrive et les spectateurs applaudissent." },
              { label: "Indépendantes juxtaposées", sentence: "Un cycliste passe en tête, son concurrent pédale juste derrière, le peloton suit au loin." },
            ],
            tip: "Compte les verbes conjugués : un seul verbe = une proposition indépendante ; plusieurs verbes = plusieurs propositions.",
            quickCheck: {
              question: "Comment appelle-t-on la proposition qui complète un nom de la proposition principale ?",
              options: ["La proposition subordonnée relative", "La proposition subordonnée complétive", "La proposition indépendante"],
              correctOption: "La proposition subordonnée relative",
            },
            activities: [
              {
                title: "Quelle catégorie ?",
                prompt: "Dans « Les cyclistes ont trouvé que la course était difficile. », la proposition subordonnée est :",
                options: ["Complétive", "Relative", "Circonstancielle"],
                correctOption: "Complétive",
                explanation: "Elle complète le verbe « ont trouvé » en étant c.o.d. : c'est une subordonnée complétive.",
              },
              {
                title: "Juxtaposées ou coordonnées ?",
                prompt: "Dans « Le maillot jaune arrive et les spectateurs applaudissent. », les propositions sont :",
                options: ["Coordonnées", "Juxtaposées", "Subordonnées"],
                correctOption: "Coordonnées",
                explanation: "Elles sont reliées par la conjonction de coordination « et » : elles sont coordonnées.",
              },
            ],
            exercises: [
              {
                question: "Dans « Les photographes entourent le sportif qui a gagné. », la subordonnée est :",
                options: ["Relative", "Complétive", "Circonstancielle"],
                correctOption: "Relative",
                sentenceComplete: "« qui a gagné » est une proposition subordonnée relative.",
                explanationSteps: [
                  "La proposition « qui a gagné » complète le nom « sportif ».",
                  "Elle est introduite par le pronom relatif « qui » : c'est une subordonnée relative.",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "cm2-grammaire-21-la-ponctuation",
            title: "La ponctuation",
            objective:
              "Connaître les signes de ponctuation, leur place et leur rôle.",
            rule: "Les signes de ponctuation correctement placés sont très importants pour la compréhension d'un texte. En fin de phrase : le point marque la fin de la phrase ; le point d'interrogation marque une question ; le point d'exclamation exprime la joie, la peur, un ordre, le bruit ; les points de suspension marquent une pause, une coupure, une attente. À l'intérieur de la phrase : la virgule sépare les différents éléments (il n'y a pas de virgule juste avant un « et ») ; le point-virgule sépare les différents éléments ; les parenthèses permettent d'intercaler des éléments dans une phrase ; les deux-points sont placés avant une liste ou un dialogue ; les guillemets encadrent les paroles d'un dialogue ; le tiret marque le changement d'interlocuteur. Il ne faut pas confondre le tiret de dialogue (–) et le trait d'union (-), qui unit les deux parties d'un mot composé, relie le verbe et son sujet inversé ou coupe un mot en bout de ligne.",
            examples: [
              { label: "Virgules et incise", sentence: "« Jean, dit Pierre, est un champion. »" },
              { label: "Deux-points et guillemets", sentence: "Jean dit : « Pierre est un champion. »" },
              { label: "Dialogue", sentence: "« Où vas-tu ? — Je vais à l'école. »" },
              { label: "Points de suspension", sentence: "Il hésita... puis il accepta." },
            ],
            tip: "La ponctuation change le sens : « Jean, dit Pierre, est un champion » ne veut pas dire la même chose que « Jean dit : Pierre est un champion. »",
            quickCheck: {
              question: "Quel signe de ponctuation encadre les paroles d'un dialogue ?",
              options: ["Les guillemets", "Les parenthèses", "Le point-virgule"],
              correctOption: "Les guillemets",
            },
            activities: [
              {
                title: "Rôle d'un signe",
                prompt: "À quoi servent les deux-points ?",
                options: [
                  "À annoncer une liste ou un dialogue",
                  "À marquer la fin d'une phrase",
                  "À séparer les syllabes d'un mot",
                ],
                correctOption: "À annoncer une liste ou un dialogue",
                explanation: "Les deux-points sont placés avant une liste ou un dialogue.",
              },
              {
                title: "Tiret ou trait d'union ?",
                prompt: "Dans « un rouge-gorge », le signe entre les deux mots est :",
                options: ["Un trait d'union", "Un tiret de dialogue", "Un point-virgule"],
                correctOption: "Un trait d'union",
                explanation: "Le trait d'union unit les deux parties d'un mot composé : contrairement au tiret, il n'est pas un signe de ponctuation.",
              },
            ],
            exercises: [
              {
                question: "Quel signe ne doit jamais être placé juste avant le mot « et » ?",
                options: ["La virgule", "Le point", "Le point d'exclamation"],
                correctOption: "La virgule",
                sentenceComplete: "Il n'y a pas de virgule juste avant un « et ».",
                explanationSteps: [
                  "La virgule sépare les éléments d'une énumération.",
                  "La règle indique qu'on ne met pas de virgule juste avant le mot « et ».",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "cm2-grammaire-22-en-fin-de-ligne",
            title: "En fin de ligne",
            objective:
              "Connaître les règles de coupure des mots en fin de ligne et de placement de la ponctuation.",
            rule: "En fin de ligne, les mots peuvent être coupés selon certaines règles. La coupure se fait entre deux syllabes (le téléphone) ou entre deux consonnes doubles (une maisonnette) ; elle est marquée par un trait d'union. On ne met pas de trait d'union au début de la ligne suivante. On ne coupe pas : les mots d'une seule syllabe (un rond) ; les noms propres et les noms de famille (le Cantal) ; un nom composé (on peut couper au trait d'union : un rouge-gorge) ; juste après une première voyelle isolée (une élection) ; un sigle (ONU, OMS) ; juste avant ni juste après un y valant « 2i » (tu essayais). On ne laisse pas une apostrophe seule en fin de ligne : on doit l'accompagner d'une syllabe ou d'un mot (L'ar-tiste et non L' / artiste). La ponctuation (. , ... ; : ! ?) ne doit pas apparaître en début de ligne. Pour les guillemets et les parenthèses : ils ne doivent apparaître ni ouverts seuls en fin de ligne, ni fermés seuls en début de ligne.",
            examples: [
              { label: "Entre deux syllabes", sentence: "le téléphone → le télé-phone" },
              { label: "Entre consonnes doubles", sentence: "une maisonnette → une maison-nette" },
              { label: "Apostrophe et syllabe", sentence: "L'artiste → L'ar-tiste" },
              { label: "Ponctuation en fin de ligne", sentence: "Quelle aubaine ! → Quelle aubai-ne !" },
            ],
            tip: "En fin de ligne, la coupure se fait toujours entre des syllabes, et la ponctuation ne passe jamais seule à la ligne suivante.",
            quickCheck: {
              question: "Comment peut-on couper le mot « téléphone » en fin de ligne ?",
              options: ["télé-phone", "t-éléphone", "téléphon-e"],
              correctOption: "télé-phone",
            },
            activities: [
              {
                title: "Couper un mot",
                prompt: "Comment couper correctement « une maisonnette » en fin de ligne ?",
                options: ["une maison-nette", "une mais-onnette", "une m-aisonnette"],
                correctOption: "une maison-nette",
                explanation: "On coupe entre deux consonnes doubles : « maison-nette ».",
              },
              {
                title: "Peut-on couper ?",
                prompt: "Peut-on couper le mot « un rond » en fin de ligne ?",
                options: ["Non, car il ne contient qu'une seule syllabe", "Oui, entre le r et le o", "Oui, entre le n et le d"],
                correctOption: "Non, car il ne contient qu'une seule syllabe",
                explanation: "On ne coupe jamais les mots d'une seule syllabe.",
              },
            ],
            exercises: [
              {
                question: "Comment couper « L'artiste » en fin de ligne ?",
                options: ["L'ar-tiste", "L'-artiste", "L'artis-te"],
                correctOption: "L'ar-tiste",
                sentenceComplete: "L'artiste se coupe en « L'ar-tiste ».",
                explanationSteps: [
                  "On ne laisse pas une apostrophe seule en fin de ligne.",
                  "On coupe entre deux syllabes, après avoir accompagné l'apostrophe d'une syllabe.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  // =========================================================================
  // 2. ORTHOGRAPHE — 2 chapitres, 36 leçons (Manuel CM2 pp. 44–76)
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
          "L'infinitif, le pluriel et le féminin, les adjectifs de couleur, les noms composés, les valeurs de -x-, -ti-/-si-, les noms en [e], les adjectifs en [ɑ̃], les préfixes in-/im-/il-/ir-, les adverbes en -ment et les homonymes.",
        lessons: [
          {
            number: 1,
            slug: "cm2-ortho-01-a-quoi-sert-l-orthographe",
            title: "À quoi sert l'orthographe ?",
            objective:
              "Comprendre l'utilité de l'orthographe et adopter les bons réflexes pour progresser.",
            rule: "L'orthographe est une sorte de code d'écriture. Quand chacun respecte le code de l'orthographe, on se comprend mieux. De nombreux mots se prononcent de la même façon : si on ne respecte pas leur orthographe, on ne comprend plus le sens (l'encre du stylo / l'ancre du bateau ; le ver de terre / le verre à boire). Pour progresser en orthographe : quand on recopie un texte, on est très attentif pour ne pas faire d'erreurs de copie ; lorsqu'on apprend un mot nouveau, on l'écrit au moins trois fois sur un cahier de brouillon et on peut l'épeler ; lorsqu'on apprend l'orthographe des mots, on s'organise pour en faire plusieurs brèves révisions.",
            examples: [
              { label: "Encre ou ancre ?", sentence: "L'encre du stylo coule ; l'ancre du bateau s'accroche au fond marin." },
              { label: "Ver ou verre ?", sentence: "Le ver se glisse dans la terre ; le verre se casse facilement." },
              { label: "Pêche", sentence: "La pêche est un fruit sucré ; la pêche est aussi l'action de pêcher." },
              { label: "Chien ou poulet ?", sentence: "Le chien aboie dans sa niche ; le poulet cuit dans le four." },
            ],
            tip: "Pour ne pas confondre les homophones, demande-toi le sens du mot dans la phrase : ce que tu écoutes n'est pas toujours ce que tu écris !",
            quickCheck: {
              question: "Pourquoi l'orthographe est-elle importante ?",
              options: [
                "Quand chacun la respecte, on se comprend mieux",
                "Elle permet seulement de gagner du temps",
                "Elle servit uniquement à écrire les nombres",
              ],
              correctOption: "Quand chacun la respecte, on se comprend mieux",
            },
            songTitle: "Le code des lettres",
            songLyrics:
              "Une lettre, un accent, un petit trait d'union,\nL'orthographe tisse notre langue avec soin.\nEncre ou ancre, ver ou verre, écoute bien,\nChaque mot a son rôle, ne le perds pas en chemin.\nRecopie, épelle, révise un peu chaque jour,\nLes mots deviennent amis pour toujours !",
            activities: [
              {
                title: "Choisir le bon homophone",
                prompt: "Complète : « ... du stylo coule sur le cahier. »",
                options: ["L'encre", "L'ancre", "Le verre"],
                correctOption: "L'encre",
                explanation: "C'est le liquide qui écrit, donc « l'encre » avec « en ».",
              },
              {
                title: "Un bon réflexe",
                prompt: "Lorsque tu apprends un mot nouveau, que peux-tu faire pour mieux retenir son orthographe ?",
                options: [
                  "L'écrire plusieurs fois et l'épeler",
                  "Le recopier très vite sans regarder",
                  "Ne jamais le revoir",
                ],
                correctOption: "L'écrire plusieurs fois et l'épeler",
                explanation: "Écrire le mot plusieurs fois et l'épeler aide à fixer son orthographe.",
              },
            ],
            exercises: [
              {
                question: "Quel mot complète « Le ... se glisse dans la terre. » ?",
                options: ["ver", "verre", "vert"],
                correctOption: "ver",
                sentenceComplete: "Le ver se glisse dans la terre.",
                explanationSteps: [
                  "Il s'agit de l'animal, qui se déplace dans la terre.",
                  "L'animal s'écrit « ver » sans « r » final ni « t ».",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm2-ortho-02-mots-et-locutions-invariables",
            title: "Mots et locutions invariables",
            objective:
              "Écrire correctement des mots et des locutions invariables d'usage fréquent.",
            rule: "De nombreux mots (adverbes, prépositions, conjonctions) sont invariables : ils s'écrivent toujours de la même façon, quel que soit le contexte. Exemples : ailleurs, ainsi, alors, après, assez, au-dessus, aujourd'hui, auparavant, auprès, aussi, aussitôt, autant, autour, autrefois, avant, avec, beaucoup, bien, bientôt, car, cependant, chaque, chez, combien, comme, comment, dans, davantage, debout, dedans, dehors, déjà, demain, depuis, derrière, désormais, dessous, dessus, devant, donc, dont, dorénavant, durant, encore, enfin, ensemble, ensuite, entre, envers, exprès, guère, hélas, hier, ici, jamais, là, loin, longtemps, lorsque, maintenant, mais, malgré, mieux, moins, néanmoins, or, ou, parfois, parmi, partout, pendant, peu, peut-être, plus, plusieurs, plutôt, pour, pourquoi, pourtant, près, presque, puis, puisque, quand, quelquefois, quiconque, rien, sans, sauf, selon, sinon, sitôt, soudain, sous, souvent, sur, surtout, tant, tantôt, tard, tellement, tôt, toujours, toutefois, très, trop, vers, voici, voilà, volontiers, vraiment. Les locutions invariables s'écrivent aussi toujours de la même façon : en dessous, à peu près, peu à peu, un peu, sous peu, depuis peu, jusqu'à, est-ce que, qu'est-ce que, tant pis, tant mieux, au fur et à mesure, de temps en temps, de temps à autre, n'importe qui, n'importe où, dès que, tandis que, parce que, tout à coup, tout à fait, tout à l'heure, tout de suite, d'abord, d'accord, d'habitude, afin de, afin que, grâce à, quant à, hors de, lors de, à peine, à travers.",
            examples: [
              { label: "Mots invariables", sentence: "aujourd'hui, beaucoup, toujours, très, volontiers" },
              { label: "Locutions avec trait d'union", sentence: "tout à coup, tout à fait, tout à l'heure, tout de suite" },
              { label: "Locutions invariables", sentence: "peu à peu, à peu près, au fur et à mesure, de temps en temps" },
              { label: "Locutions avec apostrophe", sentence: "d'abord, d'accord, d'habitude" },
            ],
            tip: "Attention aux homonymes de ces mots : « peu » peut être l'adverbe invariable ou le verbe « pouvoir » (il peut), « près » s'oppose à « loin » mais « prêt » est un adjectif.",
            quickCheck: {
              question: "Comment écrit-on correctement la locution qui signifie « soudainement » ?",
              options: ["tout à coup", "tout-à-coup", "tous à coup"],
              correctOption: "tout à coup",
            },
            activities: [
              {
                title: "Écrire la locution",
                prompt: "Complète : « ... , il partit en courant. »",
                options: ["Tout à coup", "Tout à coups", "Tout-à-coup"],
                correctOption: "Tout à coup",
                explanation: "La locution « tout à coup » s'écrit sans trait d'union et avec « coup » au singulier.",
              },
              {
                title: "Mots invariables",
                prompt: "Dans quel groupe tous les mots sont-ils invariables ?",
                options: ["beaucoup, toujours, très", "beaucoup, nouveaux, très", "toujours, petites, hier"],
                correctOption: "beaucoup, toujours, très",
                explanation: "« beaucoup », « toujours » et « très » sont des adverbes invariables : ils ne s'accordent jamais.",
              },
            ],
            exercises: [
              {
                question: "Quelle locution est correctement écrite ?",
                options: ["au fur et à mesure", "au fur et à mesures", "au fure et à mesure"],
                correctOption: "au fur et à mesure",
                sentenceComplete: "La locution « au fur et à mesure » est invariable.",
                explanationSteps: [
                  "Cette locution s'écrit toujours de la même façon.",
                  "Les mots « fur » et « mesure » restent au singulier : au fur et à mesure.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm2-ortho-03-l-infinitif-des-verbes-du-3e-groupe",
            title: "L'infinitif des verbes du 3e groupe",
            objective:
              "Retenir les régularités d'écriture de l'infinitif des verbes du 3e groupe.",
            rule: "De très nombreux verbes du 3e groupe ont leur infinitif terminé en –ir : acquérir, courir, couvrir, cueillir, dormir, mentir, offrir, partir, sentir, servir, souffrir, tenir, venir. D'autres infinitifs du 3e groupe présentent des régularités qui aident à les écrire : les verbes en –uire (conduire, construire, cuire, déduire, détruire, instruire, introduire, nuire, produire, réduire, reproduire, séduire, traduire ; exceptions : fuir, s'enfuir) ; les verbes en –ire ou –ure (décrire, dire, écrire, élire, frire, lire, rire, sourire, suffire ; conclure, exclure, inclure) ; les verbes en –endre (apprendre, attendre, comprendre, défendre, descendre, pendre, prendre, surprendre, vendre ; exception : répandre) ; les verbes en –aire (déplaire, distraire, extraire, faire, plaire, soustraire, taire, traire ; exceptions : boire, croire) ; les verbes en –oir (apercevoir, s'asseoir, décevoir, devoir, percevoir, pouvoir, prévoir, recevoir, voir) ; les verbes en –mettre (admettre, commettre, émettre, mettre, permettre, promettre, soumettre, transmettre) ; les verbes en –aître (apparaître, connaître, disparaître, naître, paraître) ; les verbes en –eindre (atteindre, éteindre, feindre, peindre, teindre ; exceptions : contraindre, craindre, plaindre).",
            examples: [
              { label: "Verbes en –uir(e)", sentence: "conduire, construire, détruire, produire, traduire" },
              { label: "Verbes en –ire / –ure", sentence: "écrire, lire, rire, sourire, conclure, exclure" },
              { label: "Verbes en –endre", sentence: "apprendre, comprendre, prendre, vendre, descendre" },
              { label: "Verbes en –oir", sentence: "avoir (voir), pouvoir, vouloir, devoir, recevoir, s'asseoir" },
              { label: "Verbes en –aître / –eindre", sentence: "connaître, paraître, naître / atteindre, éteindre, peindre, teindre" },
            ],
            tip: "Regarde la famille du verbe : « conduire » donne « conduite », « connaître » donne « connaissance » : la terminaison de l'infinitif reste souvent la même.",
            quickCheck: {
              question: "Quel verbe s'écrit avec –uire à l'infinitif ?",
              options: ["construire", "constrire", "construirent"],
              correctOption: "construire",
            },
            activities: [
              {
                title: "Terminaison de l'infinitif",
                prompt: "Complète : « Je dois ... mon devoir. » (écrire)",
                options: ["écrire", "écrirent", "écrite"],
                correctOption: "écrire",
                explanation: "Après « dois », le verbe est à l'infinitif : « écrire », en –ire.",
              },
              {
                title: "Famille de verbes",
                prompt: "Quel verbe appartient à la famille des verbes en –eindre ?",
                options: ["peindre", "prendre", "paraître"],
                correctOption: "peindre",
                explanation: "« peindre » se termine par –eindre comme « atteindre », « éteindre », « teindre ».",
              },
            ],
            exercises: [
              {
                question: "Quel est l'infinitif correct du verbe qui signifie « saisir une information par l'esprit » ?",
                options: ["comprendre", "comprendrent", "comprandre"],
                correctOption: "comprendre",
                sentenceComplete: "« comprendre » fait partie des verbes en –endre.",
                explanationSteps: [
                  "Le verbe « comprendre » appartient à la série des verbes en –endre.",
                  "Comme « prendre », « apprendre », « vendre », il s'écrit avec « -dre ».",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm2-ortho-04-le-pluriel-des-noms",
            title: "Le pluriel des noms",
            objective:
              "Appliquer les règles particulières du pluriel des noms et connaître leurs exceptions.",
            rule: "En général, les noms au pluriel prennent un –s. Les noms terminés par –s, –x ou –z ne changent pas (un excès → des excès ; un flux → des flux ; le gaz → les gaz). Les noms en –ou prennent un –s (kangourou, trou, verrou), sauf bijou, caillou, chou, genou, hibou, joujou, pou qui prennent un –x. Les noms en –eau prennent un –x (flambeau → flambeaux ; hameau → hameaux) ; les noms en –au prennent un –x (étau → étaux ; noyau → noyaux), sauf landau → landaus. Les noms en –eu prennent un –x (lieu → lieux ; jeu → jeux), sauf bleu, émeu, pneu qui prennent un –s. Les noms en –al prennent –aux (canal → canaux ; hôpital → hôpitaux ; tribunal → tribunaux), sauf bal, cal, carnaval, chacal, festival, régal qui prennent un –s. Les noms en –ail prennent un –s (chandail, éventail, portail), sauf corail, émail, soupirail, travail, vitrail qui prennent –aux.",
            examples: [
              { label: "Déjà terminés par –s, –x, –z", sentence: "un excès → des excès ; un flux → des flux ; le gaz → les gaz" },
              { label: "–ou → –oux", sentence: "un bijou → des bijoux ; un caillou → des cailloux ; un chou → des choux" },
              { label: "–eau, –au, –eu", sentence: "un flambeau → des flambeaux ; un étau → des étaux ; un jeu → des jeux" },
              { label: "–al → –aux", sentence: "un canal → des canaux ; un hôpital → des hôpitaux" },
              { label: "Exceptions", sentence: "un landau → des landaus ; un pneu → des pneus ; un bal → des bals ; un travail → des travaux" },
            ],
            tip: "Les sept noms en –ou qui prennent un –x : bijou, caillou, chou, genou, hibou, joujou, pou.",
            quickCheck: {
              question: "Quel est le pluriel de « un bijou » ?",
              options: ["des bijoux", "des bijous", "des bijou"],
              correctOption: "des bijoux",
            },
            activities: [
              {
                title: "Pluriel en –aux",
                prompt: "Complète : « des ... » (un hôpital)",
                options: ["hôpitaux", "hôpitals", "hôpitaus"],
                correctOption: "hôpitaux",
                explanation: "Les noms en –al prennent –aux au pluriel : des hôpitaux.",
              },
              {
                title: "Exception",
                prompt: "Complète : « des ... » (un bal)",
                options: ["bals", "baux", "balles"],
                correctOption: "bals",
                explanation: "« bal » fait partie des exceptions en –al qui prennent un –s : des bals.",
              },
            ],
            exercises: [
              {
                question: "Quel est le pluriel de « un travail » ?",
                options: ["des travaux", "des travails", "des travailles"],
                correctOption: "des travaux",
                sentenceComplete: "Un travail → des travaux.",
                explanationSteps: [
                  "« travail » se termine par –ail.",
                  "C'est l'une des exceptions en –ail qui prennent –aux au pluriel.",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "cm2-ortho-05-le-feminin-des-adjectifs",
            title: "Le féminin des adjectifs",
            objective:
              "Former le féminin des adjectifs et mémoriser les principales exceptions.",
            rule: "En général, les adjectifs au féminin prennent un –e. Règles particulières : –e → –e (intense → intense ; fébrile → fébrile) ; –er → –ère (familier → familière ; premier → première) ; –eur → –euse (hâbleur → hâbleuse ; querelleur → querelleuse) ; –eux → –euse (judicieux → judicieuse ; orgueilleux → orgueilleuse) ; consonne finale doublée : –et → –ette (fluet → fluette), –el → –elle (officiel → officielle), –en → –enne (européen → européenne), –on → –onne (poltron → poltronne ; tatillon → tatillonne) ; –f → –ve (affirmatif → affirmative ; successif → successive) ; –teur → –trice (directeur → directrice ; moteur → motrice). Exceptions : bas → basse, épais → épaisse, gras → grasse, gros → grosse, las → lasse, pâlot → pâlotte, paysan → paysanne, sot → sotte, gentil → gentille, nul → nulle, pareil → pareille ; complet → complète, discret → discrète, inquiet → inquiète, secret → secrète ; beau → belle (bel), nouveau → nouvelle (nouvel), vieux → vieille (vieil), fou → folle, mou → molle ; blanc → blanche, frais → fraîche, franc → franche, sec → sèche ; public → publique, grec → grecque, turc → turque ; aigu → aiguë, ambigu → ambiguë, contigu → contiguë, exigu → exiguë ; favori → favorite, rigolo → rigolote ; doux → douce, faux → fausse, jaloux → jalouse, roux → rousse.",
            examples: [
              { label: "Règles générales", sentence: "intense → intense ; familier → familière ; hâbleur → hâbleuse" },
              { label: "Consonne doublée", sentence: "fluet → fluette ; officiel → officielle ; européen → européenne ; poltron → poltronne" },
              { label: "–f → –ve, –teur → –trice", sentence: "affirmatif → affirmative ; directeur → directrice ; moteur → motrice" },
              { label: "Exceptions", sentence: "doux → douce ; public → publique ; favori → favorite ; grec → grecque" },
            ],
            tip: "Attention aux adjectifs en –f, –c, –x : leur féminin change souvent la consonne finale (affirmative, publique, douce).",
            quickCheck: {
              question: "Quel est le féminin de « directeur » ?",
              options: ["directrice", "directeuse", "directeure"],
              correctOption: "directrice",
            },
            activities: [
              {
                title: "Former le féminin",
                prompt: "Complète : « une eau ... » (doux)",
                options: ["douce", "douxe", "dousse"],
                correctOption: "douce",
                explanation: "Le féminin de « doux » est « douce ».",
              },
              {
                title: "Former le féminin",
                prompt: "Complète : « une idée ... » (grecque / grec)",
                options: ["grecque", "grece", "greçue"],
                correctOption: "grecque",
                explanation: "Le féminin de « grec » est « grecque ».",
              },
            ],
            exercises: [
              {
                question: "Quel est le féminin de « public » ?",
                options: ["publique", "publiqe", "publice"],
                correctOption: "publique",
                sentenceComplete: "Une rue publique : le féminin de « public » est « publique ».",
                explanationSteps: [
                  "Les adjectifs en –c comme « public », « grec », « turc » forment leur féminin en –que.",
                  "On ajoute « -ue » après le « c » transformé en « qu » : publique.",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "cm2-ortho-06-le-pluriel-des-adjectifs",
            title: "Le pluriel des adjectifs",
            objective:
              "Appliquer les règles du pluriel des adjectifs au masculin et au féminin.",
            rule: "En général, les adjectifs au pluriel prennent un –s. Au masculin : – → –s (un gaillard patibulaire → des gaillards patibulaires) ; –s → –s (un film anglais → des films anglais) ; –eux → –eux (un fût dangereux → des fûts dangereux) ; –al → –aux (un trait vertical → des traits verticaux), sauf banal(s), bancal(s), fatal(s), natal(s), naval(s) ; –eau (el) → –eaux (un nouvel exercice → des nouveaux exercices ; un beau bâtiment → des beaux bâtiments). Au féminin : –e → –es (une épreuve périlleuse → des épreuves périlleuses).",
            examples: [
              { label: "Cas général", sentence: "un gaillard patibulaire → des gaillards patibulaires" },
              { label: "Déjà en –s ou –eux", sentence: "un film anglais → des films anglais ; un fût dangereux → des fûts dangereux" },
              { label: "–al → –aux", sentence: "un trait vertical → des traits verticaux (sauf banals, bancals, fatals, natals, navals)" },
              { label: "–eau → –eaux", sentence: "un nouvel exercice → des nouveaux exercices ; un beau bâtiment → des beaux bâtiments" },
              { label: "Féminin", sentence: "une épreuve périlleuse → des épreuves périlleuses" },
            ],
            tip: "Les adjectifs en –al font –aux au pluriel, comme les noms, mais attention aux exceptions : des bancals, des fatals, des navals.",
            quickCheck: {
              question: "Quel est le pluriel de « un trait vertical » ?",
              options: ["des traits verticaux", "des traits verticals", "des trait verticaux"],
              correctOption: "des traits verticaux",
            },
            activities: [
              {
                title: "Pluriel en –aux",
                prompt: "Complète : « des exercices ... » (nouveau)",
                options: ["nouveaux", "nouveaus", "nouvelle"],
                correctOption: "nouveaux",
                explanation: "Les adjectifs en –eau prennent –x au pluriel : des exercices nouveaux (ou de nouveaux exercices).",
              },
              {
                title: "Exception en –al",
                prompt: "Complète : « des adjectifs ... » (fatal)",
                options: ["fatals", "fataux", "fatales"],
                correctOption: "fatals",
                explanation: "« fatal » fait partie des exceptions en –al qui prennent un –s : des fatals.",
              },
            ],
            exercises: [
              {
                question: "Quel est le pluriel de « une épreuve périlleuse » ?",
                options: ["des épreuves périlleuses", "des épreuves périlleux", "des épreuves périlleuse"],
                correctOption: "des épreuves périlleuses",
                sentenceComplete: "Des épreuves périlleuses : au féminin pluriel, l'adjectif prend –es.",
                explanationSteps: [
                  "Le nom « épreuve » est féminin pluriel.",
                  "L'adjectif s'accorde au féminin pluriel : « périlleuses » avec –es.",
                ],
              },
            ],
          },
          {
            number: 7,
            slug: "cm2-ortho-07-les-adjectifs-de-couleur",
            title: "Les adjectifs de couleur",
            objective:
              "Accorder correctement les adjectifs de couleur selon les trois règles et les exceptions.",
            rule: "Règle générale : l'adjectif de couleur s'accorde en genre et en nombre avec le nom (argenté, bleu, bleuâtre, blond, brun, rouge, cramoisi, doré, écru, etc. : des foulards argentés, une encre bleue). Règle 2 : il y a plusieurs mots pour exprimer la couleur, ces mots sont invariables (beurre frais, blanc cassé, bleu marine, bleu pastel, gris perle, jaune citron, jaune paille, rose bonbon, rose pâle, rouge brique, rouge vif, vert d'eau, vert-de-gris, violet clair, violet sombre, etc. : des jupes bleu marine, des coussins blanc cassé, des manteaux vert d'eau). Règle 3 : la couleur est exprimée par un nom qui donne une image de la couleur, ce mot est invariable (abricot, acajou, ambre, ardoise, argent, bordeaux, chocolat, corail, cuivre, crème, ébène, émeraude, grenat, indigo, marron, or, orange, pistache, prune, rouille, safran, taupe, vermillon, etc. : des tenues orange, des peintures chocolat, des bottes marron). Exceptions : fauve, mauve, rose, écarlate, pourpre suivent la règle générale et s'accordent (des robes roses, des étoffes écarlates). Châtain : des cheveux châtains, des cheveux châtain clair, une chevelure châtain.",
            examples: [
              { label: "Règle générale", sentence: "des foulards argentés, une encre bleue, des robes rouges" },
              { label: "Plusieurs mots : invariables", sentence: "des jupes bleu marine, des coussins blanc cassé, des manteaux violet clair" },
              { label: "Couleur = nom : invariable", sentence: "des tenues orange, des peintures chocolat, des bottes marron" },
              { label: "Exceptions", sentence: "des robes roses, des étoffes écarlates, des reflets mauves" },
            ],
            tip: "Si la couleur s'écrit avec deux mots ou vient d'un nom (marron, orange, chocolat), elle ne s'accorde pas.",
            quickCheck: {
              question: "Comment écrit-on « des chaussures ... » (couleur marron) ?",
              options: ["marron", "marronnes", "marrons"],
              correctOption: "marron",
            },
            activities: [
              {
                title: "Accorder ou pas ?",
                prompt: "Complète : « des vestes ... » (bleu marine)",
                options: ["bleu marine", "bleues marine", "bleues marines"],
                correctOption: "bleu marine",
                explanation: "Quand la couleur est exprimée par plusieurs mots, ces mots sont invariables : des vestes bleu marine.",
              },
              {
                title: "Une exception",
                prompt: "Complète : « des robes ... » (rose)",
                options: ["roses", "rose", "rosene"],
                correctOption: "roses",
                explanation: "« rose » est une exception : il suit la règle générale et s'accorde en genre et en nombre.",
              },
            ],
            exercises: [
              {
                question: "Quelle expression est correctement écrite ?",
                options: ["des chaussures marron", "des chaussures marrons", "des chaussures marronnes"],
                correctOption: "des chaussures marron",
                sentenceComplete: "Des chaussures marron : « marron » est un nom employé comme adjectif de couleur, il reste invariable.",
                explanationSteps: [
                  "« marron » est un nom qui exprime une couleur, comme « orange » ou « chocolat ».",
                  "Dans ce cas, le mot qui indique la couleur est invariable.",
                ],
              },
            ],
          },
          {
            number: 8,
            slug: "cm2-ortho-08-les-noms-composes",
            title: "Les noms composés",
            objective:
              "Comprendre la formation des noms composés et savoir les mettre au pluriel.",
            rule: "Un nom composé est formé de deux mots qui peuvent être de nature différente. Les éléments du nom composé sont en général reliés par un trait d'union, mais il existe des noms composés sans trait d'union : un sac à dos. Au pluriel, un nom composé s'accorde selon le sens et la nature des éléments : les verbes, adverbes et prépositions sont invariables ; les adjectifs et les noms peuvent porter la marque du pluriel (mais pas toujours). Exemples : un sous-vêtement → des sous-vêtements ; un chasse-neige → des chasse-neige ; un essuie-mains → des essuie-mains ; une belle-sœur → des belles-sœurs ; une demi-finale → des demi-finales ; un sourd-muet → des sourds-muets ; un chou-fleur → des choux-fleurs ; un couche-tôt → des couche-tôt. Remarque : « demi » est invariable s'il est placé avant le nom, mais il s'accorde en genre s'il est placé derrière : une demi-heure, deux heures et demie. Il faut vérifier dans le dictionnaire l'orthographe des noms composés et leur pluriel, car il y a beaucoup d'exceptions.",
            examples: [
              { label: "Verbe + nom", sentence: "un chasse-neige → des chasse-neige ; un couche-tôt → des couche-tôt" },
              { label: "Nom + nom", sentence: "un chou-fleur → des choux-fleurs ; un sous-vêtement → des sous-vêtements" },
              { label: "Adjectif + nom", sentence: "une belle-sœur → des belles-sœurs ; un sourd-muet → des sourds-muets" },
              { label: "Demi", sentence: "une demi-heure ; deux heures et demie" },
            ],
            tip: "Dans un nom composé, le verbe ne s'accorde jamais : « des chasse-neige », « des essuie-mains », « des couche-tôt ».",
            quickCheck: {
              question: "Quel est le pluriel de « un chasse-neige » ?",
              options: ["des chasse-neige", "des chasse-neiges", "des chasses-neige"],
              correctOption: "des chasse-neige",
            },
            activities: [
              {
                title: "Mettre au pluriel",
                prompt: "Complète : « des ... » (un sous-vêtement)",
                options: ["sous-vêtements", "sous-vêtement", "sous-vêtementss"],
                correctOption: "sous-vêtements",
                explanation: "« sous » est invariable mais le nom « vêtement » prend la marque du pluriel : des sous-vêtements.",
              },
              {
                title: "Le mot « demi »",
                prompt: "Complète : « deux heures et ... »",
                options: ["demie", "demi", "demies"],
                correctOption: "demie",
                explanation: "Placé derrière le nom, « demi » s'accorde en genre : deux heures et demie.",
              },
            ],
            exercises: [
              {
                question: "Quel est le pluriel de « une belle-sœur » ?",
                options: ["des belles-sœurs", "des belle-sœurs", "des belles-sœur"],
                correctOption: "des belles-sœurs",
                sentenceComplete: "Des belles-sœurs : l'adjectif et le nom s'accordent au pluriel.",
                explanationSteps: [
                  "Dans « belle-sœur », « belle » est un adjectif et « sœur » un nom.",
                  "Les deux éléments peuvent porter la marque du pluriel : des belles-sœurs.",
                ],
              },
            ],
          },
          {
            number: 9,
            slug: "cm2-ortho-09-les-valeurs-de-x",
            title: "Les valeurs de –x–",
            objective:
              "Connaître les différentes prononciations de la lettre x et l'écrire correctement.",
            rule: "La lettre x peut se prononcer de plusieurs façons. x = [ks] : une annexe, l'anxiété, l'expérience, exquis, extraordinaire, une extrémité, l'index, la proximité, la réflexion, vexer. Devant c, on écrit exc– pour avoir le son [ks] : excellent, une exception, un excès, excuser, l'exactitude. x = [gz] quand il est entre deux voyelles : un examen, exigeant, exigu, un hexagone. x muet en fin de mot : le choix, un époux, un flux, le houx, la paix, la perdrix, le taux, la toux, la voix. Exceptions : x = [s] dans six, dix, soixante ; x = [z] dans deuxième, sixième, dixième. Remarque : il n'y a pas besoin d'accent sur un « e » avant un « x » car le « x » a la valeur de deux consonnes.",
            examples: [
              { label: "x = [ks]", sentence: "une annexe, l'expérience, extraordinaire, la réflexion" },
              { label: "exc– = [ks]", sentence: "excellent, une exception, un excès, excuser" },
              { label: "x = [gz]", sentence: "un examen, exigeant, exigu, un hexagone" },
              { label: "x muet", sentence: "le choix, un époux, la paix, la toux, la voix" },
              { label: "Exceptions", sentence: "six, dix, soixante ([s]) ; deuxième, sixième, dixième ([z])" },
            ],
            tip: "Devant x, pas d'accent sur le e : on écrit « examen » et non « èxamen », car x vaut deux consonnes.",
            quickCheck: {
              question: "Comment se prononce le x dans « un examen » ?",
              options: ["[gz]", "[ks]", "il est muet"],
              correctOption: "[gz]",
            },
            activities: [
              {
                title: "Quelle prononciation ?",
                prompt: "Dans « le choix », le x est :",
                options: ["Muet", "Prononcé [ks]", "Prononcé [gz]"],
                correctOption: "Muet",
                explanation: "En fin de mot, le x est généralement muet : le choix, la paix, la voix.",
              },
              {
                title: "exc– ou ex– ?",
                prompt: "Complète : « un ...ès » (son [ks])",
                options: ["excès", "exès", "exccès"],
                correctOption: "excès",
                explanation: "Pour avoir le son [ks] devant c, on écrit « exc- » : un excès.",
              },
            ],
            exercises: [
              {
                question: "Dans quel mot le x se prononce-t-il [gz] ?",
                options: ["exigeant", "extraordinaire", "toux"],
                correctOption: "exigeant",
                sentenceComplete: "Dans « exigeant », le x se prononce [gz].",
                explanationSteps: [
                  "Dans « exigeant », le x est placé entre deux voyelles : il se prononce [gz].",
                  "Dans « extraordinaire », x = [ks] ; dans « toux », le x est muet.",
                ],
              },
            ],
          },
          {
            number: 10,
            slug: "cm2-ortho-10-ti-ou-si",
            title: "–ti– ou –si–",
            objective:
              "Savoir quand écrire –ti– ou –si– dans les mots où ces lettres se prononcent [si].",
            rule: "Dans de nombreux mots, –ti– se prononce [si] : une acrobatie (un acrobate), balbutier, la démocratie (démocrate), essentiel, facétieux, minutieux, partial, patient, présidentiel (un président). En général, les noms féminins en –ion dérivés de verbes se terminent en –tion : l'attention (attentif), une convocation (convoquer), la correction (corriger), la disparition (disparaître), une explication (expliquer), l'installation (installer), une interrogation (interroger), la pollution (polluer), une portion, la réservation (réserver). Exceptions : certains noms féminins se terminent en –sion : l'appréhension, la compréhension, la discussion, une excursion, la mission, la passion, la pression, la profession, la tension.",
            examples: [
              { label: "–ti– prononcé [si]", sentence: "une acrobatie, la démocratie, essentiel, patient, minutieux" },
              { label: "Noms en –tion", sentence: "l'attention, une explication, la correction, la pollution, la réservation" },
              { label: "Exceptions en –sion", sentence: "la compréhension, la discussion, la mission, la passion, la profession" },
            ],
            tip: "Cherche le mot-racine : « expliquer » donne « explication », « interroger » donne « interrogation » : le nom dérivé d'un verbe s'écrit en –tion.",
            quickCheck: {
              question: "Quel nom dérivé du verbe « expliquer » est correctement orthographié ?",
              options: ["une explication", "une explision", "une explicatione"],
              correctOption: "une explication",
            },
            activities: [
              {
                title: "–tion ou –sion ?",
                prompt: "Complète : « la ... de ce problème » (verbe : corriger)",
                options: ["correction", "corresion", "corrétion"],
                correctOption: "correction",
                explanation: "Le nom dérivé du verbe « corriger » se termine en –tion : la correction.",
              },
              {
                title: "Exception en –sion",
                prompt: "Quel mot se termine par –sion ?",
                options: ["la discussion", "la réservation", "l'installation"],
                correctOption: "la discussion",
                explanation: "« la discussion » est une exception : les noms en –sion comme mission, passion, profession ne prennent pas –tion.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["la démocratie", "la démocracie", "la démocrati"],
                correctOption: "la démocratie",
                sentenceComplete: "Le nom « la démocratie » s'écrit avec –ti– prononcé [si].",
                explanationSteps: [
                  "Le mot de la même famille est « démocrate ».",
                  "Dans les mots de cette famille, on écrit –ti– prononcé [si] : démocratie.",
                ],
              },
            ],
          },
          {
            number: 11,
            slug: "cm2-ortho-11-les-noms-masculins-termines-en-e",
            title: "Les noms masculins terminés en [e]",
            objective:
              "Choisir la bonne terminaison (–er, –é, –ée, –ed, –ez) des noms masculins qui se terminent par le son [e].",
            rule: "Pour écrire les noms masculins terminés par le son [e], on choisit la terminaison selon la famille du mot : –er pour les noms de métier ou les noms qui ont un féminin en –ère (un banquier, un pâtissier, un charpentier, un prisonnier, un étranger, un serrurier, un passager, un vacancier), les noms d'arbres (un abricotier, un marronnier, un châtaignier, un noyer, un citronnier, un pêcher, un noisetier, un peuplier), les temps de vie (le coucher, le goûter, le déjeuner, le lever, le dîner, le souper), les contenants (le beurrier, le sucrier, l'herbier) et d'autres noms (un collier, le terrier, un pilier, un voilier) ; –é pour les noms dérivés d'un participe passé (un abonné, un fiancé, un accusé, un imprimé, un blessé, un noyé, un délégué, un résumé, un employé) et quelques autres noms (un cliché, le marché, un congé, du thé, le fossé) ; –ée pour trois noms seulement (le lycée, le scarabée, le musée) ; –ed pour le pied ; –ez pour le nez et le rez-de-chaussée.",
            examples: [
              { label: "–er : métiers, arbres, temps, contenants", sentence: "un banquier, un abricotier, le goûter, le beurrier" },
              { label: "–er : autres noms", sentence: "un collier, le terrier, un pilier, un voilier" },
              { label: "–é : dérivés de participes passés", sentence: "un abonné, un blessé, un employé, un résumé" },
              { label: "–é : autres noms", sentence: "un cliché, le marché, un congé, du thé, le fossé" },
              { label: "–ée, –ed, –ez", sentence: "le lycée, le scarabée, le musée ; le pied ; le nez, le rez-de-chaussée" },
            ],
            tip: "Pense au féminin : si tu peux dire « une boulangère », alors le masculin s'écrit « un boulanger » (–er).",
            quickCheck: {
              question: "Comment s'écrit le nom masculin qui désigne un arbre produisant des abricots ?",
              options: ["un abricotier", "un abricoté", "un abricotée"],
              correctOption: "un abricotier",
            },
            activities: [
              {
                title: "Quelle terminaison ?",
                prompt: "Complète : « un ... » (personne qui fabrique des gâteaux)",
                options: ["pâtissier", "pâtissé", "pâtissée"],
                correctOption: "pâtissier",
                explanation: "Sa forme féminine est « pâtissière » : le nom masculin s'écrit avec –er.",
              },
              {
                title: "–é ou –er ?",
                prompt: "Complète : « un ... » (personne qui a été blessée)",
                options: ["blessé", "blesser", "blessée"],
                correctOption: "blessé",
                explanation: "Le nom « blessé » est dérivé du participe passé : il s'écrit en –é.",
              },
            ],
            exercises: [
              {
                question: "Quel nom masculin s'écrit en –ée ?",
                options: ["le musée", "le marché", "le terrier"],
                correctOption: "le musée",
                sentenceComplete: "Le musée s'écrit en –ée, comme le lycée et le scarabée.",
                explanationSteps: [
                  "La plupart des noms masculins en [e] s'écrivent en –er ou –é.",
                  "Seuls trois noms font exception et s'écrivent en –ée : le lycée, le scarabée, le musée.",
                ],
              },
            ],
          },
          {
            number: 12,
            slug: "cm2-ortho-12-les-noms-feminins-termines-en-e",
            title: "Les noms féminins terminés en [e]",
            objective:
              "Distinguer les noms féminins en –té et en –ée, et connaître les exceptions.",
            rule: "Les noms féminins terminés par le son [e] s'écrivent en général en –ée. Les noms féminins dérivés d'un adjectif s'écrivent en –té : l'actualité, l'agilité, l'amitié, la clarté, la cruauté, la culpabilité, la curiosité, la difficulté, la fidélité, l'habileté, l'honnêteté, la lâcheté, la légèreté, la liberté, l'obscurité, la proximité, la santé, la surdité, la timidité, l'utilité. Les noms féminins dérivés d'un verbe s'écrivent en –ée : une allée, une rangée, une arrivée, une traînée, une enjambée, une traversée, une flambée, une veillée. Les noms féminins désignant un contenu s'écrivent aussi en –ée : une assiettée, une nichée, une brassée, une pelletée, une cuillerée, une pincée, une cuvée, une poignée, une fournée, une potée. Autres noms féminins en –ée : une bouée, une marée, une bouffée, l'orée, la buée, la rosée, la chicorée, une vallée, une giboulée. Autres noms féminins : une cité, une clé, une faculté, la moitié, la pitié, la qualité, la quantité, l'université.",
            examples: [
              { label: "–té : dérivés d'adjectifs", sentence: "la clarté (clair), la liberté (libre), la santé, l'utilité" },
              { label: "–ée : dérivés de verbes", sentence: "une allée, une arrivée, une traversée, une flambée" },
              { label: "–ée : contenus", sentence: "une assiettée, une cuillerée, une pincée, une poignée" },
              { label: "–ée : autres noms", sentence: "une bouée, la marée, la rosée, la buée, une vallée" },
            ],
            tip: "Nom féminin en [e] : en général –ée ; si le nom vient d'un adjectif (clair → clarté), il s'écrit en –té.",
            quickCheck: {
              question: "Comment s'écrit le nom dérivé de l'adjectif « libre » ?",
              options: ["la liberté", "la libérée", "la libérté"],
              correctOption: "la liberté",
            },
            activities: [
              {
                title: "–té ou –ée ?",
                prompt: "Complète : « une ... » (nom dérivé du verbe « arriver »)",
                options: ["arrivée", "arrivé", "arrivét"],
                correctOption: "arrivée",
                explanation: "Le nom dérivé du verbe « arriver » est un nom féminin en –ée : une arrivée.",
              },
              {
                title: "Nom dérivé d'un adjectif",
                prompt: "Complète : « la ... de ce devoir » (adjectif : difficile)",
                options: ["difficulté", "difficulée", "difficulter"],
                correctOption: "difficulté",
                explanation: "Le nom dérivé de l'adjectif « difficile » se termine en –té : la difficulté.",
              },
            ],
            exercises: [
              {
                question: "Quel nom féminin est correctement orthographié ?",
                options: ["une cuillerée", "une cuilleré", "une cuillèrée"],
                correctOption: "une cuillerée",
                sentenceComplete: "« une cuillerée » désigne un contenu : il s'écrit en –ée.",
                explanationSteps: [
                  "Le nom désigne ce que contient une cuillère : c'est un nom de contenu.",
                  "Les noms féminins désignant un contenu s'écrivent en –ée.",
                ],
              },
            ],
          },
          {
            number: 13,
            slug: "cm2-ortho-13-les-adjectifs-termines-en-an",
            title: "Les adjectifs terminés en [ɑ̃]",
            objective:
              "Distinguer les adjectifs en –ent, en –ant et les adjectifs verbaux.",
            rule: "Les adjectifs terminés par le son [ɑ̃] s'écrivent en –ent ou en –ant. Adjectifs en –ent : apparent, content, différent, excellent, fréquent, imprudent, indulgent, innocent, intelligent, négligent, patient, précédent, prudent, récent, somnolent. Adjectifs en –ant : bruyant, élégant, fainéant, géant, galant, méchant, puissant, vigilant. Adjectifs verbaux (formés sur le participe présent d'un verbe) en –ant : bouillant, brûlant, convaincant, décevant, encourageant, énervant, fatigant, frappant, gagnant, intéressant, menaçant, prévoyant, réjouissant, suffisant, surprenant. Exceptions : allemand, friand, gourmand, paysan.",
            examples: [
              { label: "Adjectifs en –ent", sentence: "apparent, content, différent, excellent, prudent, récent" },
              { label: "Adjectifs en –ant", sentence: "bruyant, élégant, méchant, puissant, vigilant" },
              { label: "Adjectifs verbaux en –ant", sentence: "bouillant, fatigant, intéressant, surprenant" },
              { label: "Exceptions", sentence: "allemand, friand, gourmand, paysan" },
            ],
            tip: "Si l'adjectif vient d'un verbe (fatiguer → fatigant, surprendre → surprenant), il se termine en –ant.",
            quickCheck: {
              question: "Quel adjectif se termine par –ent ?",
              options: ["prudent", "puissant", "élégant"],
              correctOption: "prudent",
            },
            activities: [
              {
                title: "–ent ou –ant ?",
                prompt: "Complète : « un exercice ... » (verbe : fatiguer)",
                options: ["fatigant", "fatiguent", "fatigante"],
                correctOption: "fatigant",
                explanation: "L'adjectif vient du verbe « fatiguer » : c'est un adjectif verbal en –ant.",
              },
              {
                title: "Exception",
                prompt: "Complète : « un enfant ... » (qui mange beaucoup)",
                options: ["gourmand", "gourmant", "gourment"],
                correctOption: "gourmand",
                explanation: "« gourmand » est une exception : il se termine par –and.",
              },
            ],
            exercises: [
              {
                question: "Quel adjectif est un adjectif verbal ?",
                options: ["intéressant", "content", "récent"],
                correctOption: "intéressant",
                sentenceComplete: "« intéressant » est un adjectif verbal formé sur le participe présent d'intéresser.",
                explanationSteps: [
                  "« intéressant » est formé sur le verbe « intéresser ».",
                  "Les adjectifs formés sur un participe présent se terminent en –ant.",
                ],
              },
            ],
          },
          {
            number: 14,
            slug: "cm2-ortho-14-les-mots-commencant-par-in-im-il-ir",
            title: "Les mots commençant par in–, im–, il–, ir–",
            objective:
              "Choisir entre in–, im–, il– et ir– en début de mot.",
            rule: "De nombreux mots sont formés à l'aide du préfixe in– : incroyable, inhabituel, insupportable, inadmissible, insalubre. Si le mot-racine commence par m–, b– ou p–, ce préfixe devient im– : imbuvable, immobile, l'immobilité, l'impatience, immédiat, immense, un immeuble, immerger. Si le mot-racine commence par l–, ce préfixe devient il– : illisible, illimité, illettré, illégal, illégitime. Si le mot-racine commence par r–, ce préfixe devient ir– : irrégulier, irrespirable, irrésistible, irresponsable. Remarque : les lettres in–, im–, il–, ir– placées en début de mot ne sont pas toujours des préfixes (irascible, iris, ironie, imiter).",
            examples: [
              { label: "Préfixe in–", sentence: "incroyable, inhabituel, insupportable, inadmissible, insalubre" },
              { label: "Préfixe im– devant m, b, p", sentence: "immobile, imbuvable, impatience, immense, immédiat" },
              { label: "Préfixe il– devant l", sentence: "illisible, illimité, illettré, illégal, illégitime" },
              { label: "Préfixe ir– devant r", sentence: "irrégulier, irrespirable, irrésistible, irresponsable" },
            ],
            tip: "Regarde la première lettre du mot-racine : m, b, p donnent im– ; l donne il– ; r donne ir– ; sinon in–.",
            quickCheck: {
              question: "Comment s'écrit le mot formé avec le préfixe in– et le mot-racine « possible » ?",
              options: ["impossible", "inpossible", "ilpossible"],
              correctOption: "impossible",
            },
            activities: [
              {
                title: "Quel préfixe ?",
                prompt: "Complète : « ...légal » (préfixe contraire)",
                options: ["il", "im", "ir"],
                correctOption: "il",
                explanation: "Le mot-racine « légal » commence par l– : le préfixe devient il–.",
              },
              {
                title: "Quel préfixe ?",
                prompt: "Complète : « ...régulier » (préfixe contraire)",
                options: ["ir", "in", "il"],
                correctOption: "ir",
                explanation: "Le mot-racine « régulier » commence par r– : le préfixe devient ir–.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est correctement orthographié ?",
                options: ["immobile", "inmobile", "ilmobile"],
                correctOption: "immobile",
                sentenceComplete: "Le mot-racine « mobile » commence par m : le préfixe devient im–.",
                explanationSteps: [
                  "Le préfixe in– devient im– devant m, b ou p.",
                  "« mobile » commence par m : on écrit « immobile ».",
                ],
              },
            ],
          },
          {
            number: 15,
            slug: "cm2-ortho-15-les-adverbes-termines-en-ment",
            title: "Les adverbes terminés en –ment",
            objective:
              "Former correctement les adverbes en –ment à partir d'un adjectif.",
            rule: "De très nombreux adverbes sont formés à partir d'un adjectif-racine et se terminent en –ment. Règle générale : l'adverbe est formé sur le féminin de l'adjectif-racine (humain → humainement ; nécessaire → nécessairement ; grossier → grossièrement ; mystérieux → mystérieusement ; perpétuel → perpétuellement ; exclusif → exclusivement ; frais → fraîchement ; public → publiquement). Pour les adjectifs en –é, –i, –u, l'adverbe est formé sur le masculin de l'adjectif-racine (passionné → passionnément ; poli → poliment ; résolu → résolument). Exceptions : gentiment, gaiement. Pour les adjectifs en –ent, –ant, l'adverbe se termine en –emment, –amment (négligent → négligemment ; récent → récemment ; constant → constamment ; puissant → puissamment).",
            examples: [
              { label: "Règle générale (féminin + –ment)", sentence: "humain → humainement ; grossier → grossièrement ; frais → fraîchement" },
              { label: "Adjectifs en –é, –i, –u", sentence: "passionné → passionnément ; poli → poliment ; résolu → résolument" },
              { label: "Adjectifs en –ent, –ant", sentence: "négligent → négligemment ; récent → récemment ; constant → constamment ; puissant → puissamment" },
              { label: "Exceptions", sentence: "gentiment, gaiement" },
            ],
            tip: "Adjectif en –ent ou –ant : l'adverbe s'écrit –emment ou –amment (on entend [amɑ̃] : récemment, constamment).",
            quickCheck: {
              question: "Comment s'écrit l'adverbe formé sur l'adjectif « récent » ?",
              options: ["récemment", "récentement", "récamment"],
              correctOption: "récemment",
            },
            activities: [
              {
                title: "Former l'adverbe",
                prompt: "Complète : « Il travaille ... » (adjectif : poli)",
                options: ["poliment", "poliemment", "polissement"],
                correctOption: "poliment",
                explanation: "Les adjectifs en –i forment leur adverbe sur le masculin : poli → poliment.",
              },
              {
                title: "Former l'adverbe",
                prompt: "Complète : « Elle répond ... » (adjectif : puissant)",
                options: ["puissamment", "puissantement", "puissement"],
                correctOption: "puissamment",
                explanation: "Les adjectifs en –ant donnent des adverbes en –amment : puissamment.",
              },
            ],
            exercises: [
              {
                question: "Comment s'écrit l'adverbe formé sur « frais » ?",
                options: ["fraîchement", "fraissement", "fraistemment"],
                correctOption: "fraîchement",
                sentenceComplete: "On forme l'adverbe sur le féminin de l'adjectif : fraîche → fraîchement.",
                explanationSteps: [
                  "Le féminin de « frais » est « fraîche ».",
                  "On ajoute –ment au féminin : fraîchement.",
                ],
              },
            ],
          },
          {
            number: 16,
            slug: "cm2-ortho-16-les-homonymes",
            title: "Les homonymes",
            objective:
              "Comprendre ce qu'est un homonyme et distinguer des mots de même prononciation.",
            rule: "Les homonymes sont des mots qui se prononcent de la même façon et qui n'ont pas le même sens. Le plus souvent, les homonymes n'ont pas la même orthographe. Des homonymes peuvent être de natures différentes. Exemples : vair (n. m., fourrure d'écureuil de Russie), ver (n. m., animal), vers (n. m., ligne de poésie), verre (n. m., récipient ou matériau), vert (adj., couleur), vers (prép., indique une direction) ; part (n. f.), pars et part (v. partir), pare, pares et parent (v. parer), par (prép.) ; vase (n. f., boue) et vase (n. m., récipient).",
            examples: [
              { label: "vair, ver, verre, vert", sentence: "un manteau de vair ; un ver de terre ; un verre d'eau ; un pull vert" },
              { label: "vers", sentence: "des vers de poésie (nom) ; il marche vers la mer (préposition)" },
              { label: "part, par", sentence: "une part de gâteau (nom) ; il part (verbe) ; il passe par la porte (préposition)" },
              { label: "vase", sentence: "la vase du marais (n. f.) ; un vase en verre (n. m.)" },
            ],
            tip: "Pour distinguer des homonymes, regarde le sens du mot dans la phrase et sa nature (nom, verbe, préposition, adjectif).",
            quickCheck: {
              question: "Qu'est-ce qu'un homonyme ?",
              options: [
                "Un mot qui se prononce comme un autre mais n'a pas le même sens",
                "Un mot qui s'écrit toujours de deux façons",
                "Un mot qui remplace un nom",
              ],
              correctOption: "Un mot qui se prononce comme un autre mais n'a pas le même sens",
            },
            activities: [
              {
                title: "Choisir le bon homonyme",
                prompt: "Complète : « Je bois un ... d'eau. »",
                options: ["verre", "ver", "vers"],
                correctOption: "verre",
                explanation: "Le récipient s'écrit « verre » avec deux « r ».",
              },
              {
                title: "Choisir le bon homonyme",
                prompt: "Complète : « Il part ... Paris. »",
                options: ["vers", "ver", "vert"],
                correctOption: "vers",
                explanation: "Ici « vers » est une préposition qui indique la direction.",
              },
            ],
            exercises: [
              {
                question: "Dans « La vase du marais est épaisse. », quel est le sens du mot « vase » ?",
                options: ["De la boue", "Un récipient", "Une couleur"],
                correctOption: "De la boue",
                sentenceComplete: "« la vase » (nom féminin) désigne la boue au fond de l'eau.",
                explanationSteps: [
                  "« vase » peut être un nom masculin (récipient) ou un nom féminin.",
                  "Dans une phrase avec « du marais », il s'agit de la boue : nom féminin.",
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
          "Les homophones grammaticaux, l'infinitif et le participe passé, les accords du participe passé, des adjectifs et des noms sans déterminant.",
        lessons: [
          {
            number: 1,
            slug: "cm2-ortho-17-a-a-as",
            title: "à / a / as",
            objective:
              "Distinguer la préposition « à » du verbe avoir « a » ou « as ».",
            rule: "On écrit « a » quand c'est le verbe avoir conjugué au présent avec il, elle ou on : on peut le remplacer par « avait » (Maître Cornille a toujours du blé à moudre). On écrit « as » quand c'est le verbe avoir conjugué au présent avec tu : on peut le remplacer par « avais » (Tu as quelques doutes sur l'activité du moulin). On écrit « à » quand c'est une préposition : il ne peut être ni remplacé par « avait » ni par « avais ».",
            examples: [
              { label: "a = verbe avoir", sentence: "Maître Cornille a toujours du blé à moudre." },
              { label: "as = verbe avoir", sentence: "Tu as quelques doutes sur l'activité du moulin." },
              { label: "à = préposition", sentence: "Il a rendez-vous à la minoterie." },
              { label: "Les trois dans une phrase", sentence: "Tu as raison : il a du mal à moudre son blé." },
            ],
            tip: "Remplace par « avait » ou « avais » : si la phrase reste correcte, écris « a » ou « as » ; sinon, écris « à ».",
            quickCheck: {
              question: "Complète : « Il ... un moulin ... vent. »",
              options: ["a, à", "à, a", "as, à"],
              correctOption: "a, à",
            },
            activities: [
              {
                title: "a ou à ?",
                prompt: "Complète : « Il ... toujours du blé ... moudre. »",
                options: ["a, à", "à, a", "a, a"],
                correctOption: "a, à",
                explanation: "On peut dire « il avait du blé à moudre » : le premier est le verbe avoir (« a »), le second est la préposition (« à »).",
              },
              {
                title: "as ou à ?",
                prompt: "Complète : « Tu ... quelques doutes sur l'activité du moulin. »",
                options: ["as", "a", "à"],
                correctOption: "as",
                explanation: "Avec le sujet « tu », le verbe avoir s'écrit « as » (tu avais).",
              },
            ],
            exercises: [
              {
                question: "Dans « Tu as un beau jardin. », pourquoi écrit-on « as » ?",
                options: [
                  "C'est le verbe avoir avec le sujet « tu »",
                  "C'est une préposition",
                  "C'est le verbe être avec le sujet « tu »",
                ],
                correctOption: "C'est le verbe avoir avec le sujet « tu »",
                sentenceComplete: "« Tu as un beau jardin. » : « as » est le verbe avoir au présent.",
                explanationSteps: [
                  "On peut remplacer « as » par « avais » : tu avais un beau jardin.",
                  "C'est donc le verbe avoir conjugué à la 2e personne du singulier.",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm2-ortho-18-et-es-est",
            title: "et / es / est",
            objective:
              "Distinguer la conjonction « et » du verbe être « est » ou « es ».",
            rule: "On écrit « est » quand c'est le verbe être conjugué au présent avec il, elle ou on : on peut le remplacer par « était » (Gavroche est railleur et généreux). On écrit « es » quand c'est le verbe être conjugué au présent avec tu : on peut le remplacer par « étais » (Tu es étonné de sa hardiesse). On écrit « et » quand c'est une conjonction : on peut le remplacer par « et puis ».",
            examples: [
              { label: "est = verbe être", sentence: "Gavroche est railleur et généreux." },
              { label: "es = verbe être", sentence: "Tu es étonné de sa hardiesse." },
              { label: "et = conjonction", sentence: "Paris est grand et bruyant." },
              { label: "Les trois dans une phrase", sentence: "Tu es prêt et il est temps de partir." },
            ],
            tip: "Remplace par « était », « étais » ou « et puis » : tu trouveras tout de suite la bonne orthographe.",
            quickCheck: {
              question: "Complète : « Gavroche ... railleur ... généreux. »",
              options: ["est, et", "et, est", "es, et"],
              correctOption: "est, et",
            },
            activities: [
              {
                title: "et ou est ?",
                prompt: "Complète : « Paris ... grand ... bruyant. »",
                options: ["est, et", "et, est", "es, et"],
                correctOption: "est, et",
                explanation: "On peut dire « Paris était grand et puis bruyant » : « est » est le verbe être, « et » est la conjonction.",
              },
              {
                title: "es ou est ?",
                prompt: "Complète : « Tu ... étonné de sa hardiesse. »",
                options: ["es", "est", "et"],
                correctOption: "es",
                explanation: "Avec « tu », le verbe être s'écrit « es » : tu étais étonné.",
              },
            ],
            exercises: [
              {
                question: "Dans « Il est content et fier. », quel mot est la conjonction ?",
                options: ["et", "est", "content"],
                correctOption: "et",
                sentenceComplete: "Dans « Il est content et fier. », « et » est la conjonction.",
                explanationSteps: [
                  "On peut remplacer « et » par « et puis » : il est content et puis fier.",
                  "« est » peut être remplacé par « était » : c'est le verbe être.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm2-ortho-19-son-sont",
            title: "son / sont",
            objective:
              "Distinguer le déterminant possessif « son » du verbe être « sont ».",
            rule: "On écrit « son » quand c'est un déterminant possessif, placé devant un nom (L'écrivain s'installe dans son moulin). On écrit « sont » quand c'est le verbe être conjugué au présent avec ils ou elles : on peut le remplacer par « étaient » (les lapins sont surpris).",
            examples: [
              { label: "son = déterminant possessif", sentence: "L'écrivain s'installe dans son moulin." },
              { label: "sont = verbe être", sentence: "Les lapins sont surpris !" },
              { label: "Les deux dans une phrase", sentence: "Les enfants sont dans leur chambre et leur mère range son livre." },
              { label: "Test de remplacement", sentence: "Les enfants étaient dans leur chambre : on écrit « sont »." },
            ],
            tip: "Si tu peux remplacer par « étaient », écris « sont » ; si tu peux remplacer par « le sien » ou « sa », écris « son ».",
            quickCheck: {
              question: "Complète : « Les lapins ... surpris dans ... terrier. »",
              options: ["sont, son", "son, sont", "sont, sont"],
              correctOption: "sont, son",
            },
            activities: [
              {
                title: "son ou sont ?",
                prompt: "Complète : « Les élèves ... dans la cour. »",
                options: ["sont", "son", "sons"],
                correctOption: "sont",
                explanation: "On peut dire « les élèves étaient dans la cour » : c'est le verbe être, donc « sont ».",
              },
              {
                title: "son ou sont ?",
                prompt: "Complète : « Il range ... cartable. »",
                options: ["son", "sont", "sons"],
                correctOption: "son",
                explanation: "Devant le nom « cartable », « son » est un déterminant possessif.",
              },
            ],
            exercises: [
              {
                question: "Dans « Les lapins sont surpris ! », pourquoi écrit-on « sont » ?",
                options: [
                  "C'est le verbe être : on peut le remplacer par « étaient »",
                  "C'est un déterminant possessif",
                  "C'est un nom commun",
                ],
                correctOption: "C'est le verbe être : on peut le remplacer par « étaient »",
                sentenceComplete: "« Les lapins sont surpris ! » : « sont » est le verbe être au présent.",
                explanationSteps: [
                  "On peut remplacer « sont » par « étaient » : les lapins étaient surpris.",
                  "C'est donc le verbe être conjugué avec le sujet « les lapins ».",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm2-ortho-20-ou-ou",
            title: "ou / où",
            objective:
              "Distinguer la conjonction « ou » de l'adverbe de lieu « où ».",
            rule: "On écrit « où » avec un accent quand le mot indique un lieu (ou un moment) : Sais-tu où se situe l'Alaska : en Amérique ou en Asie ? On écrit « ou » sans accent quand c'est une conjonction qui indique un choix : on peut le remplacer par « ou bien ».",
            examples: [
              { label: "où = lieu", sentence: "Sais-tu où se situe l'Alaska : en Amérique ou en Asie ?" },
              { label: "où = lieu", sentence: "Où vas-tu ?" },
              { label: "ou = choix", sentence: "Veux-tu du thé ou du café ?" },
              { label: "où = moment", sentence: "Le jour où il est arrivé, il pleuvait." },
            ],
            tip: "Si tu peux dire « ou bien », écris « ou » sans accent ; si tu peux dire « à quel endroit », écris « où » avec accent.",
            quickCheck: {
              question: "Complète : « ... vas-tu : à pied ... en bus ? »",
              options: ["Où, ou", "Ou, où", "Où, où"],
              correctOption: "Où, ou",
            },
            activities: [
              {
                title: "ou ou où ?",
                prompt: "Complète : « Veux-tu du thé ... du café ? »",
                options: ["ou", "où", "oû"],
                correctOption: "ou",
                explanation: "On peut dire « ou bien du café » : c'est une conjonction de choix, donc « ou » sans accent.",
              },
              {
                title: "ou ou où ?",
                prompt: "Complète : « ... se trouve l'Alaska ? »",
                options: ["Où", "Ou", "Oû"],
                correctOption: "Où",
                explanation: "Le mot indique un lieu : il prend un accent grave, « où ».",
              },
            ],
            exercises: [
              {
                question: "Dans « Sais-tu où se situe l'Alaska : en Amérique ou en Asie ? », pourquoi le premier mot « où » porte-t-il un accent ?",
                options: [
                  "Il indique un lieu",
                  "Il indique un choix",
                  "C'est le verbe avoir",
                ],
                correctOption: "Il indique un lieu",
                sentenceComplete: "Le premier « où » indique le lieu : il s'écrit avec un accent grave.",
                explanationSteps: [
                  "Le premier « où » remplace une indication de lieu : où se situe l'Alaska ?",
                  "Le second « ou » indique un choix, on peut le remplacer par « ou bien » : il s'écrit sans accent.",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "cm2-ortho-21-ont-on-on-n",
            title: "ont / on / on n'",
            objective:
              "Distinguer le verbe avoir « ont », le pronom « on » et la négation « on n' ».",
            rule: "On écrit « ont » quand c'est l'auxiliaire avoir conjugué au présent avec ils ou elles : on peut le remplacer par « avaient » (Les élèves ont compris la consigne). On écrit « on » quand c'est le pronom personnel de la 3e personne du singulier, sujet d'un verbe : on peut le remplacer par « il » (quand on discute). On écrit « on n' » quand c'est le pronom « on » suivi de l'adverbe de négation « ne » : on peut le remplacer par « il n'... » (on n'interrompt pas les camarades qui ont la parole).",
            examples: [
              { label: "ont = auxiliaire avoir", sentence: "Les élèves ont compris la consigne." },
              { label: "on = pronom", sentence: "Quand on discute, on écoute les autres." },
              { label: "on n' = négation", sentence: "On n'interrompt pas les camarades qui ont la parole." },
              { label: "Test de remplacement", sentence: "Ils avaient compris : on écrit « ont »." },
            ],
            tip: "Si tu peux remplacer par « avaient », écris « ont » ; si tu peux remplacer par « il » ou « il n' », écris « on » ou « on n' ».",
            quickCheck: {
              question: "Complète : « ... élèves ... compris la consigne. »",
              options: ["Les, ont", "Les, on", "Les, on n'"],
              correctOption: "Les, ont",
            },
            activities: [
              {
                title: "ont ou on ?",
                prompt: "Complète : « Les enfants ... fini leur travail. »",
                options: ["ont", "on", "on n'"],
                correctOption: "ont",
                explanation: "On peut dire « les enfants avaient fini » : c'est l'auxiliaire avoir avec le sujet « les enfants ».",
              },
              {
                title: "on ou on n' ?",
                prompt: "Complète : « ... interrompt pas les camarades. »",
                options: ["On n'", "On", "Ont"],
                correctOption: "On n'",
                explanation: "La phrase est à la forme négative : le pronom « on » est suivi de « n' ».",
              },
            ],
            exercises: [
              {
                question: "Dans « Quand on discute, on écoute les autres. », pourquoi écrit-on « on » ?",
                options: [
                  "C'est un pronom sujet : on peut le remplacer par « il »",
                  "C'est le verbe avoir",
                  "C'est une préposition",
                ],
                correctOption: "C'est un pronom sujet : on peut le remplacer par « il »",
                sentenceComplete: "« Quand on discute, on écoute les autres. » : « on » est un pronom sujet.",
                explanationSteps: [
                  "On peut remplacer « on » par « il » : quand il discute, il écoute les autres.",
                  "Le mot est le sujet du verbe : c'est le pronom « on ».",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "cm2-ortho-22-ce-se",
            title: "ce / se",
            objective:
              "Distinguer le déterminant ou pronom démonstratif « ce » du pronom réfléchi « se ».",
            rule: "On écrit « ce » quand c'est un déterminant démonstratif placé devant un nom masculin singulier (Suite à ce pari extravagant, Philéas se prépare), ou un pronom démonstratif signifiant « ceci » ou « cela » (ce sera le premier tour du monde en 80 jours). On écrit « se » quand c'est un pronom réfléchi, qui fait partie du verbe pronominal (Philéas se prépare).",
            examples: [
              { label: "ce = déterminant démonstratif", sentence: "Suite à ce pari extravagant, Philéas se prépare." },
              { label: "ce = pronom démonstratif", sentence: "Ce sera le premier tour du monde en 80 jours !" },
              { label: "se = pronom réfléchi", sentence: "Il se lave les mains." },
              { label: "Les deux dans une phrase", sentence: "Ce livre se lit très vite." },
            ],
            tip: "Remplace par « cela » ou « ceci » : si la phrase reste correcte, écris « ce » ; si tu peux dire « il s'... », écris « se ».",
            quickCheck: {
              question: "Complète : « ... pari extravagant : Philéas ... prépare. »",
              options: ["Ce, se", "Se, ce", "Ce, ce"],
              correctOption: "Ce, se",
            },
            activities: [
              {
                title: "ce ou se ?",
                prompt: "Complète : « Il ... lave les mains. »",
                options: ["se", "ce", "ses"],
                correctOption: "se",
                explanation: "« laver » est un verbe pronominal : il est accompagné du pronom réfléchi « se ».",
              },
              {
                title: "ce ou se ?",
                prompt: "Complète : « ... livre est passionnant. »",
                options: ["Ce", "Se", "Ses"],
                correctOption: "Ce",
                explanation: "« ce » est placé devant le nom masculin singulier « livre » : c'est un déterminant démonstratif.",
              },
            ],
            exercises: [
              {
                question: "Dans « Ce sera une belle journée. », pourquoi écrit-on « ce » ?",
                options: [
                  "C'est un pronom démonstratif qui signifie « cela »",
                  "C'est un pronom réfléchi",
                  "C'est le verbe être",
                ],
                correctOption: "C'est un pronom démonstratif qui signifie « cela »",
                sentenceComplete: "« Ce sera une belle journée. » : « ce » remplace « cela ».",
                explanationSteps: [
                  "On peut remplacer « ce » par « cela » : cela sera une belle journée.",
                  "C'est un pronom démonstratif : il s'écrit « ce ».",
                ],
              },
            ],
          },
          {
            number: 7,
            slug: "cm2-ortho-23-peu-peux-peut",
            title: "peu / peux / peut",
            objective:
              "Distinguer l'adverbe « peu » du verbe pouvoir « peux » ou « peut ».",
            rule: "On écrit « peux » quand c'est le verbe pouvoir conjugué au présent avec je ou tu (« Je peux gagner la course ! » se dit la tortue). On écrit « peut » quand c'est le verbe pouvoir conjugué au présent avec il, elle ou on (La tortue peut-elle arriver avant le lièvre ?). On écrit « peu » quand c'est un adverbe (Le lièvre sera peu méfiant...) ou une locution adverbiale : peu à peu, à peu près, depuis peu, sous peu, un peu.",
            examples: [
              { label: "peux = pouvoir (je, tu)", sentence: "« Je peux gagner la course ! » se dit la tortue." },
              { label: "peut = pouvoir (il, elle, on)", sentence: "La tortue peut-elle arriver avant le lièvre ?" },
              { label: "peu = adverbe", sentence: "Le lièvre sera peu méfiant..." },
              { label: "Locutions adverbiales", sentence: "peu à peu, à peu près, depuis peu, sous peu, un peu" },
            ],
            tip: "Remplace par « pouvait » : si c'est possible, écris « peux » ou « peut » ; sinon, écris « peu ».",
            quickCheck: {
              question: "Complète : « Je ... gagner la course ! »",
              options: ["peux", "peut", "peu"],
              correctOption: "peux",
            },
            activities: [
              {
                title: "peu ou peux ?",
                prompt: "Complète : « Je ... gagner la course ! »",
                options: ["peux", "peut", "peu"],
                correctOption: "peux",
                explanation: "Avec le sujet « je », le verbe pouvoir s'écrit « peux » (je pouvais).",
              },
              {
                title: "peu ou peut ?",
                prompt: "Complète : « La tortue ...-elle arriver avant le lièvre ? »",
                options: ["peut", "peux", "peu"],
                correctOption: "peut",
                explanation: "Avec le sujet « la tortue » (elle), le verbe pouvoir s'écrit « peut » (elle pouvait).",
              },
            ],
            exercises: [
              {
                question: "Dans « Le lièvre sera peu méfiant. », quelle est la nature du mot « peu » ?",
                options: ["Un adverbe", "Le verbe pouvoir", "Un déterminant"],
                correctOption: "Un adverbe",
                sentenceComplete: "« peu » est un adverbe de quantité : il nuance l'adjectif « méfiant ».",
                explanationSteps: [
                  "On ne peut pas remplacer « peu » par « pouvait ».",
                  "Le mot précise le degré de « méfiant » : c'est un adverbe.",
                ],
              },
            ],
          },
          {
            number: 8,
            slug: "cm2-ortho-24-la-l-a-l-as-la-las",
            title: "la / l'a / l'as / là / las",
            objective:
              "Distinguer les formes homophones « la », « l'a », « l'as », « là » et « las ».",
            rule: "On écrit « la » quand c'est un déterminant devant un nom féminin singulier (Oma est la grand-mère de Charles) ou un pronom devant un verbe (certains voisins la craignent). On écrit « l'a » quand c'est le pronom « l' » suivi de l'auxiliaire avoir avec il, elle ou on (Oma a préparé un colis puis elle l'a expédié par la poste). On écrit « l'as » quand c'est le pronom « l' » suivi de l'auxiliaire avoir avec tu (Tu as entendu un mot nouveau et tu l'as noté sur un carnet). On écrit « là » quand c'est un adverbe de lieu (Qui est là ?) ou qu'il fait partie d'un mot composé avec trait d'union (ce roman-là, là-bas, là-haut). On écrit « las » quand c'est un adjectif qui signifie « fatigué, lassé » (Charles est las d'entendre les voisins se plaindre).",
            examples: [
              { label: "la = déterminant", sentence: "Oma est la grand-mère de Charles." },
              { label: "la = pronom", sentence: "Oma est vive et certains voisins la craignent." },
              { label: "l'a = pronom + avoir", sentence: "Oma a préparé un colis puis elle l'a expédié par la poste." },
              { label: "l'as = pronom + avoir", sentence: "Tu as entendu un mot nouveau et tu l'as noté sur un carnet." },
              { label: "là = adverbe", sentence: "Qui est là ? Ce roman-là est passionnant." },
              { label: "las = adjectif", sentence: "Charles est las d'entendre les voisins se plaindre." },
            ],
            tip: "Remplace « l'a » par « l'avait » et « l'as » par « l'avais » : la phrase doit rester correcte.",
            quickCheck: {
              question: "Complète : « Oma a préparé un colis puis elle ... expédié. »",
              options: ["l'a", "la", "là"],
              correctOption: "l'a",
            },
            activities: [
              {
                title: "la ou l'a ?",
                prompt: "Complète : « Oma a préparé un colis puis elle ... expédié. »",
                options: ["l'a", "la", "là"],
                correctOption: "l'a",
                explanation: "On peut dire « elle l'avait expédié » : « l' » + auxiliaire avoir, donc « l'a ».",
              },
              {
                title: "là ou las ?",
                prompt: "Complète : « Charles est ... d'entendre les voisins se plaindre. »",
                options: ["las", "là", "la"],
                correctOption: "las",
                explanation: "« las » est un adjectif qui signifie « fatigué, lassé ».",
              },
            ],
            exercises: [
              {
                question: "Dans « Qui est là ? », que signifie le mot « là » ?",
                options: ["Il indique un lieu", "Il remplace un nom", "Il signifie fatigué"],
                correctOption: "Il indique un lieu",
                sentenceComplete: "Dans « Qui est là ? », « là » est un adverbe de lieu.",
                explanationSteps: [
                  "On peut remplacer « là » par « à cet endroit ».",
                  "C'est un adverbe de lieu : il s'écrit avec un accent grave, « là ».",
                ],
              },
            ],
          },
          {
            number: 9,
            slug: "cm2-ortho-25-leur-leurs",
            title: "leur / leurs",
            objective:
              "Distinguer le déterminant possessif « leur/leurs » du pronom personnel « leur ».",
            rule: "« leur » (masculin ou féminin singulier) et « leurs » (masculin ou féminin pluriel) sont des déterminants possessifs : ils s'accordent avec le nom qu'ils déterminent (Les gagnants brandissent leur ticket d'or ; Les enfants voient leur amie devenir violette ; Les enfants sont aussi impressionnés que leurs parents ; Les écureuils trient les noix avec leurs pattes agiles). « leur » est aussi un pronom personnel, invariable, placé devant le verbe (M. Wonka salue les enfants puis il leur montre son usine). Enfin, le leur, la leur, les leurs sont des pronoms possessifs (Ces tickets d'or sont les leurs).",
            examples: [
              { label: "leur = déterminant singulier", sentence: "Les gagnants brandissent leur ticket d'or." },
              { label: "leur = déterminant singulier", sentence: "Les enfants voient leur amie devenir violette." },
              { label: "leurs = déterminant pluriel", sentence: "Les enfants sont aussi impressionnés que leurs parents." },
              { label: "leur = pronom personnel", sentence: "M. Wonka salue les enfants puis il leur montre son usine." },
              { label: "Pronom possessif", sentence: "Ces tickets d'or sont les leurs." },
            ],
            tip: "Si tu peux remplacer « leur » par le verbe « leur dire » (pronom personnel), il reste invariable ; sinon, c'est un déterminant qui s'accorde avec le nom.",
            quickCheck: {
              question: "Complète : « Les élèves rangent ... affaires. »",
              options: ["leurs", "leur", "leures"],
              correctOption: "leurs",
            },
            activities: [
              {
                title: "leur ou leurs ?",
                prompt: "Complète : « Les enfants voient ... amie devenir violette. »",
                options: ["leur", "leurs", "leures"],
                correctOption: "leur",
                explanation: "« amie » est singulier : le déterminant possessif s'écrit « leur ».",
              },
              {
                title: "Pronom personnel",
                prompt: "Dans « Il leur montre son usine. », que signifie « leur » ?",
                options: ["À eux (pronom personnel)", "Leurs usines", "Une couleur"],
                correctOption: "À eux (pronom personnel)",
                explanation: "« leur » remplace « à eux » devant le verbe : c'est un pronom personnel, toujours invariable.",
              },
            ],
            exercises: [
              {
                question: "Quelle phrase est correctement écrite ?",
                options: [
                  "Les écureuils trient les noix avec leurs pattes agiles.",
                  "Les écureuils trient les noix avec leur pattes agiles.",
                  "Les écureuils trient les noix avec leurs patte agiles.",
                ],
                correctOption: "Les écureuils trient les noix avec leurs pattes agiles.",
                sentenceComplete: "Il faut accorder le déterminant possessif avec le nom « pattes », au pluriel : leurs pattes.",
                explanationSteps: [
                  "Le nom « pattes » est au pluriel.",
                  "Le déterminant possessif s'accorde avec lui : « leurs ».",
                ],
              },
            ],
          },
          {
            number: 10,
            slug: "cm2-ortho-26-ses-ces-s-est-c-est-sais-sait",
            title: "ses / ces / s'est / c'est / sais / sait",
            objective:
              "Distinguer les formes « ses », « ces », « s'est », « c'est », « sais » et « sait ».",
            rule: "« ses » est un déterminant possessif (Monsieur Wonka fait visiter ses ateliers). « ces » est un déterminant démonstratif (Ces bonbons sont délicieux !). « sais » est le verbe savoir au présent avec je ou tu (Je sais qu'il s'agit d'un conte). « sait » est le verbe savoir au présent avec il, elle ou on (On sait qu'il s'agit d'un conte). « s'est » est un pronom réfléchi suivi de l'auxiliaire être, au passé composé des verbes pronominaux (Charlie s'est acheté une barre de chocolat). « c'est » est un pronom démonstratif suivi du verbe être : cela est (C'est Charlie qui a trouvé le dernier ticket d'or ; c'est incroyable !).",
            examples: [
              { label: "ses = déterminant possessif", sentence: "Monsieur Wonka fait visiter ses ateliers." },
              { label: "ces = déterminant démonstratif", sentence: "Ces bonbons sont délicieux !" },
              { label: "sais / sait = savoir", sentence: "Je sais qu'il s'agit d'un conte. On sait qu'il s'agit d'un conte." },
              { label: "s'est = pronom + être", sentence: "Charlie s'est acheté une barre de chocolat." },
              { label: "c'est = cela est", sentence: "C'est Charlie qui a trouvé le dernier ticket d'or : c'est incroyable !" },
            ],
            tip: "Remplace « c'est » par « cela est » et « s'est » par « était » (avec le pronom) : « Charlie s'était acheté... ».",
            quickCheck: {
              question: "Complète : « ... bonbons sont délicieux ! »",
              options: ["Ces", "Ses", "C'est"],
              correctOption: "Ces",
            },
            activities: [
              {
                title: "ses ou ces ?",
                prompt: "Complète : « Monsieur Wonka fait visiter ... ateliers. »",
                options: ["ses", "ces", "c'est"],
                correctOption: "ses",
                explanation: "Les ateliers appartiennent à Monsieur Wonka : c'est un déterminant possessif, « ses ».",
              },
              {
                title: "c'est ou s'est ?",
                prompt: "Complète : « ... Charlie qui a trouvé le ticket d'or. »",
                options: ["C'est", "S'est", "Sais"],
                correctOption: "C'est",
                explanation: "On peut remplacer par « cela est » : « C'est Charlie qui a trouvé... ».",
              },
            ],
            exercises: [
              {
                question: "Dans « Charlie s'est acheté une barre de chocolat. », pourquoi écrit-on « s'est » ?",
                options: [
                  "C'est un pronom réfléchi + auxiliaire être au passé composé",
                  "C'est le verbe savoir",
                  "C'est un déterminant démonstratif",
                ],
                correctOption: "C'est un pronom réfléchi + auxiliaire être au passé composé",
                sentenceComplete: "« s'est acheté » est le passé composé du verbe pronominal « s'acheter ».",
                explanationSteps: [
                  "Le verbe « s'acheter » est un verbe pronominal : il a le pronom réfléchi « se ».",
                  "Au passé composé, il se conjugue avec l'auxiliaire être : « s'est acheté ».",
                ],
              },
            ],
          },
          {
            number: 11,
            slug: "cm2-ortho-27-quel-quels-quelle-quelles-qu-elle-qu-elles",
            title: "quel / quels / quelle / quelles / qu'elle / qu'elles",
            objective:
              "Distinguer le déterminant interrogatif ou exclamatif « quel » de « qu'elle(s) ».",
            rule: "« quel, quels, quelle, quelles » est un déterminant (adjectif) interrogatif ou exclamatif : il est placé devant un nom et s'accorde en genre et en nombre avec ce nom (Quel sera le résultat ? Quel miracle ! Elle sait bien quels médicaments elle doit prendre. Quels dégâts ! Quelle solution choisira-t-il ? Quelles sont vos couleurs préférées ? Quelles odeurs désagréables !). « qu'elle, qu'elles » est la forme contractée de « que + elle(s) » ou de « comme + elle(s) » (La grenouille pense qu'elle peut devenir aussi grosse que le bœuf : qu'elle est sotte et prétentieuse ! Ces sportives savent qu'elles doivent s'entraîner chaque jour : qu'elles sont volontaires !).",
            examples: [
              { label: "quel + nom masculin singulier", sentence: "Quel sera le résultat ? Quel miracle !" },
              { label: "quels + nom masculin pluriel", sentence: "Quels dégâts !" },
              { label: "quelle + nom féminin singulier", sentence: "Quelle solution choisira-t-il ?" },
              { label: "qu'elles", sentence: "Ces sportives savent qu'elles doivent s'entraîner chaque jour." },
              { label: "qu'elle", sentence: "La grenouille pense qu'elle peut devenir aussi grosse que le bœuf." },
            ],
            tip: "Si tu peux remplacer « qu'elle » par « qu'il » (pronom + verbe), écris « qu'elle » ; sinon, c'est le déterminant « quel » devant un nom.",
            quickCheck: {
              question: "Complète : « ... solution choisira-t-il ? »",
              options: ["Quelle", "Qu'elle", "Quels"],
              correctOption: "Quelle",
            },
            activities: [
              {
                title: "quel ou qu'elle ?",
                prompt: "Complète : « La grenouille pense ... peut devenir aussi grosse que le bœuf. »",
                options: ["qu'elle", "quelle", "quel"],
                correctOption: "qu'elle",
                explanation: "On peut remplacer par « qu'il peut devenir » : c'est « que + elle », donc « qu'elle ».",
              },
              {
                title: "quel ou quelle ?",
                prompt: "Complète : « ... sont vos couleurs préférées ? »",
                options: ["Quelles", "Qu'elle", "Quels"],
                correctOption: "Quelles",
                explanation: "« couleurs » est féminin pluriel : le déterminant s'accorde et s'écrit « quelles ».",
              },
            ],
            exercises: [
              {
                question: "Quelle phrase est correctement écrite ?",
                options: [
                  "Ces sportives savent qu'elles doivent s'entraîner chaque jour.",
                  "Ces sportives savent quelles doivent s'entraîner chaque jour.",
                  "Ces sportives savent quels doivent s'entraîner chaque jour.",
                ],
                correctOption: "Ces sportives savent qu'elles doivent s'entraîner chaque jour.",
                sentenceComplete: "« qu'elles doivent s'entraîner » : « qu' » est la conjonction suivie du pronom « elles ».",
                explanationSteps: [
                  "On peut remplacer par « qu'ils doivent s'entraîner ».",
                  "« qu' » est ici la conjonction « que » suivie du pronom « elles » : on écrit « qu'elles ».",
                ],
              },
            ],
          },
          {
            number: 12,
            slug: "cm2-ortho-28-tout-tous-toute-toutes",
            title: "tout / tous / toute / toutes",
            objective:
              "Distinguer le déterminant, le pronom et l'adverbe « tout » et ses formes accordées.",
            rule: "Déterminant : « tout » (m. sing.), « tous » (m. pl.), « toute » (f. sing.), « toutes » (f. pl.) s'accorde en genre et en nombre avec le nom (pendant tout le mois ; pendant tous les mois ; pendant toute la nuit ; pendant toutes les nuits). Pronom indéfini : « tout » (Tout est prêt ?) ; au pluriel « tous » et « toutes » (Le jardinier a planté dix arbustes : tous seront arrosés ce soir ; Le routier vérifie les palettes puis il les charge toutes). Adverbe : « tout » signifie vraiment, très, complètement ; il est invariable (Il est tout étonné ; Ils sont tout étonnés ; Elle est tout étonnée ; Elles sont tout étonnées). Exception : devant un adjectif féminin commençant par une consonne ou un h aspiré, « tout » s'accorde (Elle est toute mouillée ; Elles sont toutes mouillées). Remarques : dans les règlements, « Tout délit sera puni » (tout reste au singulier) ; locutions : tout à fait, tout à coup, tout à l'heure, à tout propos, à tout hasard, à tout prix, de tout temps, de tout cœur, tout de suite, en tout cas, tout compte fait.",
            examples: [
              { label: "Déterminant", sentence: "pendant tout le mois ; pendant tous les mois ; pendant toute la nuit ; pendant toutes les nuits" },
              { label: "Pronom indéfini", sentence: "Tout est prêt ?" },
              { label: "Pronom pluriel", sentence: "Le jardinier a planté dix arbustes : tous seront arrosés ce soir." },
              { label: "Adverbe invariable", sentence: "Il est tout étonné. Elle est tout étonnée." },
              { label: "Exception de l'adverbe", sentence: "Elle est toute mouillée. Elles sont toutes mouillées." },
            ],
            tip: "Devant un adjectif féminin qui commence par une consonne, l'adverbe « tout » s'accorde : elle est toute mouillée, elles sont toutes mouillées.",
            quickCheck: {
              question: "Complète : « ... les nuits sont froides. »",
              options: ["Toutes", "Tout", "Tous"],
              correctOption: "Toutes",
            },
            activities: [
              {
                title: "Adverbe ou déterminant ?",
                prompt: "Complète : « Il est ... étonné. »",
                options: ["tout", "tous", "toute"],
                correctOption: "tout",
                explanation: "« tout » signifie « complètement ». Devant l'adjectif masculin « étonné », l'adverbe est invariable.",
              },
              {
                title: "Accord de l'adverbe",
                prompt: "Complète : « Elle est ... mouillée. »",
                options: ["toute", "tout", "toutes"],
                correctOption: "toute",
                explanation: "Exception : devant un adjectif féminin commençant par une consonne, « tout » s'accorde : elle est toute mouillée.",
              },
            ],
            exercises: [
              {
                question: "Dans « Le jardinier a planté dix arbustes : tous seront arrosés ce soir. », quelle est la nature de « tous » ?",
                options: ["Un pronom indéfini", "Un déterminant", "Un adverbe"],
                correctOption: "Un pronom indéfini",
                sentenceComplete: "« tous » remplace le nom « arbustes » : c'est un pronom indéfini.",
                explanationSteps: [
                  "« tous » est placé devant le verbe « seront arrosés », sans nom juste derrière lui.",
                  "Il remplace « tous les arbustes » : c'est un pronom indéfini pluriel.",
                ],
              },
            ],
          },
          {
            number: 13,
            slug: "cm2-ortho-29-si-s-y-ci-scie",
            title: "si / s'y / -ci / scie",
            objective:
              "Distinguer les homophones « si », « s'y », « -ci / ci- » et « scie ».",
            rule: "« si » est un adverbe quand il signifie « tellement » (La mémoire d'Helen était si grande qu'elle apprit l'alphabet en quelques jours) ou « oui » (Ce roman ne t'a pas plu ? Si !). « si » est une conjonction dans « Si j'étais seule avec Helen, j'arriverais peut-être à la faire obéir », se dit Ann. « s'y » est un pronom réfléchi suivi du pronom « y » (Madame Keller prépare la maisonnette, puis Ann et Helen s'y installent). « -ci » et « ci- » sont des adverbes (Cette fois-ci, Helen avait compris ! ; Vous remplirez le questionnaire ci-joint). « scie » est un nom féminin (Le menuisier utilise des scies à bois) ou le verbe scier au présent (scie, scies, scient : L'ébéniste scie des fines pièces d'acajou).",
            examples: [
              { label: "si = tellement", sentence: "La mémoire d'Helen était si grande qu'elle apprit l'alphabet en quelques jours." },
              { label: "si = oui", sentence: "Ce roman ne t'a pas plu ? Si !" },
              { label: "si = conjonction", sentence: "Si j'étais seule avec Helen, j'arriverais peut-être à la faire obéir." },
              { label: "s'y = pronom + y", sentence: "Ann et Helen s'y installent." },
              { label: "-ci / ci-", sentence: "Cette fois-ci, Helen avait compris ! Vous remplirez le questionnaire ci-joint." },
              { label: "scie = nom ou verbe", sentence: "Le menuisier utilise des scies à bois. L'ébéniste scie des fines pièces d'acajou." },
            ],
            tip: "Remplace « s'y » par « s'à cet endroit » (ou un autre pronom comme « s'y » → « s'installent là ») ; « scie » est un nom si tu peux mettre « une » devant.",
            quickCheck: {
              question: "Complète : « Les enfants ... installent dans la maisonnette. »",
              options: ["s'y", "si", "scie"],
              correctOption: "s'y",
            },
            activities: [
              {
                title: "si ou s'y ?",
                prompt: "Complète : « Ann et Helen ... installent. »",
                options: ["s'y", "si", "scie"],
                correctOption: "s'y",
                explanation: "« s'y » = pronom réfléchi « se » + pronom « y » (dans la maisonnette) : elles s'y installent.",
              },
              {
                title: "scie ou si ?",
                prompt: "Complète : « Le menuisier utilise des ... à bois. »",
                options: ["scies", "si", "s'y"],
                correctOption: "scies",
                explanation: "On peut mettre « une » devant ce nom : « une scie ». Ici, il est au pluriel : des scies.",
              },
            ],
            exercises: [
              {
                question: "Dans « Cette fois-ci, Helen avait compris ! », quelle est la nature de « -ci » ?",
                options: ["Un adverbe", "Un nom féminin", "Un pronom réfléchi"],
                correctOption: "Un adverbe",
                sentenceComplete: "Dans « Cette fois-ci », « -ci » est un adverbe.",
                explanationSteps: [
                  "« -ci » s'ajoute au nom « fois » relié par un trait d'union.",
                  "Il sert à préciser le mot : c'est un adverbe.",
                ],
              },
            ],
          },
          {
            number: 14,
            slug: "cm2-ortho-30-sans-s-en-sens-sent-cent-sang",
            title: "sans / s'en / sens / sent / cent / sang",
            objective:
              "Distinguer les homophones « sans », « s'en », « sens », « sent », « cent » et « sang ».",
            rule: "« sans » est une préposition (Helen ne pouvait pas grandir sans communiquer). « s'en » est un pronom réfléchi suivi du pronom c.o.i. « en » (Au début, Helen n'aimait guère Ann et elle s'en méfiait). « sens » et « sent » sont le verbe sentir au présent : « sens » avec je ou tu (« Je sens que Helen sortira de sa nuit », se dit Ann) ; « sent » avec il ou elle (Helen sent le linge propre sur le porte-serviette). « cent(s) » est un déterminant adjectif numéral (Cet outil coûte deux cents euros). « sang » est un nom masculin (Le sang circule dans les veines et les artères).",
            examples: [
              { label: "sans = préposition", sentence: "Helen ne pouvait pas grandir sans communiquer." },
              { label: "s'en = pronom réfléchi + en", sentence: "Au début, Helen n'aimait guère Ann et elle s'en méfiait." },
              { label: "sens / sent = sentir", sentence: "Je sens que Helen sortira de sa nuit. Helen sent le linge propre." },
              { label: "cent(s) = numéral", sentence: "Cet outil coûte deux cents euros." },
              { label: "sang = nom masculin", sentence: "Le sang circule dans les veines et les artères." },
            ],
            tip: "Remplace « sans » par « sans » (préposition) ou par « ne...pas » pour « s'en » : « elle ne se méfiait pas d'elle ».",
            quickCheck: {
              question: "Complète : « Helen ne pouvait pas grandir ... communiquer. »",
              options: ["sans", "s'en", "sang"],
              correctOption: "sans",
            },
            activities: [
              {
                title: "sans ou s'en ?",
                prompt: "Complète : « Helen ne pouvait pas grandir ... communiquer. »",
                options: ["sans", "s'en", "cent"],
                correctOption: "sans",
                explanation: "« sans » est une préposition qui introduit l'infinitif « communiquer ».",
              },
              {
                title: "sens ou sent ?",
                prompt: "Complète : « Je ... que Helen sortira de sa nuit. »",
                options: ["sens", "sent", "sans"],
                correctOption: "sens",
                explanation: "Avec le sujet « je », le verbe sentir s'écrit « sens ».",
              },
            ],
            exercises: [
              {
                question: "Dans « Cet outil coûte deux cents euros. », quelle est la nature de « cents » ?",
                options: ["Un déterminant adjectif numéral", "Un nom masculin", "Le verbe sentir"],
                correctOption: "Un déterminant adjectif numéral",
                sentenceComplete: "« cents » est un déterminant adjectif numéral.",
                explanationSteps: [
                  "« cents » indique un nombre : il accompagne le nom « euros ».",
                  "Il prend un « s » car il est multiplié et placé à la fin du nombre (deux cents euros).",
                ],
              },
            ],
          },
          {
            number: 15,
            slug: "cm2-ortho-31-quand-ecrire-un-verbe-a-l-infinitif",
            title: "Quand écrire un verbe à l'infinitif ?",
            objective:
              "Reconnaître les cas où le verbe s'écrit à l'infinitif et utiliser l'astuce du verbe du 3e groupe.",
            rule: "On trouve les verbes à l'infinitif : derrière un verbe, conjugué ou à l'infinitif (mais jamais derrière les auxiliaires qui, eux, sont toujours suivis d'un participe passé) : Tu aimes réussir ; Vous avez révisé ; Vous avez pu réviser ; derrière une préposition (à, de, par, pour, sans) : pour progresser ; en sujet d'un verbe conjugué : Réviser est indispensable ; avec un sens impératif dans les recettes, les notices, les règles du jeu, etc. : placer les pions sur le plateau de jeu, lancer les dés. Astuce : pour être sûr que le verbe est à l'infinitif, on le remplace par un verbe du 3e groupe (dont l'infinitif ne pourra pas être confondu avec un participe passé ni avec un verbe conjugué avec vous).",
            examples: [
              { label: "Derrière un verbe", sentence: "Tu aimes réussir." },
              { label: "Derrière une préposition", sentence: "Réviser est indispensable pour progresser." },
              { label: "Comme sujet", sentence: "Réviser est indispensable." },
              { label: "Sens impératif", sentence: "Placer les pions sur le plateau de jeu, lancer les dés." },
              { label: "Attention aux auxiliaires", sentence: "Vous avez révisé. → participe passé ; Vous avez pu réviser. → infinitif après « pu »." },
            ],
            tip: "Remplace le verbe par un verbe du 3e groupe (prendre, venir...) : si tu peux dire « prendre », c'est un infinitif.",
            quickCheck: {
              question: "Dans « Tu aimes réussir. », le verbe « réussir » est à :",
              options: ["L'infinitif", "L'impératif", "Le participe passé"],
              correctOption: "L'infinitif",
            },
            activities: [
              {
                title: "Infinitif ou participe passé ?",
                prompt: "Complète : « Vous avez ... votre leçon. » (réviser)",
                options: ["révisé", "réviser", "révisés"],
                correctOption: "révisé",
                explanation: "Derrière l'auxiliaire « avez », le verbe est au participe passé : « révisé ».",
              },
              {
                title: "Infinitif ou participe passé ?",
                prompt: "Complète : « Vous avez pu ... votre leçon. » (réviser)",
                options: ["réviser", "révisé", "révisés"],
                correctOption: "réviser",
                explanation: "Derrière le verbe conjugué « avez pu », le verbe est à l'infinitif : « réviser ».",
              },
            ],
            exercises: [
              {
                question: "Dans « Réviser est indispensable pour progresser. », combien y a-t-il de verbes à l'infinitif ?",
                options: ["Deux", "Un", "Trois"],
                correctOption: "Deux",
                sentenceComplete: "« Réviser » et « progresser » sont deux verbes à l'infinitif.",
                explanationSteps: [
                  "« Réviser » est sujet du verbe conjugué « est » : il est à l'infinitif.",
                  "« progresser » est placé derrière la préposition « pour » : il est aussi à l'infinitif.",
                ],
              },
            ],
          },
          {
            number: 16,
            slug: "cm2-ortho-32-verbe-conjugue-ou-nom-au-masculin",
            title: "Verbe conjugué ou nom masculin ?",
            objective:
              "Distinguer un verbe conjugué d'un nom masculin qui se prononcent de la même façon.",
            rule: "Certains verbes conjugués et certains noms masculins se prononcent de la même façon. Le verbe est un mot qui se conjugue : il se termine souvent par –e, –es, –e ou –t (il accueille, il appelle, il appuie...). Le nom masculin, lui, ne se conjugue pas : il est souvent accompagné d'un déterminant (un accueil, un appel, un appui, le conseil, le travail...). Pour les distinguer, on regarde si le mot se transforme ou s'il est précédé d'un déterminant. Attention à quelques couples où l'orthographe est proche : il incendie / un incendie ; il murmure / le murmure ; il parcourt / un parcours ; il salue / un salut.",
            examples: [
              { label: "Verbe et nom", sentence: "il accueille / un accueil ; il appelle / un appel ; il appuie / un appui" },
              { label: "Verbe et nom", sentence: "il balaie / un balai ; il calcule / un calcul ; il conseille / le conseil" },
              { label: "Verbe et nom", sentence: "il décore / un décor ; il défie / un défi ; il emploie / un emploi" },
              { label: "Verbe et nom", sentence: "il gèle / le gel ; il oublie / un oubli ; il réveille / un réveil" },
              { label: "Verbe et nom", sentence: "il incendie / un incendie ; il murmure / le murmure ; il parcourt / un parcours ; il salue / un salut" },
            ],
            tip: "Remplace le mot par un autre verbe (il accueillait) ou mets un déterminant devant (un accueil) : tu sauras si c'est un verbe ou un nom.",
            quickCheck: {
              question: "Dans « Il appelle son ami. », le mot « appelle » est :",
              options: ["Un verbe conjugué", "Un nom masculin", "Un adjectif"],
              correctOption: "Un verbe conjugué",
            },
            activities: [
              {
                title: "Verbe ou nom ?",
                prompt: "Complète : « Il ... son chien. » (appeler)",
                options: ["appelle", "appel", "appels"],
                correctOption: "appelle",
                explanation: "Le mot est le verbe « appeler » conjugué à la 3e personne du singulier : il appelle.",
              },
              {
                title: "Verbe ou nom ?",
                prompt: "Complète : « Il a lancé un ... à l'aide. » (appel)",
                options: ["appel", "appelle", "appelles"],
                correctOption: "appel",
                explanation: "Le mot est précédé du déterminant « un » : c'est le nom masculin « appel ».",
              },
            ],
            exercises: [
              {
                question: "Dans « Le gel a détruit les fleurs. », quelle est la nature du mot « gel » ?",
                options: ["Un nom masculin", "Un verbe conjugué", "Un adjectif"],
                correctOption: "Un nom masculin",
                sentenceComplete: "« Le gel » est précédé du déterminant « le » : c'est un nom masculin.",
                explanationSteps: [
                  "Le mot est précédé du déterminant « le ».",
                  "Il désigne le froid qui gèle : c'est le nom masculin « gel ».",
                ],
              },
            ],
          },
          {
            number: 17,
            slug: "cm2-ortho-33-accord-du-participe-passe-avec-le-cod",
            title: "Accord du participe passé avec le c.o.d.",
            objective:
              "Savoir accorder le participe passé employé avec avoir quand le c.o.d. est placé devant le verbe.",
            rule: "Rappel : le participe passé employé avec l'auxiliaire avoir ne s'accorde pas en genre et en nombre avec le sujet du verbe (Marcel a attrapé des sauterelles). En revanche, le participe passé employé avec l'auxiliaire avoir s'accorde en genre et en nombre avec le c.o.d. quand ce c.o.d. est placé devant le verbe : Il les a attrapées ! ; Les a-t-il attrapées ? ; Quels insectes a-t-il attrapés ? ; La sauterelle qu'il a attrapée est verte.",
            examples: [
              { label: "C.o.d. derrière : pas d'accord", sentence: "Marcel a attrapé des sauterelles." },
              { label: "C.o.d. devant : accord", sentence: "Il les a attrapées !" },
              { label: "C.o.d. devant dans une question", sentence: "Les a-t-il attrapées ? Quels insectes a-t-il attrapés ?" },
              { label: "C.o.d. devant avec « que »", sentence: "La sauterelle qu'il a attrapée est verte." },
            ],
            tip: "Cherche le c.o.d. : s'il est devant le verbe (le, la, les, que, quel...), le participe s'accorde avec lui ; s'il est derrière ou absent, il ne s'accorde pas.",
            quickCheck: {
              question: "Complète : « Il les a ... ! » (attraper)",
              options: ["attrapées", "attrapé", "attrapés"],
              correctOption: "attrapées",
            },
            activities: [
              {
                title: "Accorder ou pas ?",
                prompt: "Complète : « Marcel a ... des sauterelles. » (attraper)",
                options: ["attrapé", "attrapées", "attrapés"],
                correctOption: "attrapé",
                explanation: "Le c.o.d. « des sauterelles » est placé derrière le verbe : le participe ne s'accorde pas.",
              },
              {
                title: "Accorder avec le c.o.d.",
                prompt: "Complète : « Il les a ... ! » (attraper)",
                options: ["attrapées", "attrapé", "attrapés"],
                correctOption: "attrapées",
                explanation: "Le c.o.d. « les » (les sauterelles, féminin pluriel) est placé devant : le participe s'accorde en genre et en nombre.",
              },
            ],
            exercises: [
              {
                question: "Complète : « La sauterelle qu'il a ... est verte. » (attraper)",
                options: ["attrapée", "attrapé", "attrapés"],
                correctOption: "attrapée",
                sentenceComplete: "La sauterelle qu'il a attrapée est verte.",
                explanationSteps: [
                  "Le c.o.d. est « qu' », pronom relatif qui remplace « la sauterelle » (féminin singulier).",
                  "Ce c.o.d. est placé devant le verbe : le participe s'accorde au féminin singulier, « attrapée ».",
                ],
              },
            ],
          },
          {
            number: 18,
            slug: "cm2-ortho-34-accord-du-participe-passe-tableau-recapitulatif",
            title: "Accord du participe passé : tableau récapitulatif",
            objective:
              "Récapituler les règles d'accord du participe passé avec les auxiliaires avoir et être.",
            rule: "Auxiliaire avoir : on cherche le c.o.d. Si le c.o.d. est placé derrière le verbe ou bien s'il n'y a pas de c.o.d., le participe passé ne s'accorde ni avec le sujet ni avec le c.o.d. (Myeko avait aidé ses parents pendant les vacances ; Elle avait jardiné avec son père). Si le c.o.d. est placé devant le verbe, le participe passé s'accorde en genre et en nombre avec le c.o.d. (Myeko a ramassé trois tiges de bambou puis elle les a placées dans un vase ; Myeko suivait bien les conseils qu'elle avait reçus ; Quelle histoire a-t-elle racontée à ses camarades ?). Auxiliaire être : le participe passé s'accorde en genre et en nombre avec le sujet du verbe (La pochette s'est déchirée ! ; Les pièces sont tombées dans le caniveau !). Les exceptions pour certains verbes pronominaux seront vues au collège.",
            examples: [
              { label: "Avoir, pas de c.o.d. devant", sentence: "Elle avait jardiné avec son père." },
              { label: "Avoir, c.o.d. derrière", sentence: "Myeko avait aidé ses parents pendant les vacances." },
              { label: "Avoir, c.o.d. devant", sentence: "Myeko a ramassé trois tiges de bambou puis elle les a placées dans un vase." },
              { label: "Avoir, c.o.d. devant avec « que »", sentence: "Myeko suivait bien les conseils qu'elle avait reçus." },
              { label: "Être : accord avec le sujet", sentence: "La pochette s'est déchirée ! Les pièces sont tombées dans le caniveau !" },
            ],
            tip: "Avec être, le participe passé s'accorde toujours avec le sujet ; avec avoir, il ne s'accorde qu'avec un c.o.d. placé devant.",
            quickCheck: {
              question: "Avec l'auxiliaire être, avec quel mot le participe passé s'accorde-t-il ?",
              options: ["Avec le sujet du verbe", "Avec le c.o.d.", "Il ne s'accorde jamais"],
              correctOption: "Avec le sujet du verbe",
            },
            activities: [
              {
                title: "Accorder avec être",
                prompt: "Complète : « Les pièces sont ... dans le caniveau ! » (tomber)",
                options: ["tombées", "tombé", "tombés"],
                correctOption: "tombées",
                explanation: "Avec l'auxiliaire être, le participe passé s'accorde avec le sujet « les pièces » (féminin pluriel) : tombées.",
              },
              {
                title: "Accorder avec avoir",
                prompt: "Complète : « Elle les a ... dans un vase. » (placer)",
                options: ["placées", "placé", "placés"],
                correctOption: "placées",
                explanation: "Le c.o.d. « les » (les tiges, féminin pluriel) est placé devant le verbe : le participe s'accorde, « placées ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « Quelle histoire a-t-elle ... à ses camarades ? » (raconter)",
                options: ["racontée", "raconté", "racontés"],
                correctOption: "racontée",
                sentenceComplete: "Quelle histoire a-t-elle racontée à ses camarades ?",
                explanationSteps: [
                  "Le c.o.d. est « quelle histoire », placé devant le verbe.",
                  "Il est féminin singulier : le participe passé s'accorde et s'écrit « racontée ».",
                ],
              },
            ],
          },
          {
            number: 19,
            slug: "cm2-ortho-35-accord-des-adjectifs-avec-plusieurs-noms",
            title: "Accord des adjectifs avec plusieurs noms",
            objective:
              "Accorder un adjectif qui se rapporte à plusieurs noms en genre et en nombre.",
            rule: "Quand un adjectif se rapporte à plusieurs noms, il est toujours au pluriel. Pour le genre, on doit accorder cet adjectif selon les règles suivantes : si un des noms est au masculin, l'adjectif est au masculin pluriel ; si tous les noms sont au féminin, l'adjectif est au féminin pluriel. Remarque : si l'adjectif est un adjectif de couleur, il faut respecter les règles d'accord des adjectifs de couleur.",
            examples: [
              { label: "Deux noms masculins", sentence: "un anorak et un pantalon neufs" },
              { label: "Un nom masculin et un nom féminin", sentence: "un bonnet et une écharpe originaux" },
              { label: "Deux noms féminins", sentence: "une veste et une robe élégantes" },
              { label: "Avec un adjectif de couleur", sentence: "une ceinture et un sac noirs ; un bracelet et un collier turquoise" },
              { label: "Couleur composée", sentence: "un cahier et une pochette rouge foncé" },
            ],
            tip: "Pluriel obligatoire ; masculin dès qu'un seul nom est masculin ; féminin seulement si tous les noms sont féminins.",
            quickCheck: {
              question: "Complète : « une veste et une robe ... » (élégant)",
              options: ["élégantes", "élégants", "élégante"],
              correctOption: "élégantes",
            },
            activities: [
              {
                title: "Accorder l'adjectif",
                prompt: "Complète : « un bonnet et une écharpe ... » (original)",
                options: ["originaux", "originales", "original"],
                correctOption: "originaux",
                explanation: "L'un des noms est masculin (« un bonnet ») : l'adjectif se met au masculin pluriel, « originaux ».",
              },
              {
                title: "Accorder l'adjectif",
                prompt: "Complète : « une veste et une robe ... » (élégant)",
                options: ["élégantes", "élégants", "élégante"],
                correctOption: "élégantes",
                explanation: "Tous les noms sont féminins : l'adjectif se met au féminin pluriel, « élégantes ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « une ceinture et un sac ... » (noir)",
                options: ["noirs", "noires", "noir"],
                correctOption: "noirs",
                sentenceComplete: "Une ceinture et un sac noirs : l'adjectif est au masculin pluriel.",
                explanationSteps: [
                  "L'adjectif se rapporte à plusieurs noms : il est toujours au pluriel.",
                  "L'un des noms, « un sac », est masculin : l'adjectif s'accorde au masculin pluriel, « noirs ».",
                ],
              },
            ],
          },
          {
            number: 20,
            slug: "cm2-ortho-36-accord-des-noms-sans-determinant",
            title: "Accord des noms sans déterminant",
            objective:
              "Savoir écrire au singulier ou au pluriel un nom employé sans déterminant selon le sens.",
            rule: "Un nom peut être employé sans déterminant, notamment après une préposition (de, en, sans, etc.). C'est le sens de la phrase qui permet de savoir si ce nom doit s'écrire au singulier ou au pluriel : une assiette de pâtes = une assiette qui contient des pâtes ; une assiette en porcelaine = une assiette faite avec de la porcelaine ; un bol de lait = un bol qui contient du lait ; un bol de céréales = un bol qui contient des céréales ; un véhicule sans moteur ; un arbre sans feuilles.",
            examples: [
              { label: "Nom au pluriel", sentence: "une assiette de pâtes (une assiette qui contient des pâtes)" },
              { label: "Nom au singulier", sentence: "une assiette en porcelaine (une assiette faite avec de la porcelaine)" },
              { label: "Sens du nom", sentence: "un bol de lait (du lait) ; un bol de céréales (des céréales)" },
              { label: "Nom sans déterminant", sentence: "un véhicule sans moteur ; un arbre sans feuilles" },
            ],
            tip: "Sans déterminant, écoute le sens : compte-t-on plusieurs éléments (des pâtes, des céréales, des feuilles) ou désigne-t-on une matière (de la porcelaine, du lait) ?",
            quickCheck: {
              question: "Complète : « une assiette en ... » (matière)",
              options: ["porcelaine", "porcelaines", "porcelain"],
              correctOption: "porcelaine",
            },
            activities: [
              {
                title: "Singulier ou pluriel ?",
                prompt: "Complète : « un bol de ... » (liquide blanc)",
                options: ["lait", "laits", "laites"],
                correctOption: "lait",
                explanation: "Le bol contient du lait : une matière, donc le nom reste au singulier.",
              },
              {
                title: "Singulier ou pluriel ?",
                prompt: "Complète : « un bol de ... » (plusieurs grains)",
                options: ["céréales", "céréale", "céréal"],
                correctOption: "céréales",
                explanation: "Le bol contient des céréales : plusieurs grains, donc le nom est au pluriel.",
              },
            ],
            exercises: [
              {
                question: "Complète : « un arbre sans ... » (plusieurs feuilles)",
                options: ["feuilles", "feuille", "feuillent"],
                correctOption: "feuilles",
                sentenceComplete: "Un arbre sans feuilles : il a perdu toutes ses feuilles.",
                explanationSteps: [
                  "Le nom est employé sans déterminant après la préposition « sans ».",
                  "Le sens indique qu'il n'y a plus plusieurs feuilles : le nom s'écrit au pluriel, « feuilles ».",
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. CONJUGAISON — 3 chapitres, 16 leçons (Manuel CM2 pp. 80–112)
  // =========================================================================
  {
    slug: "conjugaison",
    name: "Conjugaison",
    description: "Conjugue les verbes aux temps et aux modes du CM2.",
    accentColor: "#BE185D",
    softBgColor: "#FFF2F7",
    imageAsset: "assets/images/subjects/conjugation.png",
    position: 3,
    chapters: [
      {
        number: 1,
        title: "Les bases du verbe",
        description:
          "La conjugaison, les groupes de verbes, les temps et les modes du verbe.",
        lessons: [
          {
            number: 1,
            slug: "cm2-conj-01-qu-est-ce-que-la-conjugaison",
            title: "Qu'est-ce que la conjugaison ?",
            objective:
              "Comprendre à quoi sert la conjugaison, retrouver l'infinitif d'un verbe et le classer dans son groupe.",
            rule: "La conjugaison sert à modifier les verbes selon leur personne de conjugaison, leur mode et leur temps. Les verbes se transforment selon la personne : tu bricoles, vous bricolez, ils bricolent ; et selon le temps : aujourd'hui, je dessine ; hier, je dessinais ; demain, je dessinerai. Pour conjuguer un verbe, je dois : 1) retrouver son infinitif grâce à la formule « il faut… » (elle buvait → « il faut boire » : c'est le verbe boire) ; un infinitif se termine par -er, -ir ou -re ; 2) classer le verbe selon son groupe : infinitif en -er → 1er groupe ; infinitif en -ir qui forme « nous -issons » au présent → 2e groupe ; infinitif en -ir (mais ne formant pas « nous -issons ») ou en -re → 3e groupe ; les verbes être, avoir, aller et faire ont une conjugaison particulière ; 3) pour les 1er et 2e groupes, prendre le radical (la partie du verbe sans -er ou -ir) et accoler la terminaison qui correspond au temps, au mode et à la personne (tu colories : colori + es). Pour les verbes du 3e groupe, on utilise les tableaux modèles. Pour trouver la personne de conjugaison, on remplace le groupe-sujet par un pronom personnel il(s) ou elle(s).",
            examples: [
              { label: "Selon la personne", sentence: "tu bricoles, vous bricolez, ils bricolent" },
              { label: "Selon le temps", sentence: "Aujourd'hui, je dessine. Hier, je dessinais. Demain, je dessinerai." },
              { label: "Retrouver l'infinitif", sentence: "Elle buvait → il faut boire : c'est le verbe boire." },
              { label: "Radical et terminaison", sentence: "tu colories : radical colori- + terminaison -es" },
              { label: "Personne de conjugaison", sentence: "Les élèves chantent → ils chantent : 3e personne du pluriel." },
            ],
            tip: "Pour retrouver l'infinitif d'un verbe conjugué, mets-le après « il faut » : elle partait → il faut partir.",
            quickCheck: {
              question: "Comment retrouve-t-on l'infinitif d'un verbe conjugué ?",
              options: ["En le mettant après « il faut »", "En ajoutant un -s", "En le mettant au pluriel"],
              correctOption: "En le mettant après « il faut »",
            },
            songTitle: "Le verbe qui se transforme",
            songLyrics:
              "Un verbe se transforme, il change de look,\nSelon la personne et selon le temps.\n« Il faut… » me souffle son infinitif,\nEt son groupe devient tout évident.\nRadical devant, terminaison derrière,\nLe verbe conjugué éclaire la phrase entière !",
            activities: [
              {
                title: "Le groupe du verbe",
                prompt: "À quel groupe appartient le verbe « grandir » (nous grandissons) ?",
                options: ["2e groupe", "1er groupe", "3e groupe"],
                correctOption: "2e groupe",
                explanation: "Infinitif en -ir et « nous grandissons » au présent : grandir est un verbe du 2e groupe.",
              },
              {
                title: "Radical et terminaison",
                prompt: "Dans « tu colories », quel est le radical du verbe ?",
                options: ["colori", "colorie", "es"],
                correctOption: "colori",
                explanation: "On enlève la terminaison -es : le radical est colori-, auquel on ajoute la terminaison.",
              },
            ],
            exercises: [
              {
                question: "À quel groupe appartient le verbe « prendre » ?",
                options: ["3e groupe", "1er groupe", "2e groupe"],
                correctOption: "3e groupe",
                sentenceComplete: "Le verbe prendre se termine par -re : il fait partie du 3e groupe.",
                explanationSteps: [
                  "L'infinitif prendre se termine par -re (et non par -er ou -ir).",
                  "Les verbes en -re appartiennent au 3e groupe.",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm2-conj-02-les-temps-et-les-modes-des-verbes",
            title: "Les temps et les modes des verbes",
            objective:
              "Distinguer les modes non conjugués et conjugués, et reconnaître les temps simples et les temps composés.",
            rule: "Le verbe est employé avec différents modes selon les phrases. Les modes non conjugués sont : l'infinitif (avoir, être, venir, prendre, offrir), le participe présent (ayant, étant, venant, prenant, offrant) et le participe passé (eu, été, venu, pris, offert). Les modes conjugués sont : l'indicatif, l'impératif, le subjonctif et le conditionnel. À l'indicatif, les temps simples sont le présent, l'imparfait, le futur et le passé simple ; les temps composés (avec un auxiliaire) sont le passé composé, le plus-que-parfait, le futur antérieur et le passé antérieur. Quand les verbes avoir et être sont utilisés pour construire les temps composés, on les appelle des auxiliaires.",
            examples: [
              { label: "Modes non conjugués", sentence: "Infinitif : prendre ; participe présent : prenant ; participe passé : pris" },
              { label: "Modes conjugués", sentence: "Indicatif, impératif, subjonctif, conditionnel" },
              { label: "Temps simples", sentence: "Présent, imparfait, futur, passé simple" },
              { label: "Temps composés", sentence: "Passé composé : j'ai pris ; plus-que-parfait : j'avais pris ; futur antérieur : j'aurai pris ; passé antérieur : j'eus pris" },
            ],
            tip: "Un temps simple s'écrit en un seul mot ; un temps composé s'écrit avec l'auxiliaire avoir ou être + le participe passé.",
            quickCheck: {
              question: "Quel est le seul mode non conjugué dans cette liste ?",
              options: ["L'infinitif", "L'indicatif", "Le subjonctif"],
              correctOption: "L'infinitif",
            },
            activities: [
              {
                title: "Simple ou composé ?",
                prompt: "Comment appelle-t-on le temps composé formé de l'auxiliaire avoir à l'imparfait et du participe passé ?",
                options: ["Le plus-que-parfait", "Le passé composé", "Le futur antérieur"],
                correctOption: "Le plus-que-parfait",
                explanation: "Auxiliaire à l'imparfait + participe passé : c'est le plus-que-parfait (j'avais pris).",
              },
              {
                title: "Le bon mode",
                prompt: "Dans « Je veux que tu sois prêt », à quel mode est conjugué le verbe être ?",
                options: ["Subjonctif", "Indicatif", "Impératif"],
                correctOption: "Subjonctif",
                explanation: "Après « que » exprimant un souhait, le verbe être est au subjonctif présent : que tu sois.",
              },
            ],
            exercises: [
              {
                question: "Avec quels verbes construit-on les temps composés ?",
                options: ["Avoir et être", "Aller et faire", "Aimer et chanter"],
                correctOption: "Avoir et être",
                sentenceComplete: "Les temps composés utilisent les auxiliaires avoir et être.",
                explanationSteps: [
                  "Un temps composé est formé d'un auxiliaire et d'un participe passé.",
                  "Les seuls auxiliaires de conjugaison sont avoir et être.",
                ],
              },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Les temps de l'indicatif",
        description:
          "Le présent, le passé composé, l'imparfait, le plus-que-parfait, le passé simple, le passé antérieur, le futur et le futur antérieur.",
        lessons: [
          {
            number: 1,
            slug: "cm2-conj-03-le-present",
            title: "Le présent",
            objective:
              "Reconnaître les emplois du présent et conjuguer les verbes des trois groupes au présent.",
            rule: "Le présent est un temps de conjugaison utilisé pour exprimer des actions ou des faits avec différentes nuances : une action immédiate (Nous entourons les adverbes en vert), une vérité générale (En été, les jours sont plus longs qu'en hiver), une habitude (Chaque matin, je me lève à sept heures), un récit (Alice s'approche du terrier et tombe dans un souterrain !). Terminaisons : 1er groupe (chanter) : -e, -es, -e, -ons, -ez, -ent ; 2e groupe (grandir) : -is, -is, -it, -issons, -issez, -issent. Points d'attention du 1er groupe : verbes en -cer (placer : nous plaçons), en -ger (plonger : nous plongeons), en -yer (payer : je paie, nous payons), en -eter/-eler (acheter : j'achète ; jeter : je jette ; appeler : j'appelle). 3e groupe : pouvoir (je peux, nous pouvons), vouloir (je veux, nous voulons), valoir (je vaux, nous valons) ; verbes en -mettre (je mets, nous mettons), en -battre (je bats, nous battons), en -vêtir (je vêts, nous vêtons) ; verbes en -dre sauf -aindre, -eindre, -oindre, -soudre (je vends, nous vendons, ils vendent) ; les autres verbes et ceux en -aindre, -eindre, -oindre, -soudre prennent -s, -s, -t, -ons, -ez, -ent. Irrégularités : -crire (j'écris, nous écrivons), -prendre (je prends, nous prenons, ils prennent), -tenir/-venir (je tiens, nous venons, ils viennent), -cevoir (je reçois, nous recevons), dire/redire (vous dites), boire (nous buvons, vous buvez), savoir (je sais, tu sais, il sait), devoir (je dois, ils doivent), -coudre (nous cousons), -plaire (nous plaisons), -lire (nous lisons), -clure (nous cluons), -mouvoir (je meus), croire et -fuir/-voir/-traire (nous croyons, fuyons, voyons, trayons), -aindre/-eindre/-oindre (nous -aignons, -eignons, -oignons), -soudre (nous -solvons), -quérir (je -quiers, nous -quérons), -aître/-oître (je -aîs, nous -aissons).",
            examples: [
              { label: "Action immédiate", sentence: "Nous entourons les adverbes en vert." },
              { label: "Vérité générale", sentence: "En été, les jours sont plus longs qu'en hiver." },
              { label: "Habitude", sentence: "Chaque matin, je me lève à sept heures." },
              { label: "Récit", sentence: "Alice s'approche du terrier et tombe dans un souterrain !" },
              { label: "Verbes en -cer et -ger", sentence: "nous plaçons ; nous plongeons" },
              { label: "Verbes irréguliers", sentence: "vous dites ; je meus ; nous croyons" },
            ],
            tip: "Aux verbes en -cer, le c devient ç devant a et o (nous plaçons) ; aux verbes en -ger, on ajoute un e devant a et o (nous plongeons).",
            quickCheck: {
              question: "Quelle terminaison prend un verbe du 1er groupe avec « nous » au présent ?",
              options: ["-ons", "-ez", "-ent"],
              correctOption: "-ons",
            },
            activities: [
              {
                title: "Verbe en -cer",
                prompt: "Complète : « Nous ... les tables. » (placer)",
                options: ["plaçons", "placons", "placeons"],
                correctOption: "plaçons",
                explanation: "Verbe en -cer à la 1re personne du pluriel : le c devient ç devant o, « nous plaçons ».",
              },
              {
                title: "Verbe irrégulier",
                prompt: "Complète : « Vous ... la vérité. » (dire)",
                options: ["dites", "disez", "ditez"],
                correctOption: "dites",
                explanation: "Le verbe dire fait « vous dites » au présent de l'indicatif.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Ils ... leurs devoirs. » (devoir)",
                options: ["doivent", "doive", "devont"],
                correctOption: "doivent",
                sentenceComplete: "Ils doivent terminer leurs devoirs avant de sortir.",
                explanationSteps: [
                  "Le verbe devoir est irrégulier au présent : je dois, tu dois, il doit.",
                  "Avec « ils », il prend la terminaison -ent : « doivent ».",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm2-conj-04-le-passe-compose",
            title: "Le passé composé",
            objective:
              "Conjuguer les verbes au passé composé avec l'auxiliaire avoir et connaître les terminaisons du participe passé.",
            rule: "Le passé composé est un temps de conjugaison qui exprime une action complètement achevée. Le verbe au passé composé est composé de deux parties : l'auxiliaire (avoir ou être) conjugué au présent et le participe passé du verbe. Accord du participe passé : employé avec l'auxiliaire avoir, il ne s'accorde pas en genre et en nombre avec le sujet du verbe (Tout l'été, la fourmi a entassé les provisions tandis que la cigale a dansé) ; employé avec l'auxiliaire être, il s'accorde en genre et en nombre avec le sujet. Les participes passés se terminent notamment par -i (dormi, parti, ri), -is (acquis, appris, mis, pris), -it (conduit, construit, dit), -u (bu, perdu, venu), -int (joint, teint), -ert (offert, ouvert, souffert).",
            examples: [
              { label: "Avec avoir", sentence: "Tout l'été, la fourmi a entassé les provisions tandis que la cigale a dansé." },
              { label: "Verbe avoir", sentence: "j'ai eu, tu as eu, il a eu, nous avons eu, vous avez eu, ils ont eu" },
              { label: "Verbe faire", sentence: "j'ai fait, tu as fait, il a fait, nous avons fait, vous avez fait, ils ont fait" },
              { label: "Participe passé en -is", sentence: "appris, pris, mis, assis" },
              { label: "Participe passé en -ert", sentence: "offert, ouvert, souffert" },
            ],
            tip: "Le participe passé des verbes du 1er groupe se termine toujours par -é (chanté) : il ne s'accorde jamais avec le sujet quand l'auxiliaire est avoir.",
            quickCheck: {
              question: "Comment se conjugue un verbe au passé composé ?",
              options: [
                "Auxiliaire au présent + participe passé",
                "Radical + terminaison",
                "Auxiliaire à l'imparfait + infinitif",
              ],
              correctOption: "Auxiliaire au présent + participe passé",
            },
            activities: [
              {
                title: "Accord avec avoir",
                prompt: "Complète : « La fourmi a ... des provisions. » (entasser)",
                options: ["entassé", "entassée", "entassés"],
                correctOption: "entassé",
                explanation: "Avec l'auxiliaire avoir, le participe passé ne s'accorde pas avec le sujet.",
              },
              {
                title: "Participe passé",
                prompt: "Quel est le participe passé du verbe « prendre » ?",
                options: ["pris", "prendu", "prené"],
                correctOption: "pris",
                explanation: "Le participe passé de prendre est « pris » : j'ai pris, il a pris.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Nous ... terminé notre travail. » (auxiliaire avoir au présent)",
                options: ["avons", "sommes", "avez"],
                correctOption: "avons",
                sentenceComplete: "Nous avons terminé notre travail.",
                explanationSteps: [
                  "Le verbe terminer se conjugue avec l'auxiliaire avoir.",
                  "Avec « nous », l'auxiliaire avoir au présent s'écrit « avons ».",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm2-conj-05-le-passe-compose-avec-l-auxiliaire-etre",
            title: "Le passé composé avec l'auxiliaire être",
            objective:
              "Conjuguer au passé composé les verbes qui se conjuguent avec l'auxiliaire être et accorder leur participe passé avec le sujet.",
            rule: "Certains verbes se conjuguent au passé composé avec l'auxiliaire être (aller, venir, arriver, partir, tomber, entrer, sortir, rester, naître, mourir, retourner, monter, descendre...). Avec l'auxiliaire être, le participe passé s'accorde en genre et en nombre avec le sujet du verbe. Rappel : avec l'auxiliaire avoir, le participe passé ne s'accorde jamais avec le sujet du verbe.",
            examples: [
              { label: "Sujet masculin singulier", sentence: "Il est parti." },
              { label: "Sujet féminin singulier", sentence: "Elle est partie." },
              { label: "Sujet masculin pluriel", sentence: "Ils sont partis." },
              { label: "Sujet féminin pluriel", sentence: "Elles sont parties." },
              { label: "Auxiliaire être au présent", sentence: "je suis, tu es, il est, nous sommes, vous êtes, ils sont" },
              { label: "Accord du participe", sentence: "Ma sœur est arrivée ; mes cousins sont arrivés." },
            ],
            tip: "Avec être, le participe passé se comporte comme un adjectif : il s'accorde toujours avec le sujet.",
            quickCheck: {
              question: "Complète : « Elles sont ... tôt ce matin. » (partir)",
              options: ["parties", "partis", "parti"],
              correctOption: "parties",
            },
            activities: [
              {
                title: "Accorder avec être",
                prompt: "Complète : « Ma sœur est ... dans le jardin. » (entrer)",
                options: ["entrée", "entré", "entrés"],
                correctOption: "entrée",
                explanation: "Avec être, le participe passé s'accorde avec le sujet féminin singulier « ma sœur » : entrée.",
              },
              {
                title: "Choisir l'auxiliaire",
                prompt: "Avec quel auxiliaire se conjugue le verbe « tomber » au passé composé ?",
                options: ["Être", "Avoir", "Aucun des deux"],
                correctOption: "Être",
                explanation: "Le verbe tomber se conjugue avec être : elle est tombée, les feuilles sont tombées.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Les feuilles ... tombées. » (auxiliaire être au présent)",
                options: ["sont", "ont", "est"],
                correctOption: "sont",
                sentenceComplete: "Les feuilles sont tombées.",
                explanationSteps: [
                  "Le verbe tomber se conjugue avec l'auxiliaire être.",
                  "Avec « les feuilles » (féminin pluriel), on écrit « sont » et le participe s'accorde : tombées.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm2-conj-06-l-imparfait",
            title: "L'imparfait",
            objective:
              "Connaître la valeur de l'imparfait et conjuguer les verbes des trois groupes, en particulier les verbes irréguliers.",
            rule: "L'imparfait est un temps simple (= sans auxiliaire) de l'indicatif qui exprime une action passée. L'imparfait exprime des actions ou des états qui ont duré dans le passé ou qui se sont répétés plusieurs fois (Jusqu'au XIXe siècle, les véhicules n'avaient pas de moteur ; on utilisait la force du cheval). Les terminaisons sont -ais, -ais, -ait, -ions, -iez, -aient. Points d'attention du 1er groupe : verbes en -cer (je lançais), en -ger (je plongeais), en -ier (nous pliions), en -yer (nous payions), en -iller (nous travaillions), en -gner (nous gagnions). Pour les verbes du 3e groupe, on prend comme radical celui du « nous » du présent (boire → nous buvons → je buvais). Points d'attention du 3e groupe : verbes avec un -y- au présent (nous voyions, vous trayiez), avec -i- (-rire : nous souriions), avec -ill- (-cueillir, -saillir : nous cueillions), avec -gn- (-indre : nous craignions).",
            examples: [
              { label: "Action passée durable", sentence: "Jusqu'au XIXe siècle, les véhicules n'avaient pas de moteur. On utilisait la force du cheval." },
              { label: "Répétition", sentence: "Chaque été, nous partions en vacances au bord de la mer." },
              { label: "1er groupe", sentence: "je chantais, tu chantais, il chantait, nous chantions, vous chantiez, ils chantaient" },
              { label: "3e groupe", sentence: "boire → nous buvons → je buvais, tu buvais, il buvait, ils buvaient" },
              { label: "Verbes en -cer et -ger", sentence: "je lançais, nous lancions ; je plongeais, nous plongions" },
              { label: "Verbes en -ier, -yer, -iller, -gner", sentence: "nous pliions ; nous payions ; nous travaillions ; nous gagnions" },
            ],
            tip: "L'imparfait garde toujours le i ou le y du radical du « nous » du présent : nous payions, nous travaillions, nous voyions.",
            quickCheck: {
              question: "Comment forme-t-on le radical de l'imparfait d'un verbe du 3e groupe ?",
              options: [
                "Avec le radical du « nous » du présent",
                "Avec l'infinitif entier",
                "Avec le participe passé",
              ],
              correctOption: "Avec le radical du « nous » du présent",
            },
            activities: [
              {
                title: "Terminaison de l'imparfait",
                prompt: "Complète : « Autrefois, on ... la force du cheval. » (utiliser)",
                options: ["utilisait", "utiliser", "utilisaient"],
                correctOption: "utilisait",
                explanation: "L'imparfait avec « on » (3e personne du singulier) se termine par -ait : il utilisait.",
              },
              {
                title: "Radical du 3e groupe",
                prompt: "Complète : « Je ... un verre de lait chaque matin. » (boire, imparfait)",
                options: ["buvais", "boivais", "boirai"],
                correctOption: "buvais",
                explanation: "On prend le radical du « nous » du présent (nous buvons) : je buvais.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Nous ... nos cahiers. » (plier, imparfait)",
                options: ["pliions", "plions", "pliyons"],
                correctOption: "pliions",
                sentenceComplete: "Nous pliions nos cahiers avant de partir.",
                explanationSteps: [
                  "Un verbe en -ier garde le i du radical.",
                  "La terminaison -ions s'ajoute à ce radical : nous pliions (avec deux i).",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "cm2-conj-07-le-plus-que-parfait",
            title: "Le plus-que-parfait",
            objective:
              "Former et employer le plus-que-parfait pour exprimer une action antérieure à une autre action passée.",
            rule: "Le plus-que-parfait est un temps de conjugaison qui exprime une action complètement achevée. On l'utilise le plus souvent dans une phrase où un autre verbe est conjugué au passé : l'action exprimée au plus-que-parfait a eu lieu avant l'autre action (Gulliver observait les petits hommes qui l'avaient ligoté au sol). Le verbe au plus-que-parfait est composé de deux parties : l'auxiliaire (avoir ou être) conjugué à l'imparfait et le participe passé du verbe. Les règles d'accord du participe passé sont les mêmes qu'au passé composé : avec avoir, pas d'accord avec le sujet ; avec être, accord en genre et en nombre avec le sujet.",
            examples: [
              { label: "Action antérieure", sentence: "Gulliver observait les petits hommes qui l'avaient ligoté au sol." },
              { label: "Auxiliaire avoir à l'imparfait", sentence: "j'avais, tu avais, il avait, nous avions, vous aviez, ils avaient" },
              { label: "Verbe chanter", sentence: "j'avais chanté, il avait chanté, nous avions chanté" },
              { label: "Verbe faire", sentence: "j'avais fait, il avait fait, nous avions fait" },
              { label: "Avec être", sentence: "Elle était arrivée avant la nuit." },
            ],
            tip: "Le plus-que-parfait, c'est « avoir ou être à l'imparfait + participe passé » : l'action s'est passée avant une autre action passée.",
            quickCheck: {
              question: "Que se passe-t-il avant l'autre action quand on emploie le plus-que-parfait ?",
              options: [
                "L'action au plus-que-parfait a eu lieu avant l'autre action passée",
                "L'action au plus-que-parfait aura lieu plus tard",
                "Les deux actions ont lieu en même temps",
              ],
              correctOption: "L'action au plus-que-parfait a eu lieu avant l'autre action passée",
            },
            activities: [
              {
                title: "Former le plus-que-parfait",
                prompt: "Complète : « Les petits hommes l'... ligoté. » (auxiliaire avoir avec « ils »)",
                options: ["avaient", "ont", "auront"],
                correctOption: "avaient",
                explanation: "Au plus-que-parfait, l'auxiliaire avoir est conjugué à l'imparfait : ils avaient ligoté.",
              },
              {
                title: "Accord avec être",
                prompt: "Complète : « Elle ... arrivée avant la nuit. » (être, plus-que-parfait)",
                options: ["était", "avait", "est"],
                correctOption: "était",
                explanation: "Le verbe arriver se conjugue avec être à l'imparfait : elle était arrivée ; le participe s'accorde au féminin.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Quand je suis arrivé, ils ... déjà mangé. » (auxiliaire avoir avec « ils »)",
                options: ["avaient", "ont", "étaient"],
                correctOption: "avaient",
                sentenceComplete: "Quand je suis arrivé, ils avaient déjà mangé.",
                explanationSteps: [
                  "L'action de manger avait eu lieu avant mon arrivée : on emploie le plus-que-parfait.",
                  "L'auxiliaire avoir de « ils » se met à l'imparfait (avaient), suivi du participe passé mangé, sans accord avec le sujet.",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "cm2-conj-08-le-passe-simple",
            title: "Le passé simple",
            objective:
              "Reconnaître le passé simple et le conjuguer aux trois personnes utiles pour raconter des actions achevées.",
            rule: "Le passé simple est un temps de conjugaison qui exprime une action passée complètement achevée. On l'utilise surtout à l'écrit dans les récits et les contes. Le passé simple exprime une action qui a duré peu de temps ou bien qui ne s'est produite qu'une seule fois. Dans les textes narratifs, il est souvent utilisé avec l'imparfait (qui décrit une situation, un décor ou une action qui a duré). Terminaisons du 1er groupe (chanter) : -ai, -as, -a, -âmes, -âtes, -èrent ; du 2e groupe (rougir) : -is, -is, -it, -îmes, -îtes, -irent. Verbes du 3e groupe : passé simple en -in- (famille de -tenir, -venir : je vins), en -u- (boire, croire, devoir, -lire, mourir, pleuvoir, pouvoir, savoir, -vivre, vouloir, -aire, -connaître, -clure, -cevoir, -courir, -paraître, -soudre : je courus), en -i- (les autres verbes : je sortis). Particularités du 1er groupe : verbes en -cer (je berçai), en -ger (je bougeai). Verbes irréguliers : avoir (j'eus, tu eus, il eut, nous eûmes, vous eûtes, ils eurent), être (je fus, tu fus, il fut, nous fûmes, vous fûtes, ils furent), aller (j'allai, nous allâmes), faire (je fis, nous fîmes). Quelques difficultés : -soudre (je -solus), -cevoir (je -çus), -vivre (je -vécus), -uire (je -uisis), -indre (je -ignis), -crire (je -crivis), naître (je naquis).",
            examples: [
              { label: "Imparfait et passé simple", sentence: "L'île d'Éole était un pays étrange : une cité se dressait sur un pic noir. Les compagnons d'Ulysse accostèrent au pied des falaises et se dirigèrent vers le palais." },
              { label: "1er groupe", sentence: "je chantai, tu chantas, il chanta, nous chantâmes, vous chantâtes, ils chantèrent" },
              { label: "2e groupe", sentence: "je rougis, tu rougis, il rougit, nous rougîmes, vous rougîtes, ils rougirent" },
              { label: "3e groupe en -u-", sentence: "je courus, tu courus, il courut, nous courûmes, vous courûtes, ils coururent" },
              { label: "Avoir et être", sentence: "j'eus, il eut, nous eûmes ; je fus, il fut, nous fûmes" },
              { label: "Verbes en -cer et -ger", sentence: "je berçai, tu berças ; je bougeai, tu bougeas" },
            ],
            tip: "Le passé simple raconte les actions soudaines et terminées d'un récit ; l'imparfait décrit le décor ou une action qui dure.",
            quickCheck: {
              question: "Dans un conte, quel temps emploie-t-on pour raconter une action soudaine et achevée ?",
              options: ["Le passé simple", "Le présent", "Le futur"],
              correctOption: "Le passé simple",
            },
            activities: [
              {
                title: "1er groupe au passé simple",
                prompt: "Complète : « Les compagnons ... vers le palais. » (se diriger, passé simple)",
                options: ["se dirigèrent", "se dirigeaient", "se dirigeront"],
                correctOption: "se dirigèrent",
                explanation: "Au passé simple, la 3e personne du pluriel d'un verbe du 1er groupe se termine par -èrent : ils se dirigèrent.",
              },
              {
                title: "Verbe être au passé simple",
                prompt: "Complète : « Ulysse ... courageux face au cyclope. » (être, passé simple)",
                options: ["fut", "était", "sera"],
                correctOption: "fut",
                explanation: "Le verbe être au passé simple donne « il fut » (l'imparfait « était » décrirait ici le décor).",
              },
            ],
            exercises: [
              {
                question: "Complète : « Les compagnons d'Ulysse ... au pied des falaises. » (accoster, passé simple)",
                options: ["accostèrent", "accostaient", "accosteront"],
                correctOption: "accostèrent",
                sentenceComplete: "Les compagnons d'Ulysse accostèrent au pied des falaises et se dirigèrent vers le palais.",
                explanationSteps: [
                  "Le verbe accoster est un verbe du 1er groupe.",
                  "Au passé simple, avec « ils », la terminaison est -èrent : accostèrent.",
                ],
              },
            ],
          },
          {
            number: 7,
            slug: "cm2-conj-09-le-passe-anterieur",
            title: "Le passé antérieur",
            objective:
              "Former le passé antérieur et l'employer pour exprimer une action achevée avant une autre action au passé simple.",
            rule: "Le passé antérieur est un temps de conjugaison qui exprime une action complètement achevée. On l'utilise le plus souvent dans une phrase où un autre verbe est conjugué au passé simple : l'action exprimée au passé antérieur a eu lieu avant l'autre action (Après qu'Hercule eut ouvert les vannes du barrage, l'eau des fleuves s'engouffra dans les écuries). Le verbe au passé antérieur est composé de deux parties : l'auxiliaire (avoir ou être) conjugué au passé simple et le participe passé du verbe. Les règles d'accord du participe passé sont les mêmes qu'au passé composé : avec avoir, pas d'accord avec le sujet ; avec être, accord en genre et en nombre avec le sujet.",
            examples: [
              { label: "Action antérieure", sentence: "Après qu'Hercule eut ouvert les vannes du barrage, l'eau des fleuves s'engouffra dans les écuries." },
              { label: "Auxiliaire avoir au passé simple", sentence: "j'eus, tu eus, il eut, nous eûmes, vous eûtes, ils eurent" },
              { label: "Auxiliaire être au passé simple", sentence: "je fus, tu fus, il fut, nous fûmes, vous fûtes, ils furent" },
              { label: "Verbe chanter", sentence: "j'eus chanté, il eut chanté, nous eûmes chanté, ils eurent chanté" },
              { label: "Avec être", sentence: "Quand elle fut partie, la salle redevint silencieuse." },
            ],
            tip: "Le passé antérieur = auxiliaire au passé simple + participe passé ; on le trouve souvent après « quand », « lorsque », « après que ».",
            quickCheck: {
              question: "À quel temps est conjugué l'auxiliaire au passé antérieur ?",
              options: ["Au passé simple", "À l'imparfait", "Au présent"],
              correctOption: "Au passé simple",
            },
            activities: [
              {
                title: "Former le passé antérieur",
                prompt: "Complète : « Après qu'Hercule ... ouvert les vannes, l'eau s'engouffra. » (auxiliaire avoir, il)",
                options: ["eut", "avait", "a"],
                correctOption: "eut",
                explanation: "Au passé antérieur, l'auxiliaire avoir est conjugué au passé simple : il eut ouvert.",
              },
              {
                title: "Accord avec être",
                prompt: "Complète : « Quand elles ... parties, la maison fut vide. » (être, passé antérieur)",
                options: ["furent", "étaient", "sont"],
                correctOption: "furent",
                explanation: "L'auxiliaire être au passé simple avec « elles » est « furent » ; le participe s'accorde au féminin pluriel : parties.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Quand nous ... terminé, nous sortîmes. » (auxiliaire avoir au passé antérieur, nous)",
                options: ["eûmes", "avions", "avons"],
                correctOption: "eûmes",
                sentenceComplete: "Quand nous eûmes terminé, nous sortîmes.",
                explanationSteps: [
                  "Le passé antérieur exprime l'action achevée avant l'action au passé simple « sortîmes ».",
                  "L'auxiliaire avoir à la 1re personne du pluriel au passé simple s'écrit « eûmes ».",
                ],
              },
            ],
          },
          {
            number: 8,
            slug: "cm2-conj-10-le-futur",
            title: "Le futur",
            objective:
              "Conjuguer les verbes des trois groupes au futur simple et connaître les principales irrégularités.",
            rule: "Le futur est un temps simple de l'indicatif qui exprime une action ou un événement qui n'a pas encore eu lieu (Quand nous serons au collège, nous aurons de nombreux professeurs). Les terminaisons sont -ai, -as, -a, -ons, -ez, -ont pour les trois groupes : je chanterai, tu grandiras, il prendra. Verbes être, avoir, aller et faire : être (je serai, tu seras, il sera, nous serons, vous serez, ils seront), avoir (j'aurai, tu auras, il aura, nous aurons, vous aurez, ils auront), aller (j'irai, nous irons), faire (je ferai, nous ferons). Points d'attention du 1er groupe : verbes en -ier (je remercierai), en -ouer/-uer (je distribuerai), en -eler/-eter (j'épèlerai), sauf jeter et appeler (je jetterai, j'appellerai), en -yer (je nettoierai), sauf envoyer (j'enverrai). Points d'attention du 3e groupe : pouvoir (je pourrai), savoir (je saurai), vouloir (je voudrai), verbes en -cevoir (je -cevrai), en -courir (je -courrai), en -tenir (je -tiendrai), en -venir (je -viendrai), en -voir (je -verrai).",
            examples: [
              { label: "Action future", sentence: "Quand nous serons au collège, nous aurons de nombreux professeurs." },
              { label: "1er groupe", sentence: "je chanterai, tu chanteras, il chantera, nous chanterons, vous chanterez, ils chanteront" },
              { label: "2e groupe", sentence: "je grandirai, tu grandiras, il grandira, nous grandirons, ils grandiront" },
              { label: "Être et avoir", sentence: "je serai, tu seras, il sera ; j'aurai, tu auras, il aura" },
              { label: "Aller et faire", sentence: "j'irai, nous irons ; je ferai, nous ferons" },
              { label: "Verbes irréguliers", sentence: "je pourrai ; je saurai ; je voudrai ; je verrai ; je viendrai" },
            ],
            tip: "Aux verbes en -eler/-eter, le futur s'écrit presque toujours avec è (j'épèlerai), sauf jeter et appeler qui doublent la consonne (je jetterai, j'appellerai).",
            quickCheck: {
              question: "Quelle terminaison prennent les verbes à la 3e personne du pluriel au futur ?",
              options: ["-ont", "-ent", "-ez"],
              correctOption: "-ont",
            },
            activities: [
              {
                title: "Verbe irrégulier au futur",
                prompt: "Complète : « Demain, je ... finir mon travail. » (pouvoir, futur)",
                options: ["pourrai", "pouvoirai", "pouvrai"],
                correctOption: "pourrai",
                explanation: "Le verbe pouvoir au futur donne « je pourrai, tu pourras, il pourra ».",
              },
              {
                title: "Verbes en -yer",
                prompt: "Complète : « Je ... la table. » (nettoyer, futur)",
                options: ["nettoierai", "nettoyerai", "nettoyai"],
                correctOption: "nettoierai",
                explanation: "Aux verbes en -yer, le y devient i au futur : je nettoierai (sauf envoyer : j'enverrai).",
              },
            ],
            exercises: [
              {
                question: "Complète : « Quand nous ... au collège, nous aurons de nombreux professeurs. » (être, futur)",
                options: ["serons", "sommes", "serions"],
                correctOption: "serons",
                sentenceComplete: "Quand nous serons au collège, nous aurons de nombreux professeurs.",
                explanationSteps: [
                  "Le verbe être au futur se forme sur le radical ser- : je serai, nous serons.",
                  "L'action n'a pas encore eu lieu : le futur de l'indicatif est employé.",
                ],
              },
            ],
          },
          {
            number: 9,
            slug: "cm2-conj-11-le-futur-anterieur",
            title: "Le futur antérieur",
            objective:
              "Former le futur antérieur et l'employer pour exprimer une action qui se réalise avant une autre action au futur.",
            rule: "Le futur antérieur est un temps de conjugaison qui exprime une action qui n'est pas achevée (au moment où l'on parle). On l'utilise le plus souvent pour exprimer que l'action au futur antérieur se passe avant une autre action conjuguée au futur (Quand elles auront compté les arbres du bois voisin, les fillettes résoudront leur problème). Le verbe au futur antérieur est composé de deux parties : l'auxiliaire (avoir ou être) conjugué au futur et le participe passé du verbe. Les règles d'accord du participe passé sont les mêmes qu'au passé composé : avec avoir, le participe ne s'accorde pas avec le sujet ; avec être, il s'accorde en genre et en nombre avec le sujet.",
            examples: [
              { label: "Action antérieure", sentence: "Quand elles auront compté les arbres du bois voisin, les fillettes résoudront leur problème." },
              { label: "Auxiliaire avoir au futur", sentence: "j'aurai, tu auras, il aura, nous aurons, vous aurez, ils auront" },
              { label: "Verbe chanter", sentence: "j'aurai chanté, il aura chanté, nous aurons chanté" },
              { label: "Verbe faire", sentence: "j'aurai fait, il aura fait, nous aurons fait" },
              { label: "Avec être", sentence: "Quand elle sera revenue, nous partirons." },
            ],
            tip: "Le futur antérieur = auxiliaire au futur + participe passé ; l'action se termine avant une autre action qui, elle, est au futur simple.",
            quickCheck: {
              question: "Comment forme-t-on le futur antérieur ?",
              options: [
                "Auxiliaire au futur + participe passé",
                "Auxiliaire au présent + participe passé",
                "Radical du futur + terminaisons de l'imparfait",
              ],
              correctOption: "Auxiliaire au futur + participe passé",
            },
            activities: [
              {
                title: "Former le futur antérieur",
                prompt: "Complète : « Quand elles ... compté les arbres, elles résoudront leur problème. » (auxiliaire avoir, elles)",
                options: ["auront", "avaient", "ont"],
                correctOption: "auront",
                explanation: "Au futur antérieur, l'auxiliaire avoir est conjugué au futur : elles auront compté.",
              },
              {
                title: "Accord avec être",
                prompt: "Complète : « Quand elle ... revenue, nous partirons. » (être, futur antérieur)",
                options: ["sera", "est", "serait"],
                correctOption: "sera",
                explanation: "Auxiliaire être au futur avec « elle » : sera ; le participe s'accorde au féminin : revenue.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Quand tu ... fini, tu rangeras tes affaires. » (auxiliaire avoir au futur antérieur, tu)",
                options: ["auras", "as", "avais"],
                correctOption: "auras",
                sentenceComplete: "Quand tu auras fini, tu rangeras tes affaires.",
                explanationSteps: [
                  "L'action « finir » sera achevée avant l'action « rangeras », qui est au futur simple.",
                  "L'auxiliaire avoir au futur avec « tu » s'écrit « auras ».",
                ],
              },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "Les modes et les formes du verbe",
        description:
          "Le subjonctif, le conditionnel, l'impératif, les verbes pronominaux et le participe présent.",
        lessons: [
          {
            number: 1,
            slug: "cm2-conj-12-le-mode-subjonctif",
            title: "Le mode subjonctif",
            objective:
              "Reconnaître le subjonctif après certaines expressions et le conjuguer au présent.",
            rule: "Dans les phrases complexes (à plusieurs verbes conjugués) qui expriment un souhait, un ordre, une crainte, un doute, un but ou une éventualité, on trouve souvent un verbe conjugué au mode subjonctif. On trouve aussi le subjonctif après des expressions comme : il faut que…, bien que…, pourvu que…, vivement que… Terminaisons du subjonctif présent : -e, -es, -e, -ions, -iez, -ent (1er groupe : que je chante ; 2e groupe : que je réagisse). Pour les verbes du 3e groupe, le subjonctif se forme sur le modèle de la 3e personne du pluriel du présent de l'indicatif, avec les terminaisons -e, -es, -e, -ions, -iez, -ent (ils répondent → que je réponde). Verbes particuliers : avoir (que j'aie, que tu aies, qu'il ait, que nous ayons, que vous ayez, qu'ils aient), être (que je sois, que tu sois, qu'il soit, que nous soyons, que vous soyez, qu'ils soient), aller (que j'aille, que nous allions), faire (que je fasse, que nous fassions). Pour certains verbes, le modèle est différent seulement avec nous et vous : prendre (que je prenne, que nous prenions), boire (que je boive, que nous buvions), voir (que je voie, que nous voyions), croire (que je croie, que nous croyions), devoir (que je doive, que nous devions), recevoir (que je reçoive, que nous recevions). Pour certains verbes, le modèle est très différent de l'indicatif : savoir (que je sache, que nous sachions), pouvoir (que je puisse, que nous puissions), vouloir (que je veuille, que nous voulions).",
            examples: [
              { label: "Souhait", sentence: "Je veux que vous soyez en rang dans le couloir." },
              { label: "Souhait", sentence: "Nous souhaitons qu'il fasse une belle randonnée." },
              { label: "Crainte", sentence: "Vous craignez qu'ils aillent trop loin sur le sentier." },
              { label: "But", sentence: "Ils ouvrent la porte afin que nous ayons de l'air." },
              { label: "Éventualité", sentence: "Il est possible qu'elle finisse en tête de la course." },
              { label: "Doute", sentence: "Elle n'est pas sûre que la voie soit libre." },
            ],
            tip: "Après « il faut que », « bien que », « pourvu que », le verbe se met au subjonctif : il faut que tu fasses ton travail.",
            quickCheck: {
              question: "Après quelle expression emploie-t-on le subjonctif ?",
              options: ["Après « il faut que… »", "Après « il faut… »", "Après « hier »"],
              correctOption: "Après « il faut que… »",
            },
            activities: [
              {
                title: "Verbe être au subjonctif",
                prompt: "Complète : « Il faut que tu ... prêt à huit heures. » (être, subjonctif)",
                options: ["sois", "es", "seras"],
                correctOption: "sois",
                explanation: "Après « il faut que », le verbe être se met au subjonctif : que tu sois.",
              },
              {
                title: "Verbe faire au subjonctif",
                prompt: "Complète : « Nous souhaitons qu'il ... une belle randonnée. » (faire, subjonctif)",
                options: ["fasse", "fait", "fera"],
                correctOption: "fasse",
                explanation: "Le verbe faire au subjonctif présent donne « que je fasse », « qu'il fasse ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « Il faut que vous ... la réponse. » (savoir, subjonctif)",
                options: ["sachiez", "savez", "saurez"],
                correctOption: "sachiez",
                sentenceComplete: "Il faut que vous sachiez la réponse.",
                explanationSteps: [
                  "Après « il faut que », le verbe est au subjonctif présent.",
                  "Le verbe savoir donne « que je sache, que nous sachions, que vous sachiez ».",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm2-conj-13-le-mode-conditionnel",
            title: "Le mode conditionnel",
            objective:
              "Reconnaître et conjuguer le conditionnel présent, et le distinguer du futur.",
            rule: "Le mode conditionnel est un mode de conjugaison qui exprime différentes nuances d'incertitude ou d'atténuation par rapport à l'indicatif. Dans les phrases complexes, quand une proposition commence par « si » + verbe à l'imparfait, on utilise le conditionnel dans l'autre proposition (Si la pluie cessait, nous partirions en promenade). Nuances : conseil (Tu devrais faire ton travail), ordre atténué (Vous pourriez écouter la leçon !), vœu (Je voudrais devenir architecte), rêve (On serait sur une île déserte). Il ne faut pas confondre le futur et le conditionnel : le futur de l'indicatif explique la condition (Si je travaille, j'aurai de bons résultats) ; le conditionnel exprime que la condition n'est pas certaine de se réaliser (Si je travaillais, j'aurais de bons résultats). Le conditionnel présent se forme sur le radical du futur auquel on ajoute les terminaisons de l'imparfait : -ais, -ais, -ait, -ions, -iez, -aient (chanter : je chanterais, tu chanterais, il chanterait, nous chanterions, vous chanteriez, ils chanteraient ; répondre : je répondrais ; avoir : j'aurais ; être : je serais ; aller : j'irais ; faire : je ferais). Les points d'attention sont les mêmes que pour le futur.",
            examples: [
              { label: "Condition", sentence: "Si la pluie cessait, nous partirions en promenade." },
              { label: "Conseil", sentence: "Tu devrais faire ton travail." },
              { label: "Vœu", sentence: "Je voudrais devenir architecte." },
              { label: "Futur ou conditionnel ?", sentence: "Si je travaille, j'aurai de bons résultats (futur). Si je travaillais, j'aurais de bons résultats (conditionnel)." },
              { label: "Terminaisons", sentence: "je chanterais, tu chanterais, il chanterait, nous chanterions, vous chanteriez, ils chanteraient" },
              { label: "Verbes irréguliers", sentence: "j'aurais, je serais, j'irais, je ferais" },
            ],
            tip: "Conditionnel = radical du futur + terminaisons de l'imparfait. Avec « si + imparfait », on emploie le conditionnel dans l'autre proposition.",
            quickCheck: {
              question: "Dans « Si la pluie cessait, nous partirions », quel est le mode du verbe partirions ?",
              options: ["Conditionnel", "Futur", "Imparfait"],
              correctOption: "Conditionnel",
            },
            activities: [
              {
                title: "Former le conditionnel",
                prompt: "Complète : « Tu ... faire ton travail. » (devoir, conditionnel)",
                options: ["devrais", "dois", "devras"],
                correctOption: "devrais",
                explanation: "Le conditionnel exprime un conseil : « tu devrais » est plus doux que « tu dois ».",
              },
              {
                title: "Si + imparfait",
                prompt: "Complète : « Si tu travaillais, tu ... de bons résultats. » (avoir, conditionnel)",
                options: ["aurais", "auras", "avais"],
                correctOption: "aurais",
                explanation: "La proposition avec « si » est à l'imparfait (travaillais) : l'autre verbe se met au conditionnel (tu aurais).",
              },
            ],
            exercises: [
              {
                question: "Complète : « Je ... devenir architecte. » (vouloir, conditionnel)",
                options: ["voudrais", "veux", "voudrai"],
                correctOption: "voudrais",
                sentenceComplete: "Je voudrais devenir architecte.",
                explanationSteps: [
                  "Le conditionnel exprime ici un vœu atténué.",
                  "Le radical du futur est voudr-, auquel on ajoute la terminaison de l'imparfait -ais : voudrais.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm2-conj-14-l-imperatif",
            title: "L'impératif",
            objective:
              "Conjuguer les verbes à l'impératif présent, y compris les verbes pronominaux, et savoir l'écrire correctement.",
            rule: "L'impératif est un mode de conjugaison employé pour donner des ordres ou des conseils. Le verbe conjugué à l'impératif n'a pas de pronom-sujet visible. Il n'est conjugué qu'à trois personnes (correspondant à « tu », « nous », « vous »). Verbes être, avoir, aller et faire : avoir (aie, ayons, ayez), être (sois, soyons, soyez), aller (va, allons, allez), faire (fais, faisons, faites). 1er groupe (marcher) : marche, marchons, marchez ; 2e groupe (ralentir) : ralentis, ralentissons, ralentissez ; 3e groupe : offrir, souffrir, -couvrir, -cueillir, -ouvrir (ouvre, ouvrons, ouvrez), verbes en -dre sauf -aindre/-eindre/-oindre/-soudre (vends, vendons, vendez), verbes en -mettre/-battre/-vêtir (mets, mettons, mettez), les autres verbes et ceux en -aindre/-eindre/-oindre/-soudre (dors, dormons, dormez). Exceptions : savoir (sache, sachons, sachez), vouloir (veuillez). À l'impératif, il n'y a jamais de -as ni de -es à la 2e personne du singulier, sauf pour des expressions avec une liaison : Vas-y vite ! (Va vite !) ; Parles-en à tes amis ! (Parle à tes amis !). Quand on conjugue un verbe pronominal à l'impératif, le pronom réfléchi est inversé (et modifié à la 2e personne du singulier) et précédé d'un trait d'union : s'appliquer → applique-toi, appliquons-nous, appliquez-vous. Il ne faut pas confondre le pronom réfléchi avec un pronom-sujet ou un pronom c.o.i. : Préparons-nous ! (se préparer, pronom réfléchi) ; Préparons-nous le repas ? (préparer, pronom sujet) ; Préparez-nous un repas ! (préparer, pronom c.o.i.).",
            examples: [
              { label: "Ordre et conseil", sentence: "« Allons au parc ! dit Jane. – D'accord, mais auparavant, rangez votre chambre ! Michaël, prends mon parapluie. Toi, Jane, n'oublie pas ton manteau. »" },
              { label: "Être, avoir, aller, faire", sentence: "sois, soyez ; aie, ayez ; va, allez ; fais, faites" },
              { label: "1er groupe", sentence: "marche, marchons, marchez" },
              { label: "2e groupe", sentence: "ralentis, ralentissons, ralentissez" },
              { label: "3e groupe", sentence: "ouvre, ouvrons, ouvrez ; dors, dormons, dormez" },
              { label: "Verbes pronominaux", sentence: "applique-toi, appliquons-nous, appliquez-vous" },
            ],
            tip: "À l'impératif, on ne met jamais de -s à la 2e personne du singulier d'un verbe du 1er groupe : « Parle à tes amis ! » mais « Parles-en à tes amis ! » devant le pronom « en ».",
            quickCheck: {
              question: "À combien de personnes un verbe se conjugue-t-il à l'impératif ?",
              options: ["À trois personnes : tu, nous, vous", "À six personnes", "À deux personnes seulement"],
              correctOption: "À trois personnes : tu, nous, vous",
            },
            activities: [
              {
                title: "Impératif du 1er groupe",
                prompt: "Complète : « ... ton manteau ! » (oublier, impératif, tu)",
                options: ["N'oublie pas", "N'oublies pas", "N'oublier pas"],
                correctOption: "N'oublie pas",
                explanation: "À l'impératif, la 2e personne du singulier d'un verbe du 1er groupe ne prend pas de -s : « n'oublie pas ».",
              },
              {
                title: "Verbes irréguliers",
                prompt: "Complète : « ... ici tout de suite ! » (être, impératif, tu)",
                options: ["Sois", "Es", "Seras"],
                correctOption: "Sois",
                explanation: "Le verbe être à l'impératif donne « sois, soyons, soyez ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « ... votre chambre ! » (ranger, impératif, vous)",
                options: ["Rangez", "Rangerez", "Rangeais"],
                correctOption: "Rangez",
                sentenceComplete: "Rangez votre chambre !",
                explanationSteps: [
                  "L'impératif s'emploie pour donner un ordre ou un conseil.",
                  "À la 2e personne du pluriel, les verbes du 1er groupe prennent la terminaison -ez : rangez.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm2-conj-15-les-verbes-pronominaux",
            title: "Les verbes pronominaux",
            objective:
              "Reconnaître un verbe pronominal, conjuguer son pronom réfléchi et accorder son participe passé aux temps composés.",
            rule: "Un verbe pronominal est constitué de deux parties : un pronom réfléchi + le verbe (se concentrer, se préparer, s'intéresser...). Le pronom réfléchi renvoie à la même personne que le sujet : je me prépare, tu te prépares, il se prépare, nous nous préparons, vous vous préparez, ils se préparent (Je me protège du vent. Ce mur me protège du vent). Quand on conjugue un verbe pronominal aux temps composés, on emploie toujours l'auxiliaire être. Le participe passé s'accorde donc en genre et en nombre avec le sujet du verbe (il y a quelques exceptions qui seront vues au collège). Exemple avec se lever : passé composé → je me suis levé / levée, tu t'es levé / levée, il s'est levé, elle s'est levée, nous nous sommes levés / levées, vous vous êtes levés / levées, ils se sont levés, elles se sont levées ; plus-que-parfait → je m'étais levé / levée ; futur antérieur → je me serai levé / levée ; passé antérieur → je me fus levé / levée.",
            examples: [
              { label: "Présent", sentence: "je me prépare, tu te prépares, il se prépare, nous nous préparons, vous vous préparez, ils se préparent" },
              { label: "Le pronom renvoie au sujet", sentence: "Je me protège du vent. Ce mur me protège du vent." },
              { label: "Passé composé", sentence: "Je me suis levé. Elle s'est levée. Nous nous sommes levés. Elles se sont levées." },
              { label: "Plus-que-parfait", sentence: "Je m'étais levé. Elle s'était levée." },
              { label: "Futur antérieur", sentence: "Je me serai levé. Elles se seront levées." },
              { label: "Passé antérieur", sentence: "Je me fus levé. Elles se furent levées." },
            ],
            tip: "Aux temps composés, les verbes pronominaux se conjuguent toujours avec être : le participe passé s'accorde avec le sujet.",
            quickCheck: {
              question: "Quel auxiliaire emploie-t-on toujours avec un verbe pronominal aux temps composés ?",
              options: ["Être", "Avoir", "Avoir ou être selon le verbe"],
              correctOption: "Être",
            },
            activities: [
              {
                title: "Accord du participe",
                prompt: "Complète : « Elles se sont ... tôt. » (lever, passé composé)",
                options: ["levées", "levés", "levé"],
                correctOption: "levées",
                explanation: "Le verbe pronominal se conjugue avec être : le participe s'accorde avec le sujet féminin pluriel « elles » : levées.",
              },
              {
                title: "Pronom réfléchi",
                prompt: "Complète : « Nous ... préparons pour le match. » (se préparer, présent)",
                options: ["nous", "se", "vous"],
                correctOption: "nous",
                explanation: "Avec « nous », le pronom réfléchi est « nous » : nous nous préparons.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Je ... suis levé à sept heures. » (se lever, passé composé)",
                options: ["me", "te", "se"],
                correctOption: "me",
                sentenceComplete: "Je me suis levé à sept heures.",
                explanationSteps: [
                  "Le verbe se lever est un verbe pronominal : il garde le pronom réfléchi à toutes les personnes.",
                  "À la 1re personne du singulier, le pronom réfléchi est « me » (qui devient m' devant une voyelle).",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "cm2-conj-16-le-participe-present",
            title: "Le participe présent",
            objective:
              "Reconnaître le participe présent, le former et ne pas le confondre avec le participe passé.",
            rule: "Le participe présent est un mode non conjugué du verbe. Il est invariable et se termine toujours par -ant. Derrière la préposition « en », un verbe est toujours au participe présent (Ulysse retourne vers son île natale en bravant de nombreux dangers ; Les sirènes attirent Ulysse et ses compagnons en chantant des airs mélodieux). Le participe présent se forme souvent sur le radical du « nous » du présent : travailler → (en) travaillant, remplacer → (en) remplaçant, prolonger → (en) prolongeant, ralentir → (en) ralentissant, prendre → (en) prenant, mettre → (en) mettant, joindre → (en) joignant, voir → (en) voyant, connaître → (en) connaissant, savoir → (en) sachant ; avoir → (en) ayant, être → (en) étant, aller → (en) allant, faire → (en) faisant. Remarque : il ne faut pas confondre la préposition « en » et le pronom « en ». On en parle : « en » est un pronom, c.o.i. du verbe parler ; Il court en criant : « en » est une préposition, elle introduit le complément circonstanciel de manière.",
            examples: [
              { label: "Avec la préposition « en »", sentence: "Ulysse retourne vers son île natale en bravant de nombreux dangers." },
              { label: "Avec la préposition « en »", sentence: "Les sirènes attirent Ulysse et ses compagnons en chantant des airs mélodieux." },
              { label: "Verbes en -cer et -ger", sentence: "remplaçant ; prolongeant" },
              { label: "Verbes du 3e groupe", sentence: "prenant, mettant, joignant, voyant, connaissant, sachant" },
              { label: "Avoir, être, aller, faire", sentence: "ayant, étant, allant, faisant" },
              { label: "Préposition ou pronom ?", sentence: "Il court en criant (préposition) / On en parle (pronom)." },
            ],
            tip: "Le participe présent ne s'accorde jamais : il se termine toujours par -ant, même avec un sujet féminin ou pluriel.",
            quickCheck: {
              question: "Par quoi se termine toujours le participe présent ?",
              options: ["Par -ant", "Par -é", "Par -ant, et il s'accorde"],
              correctOption: "Par -ant",
            },
            activities: [
              {
                title: "Former le participe présent",
                prompt: "Quel est le participe présent du verbe « travailler » ?",
                options: ["travaillant", "travaillé", "travailler"],
                correctOption: "travaillant",
                explanation: "Le participe présent se forme sur le radical du « nous » du présent (nous travaillons) + -ant : travaillant.",
              },
              {
                title: "Préposition ou pronom",
                prompt: "Dans « On en parle », le mot « en » est :",
                options: ["Un pronom", "Une préposition", "Un adverbe"],
                correctOption: "Un pronom",
                explanation: "Dans « On en parle », « en » remplace un nom : c'est un pronom, c.o.i. du verbe parler.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Les sirènes attirent Ulysse en ... des airs mélodieux. » (chanter, participe présent)",
                options: ["chantant", "chanté", "chanter"],
                correctOption: "chantant",
                sentenceComplete: "Les sirènes attirent Ulysse et ses compagnons en chantant des airs mélodieux.",
                explanationSteps: [
                  "Derrière la préposition « en », le verbe est au participe présent.",
                  "Le participe présent de chanter est « chantant », invariable.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. VOCABULAIRE — 2 chapitres, 12 leçons (Manuel CM2 pp. 114–139)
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
          "L'utilité du vocabulaire, les familles de mots, le dictionnaire et les noms génériques.",
        lessons: [
          {
            number: 1,
            slug: "cm2-vocab-01-a-quoi-sert-le-vocabulaire",
            title: "À quoi sert le vocabulaire ?",
            objective:
              "Comprendre l'importance d'un vocabulaire précis et varié pour mieux s'exprimer.",
            rule: "Plus je connais de mots, plus mon expression est précise et variée. Un mot de sens général peut être remplacé par des mots plus précis selon ce que l'on veut dire : une maison → un pavillon, une baraque, un manoir, un immeuble, un chalet ; un sentiment → la peur, la joie, l'admiration, l'appréhension, le soulagement ; un cours d'eau → un fleuve, un torrent, une rivière, un ruisseau. Pour enrichir son vocabulaire, on lit régulièrement, on note les mots nouveaux dans un carnet et on les réemploie.",
            examples: [
              { label: "Une maison", sentence: "un pavillon, une baraque, un manoir, un immeuble, un chalet" },
              { label: "Un sentiment", sentence: "la peur, la joie, l'admiration, l'appréhension, le soulagement" },
              { label: "Un cours d'eau", sentence: "un fleuve, un torrent, une rivière, un ruisseau" },
              { label: "Pourquoi enrichir son vocabulaire ?", sentence: "Pour s'exprimer de façon plus précise et plus variée." },
            ],
            tip: "Remplace les mots vagues par des mots précis : au lieu de dire « une maison », dis « un chalet », « un manoir » ou « un immeuble » selon le lieu.",
            quickCheck: {
              question: "À quoi sert un vocabulaire riche ?",
              options: [
                "À s'exprimer de façon plus précise et plus variée",
                "À écrire des phrases plus courtes",
                "À éviter de lire",
              ],
              correctOption: "À s'exprimer de façon plus précise et plus variée",
            },
            songTitle: "Le jardin des mots",
            songLyrics:
              "J'ai dans mon carnet un jardin de mots,\nPrécis et variés, ils poussent en cadeau,\nUne maison devient chalet, manoir ou pavillon,\nUn sentiment se teinte de joie ou d'appréhension.\nPlus je lis, plus je note, plus je sais parler,\nMes phrases prennent des couleurs et savent s'envoler !",
            activities: [
              {
                title: "Un mot plus précis",
                prompt: "Quel mot peut préciser un cours d'eau rapide qui descend de la montagne ?",
                options: ["Un torrent", "Un fleuve", "Un étang"],
                correctOption: "Un torrent",
                explanation: "Un torrent est un cours d'eau rapide, souvent dans la montagne : ce mot est plus précis que « cours d'eau ».",
              },
              {
                title: "Un mot plus précis",
                prompt: "Quel mot désigne une maison isolée à la campagne, souvent en bois ?",
                options: ["Un chalet", "Un immeuble", "Un gratte-ciel"],
                correctOption: "Un chalet",
                explanation: "Un chalet est un mot précis pour désigner une petite maison de la campagne ou de la montagne.",
              },
            ],
            exercises: [
              {
                question: "Que peut-on faire pour enrichir son vocabulaire ?",
                options: [
                  "Lire régulièrement et noter les mots nouveaux",
                  "Éviter de poser des questions",
                  "N'écrire que des mots très simples",
                ],
                correctOption: "Lire régulièrement et noter les mots nouveaux",
                sentenceComplete: "Pour enrichir son vocabulaire, on peut lire régulièrement et noter les mots nouveaux dans un carnet.",
                explanationSteps: [
                  "Plus on rencontre de mots, plus on peut s'exprimer de façon précise et variée.",
                  "Lire, noter les mots nouveaux et les réemployer permet d'enrichir son vocabulaire.",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm2-vocab-02-les-familles-de-mots",
            title: "Les familles de mots",
            objective:
              "Reconnaître les mots d'une même famille et repérer les préfixes et les suffixes.",
            rule: "À partir d'un mot appelé « mot-racine », on peut former d'autres mots de la même famille. Devant le mot-racine, on peut accoler un préfixe (in-, dé-, re-, pré-...) ; derrière le mot-racine, on peut accoler un suffixe (-able, -ment, -eur, -iste...). Remarques : certains mots se ressemblent mais n'appartiennent pas à la même famille (terrible n'est pas de la même famille que terrain ; corbeille n'est pas de la même famille que corbeau). Certains mots sont de la même famille même si l'orthographe du mot-racine n'est pas identique : cela s'explique souvent par l'histoire du mot (couleur est de la même famille que coloris ; main est de la même famille que manuel).",
            examples: [
              { label: "Autour de « fin »", sentence: "fin, finir, final, finalement, infini, définir" },
              { label: "Autour de « port »", sentence: "porter, port, portable, porteur, portefeuille, aéroport" },
              { label: "Préfixe", sentence: "in- + fini → infini ; re- + porter → reporter" },
              { label: "Suffixe", sentence: "final + -ement → finalement ; port + -eur → porteur" },
              { label: "Faux amis", sentence: "terrible ≠ terrain ; corbeille ≠ corbeau" },
              { label: "Même famille par l'histoire du mot", sentence: "couleur / coloris ; main / manuel" },
            ],
            tip: "Pour reconnaître une famille de mots, cherche le mot-racine : s'il ne se retrouve pas dans le mot, ils ne sont peut-être pas de la même famille (terrible et terrain n'ont rien à voir).",
            quickCheck: {
              question: "Quel mot est de la même famille que « porter » ?",
              options: ["portable", "poudre", "poire"],
              correctOption: "portable",
            },
            activities: [
              {
                title: "Préfixe ou suffixe ?",
                prompt: "Dans « infini », que trouve-t-on devant le mot-racine « fini » ?",
                options: ["Un préfixe", "Un suffixe", "Un déterminant"],
                correctOption: "Un préfixe",
                explanation: "Le groupe in- est placé devant le mot-racine : c'est un préfixe.",
              },
              {
                title: "Même famille ou non ?",
                prompt: "« Terrible » et « terrain » sont-ils de la même famille ?",
                options: ["Non, ils se ressemblent seulement", "Oui, ils ont le même sens", "Oui, car ils commencent par ter-"],
                correctOption: "Non, ils se ressemblent seulement",
                explanation: "Leur ressemblance est trompeuse : ils n'ont ni le même mot-racine ni le même sens.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est de la même famille que « main » ?",
                options: ["manuel", "matin", "manoir"],
                correctOption: "manuel",
                sentenceComplete: "« Main » et « manuel » sont de la même famille, même si l'orthographe du mot-racine a changé au fil de l'histoire.",
                explanationSteps: [
                  "« Manuel » signifie « qui se fait avec la main ».",
                  "C'est l'histoire du mot qui explique cette différence d'orthographe.",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm2-vocab-03-que-nous-indique-le-dictionnaire",
            title: "Que nous indique le dictionnaire ?",
            objective:
              "Lire et comprendre les informations données par un article de dictionnaire.",
            rule: "Le dictionnaire indique : l'orthographe du mot ; sa nature (n. m., n. f., adj., v., etc.) et, pour un nom, son genre ; les verbes sont écrits à l'infinitif (furent doit être cherché à être) ; v.i. = verbe intransitif, qui n'a jamais de c.o.d. (marcher, v.i.) ; v.t. = verbe transitif, qui peut avoir un c.o.d. (regarder, v.t.) ; pour les verbes difficiles, un numéro renvoie à un tableau de conjugaison (jeter, conj. 8) ; les noms sont écrits au singulier (maréchaux → maréchal) ; les adjectifs sont écrits au masculin singulier (attentives → attentif) ; la prononciation entre crochets en alphabet phonétique international (poêle [pwal]) ; l'origine du mot entre parenthèses (loup (lat. lupus) : le mot vient du latin ; hasard (ar.) : le mot vient de l'arabe) ; le sens du mot, parfois plusieurs sens numérotés, avec toujours la définition, parfois un exemple en italique, des synonymes (syn.), des contraires (contr.) et des expressions ; le niveau de langage (fam., pop.) ; le sens figuré (fig.).",
            examples: [
              { label: "Orthographe et nature", sentence: "point (n. m.) : nom masculin singulier" },
              { label: "Verbes à l'infinitif", sentence: "furent → être ; jeter (conj. 8) → voir le tableau de conjugaison n° 8" },
              { label: "Noms et adjectifs", sentence: "maréchaux → maréchal ; attentives → attentif" },
              { label: "Prononciation", sentence: "poêle [pwal]" },
              { label: "Origine", sentence: "loup (lat. lupus) vient du latin ; hasard (ar.) vient de l'arabe" },
              { label: "Sens et niveau de langage", sentence: "grabuge (fam.) ; bagnole (pop.) ; donner sa langue au chat (fig.)" },
            ],
            tip: "Pour chercher un verbe ou un adjectif dans le dictionnaire, mets-le à l'infinitif ou au masculin singulier : tu le trouveras plus vite.",
            quickCheck: {
              question: "À quelle forme cherche-t-on les verbes dans le dictionnaire ?",
              options: ["À l'infinitif", "Au présent", "Au participe passé"],
              correctOption: "À l'infinitif",
            },
            activities: [
              {
                title: "Chercher un mot",
                prompt: "À quel mot dois-tu chercher « maréchaux » dans le dictionnaire ?",
                options: ["maréchal", "maréchaux", "mar"],
                correctOption: "maréchal",
                explanation: "Les noms sont écrits au singulier dans le dictionnaire : maréchaux → maréchal.",
              },
              {
                title: "v.t. ou v.i. ?",
                prompt: "Que signifie l'abréviation « v.i. » ?",
                options: [
                  "Verbe intransitif, qui n'a jamais de c.o.d.",
                  "Verbe transitif, qui peut avoir un c.o.d.",
                  "Verbe irrégulier",
                ],
                correctOption: "Verbe intransitif, qui n'a jamais de c.o.d.",
                explanation: "v.i. = verbe intransitif (marcher, v.i.) ; v.t. = verbe transitif (regarder, v.t.).",
              },
            ],
            exercises: [
              {
                question: "Que signifie « (lat.) » après le mot « loup » dans le dictionnaire ?",
                options: ["Le mot vient du latin", "Le mot est un nom latin", "Le mot est un synonyme"],
                correctOption: "Le mot vient du latin",
                sentenceComplete: "Loup (lat. lupus) : le mot loup vient du mot latin lupus.",
                explanationSteps: [
                  "L'origine du mot est écrite entre parenthèses.",
                  "L'abréviation lat. désigne la langue latine.",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm2-vocab-04-les-noms-generiques",
            title: "Les noms génériques",
            objective:
              "Identifier un nom générique et s'en servir pour donner une définition ou classer des mots.",
            rule: "Les noms génériques ont un sens très général. Ils peuvent être précisés par des noms de sens particulier : un véhicule → une voiture, un camion, un bus, un vélo ; un livre → une encyclopédie, un dictionnaire, un manuel, un guide. Quand on donne la définition d'un nom, on commence souvent par un nom générique : tournevis (n. m.) : outil qui sert à visser ; triangle (n. m.) : figure à trois côtés. Certains noms génériques regroupent eux-mêmes d'autres noms génériques : animal – vertébré – mammifère – félin (un félin est un mammifère ; un mammifère est un vertébré ; un vertébré est un animal).",
            examples: [
              { label: "Véhicule", sentence: "véhicule → voiture, camion, bus, vélo" },
              { label: "Livre", sentence: "livre → encyclopédie, dictionnaire, manuel, guide" },
              { label: "Définition", sentence: "tournevis (n. m.) : outil qui sert à visser." },
              { label: "Définition", sentence: "triangle (n. m.) : figure à trois côtés." },
              { label: "Hiérarchie", sentence: "animal – vertébré – mammifère – félin" },
            ],
            tip: "Un nom générique permet de définir : « Un tournevis est un outil… », « Un triangle est une figure… ».",
            quickCheck: {
              question: "Quel est le nom générique de « une voiture, un camion, un bus » ?",
              options: ["Un véhicule", "Un moteur", "Une route"],
              correctOption: "Un véhicule",
            },
            activities: [
              {
                title: "Trouver le nom générique",
                prompt: "Quel nom générique peut regrouper « un dictionnaire, un manuel, un guide » ?",
                options: ["Un livre", "Une bibliothèque", "Une page"],
                correctOption: "Un livre",
                explanation: "Le nom générique « livre » a un sens très général qui englobe le dictionnaire, le manuel et le guide.",
              },
              {
                title: "Compléter une définition",
                prompt: "Complète : « Un triangle est une ... à trois côtés. »",
                options: ["figure", "ligne", "couleur"],
                correctOption: "figure",
                explanation: "La définition commence par le nom générique « figure ».",
              },
            ],
            exercises: [
              {
                question: "Complète : « Un félin est un ... qui chasse. »",
                options: ["mammifère", "oiseau", "poisson"],
                correctOption: "mammifère",
                sentenceComplete: "Un félin est un mammifère : le lion, le tigre et le chat en font partie.",
                explanationSteps: [
                  "Félin, mammifère, vertébré et animal sont des noms génériques classés du plus précis au plus général.",
                  "Un félin est un mammifère, qui est lui-même un vertébré et un animal.",
                ],
              },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Le sens et l'expressivité des mots",
        description:
          "Les synonymes, le sens propre et le sens figuré, les niveaux de langage, les interjections et onomatopées, les expressions comparatives, les dictons et proverbes, les thèmes et le lexique de la classe.",
        lessons: [
          {
            number: 1,
            slug: "cm2-vocab-05-les-synonymes",
            title: "Les synonymes",
            objective:
              "Reconnaître des synonymes et respecter la nature grammaticale des mots.",
            rule: "Deux mots sont synonymes quand ils ont à peu près le même sens. Il faut être attentif à la nature des mots : un nom a pour synonyme un nom ; un adjectif a pour synonyme un adjectif ; un verbe a pour synonyme un verbe ; un adverbe a pour synonyme un adverbe. Un mot peut avoir plusieurs synonymes : un travail → un emploi, une tâche ; travailler → œuvrer, étudier, entreprendre ; un travailleur → un employé, un salarié, un ouvrier ; travailleur → sérieux, appliqué ; rapidement → vite, promptement.",
            examples: [
              { label: "Synonymes d'un nom", sentence: "un travail → un emploi, une tâche" },
              { label: "Synonymes d'un verbe", sentence: "travailler → œuvrer, étudier, entreprendre" },
              { label: "Synonymes d'un nom (personne)", sentence: "un travailleur → un employé, un salarié, un ouvrier" },
              { label: "Synonymes d'un adjectif", sentence: "travailleur → sérieux, appliqué" },
              { label: "Synonymes d'un adverbe", sentence: "rapidement → vite, promptement" },
            ],
            tip: "Deux synonymes ont la même nature grammaticale : le synonyme d'un verbe est un verbe, celui d'un nom est un nom.",
            quickCheck: {
              question: "Deux mots synonymes ont :",
              options: [
                "À peu près le même sens et la même nature",
                "La même orthographe",
                "Toujours le sens contraire",
              ],
              correctOption: "À peu près le même sens et la même nature",
            },
            activities: [
              {
                title: "Synonyme d'un nom",
                prompt: "Quel mot est un synonyme du nom « travail » ?",
                options: ["emploi", "travailler", "laborieux"],
                correctOption: "emploi",
                explanation: "« Emploi » est un nom, comme « travail » : c'est un synonyme de même nature.",
              },
              {
                title: "Synonyme d'un verbe",
                prompt: "Quel mot est un synonyme du verbe « étudier » ?",
                options: ["apprendre", "étude", "studieux"],
                correctOption: "apprendre",
                explanation: "« Apprendre » est un verbe, comme « étudier ».",
              },
            ],
            exercises: [
              {
                question: "Quel est le synonyme de l'adjectif « sérieux » ?",
                options: ["appliqué", "sérieusement", "le sérieux"],
                correctOption: "appliqué",
                sentenceComplete: "Un travailleur sérieux est un travailleur appliqué.",
                explanationSteps: [
                  "« Sérieux » est un adjectif : son synonyme doit être aussi un adjectif.",
                  "« Appliqué » est un adjectif de sens voisin ; « sérieusement » est un adverbe et n'est pas de la même nature.",
                ],
              },
            ],
          },
          {
            number: 2,
            slug: "cm2-vocab-06-le-sens-propre-le-sens-figure",
            title: "Le sens propre / le sens figuré",
            objective:
              "Distinguer le sens propre et le sens figuré d'un mot et comprendre des expressions imagées.",
            rule: "Le sens propre d'un mot est son sens premier. Le sens figuré d'un mot est un sens détourné, né d'une comparaison : Cette cloison est mince (sens propre) ; Les preuves sont trop minces pour accuser cet homme (sens figuré). Dans le dictionnaire, le sens propre se trouve toujours en premier ; le sens figuré apparaît en dernier, précédé de (fig.). Expressions employées au sens figuré : avoir le bras long = connaître des personnes influentes ; donner un coup de pouce = aider ; avoir les yeux plus gros que le ventre = penser, à tort, qu'on a très faim ; tendre l'oreille = être très attentif pour écouter un son faible ; manger sur le pouce = manger rapidement, sans s'installer ; avoir un poil dans la main = être très paresseux ; avoir du nez = prévoir, de façon intuitive ; lever la main sur quelqu'un = frapper quelqu'un.",
            examples: [
              { label: "Sens propre", sentence: "Cette cloison est mince." },
              { label: "Sens figuré", sentence: "Les preuves sont trop minces pour accuser cet homme." },
              { label: "Propre / figuré", sentence: "Il a mal au bras (propre). Il a le bras long (figuré : il connaît des personnes influentes)." },
              { label: "Expressions", sentence: "donner un coup de pouce = aider ; manger sur le pouce = manger rapidement, sans s'installer" },
              { label: "Expressions", sentence: "tendre l'oreille = être très attentif ; avoir un poil dans la main = être très paresseux" },
              { label: "Expressions", sentence: "avoir du nez = prévoir de façon intuitive ; lever la main sur quelqu'un = frapper" },
            ],
            tip: "Dans le dictionnaire, le sens propre est toujours le premier et le sens figuré arrive en dernier, précédé de (fig.).",
            quickCheck: {
              question: "Que signifie l'expression « avoir un poil dans la main » ?",
              options: ["Être très paresseux", "Avoir mal à la main", "Être très habile"],
              correctOption: "Être très paresseux",
            },
            activities: [
              {
                title: "Propre ou figuré ?",
                prompt: "Dans « Les preuves sont trop minces », le mot « minces » est employé au sens :",
                options: ["Figuré", "Propre", "Contraire"],
                correctOption: "Figuré",
                explanation: "Une preuve n'a pas d'épaisseur : le sens est détourné, né d'une comparaison avec une cloison mince.",
              },
              {
                title: "Comprendre une expression",
                prompt: "Que signifie « donner un coup de pouce » ?",
                options: ["Aider", "Frapper", "Pousser quelqu'un"],
                correctOption: "Aider",
                explanation: "Donner un coup de pouce, c'est apporter son aide.",
              },
            ],
            exercises: [
              {
                question: "Que signifie l'expression « avoir les yeux plus gros que le ventre » ?",
                options: [
                  "Penser, à tort, qu'on a très faim",
                  "Avoir très faim après un repas",
                  "Voir très loin",
                ],
                correctOption: "Penser, à tort, qu'on a très faim",
                sentenceComplete: "Avoir les yeux plus gros que le ventre, c'est croire qu'on va tout manger alors qu'on n'a pas si faim.",
                explanationSteps: [
                  "L'expression utilise le sens figuré des yeux et du ventre.",
                  "Elle signifie : penser, à tort, qu'on a très faim (et se servir trop).",
                ],
              },
            ],
          },
          {
            number: 3,
            slug: "cm2-vocab-07-les-niveaux-de-langage",
            title: "Les niveaux de langage",
            objective:
              "Reconnaître les niveaux de langage familier, courant et soutenu, et choisir celui qui convient à la situation.",
            rule: "Selon la personne à qui l'on s'adresse et le lieu où l'on se trouve, on emploie un niveau de langage différent : le langage populaire ou familier (le bidon, se grouiller, se casser la figure, causer), le langage courant (le ventre, se dépêcher, un ennui) et le langage soutenu (l'abdomen, l'estomac, converser, choir, un désagrément). Un même mot ou une même idée peut donc se dire de plusieurs façons selon le niveau de langage choisi.",
            examples: [
              { label: "Familier / courant / soutenu", sentence: "le bidon (fam.) / le ventre (cour.) / l'abdomen, l'estomac (sout.)" },
              { label: "Se dépêcher", sentence: "se grouiller (fam.) / se dépêcher (cour.) / se hâter (sout.)" },
              { label: "Tomber", sentence: "se casser la figure (fam.) / tomber (cour.) / choir (sout.)" },
              { label: "Parler", sentence: "causer (fam.) / discuter (cour.) / converser (sout.)" },
              { label: "Un ennui", sentence: "un ennui (cour.) / un désagrément (sout.)" },
            ],
            tip: "Le niveau de langage dépend de la situation : on n'écrit pas à sa grand-mère comme on parle à ses amis dans la cour.",
            quickCheck: {
              question: "Quel mot appartient au langage soutenu ?",
              options: ["L'abdomen", "Le bidon", "Le ventre"],
              correctOption: "L'abdomen",
            },
            activities: [
              {
                title: "Niveau de langage",
                prompt: "Comment dit-on « se grouiller » en langage soutenu ?",
                options: ["Se hâter", "Se dépêcher", "Se bousculer"],
                correctOption: "Se hâter",
                explanation: "« Se grouiller » est familier, « se dépêcher » courant, « se hâter » soutenu.",
              },
              {
                title: "Niveau de langage",
                prompt: "À quel niveau appartient le mot « bidon » ?",
                options: ["Familier", "Soutenu", "Courant"],
                correctOption: "Familier",
                explanation: "« Bidon » est un mot du langage familier pour désigner le ventre.",
              },
            ],
            exercises: [
              {
                question: "Quel mot du langage soutenu peut remplacer « un ennui » ?",
                options: ["Un désagrément", "Un souci", "Un problème"],
                correctOption: "Un désagrément",
                sentenceComplete: "Un désagrément est un ennui exprimé dans un langage soutenu.",
                explanationSteps: [
                  "« Un ennui » appartient au langage courant.",
                  "Au langage soutenu, on emploie « un désagrément ».",
                ],
              },
            ],
          },
          {
            number: 4,
            slug: "cm2-vocab-08-interjections-onomatopees",
            title: "Interjections / onomatopées",
            objective:
              "Distinguer l'interjection de l'onomatopée et comprendre leur valeur expressive.",
            rule: "Une onomatopée est une interjection dont le son imite l'action qu'il représente : crac, plouf, boum, toc-toc... Une interjection est un mot qui exprime un sentiment, une émotion, un ordre : oh, chut, bravo, hélas, zut... Interjections et onomatopées sont invariables et souvent suivies d'un point d'exclamation.",
            examples: [
              { label: "Onomatopées", sentence: "crac, plouf, boum, toc-toc" },
              { label: "Interjections", sentence: "oh, chut, bravo, hélas, zut" },
              { label: "Imiter une action", sentence: "Plouf ! Le caillou est tombé dans l'eau." },
              { label: "Exprimer un ordre", sentence: "Chut ! Les élèves travaillent." },
              { label: "Exprimer une émotion", sentence: "Bravo ! Quel magnifique numéro !" },
            ],
            tip: "L'onomatopée imite un bruit (plouf, crac) ; l'interjection exprime un sentiment ou un ordre (chut, bravo).",
            quickCheck: {
              question: "Quel mot est une onomatopée ?",
              options: ["Plouf", "Chut", "Bravo"],
              correctOption: "Plouf",
            },
            activities: [
              {
                title: "Onomatopée ou interjection ?",
                prompt: "Le mot « crac » est plutôt :",
                options: ["Une onomatopée", "Un adjectif", "Un adverbe"],
                correctOption: "Une onomatopée",
                explanation: "« Crac » imite le bruit d'un objet qui se casse : c'est une onomatopée.",
              },
              {
                title: "Comprendre une interjection",
                prompt: "Qu'exprime l'interjection « Chut ! » ?",
                options: ["Un ordre : se taire", "Un sentiment de joie", "Un bruit de chute"],
                correctOption: "Un ordre : se taire",
                explanation: "« Chut ! » est une interjection qui demande le silence.",
              },
            ],
            exercises: [
              {
                question: "Quelle interjection exprime la joie devant un exploit ?",
                options: ["Bravo", "Hélas", "Zut"],
                correctOption: "Bravo",
                sentenceComplete: "Bravo ! Tu as réussi ton exercice !",
                explanationSteps: [
                  "Les interjections expriment un sentiment, une émotion ou un ordre.",
                  "« Bravo » exprime l'admiration et la joie ; « hélas » la tristesse et « zut » le mécontentement.",
                ],
              },
            ],
          },
          {
            number: 5,
            slug: "cm2-vocab-09-les-expressions-comparatives",
            title: "Les expressions comparatives",
            objective:
              "Comprendre et employer des expressions comparatives imagées construites avec des noms d'animaux.",
            rule: "Les expressions comparatives sont des expressions imagées qui comparent une personne ou une chose à un animal : doux comme un agneau ; têtu comme un âne, une mule ; chargé comme un baudet ; fort comme un bœuf, un cheval ; sauter comme un cabri ; curieux comme une chèvre ; être comme chien et chat ; sale comme un cochon ; dormir comme une marmotte, un loir ; frisé comme un mouton ; rusé comme un renard ; myope comme une taupe ; jaloux comme un tigre ; pleurer comme un veau ; gai comme un pinson ; noir comme un corbeau ; siffler comme un merle ; fier comme un paon, un coq ; bavard comme une pie ; bête comme une oie.",
            examples: [
              { label: "Doux", sentence: "doux comme un agneau" },
              { label: "Têtu", sentence: "têtu comme un âne, une mule" },
              { label: "Rusé", sentence: "rusé comme un renard" },
              { label: "Dormir", sentence: "dormir comme une marmotte, un loir" },
              { label: "Bavard", sentence: "bavard comme une pie" },
              { label: "Fier", sentence: "fier comme un paon, un coq" },
            ],
            tip: "Ces expressions comparent un défaut ou une qualité à un animal : « être comme chien et chat » signifie se disputer sans cesse.",
            quickCheck: {
              question: "Que signifie « rusé comme un renard » ?",
              options: ["Très malin", "Très endormi", "Très bavard"],
              correctOption: "Très malin",
            },
            activities: [
              {
                title: "Retrouver l'animal",
                prompt: "Complète : « bavard comme une ... »",
                options: ["pie", "marmotte", "taupe"],
                correctOption: "pie",
                explanation: "On dit « bavard comme une pie ».",
              },
              {
                title: "Comprendre l'expression",
                prompt: "Que signifie « être comme chien et chat » ?",
                options: ["Se disputer sans cesse", "S'aimer tendrement", "Dormir toute la journée"],
                correctOption: "Se disputer sans cesse",
                explanation: "Deux personnes comme chien et chat se chamaillent sans arrêt.",
              },
            ],
            exercises: [
              {
                question: "Complète : « Il dort comme une ... »",
                options: ["marmotte", "pie", "oie"],
                correctOption: "marmotte",
                sentenceComplete: "Il dort comme une marmotte : rien ne le réveille.",
                explanationSteps: [
                  "L'expression comparative unit un verbe et un animal par « comme ».",
                  "On dit « dormir comme une marmotte » ou « comme un loir » pour quelqu'un qui dort profondément.",
                ],
              },
            ],
          },
          {
            number: 6,
            slug: "cm2-vocab-10-dictons-et-proverbes",
            title: "Dictons et proverbes",
            objective:
              "Comprendre le sens imagé de quelques dictons et proverbes.",
            rule: "Un dicton ou un proverbe est une courte phrase imagée qui donne une règle de morale ou bien qui énonce une observation populaire. Exemples : À bon chat, bon rat (l'attaquant a trouvé un adversaire à sa taille, le combat est égal) ; Chat échaudé craint l'eau froide (une expérience douloureuse rend très méfiant) ; La nuit, tous les chats sont gris (la nuit, tout se ressemble) ; Quand le chat n'est pas là, les souris dansent (quand le chef n'est pas là, les subordonnés en profitent) ; Il ne faut pas réveiller le chat qui dort (il ne faut pas réveiller une ancienne querelle).",
            examples: [
              { label: "À bon chat, bon rat.", sentence: "L'attaquant a trouvé un adversaire à sa taille, le combat est égal." },
              { label: "Chat échaudé craint l'eau froide.", sentence: "Une expérience douloureuse rend très méfiant." },
              { label: "La nuit, tous les chats sont gris.", sentence: "La nuit, tout se ressemble." },
              { label: "Quand le chat n'est pas là, les souris dansent.", sentence: "Quand le chef n'est pas là, les subordonnés en profitent." },
              { label: "Il ne faut pas réveiller le chat qui dort.", sentence: "Il ne faut pas réveiller une ancienne querelle." },
            ],
            tip: "Un proverbe donne une leçon de morale ou une observation populaire sous forme d'image : il faut souvent deviner ce que l'image veut dire.",
            quickCheck: {
              question: "Que signifie « La nuit, tous les chats sont gris » ?",
              options: ["La nuit, tout se ressemble", "Les chats sortent la nuit", "Les chats gris dorment le jour"],
              correctOption: "La nuit, tout se ressemble",
            },
            activities: [
              {
                title: "Comprendre un proverbe",
                prompt: "Que signifie « Chat échaudé craint l'eau froide » ?",
                options: [
                  "Une expérience douloureuse rend très méfiant",
                  "Les chats n'aiment pas se laver",
                  "L'eau froide est dangereuse la nuit",
                ],
                correctOption: "Une expérience douloureuse rend très méfiant",
                explanation: "Celui qui a été brûlé une fois se méfie ensuite : l'expérience rend prudent.",
              },
              {
                title: "Comprendre un proverbe",
                prompt: "Que signifie « Quand le chat n'est pas là, les souris dansent » ?",
                options: [
                  "Quand le chef n'est pas là, les subordonnés en profitent",
                  "Les souris ont peur des chats",
                  "Les souris sortent toujours la nuit",
                ],
                correctOption: "Quand le chef n'est pas là, les subordonnés en profitent",
                explanation: "Le chat représente le chef : en son absence, les autres font ce qu'ils veulent.",
              },
            ],
            exercises: [
              {
                question: "Que signifie « Il ne faut pas réveiller le chat qui dort » ?",
                options: [
                  "Il ne faut pas réveiller une ancienne querelle",
                  "Il faut laisser dormir les animaux",
                  "Il ne faut pas se lever trop tôt",
                ],
                correctOption: "Il ne faut pas réveiller une ancienne querelle",
                sentenceComplete: "Il ne faut pas réveiller le chat qui dort : il ne faut pas remettre en cause une vieille dispute.",
                explanationSteps: [
                  "Le proverbe emploie une image : le chat endormi représente une ancienne querelle.",
                  "Il conseille de ne pas relancer un vieux conflit.",
                ],
              },
            ],
          },
          {
            number: 7,
            slug: "cm2-vocab-11-autour-de-themes",
            title: "Autour de thèmes",
            objective:
              "Regrouper et classer des mots par thème pour enrichir son vocabulaire.",
            rule: "On peut regrouper le vocabulaire par thèmes : la santé, les verbes du dialogue, le rire, les sentiments, les caractères, le commerce, le théâtre, la musique, le monde du spectacle, la presse, le tourisme, la navigation, les véhicules, les oiseaux, l'équitation... Autour d'un thème, on trouve des noms, des adjectifs et des verbes qui s'emploient dans le même domaine. Regrouper les mots par thème aide à enrichir son vocabulaire et à mieux écrire.",
            examples: [
              { label: "Les sentiments", sentence: "la joie, la peur, la colère, la tristesse, l'admiration" },
              { label: "Les verbes du dialogue", sentence: "dire, répondre, demander, s'exclamer, murmurer, chuchoter" },
              { label: "Le rire", sentence: "rire, sourire, éclater de rire, pouffer, un fou rire" },
              { label: "La navigation", sentence: "un port, une voile, un mât, une coque, un capitaine" },
              { label: "Les oiseaux", sentence: "un merle, un pinson, un corbeau, une pie, un hibou" },
              { label: "L'équitation", sentence: "un cheval, une selle, un étrier, une bride, un cavalier" },
            ],
            tip: "Quand tu écris sur un thème, note d'abord les mots du thème dans un carnet : tu éviteras les répétitions.",
            quickCheck: {
              question: "Quel mot appartient au thème de la navigation ?",
              options: ["Un mât", "Un étrier", "Un pinceau"],
              correctOption: "Un mât",
            },
            activities: [
              {
                title: "Mots du même thème",
                prompt: "Quel mot appartient au thème de l'équitation ?",
                options: ["Un étrier", "Un mât", "Un violon"],
                correctOption: "Un étrier",
                explanation: "L'étrier est un accessoire du cavalier et du cheval : il appartient au thème de l'équitation.",
              },
              {
                title: "Mots du même thème",
                prompt: "Quel mot appartient au thème de la musique ?",
                options: ["Une partition", "Une voile", "Un projecteur"],
                correctOption: "Une partition",
                explanation: "La partition est un texte musical : elle appartient au thème de la musique.",
              },
            ],
            exercises: [
              {
                question: "Quel mot est un verbe du dialogue ?",
                options: ["Murmurer", "Courir", "Manger"],
                correctOption: "Murmurer",
                sentenceComplete: "Murmurer est un verbe qui introduit les paroles des personnages dans un dialogue.",
                explanationSteps: [
                  "Les verbes du dialogue servent à rapporter les paroles : dire, répondre, demander, murmurer...",
                  "« Murmurer » est un verbe de parole : il fait partie du thème des verbes du dialogue.",
                ],
              },
            ],
          },
          {
            number: 8,
            slug: "cm2-vocab-12-lexique-de-la-classe",
            title: "Lexique de la classe",
            objective:
              "Savoir utiliser un lexique classé par thème ou par ordre alphabétique pour enrichir son vocabulaire.",
            rule: "Le lexique de la classe regroupe, par thème, les mots que l'on rencontre dans les manuels et les albums. Les mots y sont classés par ordre alphabétique ou par thème, avec leur définition et parfois un exemple. Pour utiliser le lexique : je repère le thème ou la lettre initiale du mot, je lis la définition, puis je réemploie le mot dans une phrase pour me l'approprier.",
            examples: [
              { label: "Classement alphabétique", sentence: "Les mots sont rangés de A à Z." },
              { label: "Classement par thème", sentence: "Les mots d'un même domaine sont regroupés." },
              { label: "Définition et exemple", sentence: "Le vocabulaire est l'ensemble des mots qu'une personne connaît. Exemple : Il enrichit son vocabulaire en lisant." },
              { label: "Réemployer", sentence: "J'écris une phrase avec le mot nouveau pour le retenir." },
            ],
            tip: "Un lexique se consulte comme un dictionnaire : repère le thème ou la première lettre, lis la définition et recopie le mot dans ton carnet.",
            quickCheck: {
              question: "Comment sont classés les mots dans un lexique alphabétique ?",
              options: ["De A à Z", "Par nombre de lettres", "Par ordre de difficulté"],
              correctOption: "De A à Z",
            },
            activities: [
              {
                title: "Utiliser le lexique",
                prompt: "Pour trouver le mot « navigation » dans un lexique alphabétique, tu cherches à la lettre :",
                options: ["N", "M", "V"],
                correctOption: "N",
                explanation: "Dans un classement alphabétique, on cherche à la première lettre du mot : N comme navigation.",
              },
              {
                title: "Retenir un mot",
                prompt: "Que faire après avoir lu la définition d'un mot nouveau dans le lexique ?",
                options: [
                  "Le recopier et l'employer dans une phrase",
                  "L'oublier aussitôt",
                  "Le rayer du lexique",
                ],
                correctOption: "Le recopier et l'employer dans une phrase",
                explanation: "Réemployer le mot dans une phrase aide à le retenir et à l'intégrer à son vocabulaire.",
              },
            ],
            exercises: [
              {
                question: "Que trouve-t-on généralement dans un lexique de la classe ?",
                options: [
                  "Des mots classés par thème avec leur définition",
                  "Uniquement des images",
                  "Des exercices de calcul",
                ],
                correctOption: "Des mots classés par thème avec leur définition",
                sentenceComplete: "Le lexique de la classe regroupe des mots classés par thème avec leur définition.",
                explanationSteps: [
                  "Un lexique est un petit dictionnaire thématique.",
                  "On y trouve des mots, leur définition et parfois des exemples pour bien les comprendre.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
