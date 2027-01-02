export interface AcademicProfileLink {
  id: "orcid" | "scholar" | "github-research" | "github" | "linkedin";
  label: string;
  shortLabel: string;
  url: string;
  handle?: string;
}

export const academicProfiles: AcademicProfileLink[] = [
  {
    id: "orcid",
    label: "ORCID (0009-0007-8894-0265)",
    shortLabel: "ORCID",
    url: "https://orcid.org/0009-0007-8894-0265",
    handle: "0009-0007-8894-0265"
  },
  {
    id: "scholar",
    label: "Google Scholar",
    shortLabel: "Google Scholar",
    url: "https://scholar.google.com/citations?user=t_3EfiUAAAAJ&hl=id"
  },
  {
    id: "github-research",
    label: "GitHub Research (@haejoon06)",
    shortLabel: "GitHub Research",
    url: "https://github.com/haejoon06",
    handle: "@haejoon06"
  },
  {
    id: "github",
    label: "GitHub Dev (@fajrijuanda)",
    shortLabel: "GitHub",
    url: "https://github.com/fajrijuanda",
    handle: "@fajrijuanda"
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    shortLabel: "LinkedIn",
    url: "https://linkedin.com/in/fajri-yanuar-shiddiq-juanda-3054502b8"
  }
];

export const profile = {
  name: "Fajri Yanuar Shiddiq Juanda",
  brandShort: "Fajri Yanuar",
  role: "Full-Stack & Applied AI Engineer • Founding Tech Lead • Quantum ML Researcher",
  siteUrl: "https://portfolio-fajri.vercel.app",
  affiliation: "Universitas Buana Perjuangan Karawang",
  summary:
    "Full Stack & Mobile Developer sekaligus peneliti AI & Quantum Machine Learning — merancang aplikasi web/mobile siap produksi serta meneliti Hybrid Quantum-Classical Computing dan Computer Vision.",
  researchInterests: [
    "Quantum Machine Learning",
    "Hybrid Quantum-Classical Computing",
    "Computer Vision",
    "Software Engineering"
  ],
  academicProfiles,
  contact: {
    email: "fajriyanuar1@gmail.com",
    whatsapp: "https://wa.me/6285217861296",
    github: "https://github.com/fajrijuanda",
    githubResearch: "https://github.com/haejoon06",
    orcid: "https://orcid.org/0009-0007-8894-0265",
    scholar: "https://scholar.google.com/citations?user=t_3EfiUAAAAJ&hl=id",
    linkedin: "https://linkedin.com/in/fajri-yanuar-shiddiq-juanda-3054502b8"
  }
};

export type TeamMember = {
  name: string;
  role: string;
  linkedin: string;
  github?: string;
  githubResearch?: string;
  orcid?: string;
  scholar?: string;
  photo: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Fajri Yanuar Shiddiq Juanda",
    role: "Full-Stack & Applied AI Engineer • Founding Tech Lead • Quantum ML Researcher",
    linkedin: "https://linkedin.com/in/fajri-yanuar-shiddiq-juanda-3054502b8",
    github: "https://github.com/fajrijuanda",
    githubResearch: "https://github.com/haejoon06",
    orcid: "https://orcid.org/0009-0007-8894-0265",
    scholar: "https://scholar.google.com/citations?user=t_3EfiUAAAAJ&hl=id",
    photo: "/images/profile-fajri.png"
  }
];

export const education = [
  {
    institution: "Universitas Buana Perjuangan Karawang",
    program: "S1 Teknik Informatika (GPA 3.94)",
    period: "Sep 2022 - May 2026",
    description:
      "Lulusan Teknik Informatika dengan IPK 3.94, fokus pada software engineering, hybrid quantum-classical computing, computer vision, dan cloud deployment."
  },
  {
    institution: "SMAN 1 Karawang",
    program: "MIPA",
    period: "2016 - 2019",
    description: "Aktif di kegiatan berbasis komputer dan pengembangan problem solving."
  }
];

export const experiences = [
  {
    company: "Omnia Digital",
    role: "Founding Engineer & Technical Lead (CTO) · Remote",
    period: "Jul 2026 - Present",
    summary:
      "Memimpin arsitektur end-to-end platform SaaS ERP multi-industri Omnia (32+ modul/view POS, inventaris lintas cabang, HRIS/payroll, reservasi omnichannel, analitik) serta ekosistem referral commerce PT Amarta berbasis Next.js, React, dan TypeScript."
  },
  {
    company: "Klinik Permata Adinda",
    role: "Full Stack Developer (Remote / Flexible)",
    period: "May 2026 - Present",
    summary:
      "Mengembangkan dan memelihara sistem ERP klinik multi-cabang (registrasi pasien, rekam medis, farmasi, POS/kasir, keuangan, HRD, marketing, audit log, dan pelaporan)."
  },
  {
    company: "PT. Century Batteries Indonesia",
    role: "Web Developer Intern",
    period: "Feb 2025 - Aug 2025",
    summary:
      "Membangun CBI Supplier Portal dan CBI Vendor Audit Portal berbasis CodeIgniter 4 dan SQL Server."
  },
  {
    company: "MariBelajar (MSIB Batch 7)",
    role: "Data Analyst & AI Engineer",
    period: "Sep 2024 - Dec 2024",
    summary:
      "Membangun Echolytics untuk analisis sentimen berbasis RoBERTa NLP, crawling, dan visualisasi insight."
  }
];

export const skills = {
  dev: [
    "HTML",
    "CSS",
    "Python (Django)",
    "Go",
    "Laravel",
    "Next.js",
    "Flutter",
    "Ionic",
    "CodeIgniter",
    "Figma"
  ],
  devops: [
    "TypeScript",
    "FastAPI",
    "PostgreSQL (Neon)",
    "Docker",
    "GCP",
    "GitHub Actions"
  ],
  data: [
    "Python (PyTorch & PennyLane)",
    "Quantum Machine Learning",
    "Computer Vision (YOLO)",
    "Ensemble & Tabular ML",
    "SQL",
    "NoSQL"
  ],
  workflow: ["Git-based workflow"]
};

export const languages = [
  { name: "Indonesia", level: "Native", percent: 100 },
  { name: "English", level: "Proficient", percent: 85 },
  { name: "Korean", level: "Intermediate", percent: 60 },
  { name: "Japanese", level: "Basic", percent: 25 }
];

export const services = [
  {
    title: "Landing Page",
    icon: "🧩",
    tone: "dev",
    description: "Website cepat untuk profil personal, campaign, atau product showcase."
  },
  {
    title: "Company Profile",
    icon: "🏢",
    tone: "dev",
    description: "Website bisnis dengan panel manajemen konten yang fleksibel."
  },
  {
    title: "Web Application",
    icon: "🖥",
    tone: "dev",
    description: "Sistem bisnis custom dengan otentikasi, dashboard, dan workflow data."
  },
  {
    title: "Mobile App",
    icon: "📱",
    tone: "dev",
    description: "Aplikasi Android/iOS untuk operasional bisnis dan pengalaman pelanggan."
  },
  {
    title: "Git-based Team Workflow",
    icon: "🔀",
    tone: "workflow",
    description: "Standarisasi branch strategy, code review flow, dan kolaborasi tim berbasis Git."
  }
];
