import type { CoreTranslationBundle } from './types';

export const id: CoreTranslationBundle = {
  code: 'id',
  languageName: 'Bahasa Indonesia',
  changeLanguage: 'Bahasa',
  modal: {
    kicker: 'Selamat Datang di Bin There, Done That',
    title: 'Pilih Bahasamu',
    subtitle:
      'Pilih bahasa untuk belajar memilah sampah, memainkan game eko piksel 8-bit, dan menemukan aksi relawan lingkungan di Indonesia.',
    continueBtn: 'Mulai Menjelajah',
  },
  nav: {
    learn: 'Belajar',
    guide: 'Panduan Pilah',
    game: 'Game Eko',
    volunteer: 'Relawan',
    charities: 'Donasi',
    playStory: 'Main Game',
  },
  footer: {
    tagline: 'Pilah Sampah Cerdas & Edukasi Lingkungan 8-Bit untuk Indonesia',
  },
  learn: {
    heroKicker: 'Bin There, Done That · Panduan Lapangan Eko',
    heroTitle: 'Pilah Sampah dengan Bijak, Jaga Indonesia Tetap Asri',
    heroBody:
      'Setiap kulit pisang yang dikomposkan, setiap botol yang dibilas untuk Bank Sampah, dan setiap baterai yang disimpan aman turut melindungi sungai, hutan, dan taman warga Indonesia. Jelajahi panduan piksel kami lalu mainkan Petualangan Cerita, Eco-Sniper, atau Trash Dash!',
    heroPrimaryCta: 'Mainkan Game Eko 8-Bit',
    heroSecondaryCta: 'Relawan di Indonesia',
    heroStats: ['4 Jenis Sampah Eko', '3+ Game 8-Bit Seru', '11 Komunitas Relawan'],
    heroSceneHeader: 'Taman Desa Eko Indonesia · Adegan 8-Bit',
    heroSceneTag: 'Tong Organik + Daur Ulang',
    natureImpact: {
      soil: {
        stat: '50%+ Organik',
        title: 'Suburkan Kebun, Bukan TPA',
        detail:
          'Lebih dari separuh sampah rumah tangga di Indonesia adalah sisa dapur organik yang bisa menyuburkan tanah, bukan menghasilkan gas metana di TPA.',
      },
      rivers: {
        stat: 'Sungai Tetap Bersih',
        title: 'Jaga Aliran Air Tetap Jernih',
        detail:
          'Memilah plastik kering dan menghindari kantong sekali pakai mencegah sampah tersapu ke selokan, sungai, dan terumbu karang saat hujan deras.',
      },
      forests: {
        stat: 'Hemat Kertas Baru',
        title: 'Lindungi Hutan Tropis',
        detail:
          'Menjaga kardus dan buku catatan tetap kering serta terpisah dari makanan basah memungkinkan Bank Sampah mendaur ulang serat kertas berulang kali.',
      },
      community: {
        stat: '10.000+ Bank Sampah',
        title: 'Tumbuhkan Desa Sirkular',
        detail:
          'Kelompok Bank Sampah di seluruh Indonesia mengubah bahan daur ulang bersih menjadi tabungan warga dan taman lingkungan yang lebih hijau.',
      },
    },
    guideKicker: '01. Stasiun Pilah Sampah',
    guideTitle: 'Kenali Empat Tong Sampah Sehari-hari',
    guideSubtitle:
      'Klik tong piksel di bawah ini untuk melihat apa saja yang masuk ke dalamnya, tips persiapan singkat, dan bagaimana pemilahan mengembalikan sumber daya ke alam.',
    breakdownPrefix: 'Terurai',
    commonItemsHeading: 'Contoh Barang Sehari-hari',
    prepStepsHeading: 'Persiapan Cepat Sebelum Memilah',
    breakdownLabel: 'Waktu Penguraian Alami',
    transformsLabel: 'Diolah Menjadi Apa',
    whyMattersLabel: 'Mengapa Pemilahan Ini Penting',
    categories: {
      organic: {
        name: 'Sampah Organik',
        binLabel: 'Tong Hijau',
        tagline: 'Sisa makanan alami dan potongan tanaman yang mengembalikan nutrisi ke tanah.',
        decompositionTime: '2 minggu – 3 bulan',
        examples: [
          'Kulit buah & potongan sayur',
          'Ampas kopi & daun teh tubruk',
          'Daun kering gugur & ranting kebun',
          'Nasi sisa & lauk makanan',
        ],
        prepSteps: [
          'Tiriskan kuah atau cairan berlebih sebelum memasukkan sisa makanan ke tong organik.',
          'Lepaskan karet gelang, bungkus plastik, dan stiker buah terlebih dahulu.',
          'Potong kulit buah berukuran besar agar lebih cepat terurai di komposter atau lubang biopori.',
        ],
        whatItBecomes: 'Kompos kebun kaya nutrisi, cairan pembersih eco-enzyme, atau pakan maggot BSF.',
        whyItMatters:
          'Sampah organik mencakup lebih dari setengah sampah rumah tangga Indonesia. Menjauhkannya dari TPA mencegah gas metana sekaligus menjaga sampah daur ulang tetap kering.',
      },
      recyclable: {
        name: 'Anorganik Daur Ulang',
        binLabel: 'Tong Kuning',
        tagline: 'Plastik, kertas, kaca, dan logam bersih yang bisa diolah menjadi produk baru.',
        decompositionTime: '50 – 500 tahun di alam',
        examples: [
          'Botol minum PET & jeriken HDPE bersih',
          'Kardus kering & buku tulis bekas',
          'Kaleng minuman aluminium & kaleng biskuit',
          'Botol kaca & stoples makanan utuh',
        ],
        prepSteps: [
          'Kosongkan dan bilas singkat botol atau kaleng agar tidak berbau.',
          'Keringkan sebentar, lalu lipat kardus dan pipihkan botol plastik untuk menghemat ruang.',
          'Setorkan pilahan bersih ke Bank Sampah terdekat di lingkunganmu.',
        ],
        whatItBecomes: 'Bubur kertas daur ulang, serat poliester untuk tas, kaleng aluminium baru, dan botol kaca leburan.',
        whyItMatters:
          'Bahan daur ulang yang bersih dan kering punya nilai ekonomi nyata di Bank Sampah serta menekan kebutuhan plastik baru dan penebangan pohon.',
      },
      b3: {
        name: 'Bahan Berbahaya & Beracun (B3)',
        binLabel: 'Titik Kumpul Merah',
        tagline: 'Barang beracun, mudah terbakar, atau kimiawi yang tidak boleh bercampur dengan sampah biasa.',
        decompositionTime: 'Tidak pernah terurai dengan aman',
        examples: [
          'Baterai AA / AAA bekas & baterai ponsel',
          'Lampu neon/CFL pecah & lampu tabung',
          'Obat kedaluwarsa & kaleng semprot aerosol',
          'Pengisi daya, kabel, & elektronik kecil rusak',
        ],
        prepSteps: [
          'Simpan baterai dan sampah elektronik dalam stoples kering tertutup jauh dari sinar matahari.',
          'Rekatkan ujung logam baterai bekas dengan selotip untuk mencegah percikan api.',
          'Serahkan ke titik kumpul B3 kota, toko elektronik, atau Bank Sampah bersertifikat.',
        ],
        whatItBecomes: 'Bahan kimia yang dinetralkan secara aman serta logam berharga seperti seng, tembaga, dan litium.',
        whyItMatters:
          'Satu baterai yang dibuang sembarangan dapat membocorkan merkuri, kadmium, atau timbal ke tanah dan air tanah, mencemari tanaman dan sumur warga.',
      },
      residual: {
        name: 'Sampah Residu',
        binLabel: 'Tong Abu-abu',
        tagline: 'Kemasan berlapis ganda atau barang kotor yang saat ini belum bisa dikomposkan atau didaur ulang.',
        decompositionTime: '100 – 450+ tahun',
        examples: [
          'Saset kopi & bungkus camilan berlapis foil',
          'Kertas berminyak & tisu bekas pakai',
          'Popok sekali pakai & pembalut',
          'Wadah makanan styrofoam & spons rusak',
        ],
        prepSteps: [
          'Pisahkan sampah residu agar tidak mengotori bahan daur ulang yang bersih.',
          'Bungkus sampah higienis dengan rapat sebelum dimasukkan ke tong residu abu-abu.',
          'Kebiasaan terbaik: kurangi residu dari sumbernya dengan beralih ke wadah isi ulang.',
        ],
        whatItBecomes: 'TPA terkelola atau bahan bakar turunan sampah (RDF) khusus di fasilitas yang tersedia.',
        whyItMatters:
          'Mengecilkan isi tong residu adalah tanda paling nyata gaya hidup minim sampah—setiap tumbler isi ulang atau sapu tangan kain mengurangi tumpukan residu di TPA.',
      },
    },
    sandboxKicker: '02. Latihan Eko Interaktif',
    sandboxTitle: 'Pilah Barang & Tumbuhkan Taman Pikselmu',
    sortedLabel: 'Terpilah',
    resetLabel: 'Ulang',
    sandboxBoxTitle: 'Masuk ke Tong Mana Barang Ini?',
    itemCounter: (c, t) => `Barang ${c} / ${t}`,
    sandboxPrompt: 'Klik tong piksel yang tepat di bawah ini:',
    sandboxEmptyHint: 'Pilih salah satu tong piksel di atas untuk memeriksa jawabanmu dan melihat waktu penguraiannya.',
    correctBinText: 'Pilahan tepat! Tong yang benar!',
    wrongBinPrefix: 'Seharusnya masuk ke',
    nextItemBtn: 'Barang Berikutnya ▶',
    sandboxItems: {
      'banana-peel': {
        name: 'Kulit Pisang',
        tip: 'Sangat bagus untuk kompos rumah atau lubang biopori—terurai hanya dalam 2–4 minggu.',
        decomposeNote: '2–4 minggu',
      },
      'pet-bottle': {
        name: 'Botol Air Bersih',
        tip: 'Kosongkan, bilas, dan pipihkan agar Bank Sampah dapat mendaur ulang plastik PET-nya.',
        decomposeNote: '450 tahun jika dibuang sembarangan',
      },
      'used-battery': {
        name: 'Baterai AA Bekas',
        tip: 'Mengandung logam berat! Tutup ujungnya dengan selotip dan simpan di stoples kering untuk kotak B3.',
        decomposeNote: 'Risiko kebocoran beracun',
      },
      'coffee-sachet': {
        name: 'Saset Kopi Foil',
        tip: 'Lapisan plastik dan foil yang menyatu sulit dipisahkan. Pilih kemasan isi ulang besar bila memungkinkan.',
        decomposeNote: '300+ tahun',
      },
      'cardboard-box': {
        name: 'Kardus Mi Kering',
        tip: 'Lipat rata dan jaga tetap kering—kardus bersih adalah salah satu bahan paling mudah didaur ulang.',
        decomposeNote: '2 bulan (lebih baik didaur ulang)',
      },
      'greasy-tissue': {
        name: 'Tisu Berminyak',
        tip: 'Minyak merusak serat bubur kertas daur ulang, sehingga tisu kotor masuk ke sampah residu.',
        decomposeNote: '2–4 minggu (tidak bisa didaur ulang)',
      },
      'broken-cfl': {
        name: 'Lampu CFL Mati',
        tip: 'Lampu neon kompak mengandung uap merkuri sehingga memerlukan penanganan khusus B3.',
        decomposeNote: 'Kaca & uap berbahaya',
      },
      'coffee-grounds': {
        name: 'Ampas Kopi Seduh',
        tip: 'Bahan organik kaya nitrogen yang sangat disukai tanaman dan cacing kompos.',
        decomposeNote: '3–6 minggu',
      },
    },
    gardenHeader: 'Taman Kebiasaan Eko Harian',
    gardenBloomed: (c, t) => `${c} / ${t} Mekar`,
    gardenTitle: 'Siram Bunga Matahari Pikselmu!',
    gardenStages: [
      'Benih Ditanam · Centang kebiasaan untuk menyiramnya!',
      'Tunas Kecil · Awal yang hebat!',
      'Batang Berdaun · Tumbuh kuat!',
      'Kuncup Cerah · Hampir mekar!',
      'Bunga Matahari Mekar · Taman Eko Subur!',
    ],
    habits: {
      'habit-tumbler': 'Membawa tumbler minum isi ulang alih-alih membeli minuman kemasan',
      'habit-organic': 'Memisahkan kulit buah dan sisa makanan basah dari kertas & plastik kering',
      'habit-rinse': 'Mengosongkan dan membilas botol atau stoples sebelum masuk tong Daur Ulang',
      'habit-bag': 'Membawa tas kain atau keranjang anyaman saat belanja dan jajan',
    },
    play32BitBtn: 'Mainkan Game Eko 8-Bit',
    bankKicker: '03. Ekonomi Sirkular Komunitas',
    bankTitle: 'Cara Kerja Bank Sampah di Indonesia',
    bankSteps: [
      {
        step: '01. Pilah & Bersihkan di Rumah',
        detail:
          'Pisahkan bahan daur ulang kering (botol PET, kardus, kaleng, kaca) dari sisa dapur organik basah dan bilas singkat botol bekas.',
      },
      {
        step: '02. Timbang di Bank Sampah',
        detail:
          'Bawa pilahan ke Bank Sampah lingkungan, tempat relawan menimbang setiap kategori bahan secara transparan.',
      },
      {
        step: '03. Raih Tabungan & Kurangi TPA',
        detail:
          'Setiap kilogram tercatat menjadi saldo tabungan warga sekaligus memastikan bahan baku bersih benar-benar sampai ke pendaur ulang.',
      },
    ],
    trophyHeader: 'Rak Trofi Game Ekomu',
    bestScore: (s) => `Terbaik: ${s} / 5`,
    ecoGuardianName: 'Penjaga Bumi',
    ecoGuardianLocked: 'Raih skor 4–5 di game mana saja',
    wakeUpName: 'Tanda Waspada',
    wakeUpLocked: 'Akhiran peringatan',
    unlockedPrefix: 'Terbuka',
  },
  game: {
    cartridgeTitle: 'Bin There, Done That · Mode Cerita Eko 8-Bit',
    titleKicker: 'Petualangan Klik & Tunjuk 8-Bit 5 Bab',
    titleHeading: 'Misi Eko Raka & Kiko',
    titleBody:
      'Klik di mana saja pada jalur piksel 8-bit untuk berjalan, periksa benda piksel bercahaya untuk petunjuk eko, dan jawab pertanyaan langsung di layar game. Raih 4–5 pilihan cerdas untuk membuka Lencana Penjaga Bumi, atau dapatkan Lencana Tanda Waspada beserta panduan pentingnya memilah sampah.',
    startBtn: 'Mulai Petualangan',
    guideBtn: 'Panduan Pilah',
    bestLabel: (s) => `Terbaik: ${s} / 5`,
    unlockedLabel: 'Terbuka',
    chPrefix: 'BAB',
    harmonyLabels: { starting: 'Memulai', growing: 'Bertumbuh', thriving: 'Lestari' },
    restartBtn: 'Ulang',
    pathHint: 'Klik jalur untuk jalan · Klik objek untuk periksa',
    questBadge: '! MISI',
    pathGuidedTag: 'Petualangan Jalur Terpandu',
    goToQuestionBtn: 'Ke Pertanyaan ▶',
    answerQuestionBtn: 'Jawab Pertanyaan ▶',
    nextChapterBtn: 'Bab Berikutnya ▶',
    unlockBadgeBtn: 'Buka Lencana ▶',
    cluePrefix: 'Petunjuk',
    questionPrefix: (n) => `Pertanyaan Bab ${n}`,
    smartChoicePrefix: 'Pilihan Eko Cerdas',
    ecoCautionPrefix: 'Peringatan Eko',
    floatingSmart: '+1 Pilihan Cerdas',
    floatingCaution: 'Waspada Eko!',
    endingCartridgeGood: 'Lencana Spesial Terbuka',
    endingCartridgeBad: 'Lencana Peringatan Terbuka',
    endingScore: (s, t) => `Skor: ${s} / ${t}`,
    endingGoodKicker: 'Lencana Spesial Terbuka · Penjaga Bumi',
    endingBadKicker: 'Lencana Peringatan Terbuka · Tanda Waspada',
    endingGoodTitle: 'Lencana Penjaga Bumi Diraih!',
    endingBadTitle: 'Lencana Tanda Waspada: Pentingnya Memilah Sampah',
    endingSmartSummary: (s, t) => `Pilihan Eko Cerdas: ${s} dari ${t}`,
    endingGoodBody:
      'Raka dan Kiko bersorak gembira! Pilihan cerdasmu menjaga sungai bebas plastik sekali pakai, memisahkan baterai B3 berbahaya dengan aman, dan membantu Bank Sampah warga berkembang.',
    endingBadBody:
      'Raka dan Kiko melihat beberapa jalan pintas sehari-hari yang mencampur daur ulang dengan sisa makanan, membiarkan plastik hanyut ke sungai, atau membuang limbah berbahaya. Baca panduan singkat di bawah lalu main lagi untuk meraih Lencana Penjaga Bumi!',
    playAgainBtn: 'Main Lagi',
    replayBadgeBtn: 'Ulangi demi Lencana Penjaga Bumi',
    volunteerBtn: 'Relawan di Indonesia',
    whySortKicker: 'Mengapa Memilah Sampah Itu Penting',
    whySortTitle: 'Apa yang Terjadi Jika Sampah Tidak Dipilah?',
    whySortIntro:
      'Mencampur sisa makanan basah, plastik bersih, dan limbah B3 rumah tangga menimbulkan dampak nyata bagi lingkungan dan perairan Indonesia. Inilah alasan kebiasaan memilah setiap hari sangat berarti:',
    improveHeading: 'Pilihan dari Permainanmu yang Bisa Diperbaiki',
    chapterWord: 'Bab',
    recapHeading: 'Catatan Petualangan 5 Bab',
    cautionaryReasons: [
      {
        title: '01. Sampah Tercampur Memicu Gas Metana TPA',
        body: 'Saat sisa makanan basah tertimbun di bawah kantong plastik di TPA yang penuh sesak, ia membusuk tanpa oksigen dan melepas gas metana sembari membasahi kertas dan plastik hingga tak bisa didaur ulang.',
      },
      {
        title: '02. Limbah B3 Tercampur Meracuni Tanah & Air',
        body: 'Barang berbahaya rumah tangga seperti baterai AA, lampu CFL, dan elektronik bekas membocorkan logam berat seperti timbal, merkuri, dan kadmium ke air tanah dan sumur warga.',
      },
      {
        title: '03. Plastik Lepas Menyumbat Sungai & Bahayakan Laut',
        body: 'Hujan tropis Indonesia dengan cepat menghanyutkan kantong plastik dan saset dari jalan ke selokan dan sungai, memicu banjir lokal dan mengirim mikroplastik ke terumbu karang.',
      },
      {
        title: '04. Tiga Kebiasaan Mudah Mulai Hari Ini',
        body: 'Siapkan dua tempat sampah sederhana di rumah (organik basah vs daur ulang kering), bawa tumbler dan tas kain saat belanja, serta simpan baterai bekas di stoples kering untuk titik kumpul B3.',
      },
    ],
    chapters: {
      'pasar-pagi': {
        title: 'Pasar Pagi',
        location: 'Lapak Buah & Sayur Lingkungan',
        introLine:
          'Selamat pagi! Klik di sepanjang jalan batu atau klik lapak pasar untuk mencari petunjuk, lalu datangi Lapak Kasir untuk pilihan eko pertamamu.',
        hotspots: {
          'pasar-bag-clue': {
            label: 'Keranjang Anyaman',
            dialogue:
              'Lihat keranjang bambu anyaman dan tas kain ini! Satu tas guna ulang yang kuat dapat menggantikan ratusan kantong kresek tipis setiap tahun.',
          },
          'pasar-fruit-clue': {
            label: 'Peti Buah',
            dialogue:
              'Bu Sari memotong tangkai mangga dan daun pisang ke ember organiknya agar tetangga bisa mengolahnya menjadi kompos kebun, bukan sampah TPA.',
          },
          'pasar-decision': {
            label: 'Lapak Kasir',
            dialogue:
              'Kita membeli mangga, tempe, dan sayur hijau! Penjual mengambil empat kantong plastik tipis untuk membungkus tiap barang terpisah. Apa yang sebaiknya kita lakukan?',
            choices: {
              'pasar-good': {
                label: 'Gunakan tas kain guna ulang kita & masukkan sayur langsung ke dalamnya',
                outcomeText:
                  'Keren! Kamu baru saja mencegah empat kantong plastik sekali pakai berakhir di selokan dan sungai lingkungan.',
                lessonSummary: 'Membawa tas guna ulang menghentikan sampah plastik sekali pakai sejak awal.',
                consequenceTag: 'Kantong plastik dihindari',
              },
              'pasar-bad-1': {
                label: 'Ambil keempat kantong plastik karena gratis dan praktis',
                outcomeText:
                  'Kantong plastik pasar yang tipis mudah sobek dan jarang didaur ulang—sebagian besar terbawa angin ke saluran air atau menumpuk di TPA ratusan tahun.',
                lessonSummary: 'Kantong plastik tipis menyumbat selokan dan pecah menjadi mikroplastik.',
                consequenceTag: 'Plastik sekali pakai bertambah',
              },
              'pasar-bad-2': {
                label: 'Minta kantong plastik rangkap dua supaya tidak bocor',
                outcomeText:
                  'Merangkap kantong menghasilkan delapan plastik tipis hanya dari satu belanja singkat! Tas kain yang bisa dicuci dengan kotak makan jauh lebih baik.',
                lessonSummary: 'Merangkap kantong melipatgandakan sampah plastik bernilai rendah yang ditolak Bank Sampah.',
                consequenceTag: 'Kemasan plastik berlebih',
              },
            },
          },
        },
      },
      'school-yard': {
        title: 'Kantin Sekolah',
        location: 'Halaman & Pendopo Makan Siang',
        introLine:
          'Jam istirahat makan siang baru saja usai! Berjalanlah melintasi halaman batu untuk mengecek Isi Ulang Air dan Tong Pilah, lalu menuju Meja Makan.',
        hotspots: {
          'school-refill-clue': {
            label: 'Isi Ulang Air',
            dialogue:
              'Membawa tumbler pribadi ke stasiun isi ulang menghemat sekitar 150 gelas plastik sekali pakai dalam satu tahun ajaran!',
          },
          'school-bins-clue': {
            label: 'Tong Pilah',
            dialogue:
              'Ingat: hijau untuk sisa makanan & daun pisang, kuning untuk botol bersih kering, dan abu-abu untuk bungkus berminyak.',
          },
          'school-decision': {
            label: 'Meja Makan',
            dialogue:
              'Di meja ada setengah botol teh manis, sisa nasi, dan bungkus camilan foil berminyak. Bagaimana cara membereskan makan siang kita?',
            choices: {
              'school-bad-1': {
                label: 'Sapukan semuanya ke tong terdekat agar cepat kembali ke kelas',
                outcomeText:
                  'Aduh! Sisa teh tumpah membasahi kertas dan plastik di dalam tong, merusak bahan daur ulang bersih sehingga semuanya berakhir di TPA.',
                lessonSummary: 'Mencampur cairan dan makanan ke tong kering merusak seluruh tumpukan daur ulang.',
                consequenceTag: 'Daur ulang terkontaminasi',
              },
              'school-good': {
                label: 'Kosongkan botol, nasi ke Hijau, botol bersih ke Kuning, foil ke Abu-abu',
                outcomeText:
                  'Pilahan sempurna! Menjaga botol tetap kosong dan kering membuat Bank Sampah sekolah benar-benar bisa mendaur ulangnya.',
                lessonSummary: 'Mengosongkan cairan dan memisahkan tiap jenis sampah menjaga jalur daur ulang tetap bersih.',
                consequenceTag: 'Pilah 3 jalur bersih',
              },
              'school-bad-2': {
                label: 'Masukkan bungkus foil berminyak dan botol penuh bersama-sama ke tong Kuning',
                outcomeText:
                  'Salah kaprah yang sering terjadi! Bungkus foil berlapis berminyak adalah residu—memasukkannya ke tong kuning mengotori plastik bersih.',
                lessonSummary: 'Saset foil berlapis masuk ke tong Residu, bukan tong Daur Ulang Kuning.',
                consequenceTag: 'Salah pilah daur ulang',
              },
            },
          },
        },
      },
      'riverside-path': {
        title: 'Jembatan Tepi Sungai',
        location: 'Sungai Desa & Jembatan Kayu',
        introLine:
          'Dalam perjalanan pulang, ikuti jalan setapak tanah dan seberangi jembatan kayu! Klik objek di sepanjang sungai dan seberang untuk diperiksa.',
        hotspots: {
          'river-barrier-clue': {
            label: 'Penghalang Sampah',
            dialogue:
              'Tim sungai Indonesia memasang penghalang terapung seperti ini untuk menahan plastik sebelum mencapai laut—setiap sampah yang dipungut di darat sangat membantu!',
          },
          'river-bottles-clue': {
            label: 'Botol Hanyut',
            dialogue:
              'Botol-botol ini hanyut dari selokan jalan setelah hujan semalam. Ikan dan penyu sungai sering salah mengira serpihan plastik sebagai makanan.',
          },
          'river-decision': {
            label: 'Tumpukan Sampah',
            dialogue:
              'Ada tumpukan botol plastik kering dan bungkus camilan tepat di tepi jalan seberang sungai sebelum hujan sore turun. Apa langkah kita?',
            choices: {
              'river-bad-1': {
                label: 'Tendang tumpukan itu ke semak tinggi agar jalan setapak terlihat rapi',
                outcomeText:
                  'Menyembunyikan sampah di semak tidak membuatnya hilang—hujan malam ini akan menghanyutkannya langsung ke sungai lalu ke laut.',
                lessonSummary: 'Sampah tersembunyi di pinggir jalan akan hanyut ke sungai saat hujan deras.',
                consequenceTag: 'Risiko pencemaran sungai',
              },
              'river-bad-2': {
                label: 'Biarkan saja karena orang lain yang membuangnya, bukan kita',
                outcomeText:
                  'Jika semua orang saling menunggu, sampah tepi sungai menumpuk cepat dan menyumbat saluran air saat musim hujan.',
                lessonSummary: 'Kepedulian komunitas dimulai dari memungut sampah kecil secara aman.',
                consequenceTag: 'Sampah sungai dibiarkan',
              },
              'river-good': {
                label: 'Kumpulkan botol kering ke tas untuk didaur ulang & buang bungkus ke tong yang tepat',
                outcomeText:
                  'Aksi pahlawan! Kamu menjaga plastik keluar dari aliran sungai dan memberi contoh betapa mudahnya merawat sungai bersama.',
                lessonSummary: 'Memungut plastik kering di tepi sungai mencegah sampah laut dan melindungi satwa.',
                consequenceTag: 'Tepi sungai terlindungi',
              },
            },
          },
        },
      },
      'home-kitchen': {
        title: 'Dapur Rumah',
        location: 'Dapur Keluarga & Teras Taman',
        introLine:
          'Kembali ke rumah! Berjalanlah di lantai ubin dapur untuk mengecek Mangkuk Sayur dan Stoples Minyak Jelantah, lalu periksa Baterai Bekas.',
        hotspots: {
          'kitchen-compost-clue': {
            label: 'Mangkuk Sayur',
            dialogue:
              'Potongan wortel, kulit bawang, dan cangkang telur masuk ke wadah kompos dapur tertutup—jangan disegel dalam kantong plastik bersama sampah campur.',
          },
          'kitchen-oil-clue': {
            label: 'Stoples Minyak Jelantah',
            dialogue:
              'Jangan pernah menuang minyak goreng bekas (minyak jelantah) ke wastafel! Minyak dingin dalam botol bisa diolah menjadi biodiesel atau sabun eko.',
          },
          'kitchen-decision': {
            label: 'Baterai Bekas',
            dialogue:
              'Senter kita mati dan berisi empat baterai AA habis pakai. Bagaimana cara membuang baterai-baterai ini?',
            choices: {
              'kitchen-good': {
                label: 'Tutup ujung baterai dengan selotip dan simpan di stoples berlabel B3 untuk titik kumpul',
                outcomeText:
                  'Cerdas sekali! Memperlakukan baterai sebagai limbah berbahaya B3 menjaga logam berat beracun keluar dari tanah dan air minum kita.',
                lessonSummary: 'Baterai adalah limbah B3 berbahaya dan wajib dipisahkan ke titik kumpul resmi.',
                consequenceTag: 'Kebocoran racun dicegah',
              },
              'kitchen-bad-1': {
                label: 'Masukkan saja ke kantong sampah dapur biasa—ukurannya kecil kok',
                outcomeText:
                  'Baterai sekecil apa pun berkarat di TPA dan membocorkan kadmium, seng, serta merkuri beracun ke air tanah sekitar.',
                lessonSummary: 'Baterai kecil tetap melepaskan logam berat berbahaya bila dibuang ke TPA biasa.',
                consequenceTag: 'B3 tercampur sampah biasa',
              },
              'kitchen-bad-2': {
                label: 'Masukkan ke tong Daur Ulang Kuning bersama kaleng aluminium',
                outcomeText:
                  'Hati-hati! Baterai rumah tangga adalah limbah B3 dan dapat memicu percikan api di truk pengangkut daur ulang biasa.',
                lessonSummary: 'Baterai tidak boleh masuk tong kuning biasa—harus ke pengumpulan B3.',
                consequenceTag: 'Bahaya pemilahan B3',
              },
            },
          },
        },
      },
      'waste-bank': {
        title: 'Bank Sampah Desa',
        location: 'Taman Warga & Pendopo Pilah',
        introLine:
          'Pemberhentian terakhir! Susuri jalan taman melewati Papan Larangan Bakar dan Kotak Kompos, lalu datangi Meja Timbang Bank Sampah!',
        hotspots: {
          'bank-burn-clue': {
            label: 'Papan Larangan Bakar',
            dialogue:
              'Membakar plastik dan sampah kebun melepaskan dioksin beracun dan asap halus yang merusak paru-paru semua orang—memilah selalu lebih aman.',
          },
          'bank-decision': {
            label: 'Meja Timbang',
            dialogue:
              'Kita sudah menyiapkan botol PET pipih bersih, kardus kering, dan sekantong kulit buah. Bagaimana kita menyelesaikan misi eko ini?',
            choices: {
              'bank-bad-1': {
                label: 'Tumpuk saja ketiga kantong di balik pagar supaya cepat pulang',
                outcomeText:
                  'Membuang kantong tak terpilah menimbulkan bau busuk, mengundang hama, dan menyia-nyiakan kerja keras para relawan warga.',
                lessonSummary: 'Menyelesaikan penyetoran terpilah memastikan bahan benar-benar didaur ulang.',
                consequenceTag: 'Pembuangan tak terpilah',
              },
              'bank-good': {
                label: 'Masukkan kulit buah ke Kotak Kompos & timbang botol + kardus bersih di Bank Sampah',
                outcomeText:
                  'Misi tuntas! Botol dan kardus dicatat ke buku tabungan komunitas kita, sementara kulit buah akan menyuburkan kebun warga!',
                lessonSummary: 'Mengomposkan organik dan menimbang daur ulang bersih menutup siklus ekonomi sirkular.',
                consequenceTag: 'Siklus Bank Sampah tuntas',
              },
              'bank-bad-2': {
                label: 'Bakar kardus kering dan plastik bersama di halaman agar menyusut',
                outcomeText:
                  'Membakar plastik melepaskan asap kimia berbahaya dan jelaga halus yang menetap di udara warga serta menempel pada tanaman kebun.',
                lessonSummary: 'Pembakaran sampah terbuka menciptakan polusi udara beracun—jangan pernah membakar plastik.',
                consequenceTag: 'Pembakaran terbuka beracun',
              },
            },
          },
          'bank-compost-clue': {
            label: 'Kotak Kompos',
            dialogue:
              'Cium aroma tanah segar itu! Kotak kompos kayu ini mengubah daun gugur dan kulit buah warga menjadi pupuk subur untuk taman komunitas.',
          },
        },
      },
    },
  },
  volunteer: {
    kicker: 'Aksi Lingkungan Nyata · Indonesia',
    title: 'Peluang Relawan Lingkungan di Seluruh Indonesia',
    subtitle:
      'Siap membawa ilmu yang kamu pelajari ke dunia nyata? Bergabunglah dengan tim bersih sungai, pusat nol-sampah, gerakan pemuda eko, dan komunitas tanam mangrove di Indonesia—setiap tautan mengarah langsung ke situs resmi mereka.',
    prepLabel: 'Persiapan Relawan',
    prepTips: [
      {
        title: 'Pakai Sepatu Tertutup & Pelindung Matahari',
        detail: 'Sepatu kets atau bot kokoh, topi matahari, dan lengan baju sejuk melindungimu di tepi sungai dan pantai.',
      },
      {
        title: 'Bawa Tumbler Isi Ulang',
        detail: 'Tetap terhidrasi di cuaca tropis Indonesia tanpa menambah sampah botol sekali pakai baru.',
      },
      {
        title: 'Bawa Sarung Tangan Kerja Guna Ulang',
        detail: 'Sarung tangan katun tebal atau berlapis karet melindungi tangan saat memilah kaca, kaleng, dan plastik basah.',
      },
    ],
    searchPlaceholder: 'Cari organisasi, kota, atau kegiatan...',
    showingCount: (s, t) => `Menampilkan ${s} / ${t} komunitas`,
    resetBtn: 'Atur Ulang',
    regionLabel: 'Wilayah',
    focusLabel: 'Fokus',
    allRegions: 'Semua Wilayah',
    allFocus: 'Semua Fokus',
    regions: {
      Nationwide: 'Nasional',
      Bali: 'Bali',
      Java: 'Jawa',
      'Sulawesi & Eastern Indonesia': 'Sulawesi & Indonesia Timur',
    },
    focuses: {
      'River & Beach Cleanup': 'Bersih Sungai & Pantai',
      'Waste Sorting & Recycling': 'Pilah & Daur Ulang',
      'Youth & Education': 'Pemuda & Edukasi',
      Reforestation: 'Reboisasi & Mangrove',
    },
    noMatchTitle: 'Tidak ada komunitas relawan yang cocok',
    noMatchBody: 'Coba hapus salah satu filter atau cari wilayah Indonesia yang lebih luas.',
    showAllBtn: 'Tampilkan Semua Organisasi',
    howHelpLabel: 'Cara Relawan Membantu',
    visitWebsiteBtn: 'Kunjungi Situs',
    orgs: {
      'sungai-watch': {
        summary:
          'Memasang penghalang sampah terapung di sungai-sungai Indonesia untuk menahan plastik menuju laut, serta rutin menggelar aksi bersih darurat bersama warga.',
        activities: ['Aksi bersih sungai & pantai mingguan', 'Memilah plastik terkumpul di stasiun pemulihan'],
      },
      'divers-clean-action': {
        summary:
          'Organisasi konservasi laut yang digerakkan anak muda dengan aksi bersih bawah laut dan pesisir, riset sampah laut, serta edukasi warga.',
        activities: ['Bersih pesisir & pulau', 'Magang relawan muda & riset kelautan'],
      },
      waste4change: {
        summary:
          'Wirausaha sosial pengelolaan sampah bertanggung jawab yang mendorong pilah minim-TPA, setor daur ulang, dan edukasi ekonomi sirkular.',
        activities: ['Kampanye pilah sampah komunitas', 'Magang keberlanjutan & program Send Your Waste'],
      },
      'role-zerowaste': {
        summary:
          'Mengelola ZeroWaste Center interaktif yang mengajarkan pemilahan praktis, pengomposan, daur ulang sabun, dan aksi bersih pantai bulanan.',
        activities: ['Bersih pantai bulanan', 'Lokakarya kompos & pemilahan langsung'],
      },
      'pandawara-group': {
        summary:
          'Gerakan lingkungan pemuda akar rumput yang menggerakkan ribuan relawan lokal membersihkan sungai, selokan, dan pesisir yang tersumbat sampah di Indonesia.',
        activities: ['Aksi bersih sungai massal bersama warga', 'Pemulihan saluran air lingkungan'],
      },
      'greeneration-foundation': {
        summary:
          'Organisasi nirlaba yang memajukan konsumsi berkelanjutan dan perilaku kelola sampah bijak melalui edukasi pemuda, perangkat sekolah, dan kampanye warga.',
        activities: ['Program relawan kampanye eko', 'Lokakarya literasi lingkungan'],
      },
      'bye-bye-plastic-bags': {
        summary:
          'Gerakan yang didirikan pelajar untuk memberdayakan anak muda di berbagai kota Indonesia menghapus kantong plastik sekali pakai lewat edukasi sekolah dan aksi bersih.',
        activities: ['Gabung cabang pemuda kota setempat', 'Presentasi sekolah & tukar tas belanja pasar'],
      },
      lindungihutan: {
        summary:
          'Platform konservasi tanam bersama yang menghubungkan relawan dengan penanaman mangrove pesisir dan pemulihan hutan di seluruh Indonesia.',
        activities: ['Hari tanam pohon & mangrove relawan', 'Galang kampanye konservasi komunitas'],
      },
      'ecoranger-indonesia': {
        summary:
          'Bermitra dengan warga lokal di destinasi wisata pesisir untuk membangun sentra pilah sampah yang berjalan aktif dan menjaga pantai tetap bersih sepanjang tahun.',
        activities: ['Sentra pilah sampah destinasi wisata', 'Edukasi kelola sampah pariwisata lokal'],
      },
      'no-trash-triangle': {
        summary:
          'Melindungi terumbu karang Segitiga Karang dengan membangun sistem angkut sampah desa, pencegatan plastik sungai, dan klub eko pelajar.',
        activities: ['Aksi bersih pesisir kawasan terumbu karang', 'Pengumpulan sampah desa & edukasi sekolah'],
      },
      'world-cleanup-day-id': {
        summary:
          'Gerakan bersih-bersih serentak tahunan terbesar di Indonesia yang menghubungkan relawan, sekolah, dan komunitas melalui platform Indorelawan.',
        activities: ['Aksi bersih nasional tahunan', 'Koordinasi relawan cabang kota setempat'],
      },
    },
  },
};
