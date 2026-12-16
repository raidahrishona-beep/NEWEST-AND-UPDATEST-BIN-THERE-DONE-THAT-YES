import type { CoreTranslationBundle } from './types';

export const jam: CoreTranslationBundle = {
  code: 'jam',
  languageName: 'Patwa',
  changeLanguage: 'Langwij',
  modal: {
    kicker: 'Wah gwaan! Welkom a Bin There, Done That',
    title: 'Pik Yuh Langwij',
    subtitle:
      'Chuz di langwij yuh waan fi laan how fi saat out trash, play wi 8-bit eco game dem, an big up Indonesia volunteer kru dem.',
    continueBtn: 'Mek Wi Gwaan',
  },
  nav: {
    learn: 'Laan',
    guide: 'Bin Gaid',
    game: 'Eco Game Dem',
    volunteer: 'Voluntier',
    charities: 'Charity Dem',
    playStory: 'Play Game',
  },
  footer: {
    tagline: 'Smaat Trash Saatin & 8-Bit Eco Edyukieshan fi Indonesia',
  },
  learn: {
    heroKicker: 'Bin There, Done That · Eco Fiil Gaid',
    heroTitle: 'Saat Out Yuh Trash Propa, Mek Di Lan Stay Green & Irie',
    heroBody:
      'Evri banana skin weh yuh kompuos, evri bakl yuh wash out fi di luokal Bank Sampah, an evri bätri yuh kip sief a protek Indonesia riva, bush, an komyuniti gyaadn dem. Chek out wi piksel fiil gaid an play Story Adventure, Eco-Sniper, ar Trash Dash!',
    heroPrimaryCta: 'Play 8-Bit Eco Game Dem',
    heroSecondaryCta: 'Voluntier ina Indonesia',
    heroStats: ['4 Eco Trash Stiim', '3 Playabl 8-Bit Game', '11 Luokal Voluntier Kru'],
    heroSceneHeader: 'Indonesia Eco-Vilij Paak · 8-Bit Siin',
    heroSceneTag: 'Organic + Recyclable Bin Dem',
    natureImpact: {
      soil: {
        stat: '50%+ Organic',
        title: 'Fiid Di Gyaadn, Nuh Di Dump',
        detail:
          'Muor dan aaf a di yaad trash ina Indonesia a kichin fuud skrap weh kyahn rich up di dut insted a mek bad gas ina di dump.',
      },
      rivers: {
        stat: 'Kliin Riva & Wata',
        title: 'Kip Di Riva Dem A Fluo Kliin',
        detail:
          'Wen yuh saat out jrai plastik an lef out singgl-yuus skandal bag, di big rien naa wash trash go dong a riva an koral riif.',
      },
      forests: {
        stat: 'Les Nyu Piepa',
        title: 'Protek Di Big Bush & Trii Dem',
        detail:
          'Kip yuh kaadbuod an buk dem jrai an weh fram wet fuud so di luokal wies bangk kyahn risikl di piepa uova an uova.',
      },
      community: {
        stat: '10,000+ Wies Bangk',
        title: 'Bil Up Sirkula Vilij Dem',
        detail:
          'Komyuniti Bank Sampah kru aal uova Indonesia ton kliin saat-out plastik an piepa ina sievinz an griina paak fi evribadi.',
      },
    },
    guideKicker: '01. Pilah Sampah Saatin Stieshan',
    guideTitle: 'Miit Di Fuor Evridie Eco Bin Dem',
    guideSubtitle:
      'Klik pan eni piksel bin biluo fi si weh fi go iin deh, kwik prep tip, an how propa saatin gi bak laif tu di oert.',
    breakdownPrefix: 'Brek Dong',
    commonItemsHeading: 'Kaman Evridie Tingz',
    prepStepsHeading: 'Kwik Prep Bifuor Yuh Saat It',
    breakdownLabel: 'How Lang It Tek Fi Brek Dong',
    transformsLabel: 'Weh It Ton Ina',
    whyMattersLabel: 'Wai Di Saatin Ya So Impuotant',
    categories: {
      organic: {
        name: 'Organic Trash',
        binLabel: 'Griin Bin',
        tagline: 'Nachral fuud skrap an yaad liif weh go bak ina di dut fi fiid plaant.',
        decompositionTime: '2 wiik – 3 mont',
        examples: [
          'Fruut skin & vejtabl chriminz',
          'Kafi grong & luus tii liif',
          'Jrai liif & smaal gyaadn tik',
          'Lef-uova rais & kuk fuud',
        ],
        prepSteps: [
          'Jrien out eni eksträ suup ar graivi bifuor yuh chuo di skrap ina di griin bin.',
          'Tek aaf roba ban, plastik rapa, an fruut stika fos.',
          'Chap up big skin dem smaal if yuh a kompuos a yaad ar yuuz biopori huol.',
        ],
        whatItBecomes: 'Rich gyaadn kompuos, likwid eco-enzaym kliina, ar fiid fi blak suolja flai.',
        whyItMatters:
          'Organic trash mek up muor dan aaf a yaad trash ina Indonesia. Kip it outa di dump fi stap bad miitien gas an kip plastik kliin.',
      },
      recyclable: {
        name: 'Risiklabl Inorganic',
        binLabel: 'Yelo Bin',
        tagline: 'Kliin plastik, piepa, glaas, an tin weh kyahn mek bak ina nyu tingz.',
        decompositionTime: '50 – 500 ier ina niecha',
        examples: [
          'PET jringk bakl & wash-out plastik jog',
          'Kliin kaadbuod baks & nuotbuk',
          'Alyuminom suoda kyan & tin kyan',
          'Glaas bakl & huol fuud jaar',
        ],
        prepSteps: [
          'Emti out di bakl ar kyan an gi it a kwik rins so it nuh smel bad.',
          'Mek it jrai likl, den flatn di kaadbuod baks an skwiiz di plastik bakl fi siev spies.',
          'Kyaa di kliin saat-out bach go a yuh luokal Bank Sampah (Komyuniti Wies Bangk).',
        ],
        whatItBecomes: 'Risikl piepa polp, faiba fi bag, nyu alyuminom kyan, an melt-dong glaas bakl.',
        whyItMatters:
          'Kliin, jrai risiklabl tingz gat riil moni valyu a komyuniti wies bangk an kot dong pon nyu plastik an trii kotin.',
      },
      b3: {
        name: 'Dienjaros Yaad Trash (B3)',
        binLabel: 'Red Jrap-Aaf',
        tagline: 'Paizn, faia-risk, ar kemikal tingz weh neva fi miks wid evridie trash.',
        decompositionTime: 'Neva brek dong sief',
        examples: [
          'Yuuz AA / AAA bätri & fuon bätri',
          'Brok CFL bolb & fluoresent tyuub',
          'Ekspaya medisn & sprie kyan',
          'Uol chaaja, waia & smaal ilekchraniks',
        ],
        prepSteps: [
          'Kip bätri an e-wies ina jrai, kluoz jaar weh fram hat son.',
          'Tiep up di metal en dem pan yuuz bätri so dem nuh spaak faia.',
          'Jrap dem aaf a B3 kalekshan paint, ilekchraniks stuor, ar sertifai wies bangk.',
        ],
        whatItBecomes: 'Sief nyuuchralaiz kemikal an riekova rier metal laik zingk, kapa, an litiyom.',
        whyItMatters:
          'Jos wan bätri weh yuh chuo weh kyahn liik merkyuri ar led ina di dut an paizn gyaadn fuud an wata wel.',
      },
      residual: {
        name: 'Rezidyual Trash',
        binLabel: 'Grie Bin',
        tagline: 'Molti-lieya ar joti-up tingz weh kyaahn kompuos ar risikl rait nou.',
        decompositionTime: '100 – 450+ ier',
        examples: [
          'Molti-lieya kafi & snak fail sashie',
          'Griisi fuud-stien piepa & yuuz tishuu',
          'Dispuozabl pampaz & saniteri tingz',
          'Stairofuom baks & uol sponj',
        ],
        prepSteps: [
          'Kip rezidyual trash weh fram yuh kliin risiklabl tingz so dem nuh spail it.',
          'Rap up aijienik trash tait bifuor yuh put it ina di grie bin.',
          'Bes abit: kot dong rezidyual trash fram di staat bai yuuz rifilabl kantiena.',
        ],
        whatItBecomes: 'Manij lanfil ar speshalaiz RDF fyuwel weh fasiliti de-deh.',
        whyItMatters:
          'Wen yuh grie bin get smaala, dat shuo seh yuh a liv smaat—evri rifil bakl ar klaat napkin kip toban trash outa di dump.',
      },
    },
    sandboxKicker: '02. Intaraktiv Eco Praktis',
    sandboxTitle: 'Saat Out Tingz & Gruo Yuh Piksel Gyaadn',
    sortedLabel: 'Saat Out',
    resetLabel: 'Riset',
    sandboxBoxTitle: 'Weh Bin Dis Ya Fi Go Ina?',
    itemCounter: (c, t) => `Aitem ${c} / ${t}`,
    sandboxPrompt: 'Klik di rait piksel bin biluo:',
    sandboxEmptyHint:
      'Pik eni piksel bin up deh fi chek yuh ansa an si how lang dis ya ting tek fi brek dong.',
    correctBinText: 'Big up! Rait bin dat!',
    wrongBinPrefix: 'Dat akchuali bilang ina',
    nextItemBtn: 'Neks Aitem ▶',
    sandboxItems: {
      'banana-peel': {
        name: 'Banana Skin',
        tip: 'Bess fi yaad kompuos ar biopori huol—it brek dong ina jos 2–4 wiik.',
        decomposeNote: '2–4 wiik',
      },
      'pet-bottle': {
        name: 'Wash-Out Wata Bakl',
        tip: 'Emti, rins, an flatn it so yuh luokal Bank Sampah kyahn risikl di PET plastik.',
        decomposeNote: '450 ier if it lita',
      },
      'used-battery': {
        name: 'Ded AA Bätri',
        tip: 'Gat evi metal! Tiep di en dem an kip it ina jrai jaar fi B3 jrap-aaf baks.',
        decomposeNote: 'Taksik liik risk',
      },
      'coffee-sachet': {
        name: 'Fail Kafi Sashie',
        tip: 'Plastik an fail mix togeda aad fi separet. Bai biga rifil pak wen yuh kyahn.',
        decomposeNote: '300+ ier',
      },
      'cardboard-box': {
        name: 'Jrai Nuudl Kaatn',
        tip: 'Fuol it flat an kip it jrai—kliin kaadbuod a wan a di iizies ting fi risikl.',
        decomposeNote: '2 mont (beta risikl)',
      },
      'greasy-tissue': {
        name: 'Aili Fuud Tishuu',
        tip: 'Ail spail piepa risiklin faiba, so joti griisi tishuu fi go ina rezidyual.',
        decomposeNote: '2–4 wiik (nuh risiklabl)',
      },
      'broken-cfl': {
        name: 'Bon-Out CFL Bolb',
        tip: 'CFL bolb gat merkyuri viepa iin deh an niid B3 dienjaros anlin.',
        decomposeNote: 'Dienjaros glaas & viepa',
      },
      'coffee-grounds': {
        name: 'Bruu Kafi Grong',
        tip: 'Rich organic stuf weh plaant an kompuos worm dem lov bad!',
        decomposeNote: '3–6 wiik',
      },
    },
    gardenHeader: 'Evridie Eco-Abit Gyaadn',
    gardenBloomed: (c, t) => `${c} / ${t} Bluum`,
    gardenTitle: 'Wata Yuh Piksel Sonflawa!',
    gardenStages: [
      'Plaant Siid · Chek wan abit fi wata it!',
      'Taini Sprout · Nais staat!',
      'Liifi Stem · A gruo chrang!',
      'Soni Bod · Aamuos bluum!',
      'Ful Sonflawa · Eco Gyaadn A Shain!',
    ],
    habits: {
      'habit-tumbler': 'Kyaa yuh uon rifilabl tombla insted a bai bakl jringk',
      'habit-organic': 'Separet wet fuud skin fram jrai piepa an plastik bin',
      'habit-rinse': 'Emti an rins out wan bakl ar jaar bifuor put it ina Risiklabl',
      'habit-bag': 'Bring wan klaat ar wovn bag wen a go a maakit ar shap',
    },
    play32BitBtn: 'Play 8-Bit Eco Game Dem',
    bankKicker: '03. Komyuniti Sirkula Ikanami',
    bankTitle: 'How Indonesia Bank Sampah Wok',
    bankSteps: [
      {
        step: '01. Saat & Kliin a Yaad',
        detail:
          'Separet jrai risiklabl (PET bakl, kaadbuod, kyan, glaas) fram wet kichin skrap an gi bakl dem kwik rins.',
      },
      {
        step: '02. Wie It a Yuh Bank Sampah',
        detail:
          'Kyaa di saat-out bach go a yuh komyuniti wies bangk weh voluntier dem wie evri matirial kliin an fier.',
      },
      {
        step: '03. Mek Sievinz & Kot Dong Dump',
        detail:
          'Evri kiluogram ton ina komyuniti sievinz kredit wail kliin matirial riich riil risikla dem.',
      },
    ],
    trophyHeader: 'Yuh Eco Game Chuofi Shelf',
    bestScore: (s) => `Bes: ${s} / 5`,
    ecoGuardianName: 'Eco Gyaadian',
    ecoGuardianLocked: 'Skuor 4–5 ina eni game',
    wakeUpName: 'Wiek-Up Kaal',
    wakeUpLocked: 'Koshan endin',
    unlockedPrefix: 'Anlak',
  },
  game: {
    cartridgeTitle: 'Bin There, Done That · 8-Bit Eco Stuorimuod',
    titleKicker: '5-Chapta 8-Bit Klik-an-Paint Advencha',
    titleHeading: 'Raka & Kiko Eco Kwes',
    titleBody:
      'Klik eniweh pan di 8-bit piksel paat fi waak, chek out gluo-in piksel tingz fi eco kluu, an ansa kwestiyan rait ina di game windo. Skuor 4–5 smaat chais fi anlak di Eco Gyaadian Baj, ar get di Wiek-Up Kaal Baj wid a gaid pan wai trash saatin mata.',
    startBtn: 'Staat Advencha',
    guideBtn: 'Bin Gaid',
    bestLabel: (s) => `Bes: ${s} / 5`,
    unlockedLabel: 'Anlak',
    chPrefix: 'CH',
    harmonyLabels: { starting: 'A Staat', growing: 'A Gruo', thriving: 'A Shain' },
    restartBtn: 'Ristaat',
    pathHint: 'Klik di ruod fi waak · Klik tingz fi chek dem',
    questBadge: '! KWES',
    pathGuidedTag: 'Paat-Gaid Advencha',
    goToQuestionBtn: 'Go a Kwestiyan ▶',
    answerQuestionBtn: 'Ansa Kwestiyan ▶',
    nextChapterBtn: 'Neks Chapta ▶',
    unlockBadgeBtn: 'Anlak Baj ▶',
    cluePrefix: 'Kluu',
    questionPrefix: (n) => `Chapta ${n} Kwestiyan`,
    smartChoicePrefix: 'Smaat Eco Chais',
    ecoCautionPrefix: 'Eco Koshan',
    floatingSmart: '+1 Smaat Chais',
    floatingCaution: 'Eco Koshan!',
    endingCartridgeGood: 'Speshal Baj Anlak',
    endingCartridgeBad: 'Koshan Baj Anlak',
    endingScore: (s, t) => `Skuor: ${s} / ${t}`,
    endingGoodKicker: 'Speshal Baj Anlak · Penjaga Bumi',
    endingBadKicker: 'Koshan Baj Anlak · Tanda Waspada',
    endingGoodTitle: 'Eco Gyaadian Baj Iern!',
    endingBadTitle: 'Wiek-Up Kaal Baj: Wai Trash Saatin Mata',
    endingSmartSummary: (s, t) => `Smaat Eco Chais: ${s} outa ${t}`,
    endingGoodBody:
      'Raka an Kiko a selibriet big taim! Yuh smaat chais dem kip singgl-yuus plastik outa di riva, kip B3 bätri sief, an mek di komyuniti Bank Sampah shain.',
    endingBadBody:
      'Raka an Kiko spot a fyuu shaatkot weh miks risiklabl wid fuud skrap, mek plastik bluo a riva, ar jrap dienjaros trash. Riid di shaat gaid biluo an play agen fi win yuh Eco Gyaadian Baj!',
    playAgainBtn: 'Play Agen',
    replayBadgeBtn: 'Play Agen fi Eco Gyaadian Baj',
    volunteerBtn: 'Voluntier ina Indonesia',
    whySortKicker: 'Wai Propa Trash Saatin Mata',
    whySortTitle: 'Weh Apn Wen Trash Nuh Saat Out Propa?',
    whySortIntro:
      'Wen yuh miks wet fuud skrap, kliin plastik, an dienjaros yaad tingz, it mash up komyuniti an riva dem. Chek wai gud saatin abit mata evridie:',
    improveHeading: 'Chais Fram Yuh Ron Fi Du Beta Neks Taim',
    chapterWord: 'Chapta',
    recapHeading: '5-Chapta Advencha Lag',
    cautionaryReasons: [
      {
        title: '01. Miks-Up Trash Mek Bad Lanfil Gas',
        body: 'Wen wet fuud skrap beri anda plastik bag ina pak-up dump (TPA), it rat widout ier an let out miitien gas wail it suok kliin piepa an plastik so dem kyaahn risikl.',
      },
      {
        title: '02. An-Saat B3 Trash Paizn Dut & Wata',
        body: 'Dienjaros tingz laik AA bätri, CFL bolb, an uol ilekchraniks liik evi metal laik led an merkyuri ina grong-wata an komyuniti wel wen dem chuo ina riegla bin.',
      },
      {
        title: '03. Luus Plastik Blak Riva & Ort Sii Laif',
        body: 'Big trapikal rien kwik taim wash ruodsaid plastik bag an sashie ina goli an riva, kaaz flod an sen maikroplastik go a koral riif.',
      },
      {
        title: '04. Chrii Iizi Abit Yuh Kyahn Staat Tideh',
        body: 'Kip tuu simpl bin a yaad (wet organic vs. kliin jrai risiklabl), kyaa wan rifilabl tombla an klaat bag a maakit, an kip ded bätri ina jrai jaar fi B3 jrap-aaf.',
      },
    ],
    chapters: {
      'pasar-pagi': {
        title: 'Maanin Maakit',
        location: 'Komyuniti Fruut & Vejtabl Staal Dem',
        introLine:
          'Gud maanin! Klik alang di stuon striit ar di maakit staal dem fi fain kluu, den go a di Chekout Staal fi yuh fos eco chais.',
        hotspots: {
          'pasar-bag-clue': {
            label: 'Wovn Baaskit',
            dialogue:
              'Luk pan dem bambuu baaskit an klaat tuot bag ya! Wan chrang riyuuzabl bag kyahn riplies onjredz a tin plastik bag evri ier.',
          },
          'pasar-fruit-clue': {
            label: 'Fruut Kriet',
            dialogue:
              'Bu Sari chrim manggo stem an banana liif ina ar organic bokit so ar nieba kyahn ton dem ina gyaadn kompuos insted a dump trash.',
          },
          'pasar-decision': {
            label: 'Chekout Staal',
            dialogue:
              'Wi bai manggo, tempe, an griin liif! Di venda a riich fi fuor tin plastik bag fi pak evri ting separet. Weh wi fi du?',
            choices: {
              'pasar-good': {
                label: 'Yuuz wi uon klaat tuot bag an put di griinz chriet iin deh',
                outcomeText:
                  'Bess muuv! Yuh jos stap fuor singgl-yuus plastik bag fram en up ina goli an riva.',
                lessonSummary: 'Bring yuh uon bag stap singgl-yuus plastik bifuor it iivn staat.',
                consequenceTag: 'Plastik bag avaid',
              },
              'pasar-bad-1': {
                label: 'Tek aal fuor plastik bag kaa dem frii an kwik',
                outcomeText:
                  'Tin maakit plastik bag tier iizi an aadli eva risikl—muos a dem bluo ina riva ar sidong ina dump fi senchuri.',
                lessonSummary: 'Tin plastik bag blak jrien an brek dong ina maikroplastik.',
                consequenceTag: 'Singgl-yuus plastik ad',
              },
              'pasar-bad-2': {
                label: 'Aks fi dobl plastik bag so notn nuh liik',
                outcomeText:
                  'Dobl-bagin mek iet tin plastik bag fram jos wan shaat chrip! Wan washabl klaat bag wid smaal fuud baks wok nof beta.',
                lessonSummary: 'Dobl-bagin moltipai luo-valyu plastik weh wies bangk kyaahn tek.',
                consequenceTag: 'Tu moch plastik pakijin',
              },
            },
          },
        },
      },
      'school-yard': {
        title: 'Skuul Kantiin',
        location: 'Skuul Yaad & Lonch Pavilyan',
        introLine:
          'Lonch briek jos don! Waak kraas di tail yaad fi chek di Wata Rifil an di Saatin Bin dem, den hed a di Lonch Tiebl.',
        hotspots: {
          'school-refill-clue': {
            label: 'Wata Rifil',
            dialogue:
              'Wen yuh bring yuh uon tombla a di rifil stieshan, yuh siev bout 150 dispuozabl plastik kop ina jos wan skuul ier!',
          },
          'school-bins-clue': {
            label: 'Saatin Bin Dem',
            dialogue:
              'Memba: griin a fi lef-uova fuud & banana liif, yelo a fi kliin jrai bakl, an grie a fi griisi rapa.',
          },
          'school-decision': {
            label: 'Lonch Tiebl',
            dialogue:
              'Pan di tiebl gat aaf bakl swiit tii, lef-uova rais, an wan griisi fail snak rapa. How wi fi kliir wi lonch?',
            choices: {
              'school-bad-1': {
                label: 'Swiip evriting togeda ina di nieris bin fi ori go bak a klaas',
                outcomeText:
                  'Uo nuo! Di lef-uova tii pil aal uova di piepa an plastik ina di bin, spailin kliin risiklabl so aal a it go a dump.',
                lessonSummary: 'Miks likwid an fuud ina jrai bin spail huol bach a risiklabl.',
                consequenceTag: 'Risiklabl spail up',
              },
              'school-good': {
                label: 'Emti di bakl, put rais ina Griin, kliin bakl ina Yelo, fail ina Grie',
                outcomeText:
                  'Drekt saatin! Kip di bakl emti an jrai miin di skuul wies bangk kyahn riili risikl it.',
                lessonSummary: 'Emti likwid an mach evri aitem tu it bin kip risiklin kliin.',
                consequenceTag: 'Kliin 3-bin saat',
              },
              'school-bad-2': {
                label: 'Put di griisi fail rapa an ful bakl togeda ina di Yelo bin',
                outcomeText:
                  'Chriki mistiek! Griisi fail rapa a rezidyual trash—put it ina di yelo bin spail di kliin plastik.',
                lessonSummary: 'Molti-lieya fail sashie go ina Rezidyual, nuh ina di Yelo bin.',
                consequenceTag: 'Rang bin mistiek',
              },
            },
          },
        },
      },
      'riverside-path': {
        title: 'Rivasaid Futbrij',
        location: 'Vilij Riva & Wudn Brij',
        introLine:
          'Pan di waak a yaad, fala di dut chriel an kraas di wudn brij! Klik tingz alang di riva an faa bangk fi chek dem.',
        hotspots: {
          'river-barrier-clue': {
            label: 'Trash Baria',
            dialogue:
              'Indonesia riva kru yuuz fluotin baria laik dis fi kech plastik bifuor it riich di sii—evri piis yuh pik up pan lan elp!',
          },
          'river-bottles-clue': {
            label: 'Jriftin Bakl',
            dialogue:
              'Dem bakl ya wash dong fram striit goli afta laas nait rien. Fish an riva tortl nof taim tingk saaf plastik a fuud.',
          },
          'river-decision': {
            label: 'Lita Pail',
            dialogue:
              'Gat a pail a jrai plastik bakl an snak rapa rait bisai di riva paat bifuor di aftanuun rien kom. Weh wi a du?',
            choices: {
              'river-bad-1': {
                label: 'Kik di pail ina di taal graas so di waakin paat luk niit',
                outcomeText:
                  'Aid trash ina bush nuh mek it disapier—tunait rien a go wash it chriet ina di riva an out a sii.',
                lessonSummary: 'Aidin lita ina bush stil wash ina riva wen big rien faal.',
                consequenceTag: 'Riva poluushan risk',
              },
              'river-bad-2': {
                label: 'Lef it deh kaa smadi els jrap it, nuh wi',
                outcomeText:
                  'Wen evribadi wiet pan smadi els, riva trash pail up faas an blak jrienij chanal ina rien siizn.',
                lessonSummary: 'Komyuniti kier staat wen yuh pik up iivn smaal piis a lita sief.',
                consequenceTag: 'Riva lita lef deh',
              },
              'river-good': {
                label: 'Kalek di jrai bakl ina wi bag fi risikl & bin di rapa propa',
                outcomeText:
                  'Riil hiro muuv! Yuh kip plastik outa di riva an shuo nieba dem how iizi it bi fi kier fi wi shier riva.',
                lessonSummary: 'Pik up jrai rivasaid plastik stap sii trash an protek waildlaif.',
                consequenceTag: 'Rivabangk protek',
              },
            },
          },
        },
      },
      'home-kitchen': {
        title: 'Yaad Kichin',
        location: 'Famili Kichin & Gyaadn Varanda',
        introLine:
          'Bak a yaad! Waak kraas di tail kichin fluo fi chek di Veji Buol an Kukin Ail Jaar, den inspek di Uol Bätri dem.',
        hotspots: {
          'kitchen-compost-clue': {
            label: 'Veji Buol',
            dialogue:
              'Kyarot tap, shalat, an eg-shel bilang ina wi kova kichin kompuos kyadi—neva tai dem up ina plastik bag wid miks trash.',
          },
          'kitchen-oil-clue': {
            label: 'Kukin Ail Jaar',
            dialogue:
              'Neva puor yuuz kukin ail (minyak jelantah) dong a singk! Kuul ail ina bakl kyahn ton ina baiodiizl ar eco-suop.',
          },
          'kitchen-decision': {
            label: 'Uol Bätri Dem',
            dialogue:
              'Wi flashlait stap wok an gat fuor ded AA bätri iin deh. How wi fi get rid a dem bätri ya?',
            choices: {
              'kitchen-good': {
                label: 'Tiep di bätri en dem an kip dem ina liebl B3 jaar fi sief jrap-aaf',
                outcomeText:
                  'Brilyant! Chriit bätri laik B3 dienjaros trash kip taksik evi metal outa wi dut an jringkin wata.',
                lessonSummary: 'Bätri a B3 dienjaros trash an mos kip separet fi propa jrap-aaf.',
                consequenceTag: 'Taksik liik stap',
              },
              'kitchen-bad-1': {
                label: 'Jrap dem ina di riegla kichin trash bag—dem smaal eniwie',
                outcomeText:
                  'Iivn taini bätri ros out ina dump an liik taksik kadmiyom, zingk, an merkyuri ina grong-wata.',
                lessonSummary: 'Smaal bätri stil liik bad metal wen yuh chuo dem ina riegla dump.',
                consequenceTag: 'Dienjaros B3 miks',
              },
              'kitchen-bad-2': {
                label: 'Put dem ina di Yelo Risiklabl bin wid alyuminom kyan',
                outcomeText:
                  'Kierful! Yaad bätri a dienjaros B3 trash an kyahn spaak faia ina riegla risiklin chok.',
                lessonSummary: 'Bätri nuh bilang ina riegla yelo bin—dem niid B3 kalekshan.',
                consequenceTag: 'B3 saatin azad',
              },
            },
          },
        },
      },
      'waste-bank': {
        title: 'Vilij Wies Bangk',
        location: 'Komyuniti Gyaadn & Saatin Pavilyan',
        introLine:
          'Fainal stap! Waak alang di gyaadn paat paas di Nuo-Bon Sain an Kompuos Baks dem, den vizit di Bank Sampah Wie Kounta!',
        hotspots: {
          'bank-burn-clue': {
            label: 'Nuo-Bon Sain',
            dialogue:
              'Bonin plastik an yaad trash sen taksik smuok ina di ier weh ort evribadi longz—saatin aalwiez siefa.',
          },
          'bank-decision': {
            label: 'Wie Kounta',
            dialogue:
              'Wi gat kliin flat PET bakl, jrai kaadbuod, an wan bag a fruut skin redi. How wi fi finish wi eco mishan?',
            choices: {
              'bank-bad-1': {
                label: 'Dump aal chrii bag togeda biain di fens so wi kyahn go a yaad faas',
                outcomeText:
                  'Dumpin an-saat bag mek ratn mes weh jraa pes an mash up aal di aad wok a di komyuniti voluntier dem.',
                lessonSummary: 'Fala chruu wid saat-out jrap-aaf mek shuo matirial akchuali risikl.',
                consequenceTag: 'An-saat dumpin',
              },
              'bank-good': {
                label: 'Put fruut skin ina Kompuos Baks & wie kliin bakl + kaadbuod a di Bangk',
                outcomeText:
                  'Mishan kompliit! Di bakl an kaadbuod lag ina wi komyuniti sievinz buk, an di fruut skin a go fiid di gyaadn!',
                lessonSummary: 'Kompuostin organic an wie-in kliin risiklabl kluoz di sirkula luup.',
                consequenceTag: 'Sirkula wies bangk luup',
              },
              'bank-bad-2': {
                label: 'Bon di jrai kaadbuod an plastik togeda a bakyaad fi shringk it',
                outcomeText:
                  'Bonin plastik sen out dienjaros kemikal fyuum an sut weh stie ina di ier an setl pan gyaadn fuud.',
                lessonSummary: 'Uopn trash bonin mek taksik ier poluushan—neva bon plastik.',
                consequenceTag: 'Taksik uopn bonin',
              },
            },
          },
          'bank-compost-clue': {
            label: 'Kompuos Baks Dem',
            dialogue:
              'Smel da fresh dut deh! Dem wudn kompuos baks ya ton vilij liif an fruut skin ina fortalaiza fi di komyuniti gyaadn.',
          },
        },
      },
    },
  },
  volunteer: {
    kicker: 'Riil-Worl Invairanmental Akshan · Indonesia',
    title: 'Voluntier Chans Dem Aal Uova Indonesia',
    subtitle:
      'Redi fi tek weh yuh laan biyan di skriin? Jain aktiv Indonesia riva-kliinup kru, ziiro-wies senta, yuut eco-muuvment, an manggruov plaantin komyuniti dem—evri wan lingk chriet tu dem ofishal websait.',
    prepLabel: 'Voluntier Prep',
    prepTips: [
      {
        title: 'Wier Kluoz Shuu & Son Gier',
        detail: 'Chrang sniika ar buut, son at, an laait sliiv kip yuh sief pan rivabangk an biich.',
      },
      {
        title: 'Pak Wan Rifilabl Tombla',
        detail: 'Stie aidriet ina Indonesia hat son widout mek nyu singgl-yuus plastik bakl trash.',
      },
      {
        title: 'Bring Chrang Wok Glov',
        detail: 'Tik katn ar roba-grip glov protek yuh an wen a saat glaas, kyan, ar wet plastik.',
      },
    ],
    searchPlaceholder: 'Soerch bai gruup, siti, ar aktiviti...',
    showingCount: (s, t) => `Shuo-in ${s} / ${t} gruup`,
    resetBtn: 'Riset',
    regionLabel: 'Riijan',
    focusLabel: 'Fuokos',
    allRegions: 'Aal Riijan',
    allFocus: 'Aal Fuokos',
    regions: {
      Nationwide: 'Aal Uova di Konchri',
      Bali: 'Bali',
      Java: 'Java',
      'Sulawesi & Eastern Indonesia': 'Sulawesi & Iistan Indonesia',
    },
    focuses: {
      'River & Beach Cleanup': 'Riva & Biich Kliinup',
      'Waste Sorting & Recycling': 'Trash Saatin & Risiklin',
      'Youth & Education': 'Yuut & Edyukieshan',
      Reforestation: 'Trii Plaantin',
    },
    noMatchTitle: 'Nuh maching voluntier gruup fain',
    noMatchBody: 'Chrai kliir wan a yuh filta dem ar soerch wan braada Indonesia riijan.',
    showAllBtn: 'Shuo Aal Gruup Dem',
    howHelpLabel: 'How Voluntier Dem Elp',
    visitWebsiteBtn: 'Vizit Websait',
    orgs: {
      'sungai-watch': {
        summary:
          'Put fluotin trash baria kraas Indonesia riva dem fi stap plastik fram riich di sii, an uos riegla komyuniti kliinup.',
        activities: ['Wiikli riva & biich kliinup', 'Saat kalekted plastik a rikavari stieshan'],
      },
      'divers-clean-action': {
        summary:
          'Yuut-led mariin kansavieshan gruup weh ron andawata an kuostal kliinup, mariin risaach, an komyuniti edyukieshan.',
        activities: ['Kuostal & ailan kliinup', 'Yuut voluntier & mariin risaach intornship'],
      },
      waste4change: {
        summary:
          'Rispansibl trash manijment suoshal entapraiz weh push ziiro-wies-tu-lanfil saatin, risiklin jrap-aaf, an sirkula ikanami edyukieshan.',
        activities: ['Komyuniti saatin kyampien', 'Send Your Waste prougram & intornship'],
      },
      'role-zerowaste': {
        summary:
          'Ron wan intaraktiv ZeroWaste Center weh tiich praktikal trash saatin, kompuostin, suop risiklin, an montli biich kliinup.',
        activities: ['Montli biich kliinup', 'Anz-an kompuostin & saatin wokshap'],
      },
      'pandawara-group': {
        summary:
          'Graasruut yuut muuvment weh rali touznz a luokal voluntier fi kliir out blak-up riva, goli, an kuostlain aal uova Indonesia.',
        activities: ['Big-skiel poblik riva kliinup', 'Komyuniti watawie ristorieshan jraiv'],
      },
      'greeneration-foundation': {
        summary:
          'Nan-prafit weh push sostienabl laifstail an smaat trash abit chruu yuut outriich, skuul tuulkit, an komyuniti eco-kyampien.',
        activities: ['Eco-kyampien voluntier prougram', 'Invairanmental wokshap'],
      },
      'bye-bye-plastic-bags': {
        summary:
          'Styuudent-staaat muuvment weh big up yong piipl ina Indonesia siti dem fi banish singgl-yuus plastik bag chruu skuul vizit an kliinup.',
        activities: ['Jain wan luokal siti yuut chapta', 'Skuul prezentieshan & maakit bag swap'],
      },
      lindungihutan: {
        summary:
          'Kroud-plaantin kansavieshan platfaam weh kanek evridie voluntier wid kuostal manggruov plaantin an faris ristorieshan.',
        activities: ['Relawan trii & manggruov plaantin die', 'Komyuniti kansavieshan fanrieza'],
      },
      'ecoranger-indonesia': {
        summary:
          'Paatna wid luokal piipl a biich tuorizim spat fi bil wokin trash saatin ob an kip biich kliin aal ier.',
        activities: ['Tuorizim trash saatin ob', 'Luokal tuorizim trash edyukieshan'],
      },
      'no-trash-triangle': {
        summary:
          'Protek Koral Chraianggl riif bai set up vilij trash kalekshan sistim, riva plastik kechin, an skuul eco-klob.',
        activities: ['Kuostal riif-ieria kliinup', 'Vilij trash kalekshan & skuul outriich'],
      },
      'world-cleanup-day-id': {
        summary:
          'Indonesia bigis anyual kliinup muuvment weh kanek voluntier, skuul, an komyuniti chruu di Indorelawan platfaam.',
        activities: ['Anyual nieshanwaid kliinup akshan', 'Luokal siti chapta kuoadinieshan'],
      },
    },
  },
};
