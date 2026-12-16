import type { CoreTranslationBundle } from './types';

export const fr: CoreTranslationBundle = {
  code: 'fr',
  languageName: 'Français',
  changeLanguage: 'Langue',
  modal: {
    kicker: 'Bienvenue sur Bin There, Done That',
    title: 'Choisissez votre langue',
    subtitle:
      'Choisissez une langue pour apprendre le tri sélectif, jouer à notre aventure écolo 8 bits et découvrir le bénévolat en Indonésie.',
    continueBtn: 'Commencer',
  },
  nav: {
    learn: 'Apprendre',
    guide: 'Guide de tri',
    game: 'Jeu histoire',
    volunteer: 'Bénévolat',
    charities: 'Dons',
    playStory: 'Jouer',
  },
  footer: {
    tagline: 'Tri malin des déchets & éducation écologique 8 bits pour l’Indonésie',
  },
  learn: {
    heroKicker: 'Bin There, Done That · Guide Écolo',
    heroTitle: 'Triez avec sagesse, gardez l’Indonésie florissante',
    heroBody:
      'Chaque peau de banane compostée, chaque bouteille rincée pour une Bank Sampah locale et chaque pile rangée en sécurité protège les rivières, forêts et jardins d’Indonésie. Explorez notre guide pixelisé et lancez l’aventure 8 bits !',
    heroPrimaryCta: 'Jouer au jeu histoire pixel',
    heroSecondaryCta: 'Bénévolat en Indonésie',
    heroStats: ['4 filières de tri', 'Histoire 8 bits en 5 chapitres', '11 collectifs locaux'],
    heroSceneHeader: 'Parc Éco-Village d’Indonésie · Scène 8 bits',
    heroSceneTag: 'Bacs Organique + Recyclable',
    natureImpact: {
      soil: {
        stat: '50 %+ Organique',
        title: 'Nourrir les jardins, pas les décharges',
        detail:
          'Plus de la moitié des déchets ménagers en Indonésie sont des restes organiques pouvant enrichir les sols au lieu de produire du méthane.',
      },
      rivers: {
        stat: 'Rivières propres',
        title: 'Garder les eaux limpides',
        detail:
          'Trier les plastiques secs et éviter les sacs jetables empêche les pluies de mousson d’emporter les déchets vers les rivières et les récifs.',
      },
      forests: {
        stat: 'Moins de papier neuf',
        title: 'Protéger les forêts tropicales',
        detail:
          'Garder cartons et cahiers secs et séparés des restes humides permet aux banques de déchets de recycler les fibres encore et encore.',
      },
      community: {
        stat: '10 000+ Banques de déchets',
        title: 'Cultiver des villages circulaires',
        detail:
          'Les groupes Bank Sampah partout en Indonésie transforment les recyclables propres en épargne locale et en parcs plus verts.',
      },
    },
    guideKicker: '01. Station de tri Pilah Sampah',
    guideTitle: 'Découvrez les quatre bacs écolos du quotidien',
    guideSubtitle:
      'Cliquez sur un bac pixelisé ci-dessous pour voir ce qui y va, les gestes de préparation et comment le tri redonne vie aux matières.',
    breakdownPrefix: 'Dégradation',
    commonItemsHeading: 'Objets courants du quotidien',
    prepStepsHeading: 'Préparation rapide avant le tri',
    breakdownLabel: 'Temps de dégradation naturelle',
    transformsLabel: 'Ce que cela devient',
    whyMattersLabel: 'Pourquoi séparer compte',
    categories: {
      organic: {
        name: 'Déchets Organiques',
        binLabel: 'Bac Vert',
        tagline: 'Restes alimentaires naturels et végétaux qui rendent des nutriments à la terre.',
        decompositionTime: '2 semaines – 3 mois',
        examples: [
          'Épluchures de fruits et légumes',
          'Marc de café et feuilles de thé',
          'Feuilles mortes et petites brindilles',
          'Riz et restes de repas',
        ],
        prepSteps: [
          'Égouttez le bouillon ou la sauce avant de déposer les restes au bac organique.',
          'Retirez d’abord élastiques, emballages plastiques et autocollants sur les fruits.',
          'Coupez les grosses peaux en morceaux pour le compost maison ou un trou biopori.',
        ],
        whatItBecomes: 'Compost riche pour le jardin, nettoyant liquide éco-enzyme ou nourriture de compost.',
        whyItMatters:
          'Les déchets organiques représentent plus de la moitié des poubelles. Les écarter des décharges réduit le méthane et garde les recyclables secs.',
      },
      recyclable: {
        name: 'Inorganiques Recyclables',
        binLabel: 'Bac Jaune',
        tagline: 'Plastiques propres, papiers, verre et métaux transformables en nouveaux objets.',
        decompositionTime: '50 – 500 ans dans la nature',
        examples: [
          'Bouteilles PET et bidons HDPE rincés',
          'Cartons propres et cahiers',
          'Canettes en aluminium et boîtes de conserve',
          'Bouteilles et bocaux en verre intacts',
        ],
        prepSteps: [
          'Videz et rincez brièvement bouteilles ou canettes pour éviter les odeurs.',
          'Laissez sécher, aplatissez les cartons et écrasez les bouteilles pour gagner de la place.',
          'Apportez vos lots propres et triés à votre Bank Sampah de quartier.',
        ],
        whatItBecomes: 'Pâte à papier recyclée, fibres textiles, nouvelles canettes et verre fondu.',
        whyItMatters:
          'Les recyclables propres et secs ont une vraie valeur dans les banques de déchets et réduisent fortement le besoin de plastique neuf et de bois.',
      },
      b3: {
        name: 'Déchets Dangereux (B3)',
        binLabel: 'Point Rouge',
        tagline: 'Objets toxiques, inflammables ou chimiques à ne jamais mêler aux ordures courantes.',
        decompositionTime: 'Ne se dégrade jamais sûrement',
        examples: [
          'Piles AA / AAA usagées et batteries de téléphone',
          'Ampoules fluocompactes cassées et néons',
          'Médicaments périmés et aérosols',
          'Vieux chargeurs, câbles et petits appareils',
        ],
        prepSteps: [
          'Stockez piles et petits appareils dans un bocal sec fermé, à l’abri du soleil.',
          'Collez du ruban adhésif sur les bornes des piles usagées pour éviter toute étincelle.',
          'Déposez-les aux points municipaux B3, en magasin d’électronique ou banque certifiée.',
        ],
        whatItBecomes: 'Produits chimiques neutralisés et métaux rares récupérés (zinc, cuivre, lithium).',
        whyItMatters:
          'Une seule pile jetée peut libérer mercure, cadmium ou plomb dans les sols et les nappes phréatiques, polluant puits et cultures.',
      },
      residual: {
        name: 'Déchets Résiduels',
        binLabel: 'Bac Gris',
        tagline: 'Objets multicouches ou souillés qui ne sont ni compostables ni recyclables aujourd’hui.',
        decompositionTime: '100 – 450+ ans',
        examples: [
          'Sachets métallisés multicouches de café et snacks',
          'Papiers gras et mouchoirs usagés',
          'Couches jetables et déchets sanitaires',
          'Barquettes en polystyrène et éponges usées',
        ],
        prepSteps: [
          'Gardez les déchets résiduels à part pour ne pas souiller les recyclables propres.',
          'Emballez soigneusement les déchets hygiéniques avant de les jeter au bac gris.',
          'Meilleur réflexe : réduire le résiduel à la source grâce aux contenants rechargeables.',
        ],
        whatItBecomes: 'Décharge contrôlée ou combustible solide (RDF) lorsque des installations existent.',
        whyItMatters:
          'Réduire son bac gris est le meilleur signe d’un mode de vie sobre : chaque gourde ou serviette en tissu évite des déchets tenaces.',
      },
    },
    sandboxKicker: '02. Pratique Écolo Interactive',
    sandboxTitle: 'Triez les objets et faites pousser votre jardin pixel',
    sortedLabel: 'Triés',
    resetLabel: 'Réinitialiser',
    sandboxBoxTitle: 'Dans quel bac cela va-t-il ?',
    itemCounter: (c, t) => `Objet ${c} / ${t}`,
    sandboxPrompt: 'Cliquez sur le bon bac pixelisé ci-dessous :',
    sandboxEmptyHint: 'Choisissez un bac ci-dessus pour vérifier votre réponse et voir son temps de dégradation.',
    correctBinText: 'Bravo ! C’est le bon bac !',
    wrongBinPrefix: 'Va en fait dans',
    nextItemBtn: 'Objet suivant ▶',
    sandboxItems: {
      'banana-peel': {
        name: 'Peau de banane',
        tip: 'Parfaite pour le compost maison ou un trou biopori : se décompose en 2 à 4 semaines.',
        decomposeNote: '2–4 semaines',
      },
      'pet-bottle': {
        name: 'Bouteille d’eau rincée',
        tip: 'Videz-la, rincez-la et aplatissez-la afin que la Bank Sampah recycle la résine PET.',
        decomposeNote: '450 ans dans la nature',
      },
      'used-battery': {
        name: 'Pile AA usagée',
        tip: 'Contient des métaux lourds ! Scotchez les pôles et gardez-la au sec pour un point B3.',
        decomposeNote: 'Risque de fuite toxique',
      },
      'coffee-sachet': {
        name: 'Sachet de café aluminium',
        tip: 'Les couches plastique et alu sont difficiles à séparer. Préférez de grands formats rechargeables.',
        decomposeNote: '300+ ans',
      },
      'cardboard-box': {
        name: 'Carton de nouilles sec',
        tip: 'Pliez-le à plat et gardez-le sec : le carton propre est l’un des matériaux les plus faciles à recycler.',
        decomposeNote: '2 mois (mieux recyclé)',
      },
      'greasy-tissue': {
        name: 'Mouchoir gras',
        tip: 'L’huile abîme les fibres de papier recyclé : les papiers gras vont donc dans le bac résiduel.',
        decomposeNote: '2–4 semaines (non recyclable)',
      },
      'broken-cfl': {
        name: 'Ampoule CFL grillée',
        tip: 'Les ampoules fluocompactes contiennent des traces de mercure et nécessitent la filière B3.',
        decomposeNote: 'Verre et vapeur dangereux',
      },
      'coffee-grounds': {
        name: 'Marc de café',
        tip: 'Matière organique riche en azote que les plantes et vers de compost adorent.',
        decomposeNote: '3–6 semaines',
      },
    },
    gardenHeader: 'Jardin d’Éco-Gestes Quotidiens',
    gardenBloomed: (c, t) => `${c} / ${t} fleuris`,
    gardenTitle: 'Arrosez votre tournesol pixelisé !',
    gardenStages: [
      'Graine plantée · Cochez un geste pour l’arroser !',
      'Petite pousse · Beau début !',
      'Tige feuillue · Pousse vigoureusement !',
      'Bouton doré · Presque éclos !',
      'Beau tournesol · Jardin écolo florissant !',
    ],
    habits: {
      'habit-tumbler': 'Pris une gourde réutilisable au lieu d’acheter des boissons en bouteille',
      'habit-organic': 'Séparé les épluchures humides des papiers et plastiques secs',
      'habit-rinse': 'Vidé et rincé une bouteille ou un bocal avant de le mettre au Recyclage',
      'habit-bag': 'Apporté un sac en tissu ou tressé pour les courses ou le goûter',
    },
    play32BitBtn: 'Jouer à l’histoire 8 bits',
    bankKicker: '03. Économie Circulaire Locale',
    bankTitle: 'Comment fonctionne une Bank Sampah en Indonésie',
    bankSteps: [
      {
        step: '01. Trier et nettoyer chez soi',
        detail:
          'Séparez les recyclables secs (bouteilles PET, carton, canettes, verre) des déchets organiques humides et rincez les bouteilles.',
      },
      {
        step: '02. Peser à la Bank Sampah',
        detail:
          'Apportez vos lots triés à la banque de déchets du quartier, où les bénévoles pèsent chaque catégorie en toute transparence.',
      },
      {
        step: '03. Épargner et réduire les décharges',
        detail:
          'Chaque kilo devient une épargne communautaire tout en garantissant l’envoi de matières propres vers des recycleurs vérifiés.',
      },
    ],
    trophyHeader: 'Votre vitrine de trophées Histoire',
    bestScore: (s) => `Record : ${s} / 5`,
    ecoGuardianName: 'Gardien Écolo',
    ecoGuardianLocked: 'Obtenez 4–5 choix malins',
    wakeUpName: 'Signal d’Alerte',
    wakeUpLocked: 'Fin d’avertissement',
    unlockedPrefix: 'Débloqué',
  },
  game: {
    cartridgeTitle: 'Bin There, Done That · Histoire Écolo 8 bits',
    titleKicker: 'Aventure Point-and-Click 8 bits en 5 chapitres',
    titleHeading: 'L’Éco-Quête de Raka & Kiko',
    titleBody:
      'Cliquez sur le sentier pixelisé 8 bits pour marcher, examinez les objets lumineux pour trouver des indices et répondez aux questions directement dans la fenêtre de jeu. Obtenez 4–5 choix malins pour le badge Gardien Écolo, ou le badge Signal d’Alerte avec un guide sur l’importance du tri.',
    startBtn: 'Lancer l’aventure',
    guideBtn: 'Guide de tri',
    bestLabel: (s) => `Record : ${s} / 5`,
    unlockedLabel: 'Débloqué',
    chPrefix: 'CH',
    harmonyLabels: { starting: 'Début', growing: 'En essor', thriving: 'Florissant' },
    restartBtn: 'Recommencer',
    pathHint: 'Cliquez le chemin pour marcher · Cliquez un objet pour observer',
    questBadge: '! QUÊTE',
    pathGuidedTag: 'Aventure sur sentier',
    goToQuestionBtn: 'Aller à la question ▶',
    answerQuestionBtn: 'Répondre ▶',
    nextChapterBtn: 'Chapitre suivant ▶',
    unlockBadgeBtn: 'Voir le badge ▶',
    cluePrefix: 'Indice',
    questionPrefix: (n) => `Chapitre ${n} · Question`,
    smartChoicePrefix: 'Choix écolo malin',
    ecoCautionPrefix: 'Alerte écolo',
    floatingSmart: '+1 Choix malin',
    floatingCaution: 'Alerte écolo !',
    endingCartridgeGood: 'Badge spécial débloqué',
    endingCartridgeBad: 'Badge d’alerte débloqué',
    endingScore: (s, t) => `Score : ${s} / ${t}`,
    endingGoodKicker: 'Badge spécial débloqué · Penjaga Bumi',
    endingBadKicker: 'Badge d’alerte débloqué · Tanda Waspada',
    endingGoodTitle: 'Badge Gardien Écolo remporté !',
    endingBadTitle: 'Badge Signal d’Alerte : pourquoi le tri compte',
    endingSmartSummary: (s, t) => `Choix écolos malins : ${s} sur ${t}`,
    endingGoodBody:
      'Raka et Kiko fêtent votre réussite ! Vos choix malins ont gardé le plastique hors de la rivière, isolé les piles B3 dangereuses et aidé la Bank Sampah locale à prospérer.',
    endingBadBody:
      'Raka et Kiko ont repéré quelques raccourcis qui ont mêlé recyclables et nourriture, laissé du plastique près de la rivière ou mal jeté des déchets dangereux. Lisez le court guide ci-dessous et rejouez pour gagner le badge Gardien Écolo !',
    playAgainBtn: 'Rejouer',
    replayBadgeBtn: 'Rejouer pour Gardien Écolo',
    volunteerBtn: 'Bénévolat en Indonésie',
    whySortKicker: 'Pourquoi bien trier ses déchets est essentiel',
    whySortTitle: 'Que se passe-t-il quand les déchets ne sont pas triés ?',
    whySortIntro:
      'Mélanger déchets organiques humides, plastiques propres et produits dangereux cause de vrais dégâts aux quartiers et rivières d’Indonésie. Voici pourquoi les bons réflexes comptent chaque jour :',
    improveHeading: 'Choix de votre partie à améliorer la prochaine fois',
    chapterWord: 'Chapitre',
    recapHeading: 'Journal d’aventure (5 chapitres)',
    cautionaryReasons: [
      {
        title: '01. Les déchets mêlés créent du méthane en décharge',
        body: 'Lorsque les restes humides pourrissent sous des sacs plastiques dans les décharges (TPA) sans oxygène, ils libèrent du méthane et souillent papiers et plastiques recyclables.',
      },
      {
        title: '02. Les déchets B3 non triés polluent sols et eaux',
        body: 'Les objets dangereux comme les piles AA, ampoules CFL et vieux appareils laissent fuir plomb, mercure et cadmium vers les nappes phréatiques et puits locaux.',
      },
      {
        title: '03. Les plastiques libres bouchent les rivières et menacent la mer',
        body: 'Les fortes pluies tropicales emportent vite sacs et sachets vers les canaux et rivières, provoquant des inondations locales et envoyant des microplastiques sur les récifs.',
      },
      {
        title: '04. Trois gestes simples à adopter dès aujourd’hui',
        body: 'Gardez deux bacs chez vous (organique humide et recyclables secs), prenez une gourde et un sac en tissu pour vos courses et rangez les piles dans un bocal sec pour un point B3.',
      },
    ],
    chapters: {
      'pasar-pagi': {
        title: 'Marché du Matin',
        location: 'Étals de fruits et légumes du quartier',
        introLine:
          'Bonjour ! Cliquez le long de la rue pavée ou sur les étals pour explorer des indices, puis rejoignez la Caisse pour votre premier choix écolo.',
        hotspots: {
          'pasar-bag-clue': {
            label: 'Paniers tressés',
            dialogue:
              'Regardez ces paniers en bambou et sacs en tissu ! Un seul sac réutilisable solide remplace des centaines de sacs plastiques fins par an.',
          },
          'pasar-fruit-clue': {
            label: 'Caisse de fruits',
            dialogue:
              'Bu Sari met queues de mangues et feuilles de bananier dans son seau organique pour que son voisin en fasse du compost au lieu d’ordures.',
          },
          'pasar-decision': {
            label: 'Étal de Caisse',
            dialogue:
              'Nous avons acheté mangues, tempeh et légumes verts ! Le vendeur saisit quatre sacs plastiques fins pour emballer chaque produit. Que faire ?',
            choices: {
              'pasar-good': {
                label: 'Utiliser notre sac en tissu réutilisable et y glisser les légumes directement',
                outcomeText:
                  'Bravo ! Vous venez d’éviter que quatre sacs plastiques jetables ne finissent dans les caniveaux et rivières.',
                lessonSummary: 'Apporter un sac réutilisable stoppe le déchet plastique à la source.',
                consequenceTag: 'Sacs plastiques évités',
              },
              'pasar-bad-1': {
                label: 'Prendre les quatre sacs plastiques car ils sont gratuits et rapides',
                outcomeText:
                  'Les sacs fins du marché se déchirent vite et sont rarement recyclés : la plupart finissent dans l’eau ou des siècles en décharge.',
                lessonSummary: 'Les sacs fins bouchent les égouts et se brisent en microplastiques.',
                consequenceTag: 'Plastique jetable ajouté',
              },
              'pasar-bad-2': {
                label: 'Demander des sacs plastiques doublés pour éviter toute fuite',
                outcomeText:
                  'Doubler les sacs crée huit sacs fins pour une petite course ! Un sac en tissu lavable avec une petite boîte est bien plus efficace.',
                lessonSummary: 'Doubler les sacs multiplie un plastique sans valeur refusé par les banques.',
                consequenceTag: 'Suremballage plastique',
              },
            },
          },
        },
      },
      'school-yard': {
        title: 'Cantine Scolaire',
        location: 'Cour et préau du déjeuner',
        introLine:
          'La pause déjeuner est finie ! Traversez la cour pavée pour voir la Fontaine à eau et les Bacs de tri, puis rejoignez la Table.',
        hotspots: {
          'school-refill-clue': {
            label: 'Fontaine à eau',
            dialogue:
              'Apporter sa propre gourde à la station de remplissage économise environ 150 gobelets plastiques jetables en une seule année scolaire !',
          },
          'school-bins-clue': {
            label: 'Bacs de tri',
            dialogue:
              'Rappel : vert pour les restes alimentaires et feuilles de bananier, jaune pour les bouteilles propres et sèches, gris pour les emballages gras.',
          },
          'school-decision': {
            label: 'Table du Déjeuner',
            dialogue:
              'Sur la table restent une demi-bouteille de thé sucré, du riz et un emballage métallisé gras. Comment débarrasser ?',
            choices: {
              'school-bad-1': {
                label: 'Tout jeter ensemble dans la poubelle la plus proche pour vite retourner en classe',
                outcomeText:
                  'Oh non ! Le thé s’est renversé sur le papier et le plastique du bac, gâchant tous les recyclables propres qui partent en décharge.',
                lessonSummary: 'Liquides et restes dans un bac sec ruinent des lots entiers de recyclables.',
                consequenceTag: 'Recyclables contaminés',
              },
              'school-good': {
                label: 'Vider la bouteille, riz au Vert, bouteille propre au Jaune, emballage au Gris',
                outcomeText:
                  'Tri impeccable ! Vide et sèche, la bouteille pourra vraiment être recyclée par la banque scolaire.',
                lessonSummary: 'Vider les liquides et viser le bon bac garde les filières propres.',
                consequenceTag: 'Tri propre en 3 flux',
              },
              'school-bad-2': {
                label: 'Mettre l’emballage gras et la bouteille pleine ensemble dans le bac Jaune',
                outcomeText:
                  'Erreur fréquente ! Les sachets multicouches gras sont résiduels : au bac jaune, ils souillent les plastiques propres.',
                lessonSummary: 'Les sachets métallisés multicouches vont au Résiduel, pas au bac Jaune.',
                consequenceTag: 'Erreur de recyclage',
              },
            },
          },
        },
      },
      'riverside-path': {
        title: 'Passerelle de la Rivière',
        location: 'Ruisseau du village et pont en bois',
        introLine:
          'En rentrant, suivez le sentier et traversez la passerelle en bois ! Cliquez sur les objets près de l’eau et sur l’autre rive.',
        hotspots: {
          'river-barrier-clue': {
            label: 'Barrière à déchets',
            dialogue:
              'Les équipes fluviales en Indonésie posent ces barrières flottantes pour stopper le plastique avant l’océan : chaque déchet ramassé sur terre compte !',
          },
          'river-bottles-clue': {
            label: 'Bouteilles à la dérive',
            dialogue:
              'Ces bouteilles ont glissé d’un caniveau après l’averse d’hier soir. Poissons et tortues confondent souvent le plastique souple avec de la nourriture.',
          },
          'river-decision': {
            label: 'Tas de Déchets',
            dialogue:
              'Un tas de bouteilles plastiques sèches et d’emballages traîne sur l’autre rive avant la pluie de l’après-midi. Que faisons-nous ?',
            choices: {
              'river-bad-1': {
                label: 'Pousser le tas dans les hautes herbes pour que le sentier ait l’air propre',
                outcomeText:
                  'Cacher des déchets dans les buissons ne les fait pas disparaître : la pluie de ce soir les entraînera droit vers la rivière et la mer.',
                lessonSummary: 'Les déchets cachés au bord du chemin filent dans la rivière dès la pluie.',
                consequenceTag: 'Risque de pollution fluviale',
              },
              'river-bad-2': {
                label: 'Les laisser là puisque c’est quelqu’un d’autre qui les a jetés',
                outcomeText:
                  'Si chacun attend les autres, les déchets s’accumulent vite sur les berges et bouchent les drains pendant la mousson.',
                lessonSummary: 'Prendre soin du quartier commence par ramasser sûrement même de petits déchets.',
                consequenceTag: 'Déchets laissés sur la berge',
              },
              'river-good': {
                label: 'Ramasser les bouteilles sèches dans notre sac pour recycler et jeter les emballages',
                outcomeText:
                  'Geste héroïque ! Vous avez écarté le plastique du ruisseau et montré aux voisins combien il est simple de protéger une rivière partagée.',
                lessonSummary: 'Collecter les plastiques secs des berges protège la faune et les océans.',
                consequenceTag: 'Berge protégée',
              },
            },
          },
        },
      },
      'home-kitchen': {
        title: 'Cuisine Familiale',
        location: 'Cuisine et véranda du jardin',
        introLine:
          'De retour à la maison ! Traversez le carrelage de la cuisine vers le Bol de Légumes et le Bocal d’Huile, puis inspectez les Vieilles Piles.',
        hotspots: {
          'kitchen-compost-clue': {
            label: 'Bol de Légumes',
            dialogue:
              'Fanes de carottes, échalotes et coquilles d’œufs vont dans notre bio-seau fermé, jamais scellés dans un sac plastique d’ordures mixtes.',
          },
          'kitchen-oil-clue': {
            label: 'Bocal d’Huile',
            dialogue:
              'Ne versez jamais l’huile de friture usagée (minyak jelantah) dans l’évier ! Refroidie en bouteille, elle devient biocarburant ou éco-savon.',
          },
          'kitchen-decision': {
            label: 'Vieilles Piles',
            dialogue:
              'Notre lampe torche ne marche plus et contient quatre piles AA usées. Comment devons-nous nous en débarrasser ?',
            choices: {
              'kitchen-good': {
                label: 'Scotcher les bornes et les ranger dans un bocal B3 étiqueté pour dépôt dangereux',
                outcomeText:
                  'Brillant ! Traiter les piles comme déchets dangereux B3 garde les métaux lourds loin de nos sols et de l’eau potable.',
                lessonSummary: 'Les piles sont des déchets dangereux B3 à isoler pour un dépôt dédié.',
                consequenceTag: 'Fuite toxique évitée',
              },
              'kitchen-bad-1': {
                label: 'Les glisser dans la poubelle normale de cuisine : elles sont toutes petites',
                outcomeText:
                  'Même minuscules, les piles se corrodent en décharge et libèrent cadmium, zinc et mercure toxiques dans les nappes phréatiques.',
                lessonSummary: 'Les petites piles libèrent aussi des métaux lourds nocifs en décharge ordinaire.',
                consequenceTag: 'Déchet B3 mélangé',
              },
              'kitchen-bad-2': {
                label: 'Les mettre dans le bac Jaune Recyclable avec les canettes en aluminium',
                outcomeText:
                  'Attention ! Les piles ménagères sont des déchets dangereux B3 pouvant déclencher des départs de feu dans les camions de tri.',
                lessonSummary: 'Les piles ne vont pas au bac jaune classique : elles exigent la filière B3.',
                consequenceTag: 'Danger de tri B3',
              },
            },
          },
        },
      },
      'waste-bank': {
        title: 'Banque de Déchets',
        location: 'Jardin communautaire et pavillon de tri',
        introLine:
          'Dernière étape ! Suivez l’allée du jardin devant le Panneau Ne Pas Brûler et les Bacs à Compost jusqu’au Comptoir de Pesée.',
        hotspots: {
          'bank-burn-clue': {
            label: 'Panneau Ne Pas Brûler',
            dialogue:
              'Brûler du plastique et des déchets verts libère des dioxines toxiques et des fumées nocives pour les poumons : trier reste toujours plus sûr.',
          },
          'bank-decision': {
            label: 'Comptoir de Pesée',
            dialogue:
              'Nous avons des bouteilles PET propres aplaties, du carton sec et un sac d’épluchures de fruits. Comment conclure notre mission ?',
            choices: {
              'bank-bad-1': {
                label: 'Poser les trois sacs ensemble derrière la clôture pour rentrer vite chez nous',
                outcomeText:
                  'Abandonner des sacs non triés crée un tas malodorant qui attire les nuisibles et gâche le travail des bénévoles du quartier.',
                lessonSummary: 'Aller au bout du dépôt trié garantit que les matières soient vraiment recyclées.',
                consequenceTag: 'Dépôt non trié',
              },
              'bank-good': {
                label: 'Mettre les épluchures au Compost et peser bouteilles + carton propres à la Banque',
                outcomeText:
                  'Mission réussie ! Bouteilles et cartons sont crédités sur le livret communautaire et les épluchures nourriront le jardin !',
                lessonSummary: 'Composter l’organique et peser les recyclables propres boucle le cercle vertueux.',
                consequenceTag: 'Boucle circulaire réussie',
              },
              'bank-bad-2': {
                label: 'Brûler ensemble carton sec et plastique dans le jardin pour réduire le tas',
                outcomeText:
                  'Brûler du plastique libère des vapeurs chimiques dangereuses et des suies fines qui restent dans l’air et retombent sur les cultures.',
                lessonSummary: 'Brûler des déchets à l’air libre pollue gravement l’air : ne brûlez jamais de plastique.',
                consequenceTag: 'Brûlage toxique',
              },
            },
          },
          'bank-compost-clue': {
            label: 'Bacs à Compost',
            dialogue:
              'Sentez cette bonne odeur de terre fraîche ! Ces bacs en bois transforment feuilles et épluchures en engrais pour le jardin commun.',
          },
        },
      },
    },
  },
  volunteer: {
    kicker: 'Action Écologique Réelle · Indonésie',
    title: 'Opportunités de Bénévolat en Indonésie',
    subtitle:
      'Prêt à agir au-delà de l’écran ? Rejoignez des équipes indonésiennes de nettoyage de rivières, centres zéro déchet, mouvements jeunes et plantations de mangroves — chaque carte renvoie vers le site officiel.',
    prepLabel: 'Préparation',
    prepTips: [
      {
        title: 'Chaussures fermées & protection solaire',
        detail: 'Baskets solides ou bottes, chapeau et manches légères vous protègent sur les berges et plages.',
      },
      {
        title: 'Emportez une gourde rechargeable',
        detail: 'Restez hydraté sous la chaleur tropicale indonésienne sans créer de nouvelles bouteilles jetables.',
      },
      {
        title: 'Apportez des gants réutilisables',
        detail: 'Des gants épais en coton ou caoutchouc protègent vos mains en triant verre, canettes ou plastique.',
      },
    ],
    searchPlaceholder: 'Chercher une organisation, ville ou activité...',
    showingCount: (s, t) => `${s} / ${t} groupes affichés`,
    resetBtn: 'Réinitialiser',
    regionLabel: 'Région',
    focusLabel: 'Domaine',
    allRegions: 'Toutes régions',
    allFocus: 'Tous domaines',
    regions: {
      Nationwide: 'National',
      Bali: 'Bali',
      Java: 'Java',
      'Sulawesi & Eastern Indonesia': 'Sulawesi & Est',
    },
    focuses: {
      'River & Beach Cleanup': 'Nettoyage rivières & plages',
      'Waste Sorting & Recycling': 'Tri & recyclage',
      'Youth & Education': 'Jeunesse & éducation',
      Reforestation: 'Reforestation',
    },
    noMatchTitle: 'Aucun groupe correspondant trouvé',
    noMatchBody: 'Essayez de retirer un filtre ou de choisir une région plus large en Indonésie.',
    showAllBtn: 'Afficher toutes les organisations',
    howHelpLabel: 'Comment les bénévoles aident',
    visitWebsiteBtn: 'Visiter le site',
    orgs: {
      'sungai-watch': {
        summary:
          'Installe des barrières flottantes dans les rivières indonésiennes pour stopper le plastique avant l’océan et organise des nettoyages réguliers.',
        activities: ['Nettoyages hebdomadaires de rivières et plages', 'Tri du plastique collecté en station'],
      },
      'divers-clean-action': {
        summary:
          'Organisation marine portée par des jeunes menant nettoyages côtiers et sous-marins, recherche sur les déchets et sensibilisation.',
        activities: ['Nettoyages de côtes et d’îles', 'Bénévolat jeune et stages de recherche marine'],
      },
      waste4change: {
        summary:
          'Entreprise sociale de gestion responsable promouvant le tri zéro déchet en décharge, le dépôt recyclable et l’économie circulaire.',
        activities: ['Campagnes communautaires de tri', 'Stages durables et programme Send Your Waste'],
      },
      'role-zerowaste': {
        summary:
          'Gère un ZeroWaste Center interactif enseignant tri pratique, compostage, recyclage de savon et nettoyages mensuels de plages.',
        activities: ['Nettoyages mensuels de plages', 'Ateliers pratiques de compost et de tri'],
      },
      'pandawara-group': {
        summary:
          'Mouvement citoyen jeune mobilisant des milliers de bénévoles pour nettoyer rivières obstruées, canaux et côtes en Indonésie.',
        activities: ['Grands nettoyages publics de rivières', 'Actions locales de restauration des cours d’eau'],
      },
      'greeneration-foundation': {
        summary:
          'Fondation à but non lucratif promouvant consommation durable et tri responsable via les écoles et campagnes de jeunes.',
        activities: ['Programmes bénévoles d’éco-campagnes', 'Ateliers d’éducation environnementale'],
      },
      'bye-bye-plastic-bags': {
        summary:
          'Mouvement fondé par des élèves aidant les jeunes des villes indonésiennes à éliminer les sacs plastiques jetables.',
        activities: ['Rejoindre une antenne jeune locale', 'Présentations scolaires et échanges de sacs'],
      },
      lindungihutan: {
        summary:
          'Plateforme collaborative reliant les bénévoles à des plantations de mangroves côtières et restaurations forestières en Indonésie.',
        activities: ['Journées bénévoles d’arbres et mangroves', 'Collectes communautaires de conservation'],
      },
      'ecoranger-indonesia': {
        summary:
          'Collabore avec les habitants de sites côtiers touristiques pour créer des pôles de tri et garder les plages propres toute l’année.',
        activities: ['Pôles de tri sur sites touristiques', 'Sensibilisation locale au tourisme propre'],
      },
      'no-trash-triangle': {
        summary:
          'Protège les récifs du Triangle de Corail grâce à la collecte villageoise, aux barrières fluviales et aux clubs écolos scolaires.',
        activities: ['Nettoyages près des récifs côtiers', 'Collecte villageoise et ateliers scolaires'],
      },
      'world-cleanup-day-id': {
        summary:
          'Le plus grand mouvement annuel de nettoyage coordonné en Indonésie, reliant bénévoles, écoles et groupes via Indorelawan.',
        activities: ['Actions nationales annuelles de nettoyage', 'Coordination d’antennes locales'],
      },
    },
  },
};
