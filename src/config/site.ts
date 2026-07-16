/**
 * ARYA — Central site configuration.
 * All editable content lives here. Replace placeholders with real data before deployment.
 */

export const siteConfig = {
  name: "ARYA",
  roleLabel: "WEB DEVELOPER / DIGITAL BUILDER",
  url: "https://arya.aryariap.my.id",
  portfolioUrl: "https://portfolio.aryariap.my.id",

  // Contact — REPLACE WITH REAL VALUES BEFORE DEPLOYMENT
  contact: {
    whatsappNumber: "6281234567890", // international format, no +
    whatsappDisplay: "+62 812-3456-7890",
    whatsappLink: "https://wa.me/6281234567890",
    email: "hello@aryariap.my.id",
  },

  // Social — REPLACE WITH REAL VALUES
  social: {
    github: "https://github.com/aryariap",
    instagram: "https://instagram.com/aryariap",
    tiktok: "",
  },

  // Availability
  availabilityStatus: "AVAILABLE FOR SELECTED PROJECTS",
  availabilityDotColor: "teal", // teal | yellow | coral

  showTestimonials: false, // Set true ONLY after real testimonials are added

  metaDescription:
    "ARYA — web developer & digital builder. Website, redesign, refactor, custom web application, dashboard, bot WhatsApp/Discord/Telegram, integrasi AI, dan automasi bisnis. Dibangun sesuai kebutuhan nyata.",

  aboutShort:
    "Web developer yang tertarik pada website, sistem digital, automation, bots, dan penerapan AI.",

  primaryStatement: "WEBSITES. SYSTEMS. BOTS. AI. BUILT TO ACTUALLY WORK.",
  supportingStatement:
    "Saya membantu bisnis, komunitas, dan individu membangun website, memperbaiki sistem lama, mengembangkan bot, serta menerapkan automasi dan AI sesuai kebutuhan nyata.",
} as const;

export type SiteConfig = typeof siteConfig;

/* ---------------- Navigation ---------------- */
export const navLinks = [
  { label: "Services", href: "#services", id: "services" },
  { label: "Work", href: "#work", id: "work" },
  { label: "Process", href: "#process", id: "process" },
  { label: "About", href: "#about", id: "about" },
  { label: "FAQ", href: "#faq", id: "faq" },
] as const;

/* ---------------- Hero ---------------- */
export const hero = {
  intro: "Hi, saya Arya.",
  headlineLines: ["WEBSITES, BOTS,", "AND SYSTEMS", "THAT ACTUALLY WORK."],
  paragraph:
    "Dari landing page dan redesign hingga dashboard, chatbot WhatsApp, Discord bot, integrasi AI, dan automasi bisnis—dibangun sesuai kebutuhan, bukan sekadar terlihat keren.",
  primaryCta: { label: "MULAI PROYEK", href: "#start-project" },
  secondaryCta: { label: "LIHAT PORTFOLIO", href: siteConfig.portfolioUrl, external: true },
  techLabels: [
    "WEB DEVELOPMENT",
    "AUTOMATION",
    "AI INTEGRATION",
    "BASED IN INDONESIA",
    "WORKING REMOTELY",
  ],
} as const;

/* ---------------- Trust strip ---------------- */
export const trustStrip = {
  items: [
    "WEBSITE DEVELOPMENT",
    "REDESIGN",
    "CUSTOM SYSTEMS",
    "BOTS",
    "AI",
    "AUTOMATION",
  ],
  subtext: "DIRECT COMMUNICATION. CLEAR SCOPE. REALISTIC DELIVERY.",
} as const;

/* ---------------- Tech stack band ---------------- */
export type TechItem = {
  name: string;
  category: "Frontend" | "Backend" | "Bot" | "AI" | "Infra";
  status: "adopted" | "trialing" | "exploring";
};
export const techStack: TechItem[] = [
  { name: "Next.js", category: "Frontend", status: "adopted" },
  { name: "React", category: "Frontend", status: "adopted" },
  { name: "TypeScript", category: "Frontend", status: "adopted" },
  { name: "Tailwind CSS", category: "Frontend", status: "adopted" },
  { name: "Node.js", category: "Backend", status: "adopted" },
  { name: "Prisma", category: "Backend", status: "adopted" },
  { name: "SQLite / Postgres", category: "Backend", status: "adopted" },
  { name: "REST API", category: "Backend", status: "adopted" },
  { name: "WhatsApp API", category: "Bot", status: "adopted" },
  { name: "Discord.js", category: "Bot", status: "adopted" },
  { name: "Telegram Bot API", category: "Bot", status: "adopted" },
  { name: "Socket.IO", category: "Bot", status: "trialing" },
  { name: "LLM API", category: "AI", status: "adopted" },
  { name: "RAG Pipeline", category: "AI", status: "trialing" },
  { name: "Vector Search", category: "AI", status: "exploring" },
  { name: "Prompt Workflow", category: "AI", status: "trialing" },
  { name: "Vercel", category: "Infra", status: "adopted" },
  { name: "Cloudflare", category: "Infra", status: "trialing" },
  { name: "GitHub Actions", category: "Infra", status: "adopted" },
  { name: "Caddy", category: "Infra", status: "adopted" },
];

/* ---------------- Pricing / package guide ---------------- */
export type Package = {
  key: string;
  name: string;
  label: string;
  tagline: string;
  includes: string[];
  note: string;
  accent: "teal" | "yellow" | "coral";
  highlighted?: boolean;
};

export const packages: Package[] = [
  {
    key: "starter",
    name: "STARTER",
    label: "WEBSITE / LANDING",
    tagline: "Untuk kebutuhan online presence yang jelas dan cepat.",
    includes: [
      "Landing page atau website sederhana",
      "Responsif desktop & mobile",
      "Basic SEO & metadata",
      "Form kontak / WhatsApp",
      "Deployment ke hosting",
      "Bug-fix warranty singkat",
    ],
    note: "Biaya domain & hosting terpisah. Estimasi setelah brief.",
    accent: "teal",
  },
  {
    key: "build",
    name: "BUILD",
    label: "SYSTEM / BOT / INTEGRATION",
    tagline: "Untuk custom system, bot, dashboard, atau integrasi API.",
    includes: [
      "Ruang lingkup & arsitektur",
      "Frontend + backend sesuai kebutuhan",
      "Database & API integration",
      "Bot atau automation flow",
      "Testing sebelum launch",
      "Dokumentasi dasar & handover",
      "Garansi bug-fix lebih panjang",
    ],
    note: "Biaya API, model AI, dan layanan pihak ketiga umumnya terpisah.",
    accent: "yellow",
    highlighted: true,
  },
  {
    key: "custom",
    name: "CUSTOM",
    label: "COMPLEX / EXPERIMENTAL",
    tagline: "Untuk proyek kompleks yang butuh technical review dulu.",
    includes: [
      "Technical review & explorasi",
      "Arsitektur multi-sistem",
      "Integrasi AI / automation lanjut",
      "Proof of concept bila perlu",
      "Timeline bertahap",
      "Dokumentasi teknis menyeluruh",
    ],
    note: "Harga & waktu ditentukan setelah pemeriksaan awal.",
    accent: "coral",
  },
];

/* ---------------- Package comparison features ---------------- */
export type PackageFeature = {
  feature: string;
  starter: boolean | "partial";
  build: boolean | "partial";
  custom: boolean | "partial";
};

export const packageFeatures: PackageFeature[] = [
  { feature: "Landing page / website", starter: true, build: true, custom: true },
  { feature: "Responsif desktop & mobile", starter: true, build: true, custom: true },
  { feature: "Basic SEO & metadata", starter: true, build: true, custom: true },
  { feature: "Form kontak / WhatsApp", starter: true, build: true, custom: true },
  { feature: "Deployment ke hosting", starter: true, build: true, custom: true },
  { feature: "Frontend + backend", starter: false, build: true, custom: true },
  { feature: "Database & API integration", starter: false, build: true, custom: true },
  { feature: "Bot / automation flow", starter: false, build: true, custom: true },
  { feature: "Admin panel / dashboard", starter: false, build: "partial", custom: true },
  { feature: "AI integration", starter: false, build: "partial", custom: true },
  { feature: "Technical review", starter: false, build: false, custom: true },
  { feature: "Proof of concept", starter: false, build: false, custom: true },
  { feature: "Bug-fix warranty singkat", starter: true, build: true, custom: true },
  { feature: "Bug-fix warranty panjang", starter: false, build: true, custom: true },
  { feature: "Dokumentasi dasar", starter: true, build: true, custom: true },
  { feature: "Dokumentasi teknis menyeluruh", starter: false, build: false, custom: true },
  { feature: "Maintenance opsional", starter: "partial", build: "partial", custom: true },
  { feature: "Source code handover", starter: true, build: true, custom: true },
];

/* ---------------- Services ---------------- */
export type Service = {
  index: string;
  title: string;
  description: string;
  examples: string[];
  accent: "cobalt" | "yellow" | "teal" | "coral";
  icon: "window" | "refresh" | "bot" | "spark" | "link";
};

export const services: Service[] = [
  {
    index: "01",
    title: "Website Development",
    description:
      "Landing page, company profile, website sekolah, katalog, portal, dashboard, hingga aplikasi web khusus.",
    examples: [
      "Landing pages",
      "Company profiles",
      "School websites",
      "Hospitality websites",
      "Portfolio websites",
      "Registration systems",
      "Product catalogues",
      "Custom web applications",
    ],
    accent: "cobalt",
    icon: "window",
  },
  {
    index: "02",
    title: "Redesign & Refactor",
    description:
      "Memperbarui tampilan, memperbaiki responsivitas, merapikan kode, meningkatkan performa, atau membangun ulang sistem lama.",
    examples: [
      "Website redesign",
      "Responsive fixes",
      "Code refactoring",
      "Debugging",
      "Performance optimization",
      "Technology migration",
      "AI-builder project cleanup",
    ],
    accent: "yellow",
    icon: "refresh",
  },
  {
    index: "03",
    title: "Bots & Chat Systems",
    description:
      "Bot WhatsApp, Discord, dan Telegram untuk balasan otomatis, ticketing, notifikasi, moderasi, atau kebutuhan komunitas.",
    examples: [
      "WhatsApp automation",
      "Discord moderation bots",
      "Ticketing bots",
      "Telegram notifications",
      "Automated replies",
      "Admin escalation",
      "AI-assisted chat",
    ],
    accent: "teal",
    icon: "bot",
  },
  {
    index: "04",
    title: "AI Integration",
    description:
      "Chatbot knowledge base, rekomendasi balasan admin, analisis dokumen, klasifikasi pesan, rangkuman, dan workflow berbasis AI.",
    examples: [
      "Website AI chatbot",
      "Knowledge-base assistant",
      "AI admin reply suggestions",
      "Document analysis",
      "Message classification",
      "Content generation",
      "AI workflow",
    ],
    accent: "coral",
    icon: "spark",
  },
  {
    index: "05",
    title: "Automation & Integrations",
    description:
      "Menghubungkan website, database, API, Google services, email, maps, CRM, dan layanan eksternal lainnya.",
    examples: [
      "API integrations",
      "Google services",
      "Email automation",
      "Database workflows",
      "Maps integration",
      "CRM integration",
      "External business tools",
    ],
    accent: "cobalt",
    icon: "link",
  },
];

/* ---------------- What Can We Build ---------------- */
export type BuildItem = {
  index: string;
  name: string;
  explanation: string;
  useCase: string;
  category: "Website" | "System" | "Bot" | "AI" | "Automation";
};

export const buildItems: BuildItem[] = [
  { index: "01", name: "LANDING PAGE", explanation: "Satu halaman fokus konversi untuk produk, event, atau kampanye.", useCase: "Peluncuran produk / pendaftaran event", category: "Website" },
  { index: "02", name: "BUSINESS WEBSITE", explanation: "Website bisnis lengkap dengan profil, layanan, dan kontak.", useCase: "UMKM / agensi / studio", category: "Website" },
  { index: "03", name: "COMPANY PROFILE", explanation: "Menampilkan identitas, visi, tim, dan layanan perusahaan.", useCase: "Perusahaan / startup", category: "Website" },
  { index: "04", name: "SCHOOL WEBSITE", explanation: "Informasi sekolah, pengumuman, dan portal sederhana.", useCase: "Sekolah / yayasan", category: "Website" },
  { index: "05", name: "HOTEL WEBSITE", explanation: "Website hotel dengan kamar, fasilitas, dan reservasi.", useCase: "Hotel / villa / penginapan", category: "Website" },
  { index: "06", name: "PRODUCT CATALOGUE", explanation: "Katalog produk dengan kategori, pencarian, dan detail.", useCase: "Distributor / toko", category: "Website" },
  { index: "07", name: "REGISTRATION SYSTEM", explanation: "Sistem pendaftaran dengan validasi dan ekspor data.", useCase: "Event / beasiswa / seleksi", category: "System" },
  { index: "08", name: "ADMIN DASHBOARD", explanation: "Dashboard admin untuk mengelola data dan operasional.", useCase: "Operasional tim / internal", category: "System" },
  { index: "09", name: "INTERNAL BUSINESS SYSTEM", explanation: "Sistem internal untuk alur kerja dan pencatatan bisnis.", useCase: "Manajemen proses internal", category: "System" },
  { index: "10", name: "CUSTOM WEB APPLICATION", explanation: "Aplikasi web khusus sesuai kebutuhan dan alur bisnis.", useCase: "Kebutuhan spesifik yang unik", category: "System" },
  { index: "11", name: "WHATSAPP BOT", explanation: "Bot WhatsApp untuk balasan otomatis dan notifikasi.", useCase: "Customer service / komunitas", category: "Bot" },
  { index: "12", name: "DISCORD BOT", explanation: "Bot Discord untuk moderasi, ticketing, dan utilitas.", useCase: "Komunitas / server Discord", category: "Bot" },
  { index: "13", name: "TELEGRAM BOT", explanation: "Bot Telegram untuk notifikasi dan interaksi otomatis.", useCase: "Notifikasi / grup komunitas", category: "Bot" },
  { index: "14", name: "AI CHATBOT", explanation: "Chatbot berbasis AI untuk menjawab pertanyaan pengunjung.", useCase: "Support website / produk", category: "AI" },
  { index: "15", name: "KNOWLEDGE-BASE ASSISTANT", explanation: "Asisten AI yang menjawab dari dokumen atau basis pengetahuan.", useCase: "Dokumen internal / FAQ", category: "AI" },
  { index: "16", name: "DOCUMENT PROCESSING SYSTEM", explanation: "Sistem yang membaca, mengklasifikasi, dan merangkum dokumen.", useCase: "Proses dokumen berulang", category: "AI" },
  { index: "17", name: "AUTOMATED CONTENT WORKFLOW", explanation: "Otomatisasi alur konten dari input hingga publikasi.", useCase: "Tim konten / media", category: "Automation" },
  { index: "18", name: "API INTEGRATION", explanation: "Menghubungkan berbagai layanan melalui API pihak ketiga.", useCase: "Sinkronisasi multi-platform", category: "Automation" },
];

/* ---------------- Selected Work ---------------- */
export type Project = {
  id: string;
  title: string;
  type: string;
  problem: string;
  built: string;
  tech: string[];
  status: "SHIPPED" | "IN PROGRESS" | "PROTOTYPE" | "PLACEHOLDER";
  filter: "Websites" | "Systems" | "Bots" | "AI" | "Experiments";
  href: string;
  layout: "featured" | "side" | "experiment";
  accent: "cobalt" | "yellow" | "teal" | "coral";
  isPlaceholder?: boolean;
};

export const projects: Project[] = [
  {
    id: "featured-01",
    title: "[NAMA PROYEK]",
    type: "FEATURED / WEBSITE + SYSTEM",
    problem:
      "[Deskripsi masalah klien dan konteks proyek. Ganti dengan ringkasan singkat kebutuhan nyata.]",
    built:
      "[Apa yang dibangun Arya: struktur halaman, fitur utama, integrasi, dan hasil akhir. Tulis setelah proyek selesai.]",
    tech: ["Next.js", "TypeScript", "Tailwind", "Prisma"],
    status: "PLACEHOLDER",
    filter: "Websites",
    href: siteConfig.portfolioUrl,
    layout: "featured",
    accent: "cobalt",
    isPlaceholder: true,
  },
  {
    id: "side-01",
    title: "[NAMA PROYEK]",
    type: "BOT / AUTOMATION",
    problem: "[Ringkas masalah dan kebutuhan otomasi.]",
    built: "[Apa yang dibangun dan alur kerjanya.]",
    tech: ["Node.js", "WhatsApp API"],
    status: "PLACEHOLDER",
    filter: "Bots",
    href: siteConfig.portfolioUrl,
    layout: "side",
    accent: "teal",
    isPlaceholder: true,
  },
  {
    id: "side-02",
    title: "[NAMA PROYEK]",
    type: "AI INTEGRATION",
    problem: "[Ringkas kebutuhan AI pada sistem.]",
    built: "[Bagaimana AI diintegrasikan dan dipakai.]",
    tech: ["LLM", "RAG", "API"],
    status: "PLACEHOLDER",
    filter: "AI",
    href: siteConfig.portfolioUrl,
    layout: "side",
    accent: "coral",
    isPlaceholder: true,
  },
  {
    id: "exp-01",
    title: "[EXPERIMENT]",
    type: "PROTOTYPE",
    problem: "[Eksperimen teknis / proof of concept.]",
    built: "[Apa yang dicoba dan dipelajari.]",
    tech: ["Experimental"],
    status: "PROTOTYPE",
    filter: "Experiments",
    href: siteConfig.portfolioUrl,
    layout: "experiment",
    accent: "yellow",
    isPlaceholder: true,
  },
];

export const projectFilters = ["All", "Websites", "Systems", "Bots", "AI", "Experiments"] as const;

/* ---------------- Testimonials ---------------- */
export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  projectType: string;
  projectLink?: string;
  label: string;
  isPlaceholder?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "PLACEHOLDER — REPLACE WITH REAL TESTIMONIAL. Tulis feedback asli dari klien setelah proyek selesai.",
    name: "[Nama Klien]",
    role: "[Peran / Bisnis]",
    projectType: "Website Project",
    projectLink: siteConfig.portfolioUrl,
    label: "VERIFIED CLIENT",
    isPlaceholder: true,
  },
];

/* ---------------- Why Arya ---------------- */
export const whyArya = [
  {
    index: "01",
    title: "ONE PERSON, CLEAR RESPONSIBILITY",
    description:
      "Proyek ditangani langsung oleh orang yang berdiskusi, merancang, dan mengembangkan sistemnya.",
  },
  {
    index: "02",
    title: "VISUAL AND TECHNICAL",
    description:
      "Tidak hanya membuat tampilan. Struktur, performa, database, integrasi, dan deployment juga diperhatikan.",
  },
  {
    index: "03",
    title: "BUILT AROUND THE ACTUAL NEED",
    description:
      "Solusi dipilih berdasarkan kebutuhan proyek, bukan memaksakan satu template atau teknologi.",
  },
  {
    index: "04",
    title: "HONEST PROJECT SCOPE",
    description:
      "Fitur, batas pekerjaan, biaya pihak ketiga, risiko integrasi, dan kebutuhan eksplorasi dijelaskan sejak awal.",
  },
] as const;

/* ---------------- Client Deliverables ---------------- */
export const clientDeliverables = [
  "Project scope and feature specification",
  "Website or system structure",
  "Page and user-flow planning",
  "Visual direction",
  "Custom interface implementation",
  "Responsive desktop and mobile experience",
  "Frontend development",
  "Backend development when required",
  "Database integration when required",
  "API integration when required",
  "Basic SEO setup",
  "Metadata and social sharing setup",
  "Testing before launch",
  "Bug fixing before handover",
  "Deployment assistance",
  "Source-code handover based on agreement",
  "Access and credential handover",
  "Basic usage documentation",
  "Post-launch bug warranty based on the selected package",
] as const;

export const deliverablesNote =
  "Final deliverables mengikuti ruang lingkup proyek yang disepakati. Biaya domain, hosting, API, model AI, plugin berbayar, dan layanan pihak ketiga dijelaskan secara terpisah.";

/* ---------------- What I Handle ---------------- */
export const whatIHandle = [
  "Memahami kebutuhan proyek",
  "Menentukan ruang lingkup",
  "Menyusun struktur halaman",
  "Menyusun alur pengguna",
  "Menentukan arah visual",
  "Membantu copywriting dasar",
  "Mendesain antarmuka",
  "Mengembangkan frontend",
  "Mengembangkan backend",
  "Menyiapkan database",
  "Menghubungkan API",
  "Menguji desktop dan mobile",
  "Deployment ke hosting",
  "Menyiapkan dokumentasi",
  "Melakukan handover",
] as const;

/* ---------------- Project Categories ---------------- */
export const projectCategories = [
  {
    key: "core",
    title: "CORE SERVICES",
    label: "READY TO BUILD",
    description: "Layanan yang sudah memiliki alur pengerjaan yang jelas.",
    examples: [
      "Website development",
      "Website redesign",
      "Refactoring",
      "Responsive fixes",
      "Dashboard",
      "CRUD system",
      "Database-backed application",
      "Deployment",
    ],
    accent: "teal" as const,
  },
  {
    key: "custom",
    title: "CUSTOM SOLUTIONS",
    label: "REQUIRES TECHNICAL REVIEW",
    description:
      "Kebutuhan khusus yang dikerjakan setelah pemeriksaan teknis dan pembahasan ruang lingkup.",
    examples: [
      "Payment gateway",
      "Google integrations",
      "Existing codebase continuation",
      "Multi-platform automation",
      "Custom APIs",
      "CRM integration",
      "Advanced Discord bots",
      "Complex third-party services",
    ],
    accent: "yellow" as const,
  },
  {
    key: "experimental",
    title: "EXPERIMENTAL BUILDS",
    label: "RESEARCH AND PROTOTYPE",
    description:
      "Solusi baru yang membutuhkan riset, proof of concept, dan pengujian tambahan.",
    examples: [
      "Multi-agent AI",
      "Advanced business automation",
      "New third-party platforms",
      "Unusual integrations",
      "Complex AI workflows",
    ],
    accent: "coral" as const,
  },
] as const;

/* ---------------- Process ---------------- */
export const processSteps = [
  {
    index: "01",
    title: "DISCUSS",
    description:
      "Kita membahas kebutuhan, tujuan, referensi, target pengguna, kondisi sistem saat ini, dan batas proyek.",
  },
  {
    index: "02",
    title: "DEFINE",
    description:
      "Ruang lingkup, fitur, biaya, teknologi, timeline, revisi, serta hasil akhir ditentukan sebelum pengerjaan.",
  },
  {
    index: "03",
    title: "DESIGN & BUILD",
    description:
      "Antarmuka dibuat, sistem dikembangkan, dan perkembangan proyek ditunjukkan secara bertahap.",
  },
  {
    index: "04",
    title: "TEST & LAUNCH",
    description:
      "Sistem diuji, diperbaiki, dipublikasikan, lalu diserahkan bersama akses dan dokumentasi yang diperlukan.",
  },
] as const;

/* ---------------- Existing Project Review ---------------- */
export const existingReview = {
  heading: "PUNYA WEBSITE ATAU SOURCE CODE LAMA?",
  description:
    "Saya juga menerima redesign, debugging, refactor, migrasi, serta pengembangan proyek yang sebelumnya dikerjakan pihak lain. Estimasi biaya dan waktu diberikan setelah pemeriksaan awal terhadap sistem.",
  cta: "MINTA TECHNICAL REVIEW",
  disclaimer:
    "Existing codebases are reviewed before scope, pricing, and timeline are confirmed.",
} as const;

/* ---------------- Budget estimator ---------------- */
// Honest rough ranges. Multipliers are indicative, not quoted prices.
export type EstimateOption = {
  key: string;
  label: string;
  base: number; // base cost in IDR (juta = millions)
  days: number; // base days
};

export const estimateProjectTypes: EstimateOption[] = [
  { key: "landing", label: "Landing Page", base: 2.5, days: 5 },
  { key: "website", label: "Business Website", base: 5, days: 10 },
  { key: "redesign", label: "Redesign", base: 4, days: 8 },
  { key: "refactor", label: "Refactor / Debug", base: 3, days: 6 },
  { key: "dashboard", label: "Dashboard / System", base: 9, days: 18 },
  { key: "webapp", label: "Custom Web App", base: 12, days: 24 },
  { key: "wabot", label: "WhatsApp Bot", base: 4, days: 8 },
  { key: "discordbot", label: "Discord / Telegram Bot", base: 3.5, days: 7 },
  { key: "aichat", label: "AI Chatbot", base: 7, days: 14 },
  { key: "automation", label: "Automation / Integration", base: 6, days: 12 },
];

export type EstimateFeature = {
  key: string;
  label: string;
  addCost: number; // additional cost in juta
  addDays: number;
};

export const estimateFeatures: EstimateFeature[] = [
  { key: "auth", label: "Login / Auth", addCost: 1.5, addDays: 3 },
  { key: "database", label: "Database / CRUD", addCost: 2, addDays: 4 },
  { key: "payment", label: "Payment Gateway", addCost: 2.5, addDays: 4 },
  { key: "ai", label: "AI Integration", addCost: 3, addDays: 5 },
  { key: "admin", label: "Admin Panel", addCost: 2, addDays: 4 },
  { key: "multilang", label: "Multi-language", addCost: 1, addDays: 2 },
  { key: "seo", label: "Advanced SEO", addCost: 0.8, addDays: 1 },
  { key: "analytics", label: "Analytics / Tracking", addCost: 0.5, addDays: 1 },
  { key: "wa", label: "WhatsApp Integration", addCost: 1.5, addDays: 2 },
  { key: "api", label: "Third-party API", addCost: 1.8, addDays: 3 },
];

export const estimateTimelineOptions = [
  { key: "rush", label: "Rush (< 1 minggu)", multiplier: 1.4 },
  { key: "normal", label: "Normal (2–4 minggu)", multiplier: 1 },
  { key: "flex", label: "Fleksibel (> 1 bulan)", multiplier: 0.9 },
] as const;

export const estimateDisclaimer =
  "Angka di atas adalah perkiraan kasar berdasarkan jenis proyek, fitur, dan timeline yang dipilih. Estimasi akurat diberikan setelah brief dan pemeriksaan kebutuhan. Biaya domain, hosting, API, model AI, dan layanan pihak ketiga umumnya ditanggung terpisah oleh klien.";

/* ---------------- Responsibility matrix ---------------- */
export type ResponsibilityRow = {
  task: string;
  arya: "full" | "partial" | "none";
  client: "full" | "partial" | "none";
};

export const responsibilityMatrix: ResponsibilityRow[] = [
  { task: "Memahami kebutuhan & ruang lingkup", arya: "full", client: "partial" },
  { task: "Menyusun struktur & alur halaman", arya: "full", client: "none" },
  { task: "Desain antarmuka (UI)", arya: "full", client: "partial" },
  { task: "Konten utama (teks, gambar, brand)", arya: "partial", client: "full" },
  { task: "Pengembangan frontend", arya: "full", client: "none" },
  { task: "Pengembangan backend & database", arya: "full", client: "none" },
  { task: "Integrasi API & layanan pihak ketiga", arya: "full", client: "partial" },
  { task: "Akses akun / API / platform", arya: "none", client: "full" },
  { task: "Pengujian (desktop & mobile)", arya: "full", client: "partial" },
  { task: "Deployment ke hosting", arya: "full", client: "partial" },
  { task: "Biaya domain, hosting, API", arya: "none", client: "full" },
  { task: "Dokumentasi & handover", arya: "full", client: "none" },
  { task: "Bug-fix warranty pasca-launch", arya: "full", client: "partial" },
  { task: "Konten update rutin (maintenance)", arya: "partial", client: "partial" },
];

/* ---------------- Project type comparison ---------------- */
export type ComparisonColumn = {
  key: string;
  name: string;
  tagline: string;
  accent: "cobalt" | "yellow" | "teal" | "coral";
  costRange: string;
  timeRange: string;
};

export type ComparisonCell = "full" | "partial" | "none" | "n/a";

export type ComparisonRow = {
  feature: string;
  cells: Record<string, ComparisonCell>;
};

export const comparisonColumns: ComparisonColumn[] = [
  {
    key: "website",
    name: "Website",
    tagline: "Landing / company profile / katalog",
    accent: "cobalt",
    costRange: "Rp 2.5–8 jt",
    timeRange: "5–14 hari",
  },
  {
    key: "webapp",
    name: "Web App",
    tagline: "Dashboard / sistem internal / CRUD",
    accent: "yellow",
    costRange: "Rp 9–25 jt",
    timeRange: "18–40 hari",
  },
  {
    key: "bot",
    name: "Bot",
    tagline: "WhatsApp / Discord / Telegram",
    accent: "teal",
    costRange: "Rp 3.5–10 jt",
    timeRange: "7–18 hari",
  },
  {
    key: "ai",
    name: "AI",
    tagline: "Chatbot / knowledge-base / workflow",
    accent: "coral",
    costRange: "Rp 7–20 jt",
    timeRange: "14–30 hari",
  },
];

export const comparisonRows: ComparisonRow[] = [
  {
    feature: "Menampilkan informasi bisnis",
    cells: { website: "full", webapp: "full", bot: "partial", ai: "partial" },
  },
  {
    feature: "Mengelola data / transaksi",
    cells: { website: "partial", webapp: "full", bot: "none", ai: "partial" },
  },
  {
    feature: "Balasan otomatis 24/7",
    cells: { website: "none", webapp: "partial", bot: "full", ai: "full" },
  },
  {
    feature: "Menjawab dari dokumen/basis pengetahuan",
    cells: { website: "none", webapp: "none", bot: "partial", ai: "full" },
  },
  {
    feature: "Login & autentikasi user",
    cells: { website: "partial", webapp: "full", bot: "none", ai: "partial" },
  },
  {
    feature: "Notifikasi real-time",
    cells: { website: "partial", webapp: "full", bot: "full", ai: "partial" },
  },
  {
    feature: "Integrasi API pihak ketiga",
    cells: { website: "partial", webapp: "full", bot: "full", ai: "full" },
  },
  {
    feature: "Dashboard admin",
    cells: { website: "partial", webapp: "full", bot: "partial", ai: "partial" },
  },
  {
    feature: "Skala ke pengguna besar",
    cells: { website: "full", webapp: "full", bot: "partial", ai: "partial" },
  },
  {
    feature: "Biaya awal ringan",
    cells: { website: "full", webapp: "none", bot: "full", ai: "partial" },
  },
];

/* ---------------- Transparency ---------------- */
export const transparencyPoints = [
  "WhatsApp automation dapat menggunakan koneksi web-based atau WhatsApp Business API resmi.",
  "Pilihan implementasi bergantung pada anggaran, kebutuhan keandalan, dan skala bisnis.",
  "Koneksi web-based WhatsApp umumnya kurang stabil dibanding API resmi.",
  "Biaya hosting, API, model AI, platform, dan layanan pihak ketiga dapat ditanggung terpisah oleh klien.",
  "AI membantu pekerjaan, tetapi tidak disajikan sebagai sistem yang sempurna atau tanpa kesalahan.",
  "AI tidak secara otomatis digambarkan sebagai sistem yang sepenuhnya otonom.",
  "Integrasi kompleks memerlukan akses ke akun, API, dokumentasi, atau platform milik klien.",
  "Keterbatasan platform pihak ketiga dapat memengaruhi hasil implementasi akhir.",
] as const;

/* ---------------- Post-launch support ---------------- */
export const postLaunchSupport = [
  "Bug-fix warranty",
  "Deployment assistance",
  "Basic content guidance",
  "Technical documentation",
  "Optional maintenance",
  "Optional feature development",
  "System monitoring depending on package",
] as const;

export const postLaunchNote =
  "Durasi garansi, cakupan maintenance, dan permintaan fitur tambahan mengikuti kesepakatan setiap proyek.";

/* ---------------- Project Fit ---------------- */
export const projectFit = {
  goodFit: [
    "Membutuhkan website baru",
    "Membutuhkan custom web system",
    "Website lama membutuhkan redesign",
    "Source code membutuhkan refactor",
    "Membutuhkan bot",
    "Membutuhkan AI integration",
    "Ingin mengotomatisasi pekerjaan berulang",
    "Bersedia menentukan ruang lingkup yang jelas",
    "Memahami bahwa layanan pihak ketiga mungkin memiliki biaya terpisah",
  ],
  requiresReview: [
    "Source code lama tanpa dokumentasi",
    "Deadline sangat singkat",
    "Sistem pembayaran kompleks",
    "Sistem finansial",
    "Automasi berskala besar",
    "Integrasi platform tidak resmi",
    "Multi-agent AI eksperimental",
    "Sistem dengan akses pihak ketiga yang terbatas",
    "Infrastruktur dengan traffic tinggi",
  ],
  notAccepted: [
    "Illegal automation",
    "Spam systems",
    "Credential theft",
    "Malicious bots",
    "Malware",
    "Exact cloning of another brand",
    "Pirated source code",
    "Unauthorized systems",
    "Fraudulent services",
  ],
} as const;

/* ---------------- Project fit quiz ---------------- */
export type QuizQuestion = {
  id: string;
  question: string;
  options: {
    label: string;
    recommendation: string;
    reason: string;
    accent: "cobalt" | "yellow" | "teal" | "coral";
  }[];
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "goal",
    question: "Apa tujuan utama proyekmu?",
    options: [
      {
        label: "Online presence / informasi",
        recommendation: "Website",
        reason: "Landing page atau company profile cocok untuk menampilkan informasi bisnis.",
        accent: "cobalt",
      },
      {
        label: "Otomatisasi pekerjaan berulang",
        recommendation: "Bot / Automation",
        reason: "Bot atau workflow otomatis menghemat waktu operasional.",
        accent: "teal",
      },
      {
        label: "Sistem internal / pengelolaan data",
        recommendation: "Custom System",
        reason: "Dashboard atau web app khusus untuk alur kerja internal.",
        accent: "yellow",
      },
      {
        label: "Asisten cerdas / jawaban otomatis",
        recommendation: "AI Integration",
        reason: "Chatbot AI atau knowledge-base untuk support otomatis.",
        accent: "coral",
      },
    ],
  },
  {
    id: "users",
    question: "Siapa pengguna utamanya?",
    options: [
      {
        label: "Pengunjung umum / calon klien",
        recommendation: "Website",
        reason: "Fokus pada tampilan, SEO, dan konversi publik.",
        accent: "cobalt",
      },
      {
        label: "Tim internal / admin",
        recommendation: "Custom System",
        reason: "Fokus pada efisiensi operasional dan pengelolaan data.",
        accent: "yellow",
      },
      {
        label: "Pelanggan via chat (WA/Discord/Telegram)",
        recommendation: "Bot / Automation",
        reason: "Bot menjawab dan merutekan pertanyaan pelanggan 24/7.",
        accent: "teal",
      },
      {
        label: "Pengunjung yang butuh jawaban spesifik",
        recommendation: "AI Integration",
        reason: "AI chatbot menjawab dari basis pengetahuan Anda.",
        accent: "coral",
      },
    ],
  },
  {
    id: "data",
    question: "Bagaimana kebutuhan datanya?",
    options: [
      {
        label: "Statis / jarang berubah",
        recommendation: "Website",
        reason: "Konten yang diperbarui manual sesekali cukup dengan website.",
        accent: "cobalt",
      },
      {
        label: "Dinamis / banyak transaksi",
        recommendation: "Custom System",
        reason: "Database dan CRUD untuk data yang berubah terus-menerus.",
        accent: "yellow",
      },
      {
        label: "Pesan / notifikasi real-time",
        recommendation: "Bot / Automation",
        reason: "Bot memproses pesan dan notifikasi secara langsung.",
        accent: "teal",
      },
      {
        label: "Dokumen / basis pengetahuan",
        recommendation: "AI Integration",
        reason: "AI membaca dan menjawab dari dokumen Anda.",
        accent: "coral",
      },
    ],
  },
  {
    id: "budget",
    question: "Perkiraan anggaran?",
    options: [
      {
        label: "Ringan (< Rp 5 jt)",
        recommendation: "Website",
        reason: "Landing page sederhana masuk akal untuk anggaran awal.",
        accent: "cobalt",
      },
      {
        label: "Sedang (Rp 5–15 jt)",
        recommendation: "Bot / Automation",
        reason: "Bot atau automation memberi ROI cepat di rentang ini.",
        accent: "teal",
      },
      {
        label: "Menengah (Rp 15–30 jt)",
        recommendation: "Custom System",
        reason: "Sistem khusus dengan database & admin panel.",
        accent: "yellow",
      },
      {
        label: "Fleksibel (> Rp 30 jt)",
        recommendation: "AI Integration",
        reason: "Integrasi AI kompleks butuh investasi lebih, hasil lebih besar.",
        accent: "coral",
      },
    ],
  },
];

/* ---------------- Availability / capacity ---------------- */
export const availability = {
  slotsPerMonth: 3,
  slotsTaken: 1,
  currentMonth: "JULI 2026",
  nextOpenSlot: "AGUSTUS 2026",
} as const;

/* ---------------- About ---------------- */
export const about = {
  heading: "I BUILD THINGS FOR THE WEB.",
  copy: "Saya Arya, web developer yang tertarik pada website, sistem digital, automation, bots, dan penerapan AI. Saya mengerjakan proyek dari sisi visual hingga teknis, dengan fokus pada hasil yang jelas, dapat digunakan, dan sesuai kebutuhan nyata.",
  profile: [
    "Web Development",
    "UI Implementation",
    "Backend and Database",
    "API Integration",
    "Bots",
    "AI Integration",
    "Automation",
    "Deployment",
  ],
  cta: "EXPLORE MY PORTFOLIO",
} as const;

/* ---------------- Skills matrix (radar) ---------------- */
export type SkillArea = {
  name: string;
  short: string;
  level: number; // 1-5 (honest, not inflated)
  color: "cobalt" | "yellow" | "teal" | "coral";
};

export const skillAreas: SkillArea[] = [
  { name: "Web Development", short: "WEB", level: 5, color: "cobalt" },
  { name: "UI Implementation", short: "UI", level: 4, color: "teal" },
  { name: "Backend & Database", short: "BE", level: 4, color: "yellow" },
  { name: "API Integration", short: "API", level: 4, color: "coral" },
  { name: "Bots", short: "BOT", level: 4, color: "teal" },
  { name: "AI Integration", short: "AI", level: 3, color: "cobalt" },
  { name: "Automation", short: "AUTO", level: 4, color: "yellow" },
  { name: "Deployment", short: "DEP", level: 4, color: "coral" },
];

/* ---------------- FAQ ---------------- */
export const faq = [
  { q: "Apakah menerima proyek website baru?", a: "Ya. Saya menerima proyek website baru mulai dari landing page, company profile, katalog, hingga aplikasi web khusus. Ruang lingkup dan timeline disesuaikan dengan kebutuhan." },
  { q: "Apakah menerima redesign website lama?", a: "Ya. Redesign bisa mencakup tampilan, responsivitas, struktur, atau keseluruhan sistem. Kondisi website lama akan diperiksa terlebih dahulu." },
  { q: "Apakah bisa melanjutkan proyek developer lain?", a: "Bisa, asalkan source code, akses, dan dokumentasi minimum tersedia. Saya akan melakukan technical review sebelum menentukan ruang lingkup." },
  { q: "Apakah menerima proyek hasil AI builder?", a: "Ya. Saya membantu merapikan, memperbaiki, atau melanjutkan proyek yang dibuat dengan AI builder. Hasilnya tetap perlu ditinjau dan diuji." },
  { q: "Apakah bisa membuat bot WhatsApp?", a: "Bisa. Bot WhatsApp dapat menggunakan koneksi web-based atau WhatsApp Business API resmi. Pilihan bergantung pada kebutuhan keandalan dan skala." },
  { q: "Apa perbedaan WhatsApp Web automation dan API resmi?", a: "WhatsApp Web automation lebih cepat dan murah di awal, tetapi kurang stabil dan rentan pembatasan. API resmi lebih andal dan resmi, tetapi memerlukan persetujuan dan biaya Meta." },
  { q: "Apakah bisa membuat Discord atau Telegram bot?", a: "Bisa. Saya membuat bot Discord untuk moderasi, ticketing, dan utilitas, serta bot Telegram untuk notifikasi dan interaksi otomatis." },
  { q: "Apakah bisa mengintegrasikan AI?", a: "Bisa. AI bisa digunakan untuk chatbot, knowledge-base, klasifikasi pesan, analisis dokumen, dan workflow otomatis. Cakupan disesuaikan dengan kebutuhan dan ketersediaan data." },
  { q: "Apakah biaya hosting dan API sudah termasuk?", a: "Belum tentu. Biaya domain, hosting, API, model AI, dan layanan pihak ketiga biasanya ditanggung terpisah oleh klien, kecuali disepakati lain." },
  { q: "Apakah menerima maintenance?", a: "Ya, maintenance bisa disusun per paket. Cakupan dan durasi mengikuti kesepakatan proyek." },
  { q: "Berapa lama proses pengerjaannya?", a: "Biaya dan waktu pengerjaan bergantung pada kebutuhan, kompleksitas, kondisi sistem, serta layanan pihak ketiga yang digunakan." },
  { q: "Bagaimana sistem revisinya?", a: "Jumlah dan cakupan revisi ditentukan di tahap Define. Revisi di luar ruang lingkup dapat dikenakan biaya tambahan." },
  { q: "Apakah source code diberikan?", a: "Umumnya ya, sesuai kesepakatan. Detail handover source code dan akses dijelaskan sebelum pengerjaan dimulai." },
  { q: "Apakah bisa membuat fitur yang belum tercantum?", a: "Bisa, asalkan secara teknis memungkinkan. Fitur baru akan ditinjau untuk menentukan apakah masuk Core, Custom, atau Experimental." },
  { q: "Apakah menerima proyek dengan deadline pendek?", a: "Bisa, tergantung kompleksitas dan ketersediaan. Deadline sangat singkat masuk kategori Requires Review." },
  { q: "Bagaimana sistem pembayaran?", a: "Umumnya dilakukan bertahap: DP di awal dan pelunasan saat handover. Rincian disesuaikan per proyek." },
] as const;

/* ---------------- Final CTA ---------------- */
export const finalCta = {
  headlineLines: [
    "PUNYA IDE, SISTEM LAMA,",
    "ATAU PEKERJAAN YANG INGIN",
    "DIBUAT LEBIH OTOMATIS?",
  ],
  supporting:
    "Ceritakan kebutuhanmu. Saya akan membantu menentukan apakah solusinya berupa website, redesign, bot, automasi, integrasi AI, atau kombinasi beberapa sistem.",
  primary: { label: "CHAT VIA WHATSAPP", href: siteConfig.contact.whatsappLink, external: true },
  secondary: { label: "KIRIM PROJECT BRIEF", href: "#start-project" },
  additional: { label: "LIHAT PORTFOLIO", href: siteConfig.portfolioUrl, external: true },
} as const;

/* ---------------- Project Form ---------------- */
export const projectForm = {
  projectTypeOptions: [
    "Website baru",
    "Redesign",
    "Refactor atau debugging",
    "Custom web application",
    "Dashboard atau internal system",
    "WhatsApp bot",
    "Discord bot",
    "Telegram bot",
    "AI integration",
    "Automation",
    "API integration",
    "Belum yakin",
  ],
  budgetOptions: [
    "< Rp 3 jt",
    "Rp 3 – 7 jt",
    "Rp 7 – 15 jt",
    "Rp 15 – 30 jt",
    "> Rp 30 jt",
    "Belum tahu",
  ],
  timelineOptions: [
    "Secepatnya",
    "1 – 2 minggu",
    "3 – 4 minggu",
    "1 – 2 bulan",
    "> 2 bulan",
    "Fleksibel",
  ],
} as const;

/* ---------------- Footer ---------------- */
export const footer = {
  microcopy: "DESIGNED TO STAND OUT. BUILT TO KEEP WORKING.",
  links: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
  ],
} as const;

/* ---------------- Changelog / recent updates ---------------- */
export type ChangelogEntry = {
  date: string; // ISO date string
  version: string;
  title: string;
  type: "feature" | "fix" | "improve" | "note";
};

export const changelog: ChangelogEntry[] = [
  {
    date: "2026-07-16",
    version: "v1.4",
    title: "Command palette (Cmd+K), FAQ schema, changelog strip",
    type: "feature",
  },
  {
    date: "2026-07-16",
    version: "v1.3",
    title: "Dark mode, project fit quiz, share estimate, OG image",
    type: "feature",
  },
  {
    date: "2026-07-16",
    version: "v1.2",
    title: "Budget estimator, responsibility matrix, before/after slider",
    type: "feature",
  },
  {
    date: "2026-07-16",
    version: "v1.1",
    title: "Scroll progress, tech stack, packages, keyboard shortcuts",
    type: "feature",
  },
  {
    date: "2026-07-16",
    version: "v1.0",
    title: "Initial launch — 21 sections, neobrutalism design system",
    type: "note",
  },
];

export const showChangelog = true;

/* ---------------- Analytics ---------------- */
// Privacy-friendly local analytics (localStorage, no external service, no cookies).
// Events: button clicks, form interactions, command palette, copy-link, share, theme toggle.
export const enableAnalytics = true;

