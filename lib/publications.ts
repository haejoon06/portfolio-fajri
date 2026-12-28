export type PublicationType = "journal" | "community" | "thesis";

export type PublicationTopic =
  | "Quantum ML"
  | "Computer Vision"
  | "Machine Learning"
  | "Web Systems";

export type PublicationFilter = "all" | PublicationType;

export interface PublicationAuthor {
  name: string;
  given: string;
  family: string;
  isOwner?: boolean;
}

export interface PublicationLink {
  label: string;
  url: string;
}

export interface Publication {
  id: string;
  title: string;
  date: string; // ISO YYYY-MM-DD or YYYY-MM
  type: PublicationType;
  topics: PublicationTopic[];
  authors: PublicationAuthor[];
  venue: string;
  publisher: string;
  volume?: string;
  issue?: string;
  pages?: string;
  issn?: string;
  doi?: string;
  doiActive?: boolean;
  ojsStatsUrl?: string;
  summary: string;
  relatedProjectSlug?: string;
  links: PublicationLink[];
}

export const PUBLICATION_TYPES: Record<PublicationType, string> = {
  journal: "Jurnal Ilmiah",
  community: "Pengabdian",
  thesis: "Skripsi / Tugas Akhir"
};

export const PUBLICATION_FILTERS: ReadonlyArray<{
  id: PublicationFilter;
  label: string;
}> = [
  { id: "all", label: "Semua" },
  { id: "journal", label: PUBLICATION_TYPES.journal },
  { id: "community", label: PUBLICATION_TYPES.community },
  { id: "thesis", label: PUBLICATION_TYPES.thesis }
];

export const publications: Publication[] = [
  {
    id: "jacost-2026-yolo11s",
    title:
      "Evaluasi Komparatif Lima Klasifikator pada Sistem Deteksi Kelompok Pangan Dua Tahap Berbasis YOLO11s",
    date: "2026-12-24",
    type: "journal",
    topics: ["Computer Vision", "Machine Learning"],
    authors: [
      { name: "Kiki Ahmad Baihaqi", given: "Kiki Ahmad", family: "Baihaqi" },
      {
        name: "Fajri Yanuar Shiddiq Juanda",
        given: "Fajri Yanuar Shiddiq",
        family: "Juanda",
        isOwner: true
      },
      { name: "Ahmad Fauzi", given: "Ahmad", family: "Fauzi" },
      {
        name: "Hanny Hikmayanti Handayani",
        given: "Hanny Hikmayanti",
        family: "Handayani"
      }
    ],
    venue: "Journal of Applied Computer Science and Technology (JACOST)",
    publisher: "Indonesian Society of Applied Science (ISAS)",
    volume: "7",
    issue: "2",
    pages: "73-87",
    issn: "E-ISSN 2723-1453",
    doi: "10.52158/fxp6fa61",
    doiActive: true,
    summary:
      "Evaluasi komparatif lima arsitektur klasifikator pada pipeline deteksi kelompok pangan dua tahap berbasis detektor objek YOLO11s.",
    links: [{ label: "Baca via DOI", url: "https://doi.org/10.52158/fxp6fa61" }]
  },
  {
    id: "resti-2026-wongoji-quantum-htr",
    title:
      "Web-Based Wongoji Handwritten Text Recognition Using Hybrid Quantum-Classical Model",
    date: "2026-12-23",
    type: "journal",
    topics: ["Quantum ML", "Computer Vision", "Web Systems"],
    authors: [
      {
        name: "Fajri Yanuar Shiddiq Juanda",
        given: "Fajri Yanuar Shiddiq",
        family: "Juanda",
        isOwner: true
      },
      { name: "Ayu Ratna Juwita", given: "Ayu Ratna", family: "Juwita" },
      { name: "Kiki Ahmad Baihaqi", given: "Kiki Ahmad", family: "Baihaqi" }
    ],
    venue: "Jurnal RESTI (Rekayasa Sistem dan Teknologi Informasi)",
    publisher: "Ikatan Ahli Informatika Indonesia (IAII)",
    volume: "10",
    issue: "6",
    pages: "1800-1810",
    issn: "E-ISSN 2580-0760",
    doi: "10.29207/resti.v10i6.7827",
    doiActive: true,
    ojsStatsUrl: "https://jurnal.iaii.or.id/index.php/RESTI/article/view/7827",
    relatedProjectSlug: "quantum-htr",
    summary:
      "Pengenalan tulisan tangan aksara Hangeul pada kisi kertas Wongoji berbasis web menggunakan ekstraktor fitur klasik dan sirkuit kuantum variasional (hybrid quantum-classical).",
    links: [
      { label: "Baca via DOI", url: "https://doi.org/10.29207/resti.v10i6.7827" }
    ]
  },
  {
    id: "djtechno-2026-quantum-kernel-credit",
    title:
      "Data Transaksional Alternatif untuk Skoring Kredit Berorientasi NPL dengan Ensemble dan Quantum Kernel SVC",
    date: "2026-12-14",
    type: "journal",
    topics: ["Quantum ML", "Machine Learning"],
    authors: [
      { name: "Kiki Ahmad Baihaqi", given: "Kiki Ahmad", family: "Baihaqi" },
      { name: "Ahmad Fauzi", given: "Ahmad", family: "Fauzi" },
      {
        name: "Hanny Hikmayanti Handayani",
        given: "Hanny Hikmayanti",
        family: "Handayani"
      },
      {
        name: "Fajri Yanuar Shiddiq Juanda",
        given: "Fajri Yanuar Shiddiq",
        family: "Juanda",
        isOwner: true
      },
      {
        name: "Delvita Widaningsih Caniago",
        given: "Delvita Widaningsih",
        family: "Caniago"
      }
    ],
    venue: "Djtechno: Jurnal Teknologi Informasi",
    publisher: "Universitas Dharmawangsa",
    volume: "7",
    issue: "3",
    pages: "775-790",
    issn: "E-ISSN 2745-3758 · P-ISSN 2776-8546",
    doi: "10.46576/djtechno.v7i3.10044",
    doiActive: false,
    summary:
      "Pemodelan risiko kredit berorientasi Non-Performing Loan (NPL) pada data transaksional alternatif yang membandingkan ensemble boosting klasik, kalibrasi probabilitas, dan PennyLane GPU Quantum Kernel SVC.",
    links: [
      {
        label: "Artikel OJS",
        url: "https://jurnal.dharmawangsa.ac.id/index.php/djtechno/article/view/10044"
      }
    ]
  },
  {
    id: "abdima-2026-surat-desa-mekarjaya",
    title:
      "Perancangan dan Implementasi Sistem Informasi Pelayanan Surat Desa Berbasis Web untuk Meningkatkan Efektivitas Administrasi Pemerintah Desa Mekarjaya",
    date: "2026-08-31",
    type: "community",
    topics: ["Web Systems"],
    authors: [
      {
        name: "Fajri Yanuar Shiddiq Juanda",
        given: "Fajri Yanuar Shiddiq",
        family: "Juanda",
        isOwner: true
      },
      {
        name: "Avincennia Vindy Fitriana",
        given: "Avincennia Vindy",
        family: "Fitriana"
      }
    ],
    venue: "ABDIMA Jurnal Pengabdian Mahasiswa",
    publisher: "Universitas Buana Perjuangan Karawang",
    volume: "5",
    issue: "1",
    pages: "102-111",
    issn: "E-ISSN 2962-9942",
    relatedProjectSlug: "web-desa-mekarjaya",
    summary:
      "Digitalisasi pengajuan, verifikasi, dan pelacakan layanan surat menyurat warga Desa Mekarjaya berbasis web untuk meningkatkan transparansi dan efisiensi pelayanan publik.",
    links: [
      {
        label: "Artikel OJS",
        url: "https://journal.ubpkarawang.ac.id/index.php/AJPM/article/view/13078"
      }
    ]
  },
  {
    id: "thesis-2026-quantum-hangeul-htr",
    title:
      "Penerapan Model Hybrid Kuantum-Klasik untuk Hangeul Handwritten Text Recognition pada Kertas Jawaban TOPIK II Berbasis Web",
    date: "2026-07",
    type: "thesis",
    topics: ["Quantum ML", "Computer Vision", "Web Systems"],
    authors: [
      {
        name: "Fajri Yanuar Shiddiq Juanda",
        given: "Fajri Yanuar Shiddiq",
        family: "Juanda",
        isOwner: true
      }
    ],
    venue:
      "Program Studi Teknik Informatika, Fakultas Ilmu Komputer, Universitas Buana Perjuangan Karawang",
    publisher: "Universitas Buana Perjuangan Karawang",
    relatedProjectSlug: "quantum-htr",
    summary:
      "Penelitian tugas akhir sarjana mengenai arsitektur hybrid quantum-classical untuk pengenalan tulisan tangan bahasa Korea pada lembar jawaban esai TOPIK II berbasis aplikasi web.",
    links: [
      {
        label: "Google Scholar",
        url: "https://scholar.google.com/citations?user=t_3EfiUAAAAJ&hl=id"
      }
    ]
  }
];

export const latestPublications: Publication[] = [...publications].sort((a, b) =>
  b.date.localeCompare(a.date)
);

export const PUBLICATION_IDS: ReadonlySet<string> = new Set(
  publications.map((pub) => pub.id)
);

function escapeBibtex(value: string): string {
  return value.replace(/[{}]/g, "");
}

function buildCiteKey(pub: Publication): string {
  const firstAuthor = pub.authors[0];
  const family = firstAuthor.family.toLowerCase().replace(/[^a-z]/g, "");
  const year = pub.date.slice(0, 4);
  const keyword = pub.id.split("-").slice(-1)[0] || "work";
  return `${family}${year}${keyword}`;
}

export function buildBibtex(pub: Publication): string {
  const authorStr = pub.authors.map((a) => `${a.family}, ${a.given}`).join(" and ");
  const year = pub.date.slice(0, 4);
  const primaryUrl = pub.links[0]?.url;

  if (pub.type === "thesis") {
    const lines = [
      `@misc{${buildCiteKey(pub)},`,
      `  author       = {${authorStr}},`,
      `  title        = {${escapeBibtex(pub.title)}},`,
      `  howpublished = {Undergraduate Thesis, ${escapeBibtex(pub.venue)}},`,
      `  year         = {${year}},`
    ];
    if (primaryUrl) {
      lines.push(`  url          = {${primaryUrl}}`);
    }
    lines.push("}");
    return lines.join("\n");
  }

  const lines = [
    `@article{${buildCiteKey(pub)},`,
    `  author    = {${authorStr}},`,
    `  title     = {${escapeBibtex(pub.title)}},`,
    `  journal   = {${escapeBibtex(pub.venue)}},`,
    `  year      = {${year}},`
  ];
  if (pub.volume) lines.push(`  volume    = {${pub.volume}},`);
  if (pub.issue) lines.push(`  number    = {${pub.issue}},`);
  if (pub.pages) lines.push(`  pages     = {${pub.pages.replace("-", "--")}},`);
  if (pub.publisher) lines.push(`  publisher = {${escapeBibtex(pub.publisher)}},`);
  if (pub.doi) lines.push(`  doi       = {${pub.doi}},`);
  if (primaryUrl) lines.push(`  url       = {${primaryUrl}}`);
  lines.push("}");
  return lines.join("\n");
}

function formatApaAuthor(author: PublicationAuthor): string {
  const initials = author.given
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => `${part[0].toUpperCase()}.`)
    .join(" ");
  return `${author.family}, ${initials}`;
}

export function buildApa(pub: Publication): string {
  const formattedAuthors = pub.authors.map(formatApaAuthor);
  const authorStr =
    formattedAuthors.length === 1
      ? formattedAuthors[0]
      : `${formattedAuthors.slice(0, -1).join(", ")}, & ${formattedAuthors[formattedAuthors.length - 1]}`;
  const year = pub.date.slice(0, 4);
  const volIssue = pub.volume ? `${pub.volume}${pub.issue ? `(${pub.issue})` : ""}` : "";
  const detail = [volIssue, pub.pages].filter(Boolean).join(", ");
  const referenceLink =
    pub.doi && pub.doiActive
      ? `https://doi.org/${pub.doi}`
      : pub.links[0]?.url ?? "";

  return [
    `${authorStr} (${year}). ${pub.title}.`,
    `${pub.venue}${detail ? `, ${detail}` : ""}.`,
    referenceLink
  ]
    .filter(Boolean)
    .join(" ");
}
