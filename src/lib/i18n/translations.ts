export type Language = "id" | "en";

export const OFFICIAL_EMAIL = "digital.idepstudio@gmail.com";

export const TRANSLATIONS = {
  id: {
    nav: {
      home: "Beranda",
      applications: "Aplikasi",
      ventures: "Rekam Jejak",
      about: "Tentang",
      contact: "Kontak",
      searchAria: "Cari aplikasi",
      skip: "Langsung ke konten utama",
      tagline: "Building useful things for the digital world.",
    },
    footer: {
      rights: "© 2026 IDEP Studio. Seluruh hak cipta dilindungi.",
      privacy: "Kebijakan Privasi",
      terms: "Ketentuan Layanan",
      contact: "Kontak",
    },
    hero: {
      eyebrow: "INDEPENDENT DIGITAL STUDIO",
      line1: "Building useful",
      line2: "things for the",
      accent: "digital world.",
      subtitle:
        "Studio digital independen yang membangun aplikasi mobile, sistem bisnis, dan produk digital yang berdampak.",
      ctaPrimary: "Jelajahi Aplikasi",
      ctaSecondary: "Tentang Studio",
    },
    home: {
      featuredTitle: "Aplikasi Pilihan",
      viewAll: "Lihat Semua",
      highlights: [
        { value: "02", label: "Produk Unggulan" },
        { value: "Android", label: "Platform Utama" },
        { value: "Indonesia", label: "Studio Independen" },
      ],
    },
    services: {
      eyebrow: "LAYANAN & PELUANG",
      title: "Bangun Bersama IDEP Studio",
      subtitle:
        "Selain merilis aplikasi resmi di Google Play, IDEP Studio menerima pemesanan aplikasi & software kustom serta terbuka untuk kerja sama, investor, dan co-founder.",
      cta: "Diskusi Sekarang",
      items: [
        {
          code: "01",
          topic: "custom",
          title: "Aplikasi & Software Kustom",
          desc: "Menerima pemesanan aplikasi mobile maupun software untuk mempermudah pekerjaan, operasional lapangan, dan kebutuhan bisnis Anda.",
          cta: "Pesan Aplikasi",
        },
        {
          code: "02",
          topic: "collab",
          title: "Kerja Sama & Kemitraan",
          desc: "Terbuka untuk kolaborasi produk, pengembangan bersama, integrasi ide, maupun dukungan distribusi ke lebih banyak pengguna.",
          cta: "Ajak Kerja Sama",
        },
        {
          code: "03",
          topic: "investor",
          title: "Venture Baru & Investor",
          desc: "Terbuka bagi investor atau partner bisnis yang siap membangun perusahaan baru bersama di bidang media digital, manajemen talent, maupun teknologi.",
          cta: "Diskusi Venture Baru",
        },
      ],
    },
    status: {
      available: "Tersedia",
      in_development: "Dalam Pengembangan",
      unavailable: "Tidak Tersedia",
    },
    catalog: {
      eyebrow: "APLIKASI KAMI",
      title: "Aplikasi",
      subtitle:
        "Jelajahi seluruh aplikasi dan produk digital yang dikembangkan oleh IDEP Studio.",
      all: "Semua",
      browseCategories: "Lihat Kategori",
      searchPlaceholder: "Cari aplikasi...",
      emptyTitle: "Aplikasi tidak ditemukan.",
      emptyDesc: "Coba kata kunci pencarian atau filter kategori lain.",
      clearFilters: "Hapus Filter",
      viewDetails: "Lihat Detail",
      sortLabel: "Urutkan",
      sortFeatured: "Unggulan",
      sortUpdated: "Baru Diperbarui",
      sortNewest: "Terbaru",
      sortAlpha: "Alfabetis (A–Z)",
    },
    detail: {
      back: "Kembali ke Aplikasi",
      platform: "Platform",
      version: "Versi",
      size: "Ukuran",
      updated: "Diperbarui",
      downloadPlayStore: "Unduh di Google Play",
      downloadApk: "Unduh APK",
      playStoreNote:
        "Unduhan resmi diarahkan langsung ke halaman Google Play Store.",
      contactStudio: "Hubungi Studio",
      notReleasedNote:
        "Sedang dalam tahap pengembangan. Tautan Google Play belum tersedia.",
      pendingUploadNote: "Tautan Google Play atau paket rilis belum tersedia.",
      keyFeatures: "Fitur Utama",
    },
    categories: {
      eyebrow: "KATEGORI",
      title: "Kategori",
      subtitle: "Telusuri aplikasi berdasarkan kategori.",
      appSingular: "Aplikasi",
      appPlural: "Aplikasi",
      browseAllTitle: "Lihat Semua Aplikasi",
      browseAllDesc: "Buka seluruh katalog produk",
      backToCategories: "Semua Kategori",
      emptyCategory: "Belum ada aplikasi terpublikasi dalam kategori ini.",
    },
    releaseNotes: {
      eyebrow: "CATATAN RILIS",
      title: "Catatan Rilis",
      subtitle:
        "Informasi versi terbaru, riwayat pembaruan, dan status pengembangan produk IDEP Studio.",
      noVersions:
        "Belum ada paket rilis publik yang diunggah. Catatan versi akan muncul di sini setelah rilis resmi dipublikasikan.",
      viewApp: "Lihat Aplikasi",
    },
    legal: {
      eyebrow: "LEGAL",
      privacyTitle: "Kebijakan Privasi",
      privacyBody: [
        "IDEP Studio menghormati privasi pengunjung dan hanya menjelaskan mekanisme data yang benar-benar berjalan di situs ini.",
        "Pesan yang dikirim melalui formulir Kontak (nama, alamat email, subjek, dan isi pesan) disimpan di database hanya untuk keperluan menanggapi pertanyaan atau kolaborasi Anda.",
        "Saat Anda mengunduh aplikasi resmi, sistem hanya mencatat jumlah unduhan dan versi aplikasi secara agregat tanpa melacak data pribadi Anda.",
        "Untuk permintaan penghapusan data pesan kontak, silakan hubungi digital.idepstudio@gmail.com.",
      ],
      termsTitle: "Ketentuan Layanan",
      termsBody: [
        "Website ini merupakan pusat informasi dan distribusi resmi produk digital IDEP Studio yang didirikan oleh Indra Dwiky Ekamay Putra.",
        "Seluruh aplikasi dan paket instalasi (.apk) yang tersedia disediakan untuk penggunaan pribadi yang sah, kecuali dinyatakan lain secara tertulis.",
        "Dilarang mendistribusikan ulang paket aplikasi dengan modifikasi atau mengatasnamakan IDEP Studio tanpa izin tertulis.",
      ],
      copyrightTitle: "Pemberitahuan Hak Cipta",
      copyrightLead: "Hak Cipta © 2026 IDEP Studio. Seluruh hak cipta dilindungi.",
      copyrightFounder: "Didirikan oleh Indra Dwiky Ekamay Putra.",
      copyrightBody:
        "Wordmark IDEP Studio, monogram D, antarmuka, dan seluruh aset produk merupakan kekayaan intelektual milik IDEP Studio.",
    },
    about: {
      eyebrow: "TENTANG",
      title: "Tentang Studio",
      greeting: "Halo, saya Indra Dwiky Ekamay Putra.",
      intro:
        "IDEP Studio adalah studio digital independen yang didirikan oleh Indra Dwiky Ekamay Putra. Ia juga merupakan Founder yang mengelola NEX MEDIA INDONESIA (Jakarta) di bidang hiburan digital, serta berpengalaman membangun sistem digitalisasi operasional dan aplikasi bisnis.",
      cta: "Hubungi Kami",
      venturesCta: "Lihat Rekam Jejak & Bisnis",
      journeyTitle: "Perjalanan & Fokus",
      journeyDesc:
        "Berangkat dari pengalaman Business Development dan Lead Content Monitoring di platform live streaming (Nonolive, FuyaLive, MamoLive), mengelola ekosistem hiburan digital, hingga merancang software operasional bisnis seperti sistem HR, payroll, aplikasi POS, dan manajemen gudang.",
      roles: [
        "Pengembang Aplikasi & Sistem Bisnis",
        "Founder, NEX MEDIA INDONESIA",
        "Business Development & Lead Content Monitoring (Nonolive, FuyaLive, MamoLive)",
        "Kreator Produk Digital",
      ],
      founderRole: "FOUNDER · IDEP STUDIO",
      founderName: "Indra Dwiky Ekamay Putra",
      founderLocation: "Jakarta, Indonesia",
      approachEyebrow: "PENDEKATAN KERJA",
      approachTitle: "Dari Ide ke Produk Nyata",
      approachSteps: [
        { num: "01", label: "Riset & Validasi Kebutuhan" },
        { num: "02", label: "Arsitektur & Desain Sistem" },
        { num: "03", label: "Pengembangan Terstruktur" },
        { num: "04", label: "Peluncuran & Skala Bisnis" },
      ],
      partnerEyebrow: "PELUANG BARU & KEMITRAAN",
      partnerTitle: "Siap Membangun Perusahaan Baru Bersama Partner & Investor",
      partnerDesc:
        "Berbekal pengalaman mendirikan dan mengelola operasional NEX MEDIA INDONESIA di Jakarta serta membangun berbagai sistem digital perusahaan, saya terbuka terhadap peluang baru bersama pemilik modal, investor, atau partner bisnis.",
      partnerNote:
        "Baik untuk membangun perusahaan baru dari nol di bidang digital entertainment, talent management, dan live streaming, maupun mendirikan bisnis teknologi serta menerima pemesanan aplikasi operasional perusahaan.",
      partnerCtas: [
        { label: "Diskusi Bangun Perusahaan Baru", topic: "investor" },
        { label: "Pesan Aplikasi / Sistem", topic: "custom" },
        { label: "Ajukan Kerja Sama", topic: "collab" },
      ],
    },
    ventures: {
      eyebrow: "VENTURES & REKAM JEJAK",
      title: "Dari Produk Digital hingga Sistem Operasional Bisnis.",
      subtitle:
        "Selain merilis aplikasi resmi melalui IDEP Studio, Indra Dwiky Ekamay Putra aktif membangun dan mengelola entitas bisnis digital serta menghadirkan solusi digitalisasi nyata bagi perusahaan.",
      founderBadge: "FOUNDER-LED VENTURE · JAKARTA, INDONESIA",
      nexTitle: "NEX MEDIA INDONESIA",
      nexSubtitle: "Digital Entertainment, Manajemen Talent & Live Streaming",
      nexDesc:
        "Perusahaan yang didirikan dan dikelola langsung di Jakarta, Indonesia. Berfokus pada ekosistem hiburan digital, pembinaan serta pengembangan potensi talent, dan operasional live streaming entertainment yang aktif berjalan di TikTok maupun platform digital lainnya.",
      nexPillars: [
        {
          title: "Digital Entertainment",
          caption: "Produksi dan pengelolaan program hiburan interaktif berbasis ekosistem kreator modern.",
        },
        {
          title: "Pengembangan Talent",
          caption: "Kurasi, pembinaan performa, serta pendampingan berkelanjutan bagi talent agar siap bersaing.",
        },
        {
          title: "Operasional Live Streaming",
          caption: "Manajemen jadwal, kualitas siaran, dan pertumbuhan audiens live streaming di TikTok dan platform lainnya.",
        },
      ],
      nexCta: "Jalin Kerja Sama dengan NEX Media",
      nexVisitWeb: "Kunjungi Website Resmi",
      expEyebrow: "PENGALAMAN INDUSTRI SEBELUMNYA",
      expTitle: "Business Development & Lead Content Monitoring",
      expDesc:
        "Sebelum mendirikan NEX MEDIA INDONESIA, saya terlibat langsung dalam pengembangan kemitraan bisnis serta memimpin tim pengawasan kualitas konten di ekosistem aplikasi live streaming. Pengalaman dari sisi internal platform tersebut membentuk pemahaman mendalam mengenai strategi pertumbuhan kreator, tata kelola konten, serta eksekusi produk di industri hiburan digital.",
      expPlatforms: ["Nonolive", "FuyaLive", "MamoLive"],
      systemsEyebrow: "IMPLEMENTASI SISTEM & SOFTWARE KUSTOM",
      systemsTitle: "Digitalisasi Operasional & Aplikasi Perusahaan",
      systemsSubtitle:
        "Pengalaman nyata merancang sistem internal agar proses kerja tim dan perusahaan berjalan lebih cepat, rapi, dan terukur.",
      systems: [
        {
          badge: "APLIKASI BISNIS · WELINDO SUKSES BERSAMA",
          title: "Aplikasi Point of Sale (POS) & Kontrol Stok Gudang",
          desc: "Mengembangkan aplikasi kasir (POS) yang terintegrasi langsung dengan sistem manajemen stok gudang untuk perusahaan Welindo Sukses Bersama, guna memudahkan pencatatan transaksi, pemantauan arus barang masuk dan keluar, serta akurasi inventori secara real-time.",
          tags: ["Point of Sale (POS)", "Manajemen Stok Gudang", "Kontrol Inventori"],
        },
        {
          badge: "DIGITALISASI PERUSAHAAN · OPERASIONAL INTERNAL",
          title: "Sistem HR, Absensi Digital & Penggajian (Payroll)",
          desc: "Mendigitalisasi alur kerja perusahaan dari pencatatan manual menuju sistem terpadu yang mencakup manajemen absensi karyawan, otomatisasi perhitungan payroll, rekap administrasi, dan pemantauan operasional harian.",
          tags: ["Sistem Payroll", "Absensi Karyawan", "Digitalisasi Workflow"],
        },
      ],
      ctaEyebrow: "PELUANG VENTURE & KEMITRAAN BARU",
      ctaTitle: "Terbuka Membangun Perusahaan Baru Bersama dari Nol.",
      ctaDesc:
        "Dengan rekam jejak langsung mendirikan dan mengelola NEX MEDIA INDONESIA serta merancang sistem bisnis perusahaan, saya terbuka untuk peluang baru bersama investor, pemilik modal, atau partner strategis untuk membangun perusahaan baru di bidang digital entertainment, manajemen talent, maupun teknologi software.",
      ctaButtons: [
        { label: "Diskusi Perusahaan Baru / Investor", topic: "investor" },
        { label: "Konsultasi Pembuatan Sistem", topic: "custom" },
        { label: "Kerja Sama Bisnis / Media", topic: "collab" },
      ],
    },
    contact: {
      eyebrow: "KONTAK",
      title: "Hubungi Kami",
      subtitle:
        "Punya kebutuhan aplikasi, ide kerja sama, atau tertarik membangun perusahaan bersama? Silakan pilih topik dan kirim pesan.",
      topicLabel: "Topik Keperluan",
      topics: [
        { id: "custom", label: "Pemesanan Aplikasi / Software" },
        { id: "collab", label: "Kerja Sama & Kemitraan" },
        { id: "investor", label: "Bangun Perusahaan Baru / Investor" },
        { id: "support", label: "Masukan / Dukungan Aplikasi" },
        { id: "other", label: "Lainnya" },
      ],
      name: "Nama",
      namePlaceholder: "Nama Anda",
      email: "Email",
      emailPlaceholder: "nama@email.com",
      subject: "Subjek",
      subjectPlaceholder: "Kolaborasi, masukan, atau pertanyaan",
      message: "Pesan",
      messagePlaceholder: "Ceritakan ide atau pertanyaan Anda...",
      send: "Kirim Pesan",
      errRequired: "Mohon lengkapi seluruh kolom yang tersedia.",
      errEmail: "Mohon masukkan alamat email yang valid.",
      sentTitle: "Pesan tervalidasi (Mode Pratinjau)",
      sentDesc:
        "Penyimpanan pesan ke database Supabase akan diaktifkan pada Fase 4. Untuk menghubungi Indra Dwiky Ekamay Putra secara langsung, kirim email ke",
      sendAnother: "Kirim pesan lain",
      emailLabel: "EMAIL",
      locationLabel: "LOKASI",
      locationValue: "Indonesia",
    },
    products: {
      "nex-keyboard": {
        category: "Produktivitas",
        short:
          "Aplikasi keyboard yang dirancang untuk membuat komunikasi sehari-hari lebih fleksibel melalui terjemahan dan gaya komunikasi yang dapat disesuaikan.",
        full: "Nex Keyboard adalah aplikasi produktivitas independen dari IDEP Studio untuk memudahkan pengetikan harian, menggabungkan terjemahan bawaan dengan pilihan gaya komunikasi dalam tampilan keyboard Android yang ringkas.",
        features: [
          "Terjemahan Sehari-hari Bawaan",
          "Gaya Komunikasi Dapat Disesuaikan",
          "Tata Letak Ketik Bersih & Responsif",
          "Ringan di Perangkat",
        ],
        highlights: [
          { title: "Terjemahan Fleksibel", caption: "Beralih bahasa dengan mudah saat mengetik." },
          { title: "Pilihan Gaya", caption: "Sesuaikan nada untuk pesan santai maupun formal." },
          { title: "Nyaman Digunakan", caption: "Dirancang untuk penggunaan mobile harian." },
        ],
      },
      nextube: {
        category: "Hiburan",
        short:
          "Aplikasi video modern yang berfokus pada kesederhanaan, desain ringkas, dan pengalaman menonton yang nyaman.",
        full: "Nextube adalah aplikasi video Android yang sedang dikembangkan di IDEP Studio, dirancang dengan fokus pada kesederhanaan visual, ukuran antarmuka yang ringkas, dan kenyamanan menonton tanpa gangguan.",
        features: [
          "Antarmuka Ringkas & Bebas Distraksi",
          "Kontrol Pemutaran Halus",
          "Mode Gelap Nyaman di Mata",
          "Navigasi Terstruktur",
        ],
        highlights: [
          { title: "Desain Ringkas", caption: "Tata letak bersih yang fokus pada kejelasan." },
          { title: "Nyaman Ditonton", caption: "Permukaan gelap yang nyaman untuk ruangan minim cahaya." },
          { title: "Dalam Pengembangan", caption: "Terus disempurnakan di IDEP Studio." },
        ],
      },
    },
    categoryNames: {
      productivity: "Produktivitas",
      entertainment: "Hiburan",
      utilities: "Utilitas",
      tools: "Alat",
      experimental: "Eksperimen",
      other: "Lainnya",
    },
  },
  en: {
    nav: {
      home: "Home",
      applications: "Applications",
      ventures: "Ventures",
      about: "About",
      contact: "Contact",
      searchAria: "Search applications",
      skip: "Skip to main content",
      tagline: "Building useful things for the digital world.",
    },
    footer: {
      rights: "© 2026 IDEP Studio. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      contact: "Contact",
    },
    hero: {
      eyebrow: "INDEPENDENT DIGITAL STUDIO",
      line1: "Building useful",
      line2: "things for the",
      accent: "digital world.",
      subtitle:
        "An independent digital studio building mobile apps, business systems, and meaningful digital products.",
      ctaPrimary: "Explore Applications",
      ctaSecondary: "About Studio",
    },
    home: {
      featuredTitle: "Featured Applications",
      viewAll: "View All",
      highlights: [
        { value: "02", label: "Featured Products" },
        { value: "Android", label: "Primary Platform" },
        { value: "Indonesia", label: "Independent Studio" },
      ],
    },
    services: {
      eyebrow: "SERVICES & OPPORTUNITIES",
      title: "Build Together with IDEP Studio",
      subtitle:
        "Alongside publishing official apps on Google Play, IDEP Studio accepts custom app & software commissions and welcomes partnerships, investors, and co-founders.",
      cta: "Start a Conversation",
      items: [
        {
          code: "01",
          topic: "custom",
          title: "Custom Apps & Software",
          desc: "Commission mobile apps or software tailored to streamline fieldwork, workflows, and everyday business operations.",
          cta: "Request a Project",
        },
        {
          code: "02",
          topic: "collab",
          title: "Collaboration & Partnership",
          desc: "Open to product collaborations, co-development, idea execution, and distribution partnerships.",
          cta: "Discuss Partnership",
        },
        {
          code: "03",
          topic: "investor",
          title: "New Venture & Investment",
          desc: "Open to investors and business backers looking to launch and build a new company together in digital media, talent ecosystems, or software.",
          cta: "Discuss New Venture",
        },
      ],
    },
    status: {
      available: "Available",
      in_development: "In Development",
      unavailable: "Unavailable",
    },
    catalog: {
      eyebrow: "OUR APPS",
      title: "Applications",
      subtitle:
        "Discover all applications and digital products developed by IDEP Studio.",
      all: "All",
      browseCategories: "Browse Categories",
      searchPlaceholder: "Search applications...",
      emptyTitle: "No applications found.",
      emptyDesc: "Try another search or category filter.",
      clearFilters: "Clear Filters",
      viewDetails: "View Details",
      sortLabel: "Sort",
      sortFeatured: "Featured",
      sortUpdated: "Recently Updated",
      sortNewest: "Newest",
      sortAlpha: "Alphabetical (A–Z)",
    },
    detail: {
      back: "Back to Applications",
      platform: "Platform",
      version: "Version",
      size: "Size",
      updated: "Updated",
      downloadPlayStore: "Get it on Google Play",
      downloadApk: "Download APK",
      playStoreNote:
        "Official downloads redirect directly to Google Play Store.",
      contactStudio: "Contact Studio",
      notReleasedNote:
        "Currently in development. The Google Play link is not available yet.",
      pendingUploadNote: "The Google Play link or release package is not available yet.",
      keyFeatures: "Key Features",
    },
    categories: {
      eyebrow: "CATEGORIES",
      title: "Categories",
      subtitle: "Browse applications by category.",
      appSingular: "App",
      appPlural: "Apps",
      browseAllTitle: "Browse All Applications",
      browseAllDesc: "View the full catalog",
      backToCategories: "All Categories",
      emptyCategory: "No published applications in this category yet.",
    },
    releaseNotes: {
      eyebrow: "RELEASE NOTES",
      title: "Release Notes",
      subtitle:
        "Version history, update changelogs, and current release status for IDEP Studio products.",
      noVersions:
        "No public release packages have been published yet. Version changelogs will appear here once official releases are uploaded.",
      viewApp: "View Application",
    },
    legal: {
      eyebrow: "LEGAL",
      privacyTitle: "Privacy Policy",
      privacyBody: [
        "IDEP Studio respects visitor privacy and only states data practices actually implemented on this website.",
        "Messages submitted through the Contact form (name, email address, subject, and message body) are stored solely to respond to your inquiry or collaboration request.",
        "When you download an official application, the system records only aggregate download counts per application and version without tracking personal profiles.",
        "To request deletion of a contact message, please email digital.idepstudio@gmail.com.",
      ],
      termsTitle: "Terms of Service",
      termsBody: [
        "This website serves as the official showcase and software distribution hub for IDEP Studio, founded by Indra Dwiky Ekamay Putra.",
        "Applications and installer packages (.apk) distributed here are provided for lawful personal use unless otherwise stated in writing.",
        "Redistributing modified packages or misrepresenting ownership under the IDEP Studio name is not permitted.",
      ],
      copyrightTitle: "Copyright Notice",
      copyrightLead: "Copyright © 2026 IDEP Studio. All rights reserved.",
      copyrightFounder: "Founded by Indra Dwiky Ekamay Putra.",
      copyrightBody:
        "The IDEP Studio wordmark, geometric D monogram, application designs, and original product assets are the intellectual property of IDEP Studio.",
    },
    about: {
      eyebrow: "ABOUT",
      title: "About IDEP Studio",
      greeting: "Hi, I'm Indra Dwiky Ekamay Putra.",
      intro:
        "IDEP Studio is an independent digital studio founded by Indra Dwiky Ekamay Putra, who also leads NEX MEDIA INDONESIA (Jakarta) in digital entertainment and builds tailored business digitalization and enterprise software.",
      cta: "Get in Touch",
      venturesCta: "Explore Ventures & Track Record",
      journeyTitle: "Journey & Focus",
      journeyDesc:
        "Combining platform-side experience in Business Development and Lead Content Monitoring (Nonolive, FuyaLive, MamoLive) with managing digital entertainment operations and engineering practical business software, including HR, payroll, POS, and warehouse systems.",
      roles: [
        "App & Business Systems Engineer",
        "Founder, NEX MEDIA INDONESIA",
        "Business Development & Lead Content Monitoring (Nonolive, FuyaLive, MamoLive)",
        "Digital Product Creator",
      ],
      founderRole: "FOUNDER · IDEP STUDIO",
      founderName: "Indra Dwiky Ekamay Putra",
      founderLocation: "Jakarta, Indonesia",
      approachEyebrow: "HOW WE WORK",
      approachTitle: "From Idea to Working Systems",
      approachSteps: [
        { num: "01", label: "Research & Problem Discovery" },
        { num: "02", label: "Architecture & Interface Design" },
        { num: "03", label: "Structured Engineering" },
        { num: "04", label: "Launch & Long-Term Scale" },
      ],
      partnerEyebrow: "NEW VENTURES & PARTNERSHIPS",
      partnerTitle: "Ready to Launch a New Venture with Partners & Investors",
      partnerDesc:
        "Backed by direct experience founding and operating NEX MEDIA INDONESIA in Jakarta alongside delivering business digitalization systems, I am open to new strategic opportunities with investors, backers, or business partners.",
      partnerNote:
        "Whether you are looking to launch a brand-new company in digital entertainment, talent management, and live streaming from the ground up, scale software ventures, or commission custom business applications.",
      partnerCtas: [
        { label: "Discuss a New Venture", topic: "investor" },
        { label: "Commission Software / System", topic: "custom" },
        { label: "Propose Collaboration", topic: "collab" },
      ],
    },
    ventures: {
      eyebrow: "VENTURES & TRACK RECORD",
      title: "From Digital Products to Real-World Business Systems.",
      subtitle:
        "Alongside building official apps under IDEP Studio, Indra Dwiky Ekamay Putra actively leads digital ventures and delivers custom operational software for growing businesses.",
      founderBadge: "FOUNDER-LED VENTURE · JAKARTA, INDONESIA",
      nexTitle: "NEX MEDIA INDONESIA",
      nexSubtitle: "Digital Entertainment, Talent Development & Live Streaming",
      nexDesc:
        "Founded and directly managed in Jakarta, Indonesia, operating in digital entertainment, structured talent development, and live streaming operations currently running across TikTok and other interactive platforms.",
      nexPillars: [
        {
          title: "Digital Entertainment",
          caption: "Producing and managing interactive creator-led digital entertainment programs.",
        },
        {
          title: "Talent Development",
          caption: "Structured coaching, curation, and performance growth for live creators and talents.",
        },
        {
          title: "Live Streaming Operations",
          caption: "Day-to-day broadcast execution, scheduling, and audience growth across TikTok Live & more.",
        },
      ],
      nexCta: "Partner with NEX Media",
      nexVisitWeb: "Visit Official Website",
      expEyebrow: "PRIOR INDUSTRY EXPERIENCE",
      expTitle: "Business Development & Lead Content Monitoring",
      expDesc:
        "Prior to founding NEX MEDIA INDONESIA, I worked directly in business development and led content monitoring operations across multi-region live streaming applications. Operating from the platform side shaped a strong foundation in creator ecosystem strategy, content governance, and practical product execution in digital entertainment.",
      expPlatforms: ["Nonolive", "FuyaLive", "MamoLive"],
      systemsEyebrow: "CUSTOM BUSINESS SYSTEMS & ENTERPRISE SOFTWARE",
      systemsTitle: "Company Digitalization & Tailored Applications",
      systemsSubtitle:
        "Proven delivery transforming manual operations into fast, reliable, and accountable software systems.",
      systems: [
        {
          badge: "CLIENT SYSTEM · WELINDO SUKSES BERSAMA",
          title: "Point of Sale (POS) & Warehouse Inventory System",
          desc: "Engineered a dedicated POS and warehouse stock management application for Welindo Sukses Bersama, unifying daily sales checkout, inbound/outbound stock tracking, and real-time inventory control.",
          tags: ["Point of Sale (POS)", "Warehouse Stock", "Inventory Control"],
        },
        {
          badge: "COMPANY DIGITALIZATION · INTERNAL OPERATIONS",
          title: "HR, Digital Attendance & Automated Payroll System",
          desc: "Digitalized end-to-end internal company workflows from manual spreadsheets into a unified platform covering employee attendance tracking, automated payroll calculation, and administrative reporting.",
          tags: ["Payroll Automation", "Digital Attendance", "Workflow Digitalization"],
        },
      ],
      ctaEyebrow: "NEW VENTURES & PARTNERSHIPS",
      ctaTitle: "Open to Building a New Company Together from the Ground Up.",
      ctaDesc:
        "With proven hands-on experience founding and running NEX MEDIA INDONESIA and building enterprise software, I am open to discreet discussions with investors, capital partners, or strategic backers looking to build a new company in digital entertainment, talent management, or software.",
      ctaButtons: [
        { label: "New Venture / Investor Inquiry", topic: "investor" },
        { label: "Commission a System", topic: "custom" },
        { label: "Media / Business Partnership", topic: "collab" },
      ],
    },
    contact: {
      eyebrow: "CONTACT",
      title: "Get in Touch",
      subtitle:
        "Looking for custom software, a product partnership, or interested in building a company together? Choose a topic and send a message.",
      topicLabel: "Inquiry Topic",
      topics: [
        { id: "custom", label: "Custom App / Software" },
        { id: "collab", label: "Collaboration & Partnership" },
        { id: "investor", label: "New Venture / Investor" },
        { id: "support", label: "App Feedback / Support" },
        { id: "other", label: "Other" },
      ],
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@example.com",
      subject: "Subject",
      subjectPlaceholder: "Collaboration, feedback, or question",
      message: "Message",
      messagePlaceholder: "Tell us about your idea...",
      send: "Send Message",
      errRequired: "Please fill in all required fields.",
      errEmail: "Please enter a valid email address.",
      sentTitle: "Message validated (Preview Mode)",
      sentDesc:
        "Server persistence will be connected to Supabase in Phase 4. To reach Indra Dwiky Ekamay Putra directly, email",
      sendAnother: "Send another message",
      emailLabel: "EMAIL",
      locationLabel: "LOCATION",
      locationValue: "Indonesia",
    },
    products: {
      "nex-keyboard": {
        category: "Productivity",
        short:
          "A keyboard application designed to make everyday communication more flexible through translation and customizable communication styles.",
        full: "Nex Keyboard is an independent productivity application built by IDEP Studio to make everyday typing more adaptable, combining built-in translation with customizable communication styles in a clean, responsive Android keyboard.",
        features: [
          "Built-in Everyday Translation",
          "Customizable Communication Styles",
          "Clean, Responsive Typing Layout",
          "Lightweight On-Device Experience",
        ],
        highlights: [
          { title: "Flexible Translation", caption: "Switch languages smoothly while typing." },
          { title: "Style Presets", caption: "Adapt tone for casual or formal messages." },
          { title: "Clean Ergonomics", caption: "Designed for daily mobile comfort." },
        ],
      },
      nextube: {
        category: "Entertainment",
        short:
          "A modern video application focused on simplicity, compact design, and a comfortable viewing experience.",
        full: "Nextube is a modern Android video application in active development at IDEP Studio, crafted around visual simplicity, a compact interface footprint, and distraction-free viewing comfort.",
        features: [
          "Compact & Distraction-Free Interface",
          "Smooth Playback Controls",
          "Comfortable Dark Viewing Mode",
          "Focused Navigation Architecture",
        ],
        highlights: [
          { title: "Compact Design", caption: "Uncluttered layout built for clarity." },
          { title: "Viewing Comfort", caption: "Deep dark surface tuned for low light." },
          { title: "In Development", caption: "Actively refined at IDEP Studio." },
        ],
      },
    },
    categoryNames: {
      productivity: "Productivity",
      entertainment: "Entertainment",
      utilities: "Utilities",
      tools: "Tools",
      experimental: "Experimental",
      other: "Other",
    },
  },
} as const;
