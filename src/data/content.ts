import type { Jenjang, NewsArticle } from '../types';

export const SCHOOL_IMAGES = {
  heroCampus: '/src/assets/images/hero_kharisma_campus_1798813948712.jpg',
  tahfizh: '/src/assets/images/program_tahfizh_1798813951546.jpg',
  scienceGlobal: '/src/assets/images/program_science_global_1798813951834.jpg',
  entrepreneurship: '/src/assets/images/program_entrepreneurship_1798813952505.jpg',
  headmaster: '/src/assets/images/headmaster_portrait_updated_1798816412351.jpg',
} as const;

export const SCHOOL_INFO = {
  name: 'Kharisma',
  fullName: "Kharisma Qur'anic Global School",
  tagline: "Building Qur'anic Global Leaders",
  address: 'Jl. Sunan Kudus No. 45, Kota Kudus, Jawa Tengah 59315',
  phone: '+62 813-9347-2084',
  whatsappLink: 'https://wa.me/6281393472084',
  email: 'yayasan.asariyah@gmail.com',
  academicYear: '2027/2028',
  npsn: '69984120',
  headmaster: {
    name: 'Dr. H. Ahmad Fauzan, M.Pd.',
    role: 'Direktur Pendidikan Kharisma',
    quote:
      'Kami meyakini bahwa Al-Qur’an dan penguasaan ilmu pengetahuan global bukan dua jalur yang terpisah. Di Kharisma, keduanya berjalan beriringan agar anak-anak tumbuh beriman kokoh, fasih berkomunikasi, dan siap memberi manfaat nyata bagi masyarakat.',
    bio: 'Berpengalaman lebih dari 18 tahun dalam manajemen pendidikan Islam terpadu dan pengembangan kurikulum bilingual di Jawa Tengah.',
  },
};

export const FOUNDATION_INFO = {
  name: 'Yayasan As’ariyah',
  logo: '/assets/aistudio/Logo_Yayasan_Asariyah_3_9d1a9c1b.jpg',
  profilePdf: '/assets/aistudio/Profile_Yayasan_Asariyah_4a125059.pdf',
  instagram: 'https://www.instagram.com/yas_asariyah?exln=MW42Y3J5N3RlbnVhdA%3D%3D',
  instagramHandle: '@yas_asariyah',
  vision:
    'Membentuk generasi sholih, sholihah, Hafidz, Hafidzoh, kreatif, terampil, dan mandiri.',
  missions: [
    'Menyelenggarakan pembelajaran yang aktif, kreatif, menyenangkan, dan Islami.',
    'Mengembangkan semua potensi anak didik sejak dini.',
    'Memberikan pembelajaran dengan berbagai pendekatan.',
  ],
  deeds: [
    {
      year: '1984',
      title: 'Akta Notaris No. 8 · 5 April 1984',
      notary: 'Mohammad Dahlan Kosim, SH — Jepara',
    },
    {
      year: '2015',
      title: 'Akta Pendirian No. 44 · 14 April 2015',
      notary: 'Aris Widhihidayat, SH — Jepara',
    },
    {
      year: '2019',
      title: 'Akta Perubahan No. 49 · 12 Oktober 2019',
      notary: 'Aris Widhihidayat, SH — Jepara',
    },
  ],
  institutions: [
    {
      label: 'PAUD & TK',
      name: 'TPA, PAUD & TK Tahfidz Kharisma Kids',
      location: 'Tunggul Pandean, Nalumsari, Jepara',
    },
    {
      label: 'PAUD',
      name: 'PAUD Tahfidz Kharisma Kids 2',
      location: 'Karangrandu, Jepara',
    },
    {
      label: 'SDIT',
      name: 'SD Islam Tahfidz (SDIT) Kharisma',
      location: 'Papringan, Kudus',
    },
    {
      label: 'Pesantren',
      name: 'Pondok Pesantren Tahfidz As’ariyah',
      location: 'Kudus, Jawa Tengah',
    },
  ],
  featuredPrograms: {
    kegiatan: [
      'Inspirasi pagi',
      'Hafalan surah Al-Qur’an Juz 30',
      'Shalat Dhuha berjamaah',
      'Shalat Dzuhur berjamaah',
    ],
    harian: [
      'KBM sesuai tema',
      'Hafalan Asmaul Husna & hadits',
      'Hafalan doa harian & Qiro’ati',
      'Pengenalan calistung',
    ],
    bulanan: [
      'Polisi sahabat anak',
      'Pemeriksaan kesehatan',
      'Cooking class & out class',
    ],
    semesteran: ['Parenting wali murid'],
  },
} as const;

export interface PillarItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  outcomes: string[];
  image?: string;
}

export const CORE_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'Tahfizhul Qur’an & Diniyah',
    subtitle: 'Metode talaqqi bersanad dengan pemantauan digital',
    description:
      'Pembelajaran Al-Qur’an diselenggarakan setiap pagi melalui halaqah kecil berasio 1:8. Setiap setoran ziyadah dan murajaah dicatat langsung oleh musyrif ke dalam Sistem Informasi Akademik agar orang tua memantau perkembangan secara transparan.',
    outcomes: ['Target hafalan bertahap 1–8 juz', 'Pembinaan tahsin & makharijul huruf', 'Kajian adab, sirah, dan fiqih harian'],
    image: SCHOOL_IMAGES.tahfizh,
  },
  {
    number: '02',
    title: 'Global Academic Competence',
    subtitle: 'Kurikulum Merdeka selaras standar Cambridge',
    description:
      'Mengintegrasikan kedalaman Kurikulum Nasional dengan pendekatan berpikir kritis, literasi sains, serta proyek lintas disiplin yang melatih siswa menyelesaikan persoalan nyata di lingkungan sekitarnya.',
    outcomes: ['Matematika & Sains berbasis eksperimen', 'Literasi digital, logika, dan robotika dasar', 'Asesmen proyek & portofolio semester'],
    image: SCHOOL_IMAGES.scienceGlobal,
  },
  {
    number: '03',
    title: 'Bilingual Communication',
    subtitle: 'Bahasa Indonesia & Bahasa Inggris aktif harian',
    description:
      'Lingkungan sekolah membiasakan komunikasi dwibahasa secara bertahap dan alami sejak jenjang PAUD, TK, hingga SD melalui pengenalan kosakata, percakapan harian, dan presentasi proyek.',
    outcomes: ['Pembiasaan percakapan harian di kelas', 'Public speaking & storytelling dwibahasa', 'Program English Immersion Camp tahunan'],
  },
  {
    number: '04',
    title: 'Leadership & Entrepreneurship',
    subtitle: 'Kemandirian finansial dan karakter pemimpin',
    description:
      'Siswa dilatih merancang gagasan usaha sederhana, mengelola anggaran tim, dan mempresentasikan produk dalam bazar kewirausahaan sekolah. Nilai amanah dan kepedulian sosial menjadi fondasi setiap proyek.',
    outcomes: ['Literasi finansial sesuai jenjang usia', 'Proyek bisnis tim & pameran karya', 'Latihan kepemimpinan & organisasi siswa'],
    image: SCHOOL_IMAGES.entrepreneurship,
  },
];

export interface JenjangProgram {
  code: Jenjang;
  name: string;
  tagline: string;
  ageRange: string;
  targetHafalan: string;
  schoolHours: string;
  ratio: string;
  curriculum: string;
  description: string;
  highlights: string[];
  fees: {
    registration: number;
    development: number;
    monthlySpp: number;
    uniformBooks: number;
  };
  image: string;
}

export const JENJANG_PROGRAMS: JenjangProgram[] = [
  {
    code: 'PAUD',
    name: 'PAUD Islam Tahfizh Kharisma',
    tagline: 'Fondasi kasih sayang, adab harian, dan stimulasi tumbuh kembang sejak dini',
    ageRange: 'Usia 2–4 Tahun',
    targetHafalan: 'Surah Pendek Pilihan',
    schoolHours: '08.00 – 10.30 WIB',
    ratio: '1 : 6 Pendidik',
    curriculum: 'Kurikulum Merdeka PAUD + Sentra Bermain & Pengenalan Al-Qur’an',
    description:
      'Dirancang sebagai ruang belajar pertama yang hangat dan aman bagi balita untuk melatih kemandirian, motorik halus dan kasar, doa harian, serta kecintaan mendengarkan lantunan Al-Qur’an.',
    highlights: [
      'Pembiasaan doa harian, adab menyapa, dan berbagi bersama teman',
      'Pengenalan bunyi huruf hijaiyah melalui cerita dan permainan sensori',
      'Stimulasi motorik taman kampus dan pengenalan kosakata bilingual dasar',
      'Laporan tumbuh kembang bulanan terintegrasi di portal wali murid',
    ],
    fees: {
      registration: 300000,
      development: 5500000,
      monthlySpp: 550000,
      uniformBooks: 1500000,
    },
    image: SCHOOL_IMAGES.tahfizh,
  },
  {
    code: 'TK',
    name: 'TK Islam Tahfizh Kharisma',
    tagline: 'Menumbuhkan cinta Al-Qur’an, akhlak, dan rasa ingin tahu sejak dini',
    ageRange: 'Usia 4–6 Tahun',
    targetHafalan: 'Juz 30 (Pilihan Surah)',
    schoolHours: '07.30 – 12.00 WIB',
    ratio: '1 : 10 Pendidik',
    curriculum: 'Kurikulum Merdeka PAUD + Sentra Tahfizh & Bilingual',
    description:
      'Lingkungan belajar ramah anak dengan pendekatan sentra (Tahfizh, Sains Alam, Bahasa Inggris, Diniyah, dan Motorik) yang menanamkan kegembiraan belajar tanpa tekanan akademik berlebih.',
    highlights: [
      'Pembiasaan shalat dhuha, doa harian, dan adab makan',
      'Pengenalan huruf hijaiyah melalui metode kinestetik & talaqqi ringan',
      'Eksplorasi sains taman kampus & pengenalan kosakata Bahasa Inggris',
      'Laporan tumbuh kembang bulanan terintegrasi di portal wali murid',
    ],
    fees: {
      registration: 350000,
      development: 7500000,
      monthlySpp: 650000,
      uniformBooks: 1850000,
    },
    image: SCHOOL_IMAGES.entrepreneurship,
  },
  {
    code: 'SD',
    name: 'SD Islam Tahfizh Kharisma',
    tagline: 'Fondasi hafalan kokoh, literasi unggul, dan karakter disiplin',
    ageRange: 'Usia 6–12 Tahun',
    targetHafalan: '5–8 Juz (Mutqin)',
    schoolHours: '07.15 – 14.30 WIB',
    ratio: '1 : 12 Pendidik',
    curriculum: 'Kurikulum Merdeka + Cambridge-Aligned Primary & Talaqqi',
    description:
      'Memadukan penguasaan calistung yang bermakna, hafalan Al-Qur’an terstruktur, komunikasi bilingual, dan pembelajaran berbasis proyek agar siswa siap menghadapi jenjang berikutnya dengan percaya diri.',
    highlights: [
      'Halaqah tahfizh pagi terpantau harian melalui Mutaba’ah SIAKAD',
      'Program literasi sains, matematika kontekstual, dan bahasa Inggris',
      'Ekstrakurikuler panahan, pramuka, robotika dasar, dan futsal',
      'Pemetaan bakat & evaluasi E-Rapor terpadu setiap semester',
    ],
    fees: {
      registration: 450000,
      development: 14500000,
      monthlySpp: 950000,
      uniformBooks: 2450000,
    },
    image: SCHOOL_IMAGES.scienceGlobal,
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Pembukaan PPDB Gelombang 1 Tahun Ajaran 2027/2028',
    category: 'Agenda',
    date: '14 Januari 2027',
    readTime: '3 menit baca',
    excerpt:
      'Pendaftaran peserta didik baru untuk jenjang PAUD, TK, dan SD Islam Tahfizh Kharisma resmi dibuka secara daring melalui portal PPDB.',
    body: [
      'Kharisma Qur’anic Global School membuka kesempatan bagi calon siswa baru Tahun Ajaran 2027/2028 melalui jalur Gelombang 1 yang berlangsung mulai 15 Januari hingga 31 Maret 2027.',
      'Seluruh tahapan mulai dari pengisian biodata, pemilihan jadwal observasi kesiapan anak, hingga pemantauan hasil seleksi dapat dilakukan secara mandiri melalui fitur Cek Status Pendaftaran di laman PPDB.',
      'Calon wali murid juga diundang menghadiri Open House dan tur kampus setiap Sabtu pukul 08.30 WIB untuk berdialog langsung dengan pimpinan jenjang dan tim musyrif tahfizh.',
    ],
    image: SCHOOL_IMAGES.heroCampus,
  },
  {
    id: 'news-2',
    title: 'Pameran Karya Kewirausahaan Pelajar Bumi Karya 2027',
    category: 'Program',
    date: '08 Januari 2027',
    readTime: '4 menit baca',
    excerpt:
      'Siswa kelas 5 dan 6 SD Islam Tahfizh memamerkan 18 produk ramah lingkungan hasil riset pasar dan pengelolaan anggaran tim selama satu semester.',
    body: [
      'Atrium utama Kampus Kharisma kembali dipadati orang tua dan tamu undangan dalam gelar karya semester bertajuk Bumi Karya 2027.',
      'Setiap kelompok siswa melewati siklus kewirausahaan utuh: pemetaan masalah, produksi prototipe, penghitungan harga pokok penjualan, pemasaran bilingual, hingga laporan laba-rugi sederhana.',
      'Sebanyak 20% dari keuntungan bersih kegiatan disalurkan siswa melalui program wakaf buku dan santunan anak yatim di sekitar Kota Kudus.',
    ],
    image: SCHOOL_IMAGES.entrepreneurship,
  },
  {
    id: 'news-3',
    title: 'Wisuda Tasmi’ Kubra 10 Juz Angkatan Kelima',
    category: 'Prestasi',
    date: '22 Desember 2026',
    readTime: '3 menit baca',
    excerpt:
      'Sebanyak 24 siswa SD Islam Tahfizh berhasil menyelesaikan ujian tasmi’ sekali duduk dengan predikat Mumtaz dan Jayyid Jiddan di hadapan para penguji.',
    body: [
      'Proses pembinaan hafalan yang konsisten di halaqah pagi kembali membuahkan hasil membanggakan pada Wisuda Tasmi’ Kubra akhir semester ganjil.',
      'Seluruh peserta diuji kelancaran hafalan, ketepatan tajwid, dan pemahaman adab terhadap Al-Qur’an sebelum dinyatakan lulus tahap juz tertentu.',
      'Riwayat capaian setoran dan sertifikat digital kini tersimpan rapi di dalam Sistem Informasi Akademik (SIAKAD) masing-masing siswa.',
    ],
    image: SCHOOL_IMAGES.tahfizh,
  },
  {
    id: 'news-4',
    title: 'Pelatihan Robotika & Sains Terapan Bersama Komunitas STEM Kudus',
    category: 'Program',
    date: '11 Desember 2026',
    readTime: '3 menit baca',
    excerpt:
      'Kolaborasi laboratorium sains dan informatika membekali siswa dengan kemampuan merakit sensor lingkungan sederhana berbasis mikrokontroler.',
    body: [
      'Melalui pembelajaran berbasis proyek, siswa SD Islam Tahfizh Kharisma belajar memadukan konsep sains, matematika, dan logika dasar untuk menyelesaikan tantangan nyata di sekolah.',
      'Salah satu karya terbaik kelompok kelas 6 SD adalah purwarupa penyiram tanaman otomatis berbasis kelembapan tanah yang kini diterapkan di taman edukasi kampus.',
    ],
    image: SCHOOL_IMAGES.scienceGlobal,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      'Melalui mutaba’ah digital di SIAKAD Kharisma, saya bisa memantau setoran hafalan anak setiap hari tanpa harus menunggu pembagian rapor. Dalam dua tahun, anak saya lancar 4 juz dan lebih percaya diri presentasi dalam Bahasa Inggris.',
    name: 'Rina Kusumawardhani',
    role: 'Wali Murid Kelas 5 SD',
    context: 'Bergabung sejak 2024',
  },
  {
    quote:
      'Proses pendaftaran online hingga jadwal observasi terasa sangat teratur. Kami langsung memahami kesiapan anak dan target belajarnya sejak awal masuk SD Islam Tahfizh Kharisma.',
    name: 'H. Bambang Prasetyo',
    role: 'Wali Murid Kelas 6 SD',
    context: 'Bergabung sejak 2025',
  },
  {
    quote:
      'Lingkungan sekolahnya tenang, guru-gurunya dekat dengan siswa, dan proyek kewirausahaan benar-benar melatih anak kami mengelola uang saku serta bekerja sama dalam tim.',
    name: 'Dian Puspitasari',
    role: 'Wali Murid Kelas 3 SD & TK B',
    context: 'Orang tua 2 siswa Kharisma',
  },
];

export const FACILITIES = [
  {
    name: 'Masjid & Pusat Halaqah',
    detail: 'Ruang ibadah berkapasitas 800 jamaah dengan pencahayaan alami dan sudut halaqah tahfizh berpendingin udara.',
  },
  {
    name: 'Laboratorium Sains & Robotika',
    detail: 'Meja praktik kolaboratif, mikroskop optik, perangkat Arduino/robotika dasar, dan komputer riset siswa.',
  },
  {
    name: 'Perpustakaan Bilingual',
    detail: 'Koleksi lebih dari 4.500 buku Bahasa Indonesia, Bahasa Inggris, ensiklopedia Islam, serta ruang baca lesehan kayu.',
  },
  {
    name: 'Atrium Kewirausahaan & Aula',
    detail: 'Area pameran karya proyek pelajar, bazar Bumi Karya, seminar parenting, dan pertemuan wali murid.',
  },
  {
    name: 'Lapangan Olahraga & Panahan',
    detail: 'Area aktivitas fisik multifungsi untuk futsal, senam pagi, pramuka, dan lintasan panahan aman.',
  },
  {
    name: 'Kantin Sehat & UKS',
    detail: 'Pengawasan gizi makanan harian siswa tanpa pengawet berlebih serta ruang kesehatan dengan tenaga perawat.',
  },
];
