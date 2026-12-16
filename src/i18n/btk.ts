import type { CoreTranslationBundle } from './types';

export const btk: CoreTranslationBundle = {
  code: 'btk',
  languageName: 'Hata Batak',
  changeLanguage: 'Hata',
  modal: {
    kicker: 'Horas! Selamat Ro tu Bin There, Done That',
    title: 'Pillit Hatam',
    subtitle:
      'Pillit hata laho marsiajar mamillit sampah, marmeam petualangan eko 8-bit, jala mandiori ulaon relawan di Indonesia.',
    continueBtn: 'Pungka Manjelajah',
  },
  nav: {
    learn: 'Marsiajar',
    guide: 'Pedomanna',
    game: 'Meam Turi-turian',
    volunteer: 'Relawan',
    charities: 'Derma',
    playStory: 'Meam Saonari',
  },
  footer: {
    tagline: 'Mamillit Sampah na Bisuk & Edukasi Eko 8-Bit tu Indonesia',
  },
  learn: {
    heroKicker: 'Bin There, Done That · Pedoman Alam Eko',
    heroTitle: 'Pillit Sampah dohot Bisuk, Jaga Indonesia Tongtong Ijo',
    heroBody:
      'Ganup kulit pisang na gabe kompos, ganup botol na niburi tu Bank Sampah huta, dohot ganup baterei na disimpan aman manjaga sunge, harangan, dohot porlak ni huta di Indonesia. Beta marsiajar pedoman piksel jala marmeam petualangan eko 8-bit!',
    heroPrimaryCta: 'Meam Turi-turian Piksel',
    heroSecondaryCta: 'Relawan di Indonesia',
    heroStats: ['4 Jenis Sampah Eko', 'Turi-turian 8-Bit 5 Bab', '11 Punguan Relawan'],
    heroSceneHeader: 'Porlak Huta Eko Indonesia · Gambar 8-Bit',
    heroSceneTag: 'Tong Organik + Daur Ulang',
    natureImpact: {
      soil: {
        stat: '50%+ Organik',
        title: 'Pasubur Tano, Unang tu TPA',
        detail:
          'Lobi sian satonga sampah jabu di Indonesia ima sisa dapur organik na boi pasubur tano porlak, unang gabe gas metana di TPA.',
      },
      rivers: {
        stat: 'Sunge Tongtong Ias',
        title: 'Jaga Aek Sunge Tongtong Tiur',
        detail:
          'Mamillit plastik na mahiang jala mangorui plastik sekali pake mangambati sampah habang tu bondar, sunge, dohot laut uju ro udan.',
      },
      forests: {
        stat: 'Hemat Harotas Baru',
        title: 'Jaga Harangan Tropis Ta',
        detail:
          'Manjaga kardus dohot buku tongtong mahiang jala sirang sian sipanganon na maraek asa boi Bank Sampah mandaur ulang harotas muse.',
      },
      community: {
        stat: '10.000+ Bank Sampah',
        title: 'Pauli Huta Sirkular',
        detail:
          'Punguan Bank Sampah di sandok Indonesia mangubah sampah daur ulang na ias gabe tabungan ni warga jala porlak huta na lam uli.',
      },
    },
    guideKicker: '01. Stasiun Mamillit Sampah',
    guideTitle: 'Tanda Opat Tong Sampah Eko Ganup Ari',
    guideSubtitle:
      'Klik tong piksel di toru on laho marnida aha na tama tu bagasanna, cara paradehon, jala songon dia mamillit sampah paulihon alam.',
    breakdownPrefix: 'Tingki Hancur',
    commonItemsHeading: 'Contoh Barang Ganup Ari',
    prepStepsHeading: 'Cara Paradehon Andorang Mamillit',
    breakdownLabel: 'Tingki Hancur Alami',
    transformsLabel: 'Boi Gabe Aha',
    whyMattersLabel: 'Boasa Ingkon Disirang',
    categories: {
      organic: {
        name: 'Sampah Organik',
        binLabel: 'Tong Rata (Ijo)',
        tagline: 'Sisa sipanganon alami dohot bulung porlak na paulihon gogo ni tano.',
        decompositionTime: '2 minggu – 3 bulan',
        examples: [
          'Kulit buah & potongan sayur',
          'Ampas kopi & bulung teh',
          'Bulung mahiang & ranting porlak',
          'Indahan sisa & sipanganon lobi',
        ],
        prepSteps: [
          'Tuang jolo kuah manang aekna andorang dibahen tu tong organik.',
          'Buat jolo karet gelang, bungkus plastik, dohot stiker buah.',
          'Ponggol kulit buah na balga asa hatop gabe kompos di jabu manang biopori.',
        ],
        whatItBecomes: 'Kompos porlak na subur, aek eco-enzyme pambersih, manang pakan maggot.',
        whyItMatters:
          'Sampah organik lobi sian satonga sampah jabu. Molo sirang sian TPA, gas metana moru jala sampah daur ulang ndang gabe maraek.',
      },
      recyclable: {
        name: 'Anorganik Daur Ulang',
        binLabel: 'Tong Gorsing (Kuning)',
        tagline: 'Plastik ias, harotas, kaca, dohot logam na boi dibahen gabe barang baru.',
        decompositionTime: '50 – 500 taon di alam',
        examples: [
          'Botol minum PET & jerigen HDPE na niburi',
          'Kardus mahiang & buku tulis bekas',
          'Kaleng minum aluminium & kaleng panganon',
          'Botol kaca & toples na utuh',
        ],
        prepSteps: [
          'Pakosong jala buri satongkin botol manang kaleng asa unang marbau.',
          'Pamahiang satongkin, lipat kardus jala papipih botol plastik asa hemat inganan.',
          'Boan barang mahiang naung dipillit tu Bank Sampah di hutam.',
        ],
        whatItBecomes: 'Bubur harotas daur ulang, benang tas, kaleng aluminium baru, dohot botol kaca baru.',
        whyItMatters:
          'Sampah daur ulang na ias jala mahiang marharga di Bank Sampah jala mangorui kebutuhan plastik baru dohot hau harangan.',
      },
      b3: {
        name: 'Sampah Marbisa (B3)',
        binLabel: 'Inganan Rara',
        tagline: 'Barang na marbisa, mura mosok, manang kimia na so jadi campur tu sampah biasa.',
        decompositionTime: 'Ndang boi hancur dohot aman',
        examples: [
          'Baterei AA / AAA bekas & baterei HP',
          'Lampu CFL / neon na matapor',
          'Ubat naung salpu tingkina & kaleng semprot',
          'Charger sega, kabel & elektronik metmet',
        ],
        prepSteps: [
          'Simpan baterei dohot e-waste di toples mahiang na tutup rapet, dao sian mata ni ari.',
          'Tutup ujung logam baterei bekas dohot lakban asa unang marapi.',
          'Pasahat tu titik kumpul B3 kota, toko elektronik, manang bank sampah resmi.',
        ],
        whatItBecomes: 'Bahan kimia dinetralhon aman jala logam seng, tembaga, dohot litium boi dibuat muse.',
        whyItMatters:
          'Sada baterei pe molo dibolongkon sembarangan boi bocor merkuri, kadmium, manang timbal tu tano dohot aek sumur ni warga.',
      },
      residual: {
        name: 'Sampah Residu',
        binLabel: 'Tong Abu-abu',
        tagline: 'Barang marlapis campuran manang kotor na so boi dope gabe kompos manang daur ulang.',
        decompositionTime: '100 – 450+ taon',
        examples: [
          'Sachet kopi & bungkus jajan marlapis foil',
          'Harotas marminyak & tisu bekas',
          'Popok sekali pake & sampah sanitasi',
          'Kotak styrofoam & spons naung sega',
        ],
        prepSteps: [
          'Siranghon sampah residu asa unang mangotori barang daur ulang na ias.',
          'Bungkus sampah higienis denggan andorang dibahen tu tong abu-abu.',
          'Kebiasaan na dumenggan: orui sampah residu marhite mamake inganan isi ulang.',
        ],
        whatItBecomes: 'TPA na diatur manang bahan bakar RDF di fasilitas khusus.',
        whyItMatters:
          'Lam otik isi tong residum, lam denggan cara ngolum—ganup botol isi ulang manang lap kain mangorui sampah na maol hancur.',
      },
    },
    sandboxKicker: '02. Latihan Eko Interaktif',
    sandboxTitle: 'Pillit Barang & Patubu Porlak Pikselmu',
    sortedLabel: 'Dipillit',
    resetLabel: 'Ulaki',
    sandboxBoxTitle: 'Tu Tong Dia do On Tama?',
    itemCounter: (c, t) => `Barang ${c} / ${t}`,
    sandboxPrompt: 'Klik tong piksel na pas di toru on:',
    sandboxEmptyHint: 'Pillit sada tong piksel di ginjang laho mameriksa alusmu dohot tingki hancurna.',
    correctBinText: 'Mantap! Tong na sintong!',
    wrongBinPrefix: 'Na sintong masuk tu',
    nextItemBtn: 'Barang Berikutna ▶',
    sandboxItems: {
      'banana-peel': {
        name: 'Kulit Pisang',
        tip: 'Denggan situtu tu kompos jabu manang biopori—hancur holan 2–4 minggu.',
        decomposeNote: '2–4 minggu',
      },
      'pet-bottle': {
        name: 'Botol Aek na Niburi',
        tip: 'Pakosong, buri, jala papipih asa boi Bank Sampah mandaur ulang plastik PET.',
        decomposeNote: '450 taon molo dibolongkon',
      },
      'used-battery': {
        name: 'Baterei AA Bekas',
        tip: 'Isina logam berat! Lakban ujungna jala papungu di toples mahiang tu kotak B3.',
        decomposeNote: 'Resiko bocor bisa',
      },
      'coffee-sachet': {
        name: 'Sachet Kopi Foil',
        tip: 'Lapisan plastik dohot foil maol disirang. Tuhor kemasan isi ulang na umbalga molo boi.',
        decomposeNote: '300+ taon',
      },
      'cardboard-box': {
        name: 'Kardus Mie Mahiang',
        tip: 'Lipat pipih jala jaga mahiang—kardus ias mura situtu didaur ulang.',
        decomposeNote: '2 bulan (dumenggan daur ulang)',
      },
      'greasy-tissue': {
        name: 'Tisu Marminyak',
        tip: 'Minyak manegai serat daur ulang harotas, gabe tisu kotor masuk tu residu.',
        decomposeNote: '2–4 minggu (ndang daur ulang)',
      },
      'broken-cfl': {
        name: 'Lampu CFL Mate',
        tip: 'Lampu CFL mangandung uap merkuri jala ingkon ditangani songon sampah B3.',
        decomposeNote: 'Kaca & uap marbisa',
      },
      'coffee-grounds': {
        name: 'Ampas Kopi',
        tip: 'Bahan organik godang nitrogen na dihalomohon suan-suanan dohot gea kompos.',
        decomposeNote: '3–6 minggu',
      },
    },
    gardenHeader: 'Porlak Kebiasaan Eko Ganup Ari',
    gardenBloomed: (c, t) => `${c} / ${t} Bungaran`,
    gardenTitle: 'Siram Bunga Matahari Pikselmu!',
    gardenStages: [
      'Boni Disuan · Centang kebiasaan laho manyiram!',
      'Tunas Metmet · Parmulaan na denggan!',
      'Batang Marbulung · Tubu gomos!',
      'Kuncup Gorsing · Nunga naeng bungaran!',
      'Bunga Bungaran · Porlak Eko Subur!',
    ],
    habits: {
      'habit-tumbler': 'Mamboan botol tumbler sandiri unang manuhor aek botol sekali pake',
      'habit-organic': 'Manirang kulit buah na maraek sian tong harotas dohot plastik mahiang',
      'habit-rinse': 'Pakosong jala mamburi botol andorang dibahen tu tong Daur Ulang',
      'habit-bag': 'Mamboan tas kain manang anyaman tingki marbelanja manang manuhor jajan',
    },
    play32BitBtn: 'Meam Turi-turian 8-Bit',
    bankKicker: '03. Ekonomi Sirkular Huta',
    bankTitle: 'Songon Dia Ulaon ni Bank Sampah di Indonesia',
    bankSteps: [
      {
        step: '01. Pillit & Paias di Jabu',
        detail:
          'Siranghon barang daur ulang mahiang (botol PET, kardus, kaleng, kaca) sian sampah dapur maraek jala buri botol satongkin.',
      },
      {
        step: '02. Timbang di Bank Sampah',
        detail:
          'Boan sampah naung dipillit tu Bank Sampah hutam, disi angka relawan manimbang ganup jenis dohot jujur.',
      },
      {
        step: '03. Dapot Tabungan & Orui Sampah TPA',
        detail:
          'Ganup kilogram gabe tabungan ni warga jala pastihon bahan ias sahat tu pabrik daur ulang resmi.',
      },
    ],
    trophyHeader: 'Rak Lencana Turi-turianmu',
    bestScore: (s) => `Na Dumenggan: ${s} / 5`,
    ecoGuardianName: 'Panjaga Tano',
    ecoGuardianLocked: 'Dapot 4–5 pillitan bisuk',
    wakeUpName: 'Tanda Pasingot',
    wakeUpLocked: 'Ujung pasingot',
    unlockedPrefix: 'Tarbuka',
  },
  game: {
    cartridgeTitle: 'Bin There, Done That · Turi-turian Eko 8-Bit',
    titleKicker: 'Petualangan Klik & Tudu 8-Bit 5 Bab',
    titleHeading: 'Petualangan Eko ni Raka & Kiko',
    titleBody:
      'Klik didia pe di dalan piksel 8-bit laho mardalan, periksa barang piksel na marsinondang laho petunjuk eko, jala alusi sungkun-sungkun langsung di bagasan jendela meam. Dapot 4–5 pillitan bisuk laho mambuka Lencana Panjaga Tano, manang dapot Lencana Tanda Pasingot dohot pedoman boasa mamillit sampah mansai ringkot.',
    startBtn: 'Pungka Petualangan',
    guideBtn: 'Pedomanna',
    bestLabel: (s) => `Na Dumenggan: ${s} / 5`,
    unlockedLabel: 'Tarbuka',
    chPrefix: 'BAB',
    harmonyLabels: { starting: 'Parmulaan', growing: 'Martubu', thriving: 'Subur' },
    restartBtn: 'Ulaki',
    pathHint: 'Klik dalan laho mardalan · Klik barang laho mameriksa',
    questBadge: '! MISI',
    pathGuidedTag: 'Mardalan Mangihuthon Dalan',
    goToQuestionBtn: 'Tu Sungkun-sungkun ▶',
    answerQuestionBtn: 'Alusi Sungkun-sungkun ▶',
    nextChapterBtn: 'Bab Berikutna ▶',
    unlockBadgeBtn: 'Buka Lencana ▶',
    cluePrefix: 'Petunjuk',
    questionPrefix: (n) => `Sungkun-sungkun Bab ${n}`,
    smartChoicePrefix: 'Pillitan Eko Bisuk',
    ecoCautionPrefix: 'Pasingot Eko',
    floatingSmart: '+1 Pillitan Bisuk',
    floatingCaution: 'Manat Eko!',
    endingCartridgeGood: 'Lencana Khusus Tarbuka',
    endingCartridgeBad: 'Lencana Pasingot Tarbuka',
    endingScore: (s, t) => `Skor: ${s} / ${t}`,
    endingGoodKicker: 'Lencana Khusus Tarbuka · Penjaga Bumi',
    endingBadKicker: 'Lencana Pasingot Tarbuka · Tanda Waspada',
    endingGoodTitle: 'Lencana Panjaga Tano Dapot!',
    endingBadTitle: 'Lencana Tanda Pasingot: Boasa Mamillit Sampah Ringkot',
    endingSmartSummary: (s, t) => `Pillitan Eko Bisuk: ${s} sian ${t}`,
    endingGoodBody:
      'Las situtu roha ni Raka dohot Kiko! Pillitan bisukmu manjaga plastik sekali pake dao sian sunge, manirang baterei B3 dohot aman, jala mangurupi Bank Sampah huta lam maju.',
    endingBadBody:
      'Diida Raka dohot Kiko adong dope dalan hatop na mancampur daur ulang dohot sipanganon, pasombu plastik tu sunge, manang mambolongkon sampah marbisa. Jaha pedoman jempek di toru on jala meam muse laho dapot Lencana Panjaga Tano!',
    playAgainBtn: 'Meam Muse',
    replayBadgeBtn: 'Meam Muse tu Panjaga Tano',
    volunteerBtn: 'Relawan di Indonesia',
    whySortKicker: 'Boasa Mamillit Sampah na Sintong Mansai Ringkot',
    whySortTitle: 'Aha do Masa Molo Sampah Ndang Dipillit Denggan?',
    whySortIntro:
      'Mancampur sampah organik maraek, plastik ias, dohot barang jabu marbisa manegai lingkungan dohot sunge di Indonesia. On ma alana boasa kebiasaan mamillit ringkot ganup ari:',
    improveHeading: 'Pillitan sian Parmeamanmu na Boi Dipauli',
    chapterWord: 'Bab',
    recapHeading: 'Catatan Petualangan 5 Bab',
    cautionaryReasons: [
      {
        title: '01. Sampah Campuran Mambahen Gas Metana TPA',
        body: 'Molo sisa sipanganon maraek tartimbun kantong plastik di TPA, busukna so adong oksigen mambahen gas metana jala mamaraek harotas dohot plastik gabe ndang boi didaur ulang.',
      },
      {
        title: '02. Sampah B3 na Campur Manracuni Tano & Aek',
        body: 'Barang jabu marbisa songon baterei AA, lampu CFL, dohot elektronik lama bocor logam berat songon timbal, merkuri, dohot kadmium tu aek tano dohot sumur warga.',
      },
      {
        title: '03. Plastik Habang Mangambati Sunge & Manegai Laut',
        body: 'Udan na doras di Indonesia hatop mamboan plastik dohot sachet pinggir dalan tu bondar dohot sunge, mambahen banjir jala mikroplastik tu terumbu karang.',
      },
      {
        title: '04. Tolu Kebiasaan Mura na Boi Dipungka Sadari On',
        body: 'Bahen dua tong sederhana di jabu (organik maraek vs daur ulang mahiang), boan tumbler dohot tas kain tingki marbelanja, jala simpan baterei bekas di toples mahiang tu kotak B3.',
      },
    ],
    chapters: {
      'pasar-pagi': {
        title: 'Onan Manogot',
        location: 'Lapak Buah & Sayur Huta',
        introLine:
          'Horas manogot! Klik dalan batu manang lapak onan laho mandiori petunjuk, dung i ro ma tu Lapak Kasir tu pillitan eko parjolo.',
        hotspots: {
          'pasar-bag-clue': {
            label: 'Karanjang Anyaman',
            dialogue:
              'Ida ma karanjang bulu dohot tas kain on! Sada tas guna ulang na gogo boi mangganti marratus kantong plastik tipis ganup taon.',
          },
          'pasar-fruit-clue': {
            label: 'Peti Buah',
            dialogue:
              'Inang Sari papunguhon tangkai mangga dohot bulung pisang tu ember organik asa boi dongan sahuta mambahen kompos porlak, ndang sampah TPA.',
          },
          'pasar-decision': {
            label: 'Lapak Kasir',
            dialogue:
              'Nunga tatuhor mangga, tempe, dohot sayur rata! Partiga-tiga mambuat opat kantong plastik tipis laho mambungkus sada-sada. Aha do siulahononta?',
            choices: {
              'pasar-good': {
                label: 'Pake tas kain guna ulangta & bahen sayur langsung tu bagasanna',
                outcomeText:
                  'Mantap! Nunga diambati ho opat kantong plastik sekali pake unang masuk tu bondar dohot sunge huta.',
                lessonSummary: 'Mamboan tas guna ulang mangambati sampah plastik andorang so tubu.',
                consequenceTag: 'Kantong plastik diambati',
              },
              'pasar-bad-1': {
                label: 'Buat sude opat kantong plastik ala gratis jala hatop',
                outcomeText:
                  'Kantong plastik onan tipis mura ribak jala jarang didaur ulang—godang habang tu sunge manang di TPA marratus taon.',
                lessonSummary: 'Kantong plastik tipis mangambati bondar jala pecah gabe mikroplastik.',
                consequenceTag: 'Plastik sekali pake tamba',
              },
              'pasar-bad-2': {
                label: 'Pangido plastik rangkap dua asa unang bocor',
                outcomeText:
                  'Plastik rangkap dua gabe ualu kantong tipis sian belanja satongkin! Tas kain na boi niburi dohot kotak sipanganon dao dumenggan.',
                lessonSummary: 'Plastik rangkap dua pagodang sampah plastik murah na so dijalo bank sampah.',
                consequenceTag: 'Bungkus plastik palobihu',
              },
            },
          },
        },
      },
      'school-yard': {
        title: 'Kantin Sikola',
        location: 'Alaman & Pantar Mangan',
        introLine:
          'Nunga sidung istirahat mangan! Mardalan di alaman batu laho mameriksa Isi Ulang Aek dohot Tong Pillit, dung i tu Meja Mangan.',
        hotspots: {
          'school-refill-clue': {
            label: 'Isi Ulang Aek',
            dialogue:
              'Mamboan tumbler sandiri tu stasiun isi ulang manghemat hira-hira 150 galas plastik sekali pake sataon sikola!',
          },
          'school-bins-clue': {
            label: 'Tong Pillit',
            dialogue:
              'Ingot: rata (ijo) tu sisa sipanganon & bulung pisang, gorsing (kuning) tu botol mahiang ias, jala abu-abu tu bungkus marminyak.',
          },
          'school-decision': {
            label: 'Meja Mangan',
            dialogue:
              'Di meja adong satonga botol teh manis, indahan sisa, dohot bungkus jajan foil marminyak. Songon dia hita paiashon meja?',
            choices: {
              'school-bad-1': {
                label: 'Bolongkon sude rap tu tong na jonok asa hatop mulak tu kelas',
                outcomeText:
                  'Oale! Teh sisa use mangotori harotas dohot plastik di tong, manegai barang daur ulang gabe sude tu TPA.',
                lessonSummary: 'Mancampur aek dohot sipanganon tu tong mahiang manegai bahan daur ulang.',
                consequenceTag: 'Daur ulang kotor',
              },
              'school-good': {
                label: 'Pakosong botol, indahan tu Ijo, botol ias tu Kuning, foil tu Abu-abu',
                outcomeText:
                  'Pas situtu! Botol na kosong jala mahiang boi didaur ulang bank sampah sikola.',
                lessonSummary: 'Pakosong aek jala pas tu tongna manjaga jalur daur ulang tongtong ias.',
                consequenceTag: 'Pillit 3 jalur ias',
              },
              'school-bad-2': {
                label: 'Bahen bungkus foil marminyak dohot botol gok rap tu tong Kuning',
                outcomeText:
                  'Unang sala! Bungkus foil marlapis na marminyak ima sampah residu—masuk tu tong kuning mangotori plastik ias.',
                lessonSummary: 'Sachet foil marlapis masuk tu Residu, ndang tu tong Kuning Daur Ulang.',
                consequenceTag: 'Sala pillit daur ulang',
              },
            },
          },
        },
      },
      'riverside-path': {
        title: 'Jembatan Pinggir Sunge',
        location: 'Sunge Huta & Jembatan Hau',
        introLine:
          'Tingki mulak tu jabu, ihuthon dalan tano jala taripar jembatan hau! Klik barang di pinggir sunge dohot bariba laho mameriksa.',
        hotspots: {
          'river-barrier-clue': {
            label: 'Pangambat Sampah',
            dialogue:
              'Tim sunge di Indonesia mamake pangambat na mumbang songon on laho manangkup plastik andorang sahat tu laut—ganup sampah na dibuat di darat mansai marguna!',
          },
          'river-bottles-clue': {
            label: 'Botol Mabaor',
            dialogue:
              'Botol-botol on mabaor sian bondar dalan dung udan nabodari. Dekke dohot labi-labi sunge jotjot mangira plastik i sipanganon.',
          },
          'river-decision': {
            label: 'Tumpukan Sampah',
            dialogue:
              'Adong tumpukan botol plastik mahiang dohot bungkus jajan di pinggir dalan bariba sunge andorang so ro udan botari. Aha ulaonta?',
            choices: {
              'river-bad-1': {
                label: 'Tondang tumpukan i tu duhut na timbo asa idaon ias dalan',
                outcomeText:
                  'Manabunihon sampah di ramba ndang mangagohon sampah—udan borgin on mamboan langsung tu sunge dohot laut.',
                lessonSummary: 'Sampah pinggir dalan na ditabunihon mabaor tu sunge uju ro udan.',
                consequenceTag: 'Resiko polusi sunge',
              },
              'river-bad-2': {
                label: 'Pasombu disi ala halak na asing mambolongkon, ndang hita',
                outcomeText:
                  'Molo sude paima halak na asing, sampah pinggir sunge hatop martumpuk jala mangambati saluran aek tingki udan.',
                lessonSummary: 'Holong tu huta dipungka sian mambuat sampah metmet pe dohot aman.',
                consequenceTag: 'Sampah sunge dipasombu',
              },
              'river-good': {
                label: 'Papungu botol mahiang di tasta laho daur ulang & buang bungkus tu tong',
                outcomeText:
                  'Ulaon pahlawan! Nunga dijaga ho plastik dao sian sunge jala gabe tiruan na uli tu dongan sahuta.',
                lessonSummary: 'Papunguhon plastik pinggir sunge mangambati sampah laut jala manjaga binatang aek.',
                consequenceTag: 'Pinggir sunge tarjaga',
              },
            },
          },
        },
      },
      'home-kitchen': {
        title: 'Dapur Jabu',
        location: 'Dapur Keluarga & Teras Porlak',
        introLine:
          'Nunga sahat di jabu! Mardalan di lantai dapur laho mameriksa Mangkok Sayur dohot Toples Minyak, dung i periksa Baterei Lama.',
        hotspots: {
          'kitchen-compost-clue': {
            label: 'Mangkok Sayur',
            dialogue:
              'Ujung wortel, kulit bawang, dohot kulit tolur masuk tu ember kompos dapur na tutup—unang dibungkus plastik campur sampah biasa.',
          },
          'kitchen-oil-clue': {
            label: 'Toples Minyak',
            dialogue:
              'Unang tuang minyak goreng bekas (minyak jelantah) tu wastafel! Minyak na ngali di botol boi diolah gabe biodiesel manang sabun eko.',
          },
          'kitchen-decision': {
            label: 'Baterei Lama',
            dialogue:
              'Senter ta nunga mate jala adong opat baterei AA bekas di bagasanna. Songon dia hita mambolongkon baterei on?',
            choices: {
              'kitchen-good': {
                label: 'Lakban ujung baterei jala simpan di toples label B3 tu titik setor marbisa',
                outcomeText:
                  'Bisuk situtu! Manganggap baterei songon sampah B3 manjaga logam berat marbisa dao sian tano dohot aek inumon ta.',
                lessonSummary: 'Baterei ima sampah B3 marbisa jala ingkon disirang tu titik setor khusus.',
                consequenceTag: 'Bocor bisa diambati',
              },
              'kitchen-bad-1': {
                label: 'Dabuhon tu kantong sampah dapur biasa—ala metmet do pe',
                outcomeText:
                  'Nang pe metmet, baterei boi marosak di TPA jala bocor kadmium, seng, dohot merkuri marbisa tu aek tano.',
                lessonSummary: 'Baterei metmet tongtong mangaluarkon logam berat marbisa di TPA biasa.',
                consequenceTag: 'Sampah B3 campur',
              },
              'kitchen-bad-2': {
                label: 'Bahen tu tong Kuning Daur Ulang rap dohot kaleng aluminium',
                outcomeText:
                  'Manat! Baterei jabu ima sampah B3 jala boi mambahen api di truk sortir daur ulang biasa.',
                lessonSummary: 'Baterei ndang jadi masuk tu tong kuning biasa—ingkon jalur B3.',
                consequenceTag: 'Bahaya sortir B3',
              },
            },
          },
        },
      },
      'waste-bank': {
        title: 'Bank Sampah Huta',
        location: 'Porlak Warga & Pantar Pillit',
        introLine:
          'Inganan parpudi! Mardalan di dalan porlak mamolus Papan Unang Manutung dohot Kotak Kompos, dung i tu Meja Timbang Bank Sampah!',
        hotspots: {
          'bank-burn-clue': {
            label: 'Papan Unang Manutung',
            dialogue:
              'Manutung plastik dohot sampah alaman mangaluarkon gas dioksin marbisa dohot timus alus na manegai paru-paru—mamillit tongtong umaman.',
          },
          'bank-decision': {
            label: 'Meja Timbang',
            dialogue:
              'Adong di hita botol PET ias pipih, kardus mahiang, dohot sakantong kulit buah. Songon dia hita pasidungkon misi eko ta?',
            choices: {
              'bank-bad-1': {
                label: 'Tinggalhon sude tolu kantong di pudi pagar asa hatop mulak',
                outcomeText:
                  'Mambolongkon kantong campuran mambahen busuk na manjou hama jala manegai ulaon ni angka relawan huta.',
                lessonSummary: 'Pasahat sampah naung dipillit denggan pastihon bahan tutu didaur ulang.',
                consequenceTag: 'Bolongkon so dipillit',
              },
              'bank-good': {
                label: 'Bahen kulit buah tu Kotak Kompos & timbang botol + kardus ias di Bank',
                outcomeText:
                  'Misi sidung! Botol dohot kardus dicatat tu buku tabungan warga, jala kulit buah pasuburhon porlak huta!',
                lessonSummary: 'Mambahen kompos organik jala manimbang daur ulang ias pasidungkon siklus sirkular.',
                consequenceTag: 'Siklus bank sampah denggan',
              },
              'bank-bad-2': {
                label: 'Tutung kardus mahiang dohot plastik rap di alaman asa moru',
                outcomeText:
                  'Manutung plastik mangaluarkon timus kimia marbisa dohot arang alus na tading di udara huta jala di suan-suanan.',
                lessonSummary: 'Manutung sampah terbuka mambahen polusi udara marbisa—unang hea manutung plastik.',
                consequenceTag: 'Polusi tutungan marbisa',
              },
            },
          },
          'bank-compost-clue': {
            label: 'Kotak Kompos',
            dialogue:
              'Anggo ma bau tano na seger on! Kotak kompos hau on mangubah bulung huta dohot kulit buah gabe pupuk porlak warga.',
          },
        },
      },
    },
  },
  volunteer: {
    kicker: 'Ulaon Lingkungan Nyata · Indonesia',
    title: 'Kesempatan Relawan Lingkungan di Indonesia',
    subtitle:
      'Nunga rade patuduhon na diparsiajari di ngolu siganup ari? Dohot ma tu tim paias sunge, pusat zero-waste, gerakan naposo eko, dohot punguan manuan mangrove—ganup kartu langsung tu situs web resmina.',
    prepLabel: 'Persiapan Relawan',
    prepTips: [
      {
        title: 'Pake Sipatu Tutup & Topi',
        detail: 'Sipatu na gogo, topi mata ni ari, dohot baju nyaman manjaga ho aman di pinggir sunge dohot pantai.',
      },
      {
        title: 'Boan Tumbler Isi Ulang',
        detail: 'Jaga pamatang tongtong seger di las ni ari Indonesia unang manambai sampah botol sekali pake.',
      },
      {
        title: 'Boan Sarung Tangan Karejo',
        detail: 'Sarung tangan katun na hapal manang karet manjaga tanganmu tingki mamillit kaca, kaleng, manang plastik maraek.',
      },
    ],
    searchPlaceholder: 'Lului organisasi, kota, manang ulaon...',
    showingCount: (s, t) => `Patuduhon ${s} / ${t} punguan`,
    resetBtn: 'Ulaki',
    regionLabel: 'Wilayah',
    focusLabel: 'Fokus',
    allRegions: 'Sude Wilayah',
    allFocus: 'Sude Fokus',
    regions: {
      Nationwide: 'Sandok Indonesia',
      Bali: 'Bali',
      Java: 'Jawa',
      'Sulawesi & Eastern Indonesia': 'Sulawesi & Indonesia Purba',
    },
    focuses: {
      'River & Beach Cleanup': 'Paias Sunge & Pantai',
      'Waste Sorting & Recycling': 'Mamillit & Daur Ulang',
      'Youth & Education': 'Naposo & Edukasi',
      Reforestation: 'Manuan Hau & Harangan',
    },
    noMatchTitle: 'Ndang adong punguan relawan na pas',
    noMatchBody: 'Cuba hapus sada filter manang lului wilayah Indonesia na umbidang.',
    showAllBtn: 'Patuduhon Sude Organisasi',
    howHelpLabel: 'Cara Relawan Mangurupi',
    visitWebsiteBtn: 'Buka Situs Web',
    orgs: {
      'sungai-watch': {
        summary:
          'Mamasang pangambat sampah na mumbang di sunge-sunge Indonesia laho mangambati plastik tu laut jala rutin paias sunge rap warga.',
        activities: ['Paias sunge & pantai ganup minggu', 'Mamillit plastik na dipapungu di stasiun pemulihan'],
      },
      'divers-clean-action': {
        summary:
          'Organisasi konservasi laut ni naposo na mangulahon paias pesisir dohot toru ni laut, riset sampah laut, dohot edukasi warga.',
        activities: ['Paias pesisir & pulo', 'Relawan naposo & magang riset kelautan'],
      },
      waste4change: {
        summary:
          'Perusahaan sosial pangaturan sampah na mandorong mamillit zero-waste-to-landfill, setor daur ulang, dohot edukasi sirkular.',
        activities: ['Kampanye mamillit sampah warga', 'Magang keberlanjutan & program Send Your Waste'],
      },
      'role-zerowaste': {
        summary:
          'Mangulahon ZeroWaste Center interaktif na mangajari mamillit sampah praktis, kompos, daur ulang sabun, dohot paias pantai ganup bulan.',
        activities: ['Paias pantai ganup bulan', 'Pelatihan kompos & mamillit langsung'],
      },
      'pandawara-group': {
        summary:
          'Gerakan naposo lingkungan na manjou marribu relawan warga paiashon sunge, bondar, dohot pesisir na gok sampah di Indonesia.',
        activities: ['Paias sunge balga rap warga', 'Gerakan paulihon saluran aek huta'],
      },
      'greeneration-foundation': {
        summary:
          'Lembaga nirlaba na mandorong konsumsi lestari dohot kebiasaan mamillit sampah marhite naposo, bahan sikola, dohot kampanye eko.',
        activities: ['Program relawan kampanye eko', 'Workshop literasi lingkungan'],
      },
      'bye-bye-plastic-bags': {
        summary:
          'Gerakan na dipungka angka pelajar laho mangurupi naposo di kota-kota Indonesia manadingkon plastik sekali pake marhite sikola dohot aksi paias.',
        activities: ['Dohot tu cabang naposo kotam', 'Presentasi sikola & tukar tas onan'],
      },
      lindungihutan: {
        summary:
          'Platform konservasi manuan rap na padomuhon relawan dohot ulaon manuan mangrove pesisir dohot paulihon harangan di Indonesia.',
        activities: ['Ari manuan hau & mangrove relawan', 'Papungu dana konservasi warga'],
      },
      'ecoranger-indonesia': {
        summary:
          'Marulaon rap warga inganan wisata pesisir laho paulihon pusat mamillit sampah jala manjaga pantai tongtong ias sataon.',
        activities: ['Pusat mamillit sampah wisata', 'Edukasi sampah pariwisata lokal'],
      },
      'no-trash-triangle': {
        summary:
          'Manjaga terumbu karang Segitiga Karang marhite sistem papungu sampah huta, pangambat plastik sunge, dohot klub eko siswa.',
        activities: ['Paias pesisir inganan terumbu karang', 'Papungu sampah huta & edukasi sikola'],
      },
      'world-cleanup-day-id': {
        summary:
          'Gerakan paias taonan na umbalga di Indonesia na padomuhon relawan, sikola, dohot punguan marhite platform Indorelawan.',
        activities: ['Aksi paias nasional ganup taon', 'Koordinasi cabang kota lokal'],
      },
    },
  },
};
