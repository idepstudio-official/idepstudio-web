export type Language = "id" | "en";

export const OFFICIAL_EMAIL = "digital.idepstudio@gmail.com";

export const TRANSLATIONS = {
  id: {
    nav: {
      home: "Beranda",
      applications: "Aplikasi",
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
      subtitle: "Studio digital independen oleh Indra Dwiky Ekamay Putra.",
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
          title: "Investor & Co-Founding",
          desc: "Saat ini berjalan independen (belum berbadan hukum). Terbuka bagi investor atau partner yang ingin membangun perusahaan digital bersama.",
          cta: "Hubungi Founder",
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
        "IDEP Studio adalah studio digital independen yang berfokus membangun aplikasi bermanfaat, mengeksplorasi ide baru, dan menghadirkan pengalaman digital yang bermakna.",
      cta: "Hubungi Kami",
      journeyTitle: "Perjalanan & Fokus",
      journeyDesc:
        "Setiap proyek di IDEP Studio berawal dari ide sederhana yang dikembangkan melalui riset, desain, dan pengembangan berkelanjutan.",
      roles: ["Pengembang Aplikasi", "Kreator Produk Digital", "Eksplorasi Teknologi"],
      partnerEyebrow: "STATUS & PELUANG",
      partnerTitle: "Studio Independen yang Terbuka untuk Tumbuh Bersama",
      partnerDesc:
        "Saat ini IDEP Studio dikelola secara independen oleh Indra Dwiky Ekamay Putra dan belum berbentuk perusahaan berbadan hukum. Seluruh aplikasi resmi dikembangkan bertahap untuk dirilis melalui Google Play.",
      partnerNote:
        "Kami menerima pemesanan aplikasi & software untuk membantu pekerjaan sehari-hari, serta membuka peluang kerja sama, pendanaan (investor), maupun co-founder bagi siapa saja yang ingin membangun perusahaan digital jangka panjang bersama.",
      partnerCtas: [
        { label: "Pesan Aplikasi / Software", topic: "custom" },
        { label: "Ajukan Kerja Sama", topic: "collab" },
        { label: "Investor / Co-Founding", topic: "investor" },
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
        { id: "investor", label: "Investor & Co-Founding" },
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
        full: "Nex Keyboard adalah aplikasi produktivitas independen dari IDEP Studio untuk memudahkan pengetikan harian—menggabungkan terjemahan bawaan dengan pilihan gaya komunikasi dalam tampilan keyboard Android yang ringkas.",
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
        full: "Nextube adalah aplikasi video Android yang sedang dikembangkan di IDEP Studio—dirancang dengan fokus pada kesederhanaan visual, ukuran antarmuka yang ringkas, dan kenyamanan menonton tanpa gangguan.",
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
      subtitle: "An independent digital studio by Indra Dwiky Ekamay Putra.",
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
          title: "Investor & Co-Founding",
          desc: "Currently founder-led and independent (not yet incorporated). Open to investors and co-founders ready to build a company together.",
          cta: "Connect with Founder",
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
        "IDEP Studio is an independent digital studio focused on creating useful applications, exploring new ideas, and building meaningful digital experiences.",
      cta: "Get in Touch",
      journeyTitle: "Journey & Focus",
      journeyDesc:
        "Every project at IDEP Studio begins with a simple idea and grows through research, design, and continuous development.",
      roles: ["Developer", "Digital Creator", "Tech Enthusiast"],
      partnerEyebrow: "STATUS & OPPORTUNITIES",
      partnerTitle: "Independent Studio, Open to Grow Together",
      partnerDesc:
        "IDEP Studio is currently run independently by Indra Dwiky Ekamay Putra and is not yet incorporated as a registered company. Official applications are developed and released gradually on Google Play.",
      partnerNote:
        "We accept custom app and software commissions to help simplify real-world work, and welcome partnerships, investors, and co-founders interested in building a long-term digital company together.",
      partnerCtas: [
        { label: "Commission an App / Software", topic: "custom" },
        { label: "Propose a Collaboration", topic: "collab" },
        { label: "Investor / Co-Founding", topic: "investor" },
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
        { id: "investor", label: "Investor & Co-Founding" },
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
        full: "Nex Keyboard is an independent productivity application built by IDEP Studio to make everyday typing more adaptable—combining built-in translation with customizable communication styles in a clean, responsive Android keyboard.",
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
        full: "Nextube is a modern Android video application in active development at IDEP Studio—crafted around visual simplicity, a compact interface footprint, and distraction-free viewing comfort.",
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
