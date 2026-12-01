export const WA_NUMBER = "6282140401063";

export function buildWaLink(message: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type PackageType = "tour" | "hotel";

export type IconName =
  | "arrow"
  | "bed"
  | "calendar"
  | "check"
  | "chat"
  | "chevron"
  | "city"
  | "compass"
  | "hotel"
  | "layers"
  | "landmark"
  | "menu"
  | "mountain"
  | "palm"
  | "passport"
  | "plane"
  | "search"
  | "sparkles"
  | "sun"
  | "whatsapp"
  | "x";

export type PackageIcon =
  | "sun"
  | "landmark"
  | "city"
  | "mountain"
  | "palm"
  | "hotel";

export type PackageFilters = {
  type: PackageType | "all";
  destination: string;
  duration: string;
};

export const company = {
  name: "Mars Wisata Tour & Travel",
  legalName: "PT. Mars Wisata Indonesia",
  city: "Surabaya",
  founded: "2015",
  logo: "Mars Wisata",
  tagline: "Tour & Travel",
  shortDescription:
    "Teman perjalanan dari Surabaya untuk merencanakan liburan, perjalanan bisnis, hingga kebutuhan perjalanan keluarga.",
  address:
    "Jl. Perumahan Semampir Praja II No.62, Medokan Semampir, Kec. Sukolilo, Surabaya, Jawa Timur 60119",
  phone: "+62 821-4040-1063",
  hours: "Senin–Sabtu, 09.00–17.00 WIB",
  mapLabel: "Area peta kantor Mars Wisata",
};

export const copy = {
  navigationLabel: "Navigasi utama",
  openMenu: "Buka menu",
  closeMenu: "Tutup menu",
  navigation: [
    { label: "Layanan", href: "#layanan" },
    { label: "Paket", href: "#paket" },
    { label: "Keunggulan", href: "#keunggulan" },
    { label: "Testimoni", href: "#testimoni" },
    { label: "Kontak", href: "#kontak" },
  ],
  chat: "Chat WhatsApp",
  heroEyebrow: "Partner perjalanan Anda sejak 2015",
  heroTitle: "Liburan Tanpa Ribet, Semua Diurus Satu Tempat",
  heroDescription:
    "Rencanakan perjalanan dengan lebih mudah bersama tim Mars Wisata dari Surabaya.",
  viewPackages: "Lihat Paket",
  cityPrefix: "Berbasis di",
  yearPrefix: "Melayani sejak",
  planningCardLabel: "Rencanakan perjalanan",
  planningCardTitle: "Mulai dari sini",
  search: {
    title: "Temukan perjalanan yang pas",
    category: "Kategori",
    destination: "Destinasi",
    duration: "Durasi",
    allCategories: "Semua kategori",
    allDestinations: "Semua destinasi",
    allDurations: "Semua durasi",
    tour: "Paket tour",
    hotel: "Hotel",
    durationShort: "1–3 hari",
    durationMedium: "4–6 hari",
    durationLong: "7 hari atau lebih",
    button: "Cari paket",
    categoryLabel: "Pilih kategori paket",
    destinationLabel: "Pilih destinasi",
    durationLabel: "Pilih durasi perjalanan",
  },
  services: {
    eyebrow: "Layanan kami",
    title: "Semua kebutuhan perjalanan, lebih praktis",
    description: "Pilih layanan yang Anda butuhkan, kami siap membantu.",
    ask: "Tanya via WhatsApp",
  },
  packages: {
    eyebrow: "Pilihan perjalanan",
    title: "Paket populer",
    description:
      "Jelajahi beberapa inspirasi perjalanan. Harga dan detail di bawah ini hanya contoh.",
    all: "Semua",
    tour: "Tour",
    hotel: "Hotel",
    tabsLabel: "Filter kategori paket",
    startingAt: "Mulai",
    perPerson: " / pax",
    example: "Contoh isi",
    book: "Pesan via WhatsApp",
    empty:
      "Tidak ada paket yang cocok. Coba ubah kategori atau pilihan pencarian Anda.",
    exampleNote:
      "Harga, jadwal, dan ketersediaan dapat berubah setelah konfirmasi.",
    locationLabel: "Lokasi",
    durationLabel: "Durasi",
    durationUnit: "hari",
  },
  whyUs: {
    eyebrow: "Kenapa Mars Wisata",
    title: "Perjalanan terasa lebih tenang sejak awal",
    description:
      "Tim kami membantu menyusun kebutuhan perjalanan dengan komunikasi yang jelas.",
    experienceNote: "Mendampingi perjalanan sejak 2015",
  },
  howToOrder: {
    eyebrow: "Cara memesan",
    title: "Mulai rencanakan perjalanan dalam 3 langkah",
    description:
      "Ceritakan rencana Anda, lalu tim kami bantu menyiapkan pilihan.",
  },
  testimonials: {
    eyebrow: "Cerita pelanggan",
    title: "Pengalaman perjalanan",
    description: "Contoh testimoni untuk kebutuhan preview desain.",
    example: "Contoh isi",
    ratingLabel: "Penilaian contoh",
  },
  faq: {
    eyebrow: "Pertanyaan umum",
    title: "Ada yang ingin ditanyakan?",
  },
  cta: {
    eyebrow: "Siap merencanakan perjalanan?",
    title: "Ceritakan rencana Anda kepada kami",
    description:
      "Diskusikan destinasi, tanggal, dan kebutuhan perjalanan dengan tim Mars Wisata.",
    button: "Mulai chat WhatsApp",
  },
  footer: {
    contactHeading: "Hubungi kami",
    socialHeading: "Ikuti kami",
    mapHeading: "Lokasi kantor",
    addressLabel: "Alamat",
    phoneLabel: "Telepon",
    hoursLabel: "Jam operasional",
    mapPlaceholder: "Peta lokasi akan ditampilkan di sini",
    designNote: "Konsep desain oleh Cysera Labs, bukan situs resmi.",
  },
  whatsapp: {
    generalMessage:
      "Halo Mars Wisata, saya ingin bertanya tentang layanan perjalanan.",
    serviceMessage:
      "Halo Mars Wisata, saya ingin bertanya tentang layanan {service}.",
    packageMessage:
      "Halo Mars Wisata, saya tertarik dengan paket {package}. Mohon info detailnya.",
    accessibleLabel: "Hubungi Mars Wisata melalui WhatsApp",
    stickyLabel: "Tanya perjalanan via WhatsApp",
    stickyMessage:
      "Halo Mars Wisata, saya ingin konsultasi rencana perjalanan.",
  },
};

export const services: {
  id: string;
  icon: IconName;
  title: string;
  description: string;
}[] = [
  {
    id: "tour",
    icon: "compass",
    title: "Paket Tour",
    description:
      "Pilihan perjalanan untuk liburan pribadi, keluarga, atau rombongan.",
  },
  {
    id: "hotel",
    icon: "bed",
    title: "Hotel",
    description:
      "Bantuan mencari akomodasi sesuai tujuan dan kebutuhan perjalanan.",
  },
  {
    id: "flight",
    icon: "plane",
    title: "Tiket Pesawat",
    description:
      "Bantu rencanakan penerbangan untuk perjalanan dalam dan luar negeri.",
  },
  {
    id: "passport",
    icon: "passport",
    title: "Paspor & Visa",
    description:
      "Informasi dan pendampingan untuk kebutuhan dokumen perjalanan.",
  },
];

export const packages: {
  id: string;
  type: PackageType;
  name: string;
  destination: string;
  duration: number;
  price: string;
  icon: PackageIcon;
  color: string;
}[] = [
  {
    id: "bali-escape",
    type: "tour",
    name: "Bali Escape",
    destination: "Bali",
    duration: 3,
    price: "1.850.000",
    icon: "sun",
    color: "from-sky-100 to-cyan-100",
  },
  {
    id: "jogja-weekend",
    type: "tour",
    name: "Jelajah Yogyakarta",
    destination: "Yogyakarta",
    duration: 3,
    price: "1.250.000",
    icon: "landmark",
    color: "from-orange-100 to-amber-50",
  },
  {
    id: "singapore-city",
    type: "tour",
    name: "Singapore City Break",
    destination: "Singapura",
    duration: 4,
    price: "4.950.000",
    icon: "city",
    color: "from-blue-100 to-indigo-100",
  },
  {
    id: "malang-family",
    type: "tour",
    name: "Malang Family Trip",
    destination: "Malang",
    duration: 2,
    price: "980.000",
    icon: "mountain",
    color: "from-emerald-100 to-teal-50",
  },
  {
    id: "bali-stay",
    type: "hotel",
    name: "Bali Garden Stay",
    destination: "Bali",
    duration: 3,
    price: "725.000",
    icon: "palm",
    color: "from-lime-100 to-emerald-50",
  },
  {
    id: "surabaya-comfort",
    type: "hotel",
    name: "Surabaya City Stay",
    destination: "Surabaya",
    duration: 1,
    price: "540.000",
    icon: "hotel",
    color: "from-rose-100 to-orange-50",
  },
];

export const reasons = [
  {
    number: "01",
    title: "Berpengalaman sejak 2015",
    description:
      "Berangkat dari Surabaya, kami membantu berbagai rencana perjalanan.",
    icon: "calendar",
  },
  {
    number: "02",
    title: "Layanan satu atap",
    description:
      "Tour, hotel, tiket, serta kebutuhan dokumen perjalanan dalam satu tempat.",
    icon: "layers",
  },
  {
    number: "03",
    title: "Respons cepat",
    description:
      "Sampaikan pertanyaan dan rencana Anda langsung kepada tim kami.",
    icon: "chat",
  },
  {
    number: "04",
    title: "Solutif dan komunikatif",
    description:
      "Kami bantu jelaskan pilihan dengan informasi yang mudah dipahami.",
    icon: "sparkles",
  },
];

export const orderSteps = [
  {
    number: "01",
    title: "Ceritakan rencana",
    description:
      "Kirim destinasi, tanggal, jumlah peserta, dan kebutuhan Anda.",
    icon: "chat",
  },
  {
    number: "02",
    title: "Pilih penawaran",
    description: "Tim kami membantu memberi pilihan sesuai rencana perjalanan.",
    icon: "check",
  },
  {
    number: "03",
    title: "Konfirmasi perjalanan",
    description:
      "Setelah detail disepakati, lanjutkan proses pemesanan dengan tim.",
    icon: "plane",
  },
];

export const testimonials = [
  {
    id: "testimony-1",
    initials: "AR",
    name: "Ayu R.",
    city: "Surabaya",
    quote:
      "Komunikasinya jelas dan saya terbantu saat menyusun rencana liburan keluarga.",
  },
  {
    id: "testimony-2",
    initials: "DP",
    name: "Dimas P.",
    city: "Sidoarjo",
    quote:
      "Pilihan perjalanannya dijelaskan dengan rapi, jadi lebih mudah menentukan jadwal.",
  },
  {
    id: "testimony-3",
    initials: "LN",
    name: "Lina N.",
    city: "Gresik",
    quote:
      "Respons timnya ramah dan membantu menjawab kebutuhan perjalanan kami.",
  },
];

export const faqs = [
  {
    id: "custom-trip",
    question: "Apakah bisa meminta rencana perjalanan khusus?",
    answer:
      "Bisa. Sampaikan destinasi, tanggal, jumlah peserta, dan preferensi Anda kepada tim kami.",
  },
  {
    id: "price",
    question: "Apakah harga paket yang ditampilkan sudah pasti?",
    answer:
      "Belum. Harga pada halaman konsep ini hanya contoh dan perlu dikonfirmasi sesuai jadwal serta ketersediaan.",
  },
  {
    id: "documents",
    question: "Apakah Mars Wisata membantu kebutuhan paspor dan visa?",
    answer:
      "Kami dapat membantu memberikan informasi dan pendampingan untuk kebutuhan dokumen perjalanan.",
  },
  {
    id: "payment",
    question: "Bagaimana cara mengetahui metode pembayaran?",
    answer:
      "Silakan hubungi tim kami untuk memperoleh informasi pembayaran setelah detail layanan dikonfirmasi.",
  },
  {
    id: "office",
    question: "Di mana lokasi Mars Wisata?",
    answer:
      "Mars Wisata berlokasi di Surabaya. Alamat lengkap pada halaman ini merupakan placeholder dan perlu diperbarui.",
  },
];

export const socialLinks = [
  { name: "Instagram", href: "https://instagram.com/marswisata" },
  { name: "Facebook", href: "https://facebook.com/marswisata.id" },
  { name: "TikTok", href: "https://tiktok.com/@marswisata" },
];

export const searchOptions = {
  destinations: ["Bali", "Yogyakarta", "Singapura", "Malang", "Surabaya"],
  durations: [
    { value: "short", label: copy.search.durationShort },
    { value: "medium", label: copy.search.durationMedium },
    { value: "long", label: copy.search.durationLong },
  ],
};
