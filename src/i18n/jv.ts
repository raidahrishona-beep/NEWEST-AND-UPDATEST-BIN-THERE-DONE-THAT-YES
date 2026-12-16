import type { CoreTranslationBundle } from './types';

export const jv: CoreTranslationBundle = {
  code: 'jv',
  languageName: 'Basa Jawa',
  changeLanguage: 'Basa',
  modal: {
    kicker: 'Sugeng Rawuh ing Bin There, Done That',
    title: 'Pilih Basamu',
    subtitle:
      'Pilih basa kanggo sinau milah sampah, dolanan petualangan eko 8-bit, lan golek kegiatan relawan ing Indonesia.',
    continueBtn: 'Wiwiti Njelajah',
  },
  nav: {
    learn: 'Sinau',
    guide: 'Pandhuan Pilah',
    game: 'Dolanan Crita',
    volunteer: 'Relawan',
    charities: 'Donasi',
    playStory: 'Main Crita',
  },
  footer: {
    tagline: 'Pilah Sampah Pinter & Edukasi Eko 8-Bit kanggo Indonesia',
  },
  learn: {
    heroKicker: 'Bin There, Done That · Pandhuan Alam Eko',
    heroTitle: 'Pilah Sampah kanthi Wicaksana, Jaga Indonesia Tetep Asri',
    heroBody:
      'Saben kulit gedhang sing dikompos, saben botol sing dikumbah kanggo Bank Sampah, lan saben baterei sing disimpen aman bakal njaga kali, alas, lan taman warga ing Indonesia. Ayo sinau pandhuan piksel lan melu petualangan eko 8-bit!',
    heroPrimaryCta: 'Main Dolanan Crita Piksel',
    heroSecondaryCta: 'Relawan ing Indonesia',
    heroStats: ['4 Jinis Sampah Eko', 'Crita 8-Bit 5 Bab', '11 Komunitas Relawan'],
    heroSceneHeader: 'Taman Desa Eko Indonesia · Pemandangan 8-Bit',
    heroSceneTag: 'Wadhah Organik + Daur Ulang',
    natureImpact: {
      soil: {
        stat: '50%+ Organik',
        title: 'Suburna Lemah, Duduk TPA',
        detail:
          'Luwih saka setengah sampah omah ing Indonesia iku turahan pawon organik sing bisa nyuburake lemah taman, ora malah dadi gas metana ing TPA.',
      },
      rivers: {
        stat: 'Kali Tetep Resik',
        title: 'Jaga Banyu Kali Tetep Bening',
        detail:
          'Milah plastik garing lan nyuda kantong plastik sepisan nganggo bisa nyegah sampah kagawa udan menyang kalen, kali, lan terumbu karang.',
      },
      forests: {
        stat: 'Irit Kertas Anyar',
        title: 'Jaga Alas Tropis Kita',
        detail:
          'Njaga kardus lan buku tetep garing lan dipisah saka panganan teles supaya bank sampah bisa ndaur ulang serat kertas bola-bali.',
      },
      community: {
        stat: '10.000+ Bank Sampah',
        title: 'Bangun Desa Sirkular',
        detail:
          'Komunitas Bank Sampah ing saindenging Indonesia ngowahi sampah daur ulang resik dadi tabungan warga lan taman umum sing luwih ijo.',
      },
    },
    guideKicker: '01. Stasiun Pilah Sampah',
    guideTitle: 'Kenalan karo Papat Wadhah Sampah Eko',
    guideSubtitle:
      'Klik wadhah piksel ing ngisor iki kanggo ndeleng isi sing cocok, cara nyiapake, lan kepiye pilah sampah ngasilake manfaat maneh kanggo alam.',
    breakdownPrefix: 'Wektu Urai',
    commonItemsHeading: 'Conto Barang Saben Dina',
    prepStepsHeading: 'Cara Nyiapake Sadurunge Dipilah',
    breakdownLabel: 'Wektu Urai Alami',
    transformsLabel: 'Bisa Dadi Apa',
    whyMattersLabel: 'Kenapa Kudu Dipisah',
    categories: {
      organic: {
        name: 'Sampah Organik',
        binLabel: 'Wadhah Ijo',
        tagline: 'Turahan panganan alami lan godhong taman sing ngasilake nutrisi kanggo lemah.',
        decompositionTime: '2 minggu – 3 sasi',
        examples: [
          'Kulit woh-wohan & potongan sayuran',
          'Ampas kopi & godhong teh',
          'Godhong garing & pang cilik saka taman',
          'Sega turahan & panganan turah',
        ],
        prepSteps: [
          'Tirisake duduh utawa kuah sadurunge dilebokake ing wadhah organik.',
          'Copot karet gelang, bungkus plastik, lan stiker woh luwih dhisik.',
          'Rajang kulit sing gedhe dadi luwih cilik yen arep dikompos utawa dilebokake biopori.',
        ],
        whatItBecomes: 'Kompos taman sing subur, cairan eco-enzyme, utawa pakan maggot.',
        whyItMatters:
          'Sampah organik iku luwih saka setengah sampah omah. Yen dipisah saka TPA, gas metana suda lan sampah daur ulang ora ketularan teles.',
      },
      recyclable: {
        name: 'Anorganik Daur Ulang',
        binLabel: 'Wadhah Kuning',
        tagline: 'Plastik resik, kertas, kaca, lan logam sing bisa digawe barang anyar maneh.',
        decompositionTime: '50 – 500 taun ing alam',
        examples: [
          'Botol ombenan PET & jerigen HDPE sing dikumbah',
          'Kardus garing & buku tulis bekas',
          'Kaleng ombenan aluminium & kaleng panganan',
          'Botol kaca & toples panganan sing wutuh',
        ],
        prepSteps: [
          'Kosongake lan kumbah sedhela botol utawa kaleng supaya ora mambu.',
          'Garingake sedhela, banjur lempit kardus lan gepengake botol plastik supaya ngirit papan.',
          'Setorake sampah garing sing wis dipilah menyang Bank Sampah cedhak omah.',
        ],
        whatItBecomes: 'Bubur kertas daur ulang, serat poliester kanggo tas, kaleng aluminium anyar, lan kaca leburan.',
        whyItMatters:
          'Sampah daur ulang sing resik lan garing nduweni nilai ekonomi ing bank sampah lan ngurangi kebutuhan plastik anyar sarta kayu alas.',
      },
      b3: {
        name: 'Sampah Berbahaya (B3)',
        binLabel: 'Titik Setor Abang',
        tagline: 'Barang beracun, gampang kobong, utawa bahan kimia sing ora kena campur sampah biasa.',
        decompositionTime: 'Ora bisa urai kanthi aman',
        examples: [
          'Baterei AA / AAA bekas & baterei HP',
          'Lampu neon / CFL pecah & lampu tabung',
          'Obat kadaluwarsa & kaleng semprot aerosol',
          'Charger rusak, kabel & elektronik cilik',
        ],
        prepSteps: [
          'Simpen baterei lan e-waste ing toples garing sing rapet, adoh saka srengenge langsung.',
          'Tempel lakban ing pucuk logam baterei bekas supaya ora ana percikan listrik.',
          'Setorake menyang titik kumpul B3 kutha, toko elektronik, utawa bank sampah resmi.',
        ],
        whatItBecomes: 'Bahan kimia dinetralake kanthi aman lan logam langka kaya seng, tembaga, lan litium bisa dijupuk maneh.',
        whyItMatters:
          'Siji baterei wae yen dibuwang sembarangan bisa bocor merkuri, kadmium, utawa timbal menyang lemah lan banyu sumur warga.',
      },
      residual: {
        name: 'Sampah Residu',
        binLabel: 'Wadhah Klau',
        tagline: 'Barang berlapis campuran utawa reget sing saiki durung bisa dikompos utawa didaur ulang.',
        decompositionTime: '100 – 450+ taun',
        examples: [
          'Sachet kopi & bungkus jajanan berlapis foil',
          'Kertas kena lenga panganan & tisu bekas',
          'Popok sekali pakai & sampah sanitasi',
          'Wadhah styrofoam & spons bekas',
        ],
        prepSteps: [
          'Pisahake sampah residu supaya ora ngregedi barang daur ulang sing resik.',
          'Bungkus sampah higienis kanthi rapet sadurunge dilebokake ing wadhah klau.',
          'Kebiasaan paling apik: suda residu saka sumber kanthi nganggo wadhah isi ulang.',
        ],
        whatItBecomes: 'TPA terkelola utawa bahan bakar RDF ing fasilitas khusus.',
        whyItMatters:
          'Saya sithik isi wadhah residumu, saya apik gaya urip ramah lingkunganmu—saben botol isi ulang utawa serbet kain nyuda sampah angel urai.',
      },
    },
    sandboxKicker: '02. Latihan Eko Interaktif',
    sandboxTitle: 'Pilah Barang & Tuwuhna Taman Pikselmu',
    sortedLabel: 'Kapilah',
    resetLabel: 'Baleni',
    sandboxBoxTitle: 'Kudu Mlebu Wadhah Endi?',
    itemCounter: (c, t) => `Barang ${c} / ${t}`,
    sandboxPrompt: 'Klik wadhah piksel sing cocok ing ngisor iki:',
    sandboxEmptyHint: 'Pilih salah siji wadhah piksel ing ndhuwur kanggo mriksa jawabanmu lan wektu uraine.',
    correctBinText: 'Jos! Wadhah sing bener!',
    wrongBinPrefix: 'Sing bener mlebu',
    nextItemBtn: 'Barang Sabanjure ▶',
    sandboxItems: {
      'banana-peel': {
        name: 'Kulit Gedhang',
        tip: 'Apik banget kanggo kompos omah utawa biopori—urai mung sajrone 2–4 minggu.',
        decomposeNote: '2–4 minggu',
      },
      'pet-bottle': {
        name: 'Botol Banyu Dikumbah',
        tip: 'Kosongake, kumbah, lan gepengake supaya Bank Sampah bisa ndaur ulang plastik PET.',
        decomposeNote: '450 taun yen dibuwang',
      },
      'used-battery': {
        name: 'Baterei AA Bekas',
        tip: 'Ngandhut logam abot! Lakban pucuke lan simpen ing toples garing kanggo titik setor B3.',
        decomposeNote: 'Risiko bocor racun',
      },
      'coffee-sachet': {
        name: 'Sachet Kopi Foil',
        tip: 'Lapisan plastik lan foil angel dipisah. Tuku kemasan isi ulang sing luwih gedhe yen bisa.',
        decomposeNote: '300+ taun',
      },
      'cardboard-box': {
        name: 'Kardus Mie Garing',
        tip: 'Lempit gepeng lan jaga tetep garing—kardus resik iku gampang banget didaur ulang.',
        decomposeNote: '2 sasi (luwih apik didaur ulang)',
      },
      'greasy-tissue': {
        name: 'Tisu Kena Lenga',
        tip: 'Lenga ngrusak serat daur ulang kertas, mula tisu reget mlebu sampah residu.',
        decomposeNote: '2–4 minggu (ora bisa didaur ulang)',
      },
      'broken-cfl': {
        name: 'Lampu CFL Mati',
        tip: 'Lampu CFL ngandhut uap merkuri sithik lan butuh penanganan khusus sampah B3.',
        decomposeNote: 'Kaca & uap berbahaya',
      },
      'coffee-grounds': {
        name: 'Ampas Kopi',
        tip: 'Bahan organik sugih nitrogen sing disenengi tanduran lan cacing kompos.',
        decomposeNote: '3–6 minggu',
      },
    },
    gardenHeader: 'Taman Kebiasaan Eko Saben Dina',
    gardenBloomed: (c, t) => `${c} / ${t} Mekar`,
    gardenTitle: 'Sirami Kembang Srengenge Pikselmu!',
    gardenStages: [
      'Wiji Ditandur · Centhang kebiasaan kanggo nyiram!',
      'Tunas Cilik · Wiwitan sing apik!',
      'Gagang Godhong · Tuwuh kuwat!',
      'Kuncup Kuning · Meh mekar!',
      'Kembang Mekar · Taman Eko Subur!',
    ],
    habits: {
      'habit-tumbler': 'Nggawa botol tumbler dhewe tinimbang tuku ombenan botol sekali pakai',
      'habit-organic': 'Misahake kulit woh lan panganan teles saka wadhah kertas lan plastik garing',
      'habit-rinse': 'Ngosongake lan ngumbah botol utawa toples sadurunge dilebokake wadhah Daur Ulang',
      'habit-bag': 'Nggawa tas kain utawa anyaman kanggo blanja utawa tuku jajanan',
    },
    play32BitBtn: 'Main Dolanan Crita 8-Bit',
    bankKicker: '03. Ekonomi Sirkular Warga',
    bankTitle: 'Kepiye Cara Kerja Bank Sampah ing Indonesia',
    bankSteps: [
      {
        step: '01. Pilah & Resiki ing Omah',
        detail:
          'Pisahake barang daur ulang garing (botol PET, kardus, kaleng, kaca) saka sampah pawon teles lan kumbah botol sedhela.',
      },
      {
        step: '02. Timbang ing Bank Sampah',
        detail:
          'Gawa sampah sing wis dipilah menyang bank sampah warga, ing kana relawan bakal nimbang saben jinis kanthi cetha.',
      },
      {
        step: '03. Entuk Tabungan & Suda Sampah TPA',
        detail:
          'Saben kilogram dadi saldo tabungan warga lan njamin bahan resik tekan pabrik daur ulang resmi.',
      },
    ],
    trophyHeader: 'Rak Lencana Dolanan Critamu',
    bestScore: (s) => `Paling Apik: ${s} / 5`,
    ecoGuardianName: 'Penjaga Bumi',
    ecoGuardianLocked: 'Entuk 4–5 pilihan pinter',
    wakeUpName: 'Tanda Waspada',
    wakeUpLocked: 'Pungkasan pangeling',
    unlockedPrefix: 'Kabuka',
  },
  game: {
    cartridgeTitle: 'Bin There, Done That · Crita Eko 8-Bit',
    titleKicker: 'Petualangan Klik & Tunjuk 8-Bit 5 Bab',
    titleHeading: 'Petualangan Eko Raka & Kiko',
    titleBody:
      'Klik ing endi wae ing dalan piksel 8-bit kanggo mlaku, priksa barang piksel sing sumunar kanggo petunjuk eko, lan wangsulana pitakon langsung ing njero layar dolanan. Entuk 4–5 pilihan pinter kanggo mbukak Lencana Penjaga Bumi, utawa entuk Lencana Tanda Waspada kanthi pandhuan kenapa milah sampah iku penting.',
    startBtn: 'Wiwiti Petualangan',
    guideBtn: 'Pandhuan Pilah',
    bestLabel: (s) => `Paling Apik: ${s} / 5`,
    unlockedLabel: 'Kabuka',
    chPrefix: 'BAB',
    harmonyLabels: { starting: 'Wiwitan', growing: 'Tuwuh', thriving: 'Asri' },
    restartBtn: 'Baleni',
    pathHint: 'Klik dalan kanggo mlaku · Klik barang kanggo mriksa',
    questBadge: '! MISI',
    pathGuidedTag: 'Mlaku Ngetutake Dalan',
    goToQuestionBtn: 'Menyang Pitakon ▶',
    answerQuestionBtn: 'Wangsuli Pitakon ▶',
    nextChapterBtn: 'Bab Sabanjure ▶',
    unlockBadgeBtn: 'Bukak Lencana ▶',
    cluePrefix: 'Petunjuk',
    questionPrefix: (n) => `Pitakon Bab ${n}`,
    smartChoicePrefix: 'Pilihan Eko Pinter',
    ecoCautionPrefix: 'Peringatan Eko',
    floatingSmart: '+1 Pilihan Pinter',
    floatingCaution: 'Ati-ati Eko!',
    endingCartridgeGood: 'Lencana Khusus Kabuka',
    endingCartridgeBad: 'Lencana Pangeling Kabuka',
    endingScore: (s, t) => `Skor: ${s} / ${t}`,
    endingGoodKicker: 'Lencana Khusus Kabuka · Penjaga Bumi',
    endingBadKicker: 'Lencana Pangeling Kabuka · Tanda Waspada',
    endingGoodTitle: 'Lencana Penjaga Bumi Kasil Diraih!',
    endingBadTitle: 'Lencana Tanda Waspada: Kenapa Pilah Sampah Penting',
    endingSmartSummary: (s, t) => `Pilihan Eko Pinter: ${s} saka ${t}`,
    endingGoodBody:
      'Raka lan Kiko bungah banget! Pilihan pintermu njaga plastik sekali pakai adoh saka kali, misahake baterei B3 kanthi aman, lan ngewangi Bank Sampah desa tambah maju.',
    endingBadBody:
      'Raka lan Kiko nemokake sawetara cara cepet sing nyampur barang daur ulang karo panganan, ngeculake plastik menyang kali, utawa mbuwang sampah berbahaya. Waca pandhuan cekak ing ngisor iki lan main maneh kanggo entuk Lencana Penjaga Bumi!',
    playAgainBtn: 'Main Maneh',
    replayBadgeBtn: 'Main Maneh kanggo Penjaga Bumi',
    volunteerBtn: 'Relawan ing Indonesia',
    whySortKicker: 'Kenapa Pilah Sampah sing Bener Iku Penting',
    whySortTitle: 'Apa Akibate Yen Sampah Ora Dipilah kanthi Bener?',
    whySortIntro:
      'Nyampur sampah organik teles, plastik resik, lan barang omah berbahaya nggawe karusakan nyata kanggo lingkungan lan kali ing Indonesia. Iki sebabe kebiasaan pilah sampah penting saben dina:',
    improveHeading: 'Pilihan Saka Dolananmu sing Bisa Didandani',
    chapterWord: 'Bab',
    recapHeading: 'Cathetan Petualangan 5 Bab',
    cautionaryReasons: [
      {
        title: '01. Sampah Campuran Ngasilake Gas Metana TPA',
        body: 'Yen turahan panganan teles ketimbun kantong plastik ing TPA, bosoke tanpa oksigen ngasilake gas metana lan nelesi kertas sarta plastik nganti ora bisa didaur ulang maneh.',
      },
      {
        title: '02. Sampah B3 Campur Ngracuni Lemah & Banyu',
        body: 'Barang omah berbahaya kaya baterei AA, lampu CFL, lan elektronik lawas bocor logam abot kaya timbal, merkuri, lan kadmium menyang banyu lemah lan sumur warga.',
      },
      {
        title: '03. Plastik Ngambang Nyumbat Kali & Ngrusak Segara',
        body: 'Udan deres tropis ing Indonesia cepet nggawa kantong plastik lan sachet pinggir dalan menyang kalen lan kali, njalari banjir lan mikroplastik ing terumbu karang.',
      },
      {
        title: '04. Telung Kebiasaan Gampang sing Bisa Diwiwiti Dina Iki',
        body: 'Siyagakake rong wadhah ing omah (organik teles lan daur ulang garing), gawa tumbler lan tas kain nalika blanja, lan simpen baterei bekas ing toples garing kanggo setor B3.',
      },
    ],
    chapters: {
      'pasar-pagi': {
        title: 'Pasar Esuk',
        location: 'Kios Woh-wohan & Sayur Desa',
        introLine:
          'Sugeng enjang! Klik dalan watu utawa kios pasar kanggo golek petunjuk, banjur mara menyang Kios Kasir kanggo pilihan eko sepisanan.',
        hotspots: {
          'pasar-bag-clue': {
            label: 'Kranjang Anyaman',
            dialogue:
              'Delengen kranjang pring lan tas kain iki! Siji tas guna ulang sing kuwat bisa ngganti atusan kantong plastik tipis saben taun.',
          },
          'pasar-fruit-clue': {
            label: 'Peti Woh',
            dialogue:
              'Bu Sari nglumpukake gagang pelem lan godhong gedhang menyang ember organik supaya tanggane bisa nggawe kompos taman, duduk sampah TPA.',
          },
          'pasar-decision': {
            label: 'Kios Kasir',
            dialogue:
              'Kita tuku pelem, tempe, lan sayuran ijo! Bakule njupuk papat kantong plastik tipis kanggo mbungkus saben barang dhewe-dhewe. Apa sing kudu kita lakoni?',
            choices: {
              'pasar-good': {
                label: 'Nganggo tas kain guna ulang & lebokake sayuran langsung ing njerone',
                outcomeText:
                  'Hebat! Kowe nembe wae nyegah papat kantong plastik sekali pakai supaya ora mlebu kalen lan kali desa.',
                lessonSummary: 'Nggawa tas guna ulang nyegah sampah plastik sadurunge kedadeyan.',
                consequenceTag: 'Kantong plastik dicegah',
              },
              'pasar-bad-1': {
                label: 'Njupuk kabeh papat kantong plastik amarga gratis lan cepet',
                outcomeText:
                  'Kantong plastik pasar tipis gampang suwek lan arang didaur ulang—akeh sing mabur menyang kali utawa numpuk ing TPA atusan taun.',
                lessonSummary: 'Kantong plastik tipis nyumbat saluran banyu lan pecah dadi mikroplastik.',
                consequenceTag: 'Plastik sekali pakai nambah',
              },
              'pasar-bad-2': {
                label: 'Njaluk kantong plastik dobel supaya ora bocor',
                outcomeText:
                  'Plastik dobel nggawe wolung kantong tipis saka blanja sedhela! Tas kain sing bisa dikumbah lan kothak panganan luwih aman.',
                lessonSummary: 'Plastik dobel nambah tumpukan plastik murah sing ora ditampa bank sampah.',
                consequenceTag: 'Bungkus plastik kakehan',
              },
            },
          },
        },
      },
      'school-yard': {
        title: 'Kantin Sekolah',
        location: 'Pelataran & Pendhapa Mangan',
        introLine:
          'Wektu ngaso mangan nembe rampung! Mlaku ing pelataran watu kanggo mriksa Isi Ulang Banyu lan Wadhah Pilah, banjur menyang Meja Mangan.',
        hotspots: {
          'school-refill-clue': {
            label: 'Isi Ulang Banyu',
            dialogue:
              'Nggawa tumbler dhewe menyang stasiun isi ulang bisa ngirit kira-kira 150 gelas plastik sekali pakai sajrone setaun sekolah!',
          },
          'school-bins-clue': {
            label: 'Wadhah Pilah',
            dialogue:
              'Elinga: ijo kanggo turahan panganan & godhong gedhang, kuning kanggo botol garing resik, lan klau kanggo bungkus berminyak.',
          },
          'school-decision': {
            label: 'Meja Mangan',
            dialogue:
              'Ing meja ana setengah botol teh manis, sega turahan, lan bungkus jajanan foil berminyak. Kepiye cara ngresiki meja mangan kita?',
            choices: {
              'school-bad-1': {
                label: 'Buwang kabeh dadi siji ing wadhah paling cedhak supaya cepet bali kelas',
                outcomeText:
                  'Wadhuh! Teh turahan wutah nelesi kertas lan plastik ing wadhah, ngrusak barang daur ulang nganti kabeh dibuwang menyang TPA.',
                lessonSummary: 'Nyampur cairan lan panganan menyang wadhah garing ngrusak bahan daur ulang.',
                consequenceTag: 'Daur ulang kecemar',
              },
              'school-good': {
                label: 'Kosongake botol, sega mlebu Ijo, botol resik mlebu Kuning, foil mlebu Klau',
                outcomeText:
                  'Pilahane pas banget! Botol sing kosong lan garing bisa didaur ulang dening bank sampah sekolah.',
                lessonSummary: 'Ngosongake cairan lan cocogake wadhah njaga jalur daur ulang tetep resik.',
                consequenceTag: 'Pilah 3 jalur resik',
              },
              'school-bad-2': {
                label: 'Lebokake bungkus foil berminyak lan botol kebak ing wadhah Kuning',
                outcomeText:
                  'Aja salah paham! Bungkus foil berlapis sing berminyak iku sampah residu—mlebu wadhah kuning malah ngregedi plastik resik.',
                lessonSummary: 'Sachet foil berlapis mlebu Residu, dudu wadhah Kuning Daur Ulang.',
                consequenceTag: 'Salah pilah daur ulang',
              },
            },
          },
        },
      },
      'riverside-path': {
        title: 'Kreteg Pinggir Kali',
        location: 'Kali Desa & Kreteg Kayu',
        introLine:
          'Nalika mulih, tututi dalan lemah lan nyabrang kreteg kayu! Klik barang ing pinggir kali lan sebrang kali kanggo mriksa.',
        hotspots: {
          'river-barrier-clue': {
            label: 'Penghalang Sampah',
            dialogue:
              'Tim kali ing Indonesia nganggo penghalang ngambang kaya iki kanggo nyegat plastik sadurunge tekan segara—saben sampah sing dijupuk ing darat mbantu banget!',
          },
          'river-bottles-clue': {
            label: 'Botol Keli',
            dialogue:
              'Botol-botol iki keli saka got dalan sawise udan wingi bengi. Iwak lan bulus kali kerep ngira potongan plastik iku panganan.',
          },
          'river-decision': {
            label: 'Tumpukan Sampah',
            dialogue:
              'Ana tumpukan botol plastik garing lan bungkus jajanan ing pinggir dalan sebrang kali sadurunge udan sore teka. Apa tindakan kita?',
            choices: {
              'river-bad-1': {
                label: 'Tendhang tumpukan menyang suket dhuwur supaya dalan katon resik',
                outcomeText:
                  'Ndelikake sampah ing grumbulan ora ngilangi sampah—udan mengko bengi bakal nggawa langsung menyang kali lan segara.',
                lessonSummary: 'Sampah pinggir dalan sing didelikake bakal keli menyang kali nalika udan.',
                consequenceTag: 'Risiko polusi kali',
              },
              'river-bad-2': {
                label: 'Jarake wae amarga wong liya sing mbuwang, dudu kita',
                outcomeText:
                  'Yen kabeh mung ngenteni wong liya, sampah pinggir kali cepet numpuk lan nyumbat saluran banyu ing mangsa rendheng.',
                lessonSummary: 'Kepedulian warga diwiwiti saka njupuk sampah cilik kanthi aman.',
                consequenceTag: 'Sampah kali dibiarake',
              },
              'river-good': {
                label: 'Klumpukake botol garing ing tas kanggo didaur ulang & buwang bungkus ing wadhah',
                outcomeText:
                  'Tumindak pahlawan! Kowe njaga plastik adoh saka kali lan menehi tuladha apik marang warga desa.',
                lessonSummary: 'Njupuk plastik pinggir kali nyegah sampah segara lan njaga satwa banyu.',
                consequenceTag: 'Pinggir kali kajaga',
              },
            },
          },
        },
      },
      'home-kitchen': {
        title: 'Pawon Omah',
        location: 'Pawon Kulawarga & Teras Taman',
        introLine:
          'Wis tekan omah! Mlaku ing jogan pawon kanggo mriksa Mangkok Sayur lan Toples Lenga Goreng, banjur priksa Baterei Lawas.',
        hotspots: {
          'kitchen-compost-clue': {
            label: 'Mangkok Sayur',
            dialogue:
              'Pucuk wortel, kulit brambang, lan cangkang endhog mlebu ember kompos pawon sing ketutup—aja dibungkus plastik campur sampah liya.',
          },
          'kitchen-oil-clue': {
            label: 'Toples Lenga',
            dialogue:
              'Aja ngesok lenga goreng bekas (minyak jelantah) menyang wastafel! Lenga adhem ing botol bisa diolah dadi biodiesel utawa sabun eko.',
          },
          'kitchen-decision': {
            label: 'Baterei Lawas',
            dialogue:
              'Senter kita mati lan ana papat baterei AA bekas ing njerone. Kepiye cara mbuwang baterei iki?',
            choices: {
              'kitchen-good': {
                label: 'Lakban pucuk baterei lan simpen ing toples label B3 kanggo setor berbahaya',
                outcomeText:
                  'Pinter banget! Nangani baterei minangka sampah B3 njaga logam abot beracun adoh saka lemah lan banyu ngombe kita.',
                lessonSummary: 'Baterei iku sampah B3 berbahaya lan kudu dipisah kanggo titik setor khusus.',
                consequenceTag: 'Racun bocor dicegah',
              },
              'kitchen-bad-1': {
                label: 'Cemplungake wae ing kantong sampah pawon biasa—wong bentuke cilik',
                outcomeText:
                  'Sanajan cilik, baterei bisa teyeng ing TPA lan bocor kadmium, seng, lan merkuri beracun menyang banyu lemah.',
                lessonSummary: 'Baterei cilik tetep ngetokake logam abot berbahaya yen dibuwang ing TPA biasa.',
                consequenceTag: 'Sampah B3 kecampur',
              },
              'kitchen-bad-2': {
                label: 'Lebokake ing wadhah Kuning Daur Ulang bareng kaleng aluminium',
                outcomeText:
                  'Ati-ati! Baterei omah iku sampah B3 lan bisa njalari geni ing truk sortir daur ulang biasa.',
                lessonSummary: 'Baterei ora kena mlebu wadhah daur ulang kuning biasa—kudu jalur B3.',
                consequenceTag: 'Bahaya sortir B3',
              },
            },
          },
        },
      },
      'waste-bank': {
        title: 'Bank Sampah Desa',
        location: 'Taman Warga & Pendhapa Pilah',
        introLine:
          'Pemberhentian pungkasan! Mlaku ngetutake dalan taman liwat Papan Aja Ngobong lan Kothak Kompos, banjur menyang Meja Timbang Bank Sampah!',
        hotspots: {
          'bank-burn-clue': {
            label: 'Papan Aja Ngobong',
            dialogue:
              'Ngobong plastik lan sampah pekarangan ngetokake gas dioksin beracun lan asep alus sing ngrusak paru-paru—milah mesthi luwih aman.',
          },
          'bank-decision': {
            label: 'Meja Timbang',
            dialogue:
              'Kita duwe botol PET resik gepeng, kardus garing, lan sakantong kulit woh. Kepiye cara ngrampungake misi eko kita?',
            choices: {
              'bank-bad-1': {
                label: 'Tinggal kabeh telung kantong ing mburi pager supaya cepet mulih',
                outcomeText:
                  'Mbuwang kantong campuran nggawe tumpukan bosok sing ngundang hama lan ngrusak kerja keras para relawan warga.',
                lessonSummary: 'Ngrampungake setor sampah sing dipilah njamin bahan bener-bener didaur ulang.',
                consequenceTag: 'Mbuwang ora dipilah',
              },
              'bank-good': {
                label: 'Lebokake kulit woh ing Kothak Kompos & timbang botol + kardus resik ing Bank',
                outcomeText:
                  'Misi rampung! Botol lan kardus dicathet ing buku tabungan warga, lan kulit woh bakal nyuburake taman desa!',
                lessonSummary: 'Ngompos organik lan nimbang daur ulang resik nutup siklus ekonomi sirkular.',
                consequenceTag: 'Siklus bank sampah sampurna',
              },
              'bank-bad-2': {
                label: 'Obong kardus garing lan plastik dadi siji ing pekarangan supaya suda',
                outcomeText:
                  'Ngobong plastik ngetokake asep kimia beracun lan jelaga alus sing nempel ing hawa desa lan tanduran panganan.',
                lessonSummary: 'Ngobong sampah terbuka nyebabake polusi udara beracun—aja tau ngobong plastik.',
                consequenceTag: 'Polusi obongan beracun',
              },
            },
          },
          'bank-compost-clue': {
            label: 'Kothak Kompos',
            dialogue:
              'Ambune lemah seger banget! Kothak kompos kayu iki ngowahi godhong desa lan kulit woh dadi pupuk taman warga.',
          },
        },
      },
    },
  },
  volunteer: {
    kicker: 'Aksi Lingkungan Nyata · Indonesia',
    title: 'Kesempatan Relawan Lingkungan ing Indonesia',
    subtitle:
      'Siap nindakake apa sing wis disinaoni ing donya nyata? Gabung karo tim resik kali, pusat zero-waste, gerakan pemuda eko, lan komunitas tandur mangrove—saben kartu langsung nyambung menyang situs web resmine.',
    prepLabel: 'Persiapan Relawan',
    prepTips: [
      {
        title: 'Nganggo Sepatu Tutup & Topi',
        detail: 'Sepatu kuwat, topi srengenge, lan klambi adem njaga awakmu aman ing pinggir kali lan segara.',
      },
      {
        title: 'Gawa Tumbler Isi Ulang',
        detail: 'Jaga awak tetep seger ing hawa panas tropis Indonesia tanpa nambah sampah botol sekali pakai.',
      },
      {
        title: 'Gawa Sarung Tangan Kerja',
        detail: 'Sarung tangan katun kandel utawa karet nglindhungi tanganmu nalika milah kaca, kaleng, utawa plastik teles.',
      },
    ],
    searchPlaceholder: 'Golek organisasi, kutha, utawa kegiatan...',
    showingCount: (s, t) => `Nampilake ${s} / ${t} komunitas`,
    resetBtn: 'Baleni',
    regionLabel: 'Wilayah',
    focusLabel: 'Fokus',
    allRegions: 'Kabeh Wilayah',
    allFocus: 'Kabeh Fokus',
    regions: {
      Nationwide: 'Saindenging Indonesia',
      Bali: 'Bali',
      Java: 'Jawa',
      'Sulawesi & Eastern Indonesia': 'Sulawesi & Indonesia Wétan',
    },
    focuses: {
      'River & Beach Cleanup': 'Resik Kali & Segara',
      'Waste Sorting & Recycling': 'Pilah & Daur Ulang',
      'Youth & Education': 'Pemuda & Edukasi',
      Reforestation: 'Tandur Wit & Alas',
    },
    noMatchTitle: 'Ora ana komunitas relawan sing cocok',
    noMatchBody: 'Coba busak salah siji filter utawa golek wilayah Indonesia sing luwih jembar.',
    showAllBtn: 'Tampilake Kabeh Organisasi',
    howHelpLabel: 'Cara Relawan Mbantu',
    visitWebsiteBtn: 'Bukak Situs Web',
    orgs: {
      'sungai-watch': {
        summary:
          'Masang penghalang sampah ngambang ing kali-kali Indonesia kanggo nyegat plastik menyang segara lan nganakake aksi resik warga rutin.',
        activities: ['Aksi resik kali & pantai saben minggu', 'Milah plastik asil resik ing stasiun pemulihan'],
      },
      'divers-clean-action': {
        summary:
          'Organisasi konservasi segara pemuda sing nganakake aksi resik pesisir lan jero banyu, riset sampah laut, lan edukasi warga.',
        activities: ['Resik pesisir & pulo', 'Relawan pemuda & magang riset kelautan'],
      },
      waste4change: {
        summary:
          'Perusahaan sosial pengelolaan sampah bertanggung jawab sing ndorong pilah zero-waste-to-landfill, setor daur ulang, lan edukasi sirkular.',
        activities: ['Kampanye pilah sampah warga', 'Magang keberlanjutan & program Send Your Waste'],
      },
      'role-zerowaste': {
        summary:
          'Ngelola ZeroWaste Center interaktif sing mulang pilah sampah praktis, kompos, daur ulang sabun, lan resik pantai saben sasi.',
        activities: ['Aksi resik pantai saben sasi', 'Pelatihan kompos & pilah sampah langsung'],
      },
      'pandawara-group': {
        summary:
          'Gerakan pemuda lingkungan sing ngajak ewonan relawan warga ngresiki kali, got, lan pesisir sing kebak sampah ing Indonesia.',
        activities: ['Aksi resik kali gedhe bareng warga', 'Gerakan pemulihan saluran banyu'],
      },
      'greeneration-foundation': {
        summary:
          'Lembaga nirlaba sing nyengkuyung konsumsi lestari lan perilaku pilah sampah lewat pemuda, alat bantu sekolah, lan kampanye eko.',
        activities: ['Program relawan kampanye eko', 'Workshop literasi lingkungan'],
      },
      'bye-bye-plastic-bags': {
        summary:
          'Gerakan sing diwiwiti para pelajar kanggo ngajak nom-noman kutha Indonesia ninggalake kantong plastik sekali pakai lewat sekolah lan aksi resik.',
        activities: ['Gabung cabang pemuda kuthamu', 'Presentasi sekolah & tukar tas pasar'],
      },
      lindungihutan: {
        summary:
          'Platform konservasi tanam bareng sing nyambungake relawan karo penanaman mangrove pesisir lan pemulihan alas ing Indonesia.',
        activities: ['Dina tanam wit & mangrove relawan', 'Penggalangan dana konservasi warga'],
      },
      'ecoranger-indonesia': {
        summary:
          'Kerjasama karo warga destinasi wisata pesisir kanggo mbangun pusat pilah sampah lan njaga pantai tetep resik sedawaning taun.',
        activities: ['Pusat pilah sampah destinasi wisata', 'Edukasi sampah pariwisata lokal'],
      },
      'no-trash-triangle': {
        summary:
          'Njaga terumbu karang Segitiga Karang lewat sistem kumpul sampah desa, penyegatan plastik kali, lan klub eko siswa.',
        activities: ['Resik pesisir area terumbu karang', 'Kumpul sampah desa & edukasi sekolah'],
      },
      'world-cleanup-day-id': {
        summary:
          'Gerakan aksi resik taunan paling gedhe ing Indonesia sing nyambungake relawan, sekolah, lan komunitas lewat platform Indorelawan.',
        activities: ['Aksi resik nasional saben taun', 'Koordinasi cabang kutha lokal'],
      },
    },
  },
};
