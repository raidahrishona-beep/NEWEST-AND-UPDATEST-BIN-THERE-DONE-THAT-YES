import type { ExtendedTranslationBundle } from '../types';

export const extId: ExtendedTranslationBundle = {
  charities: {
    volunteerBannerCta: 'Ingin Berdonasi? Jelajahi Donasi Lingkungan',
    kicker: 'Donasi Lingkungan Terpercaya · Indonesia & Global',
    title: 'Dukung Lembaga Lingkungan Penjaga Sungai, Hutan & Satwa',
    subtitle:
      'Setiap organisasi di bawah ini menjalankan aksi bersih sungai, pemilahan sampah, pemulihan hutan, atau perlindungan satwa terverifikasi—tautan langsung menuju halaman donasi resmi mereka.',
    volunteerBtn: 'Ingin Aksi Langsung? Jadi Relawan di Indonesia',
    directLinksBadge: '100% Tautan Resmi Langsung · Tanpa Biaya Platform',
    smartGivingLabel: 'Tips Donasi Bijak',
    tips: [
      {
        title: 'Berdonasi Langsung di Situs Resmi',
        detail:
          'Setiap tombol di bawah membawa kamu langsung ke halaman donasi resmi lembaga terkait—Bin There, Done That tidak memungut biaya apa pun dan tidak memproses pembayaran.',
      },
      {
        title: 'Donasi Rutin Kecil Berdampak Besar',
        detail:
          'Donasi bulanan yang sederhana sekalipun membantu kru pembersih sungai dan pusat satwa merawat penghalang sampah, sarung tangan, dan staf pemilah sepanjang tahun.',
      },
      {
        title: 'Padukan Donasi dengan Kebiasaan Harian',
        detail:
          'Menggabungkan donasi nyata dengan pemilahan sampah di rumah melipatgandakan dampak—mengurangi sampah baru sambil mendanai pembersihan sampah yang sudah ada.',
      },
    ],
    searchPlaceholder: 'Cari nama lembaga, isu, atau pulau (mis. Bali, Kalimantan, sungai)...',
    showingCount: (shown, total) => `Menampilkan ${shown} dari ${total} organisasi`,
    resetBtn: 'Atur Ulang',
    scopeLabel: 'Cakupan:',
    allScopes: 'Semua Cakupan',
    scopes: {
      Indonesia: 'Indonesia',
      'Global & Indonesia': 'Global & Indonesia',
    },
    causeLabel: 'Bidang:',
    allCauses: 'Semua Bidang',
    causes: {
      'Rivers & Oceans': 'Sungai & Laut',
      'Waste & Recycling': 'Sampah & Daur Ulang',
      'Wildlife & Forests': 'Satwa & Hutan',
      'Reforestation & Mangroves': 'Reboisasi & Mangrove',
      'Climate & Advocacy': 'Iklim & Advokasi',
    },
    noMatchTitle: 'Tidak ada lembaga donasi yang cocok',
    noMatchBody: 'Coba hapus kata kunci pencarian atau ubah filter cakupan dan bidang.',
    showAllBtn: 'Tampilkan semua lembaga',
    supportsHeading: 'Dampak dukungan donasimu',
    givingOptionsPrefix: 'Pilihan:',
    donateBtn: 'Donasi di Situs Resmi',
    items: {
      'sungai-watch-donate': {
        locationDetail: 'Bali & Jawa Timur, Indonesia',
        summary:
          'Merancang, memasang, dan merawat penghalang sampah sungai terapung di berbagai sungai Indonesia untuk menghentikan plastik sebelum masuk ke laut, lalu memilah dan mendaur ulangnya.',
        donationImpact: [
          'Mendanai perawatan penghalang sungai dan kru pembersih harian',
          'Mendukung stasiun pemilah lokal yang mengubah plastik sungai jadi papan daur ulang',
        ],
        givingOptions: 'Donasi sekali atau bulanan',
      },
      'wwf-indonesia': {
        locationDetail: 'Seluruh Indonesia',
        summary:
          'Bekerja di seluruh Nusantara untuk melindungi satwa langka, memulihkan hutan tropis dan terumbu karang, serta bermitra dengan kota-kota lewat program Plastic Smart Cities.',
        donationImpact: [
          'Melindungi habitat harimau Sumatra, orangutan, badak, dan penyu laut',
          'Mendukung Plastic Smart Cities dan konservasi komunitas berkelanjutan',
        ],
        givingOptions: 'Sahabat bulanan atau donasi sekali',
      },
      'lindungihutan-donate': {
        locationDetail: '30+ Lokasi Pesisir & Hutan, Indonesia',
        summary:
          'Platform konservasi Indonesia yang memudahkan siapa saja mendanai penanaman mangrove dan pohon asli terverifikasi bersama petani pesisir dan kelompok tani hutan lokal.',
        donationImpact: [
          'Pendanaan langsung per pohon untuk mangrove pesisir pencegah abrasi',
          'Memberikan laporan tanam transparan dan penghasilan bagi perawat bibit lokal',
        ],
        givingOptions: 'Donasi per pohon atau kampanye',
      },
      'role-foundation': {
        locationDetail: 'Nusa Dua & Bali Selatan, Indonesia',
        summary:
          'Lembaga nirlaba pengelola ZeroWaste Center di Bali yang memadukan praktik pilah sampah, kompos, dan daur ulang plastik dengan pendidikan vokasi berkelanjutan bagi perempuan.',
        donationImpact: [
          'Mendanai lokakarya pilah sampah nol limbah bagi pelajar dan warga Indonesia',
          'Mendukung beasiswa perhotelan ramah lingkungan dan pusat kompos komunitas',
        ],
        givingOptions: 'Dukungan sekali atau rutin',
      },
      'the-ocean-cleanup': {
        locationDetail: 'Lautan Global & Interceptor Sungai Jakarta',
        summary:
          'Organisasi rekayasa nirlaba yang membersihkan plastik lautan dan menempatkan kapal Interceptor bertenaga surya di sungai-sungai paling tercemar di dunia—termasuk Indonesia.',
        donationImpact: [
          'Mengoperasikan kapal Interceptor surya untuk menyaring plastik sebelum ke laut',
          'Mendanai pembersihan plastik laut dan riset daur ulang tersertifikasi',
        ],
        givingOptions: 'Donatur sekali atau bulanan',
      },
      'walhi-indonesia': {
        locationDetail: '28 Eksekutif Daerah, Indonesia',
        summary:
          'Forum lingkungan hidup independen terbesar dan tertua di Indonesia yang memperjuangkan udara bersih, perlindungan sungai, kelestarian hutan, dan ketahanan iklim masyarakat.',
        donationImpact: [
          'Mendukung pembelaan lingkungan berbasis komunitas dan pemulihan ekosistem',
          'Mendanai riset publik soal polusi sampah, kebakaran gambut, dan energi bersih',
        ],
        givingOptions: 'Kontribusi pendukung komunitas',
      },
      'bos-foundation': {
        locationDetail: 'Kalimantan Tengah & Timur, Indonesia',
        summary:
          'Yayasan nirlaba Indonesia yang menyelamatkan, merehabilitasi, dan melepasliarkan orangutan Kalimantan yang terancam sambil melindungi serta menghijaukan kembali hutan gambut.',
        donationImpact: [
          'Mendukung sekolah hutan, perawatan medis, dan program pelepasliaran satwa',
          'Mendanai pencegahan kebakaran gambut dan pemulihan koridor hutan hujan',
        ],
        givingOptions: 'Adopsi orangutan atau donasi sekali',
      },
      'plastic-bank': {
        locationDetail: 'Bali, Jawa, Lombok & Wilayah Pesisir',
        summary:
          'Membangun ekosistem pengumpulan plastik beretika di komunitas pesisir Indonesia dan dunia, menukar plastik pesisir dengan penghasilan layak serta manfaat sosial bagi warga.',
        donationImpact: [
          'Menghentikan plastik menuju laut sekaligus meningkatkan kesejahteraan pengumpul lokal',
          'Memperluas cabang pengumpulan terverifikasi dan infrastruktur daur ulang',
        ],
        givingOptions: 'Kontribusi dampak & kemitraan',
      },
      'divers-clean-action-support': {
        locationDetail: 'Kepulauan Seribu & Pesisir Indonesia',
        summary:
          'LSM kelautan berbasis pemuda Indonesia yang memberdayakan warga pulau pesisir dengan sistem pilah sampah, bersih terumbu karang bawah air, dan pemantauan sampah laut.',
        donationImpact: [
          'Melengkapi desa pulau terpencil dengan fasilitas pilah dan daur ulang praktis',
          'Mendanai program kader konservasi laut pemuda dan aksi bersih karang',
        ],
        givingOptions: 'Dukungan program langsung & kampanye',
      },
      'rainforest-action-network': {
        locationDetail: 'Global · Melindungi Ekosistem Leuser Sumatra',
        summary:
          'Organisasi lingkungan global yang bermitra dengan masyarakat adat dan garis depan Indonesia untuk mempertahankan hutan hujan purba seperti Ekosistem Leuser dan lahan gambut.',
        donationImpact: [
          'Mendukung tim pemantau hutan masyarakat adat dan warga lokal',
          'Mendorong kampanye bebas deforestasi dan akuntabilitas iklim korporasi',
        ],
        givingOptions: 'Donasi sekali atau bulanan',
      },
    },
  },
  arcade: {
    hubKicker: 'Bin There, Done That · Arkade Eko 8-Bit',
    hubTitle: 'Pilih Game Eko Favoritmu',
    bossUnlockedCount: '4 Game Tersedia (Bos Rahasia Terbuka!)',
    bossLockedCount: (cleared) => `${cleared}/3 Selesai untuk Bos Rahasia`,
    clearedTag: 'SELESAI',
    storyTag: '01. Petualangan Cerita',
    storyMeta: '5 Bab · Point & Click',
    storyDesc:
      'Temani Raka dan Kiko menyusuri lima lingkungan di Indonesia, periksa petunjuk piksel yang bercahaya, dan buat keputusan pilah sampah yang bijak di setiap bab.',
    storyPlayBtn: 'Main Petualangan Cerita',
    storyReplayBtn: 'Main Ulang Cerita',
    storyScoreLockHint: 'Raih 4–5 pilihan cerdas',
    sniperTag: '02. Mode Eco-Sniper',
    sniperMeta: '5 Misi · Kekang 2,2×',
    sniperKicker: 'Aksi Teropong 5 Misi · Siap Sentuh & Mouse',
    sniperTitle: 'Eco-Scope: Pantau & Hentikan!',
    sniperDesc:
      'Perbesar lewat teropong optik untuk mengenali pembuang sampah, pembakar plastik, dan pencemar dari gerak piksel mereka—lalu tekan TEMBAK tanpa mengenai warga baik!',
    sniperPlayBtn: 'Main Eco-Sniper',
    sniperReplayBtn: 'Main Ulang Eco-Sniper',
    platformerTag: '03. Platformer Funky',
    platformerMeta: 'Lari + Pilah Tong',
    platformerKicker: 'Intro Cerita · Hindari Rintangan · Musik Funky',
    platformerTitle: 'Trash Dash: Lari Funky!',
    platformerDesc:
      'Mulai dengan memungut sampah jalanan, ikuti irama chiptune funky sambil melompat dan menunduk melewati rintangan desa, lalu pilah semua hasil pungutan ke tong yang tepat!',
    platformerPlayBtn: 'Main Trash Dash',
    platformerReplayBtn: 'Main Ulang Trash Dash',
    bossUnlockedHeader: '04. Bos Akhir Rahasia Terbuka · Bullet-Hell Udara',
    bossClearedTrue: 'AKHIR SEJATI SELESAI ★',
    bossSealsBroken: '3/3 SEGEL TERBUKA!',
    bossKicker: 'Danmaku Eko 3 Fase · 6 Powerup · Akhir Sejati 6 Babak',
    bossTitle: 'VS. SMOGZILLA — Raksasa TPA',
    bossDesc:
      'Kamu telah menaklukkan ketiga game eko—kini melesat di atas pesisir Indonesia dengan Papan Daun Surya Raka & Kiko! Hindari hujan peluru, ambil powerup, lepaskan Bom Eco-Nova, dan buka Akhir Sejati!',
    bossPlayBtn: 'Lawan Bos Akhir',
    bossRematchBtn: 'Tantang Ulang Smogzilla',
    endlessBtn: 'Mode Tanpa Akhir',
    endlessBestSuffix: (wave) => ` (Rekor G${wave})`,
    bossLockedKicker: (cleared) =>
      `04. Game Rahasia · Selesaikan Semua 3 Game untuk Membuka (${cleared}/3)`,
    bossLockedTitle: '??? — Pertarungan Raksasa Sampah & Akhir Sejati',
    bossLockedDesc:
      'Selesaikan Petualangan Cerita, Eco-Sniper, dan Trash Dash untuk memecahkan segel dan menghadapi Raksasa TPA dalam pertempuran bullet-hell yang seru!',
    sealStory: '01. Cerita',
    sealSniper: '02. Sniper',
    sealDash: '03. Dash',
    sealCleared: '✓ SELESAI',
    sealLocked: 'TERKUNCI',
    footerTitle: 'Semua Game Eko Membuka Rak Trofi & Bos Akhir Rahasia',
    footerBody:
      'Selesaikan Petualangan Cerita, Eco-Sniper, dan Trash Dash untuk membuka duel bullet-hell Smogzilla dan Akhir Sejati 6 Babak!',
    unlockBannerTitle: 'SEMUA 3 GAME SELESAI — BOS AKHIR RAHASIA TERBUKA!!',
    unlockBannerBody:
      'Smogzilla, Raksasa TPA telah muncul di langit pesisir! Luncurkan pertempuran bullet-hell untuk membuka Akhir Sejati!',
    unlockBannerBtn: 'Lawan Smogzilla Sekarang!',
    allGamesBtn: 'Semua Game',
    fullscreenBtn: 'Layar Penuh',
    exitFullscreenBtn: 'Keluar Layar Penuh',
    tabStory: 'Cerita',
    tabSniper: 'Eco-Sniper',
    tabPlatformer: 'Trash Dash',
    tabBoss: 'Bos Akhir',
  },
  sniper: {
    cartridgeTitle: 'ECO-SCOPE SNIPER · LENSA OPTIK 8-BIT',
    titleKicker: 'Tantangan Teropong 8-Bit 5 Misi',
    titleHeading: 'Eco-Scope: Pantau & Hentikan!',
    titleBody:
      'Amati lima latar piksel Indonesia melalui teropong optik 2,2×. Perhatikan aksi langsung tiap karakter—tandai pencemar dengan panah cat eko yang aman sambil melindungi warga yang peduli lingkungan!',
    intelModeLabel: 'Mode Intel Teropong:',
    intelOnTitle: 'Bantuan Intel AKTIF',
    intelOnDesc: 'Menampilkan teks petunjuk aksi di dalam lensa',
    intelOffTitle: 'Mode Visual Murni',
    intelOffDesc: 'Kenali pencemar murni dari animasinya!',
    controlsTouch: 'Sentuh: Geser layar untuk mengarahkan bidikan, lalu ketuk tombol TEMBAK.',
    controlsMouse: 'Mouse: Gerakkan untuk membidik, klik atau tekan Spasi / tombol TEMBAK.',
    controlsZoom: 'Zoom: Ubah Lensa 2,2× atau Pandangan Lebar kapan saja (klik kanan / tekan Z).',
    startBtn: 'Mulai Misi 1',
    targetGuideTitle: 'Panduan Aksi Target',
    tagPolluters: 'TANDAI PENCEMAR',
    tagPollutersDesc:
      'Membuang plastik sembarangan, membakar tumpukan sampah, membuang karung ke sungai, menuang minyak, menebang pohon, atau membuang baterai.',
    protectCitizens: 'LINDUNGI WARGA BAIK',
    protectCitizensDesc:
      'Memilah ke tong sampah, membawa tas kain, menyiram taman, memungut sampah, mengisi botol minum, atau menanam bibit pohon.',
    badgeLockHint: 'Selesaikan 4–5 misi dengan bersih',
    hudLeft: 'tersisa',
    hudDarts: 'Panah',
    hudPts: 'POIN',
    scopeIntelPrefix: 'INTEL TEROPONG:',
    visualOnlyHint: 'Visual Murni — Perhatikan tangan & benda mereka!',
    shootPromptLine: 'TEKAN TOMBOL TEMBAK ATAU SPASI UNTUK MENEMBAK!',
    zoomScopeBtn: 'Lensa 2,2×',
    zoomWideBtn: 'Pandangan Lebar',
    intelToggleOn: 'Intel: AKTIF',
    intelToggleOff: 'Intel: MATI',
    buttonFireSafe: 'Tombol Tembak (Aman Sentuh)',
    clickToShoot: 'Klik untuk Menembak',
    shootLockedBtn: (ammo) => `TEMBAK! (${ammo})`,
    shootDartBtn: (ammo) => `TEMBAK PANAH (${ammo})`,
    targetInCrosshair: 'Target di bidikan — pastikan aksinya sebelum menembak!',
    inspectVisualAnim: 'Amati gerakan animasinya dengan saksama...',
    missionBriefingPrefix: (n, loc) => `Misi ${n} (${loc}):`,
    dragToLookHint:
      'Geser area layar untuk membidik · Tekan TEMBAK atau Spasi · Tekan Z untuk Pandangan Lebar',
    missTag: 'MELESET',
    missTitle: 'Panah cat meleset dari target!',
    missDetail: 'Arahkan bidikan tepat ke tubuh pencemar sebelum menekan TEMBAK.',
    bustedTag: (pts, streak) =>
      `TERTANGKAP! +${pts}${streak >= 2 ? ` (${streak}×)` : ''}`,
    caughtTitle: (name, tag) => `Berhasil menandai ${name} — ${tag}!`,
    friendlyTag: 'SALAH SASARAN!',
    friendlyTitle: (name, tag) => `Ups! Mengenai ${name} (${tag})!`,
    debriefClear: (n) => `Misi ${n} Selesai!`,
    debriefFriendlyFail: 'Salah Sasaran — Jangan Tembak Warga Baik!',
    debriefAmmoFail: 'Panah Cat Eko Habis!',
    debriefStarClean: 'Sapu bersih! Nol tembakan ke warga baik!',
    debriefNoStar: 'Misi selesai, tetapi berhati-hatilah terhadap warga yang membantu!',
    debriefStats: (caught, total, friendly, shots) =>
      `Pencemar tertangkap: ${caught}/${total} · Salah sasaran: ${friendly} · Tembakan: ${shots}`,
    retryMissionBtn: 'Ulangi Misi',
    nextMissionBtn: (n) => `Lanjut: Misi ${n}`,
    viewFinalBadgeBtn: 'Lihat Lencana Akhir',
    endingHeaderPrefix: 'ECO-SCOPE SNIPER',
    endingScoreMeta: (passed, total, pts) => `${passed}/${total} Bersih · ${pts} POIN`,
    endingGoodTitle: 'Penjaga Eco-Scope Andal!',
    endingBadTitle: 'Tahan Tembakan — Amati Lebih Teliti!',
    endingStatsLine: (passed, total, pts, acc) =>
      `${passed}/${total} misi tuntas bersih · ${pts} POIN · akurasi ${acc}%`,
    endingGoodBody:
      'Mata yang tajam! Kamu menghentikan pembuang sampah, pembakar plastik, pembuang minyak, dan penebang liar di lima lingkungan Indonesia tanpa melukai satu pun warga baik.',
    endingBadBody:
      'Hati-hati menarik pelatuk! Di dunia nyata maupun Eco-Scope, amati dulu apa yang benar-benar dilakukan orang—lindungi para relawan dan fokus hentikan pencemaran.',
    fieldLogTitle: 'Catatan Lapangan 5 Misi',
    fieldLogItemStats: (caught, total, friendly) =>
      `${caught}/${total} pencemar · ${friendly} salah sasaran`,
    fieldLogNone: 'Belum ada pencemar ditandai',
    missions: {
      'pasar-pagi': {
        title: 'Pasar Pagi',
        location: 'Lapak Sayur Lingkungan',
        briefing:
          'Temukan 3 pencemar yang membuang kantong plastik, membakar sisa lapak, dan menuang minyak jelantah. Amati tindakan tiap orang—jangan tembak pembeli yang ramah lingkungan!',
        npcs: {
          'm1-o1': {
            codename: 'Pelempar Plastik',
            hoverDescription: 'Melempar kantong plastik kusut langsung ke jalan pasar!',
            actionTag: 'Buang sampah di jalan',
            ecoFact:
              'Kantong plastik tipis pasar mudah terbawa angin ke selokan dan menyumbat saluran saat hujan deras.',
            taggedQuip: 'Wah! Baik, aku pungut lagi plastikku!',
          },
          'm1-c1': {
            codename: 'Pembeli Tas Kain',
            hoverDescription: 'Membawa sayuran segar memakai keranjang anyaman guna ulang.',
            actionTag: 'Tas belanja guna ulang',
            ecoFact:
              'Satu tas kain atau keranjang bambu menggantikan ratusan kantong plastik sekali pakai tiap tahun.',
            taggedQuip: 'Hei! Aku kan bawa keranjang sendiri!',
          },
          'm1-c2': {
            codename: 'Pemilah Kompos',
            hoverDescription: 'Memasukkan kulit mangga dengan rapi ke tong Organik hijau.',
            actionTag: 'Pilah organik bersih',
            ecoFact:
              'Memisahkan kulit buah basah di pasar mengubah limbah menjadi kompos subur bagi warga.',
            taggedQuip: 'Aduh! Aku kan sedang memilah kulit buah!',
          },
          'm1-o2': {
            codename: 'Pembakar Gang',
            hoverDescription: 'Menyalakan api berasap untuk membakar peti plastik di belakang lapak!',
            actionTag: 'Membakar plastik terbuka',
            ecoFact:
              'Membakar plastik melepaskan dioksin beracun dan asap halus yang merusak paru-paru semua orang.',
            taggedQuip: 'Aduh! Langsung aku padamkan apinya!',
          },
          'm1-c3': {
            codename: 'Relawan Penyapu',
            hoverDescription: 'Memungut bungkus jajanan tercecer dengan penjepit sampah.',
            actionTag: 'Aksi bersih pasar',
            ecoFact:
              'Relawan warga menjaga pasar pagi tetap bersih sebelum sampah mengalir ke sungai.',
            taggedQuip: 'Tunggu—aku kan sedang MEMUNGUT sampah!',
          },
          'm1-o3': {
            codename: 'Pembuang Jelantah',
            hoverDescription: 'Menuang minyak goreng bekas hitam langsung ke selokan pinggir jalan!',
            actionTag: 'Membuang minyak jelantah',
            ecoFact:
              'Minyak jelantah menyumbat pipa dan mencemari sungai—kumpulkan di botol untuk biodiesel.',
            taggedQuip: 'Ketahuan! Aku ambil botol jelantah sekarang!',
          },
        },
      },
      'school-yard': {
        title: 'Kantin Sekolah',
        location: 'Halaman & Pendopo Makan Siang',
        briefing:
          'Jam istirahat ramai sekali! Tandai 3 siswa yang membuang bungkus jajanan, menebang bibit pohon halaman, atau membuang baterai. Lindungi siswa yang peduli lingkungan!',
        npcs: {
          'm2-c1': {
            codename: 'Siswa Tumbler',
            hoverDescription: 'Mengisi ulang botol minum baja guna ulang di dispenser kantin.',
            actionTag: 'Botol minum isi ulang',
            ecoFact:
              'Satu botol minum pribadi menghemat sekitar 150 gelas plastik sekali pakai dalam setahun sekolah.',
            taggedQuip: 'Hei! Aku sedang isi ulang tumbler sendiri!',
          },
          'm2-o1': {
            codename: 'Pelempar Bungkus',
            hoverDescription: 'Melempar bungkus foil jajanan dan gelas plastik ke tengah halaman!',
            actionTag: 'Mengotori halaman',
            ecoFact:
              'Kemasan saset foil butuh lebih dari 300 tahun untuk terurai dan cepat menyumbat got sekolah.',
            taggedQuip: 'Ketahuan! Aku pungut semua bungkusku!',
          },
          'm2-c2': {
            codename: 'Kapten Tong',
            hoverDescription: 'Memasukkan botol PET kosong dan bersih ke tong Daur Ulang kuning.',
            actionTag: 'Pilah 3 alur bersih',
            ecoFact:
              'Mengosongkan cairan sebelum daur ulang menjaga kertas dan plastik tetap kering bagi bank sampah.',
            taggedQuip: 'Eh! Botol ini sudah dibilas dan kering kok!',
          },
          'm2-c3': {
            codename: 'Penyiram Kebun',
            hoverDescription: 'Menyiram tanaman herbal sekolah dengan gembor biru.',
            actionTag: 'Merawat kebun sekolah',
            ecoFact:
              'Kebun sekolah memanfaatkan kompos kantin untuk menumbuhkan tanaman peneduh halaman.',
            taggedQuip: 'Aduh! Bunga matahariku jadi basah!',
          },
          'm2-o2': {
            codename: 'Perusak Bibit',
            hoverDescription: 'Memotong cabang bibit pohon peneduh yang baru ditanam di halaman!',
            actionTag: 'Merusak pohon muda',
            ecoFact:
              'Pohon peneduh muda menyejukkan sekolah, menyerap air hujan, dan jadi rumah burung kota.',
            taggedQuip: 'Ampun! Aku taruh gergajinya—maaf ya pohon!',
          },
          'm2-o3': {
            codename: 'Pembuang Baterai',
            hoverDescription: 'Membuang baterai AA bocor ke tumpukan sampah makan siang biasa!',
            actionTag: 'Membuang limbah B3',
            ecoFact:
              'Baterai termasuk limbah berbahaya B3—logam beratnya bocor dan bisa memicu api di truk sampah.',
            taggedQuip: 'Waduh! Aku masukkan ke toples B3 saja!',
          },
        },
      },
      'riverside-path': {
        title: 'Jembatan Tepi Sungai',
        location: 'Sungai Desa & Jembatan Kayu',
        briefing:
          'Hujan segera turun! Hentikan 4 pencemar yang membuang botol ke sungai, menuang oli kotor, melempar bungkus dari jembatan, dan menebang pohon tepi sungai.',
        npcs: {
          'm3-o1': {
            codename: 'Pembuang ke Sungai',
            hoverDescription: 'Menumpahkan karung penuh botol plastik langsung ke aliran sungai desa!',
            actionTag: 'Buang sampah ke sungai',
            ecoFact:
              'Plastik yang dibuang ke sungai Indonesia cepat hanyut ke laut dan membahayakan penyu serta ikan.',
            taggedQuip: 'Aduh! Aku tarik lagi karung plastikku!',
          },
          'm3-c1': {
            codename: 'Relawan Sungai',
            hoverDescription: 'Mengumpulkan botol plastik di bantaran sungai memakai tas guna ulang.',
            actionTag: 'Aksi bersih bantaran',
            ecoFact:
              'Memungut plastik di tepi sungai sebelum hujan deras mencegah sampah masuk ke lautan.',
            taggedQuip: 'Salah tembak! Aku bagian dari tim bersih sungai!',
          },
          'm3-o2': {
            codename: 'Pengotor Jembatan',
            hoverDescription: 'Membungkuk di jembatan kayu sambil melempar bungkus makanan ke air!',
            actionTag: 'Membuang dari jembatan',
            ecoFact:
              'Bungkus kecil dari jembatan pun menumpuk di penghalang sampah dan menyumbat aliran air.',
            taggedQuip: 'Oke, oke! Bungkusnya aku simpan di saku!',
          },
          'm3-c2': {
            codename: 'Penanam Bambu',
            hoverDescription: 'Menanam bibit bambu muda untuk menguatkan tanah tebing sungai.',
            actionTag: 'Penghijauan bantaran',
            ecoFact:
              'Akar pohon dan bambu mengikat tanah bantaran sungai, mencegah longsor dan lumpur.',
            taggedQuip: 'Hei! Aku sedang menanam pohon di tepi sungai!',
          },
          'm3-o3': {
            codename: 'Penuang Limbah Oli',
            hoverDescription: 'Menuang oli mesin hitam dan limbah kimia langsung ke tepi sungai basah!',
            actionTag: 'Pencemaran air kimia',
            ecoFact:
              'Satu liter oli yang dibuang bisa mencemari ribuan liter air bersih di sungai.',
            taggedQuip: 'Aduh! Jeriken olinya kututup rapat sekarang!',
          },
          'm3-c3': {
            codename: 'Pejalan Ramah Bumi',
            hoverDescription: 'Berjalan pulang di jalur sungai membawa tas kain guna ulang.',
            actionTag: 'Gaya hidup minim sampah',
            ecoFact:
              'Membawa tas kain dan tumbler saat bepergian mencegah sampah sekali pakai mendadak.',
            taggedQuip: 'Eh! Aku cuma jalan pulang bawa tas kain!',
          },
          'm3-o4': {
            codename: 'Penebang Liar',
            hoverDescription: 'Menebang pohon peneduh tepi sungai yang sehat dengan kapak tangan!',
            actionTag: 'Penebangan liar',
            ecoFact:
              'Menebang pohon bantaran meningkatkan risiko banjir dan merusak habitat satwa lokal.',
            taggedQuip: 'Tidak menebang lagi! Pohonnya kubiarkan tumbuh!',
          },
        },
      },
      'home-kitchen': {
        title: 'Dapur & Halaman Rumah',
        location: 'Dapur Keluarga & Teras',
        briefing:
          'Sampah rumah tangga bermula dari rumah! Tangkap 4 pelanggar yang membuang baterai, menuang minyak ke wastafel, membakar sampah, dan membuang kantong ke luar pagar—jaga anggota keluarga yang memilah.',
        npcs: {
          'm4-c1': {
            codename: 'Pemilah Dapur',
            hoverDescription: 'Memasukkan kulit wortel dan ampas kopi ke tong kompos tertutup.',
            actionTag: 'Kompos rumahan',
            ecoFact:
              'Menjaga sisa dapur basah terpisah dari TPA mencegah gas metana dan menyuburkan kebun rumah.',
            taggedQuip: 'Hei! Aku sedang mengompos sisa sayur kita!',
          },
          'm4-o1': {
            codename: 'Penuang Minyak Wastafel',
            hoverDescription: 'Menuang minyak goreng bekas panas langsung ke saluran wastafel dapur!',
            actionTag: 'Minyak dituang ke saluran',
            ecoFact:
              'Minyak bekas yang dingin harus disimpan di botol tertutup untuk biodiesel, jangan ke wastafel.',
            taggedQuip: 'Waduh! Aku tuang ke botol penampung saja!',
          },
          'm4-c2': {
            codename: 'Pengisi Botol',
            hoverDescription: 'Mengisi botol minum guna ulang dengan air matang segar.',
            actionTag: 'Minum tanpa plastik',
            ecoFact:
              'Botol isi ulang di rumah menghilangkan tumpukan gelas plastik sekali pakai.',
            taggedQuip: 'Awas! Ini botol minum guna ulangku!',
          },
          'm4-o2': {
            codename: 'Pembuang Baterai Dapur',
            hoverDescription: 'Melempar baterai AA mati langsung ke tong sampah dapur basah biasa!',
            actionTag: 'B3 dicampur sampah biasa',
            ecoFact:
              'Rekat kutub baterai dan simpan di toples B3 kering berlabel untuk diserahkan ke titik kumpul.',
            taggedQuip: 'Ketahuan! Kupindahkan ke toples B3!',
          },
          'm4-o3': {
            codename: 'Pembakar Teras',
            hoverDescription: 'Membakar tumpukan kotak styrofoam dan kantong plastik di teras rumah!',
            actionTag: 'Bakar plastik di halaman',
            ecoFact:
              'Membakar sampah di pekarangan mengisi rumah dengan asap beracun dan jelaga berbahaya.',
            taggedQuip: 'Wah! Segera kusiram apinya sampai padam!',
          },
          'm4-c3': {
            codename: 'Penyiram Tanaman',
            hoverDescription: 'Menyiram pot kemangi dan cabai di teras yang cerah.',
            actionTag: 'Kebun herbal rumah',
            ecoFact:
              'Menanam bumbu dengan kompos sendiri mengurangi kemasan makanan dan menyejukkan rumah.',
            taggedQuip: 'Aduh! Kasihan bibit cabaiku!',
          },
          'm4-o4': {
            codename: 'Pelempar Lewat Pagar',
            hoverDescription: 'Melempar kantong sampah plastik tercampur melewati pagar belakang!',
            actionTag: 'Pembuangan ilegal',
            ecoFact:
              'Membuang sampah tercampur mengundang hama dan menghanyutkan plastik ke gang warga.',
            taggedQuip: 'Ketahuan! Aku ambil lagi kantongnya untuk dipilah!',
          },
        },
      },
      'waste-bank': {
        title: 'Bank Sampah Desa',
        location: 'Taman Warga & Pendopo Pilah',
        briefing:
          'Aksi terakhir di Bank Sampah! Tandai 4 penyabotase yang mencoba membakar sampah, membuang baterai ke tumpukan kertas, menebang pohon taman, dan membuang karung ke parit—lindungi para relawan!',
        npcs: {
          'm5-o1': {
            codename: 'Pembakar Kardus',
            hoverDescription:
              'Mencoba menyalakan api unggun kardus dan plastik tepat di samping tanda Dilarang Membakar!',
            actionTag: 'Membakar di bank sampah',
            ecoFact:
              'Kardus bersih dan botol PET menghasilkan tabungan warga saat ditimbang—jangan pernah dibakar!',
            taggedQuip: 'Aduh! Kupadamkan—lebih baik kutimbang saja!',
          },
          'm5-c1': {
            codename: 'Relawan Bank Sampah',
            hoverDescription:
              'Menimbang botol PET pipih bersih dan kardus kering untuk tabungan warga.',
            actionTag: 'Pilah Bank Sampah',
            ecoFact:
              'Lebih dari 10.000 bank sampah Indonesia mengubah daur ulang bersih jadi nilai ekonomi warga.',
            taggedQuip: 'Hei! Aku sedang menimbang botol bersih di sini!',
          },
          'm5-o2': {
            codename: 'Penyusup Baterai',
            hoverDescription:
              'Menyelipkan baterai beracun dan lampu pecah ke tumpukan kertas daur ulang bersih!',
            actionTag: 'Mencemari daur ulang',
            ecoFact:
              'Mencampur limbah B3 ke wadah daur ulang membahayakan relawan dan merusak seluruh tumpukan.',
            taggedQuip: 'Waduh! Kupindahkan ke kotak B3 merah!',
          },
          'm5-c2': {
            codename: 'Penanam Pohon Buah',
            hoverDescription: 'Menanam bibit pohon buah baru yang dipupuk kompos segar desa.',
            actionTag: 'Penghijauan komunitas',
            ecoFact:
              'Kompos dari sisa organik terpilah menyuburkan kebun desa tanpa pupuk kimia.',
            taggedQuip: 'Hei! Hati-hati bibit pohon mangganya!',
          },
          'm5-o3': {
            codename: 'Penebang Taman',
            hoverDescription: 'Mengayunkan kapak ke pohon peneduh di taman komunitas!',
            actionTag: 'Merusak pohon taman',
            ecoFact:
              'Pohon desa menyerap karbon, menyaring debu udara, dan menjaga pendopo pilah tetap sejuk.',
            taggedQuip: 'Oke, oke! Kapak kuturunkan—angkat tangan!',
          },
          'm5-c3': {
            codename: 'Penjaga Kebersihan',
            hoverDescription: 'Merapikan daun kering dan botol tercecer di sekitar bak kompos kayu.',
            actionTag: 'Kerja bakti warga',
            ecoFact:
              'Gotong royong yang konsisten membuat bank sampah nyaman, bebas bau, dan berkembang.',
            taggedQuip: 'Tahan tembakan—aku satu tim denganmu!',
          },
          'm5-o4': {
            codename: 'Pembuang ke Parit',
            hoverDescription: 'Membuang karung plastik tak terpilah ke parit di belakang pagar taman!',
            actionTag: 'Membuang di balik pagar',
            ecoFact:
              'Membuang karung tercampur merusak kerja relawan dan mengirim mikroplastik langsung ke sungai.',
            taggedQuip: 'Tertangkap! Kubawa karungnya ke meja pilah!',
          },
        },
      },
    },
  },
  platformer: {
    chromeTitle: 'TRASH DASH · PELARI EKO FUNKY 8-BIT',
    collectedHud: (n) => `${n} terkumpul`,
    musicOff: 'Musik Mati',
    musicOn: 'Irama Funky Aktif',
    restartBtn: 'Ulang',
    titleKicker: 'Pelari Chiptune Funky + Final Pilah Tong',
    titleHeading: 'Trash Dash: Lari ke Tong Eko!',
    titleBody:
      'Raka melihat sampah berserakan di jalan desa! Pungut sampah di sepanjang jalan, nikmati musik chiptune 8-bit funky, lompat & menunduk melewati rintangan, lalu pilah semua hasil pungutan ke tong yang tepat di garis finis!',
    keyboardTitle: 'Keyboard:',
    keyboardJump: 'Spasi / W / Atas = Lompat (Tekan 2× untuk Lompat Ganda!)',
    keyboardDuck: 'S / Bawah = Menunduk di bawah spanduk & burung gagak',
    touchTitle: 'Sentuh / Ponsel:',
    touchBody: 'Gunakan tombol besar LOMPAT & TUNDUK tepat di bawah arena lari!',
    startBtn: 'Mulai Trash Dash!',
    binsGuideBtn: 'Panduan Tong',
    binsAheadLabel: 'TONG EKO DI DEPAN!',
    bpmLabel: 'Chiptune Funk 122 BPM',
    bestLabel: (score) => `Terbaik: ${score}/5`,
    introCutsceneLabel: 'ADEGAN PEMBUKA',
    toEcoBinsLabel: 'MENUJU TONG EKO',
    bagLabel: (n) => `TAS: ${n}`,
    dodgedLabel: (n) => `LEWAT: ${n}`,
    skipIntroBtn: 'Lewati Intro →',
    canvasSpeaker: 'RAKA & KIKO:',
    canvasIntroLine1: (itemName) => `Wah! Ada yang menjatuhkan ${itemName} tepat di jalan!`,
    canvasIntroLine2: 'Ayo kita pungut dan lari ke Tong Eko — awas rintangan!',
    canvasStationSign: 'STASIUN TONG EKO',
    canvasStationToast: 'STASIUN TONG EKO TERCAPAI! SAATNYA MEMILAH!',
    canvasDuckSign: 'TUNDUK!',
    canvasOuchToast: 'ADUH! HATI-HATI!',
    koTitle: 'Tersandung di Jalan Desa!',
    koBody: (dodged, collected) =>
      `Kamu berhasil melewati ${dodged} rintangan dan memungut ${collected} sampah! Coba lari lagi—atau langsung pilah sampah yang sudah kamu selamatkan.`,
    retryDashBtn: 'Ulangi Lari',
    sortCollectedBtn: 'Pilah Sampah Terkumpul',
    duckPad: 'TUNDUK / MELUNCUR (↓ / S)',
    jumpPad: 'LOMPAT / 2× LOMPAT (Spasi / ↑)',
    controlsHint:
      'Ketuk LOMPAT dua kali di udara untuk Lompat Ganda · Tahan TUNDUK untuk melewati papan & gagak',
    lastPickedPrefix: 'Terakhir dipungut:',
    sortReachedKicker: 'Garis Finis Tercapai · Stasiun Tong Eko',
    sortBonusKicker: 'Pembersihan Bonus · Stasiun Tong Eko',
    sortTitle: 'Sekarang Pilah Sampah yang Kamu Pungut!',
    sortItemCounter: (cur, total) => `Barang ${cur} dari ${total}`,
    sortCorrectCounter: (n) => `${n} tepat dipilah`,
    sortBackpackLabel: 'Diselamatkan dari Jalanan',
    sortPrompt: 'Masuk ke Tong Eko Indonesia yang mana barang ini?',
    sortSpotOn: 'Tepat sekali! Pemilahan bersih!',
    sortWrongPrefix: 'Kurang tepat — seharusnya masuk ke',
    sortNextBtn: 'Barang Berikutnya',
    sortFinalScoreBtn: 'Lihat Skor Eko Akhir',
    badgeEcoGuardian: 'Lencana Penjaga Bumi',
    badgeWakeUp: 'Lencana Peringatan',
    resultsGoodTitle: 'Juara Funky Trash Dash!',
    resultsBadTitle: 'Lari Hebat — Asah Lagi Pemilahan Tong!',
    resultsGoodBody:
      'Kamu melompati rintangan desa, memungut sampah dari jalan, dan memilah semuanya ke tong eko yang benar. Kiko ikut berjoget merayakan!',
    resultsBadBody:
      'Memungut sampah adalah langkah pertama—memilah tiap jenis ke tong Organik, Daur Ulang, B3, atau Residu yang tepat akan mengecilkan gunung TPA Indonesia!',
    statEcoScore: 'Skor Eko',
    statTrashPicked: 'Sampah Dipungut',
    statDodged: 'Rintangan Dilewati',
    statBinsSorted: 'Tong Tepat',
    playAgainBtn: 'Main Trash Dash Lagi',
    joinCleanupBtn: 'Ikut Aksi Bersih Nyata',
  },
  boss: {
    chromeStoryTitle: 'BOS AKHIR · SMOGZILLA (RAKSASA TPA)',
    chromeEndlessTitle: (wave, score) => `MODE TANPA AKHIR · GELOMBANG ${wave} · ${score} POIN`,
    musicOff: 'Musik Mati',
    musicOn: 'Metal Funk Bos',
    retryBtn: 'Coba Lagi',
    briefingKicker: 'Duel Akhir Rahasia · Bullet-Hell Eko 3 Fase',
    briefingTitle: 'VS. SMOGZILLA, SANG RAKSASA TPA!',
    briefingBody:
      'Semua sampah tercampur di Nusantara menyatu menjadi monster badai raksasa! Terbanglah dengan Papan Daun Surya Raka & Kiko, hindari pola peluru padat, ambil Eco-Powerup terbang, dan murnikan Smogzilla untuk membuka Akhir Sejati!',
    keyboardTitle: 'Kontrol Keyboard:',
    keyboardMove: 'WASD / Panah = Terbang · Shift = Fokus Presisi Lambat (hitbox kecil!)',
    keyboardBomb: 'Spasi / B = Ledakkan BOM ECO-NOVA (bersihkan semua peluru!)',
    touchTitle: 'Sentuh / Mouse:',
    touchBody: 'Geser langsung di dalam arena untuk terbang mulus · Ketuk ECO-NOVA untuk bom!',
    fightBossBtn: 'Mulai Pertempuran Akhir!',
    rematchBossBtn: 'Tantang Ulang Smogzilla',
    playEndlessBtn: 'Main Mode Tanpa Akhir!',
    endlessLockHint: 'Kalahkan Smogzilla sekali untuk membuka Mode Tanpa Akhir!',
    radarHeader: 'RADAR BOS LANGSUNG · 3 FASE + 6 ECO POWERUP',
    radarSub: 'Ambil powerup piksel melayang untuk tingkatkan senjata & bertahan!',
    survivalTipTitle: 'Tips Bertahan Bullet-Hell:',
    survivalTipBody:
      'Hitbox aslimu hanyalah titik putih bercahaya kecil di dada Raka! Menyerempet peluru (“GRAZE”) menambah skor bonus & mengisi energi Eco-Nova!',
    endlessUnlockedTitle: 'MODE TANPA AKHIR TERBUKA',
    bestWaveLabel: 'Gelombang Terbaik:',
    wavePrefix: (w) => `Gelombang ${w}`,
    highScoreLabel: 'Skor Tertinggi:',
    powerups: {
      spread: { label: 'Gelombang Air 5-Arah', desc: 'Menembakkan kipas air eko 5 jalur' },
      homing: { label: 'Tunas Pelacak Kiko', desc: 'Bibit emas pelacak mengunci target' },
      laser: { label: 'Sinar Eko Surya', desc: 'Laser plasma surya kembar penembus' },
      shield: { label: 'Perisai Daun', desc: 'Menahan 1 serangan & sapu peluru' },
      slowmo: { label: 'Angin Krono', desc: 'Memperlambat peluru musuh jadi 45%' },
      bomb: { label: '+1 Bom Eco-Nova', desc: 'Menambah gelombang pembersih layar' },
      heal: { label: 'Tunas Vitalitas', desc: 'Memulihkan +1 Hati' },
    },
    hudShield: 'PERISAI',
    hudBombs: (n) => `BOM: ${n}`,
    hudGraze: (g, pct) => `GRAZE ${g} · NOVA ${pct}%`,
    holdFocusPad: 'TAHAN FOKUS (Shift)',
    ecoNovaPad: (n) => `BOM ECO-NOVA (${n})`,
    controlsLine1: 'Gerak: Geser Arena / WASD / Panah · Tembak otomatis aktif!',
    controlsLine2: 'Tahan Shift = Presisi Lambat · Spasi / B = Bom Eco-Nova',
    bannerPhase1: 'FASE I · TITAN TPA',
    bannerPhase2: 'FASE II · SPIRAL BERACUN!',
    bannerPhase3: 'FASE III · OVERDRIVE ASAP!!',
    bannerDesperation: 'SERANGAN TERAKHIR · BERTAHAN DARI BADAI!!',
    bannerEcoNova: 'PEMURNIAN ECO-NOVA!!',
    bannerPurified: 'SMOGZILLA DIMURNIKAN!!',
    toastArmorCracked: 'ZIRAH RETAK! FASE II!',
    toastMeltdown: 'INTI MELELEH! FASE III!',
    toastOverdrive: 'OVERDRIVE! RENTETAN AKHIR!',
    toastShieldBlock: 'PERISAI DAUN MENAHAN!',
    toastHit: 'TERKENA! TETAP FOKUS!',
    toastExtraBomb: '+1 BOM ECO-NOVA DIDAPAT!',
    waveWord: 'GELOMBANG',
    enragedWord: 'MENGAMUK!!',
    waveClearedBanner: (w, bonus) => `GELOMBANG ${w} BERSIH! +${bonus} BONUS!`,
    waveClearToast: (w) => `GELOMBANG ${w} TUNTAS! +1 HATI`,
    hudStoryOverdrive: 'OVERDRIVE AKHIR!',
    waveArchetypes: ['TITAN TPA', 'SIKLON BERACUN', 'BADAI ASAM', 'HIPER KOLOSUS'],
    endlessRunComplete: 'MODE TANPA AKHIR · PERMAINAN SELESAI',
    reachedWave: (w) => `Mencapai Gelombang ${w}!`,
    newRecordBadge: '★ REKOR PRIBADI BARU!',
    finalScoreLabel: 'Skor Akhir',
    survivalTimeLabel: 'Waktu Bertahan',
    maxMultiplierLabel: 'Pengganda Maks',
    grazesWord: 'serempetan',
    allTimeBestLabel: 'Rekor Sepanjang Masa',
    runEndlessAgainBtn: 'Main Tanpa Akhir Lagi!',
    briefingBtn: 'Pengarahan',
    defeatedTitle: 'Kewalahan oleh Badai Asap!',
    defeatedBody: (hpPct, phaseText, grazes) =>
      `Smogzilla tersisa ${hpPct}% HP (${phaseText}). Kamu mencatat ${grazes} serempetan peluru! Tahan Shift untuk presisi lambat dan tekan Spasi Bom Eco-Nova saat terdesak!`,
    finalDesperationLabel: 'Serangan Terakhir',
    phaseLabel: (p) => `Fase ${p}`,
    flyBackInBtn: 'Terbang Lagi!',
  },
  epilogue: {
    progressBar: (act, total) => `AKHIR SEJATI · BABAK ${act} DARI ${total}`,
    act1Kicker: 'Babak I · Fajar di Nusantara',
    act1Title: 'Smogzilla Pecah Menjadi Cahaya — Meninggalkan Sebuah Kebenaran',
    act1P1:
      'Saat gelombang Eco-Nova terakhirmu menyapu kabut monsun, Smogzilla sang Raksasa TPA tidak lenyap menjadi asap. Sebaliknya, zirah sampahnya terurai menjadi kompos hijau subur, kaca terpilah bersih, aluminium berkilau, dan baterai tersegel aman.',
    act1Quote:
      '“Lihat baik-baik, Kiko,” bisik Raka saat mentari menyinari pesisir. “Monster itu tidak lahir di laboratorium rahasia. Kita tanpa sadar membangunnya—sedikit demi sedikit—dari setiap kantong tercampur, botol yang dibuang sembarangan, plastik yang dibakar, dan jalan pintas kecil yang kita kira tak berarti.”',
    act1P3:
      'Dan jika kebiasaan ceroboh kecil dapat membangun monster… maka kebiasaan bijak kecil pun mampu mengalahkannya.',
    act2Kicker: 'Babak II · Setiap Perjalanan Mempersiapkanmu',
    act2Title: 'Tiga Bab. Satu Pola Pikir Eko yang Tak Terhentikan.',
    act2Intro:
      'Sebelum menghadapi Smogzilla, kamu telah menguasai tiga pilar perubahan lingkungan nyata: pilihan bijak, kesadaran berani, dan aksi harian.',
    act2Cards: [
      {
        tag: '01. PETUALANGAN CERITA',
        title: 'Kebijaksanaan Dimulai dari Rumah',
        body: 'Dari membawa tas kain ke Pasar Pagi hingga membilas botol PET untuk Bank Sampah dan menyegel baterai AA bekas dengan aman—kamu membuktikan pemilahan nyata dimulai sebelum sampah meninggalkan tangan kita.',
        lesson: 'Pelajaran: Kurangi dulu, pilah bersih.',
      },
      {
        tag: '02. ECO-SCOPE SNIPER',
        title: 'Lihat Jelas. Lindungi Para Penolong.',
        body: 'Kamu belajar melihat lebih teliti—mengenali pembakaran sampah beracun dan pembuangan ke sungai sambil mengapresiasi warga yang membawa tumbler, menanam pohon, dan menjaga jalan tetap bersih.',
        lesson: 'Pelajaran: Berani bersuara melawan polusi.',
      },
      {
        tag: '03. TRASH DASH RUNNER',
        title: 'Gigih Hingga Tuntas',
        body: 'Memungut sampah baru setengah perjuangan—membawanya melewati rintangan hingga masuk ke tong Organik, Daur Ulang, B3, atau Residu yang tepat adalah cara menghentikan racun TPA.',
        lesson: 'Pelajaran: Setiap tong punya tujuan.',
      },
    ],
    act3Kicker: 'Babak III · Cara Menjaga Smogzilla Tetap Hilang Selamanya',
    act3Title: '4 Alur yang Mengubah Sampah Kembali Menjadi Kehidupan',
    act3Intro:
      'Di Indonesia, mencampur semua sampah ke satu kantong hitam menciptakan gunung TPA dan gas metana. Memisahkan keempat alur ini mengubah segalanya:',
    act4Kicker: 'Babak IV · Melampaui Layar Piksel',
    act4Title: 'Dari Pertarungan Bos 8-Bit Menuju Sungai, Karang & Hutan Nyata',
    act4Stats: [
      {
        title: '50%+ Organik',
        desc: 'Mengompos sisa makanan memangkas gas metana TPA hingga separuhnya.',
      },
      {
        title: 'Perairan Bersih',
        desc: 'Plastik terpilah tidak pernah hanyut ke sungai atau terumbu karang.',
      },
      {
        title: '10.000+ Bank Sampah',
        desc: 'Warga Indonesia nyata mengubah sampah terpilah menjadi tabungan.',
      },
    ],
    act4P1:
      'Saat ini juga di Jakarta, Bandung, Yogyakarta, Surabaya, Bali, dan penjuru Nusantara, para pelajar, keluarga, kru bersih sungai, dan relawan Bank Sampah melawan Smogzilla nyata setiap akhir pekan—dan menang.',
    act4P2:
      'Kamu tidak perlu papan daun surya untuk menjadi Penjaga Bumi. Cukup peduli untuk mengambil satu langkah kecil berikutnya—dan ajak seorang teman.',
    act5Kicker: 'Babak V · Kunci Powerup Dunia Nyatamu',
    act5Title: 'Pilih Janji Eko Harianmu',
    act5Intro: 'Ketuk kebiasaan nyata yang akan kamu bawa keluar dari arkade ke kehidupan sehari-hari:',
    pledges: [
      {
        id: 'carry-reusables',
        title: 'Bawa tumbler & tas kain guna ulang',
        detail: 'Hentikan plastik sekali pakai dan styrofoam sebelum sempat masuk tong sampah.',
      },
      {
        id: 'separate-wet-dry',
        title: 'Pisahkan sampah organik basah dan daur ulang kering di rumah',
        detail:
          'Olah sisa dapur jadi kompos/biopori agar kertas & botol PET tetap bersih untuk Bank Sampah.',
      },
      {
        id: 'safe-b3-jar',
        title: 'Simpan baterai bekas & limbah elektronik di toples B3 kering',
        detail: 'Lindungi tanah dan air tanah lingkungan dari logam berat beracun.',
      },
      {
        id: 'speak-up-kindly',
        title: 'Beri teladan & ikuti aksi bersih lokal atau Bank Sampah',
        detail:
          'Ubah kebiasaan kecil harian menjadi sungai, pantai, dan taman Indonesia yang lebih bersih.',
      },
    ],
    act6ClearTag: '4/4 TUNTAS',
    act6Kicker: 'AKHIR SEJATI TUNTAS · PENJAGA BUMI UTAMA',
    act6Title: 'Bin There, Done That — Bumi Terselamatkan!',
    act6Body: (count) =>
      `Terima kasih telah menuntaskan keempat bab petualangan eko 8-bit kami—dan membawa ${count} kebiasaan eko nyata bagi masa depan Indonesia!`,
    statClearTime: 'Waktu Tuntas',
    statBulletGrazes: 'Serempetan Peluru',
    statPowerupsUsed: 'Powerup Dipakai',
    statFinalScore: 'Skor Akhir',
    endlessBonusKicker: 'BONUS PASCA-GAME TERBUKA!!',
    endlessBonusTitle: 'Mode Tanpa Akhir Kini Terbuka!',
    endlessBonusDesc:
      'Hadapi gelombang Smogzilla tanpa batas yang makin sengit, kumpulkan pengganda graze ×5.0, dan cetak skor tertinggi sepanjang masa!',
    playEndlessBtn: 'Main Mode Tanpa Akhir!',
    volunteerCta: 'Ikut Aksi Relawan Indonesia',
    guideCta: 'Jelajahi Panduan Pilah',
    rematchCta: 'Tantang Ulang Smogzilla',
    prevBtn: 'Sebelumnya',
    certUnlocked: 'Sertifikat Juara Eko Utama Terbuka',
    fullMessageNote: 'Pesan utuh dari Bin There, Done That',
    lockPledgeBtn: 'Kunci Janji & Selesai',
    continueStoryBtn: 'Lanjutkan Cerita',
    replayEndingBtn: 'Putar Ulang Akhir',
  },
};
