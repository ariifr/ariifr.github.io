/**
 * Structured bilingual (EN / ID) resume data for Arif Rahman, S.T.
 * All facts, dates, institutions, certifications, and deliverables are sourced
 * directly from CV ARIF RAHMAN.docx.
 */

window.RESUME_DATA = {
  profile: {
    name: "Arif Rahman",
    fullName: "Arif Rahman, S.T.",
    monogram: "AR",
    email: "work@arifr.id",
    website: "https://arifr.id",
    resumeUrl: "https://arifr.id/resume",
    linkedin: "https://linkedin.com/in/reevrm",
    avatarPath: "assets/profile.png",
    cvPdfPath: "assets/resume.pdf",
    timezone: "Asia/Jakarta",
    role: {
      en: "Mining & HSE Engineer",
      id: "Mining & HSE Engineer"
    },
    location: {
      en: "Lima Puluh Kota, West Sumatra, Indonesia",
      id: "Lima Puluh Kota, Sumatera Barat, Indonesia"
    },
    status: {
      en: "Open to Mining & HSE Roles",
      id: "Terbuka untuk Peran Mining & HSE"
    },
    hero: {
      headlineLead: {
        en: "I’m Arif Rahman.",
        id: "Saya Arif Rahman."
      },
      headlineMuted: {
        en: "Mining Engineering graduate with Ahli K3 Umum training & operations experience.",
        id: "Lulusan Teknik Pertambangan dengan pelatihan Ahli K3 Umum & pengalaman operasional."
      },
      summary: {
        en: "Mining Engineering graduate (S1 Universitas Sriwijaya & D3 Politeknik Akamigas Palembang) with Ahli K3 Umum training, technical report consulting experience, and active warehouse operations discipline.",
        id: "Lulusan Teknik Pertambangan (S1 Universitas Sriwijaya & D3 Politeknik Akamigas Palembang) dengan pelatihan Ahli K3 Umum, pengalaman konsultan penyusunan laporan tambang, serta ketelitian operasional gudang aktif."
      },
      ctaPrimary: { en: "Check work", id: "Lihat studi" },
      ctaSecondary: { en: "Let’s Connect", id: "Hubungi saya" },
      marqueeKeywords: {
        en: [
          "Mine Planning",
          "Ahli K3 Umum",
          "Haul Road Study",
          "Reclamation Plan",
          "FIFO & WMS Control"
        ],
        id: [
          "Perencanaan Tambang",
          "Ahli K3 Umum",
          "Evaluasi Jalan Angkut",
          "Rencana Reklamasi",
          "Kontrol FIFO & WMS"
        ]
      }
    },
    about: {
      bio: {
        en: "I am a Mining Engineering graduate (Universitas Sriwijaya, GPA 3.10; Politeknik Akamigas Palembang, GPA 3.66) focused on Mining Engineering and Health, Safety & Environment (HSE). My background spans freelance technical mining documentation from exploration to post-mining plans, haul road and reclamation field studies, Ahli K3 Umum training by Kemnaker RI, and structured FIFO/FEFO warehouse control.",
        id: "Saya lulusan Sarjana Teknik Pertambangan Universitas Sriwijaya (IPK 3.10) dan D3 Teknik Pertambangan Batubara Politeknik Akamigas Palembang (IPK 3.66) dengan minat utama di bidang Mining Engineer dan Health, Safety & Environment (HSE). Pengalaman saya mencakup penulisan dokumen konsultasi pertambangan, studi lapangan jalan angkut dan reklamasi, pelatihan Ahli K3 Umum Kemnaker RI, serta pengelolaan stok FIFO/FEFO berbasis WMS."
      },
      facts: {
        en: [
          { label: "Education", value: "S1 & D3 Mining Engineering" },
          { label: "OHS Credential", value: "Ahli K3 Umum (Kemnaker RI)" },
          { label: "English", value: "TOEFL Score 560" }
        ],
        id: [
          { label: "Pendidikan", value: "S1 & D3 Teknik Pertambangan" },
          { label: "Sertifikasi K3", value: "Ahli K3 Umum (Kemnaker RI)" },
          { label: "Bahasa Inggris", value: "Skor TOEFL 560" }
        ]
      }
    }
  },

  nav: [
    { id: "hero", label: { en: "Home", id: "Beranda" } },
    { id: "work", label: { en: "Work", id: "Studi & Proyek" } },
    { id: "work-history", label: { en: "Work History", id: "Riwayat & Skill" } },
    { id: "certifications", label: { en: "Certifications", id: "Sertifikasi" } },
    { id: "about", label: { en: "Who I am", id: "Tentang Saya" } }
  ],

  ui: {
    skipToMain: { en: "Skip to main content", id: "Langsung ke konten utama" },
    allWork: { en: "All Projects", id: "Semua Studi" },
    featuredWork: { en: "Featured Only", id: "Unggulan Saja" },
    viewAllWork: { en: "View all projects", id: "Lihat semua studi" },
    backToFeatured: { en: "Show featured studies", id: "Tampilkan studi unggulan" },
    workTitle: { en: "Work", id: "Studi & Proyek" },
    workSubtitle: {
      en: "Real engineering field studies, technical reporting deliverables, and warehouse control practices from my CV.",
      id: "Studi lapangan teknik pertambangan, penyusunan laporan teknis, dan praktik kontrol operasional nyata dari CV."
    },
    timelineHeading: { en: "Timeline (2012 – Now)", id: "Garis Waktu (2012 – Sekarang)" },
    timelineHint: {
      en: "Hover or tap any bar or milestone pin to inspect dates and scope.",
      id: "Arahkan kursor atau ketuk bar dan pin untuk melihat detail periode."
    },
    workHistoryTitle: { en: "Work History", id: "Riwayat Karir & Pendidikan" },
    skillsHeading: { en: "Skills & Competencies", id: "Keahlian & Kompetensi" },
    certificationsTitle: { en: "Certifications & Highlights", id: "Sertifikasi & Sorotan" },
    copyEmail: { en: "Copy Email", id: "Salin Email" },
    emailCopied: { en: "Copied!", id: "Tersalin!" },
    downloadCv: { en: "Download CV", id: "Unduh CV" },
    checkingCv: { en: "Checking CV file...", id: "Memeriksa file CV..." },
    copyError: {
      en: "Clipboard unavailable. Copy manually: ",
      id: "Salin otomatis diblokir browser. Salin manual: "
    },
    printError: {
      en: "Could not open print dialog. Press Ctrl+P (or Cmd+P) to save PDF.",
      id: "Dialog cetak gagal dibuka. Tekan Ctrl+P (atau Cmd+P) untuk menyimpan PDF."
    },
    printCvNote: {
      en: "Opening clean ATS print / PDF view (private phone omitted).",
      id: "Membuka tampilan cetak / simpan PDF bersih (tanpa nomor telepon pribadi)."
    },
    pauseRibbon: { en: "Pause marquee", id: "Jeda teks berjalan" },
    playRibbon: { en: "Play marquee", id: "Putar teks berjalan" },
    closeModal: { en: "Close details", id: "Tutup detail" },
    viewDetails: { en: "Inspect details", id: "Lihat detail" },
    photoPlaceholderHint: {
      en: "Photo slot ready: drop assets/profile.png",
      id: "Slot foto siap: simpan di assets/profile.png"
    },
    legend: {
      experience: { en: "Experience", id: "Pengalaman Kerja" },
      education: { en: "Education & K3", id: "Pendidikan & K3" },
      practice: { en: "Tools & Practice", id: "Praktik & Tools" },
      milestone: { en: "Internship / Training", id: "Magang / Pelatihan" }
    },
    filters: [
      { key: "all", label: { en: "All", id: "Semua" } },
      { key: "experience", label: { en: "Experience", id: "Pengalaman" } },
      { key: "education", label: { en: "Education", id: "Pendidikan" } },
      { key: "training", label: { en: "Internships & K3", id: "Magang & K3" } },
      { key: "organization", label: { en: "Organization", id: "Organisasi" } }
    ],
    emptyHistory: {
      en: "No records match the selected category filter. Reset the filter to view all entries.",
      id: "Tidak ada riwayat pada filter ini. Pilih Semua untuk menampilkan seluruh catatan."
    },
    resetFilter: { en: "Show all entries", id: "Tampilkan semua" },
    modalLabels: {
      company: { en: "Organization", id: "Instansi / Perusahaan" },
      period: { en: "Period", id: "Periode" },
      location: { en: "Location", id: "Lokasi" },
      scope: { en: "Key Deliverables & Scope", id: "Ruang Lingkup & Kontribusi" },
      tools: { en: "Methods & Tools", id: "Metode & Perangkat" }
    }
  },

  projects: [
    {
      id: "reclamation-equipment",
      featured: true,
      coverType: "contours",
      category: { en: "Mining Engineering", id: "Teknik Pertambangan" },
      title: {
        en: "Reclamation Mechanical Equipment Plan",
        id: "Kajian Perencanaan Alat Mekanis Reklamasi"
      },
      summary: {
        en: "Field engineering study assessing mechanical equipment planning for 2019 mine reclamation operations at PT Abadi Ogan Cemerlang.",
        id: "Kajian teknis lapangan terkait perencanaan kebutuhan dan pola kerja alat mekanis pada kegiatan reklamasi tahun 2019 di PT Abadi Ogan Cemerlang."
      },
      company: "PT Abadi Ogan Cemerlang",
      period: { en: "May 2019 – Jul 2019", id: "7 Mei 2019 – 9 Juli 2019" },
      location: "Kabupaten Ogan Komering Ulu, South Sumatra",
      deliverables: {
        en: [
          "Evaluated mechanical equipment planning requirements for the 2019 reclamation program.",
          "Observed active post-extraction earthmoving and land-shaping workflows on site.",
          "Compiled engineering assessment supporting S1 Mining Engineering fieldwork requirements."
        ],
        id: [
          "Mengkaji perencanaan kebutuhan alat mekanis pada kegiatan reklamasi tambang tahun 2019.",
          "Mengobservasi langsung alur kerja pemindahan tanah dan penataan lahan pasca penambangan.",
          "Menyusun kajian teknis lapangan sebagai bagian dari studi S1 Teknik Pertambangan."
        ]
      },
      tools: ["Mine Reclamation Planning", "Mechanical Fleet Assessment", "Field Observation"]
    },
    {
      id: "haul-road-geometry",
      featured: true,
      coverType: "halftone",
      category: { en: "Mine Operations", id: "Operasi Tambang" },
      title: {
        en: "Haul Road Geometry Evaluation (HD 465-7)",
        id: "Evaluasi Geometri Jalan Angkut Komatsu HD 465-7"
      },
      summary: {
        en: "Evaluated overburden haul road geometry from front loading to disposal area to reduce Komatsu HD 465-7 cycle travel time at Pit 3 Timur.",
        id: "Evaluasi geometri jalan angkut overburden dari front loading menuju disposal area untuk mengurangi waktu tempuh Komatsu HD 465-7 di Pit 3 Timur."
      },
      company: "PT Sumber Mitra Jaya",
      period: { en: "Mar 2015 – Apr 2015", id: "25 Maret 2015 – 30 April 2015" },
      location: "Pit 3 Timur, Banko Barat, Tanjung Enim, South Sumatra",
      deliverables: {
        en: [
          "Measured and evaluated haul road geometry between active front loading and overburden disposal.",
          "Focused on minimizing travel time bottlenecks for Komatsu HD 465-7 haul trucks.",
          "Documented geometric findings and haulage safety observations for Coal Mining Diploma completion."
        ],
        id: [
          "Mengukur dan mengevaluasi geometri jalan angkut antara front loading aktif menuju area disposal overburden.",
          "Berfokus pada pengurangan waktu tempuh alat angkut Komatsu HD 465-7.",
          "Mendokumentasikan temuan geometri dan keselamatan jalan angkut untuk studi D3 Pertambangan Batubara."
        ]
      },
      tools: ["Haul Road Geometry", "Komatsu HD 465-7 Ops", "Cycle Time Study", "AutoCAD"]
    },
    {
      id: "mining-consulting-reports",
      featured: true,
      coverType: "radial",
      category: { en: "Technical Consulting", id: "Konsultan Teknis" },
      title: {
        en: "Mining Technical Reporting Suite",
        id: "Penyusunan Dokumen Teknis Pertambangan"
      },
      summary: {
        en: "Co-authored exploration, feasibility, reclamation, and post-mining planning reports within a university faculty consulting team.",
        id: "Tim penulis proyek konsultasi pertambangan dosen untuk dokumen Eksplorasi, Studi Kelayakan, Reklamasi, hingga Rencana Pasca Tambang."
      },
      company: "Freelance Mining Consultant (Faculty Project Team)",
      period: { en: "2016 – 2019", id: "2016 – 2019" },
      location: "Palembang, South Sumatra",
      deliverables: {
        en: [
          "Exploration Reports (Laporan Eksplorasi): technical compilation and structured documentation.",
          "Mining Feasibility Studies (Laporan Studi Kelayakan Tambang): supporting operational and technical sections.",
          "Reclamation Plans (Rencana Reklamasi) and Post-Mining Plans (Rencana Pasca Tambang) formatted for regulatory review."
        ],
        id: [
          "Menyusun bagian teknis Laporan Eksplorasi secara terstruktur.",
          "Membantu penyusunan Laporan Studi Kelayakan Tambang.",
          "Menyusun dokumen Rencana Reklamasi dan Rencana Pasca Tambang bersama tim proyek dosen."
        ]
      },
      tools: ["Microsoft Office", "Basic Minescape", "Basic AutoCAD", "Regulatory Reporting"]
    },
    {
      id: "airlines-store-wms",
      featured: true,
      coverType: "rings",
      category: { en: "Warehouse Ops", id: "Operasional Gudang" },
      title: {
        en: "Airlines Store FIFO/FEFO & WMS Control",
        id: "Kontrol Stok FIFO/FEFO & WMS Airlines Store"
      },
      summary: {
        en: "Airline cargo receiving verification, Airway Bill reconciliation, monthly stock opname, FIFO/FEFO racking, and real-time WMS entry.",
        id: "Penerimaan barang maskapai, pencocokan Airway Bill, stock opname bulanan, penataan rak FIFO/FEFO, dan input WMS/Excel secara real-time."
      },
      company: "PT Purantara Mitra Angkasa Dua",
      period: { en: "2025 – Present", id: "2025 – Sekarang" },
      location: "Indonesia",
      deliverables: {
        en: [
          "Receiving & Inspection: verify physical cargo counts and item quality against shipment documents and Airway Bills.",
          "Stock Opname: execute periodic monthly physical inventory audits to align system records with warehouse stock.",
          "FIFO/FEFO Warehousing: organize rack placement to optimize space utilization, traceability, and access safety.",
          "Real-time Data Input: log inbound and outbound inventory movements accurately in WMS and Excel."
        ],
        id: [
          "Receiving & Pemeriksaan: mencocokkan jumlah fisik dan kualitas barang maskapai dengan dokumen shipment dan Airway Bill.",
          "Stock Opname: audit fisik periodik setiap bulan untuk menjaga akurasi stok sistem dan gudang.",
          "Tata Letak FIFO/FEFO: menyusun rak penyimpanan agar ruang optimal dan akses barang tertib.",
          "Dokumentasi Real-time: menginput transaksi barang masuk dan keluar secara akurat di WMS dan Excel."
        ]
      },
      tools: ["WMS", "Microsoft Excel", "FIFO / FEFO", "Stock Opname", "AWB Verification"]
    },
    {
      id: "danau-mashitam-pkl",
      featured: false,
      coverType: "halfrings",
      category: { en: "Field Practice", id: "Praktik Lapangan" },
      title: {
        en: "Surface Mining Operations Observation",
        id: "Observasi Aktivitas Penambangan (PKL)"
      },
      summary: {
        en: "Industrial field practice observing active mining workflows, equipment sequences, and site procedures at PT Danau Mashitam.",
        id: "Praktik Kerja Lapangan melakukan observasi langsung aktivitas operasional penambangan di PT Danau Mashitam."
      },
      company: "PT Danau Mashitam",
      period: { en: "Aug 2014 – Sep 2014", id: "15 Agustus 2014 – 15 September 2014" },
      location: "South Sumatra",
      deliverables: {
        en: [
          "Observed day-to-day open-pit mining workflows and operational safety procedures.",
          "Documented production stages as part of foundational Coal Mining Diploma fieldwork."
        ],
        id: [
          "Mengobservasi aktivitas operasional penambangan harian dan prosedur kerja lapangan.",
          "Mendokumentasikan tahapan operasi tambang sebagai dasar praktik D3 Teknik Pertambangan Batubara."
        ]
      },
      tools: ["Mining Field Observation", "Site Safety Awareness"]
    }
  ],

  /**
   * Gantt Timeline entries spanning 2012.0 to current year (2026.92).
   * Tracks:
   * - track 0: Experience (black/charcoal)
   * - track 1: Education (indigo)
   * - track 2: Tools & Practice (electric blue)
   * Milestones: Short internships & K3 trainings plotted cleanly with interactive markers.
   */
  gantt: {
    startYear: 2012,
    endYear: 2026.95,
    bars: [
      {
        id: "g-konsultan",
        track: "experience",
        row: 0,
        start: 2016.0,
        end: 2019.9,
        shortLabel: { en: "Mining Consultant", id: "Konsultan Tambang" },
        period: "2016 – 2019",
        title: { en: "Freelance Mining Consultant", id: "Konsultan Pertambangan (Freelance)" },
        detail: {
          en: "Faculty consulting team writer for Exploration, Feasibility, Reclamation & Post-Mining reports.",
          id: "Tim penulis proyek dosen untuk Laporan Eksplorasi, Studi Kelayakan, Reklamasi & Pasca Tambang."
        }
      },
      {
        id: "g-airlines",
        track: "experience",
        row: 0,
        start: 2025.0,
        end: 2026.95,
        shortLabel: { en: "Airlines Store", id: "Airlines Store" },
        period: { en: "2025 – Now", id: "2025 – Sekarang" },
        title: { en: "Airlines Store, PT Purantara Mitra Angkasa Dua", id: "Airlines Store, PT Purantara Mitra Angkasa Dua" },
        detail: {
          en: "Receiving & AWB verification, monthly stock opname, FIFO/FEFO warehousing, and real-time WMS/Excel entry.",
          id: "Receiving & cek AWB, stock opname bulanan, penataan FIFO/FEFO, dan input data WMS/Excel."
        }
      },
      {
        id: "g-d3",
        track: "education",
        row: 1,
        start: 2012.67,
        end: 2015.65,
        shortLabel: { en: "D3 Akamigas", id: "D3 Akamigas" },
        period: { en: "Sep 2012 – Aug 2015", id: "Sep 2012 – Agu 2015" },
        title: { en: "Politeknik Akamigas Palembang (GPA 3.66)", id: "Politeknik Akamigas Palembang (IPK 3.66)" },
        detail: {
          en: "Diploma in Coal Mining Engineering, GPA 3.66 / 4.00.",
          id: "D3 Teknik Pertambangan Batubara, IPK 3.66 / 4.00."
        }
      },
      {
        id: "g-s1",
        track: "education",
        row: 1,
        start: 2016.58,
        end: 2020.8,
        shortLabel: { en: "S1 Unsri", id: "S1 Unsri" },
        period: { en: "Aug 2016 – Oct 2020", id: "Agu 2016 – Okt 2020" },
        title: { en: "Universitas Sriwijaya (GPA 3.10)", id: "Universitas Sriwijaya (IPK 3.10)" },
        detail: {
          en: "Sarjana Teknik Pertambangan (Bachelor of Mining Engineering), GPA 3.10 / 4.00.",
          id: "Sarjana Teknik Pertambangan, IPK 3.10 / 4.00."
        }
      },
      {
        id: "g-k3",
        track: "education",
        row: 1,
        start: 2022.4,
        end: 2023.65,
        shortLabel: { en: "K3 Umum", id: "K3 Umum" },
        period: { en: "Oct – Nov 2022", id: "20 Okt – 3 Nov 2022" },
        title: { en: "Ahli K3 Umum Training (Kemnaker RI)", id: "Pelatihan Ahli K3 Umum (Kemnaker RI)" },
        detail: {
          en: "14-day General Occupational Health & Safety (K3 Umum) certification training.",
          id: "Pelatihan intensif 14 hari sertifikasi Ahli Keselamatan dan Kesehatan Kerja (K3) Umum."
        }
      },
      {
        id: "g-cad",
        track: "practice",
        row: 2,
        start: 2014.0,
        end: 2026.95,
        shortLabel: { en: "AutoCAD & Minescape", id: "AutoCAD & Minescape" },
        period: { en: "2014 – Now", id: "2014 – Sekarang" },
        title: { en: "Mining Software & Technical Drafting", id: "Aplikasi Tambang & CAD" },
        detail: {
          en: "Basic AutoCAD, Basic Minescape, and engineering report graphics.",
          id: "Pengoperasian Basic AutoCAD, Basic Minescape, dan olah grafis teknis."
        }
      },
      {
        id: "g-office",
        track: "practice",
        row: 3,
        start: 2012.2,
        end: 2026.95,
        shortLabel: { en: "Office, Excel & WMS", id: "Office, Excel & WMS" },
        period: { en: "2012 – Now", id: "2012 – Sekarang" },
        title: { en: "Data Documentation, Excel & WMS", id: "Dokumentasi Data, Excel & WMS" },
        detail: {
          en: "Microsoft Office suite, technical reporting, Photoshop, and active WMS inventory workflows.",
          id: "Microsoft Office, penyusunan laporan teknis, Photoshop, serta operasional sistem WMS."
        }
      }
    ],
    milestones: [
      {
        id: "m-kazemaru",
        year: 2013.78,
        shortLabel: "Kazemaru",
        title: { en: "Kazemaru & Underground Safety", id: "Pelatihan Kazemaru & Tambang Bawah Tanah" },
        period: { en: "8 – 11 Oct 2013", id: "8 – 11 Okt 2013" },
        detail: { en: "MMR & Pusdiklat Minerba underground coal ventilation and safety.", id: "Sistem ventilasi dan keselamatan tambang batubara bawah tanah (MMR & Minerba)." }
      },
      {
        id: "m-mashitam",
        year: 2014.65,
        shortLabel: "PKL 2014",
        title: { en: "Internship: PT Danau Mashitam", id: "Magang: PT Danau Mashitam" },
        period: { en: "Aug – Sep 2014", id: "Agu – Sep 2014" },
        detail: { en: "Fieldwork observing active mining operations.", id: "Praktik Kerja Lapangan observasi aktivitas penambangan." }
      },
      {
        id: "m-smj",
        year: 2015.28,
        shortLabel: "SMJ 2015",
        title: { en: "Internship: PT Sumber Mitra Jaya", id: "Magang: PT Sumber Mitra Jaya" },
        period: { en: "Mar – Apr 2015", id: "Mar – Apr 2015" },
        detail: { en: "Haul road geometry evaluation for Komatsu HD 465-7.", id: "Evaluasi geometri jalan angkut overburden Komatsu HD 465-7." }
      },
      {
        id: "m-aoc",
        year: 2019.44,
        shortLabel: "AOC 2019",
        title: { en: "Internship: PT Abadi Ogan Cemerlang", id: "Magang: PT Abadi Ogan Cemerlang" },
        period: { en: "May – Jul 2019", id: "Mei – Jul 2019" },
        detail: { en: "Mechanical equipment planning study for mine reclamation.", id: "Kajian perencanaan alat mekanis pada kegiatan reklamasi." }
      }
    ]
  },

  historyEntries: [
    {
      id: "h-airlines",
      category: "experience",
      badge: { en: "Experience", id: "Pengalaman Kerja" },
      dotColor: "experience",
      title: { en: "Airlines Store, PT Purantara Mitra Angkasa Dua", id: "Airlines Store, PT Purantara Mitra Angkasa Dua" },
      period: { en: "2025 – Present", id: "2025 – Sekarang" },
      summary: {
        en: "Airline cargo receiving and quality inspection against shipment docs & Airway Bills; periodic monthly stock opname; FIFO/FEFO warehouse racking; real-time inbound/outbound tracking in WMS and Excel.",
        id: "Penerimaan dan pemeriksaan kualitas barang maskapai sesuai dokumen shipment & Airway Bill; stock opname periodik bulanan; penataan rak sistem FIFO/FEFO; serta input data real-time di WMS dan Excel."
      }
    },
    {
      id: "h-k3",
      category: "training",
      badge: { en: "K3 Training", id: "Pelatihan K3" },
      dotColor: "education",
      title: { en: "Pelatihan Ahli K3 Umum, Kementerian Ketenagakerjaan RI", id: "Pelatihan Ahli K3 Umum, Kementerian Ketenagakerjaan RI" },
      period: { en: "20 Oct – 3 Nov 2022", id: "20 Oktober – 3 November 2022" },
      summary: {
        en: "Completed 14-day intensive General Occupational Health and Safety Specialist (Ahli K3 Umum) certification training.",
        id: "Pelatihan selama 14 hari untuk memperoleh kompetensi dan sertifikat Ahli Keselamatan dan Kesehatan Kerja (K3) Umum."
      }
    },
    {
      id: "h-unsri",
      category: "education",
      badge: { en: "Education", id: "Pendidikan" },
      dotColor: "education",
      title: { en: "Universitas Sriwijaya, Mining Engineering (S1)", id: "Universitas Sriwijaya, Teknik Pertambangan (S1)" },
      period: { en: "Aug 2016 – Oct 2020", id: "Agustus 2016 – Oktober 2020" },
      summary: {
        en: "Sarjana Teknik (S.T.) in Mining Engineering with GPA 3.10 / 4.00.",
        id: "Sarjana Teknik Pertambangan dengan IPK 3.10 / 4.00."
      }
    },
    {
      id: "h-aoc",
      category: "training",
      badge: { en: "Internship", id: "Magang" },
      dotColor: "practice",
      title: { en: "PT Abadi Ogan Cemerlang (Reclamation Study)", id: "PT Abadi Ogan Cemerlang (Kajian Reklamasi)" },
      period: { en: "7 May – 9 Jul 2019", id: "7 Mei 2019 – 9 Juli 2019" },
      summary: {
        en: "Mechanical Equipment Planning Study for 2019 Reclamation Activities in Ogan Komering Ulu, South Sumatra.",
        id: "Kajian Perencanaan Alat Mekanis pada Kegiatan Reklamasi Tahun 2019 di Kabupaten Ogan Komering Ulu, Sumatera Selatan."
      }
    },
    {
      id: "h-konsultan",
      category: "experience",
      badge: { en: "Experience", id: "Pengalaman Kerja" },
      dotColor: "experience",
      title: { en: "Freelance Mining Consultant (Faculty Project Team)", id: "Konsultan Pertambangan (Tim Penulis Proyek Dosen)" },
      period: { en: "2016 – 2019", id: "2016 – 2019" },
      summary: {
        en: "Co-authored mining consultancy deliverables including Exploration Reports, Mining Feasibility Studies, Reclamation Plans, and Post-Mining Plans.",
        id: "Terlibat sebagai tim penulis dalam pengerjaan proyek dosen untuk penyusunan Laporan Eksplorasi, Studi Kelayakan Tambang, Rencana Reklamasi, dan Rencana Pasca Tambang."
      }
    },
    {
      id: "h-akamigas",
      category: "education",
      badge: { en: "Education", id: "Pendidikan" },
      dotColor: "education",
      title: { en: "Politeknik Akamigas Palembang, Coal Mining Engineering (D3)", id: "Politeknik Akamigas Palembang, Teknik Pertambangan Batubara (D3)" },
      period: { en: "Sep 2012 – Aug 2015", id: "September 2012 – Agustus 2015" },
      summary: {
        en: "Associate Degree in Coal Mining Engineering with GPA 3.66 / 4.00.",
        id: "Lulusan Teknik Pertambangan Batubara dengan IPK 3.66 / 4.00."
      }
    },
    {
      id: "h-smj",
      category: "training",
      badge: { en: "Internship", id: "Magang" },
      dotColor: "practice",
      title: { en: "PT Sumber Mitra Jaya (Haul Road Evaluation)", id: "PT Sumber Mitra Jaya (Geometri Jalan Angkut)" },
      period: { en: "25 Mar – 30 Apr 2015", id: "25 Maret 2015 – 30 April 2015" },
      summary: {
        en: "Evaluated overburden haul road geometry from front loading to disposal to reduce Komatsu HD 465-7 travel time at Pit 3 Timur, Banko Barat, Tanjung Enim.",
        id: "Evaluasi Geometri Jalan Angkut dalam Pengangkutan Overburden untuk mengurangi waktu tempuh Komatsu HD 465-7 di Pit 3 Timur, Banko Barat, Tanjung Enim."
      }
    },
    {
      id: "h-bem-litbang",
      category: "organization",
      badge: { en: "Organization", id: "Organisasi" },
      dotColor: "practice",
      title: { en: "BEM Politeknik Akamigas Palembang, R&D Dept. (LitBang)", id: "BEM Politeknik Akamigas Palembang, Dept. LitBang" },
      period: { en: "Feb 2014 – Feb 2015", id: "Februari 2014 – Februari 2015" },
      summary: {
        en: "Formulated and designed academic and technical programs to improve student knowledge across Politeknik Akamigas Palembang.",
        id: "Merumuskan dan merancang kegiatan yang dapat meningkatkan pengetahuan mahasiswa Politeknik Akamigas Palembang."
      }
    },
    {
      id: "h-mashitam",
      category: "training",
      badge: { en: "Internship", id: "Magang" },
      dotColor: "practice",
      title: { en: "PT Danau Mashitam (Fieldwork Practice)", id: "PT Danau Mashitam (Praktik Kerja Lapangan)" },
      period: { en: "15 Aug – 15 Sep 2014", id: "15 Agustus 2014 – 15 September 2014" },
      summary: {
        en: "Conducted industrial fieldwork observing active mining site operations.",
        id: "Praktik Kerja Lapangan melakukan observasi aktivitas penambangan di PT Danau Mashitam."
      }
    },
    {
      id: "h-bem-kominfo",
      category: "organization",
      badge: { en: "Organization", id: "Organisasi" },
      dotColor: "practice",
      title: { en: "BEM Politeknik Akamigas Palembang, Kominfo Dept.", id: "BEM Politeknik Akamigas Palembang, Dept. Kominfo" },
      period: { en: "Feb 2013 – Feb 2014", id: "Februari 2013 – Februari 2014" },
      summary: {
        en: "Managed event documentation and public communications for student executive board initiatives.",
        id: "Melakukan dokumentasi dan publikasi kegiatan kerja BEM Politeknik Akamigas Palembang."
      }
    },
    {
      id: "h-kazemaru",
      category: "training",
      badge: { en: "Safety Training", id: "Pelatihan Tambang" },
      dotColor: "education",
      title: { en: "Kazemaru & Underground Coal Mine Safety, MMR & Pusdiklat Minerba", id: "Pelatihan Kazemaru & Keselamatan Tambang Bawah Tanah, MMR & Minerba" },
      period: { en: "8 – 11 Oct 2013", id: "8 Oktober – 11 Oktober 2013" },
      summary: {
        en: "Studied underground ventilation systems and underground coal mine safety protocols with Mitsui Matsushima Resources and Pusdiklat Minerba.",
        id: "Mempelajari sistem ventilasi dan keselamatan pada tambang batubara bawah tanah bersama Mitsui Matsushima Resources (MMR) dan Pusdiklat Minerba."
      }
    },
    {
      id: "h-sman1",
      category: "education",
      badge: { en: "Education", id: "Pendidikan" },
      dotColor: "education",
      title: { en: "SMAN 1 Kota Payakumbuh, Acceleration Class", id: "SMAN 1 Kota Payakumbuh, Kelas Akselerasi" },
      period: { en: "Aug 2010 – May 2012", id: "Agustus 2010 – Mei 2012" },
      summary: {
        en: "Completed accelerated 2-year senior high school program.",
        id: "Menyelesaikan pendidikan menengah atas melalui program Kelas Akselerasi."
      }
    }
  ],

  skills: [
    {
      group: { en: "Mining & CAD", id: "Tambang & CAD" },
      items: [
        "Basic Minescape",
        "Basic AutoCAD",
        "Reclamation Planning",
        "Haul Road Evaluation",
        "Exploration Reporting",
        "Feasibility & Post-Mining Docs"
      ]
    },
    {
      group: { en: "HSE & Safety", id: "HSE & Keselamatan" },
      items: [
        "Ahli K3 Umum (Kemnaker RI)",
        "Underground Coal Safety",
        "Mine Ventilation (Kazemaru)",
        "Quality & Receiving Inspection"
      ]
    },
    {
      group: { en: "Operations", id: "Operasional" },
      items: [
        "Warehouse Management System (WMS)",
        "FIFO & FEFO Layout",
        "Monthly Stock Opname",
        "Airway Bill Verification"
      ]
    },
    {
      group: { en: "Software", id: "Perangkat Lunak" },
      items: [
        "Microsoft Office",
        "Microsoft Excel",
        "Adobe Photoshop"
      ]
    },
    {
      group: { en: "Languages & Soft", id: "Bahasa & Soft Skill" },
      items: [
        "English (TOEFL 560)",
        "Bahasa Indonesia (Native)",
        "Teamwork",
        "Time Management",
        "Adaptability",
        "Critical Thinking"
      ]
    }
  ],

  certifications: [
    {
      id: "cert-k3",
      tag: { en: "OHS Certification", id: "Sertifikasi K3" },
      headline: {
        en: "General Occupational Health & Safety (Ahli K3 Umum)",
        id: "Pelatihan Ahli K3 Umum, Kementerian Ketenagakerjaan RI"
      },
      body: {
        en: "Completed a 14-day training program organized by the Ministry of Manpower of the Republic of Indonesia (20 October – 3 November 2022) to obtain the General Occupational Health & Safety Specialist (Ahli K3 Umum) certificate.",
        id: "Mengikuti pelatihan selama 14 hari dari Kementerian Ketenagakerjaan RI (20 Oktober – 3 November 2022) yang bertujuan untuk mendapatkan sertifikat Ahli Keselamatan dan Kesehatan Kerja (K3) Umum."
      },
      issuer: "Kementerian Ketenagakerjaan RI",
      meta: { en: "20 Oct – 3 Nov 2022 (14 Days)", id: "20 Okt – 3 Nov 2022 (14 Hari)" },
      badgeText: "K3"
    },
    {
      id: "cert-kazemaru",
      tag: { en: "Mine Safety", id: "Keselamatan Tambang" },
      headline: {
        en: "Kazemaru & Underground Coal Mine Safety",
        id: "Pelatihan Kazemaru & Keselamatan Tambang Bawah Tanah"
      },
      body: {
        en: "Trained with Mitsui Matsushima Resources (MMR) and Pusdiklat Minerba (8 – 11 October 2013) on underground coal mine ventilation principles and underground hazard-control safety systems.",
        id: "Mengikuti pelatihan bersama Mitsui Matsushima Resources (MMR) dan Pusat Pendidikan dan Pelatihan Mineral dan Batubara (8 – 11 Oktober 2013) mengenai sistem ventilasi dan keselamatan tambang batubara bawah tanah."
      },
      issuer: "MMR & Pusdiklat Minerba",
      meta: { en: "8 – 11 Oct 2013", id: "8 – 11 Okt 2013" },
      badgeText: "UG"
    },
    {
      id: "cert-toefl",
      tag: { en: "Language", id: "Bahasa Asing" },
      headline: {
        en: "English Proficiency: TOEFL Score 560",
        id: "Kemampuan Bahasa Inggris: Skor TOEFL 560"
      },
      body: {
        en: "Verified English proficiency (TOEFL 560), supporting international technical manuals, safety standards, Airway Bill logistics documentation, and cross-team engineering communication.",
        id: "Penguasaan Bahasa Inggris profesional dengan skor TOEFL 560 untuk memahami manual teknis, standar keselamatan K3 internasional, dokumen logistik Airway Bill, serta koordinasi tim lintas divisi."
      },
      issuer: "English Proficiency Assessment",
      meta: { en: "TOEFL Score: 560", id: "Skor TOEFL: 560" },
      badgeText: "560"
    },
    {
      id: "cert-academic",
      tag: { en: "Academic & Leadership", id: "Akademik & Kepemimpinan" },
      headline: {
        en: "Dual Mining Credentials (GPA 3.66 D3 & 3.10 S1) + BEM LitBang",
        id: "Pendidikan Ganda Pertambangan (IPK 3.66 D3 & 3.10 S1) + BEM LitBang"
      },
      body: {
        en: "Graduated from SMAN 1 Kota Payakumbuh Acceleration Class, earned D3 Coal Mining (GPA 3.66/4.00) while leading R&D (LitBang) and Kominfo programs at BEM Politeknik Akamigas Palembang, then completed S1 Mining Engineering at Universitas Sriwijaya (GPA 3.10/4.00).",
        id: "Lulusan Kelas Akselerasi SMAN 1 Kota Payakumbuh, meraih D3 Teknik Pertambangan Batubara (IPK 3.66/4.00) sembari aktif di Dept. LitBang dan Kominfo BEM Politeknik Akamigas Palembang, lalu menyelesaikan S1 Teknik Pertambangan Unsri (IPK 3.10/4.00)."
      },
      issuer: "Unsri · Akamigas · SMAN 1",
      meta: { en: "2010 – 2020 Track Record", id: "Rekam Jejak 2010 – 2020" },
      badgeText: "ST"
    }
  ]
};
