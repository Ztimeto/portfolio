export type Lang = "id" | "en";

export type ProjectCategory = "web-ai" | "product" | "data";

export type L10n = Record<Lang, string>;

export interface Project {
  id:
    | "lobi"
    | "flowboard"
    | "dataclean"
    | "scrapeflow"
    | "stockpulse"
    | "lofi"
    | "backlog";
  category: ProjectCategory;
  featured: boolean;
  status: L10n;
  title: string;
  summary: L10n;
  context: L10n;
  problem: L10n;
  solution: L10n;
  result: L10n;
  features: Record<Lang, string[]>;
  metrics: Record<Lang, string[]>;
  tech: string[];
  demoUrl?: string;
  sourceUrl?: string;
}

export const STORAGE_KEYS = {
  theme: "portfolio-theme",
  language: "portfolio-lang",
} as const;

export const profile = {
  name: "Ztimeto",
  role: {
    id: "Design Engineer & AI Web Developer",
    en: "Design Engineer & AI Web Developer",
  },
  location: {
    id: "Bandung, Indonesia",
    en: "Bandung, Indonesia",
  },
  availability: {
    id: "Tersedia untuk proyek baru",
    en: "Available for new projects",
  },
  email: "dev.nov911@gmail.com",
  github: "https://github.com/Ztimeto",
  // TODO(publikasi): isi URL LinkedIn asli; selama kosong tautannya tidak dirender.
  linkedin: "",
} as const;

export const projects: Project[] = [
  {
    id: "lobi",
    category: "web-ai",
    featured: true,
    status: {
      id: "Template Siap Pakai",
      en: "Live Template",
    },
    title: "Lobi",
    summary: {
      id: "Tim support bisa menjawab pertanyaan berulang dari dokumen klien sendiri tanpa jawaban karangan. Lobi mengecek status pesanan seperti ORD-1001 di dalam percakapan dan melayani ID | EN.",
      en: "Support teams can answer repeat questions from their own docs without made-up replies. Lobi checks order status like ORD-1001 inside the chat and handles ID | EN.",
    },
    context: {
      id: "Proyek mandiri · peran: desain, pengembangan, QA",
      en: "Independent project · role: design, development, QA",
    },
    problem: {
      id: "Tim support kewalahan menjawab pertanyaan yang berulang: ongkir, retur, dan status pesanan. Chatbot generik sering mengarang jawaban, sulit diganti warna dan bahasanya, dan butuh berminggu-minggu untuk dipasang di tiap klien.",
      en: "Support teams answer the same questions all day: shipping, returns, order status. Generic bots make things up, resist rebranding and language changes, and take weeks to install for each new client.",
    },
    solution: {
      id: "Lobi menjawab dari dokumen milik klien lewat RAG lokal (retrieval-augmented generation), lalu memanggil tool status pesanan saat pengguna menyebut nomor seperti ORD-1001. Tampilan dan bahasa bisa diganti tanpa menyentuh inti bot, dan pemasangan cukup satu skrip widget.js.",
      en: "Lobi answers from each client's own documents through local RAG (retrieval-augmented generation), then calls the order-status tool when someone mentions a number like ORD-1001. Look and language change without touching the bot core, and install takes a single widget.js line.",
    },
    result: {
      id: "Seluruh 30 skenario QA lulus, termasuk pencarian dokumen, cek pesanan, dan perpindahan bahasa. Widget terpasang dengan satu baris kode, dan kontras antarmuka memenuhi WCAG AA.",
      en: "All 30 QA scenarios pass, covering document retrieval, order lookup, and language switching. The widget installs with one line of code, and interface contrast meets WCAG AA.",
    },
    features: {
      id: [
        "RAG lokal untuk basis pengetahuan tiap klien",
        "Cek status pesanan langsung di percakapan (ORD-1001)",
        "Balasan dua bahasa: Indonesia dan Inggris",
        "Tema white-label yang bisa disesuaikan",
        "Embed satu baris lewat widget.js",
        "30 skenario QA untuk alur utama",
      ],
      en: [
        "Local RAG over each client's knowledge base",
        "In-chat order status lookup (ORD-1001)",
        "Bilingual replies in Indonesian and English",
        "Configurable white-label theme",
        "One-line embed through widget.js",
        "30 QA scenarios for the core flows",
      ],
    },
    metrics: {
      id: ["30/30 QA Pass", "1-Line Embed", "WCAG AA"],
      en: ["30/30 QA Pass", "1-Line Embed", "WCAG AA"],
    },
    tech: ["Next.js 16", "TypeScript", "Tailwind v4", "RAG", "OpenAI / Gemini"],
    demoUrl: "https://ai-chatbot-beta-inky-17.vercel.app/",
    sourceUrl: "https://github.com/Ztimeto/ai-chatbot",
  },
  {
    id: "flowboard",
    category: "web-ai",
    featured: false,
    status: {
      id: "Selesai",
      en: "Completed",
    },
    title: "Flowboard",
    summary: {
      id: "Papan Kanban dan ruang kerja tim yang bergerak bersamaan: kartu yang digeser satu orang langsung terlihat oleh rekan lain, dan analitik dihitung dari papan yang sama. Tiga peran menjaga hak baca dan tulis tetap rapi.",
      en: "A Kanban board and team workspace that move together: a card dragged by one person shows up for teammates right away, and analytics come from the same board. Three roles keep read and write access tidy.",
    },
    context: {
      id: "Proyek mandiri · peran: full-stack & realtime",
      en: "Independent project · role: full-stack & realtime",
    },
    problem: {
      id: "Papan tugas tim sering tertinggal dari kenyataan: perubahan baru terlihat setelah refresh, angka progres dihitung manual, dan hak akses hanya diatur di tampilan tanpa dijaga server.",
      en: "Team boards fall behind reality: changes show up only after a refresh, progress numbers get counted by hand, and access rules live in the interface instead of being enforced by the server.",
    },
    solution: {
      id: "Flowboard memakai React dan Socket.IO untuk menyiarkan perubahan papan, kolom, komentar, dan kehadiran secara real-time dengan pembaruan optimistis yang kembali aman bila API gagal. Backend Express menyimpan data di SQLite, menjaga peran owner, member, dan viewer di setiap endpoint, lalu meminta layanan FastAPI + pandas menghitung analitik.",
      en: "Flowboard uses React and Socket.IO to broadcast board, column, comment, and presence changes in real time, with optimistic updates that roll back safely when the API fails. An Express backend stores data in SQLite, enforces owner, member, and viewer roles on every endpoint, and asks a FastAPI + pandas service to calculate analytics.",
    },
    result: {
      id: "Perubahan rekan lain muncul di bawah satu detik tanpa refresh. Completion rate, cycle time, throughput tujuh hari, dan beban kerja per orang keluar dari satu sumber data, sementara viewer benar-benar tidak bisa menulis karena server menolak dengan 403.",
      en: "Teammates' changes appear within a second without a refresh. Completion rate, cycle time, seven-day throughput, and per-person workload all come from one source of data, while viewers truly cannot write because the server returns 403.",
    },
    features: {
      id: [
        "Papan Kanban empat kolom dengan drag-and-drop optimistis",
        "Sinkronisasi real-time lewat Socket.IO dan indikator kehadiran",
        "Tiga peran: owner, member, viewer, dijaga di API",
        "Analitik completion rate, cycle time, dan throughput 7 hari",
        "Command palette (Ctrl/⌘ + K) untuk cari tugas dan pindah tampilan",
        "Komentar, log aktivitas, dan tema gelap bergaya Apple",
      ],
      en: [
        "Four-column Kanban board with optimistic drag-and-drop",
        "Real-time sync over Socket.IO with presence indicators",
        "Three roles: owner, member, viewer, enforced in the API",
        "Analytics for completion rate, cycle time, and 7-day throughput",
        "Command palette (Ctrl/⌘ + K) to find tasks and switch views",
        "Comments, activity log, and a dark Apple-inspired theme",
      ],
    },
    metrics: {
      id: ["Realtime Socket.IO", "3 Peran", "Analitik pandas"],
      en: ["Socket.IO Realtime", "3 Roles", "pandas Analytics"],
    },
    tech: ["React 18", "TypeScript", "Node.js", "Socket.IO", "FastAPI", "SQLite"],
    demoUrl: "",
    sourceUrl: "https://github.com/Ztimeto/flowboard",
  },
  {
    id: "dataclean",
    category: "data",
    featured: false,
    status: {
      id: "Selesai",
      en: "Completed",
    },
    title: "DataClean Studio",
    summary: {
      id: "CSV atau Excel yang berantakan bisa diunggah, dibersihkan lewat beberapa sakelar, lalu diunduh kembali bersama catatan perubahan per kolom. Skor kualitas 0-100 menunjukkan selisih sebelum dan sesudah tanpa file keluar dari server lokal.",
      en: "A messy CSV or Excel file goes in, gets cleaned through a few toggles, and comes back with a per-column record of what changed. A 0-100 quality score shows the before and after, with no file leaving the local server.",
    },
    context: {
      id: "Proyek mandiri · peran: backend & data",
      en: "Independent project · role: backend & data",
    },
    problem: {
      id: "Membersihkan data biasanya berarti menggabungkan banyak rumus dan langkah manual: hapus duplikat, rapikan spasi, samakan format tanggal, lalu mengulang semuanya untuk file berikutnya tanpa jejak apa yang berubah.",
      en: "Cleaning data usually means stitching together formulas and manual steps: remove duplicates, trim whitespace, normalize dates, then repeat it all for the next file with no record of what changed.",
    },
    solution: {
      id: "DataClean Studio membungkus pandas dalam satu alur FastAPI: unggah file atau pakai dataset contoh, nyalakan aturan yang dibutuhkan, dan lihat pratinjau 15 baris pertama serta rincian perubahan tiap kolom. Hasilnya bisa diunduh sebagai CSV atau Excel dengan header bergaya, freeze panes, filter, dan lebar kolom otomatis.",
      en: "DataClean Studio wraps pandas in one FastAPI flow: upload a file or use the sample dataset, switch on the rules you need, and see a preview of the first 15 rows plus a change breakdown for each column. The result downloads as CSV or Excel with a styled header, frozen panes, filters, and auto-sized columns.",
    },
    result: {
      id: "Pekerjaan bersih-bersih yang dulu berulang sekarang cukup satu unggahan. Pengguna melihat skor kualitas naik dari sebelum ke sesudah dan tahu persis kolom mana yang berubah, sementara file hanya disimpan di memori dan kedaluwarsa setelah satu jam.",
      en: "Cleanup that used to be repetitive now takes one upload. Users see the quality score rise from before to after and know exactly which columns changed, while files stay in memory only and expire after an hour.",
    },
    features: {
      id: [
        "Unggah CSV/Excel atau coba dataset contoh",
        "Sakelar aturan: duplikat, spasi, email, tanggal, header",
        "Skor kualitas 0-100 sebelum dan sesudah",
        "Pratinjau 15 baris dan rincian perubahan per kolom",
        "Ekspor CSV atau Excel dengan freeze panes dan filter",
        "File diproses lokal di memori, kedaluwarsa 1 jam",
      ],
      en: [
        "Upload CSV/Excel or try the sample dataset",
        "Rule toggles: duplicates, whitespace, emails, dates, headers",
        "0-100 quality score before and after",
        "15-row preview and per-column change breakdown",
        "CSV or Excel export with frozen panes and filters",
        "Files processed locally in memory, expiring after 1 hour",
      ],
    },
    metrics: {
      id: ["Skor 0-100", "Ekspor CSV + Excel", "Proses Lokal"],
      en: ["0-100 Score", "CSV + Excel Export", "Local Processing"],
    },
    tech: ["Python", "FastAPI", "pandas", "openpyxl", "Jinja2", "Tailwind CSS"],
    demoUrl: "",
    sourceUrl: "https://github.com/Ztimeto/dataclean-studio",
  },
  {
    id: "scrapeflow",
    category: "data",
    featured: false,
    status: {
      id: "Selesai",
      en: "Completed",
    },
    title: "ScrapeFlow Analytics",
    summary: {
      id: "Pilih jumlah halaman, jalankan scraper, dan seluruh katalog buku masuk ke dashboard dengan harga, rating, dan stok. Angka ringkasan dihitung pandas, lalu hasil yang sama bisa diunduh sebagai CSV atau Excel.",
      en: "Pick a page count, run the scraper, and a whole book catalog lands on a dashboard with prices, ratings, and stock. pandas computes the summary numbers, and the same result can be downloaded as CSV or Excel.",
    },
    context: {
      id: "Proyek mandiri · peran: scraping & dashboard",
      en: "Independent project · role: scraping & dashboard",
    },
    problem: {
      id: "Memantau harga dan rating puluhan buku secara manual lambat dan mudah salah ketik. Data yang tersebar di banyak halaman juga sulit diubah menjadi ringkasan yang bisa dibandingkan antarjalankan.",
      en: "Tracking prices and ratings across dozens of books by hand is slow and error-prone. Data spread over many pages is also hard to turn into a summary that can be compared between runs.",
    },
    solution: {
      id: "Scraper FastAPI mengambil halaman books.toscrape.com satu per satu dengan requests dan BeautifulSoup, mengubah harga, rating bintang, dan teks ketersediaan menjadi baris terstruktur. pandas menyusun KPI—total buku, harga rata-rata, stok, rata-rata rating, dan sebaran rating—sementara Chart.js menampilkannya di dashboard dan endpoint ekspor menyiapkan CSV atau Excel.",
      en: "A FastAPI scraper walks books.toscrape.com page by page with requests and BeautifulSoup, turning prices, star ratings, and availability text into structured rows. pandas builds the KPIs—total books, average price, stock, average rating, and rating distribution—Chart.js renders them on the dashboard, and export endpoints prepare CSV or Excel.",
    },
    result: {
      id: "Dua halaman katalog selesai dalam hitungan detik menjadi 40 baris siap pakai dengan rata-rata harga £35,07 dan rating 2,9. Batas waktu 15 detik per halaman mengubah situs yang lambat menjadi jawaban 502 yang jelas, bukan proses menggantung.",
      en: "Two catalog pages turn into 40 ready-to-use rows in seconds, with an average price of £35.07 and an average rating of 2.9. A 15-second timeout per page turns a slow site into a clear 502 response instead of a hanging request.",
    },
    features: {
      id: [
        "Ambil 1, 2, 3, atau 5 halaman books.toscrape.com",
        "Parse judul, harga, rating bintang, dan teks stok",
        "KPI total buku, rata-rata harga, stok, dan rating",
        "Grafik sebaran rating dan ringkasan harga",
        "Ekspor hasil terakhir ke CSV atau Excel",
        "Batas waktu 15 detik per halaman dengan error 502 yang jelas",
      ],
      en: [
        "Scrape 1, 2, 3, or 5 pages of books.toscrape.com",
        "Parse titles, prices, star ratings, and stock text",
        "KPIs for total books, average price, stock, and rating",
        "Rating distribution chart and price summary",
        "Export the last scrape to CSV or Excel",
        "15-second timeout per page with a clear 502 error",
      ],
    },
    metrics: {
      id: ["5 Halaman", "KPI + Grafik", "Ekspor CSV/XLSX"],
      en: ["5 Pages", "KPIs + Charts", "CSV/XLSX Export"],
    },
    tech: ["Python", "FastAPI", "Requests", "BeautifulSoup", "pandas", "Chart.js"],
    demoUrl: "",
    sourceUrl: "https://github.com/Ztimeto/scrapeflow-analytics",
  },
  {
    id: "stockpulse",
    category: "data",
    featured: false,
    status: {
      id: "Selesai",
      en: "Completed",
    },
    title: "StockPulse API",
    summary: {
      id: "API inventaris untuk produk, kategori, dan pergerakan stok yang langsung memberi angka yang dibutuhkan dashboard: nilai inventaris, produk stok menipis, dan rekap per kategori. Baca terbuka, tulis diamankan token JWT.",
      en: "An inventory API for products, categories, and stock movements that returns the numbers a dashboard needs: inventory value, low-stock products, and a per-category breakdown. Reads are public and writes are protected by JWT.",
    },
    context: {
      id: "Proyek mandiri · peran: backend & API",
      en: "Independent project · role: backend & API",
    },
    problem: {
      id: "Stok barang sering dicatat di spreadsheet yang terpisah dari aplikasi penjualan. Tidak ada satu sumber yang bisa ditanya soal sisa stok, nilai inventaris, atau produk yang perlu segera diisi ulang.",
      en: "Stock levels often live in a spreadsheet detached from the rest of the app. There is no single source to ask about remaining units, inventory value, or products that need restocking.",
    },
    solution: {
      id: "StockPulse API menyusun kategori, produk, dan pergerakan stok di atas FastAPI, SQLAlchemy, dan SQLite dengan validasi Pydantic. Endpoint daftar mendukung pencarian nama atau SKU, filter kategori dan stok menipis, serta paginasi; penyesuaian stok masuk/keluar ditolak bila akan membuat stok negatif, dan query analitik merangkum total unit, nilai inventaris, serta rekap per kategori.",
      en: "StockPulse API models categories, products, and stock movements on FastAPI, SQLAlchemy, and SQLite with Pydantic validation. List endpoints support name or SKU search, category and low-stock filters, and pagination; stock in/out adjustments are rejected if they would push stock below zero, and an analytics query sums units, inventory value, and per-category totals.",
    },
    result: {
      id: "Data demo berisi 15 produk di 4 kategori langsung menghasilkan ringkasan 280 unit, nilai inventaris Rp46.406.000, dan 5 produk stok menipis. Dokumentasi Swagger di /docs dan landing page yang membaca angka nyata membuat API bisa dicoba tanpa menulis klien lebih dulu.",
      en: "The demo dataset of 15 products across 4 categories immediately yields 280 units, IDR 46,406,000 in inventory value, and 5 low-stock products. Swagger docs at /docs and a landing page that reads live numbers make the API easy to try before writing a client.",
    },
    features: {
      id: [
        "CRUD kategori dan produk dengan SKU unik",
        "Pergerakan stok masuk/keluar, menolak stok minus",
        "Cari nama/SKU, filter kategori, filter low-stock, paginasi",
        "Ringkasan analitik: unit, nilai inventaris, stok menipis",
        "Tulis dilindungi JWT (HS256), baca terbuka",
        "Swagger UI /docs, ReDoc /redoc, OpenAPI /openapi.json",
      ],
      en: [
        "Category and product CRUD with unique SKUs",
        "Stock in/out movements that reject negative stock",
        "Search by name/SKU, filter by category and low stock, paginate",
        "Analytics summary: units, inventory value, low-stock count",
        "Writes protected by JWT (HS256), public reads",
        "Swagger UI /docs, ReDoc /redoc, OpenAPI /openapi.json",
      ],
    },
    metrics: {
      id: ["REST + JWT", "15 Produk Demo", "Swagger /docs"],
      en: ["REST + JWT", "15 Demo Products", "Swagger /docs"],
    },
    tech: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "Pydantic", "JWT"],
    demoUrl: "",
    sourceUrl: "https://github.com/Ztimeto/stockpulse-api",
  },
  {
    id: "lofi",
    category: "product",
    featured: false,
    status: {
      id: "Selesai",
      en: "Completed",
    },
    title: "Lo-Fi Focus Studio",
    summary: {
      id: "Sesi fokus yang tetap utuh setelah refresh: timer Pomodoro, trek favorit, dan pemutar musik dalam satu layar. Pilih playlist Audius atau radio live, lalu campur suara ambien tanpa keluar dari mode fokus.",
      en: "A focus session that survives a refresh: Pomodoro timer, favorite tracks, and music player in one screen. Pick Audius playlists or live radio, then mix ambient sound without leaving focus mode.",
    },
    context: {
      id: "Proyek mandiri · peran: desain, pengembangan",
      en: "Independent project · role: design, development",
    },
    problem: {
      id: "Sesi fokus paling mudah rusak oleh hal kecil: timer yang kembali ke nol setelah refresh, kontrol musik yang terpisah dari timer, dan suara latar yang harus diatur dari tab lain.",
      en: "Focus sessions break on small things: a timer that resets after a refresh, music controls living apart from the timer, and background sound you have to manage from another tab.",
    },
    solution: {
      id: "Semua kebutuhan sesi fokus dikumpulkan dalam satu layar: Audius untuk playlist, Radio Browser untuk siaran live, empat soundscape suara ambien lewat Web Audio API, dan Pomodoro yang menyimpan sisa waktunya. Media Session membuat kontrol tetap muncul di layar kunci, dan loop lembut di perangkat menjadi cadangan saat Audius tidak tersedia.",
      en: "Every part of a focus session sits on one screen: Audius for playlists, Radio Browser for live stations, four ambient soundscapes through the Web Audio API, and a Pomodoro timer that saves its remaining time. Media Session keeps controls on the lock screen, and a soft on-device loop covers when Audius is unreachable.",
    },
    result: {
      id: "Timer, trek, dan favorit tetap ada setelah refresh. Pengguna bisa mengganti sumber audio tanpa keluar dari mode fokus, dan kontrol dari perangkat tetap sinkron dengan pemutar.",
      en: "Timer, track, and favorites survive a refresh. Users can switch audio sources without leaving focus mode, and device-level controls stay in sync with the player.",
    },
    features: {
      id: [
        "Pemutar Audius dan Radio Browser Live",
        "Mixer empat soundscape suara ambien (Web Audio API)",
        "Pomodoro dengan sisa waktu tersimpan",
        "Loop ambien cadangan saat Audius tidak tersedia",
        "Daftar trek favorit",
        "Kontrol sistem lewat Media Session API",
      ],
      en: [
        "Audius and Radio Browser Live playback",
        "Four-soundscape ambient mixer with Web Audio API",
        "Pomodoro timer that resumes after refresh",
        "Ambient fallback loop when Audius is unreachable",
        "Saved favorite tracks",
        "System controls through the Media Session API",
      ],
    },
    metrics: {
      id: ["Pomodoro tahan refresh", "Mixer 4 suara", "Media Session"],
      en: ["Refresh-proof Pomodoro", "4-sound mixer", "Media Session"],
    },
    tech: [
      "Next.js 16",
      "TypeScript",
      "Tailwind v4",
      "Web Audio API",
      "Media Session API",
      "Audius",
    ],
    demoUrl: "",
    sourceUrl: "https://github.com/Ztimeto/musicplayer",
  },
  {
    id: "backlog",
    category: "product",
    featured: false,
    status: {
      id: "Selesai",
      en: "Completed",
    },
    title: "Game Backlog & Deal Tracker",
    summary: {
      id: "Diskon game, backlog pribadi, dan wishlist dengan target harga ada di satu katalog. Harga terbaru muncul di kartu, tiap game punya status, rating 1-5, dan catatan progres, dan seluruh data tetap di perangkat lewat backup JSON.",
      en: "Game deals, a personal backlog, and a target-price wishlist share one catalog. Current prices show up on each card, every game gets a status, a 1-5 rating, and progress notes, and all data stays on-device with a JSON backup.",
    },
    context: {
      id: "Proyek mandiri · peran: desain, pengembangan",
      en: "Independent project · role: design, development",
    },
    problem: {
      id: "Diskon game muncul sebentar dan tersebar di banyak toko. Daftar backlog biasa tidak tahu harga sedang turun, sementara catatan progres tersebar di aplikasi lain.",
      en: "Game deals vanish fast and scatter across stores. A plain backlog list has no idea a price just dropped, while progress notes end up in yet another app.",
    },
    solution: {
      id: "Satu katalog yang menggabungkan data CheapShark dengan backlog pribadi. Setiap game punya status, rating 1-5, dan catatan progres, diskon terbaru langsung terlihat di kartu, dan wishlist membandingkan harga saat ini dengan target. Semua data tersimpan di localStorage dengan ekspor-impor JSON yang tervalidasi.",
      en: "One catalog pairs CheapShark data with a personal backlog. Every game gets a status, a 1-5 rating, and progress notes, current deals show up on the card, and the wishlist compares the live price against your target. Everything stays in localStorage with validated JSON export and import.",
    },
    result: {
      id: "Keputusan beli jadi lebih cepat karena harga, diskon, dan status backlog ada di layar yang sama. Data tetap di perangkat pengguna dan bisa dipindahkan kapan saja lewat satu file JSON.",
      en: "Buying decisions take less time because price, discount, and backlog status sit on one screen. The data stays on the user's device and moves between browsers through a single JSON file.",
    },
    features: {
      id: [
        "Katalog game dari CheapShark API, diperbarui tiap 30 menit",
        "Pelacak diskon real-time dengan filter toko dan harga",
        "Wishlist dengan target harga",
        "Status Playing, Completed, On Hold, Dropped + rating 1-5",
        "Catatan progres per game dan undo saat menghapus",
        "Ekspor-impor backup JSON yang tervalidasi",
      ],
      en: [
        "Game catalog from the CheapShark API, refreshed every 30 minutes",
        "Live discount tracker with store and price filters",
        "Wishlist with target prices",
        "Playing, Completed, On Hold, Dropped status + 1-5 rating",
        "Progress notes per game and undo on delete",
        "Validated JSON backup export and import",
      ],
    },
    metrics: {
      id: ["-75% Deal", "Rating 1-5", "Backup JSON"],
      en: ["-75% Deal", "1-5 Rating", "JSON Backup"],
    },
    tech: ["Next.js 16", "TypeScript", "Tailwind v4", "CheapShark API", "localStorage"],
    demoUrl: "",
    sourceUrl: "https://github.com/Ztimeto/game-tracker",
  },
];

const idCopy = {
  skipToContent: "Lewati ke konten utama",
  nav: {
    primary: "Navigasi utama",
    work: "Proyek",
    capabilities: "Kemampuan",
    contact: "Kontak",
    switchToDark: "Gunakan mode gelap",
    switchToLight: "Gunakan mode terang",
    language: "Pilih bahasa",
  },
  hero: {
    badge: "Tersedia untuk freelance & kolaborasi",
    title: ["Web cepat.", "Antarmuka tenang.", "AI yang siap kerja."],
    subtitle:
      "Design engineer di Bandung. Saya bangun produk web dari alur pertama sampai rilis: ringan dibuka, jelas dipakai, dan tidak berisik.",
    viewWork: "Lihat Karya",
    copyEmail: "Salin Email",
    copied: "Tersalin!",
    copyFailed: "Gagal menyalin",
    copyManual: "Coba lagi atau salin manual:",
  },
  work: {
    title: "Tujuh proyek. Satu standar: enak dipakai.",
    subtitle:
      "Dari chatbot white-label dan papan Kanban real-time sampai alat pembersih data, scraper, API inventaris, pemutar lo-fi, dan pelacak backlog game. Buka kartu mana pun untuk melihat masalah, cara saya menyelesaikannya, dan hasilnya.",
    filterLabel: "Saring proyek berdasarkan kategori",
    filters: {
      all: "Semua",
      "web-ai": "Web & AI",
      product: "Produk",
      data: "Data",
    },
    featured: "Unggulan",
    open: "Lihat studi kasus",
  },
  dialog: {
    close: "Tutup",
    problem: "Masalah",
    solution: "Solusi",
    result: "Hasil",
    highlights: "Sorotan",
    features: "Fitur utama",
    stack: "Tech stack",
    liveDemo: "Live Demo",
    sourceCode: "Source Code",
  },
  capabilities: {
    title: "Dari ide mentah sampai rilis yang rapi.",
    subtitle:
      "Saya bisa masuk di bagian mana pun, tetapi paling berguna saat memegang alur penuh dari antarmuka sampai data.",
    items: [
      {
        title: "Frontend & UI Craft",
        body: "Antarmuka yang rapi soal tipografi, kontras, dan ritme ruang. Konsisten di setiap ukuran layar, dengan fokus yang jelas dan target sentuh yang nyaman.",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Apple HIG"],
      },
      {
        title: "AI & Integrasi Web",
        body: "Chatbot dan fitur AI yang menjawab dari data Anda sendiri, bukan mengarang. Cukup tempel satu skrip atau sambungkan API, lalu ukur kualitas jawabannya.",
        tags: ["RAG ringan", "OpenAI API", "Gemini API", "widget.js"],
      },
      {
        title: "Otomasi & Data",
        body: "Logika spreadsheet yang berantakan dipindahkan ke skrip yang bisa dijalankan ulang. Hasilnya sama setiap kali, mudah dicek, dan tidak bergantung pada satu file Excel.",
        tags: ["Python", "Excel ke skrip", "Data cleaning"],
      },
    ],
  },
  contact: {
    title: "Punya ide? Mari bikin versi pertamanya.",
    body: "Saya terbuka untuk proyek freelance, kolaborasi produk, atau diskusi santai soal web dan AI. Ceritakan masalahnya, nanti saya bantu petakan langkah terkecil yang berguna.",
    emailLabel: "Email",
    copyEmail: "Salin Email",
    copied: "Tersalin!",
    copyFailed: "Gagal menyalin",
    copyManual: "Coba lagi atau salin manual:",
    elsewhere: "Atau temukan saya di",
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
  },
  footer: {
    line: "© 2026 Ztimeto · Dibuat di Bandung dengan Next.js dan Tailwind CSS.",
    top: "Kembali ke atas",
  },
  previews: {
    lobi: {
      agent: "Lobi",
      online: "Online",
      orderPrompt: "Halo, pesanan ORD-1001 sudah sampai mana?",
      orderReply:
        "ORD-1001 sedang dikirim. Estimasi tiba besok, 14.00 WIB.",
      orderStatus: "Dalam pengiriman",
      languagePrompt: "Can you switch to English?",
      languageReply:
        "Sure. ORD-1001 is on its way and should arrive tomorrow by 2 PM.",
      languageStatus: "In transit",
      quickOrder: "Cek ORD-1001",
      quickLanguage: "Balas bahasa Inggris",
      snippet: `<script src="/widget.js" data-client="toko-anda"></script>`,
      conversationLabel: "Pratinjau percakapan Lobi",
    },
    flowboard: {
      board: "Rilis Aplikasi Mobile",
      workspace: "Northwind Studio",
      presence: "3 online",
      columns: ["Antrean", "Proses", "Selesai"],
      counts: ["4", "3", "2"],
      cards: ["Rapikan onboarding", "Riset pengguna baru", "Rilis beta v1.2"],
      tags: ["Tinggi", "Sedang", "Selesai"],
      moved: "Maya memindahkan kartu",
    },
    dataclean: {
      file: "customers_messy.csv",
      fileType: "CSV → XLSX",
      scoreLabel: "Skor kualitas",
      beforeLabel: "Sebelum",
      afterLabel: "Sesudah",
      before: 62,
      after: 94,
      rules: ["Duplikat dihapus", "Email dirapikan", "Tanggal jadi ISO"],
    },
    scrapeflow: {
      source: "books.toscrape.com",
      pages: "2 halaman",
      kpis: [
        { label: "Buku", value: "40" },
        { label: "Rata-rata harga", value: "£35,07" },
        { label: "Rata-rata rating", value: "2,9" },
      ],
      chartLabel: "Sebaran rating",
      bars: [
        { label: "1", value: 5 },
        { label: "2", value: 7 },
        { label: "3", value: 12 },
        { label: "4", value: 9 },
        { label: "5", value: 7 },
      ],
      exportLabel: "Ekspor",
      exports: "CSV + Excel",
    },
    stockpulse: {
      method: "GET",
      endpoint: "/api/analytics/summary",
      status: "200 OK",
      lines: [
        "{",
        '  "total_products": 15,',
        '  "total_units": 280,',
        '  "low_stock_count": 5,',
        '  "total_inventory_value": 46406000',
        "}",
      ],
      footer: "5 produk stok menipis",
      auth: "JWT · Swagger /docs",
    },
    lofi: {
      audius: "Audius",
      radio: "Radio live",
      sourceLabel: "Pilih sumber audio",
      audiusTitle: "Hujan di Jendela",
      audiusArtist: "Audius · Lo-fi pick",
      radioTitle: "Senja di Bandung",
      radioArtist: "Radio Browser · Live",
      live: "LIVE",
      playerLabel: "Pratinjau pemutar Lo-Fi",
      play: "Lanjutkan animasi pemutar",
      pause: "Jeda animasi pemutar",
    },
    backlog: {
      title: "Hades",
      store: "Steam",
      discount: "-75%",
      price: "$6.24",
      oldPrice: "$24.99",
      rating: "4/5",
      ratingLabel: "Rating 4 dari 5",
      status: "Sedang dimainkan",
      progress: "12 jam",
    },
  },
};

export type Copy = typeof idCopy;

const enCopy: Copy = {
  skipToContent: "Skip to main content",
  nav: {
    primary: "Primary navigation",
    work: "Work",
    capabilities: "Capabilities",
    contact: "Contact",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    language: "Choose language",
  },
  hero: {
    badge: "Available for freelance & collaboration",
    title: ["Fast web.", "Calm interfaces.", "AI that gets used."],
    subtitle:
      "Design engineer based in Bandung. I build web products from first flow to release: quick to load, clear to use, and quiet where it counts.",
    viewWork: "View Work",
    copyEmail: "Copy Email",
    copied: "Copied!",
    copyFailed: "Copy failed",
    copyManual: "Try again or copy manually:",
  },
  work: {
    title: "Seven projects. One standard: it has to feel right to use.",
    subtitle:
      "From a white-label chatbot and realtime Kanban board to data cleaning, scraping, an inventory API, a lo-fi player, and a game backlog tracker. Open any card for the problem, how I approached it, and what came out.",
    filterLabel: "Filter projects by category",
    filters: {
      all: "All",
      "web-ai": "Web & AI",
      product: "Product",
      data: "Data",
    },
    featured: "Featured",
    open: "Open case study",
  },
  dialog: {
    close: "Close",
    problem: "Problem",
    solution: "Solution",
    result: "Result",
    highlights: "Highlights",
    features: "Key features",
    stack: "Tech stack",
    liveDemo: "Live Demo",
    sourceCode: "Source Code",
  },
  capabilities: {
    title: "From rough idea to a clean release.",
    subtitle:
      "I can step in anywhere, but I'm most useful when I own the whole path from interface to data.",
    items: [
      {
        title: "Frontend & UI Craft",
        body: "Interfaces with careful type, contrast, and spacing. Consistent at every screen size, with clear focus states and comfortable touch targets.",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "Apple HIG"],
      },
      {
        title: "AI & Web Integration",
        body: "Chatbots and AI features that answer from your own data instead of making things up. Drop in one script or connect an API, then measure answer quality.",
        tags: ["Lightweight RAG", "OpenAI API", "Gemini API", "widget.js"],
      },
      {
        title: "Automation & Data",
        body: "Messy spreadsheet logic moved into scripts you can rerun. The result stays the same every time, is easy to audit, and no longer depends on one Excel file.",
        tags: ["Python", "Spreadsheet to script", "Data cleaning"],
      },
    ],
  },
  contact: {
    title: "Got something in mind? Let's build the first version.",
    body: "I'm open to freelance projects, product collaborations, or a relaxed chat about web and AI. Tell me the problem, and I'll help map the smallest useful step.",
    emailLabel: "Email",
    copyEmail: "Copy Email",
    copied: "Copied!",
    copyFailed: "Copy failed",
    copyManual: "Try again or copy manually:",
    elsewhere: "Or find me on",
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
  },
  footer: {
    line: "© 2026 Ztimeto · Made in Bandung with Next.js and Tailwind CSS.",
    top: "Back to top",
  },
  previews: {
    lobi: {
      agent: "Lobi",
      online: "Online",
      orderPrompt: "Hi, where is my order ORD-1001?",
      orderReply:
        "ORD-1001 is on its way and should arrive tomorrow by 2 PM.",
      orderStatus: "In transit",
      languagePrompt: "Bisa lanjut dalam Bahasa Indonesia?",
      languageReply:
        "Tentu. ORD-1001 sedang dikirim dan diperkirakan tiba besok pukul 14.00 WIB.",
      languageStatus: "Dalam pengiriman",
      quickOrder: "Check ORD-1001",
      quickLanguage: "Reply in Indonesian",
      snippet: `<script src="/widget.js" data-client="your-store"></script>`,
      conversationLabel: "Preview of a Lobi conversation",
    },
    flowboard: {
      board: "Mobile App Launch",
      workspace: "Northwind Studio",
      presence: "3 online",
      columns: ["Backlog", "Doing", "Done"],
      counts: ["4", "3", "2"],
      cards: ["Tidy up onboarding", "New user research", "Ship beta v1.2"],
      tags: ["High", "Medium", "Done"],
      moved: "Maya moved a card",
    },
    dataclean: {
      file: "customers_messy.csv",
      fileType: "CSV → XLSX",
      scoreLabel: "Quality score",
      beforeLabel: "Before",
      afterLabel: "After",
      before: 62,
      after: 94,
      rules: ["Duplicates removed", "Emails normalized", "Dates standardized to ISO"],
    },
    scrapeflow: {
      source: "books.toscrape.com",
      pages: "2 pages",
      kpis: [
        { label: "Books", value: "40" },
        { label: "Avg. price", value: "£35.07" },
        { label: "Avg. rating", value: "2.9" },
      ],
      chartLabel: "Rating distribution",
      bars: [
        { label: "1", value: 5 },
        { label: "2", value: 7 },
        { label: "3", value: 12 },
        { label: "4", value: 9 },
        { label: "5", value: 7 },
      ],
      exportLabel: "Export",
      exports: "CSV + Excel",
    },
    stockpulse: {
      method: "GET",
      endpoint: "/api/analytics/summary",
      status: "200 OK",
      lines: [
        "{",
        '  "total_products": 15,',
        '  "total_units": 280,',
        '  "low_stock_count": 5,',
        '  "total_inventory_value": 46406000',
        "}",
      ],
      footer: "5 low-stock products",
      auth: "JWT · Swagger /docs",
    },
    lofi: {
      audius: "Audius",
      radio: "Live radio",
      sourceLabel: "Choose audio source",
      audiusTitle: "Rain on the Window",
      audiusArtist: "Audius · Lo-fi pick",
      radioTitle: "Bandung Dusk",
      radioArtist: "Radio Browser · Live",
      live: "LIVE",
      playerLabel: "Preview of the Lo-Fi player",
      play: "Resume player animation",
      pause: "Pause player animation",
    },
    backlog: {
      title: "Hades",
      store: "Steam",
      discount: "-75%",
      price: "$6.24",
      oldPrice: "$24.99",
      rating: "4/5",
      ratingLabel: "Rated 4 out of 5",
      status: "Now playing",
      progress: "12 hours",
    },
  },
};

export const copy: Record<Lang, Copy> = {
  id: idCopy,
  en: enCopy,
};

export type Filter = "all" | ProjectCategory;

export const filters: Filter[] = ["all", "web-ai", "product", "data"];
