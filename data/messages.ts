export type FlowerType =
  | "tulip"
  | "daisy"
  | "rose"
  | "sunflower"
  | "lavender"
  | "cherry"
  | "lily";

export type Message = {
  id: string;
  name: string;
  message: string;
  cardColor: string; // token warna pastel: "pink" | "peach" | "lavender" | "cream" | "mint"
  flower: FlowerType;
  stickers: string[];
  photoUrl?: string | null; // [ISI: foto masing-masing anggota, contoh "/images/members/nadia.jpg"]
};

export type CoachStat = {
  id: string;
  emoji: string;
  value: string;
  label: string;
  color: "pink" | "peach" | "lavender" | "mint";
};

export type MemoryItem = {
  id: string;
  title: string;
  caption: string;
  secretNote: string;
  emoji: string;
  photoUrl: string | null; // Isi "/images/momen-1.jpg" jika ada foto asli
  tilt: number;
  tapeColor: string;
};

export type TimelineEvent = {
  id: string;
  phase: string;
  title: string;
  description: string;
  emoji: string;
  color: "pink" | "peach" | "lavender" | "mint";
  photoUrl?: string | null; // [ISI: foto momen perjalanan tim, contoh "/images/timeline-1.jpg"]
  tilt?: number;
};

export type GalleryPhoto = {
  id: string;
  title: string;
  caption: string;
  emoji: string;
  photoUrl: string | null; // [ISI: contoh "/images/gallery-1.jpg"]
  heightClass: string;
  color: "pink" | "peach" | "lavender" | "mint" | "cream";
};

export type TeamConfig = {
  coachName: string;
  teamName: string; // Kosongkan atau ganti dengan nama tim AFL kalian
  closingTitle: string;
  closingMessage: string;
  coachPhotoUrl: string | null; // Isi "/images/coach-afifah.jpg" jika ada foto asli di folder public/images/
  audioUrl: string; // Letakkan file musik di public/audio/bg-music.mp3
};

// ============================================================================
// KONFIGURASI TIM & FOTO (PLACEHOLDER — silakan edit sesuai kebutuhan)
// ============================================================================
export const TEAM_CONFIG: TeamConfig = {
  coachName: "Kak Afifah",
  teamName: " Fantastic Four", // [ISI: ganti nama tim AFL jika ada, atau biarkan generik]
  closingTitle: "Untuk Coach Terbaik Kami, Kak Afifah!",
  closingMessage:
    "Terima kasih sudah sabar melatih, menyemangati, dan percaya sama kami dari latihan pertama sampai sekarang. Peluit Kak Afifah mungkin sering bikin kami ngos-ngosan, tapi dukungan Kakak selalu bikin kami pengin kasih yang terbaik. Sehat dan bahagia terus ya, Kak Afifah! 🏆💖",
  coachPhotoUrl: "/images/coach-afifah.jpg", // [ISI: ganti jadi "/images/coach-afifah.jpg" jika sudah menaruh foto]
  audioUrl: "/audio/bg-music.mp3",
};

export type CoachProfile = {
  badge: string;
  headline: string;
  bio: string;
  highlights: string[];
};

export const COACH_PROFILE: CoachProfile = {
  badge: "✨ Kenalan Dulu Sama Coach Kami ✨",
  headline: "Siapa sih Kak Afifah itu?",
  bio: "Terima kasih, Kak Afifah, sudah menemani kami sepanjang perjalanan di AIESEC Future Leaders. Dari sesi coaching sampai obrolan santai, Kakak selalu sabar mendengarkan, memberi arahan yang jelas, dan percaya bahwa kami bisa lebih jauh dari yang kami kira. Ini sedikit ucapan dari kami, tim yang tumbuh bersama Kakak.",
  highlights: ["Coach AFL Terhebat 🏆", "Paling Sabar 💖", "Penuh Semangat 📣"],
};

// ============================================================================
// DATA PESAN ANGGOTA TIM (PLACEHOLDER — silakan ganti nama, foto & pesan asli)
// ============================================================================
export const MESSAGES: Message[] = [
  {
    id: "member-1",
    name: "Apip",
    message:
      "Terima kasih banyak ya Kak Afifah atas semuanya selama di AFL, aku banyak banget dapat pengalaman seru dan wawasan baru, terutama soal persiapan beasiswa dan global volunteer. Makasih juga sudah selalu support kami dan mau berbagi cerita pengalaman yang inspiratif. Sesi coaching bareng Kakak selalu seru dan bikin semangat! Semoga ke depannya Kakak selalu dimudahkan dan dilancarkan dalam segala hal ya. Thank you for everything and love you, my coach 🤍",
    cardColor: "pink",
    flower: "tulip",
    stickers: ["", "💖", "✨"],
    photoUrl: null, // [ISI: contoh "/images/members/member-1.jpg"]
  },
  {
    id: "member-2",
    name: "Refa",
    message:
      "Kak Afifah itu definisi coach galak-galak sayang—di lapangan tegas banget, tapi habis latihan selalu nanyain 'udah makan belum?'. Makasih udah selalu jadi penyemangat tim kita, Kak!",
    cardColor: "peach",
    flower: "sunflower",
    stickers: ["", "⭐", "☁️"],
    photoUrl: null, // [ISI: contoh "/images/members/member-2.jpg"]
  },
  {
    id: "member-3",
    name: "Umaira",
    message:
      "Jujurly dulu aku hampir nyerah pas latihan fisik, tapi Kak Afifah bilang 'pelan-pelan aja, yang penting jalan terus'. Kalimat itu masih aku ingat sampai sekarang. Love you full, Kak Afifah!",
    cardColor: "lavender",
    flower: "lavender",
    stickers: ["", "✨", "🌟"],
    photoUrl: null, // [ISI: contoh "/images/members/member-3.jpg"]
  },
  {
    id: "member-4",
    name: "Naila",
    message:
      "Terima kasih Kak Afifah udah nggak pernah capek koreksi posisi dan strategi kami, bahkan pas kami lagi lemot-lemotnya. Semoga piala-piala berikutnya bisa kita angkat bareng lagi ya, Coach!",
    cardColor: "mint",
    flower: "daisy",
    stickers: ["", "🍀", "⭐"],
    photoUrl: null, // [ISI: contoh "/images/members/member-4.jpg"]
  },
  {
    id: "member-5",
    name: "Najwa",
    message:
      "Hal paling berkesan dari latihan bareng Kak Afifah tuh ketawanya yang nular! Capeknya langsung ilang kalau Kakak udah bercanda di pinggir lapangan. Makasih udah bikin tim ini terasa kayak rumah.",
    cardColor: "cream",
    flower: "cherry",
    stickers: ["", "💖", "☁️"],
    photoUrl: null, // [ISI: contoh "/images/members/member-5.jpg"]
  },
  {
    id: "member-6",
    name: "Thania",
    message:
      "Makasih Kak Afifah buat semua evaluasi, teriakan semangat, dan traktiran minumnya pas cuaca lagi panas-panasnya. Kakak emang coach nomor satu di hati kami semua!",
    cardColor: "peach",
    flower: "rose",
    stickers: ["", "🔥", "💖"],
    photoUrl: null, // [ISI: contoh "/images/members/member-6.jpg"]
  },
  {
    id: "member-7",
    name: "Raisha",
    message:
      "Nggak nyangka bisa sejauh ini bareng tim, dan itu semua nggak lepas dari bimbingan Kak Afifah. Terima kasih sudah selalu percaya sama potensi kami. Jangan bosen-bosen sama kami ya, Kak!",
    cardColor: "pink",
    flower: "lily",
    stickers: ["", "🏆", "🌷"],
    photoUrl: null, // [ISI: contoh "/images/members/member-7.jpg"]
  },
];

// ============================================================================
// DATA FUN FACTS / STATISTIK LUCU KAK AFIFAH (PLACEHOLDER)
// ============================================================================
export const COACH_STATS: CoachStat[] = [
  {
    id: "stat-1",
    emoji: "📣",
    value: "1.000+",
    label: "Tiupan peluit penuh cinta (dan bikin kaget)",
    color: "pink",
  },
  {
    id: "stat-2",
    emoji: "😂",
    value: "999%",
    label: "Kesabaran menghadapi tim yang kakinya belibet",
    color: "peach",
  },
  {
    id: "stat-3",
    emoji: "🏆",
    value: "∞",
    label: "Semangat & doa yang selalu Kakak kasih ke kami",
    color: "lavender",
  },
  {
    id: "stat-4",
    emoji: "🧋",
    value: "100/10",
    label: "Level serunya bercanda di pinggir lapangan",
    color: "mint",
  },
];

// ============================================================================
// DATA PAPAN KENANGAN POLAROID (PLACEHOLDER — isi photoUrl jika ada foto)
// ============================================================================
export const MEMORIES: MemoryItem[] = [
  {
    id: "mem-1",
    title: "Coaching Session Ke-1",
    caption: "Akhirnya bisa ketemu langsung sama Coach untuk pertama kalinya!",
    secretNote: "Fun fact: ini kali pertamanya ketemu coach sendiri, karena pas induction kak afifah berhalangan untuk hadir 😭",
    emoji: "🐣",
    photoUrl: "/images/momen-1.jpg",
    tilt: -2.2,
    tapeColor: "bg-pastel-pink/90",
  },
  {
    id: "mem-2",
    title: "Snack Thailand Dari Kak Afifah",
    caption: "ENAAAAAAKKKKKKK BANGETTTT",
    secretNote: "Yapss ini snack yang dibawain sama kak afifah dari Global Volunteer ke Thailand waktu itu",
    emoji: "📋",
    photoUrl: "/images/momen-2.jpg",
    tilt: 1.8,
    tapeColor: "bg-pastel-mint/90",
  },
  {
    id: "mem-3",
    title: "Coaching Session Ke-2",
    caption: "Walau jadwal padat dan belum full team, tetap sempatin ketemu Coach!",
    secretNote: "Disela-sela kesibukan kami semua, masih bisa menyisakan waktu untuk coaching session, walau -2 (thania sama raisha)",
    emoji: "🍡",
    photoUrl: "/images/momen-3.jpg",
    tilt: -1.5,
    tapeColor: "bg-pastel-lavender/90",
  },
  {
    id: "mem-4",
    title: "Coaching Session Ke-3",
    caption: "Hujan deras nggak menghalangi kami buat tetap coaching session bareng!",
    secretNote: "Fun fact: Sebenarnya coaching session ke-3 ini offline, cuman gara gara hujan deres tiba tiba jadi yang berhalangan buat hadir, akhirnya online lewat google meet",
    emoji: "🏆",
    photoUrl: "/images/momen-4.jpg",
    tilt: 2.0,
    tapeColor: "bg-pastel-peach/90",
  },
];

// ============================================================================
// DATA TIMELINE MINI PERJALANAN TIM (PLACEHOLDER)
// ============================================================================
export const TEAM_TIMELINE: TimelineEvent[] = [
  {
    id: "tl-1",
    phase: "Awal Kenal",
    title: "Pertama Kali Pegang Bola & Dengar Peluit",
    description:
      "Masih malu-malu dan sering salah posisi, tapi Kak Afifah selalu bilang 'nggak apa-apa, coba lagi!'.",
    emoji: "🌱",
    color: "mint",
    photoUrl: null, // [ISI: contoh "/images/timeline-1.jpg"]
    tilt: -2.5,
  },
  {
    id: "tl-2",
    phase: "Mulai Kompak",
    title: "Latihan Fisik & Strategi Bareng",
    description:
      "Mulai terbiasa sama teriakan semangat Kak Afifah dari pinggir lapangan (yang kadang bikin jantung deg-degan).",
    emoji: "⚡",
    color: "peach",
    photoUrl: null, // [ISI: contoh "/images/timeline-2.jpg"]
    tilt: 2.2,
  },
  {
    id: "tl-3",
    phase: "Momen Seru",
    title: "Tawa, Evaluasi, dan Cerita Habis Latihan",
    description:
      "Bukan cuma soal olahraga, tapi juga tempat kami belajar kerja sama, saling jaga, dan ketawa bareng.",
    emoji: "🌟",
    color: "lavender",
    photoUrl: null, // [ISI: contoh "/images/timeline-3.jpg"]
    tilt: -2.0,
  },
  {
    id: "tl-4",
    phase: "Hari Ini",
    title: "Terima Kasih Sebanyak-banyaknya, Coach!",
    description:
      "Apapun hasilnya nanti, punya Kak Afifah sebagai coach udah jadi kemenangan paling manis buat kami.",
    emoji: "💖",
    color: "pink",
    photoUrl: null, // [ISI: contoh "/images/timeline-4.jpg"]
    tilt: 2.4,
  },
];

// ============================================================================
// DATA MASONRY GALLERY FOTO KENANGAN (PLACEHOLDER — isi photoUrl jika ada foto)
// ============================================================================
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-1",
    title: "Pemanasan Pagi",
    caption: "Muka masih seger sebelum lari keliling lapangan 😆",
    emoji: "☀️",
    photoUrl: null, // [ISI: contoh "/images/gallery-1.jpg"]
    heightClass: "h-44 sm:h-52",
    color: "peach",
  },
  {
    id: "gal-2",
    title: "Briefing Strategi",
    caption: "Serius banget dengerin arahan Kak Afifah!",
    emoji: "📋",
    photoUrl: null, // [ISI: contoh "/images/gallery-2.jpg"]
    heightClass: "h-56 sm:h-64",
    color: "lavender",
  },
  {
    id: "gal-3",
    title: "Selfie Habis Latihan",
    caption: "Walau keringetan, senyum tetap nomor satu ✨",
    emoji: "🤳",
    photoUrl: null, // [ISI: contoh "/images/gallery-3.jpg"]
    heightClass: "h-40 sm:h-48",
    color: "pink",
  },
  {
    id: "gal-4",
    title: "Momen Ngakak",
    caption: "Ketawa bareng gara-gara salah passing 😂",
    emoji: "🤣",
    photoUrl: null, // [ISI: contoh "/images/gallery-4.jpg"]
    heightClass: "h-52 sm:h-60",
    color: "mint",
  },
  {
    id: "gal-5",
    title: "Jajan Bareng",
    caption: "Es teh & camilan wajib setelah latihan panas!",
    emoji: "🧋",
    photoUrl: null, // [ISI: contoh "/images/gallery-5.jpg"]
    heightClass: "h-44 sm:h-52",
    color: "cream",
  },
  {
    id: "gal-6",
    title: "Foto Tim Full Squad",
    caption: "Pose andalan bareng Coach kesayangan 🏆💖",
    emoji: "🏆",
    photoUrl: null, // [ISI: contoh "/images/gallery-6.jpg"]
    heightClass: "h-56 sm:h-64",
    color: "pink",
  },
  {
    id: "gal-7",
    title: "Latihan Passing",
    caption: "Fokus ngejar bola biar nggak diledek Coach 😆",
    emoji: "🏈",
    photoUrl: null, // [ISI: contoh "/images/gallery-7.jpg"]
    heightClass: "h-44 sm:h-52",
    color: "mint",
  },
  {
    id: "gal-8",
    title: "Dengerin Evaluasi",
    caption: "Muka serius padahal kaki udah gemeteran 🫡",
    emoji: "📝",
    photoUrl: null, // [ISI: contoh "/images/gallery-8.jpg"]
    heightClass: "h-52 sm:h-60",
    color: "lavender",
  },
  {
    id: "gal-9",
    title: "Rehat Minum",
    caption: "Detik-detik paling bahagia pas peluit istirahat bunyi 💧",
    emoji: "🥤",
    photoUrl: null, // [ISI: contoh "/images/gallery-9.jpg"]
    heightClass: "h-40 sm:h-48",
    color: "peach",
  },
  {
    id: "gal-10",
    title: "Peregangan Bareng",
    caption: "Ada yang kaku, ada yang pura-pura lentur 😅",
    emoji: "🤸",
    photoUrl: null, // [ISI: contoh "/images/gallery-10.jpg"]
    heightClass: "h-56 sm:h-64",
    color: "cream",
  },
  {
    id: "gal-11",
    title: "Pose Candid Lapangan",
    caption: "Ketangkep kamera pas lagi lari ngebut! 📸",
    emoji: "🏃",
    photoUrl: null, // [ISI: contoh "/images/gallery-11.jpg"]
    heightClass: "h-48 sm:h-56",
    color: "pink",
  },
  {
    id: "gal-12",
    title: "Huddle Sebelum Main",
    caption: "Teriak yel-yel tim bareng Kak Afifah 🔥",
    emoji: "🙌",
    photoUrl: null, // [ISI: contoh "/images/gallery-12.jpg"]
    heightClass: "h-60 sm:h-72",
    color: "peach",
  },
  {
    id: "gal-13",
    title: "Peluit Andalan Coach",
    caption: "Suara yang bikin kami otomatis langsung baris rapi 📣",
    emoji: "📣",
    photoUrl: null, // [ISI: contoh "/images/gallery-13.jpg"]
    heightClass: "h-40 sm:h-48",
    color: "lavender",
  },
  {
    id: "gal-14",
    title: "Makan Bareng Tim",
    caption: "Lelah latihan langsung kebayar kalau udah makan bareng 🍜",
    emoji: "🍜",
    photoUrl: null, // [ISI: contoh "/images/gallery-14.jpg"]
    heightClass: "h-52 sm:h-60",
    color: "mint",
  },
  {
    id: "gal-15",
    title: "Foto Aib Lucu",
    caption: "Momen langka yang nggak boleh ilang dari arsip tim 😂",
    emoji: "🤪",
    photoUrl: null, // [ISI: contoh "/images/gallery-15.jpg"]
    heightClass: "h-44 sm:h-52",
    color: "cream",
  },
  {
    id: "gal-16",
    title: "Senyum Kemenangan",
    caption: "Bangga banget bisa berjuang bareng di lapangan ✨",
    emoji: "🥇",
    photoUrl: null, // [ISI: contoh "/images/gallery-16.jpg"]
    heightClass: "h-56 sm:h-64",
    color: "pink",
  },
  {
    id: "gal-17",
    title: "Latihan Sore",
    caption: "Langit senja + tawa tim, paket lengkap paling kangen 🌇",
    emoji: "🌇",
    photoUrl: null, // [ISI: contoh "/images/gallery-17.jpg"]
    heightClass: "h-48 sm:h-56",
    color: "peach",
  },
  {
    id: "gal-18",
    title: "Diskusi Taktik",
    caption: "Bahas strategi sambil duduk melingkar di rumput 🍀",
    emoji: "🧠",
    photoUrl: null, // [ISI: contoh "/images/gallery-18.jpg"]
    heightClass: "h-40 sm:h-48",
    color: "mint",
  },
  {
    id: "gal-19",
    title: "Semangat Tak Terbatas",
    caption: "Apapun cuacanya, tetap gas latihan bareng Coach! 💪",
    emoji: "💪",
    photoUrl: null, // [ISI: contoh "/images/gallery-19.jpg"]
    heightClass: "h-52 sm:h-60",
    color: "lavender",
  },
  {
    id: "gal-20",
    title: "Kenangan Terindah",
    caption: "Terima kasih untuk setiap momen berharga, Kak Afifah 💖",
    emoji: "💖",
    photoUrl: null, // [ISI: contoh "/images/gallery-20.jpg"]
    heightClass: "h-60 sm:h-72",
    color: "pink",
  },
];

// ============================================================================
// DEFINISI TOKEN WARNA KARTU PASTEL
// ============================================================================
export const CARD_COLOR_MAP: Record<
  string,
  { bg: string; border: string; badge: string; tape: string; accent: string }
> = {
  pink: {
    bg: "bg-pastel-pink/85",
    border: "border-pastel-pink-deep/50",
    badge: "bg-white/80 text-pink-700",
    tape: "bg-pastel-lavender/90",
    accent: "text-pink-600",
  },
  peach: {
    bg: "bg-pastel-peach/90",
    border: "border-pastel-peach-deep/50",
    badge: "bg-white/80 text-orange-700",
    tape: "bg-pastel-mint/90",
    accent: "text-orange-600",
  },
  lavender: {
    bg: "bg-pastel-lavender/90",
    border: "border-pastel-lavender-deep/50",
    badge: "bg-white/80 text-purple-700",
    tape: "bg-pastel-pink/90",
    accent: "text-purple-600",
  },
  cream: {
    bg: "bg-pastel-cream-warm/95",
    border: "border-amber-300/60",
    badge: "bg-white/85 text-amber-800",
    tape: "bg-pastel-peach/90",
    accent: "text-amber-700",
  },
  mint: {
    bg: "bg-pastel-mint/90",
    border: "border-pastel-mint-deep/50",
    badge: "bg-white/80 text-emerald-800",
    tape: "bg-pastel-pink/90",
    accent: "text-emerald-700",
  },
};

// ============================================================================
// DEFINISI BUNGA ASCII (Array string per bunga agar mudah diwarnai per baris)
// ============================================================================
export type AsciiFlowerSpec = {
  label: string;
  headLines: string[];
  stemLines: string[];
  headColorClass: string;
  stemColorClass: string;
};

export const ASCII_FLOWERS: Record<FlowerType, AsciiFlowerSpec> = {
  tulip: {
    label: "Tulip Pink",
    headLines: [" .-. ", "(   )", " `-´ "],
    stemLines: ["  |  ", " \\|/ ", "  |  "],
    headColorClass: "text-pink-500",
    stemColorClass: "text-emerald-500",
  },
  sunflower: {
    label: "Bunga Matahari",
    headLines: [" \\|/ ", "-(*)-", " /|\\ "],
    stemLines: ["  |  ", " \\|  ", "  |  "],
    headColorClass: "text-amber-500",
    stemColorClass: "text-emerald-600",
  },
  lavender: {
    label: "Lavender",
    headLines: [" .*. ", " *:* ", " .*. "],
    stemLines: ["  |  ", "  |/ ", "  |  "],
    headColorClass: "text-purple-500",
    stemColorClass: "text-emerald-500",
  },
  daisy: {
    label: "Daisy Mint",
    headLines: [" .o. ", "o(O)o", " 'o' "],
    stemLines: ["  |  ", " /|  ", "  |  "],
    headColorClass: "text-teal-500",
    stemColorClass: "text-emerald-600",
  },
  cherry: {
    label: "Sakura Peach",
    headLines: [" .@. ", "@(*)@", " '@' "],
    stemLines: ["  |  ", " \\|/ ", "  |  "],
    headColorClass: "text-rose-400",
    stemColorClass: "text-emerald-500",
  },
  rose: {
    label: "Mawar Hangat",
    headLines: [" ,., ", "(@_@)", " `-' "],
    stemLines: ["  |  ", " /|\\ ", "  |  "],
    headColorClass: "text-orange-500",
    stemColorClass: "text-emerald-600",
  },
  lily: {
    label: "Lili Pastel",
    headLines: [" \\_/ ", "( * )", " / \\ "],
    stemLines: ["  |  ", "  |\\ ", "  |  "],
    headColorClass: "text-fuchsia-500",
    stemColorClass: "text-emerald-500",
  },
};
