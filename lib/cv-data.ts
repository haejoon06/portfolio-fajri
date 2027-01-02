import { latestPublications, type Publication } from "./publications";

export interface CvContactLink {
  label: string;
  text: string;
  href?: string;
}

export interface CvSkillGroup {
  category: string;
  bullets: string[];
}

export interface CvSubProject {
  title: string;
  bullets: string[];
}

export interface CvWorkExperience {
  title: string;
  period: string;
  bullets?: string[];
  subprojects?: CvSubProject[];
}

export interface CvOrganization {
  title: string;
  period: string;
  bullets: string[];
}

export interface CvProject {
  title: string;
  slug?: string;
  bullets: string[];
}

export interface CvEducation {
  institution: string;
  period: string;
  bullets: string[];
}

export interface CvCertification {
  title: string;
  year: string;
  description: string;
}

export const cvPublications: Publication[] = latestPublications;

export const cvData = {
  profile: {
    name: "Fajri Yanuar Shiddiq Juanda",
    headline: "Full-Stack & Applied AI Engineer • Founding Tech Lead • Quantum ML Researcher",
    portfolioUrl: "https://portfolio-fajri.vercel.app"
  },
  contacts: [
    {
      label: "Location",
      text: "Greater Jakarta / Karawang, Indonesia (UTC+7 · Global Remote / Open to Relocation)"
    },
    {
      label: "Email",
      text: "fajriyanuar1@gmail.com",
      href: "mailto:fajriyanuar1@gmail.com"
    },
    {
      label: "Phone",
      text: "+62 852-1786-1296",
      href: "tel:+6285217861296"
    },
    {
      label: "LinkedIn",
      text: "Fajri Yanuar Shiddiq Juanda",
      href: "https://linkedin.com/in/fajri-yanuar-shiddiq-juanda-3054502b8"
    },
    {
      label: "GitHub",
      text: "fajrijuanda",
      href: "https://github.com/fajrijuanda"
    },
    {
      label: "Research GitHub",
      text: "haejoon06",
      href: "https://github.com/haejoon06"
    },
    {
      label: "ORCID",
      text: "0009-0007-8894-0265",
      href: "https://orcid.org/0009-0007-8894-0265"
    },
    {
      label: "Google Scholar",
      text: "Fajri Yanuar Shiddiq Juanda",
      href: "https://scholar.google.com/citations?user=t_3EfiUAAAAJ&hl=id"
    }
  ] satisfies CvContactLink[],
  summary:
    "Bachelor of Informatics Engineering graduate (GPA 3.94/4.00) and Founding Technical Lead / Full-Stack AI Engineer with hands-on production experience architecting 20+ end-to-end software systems across multi-tenant SaaS ERP, multi-branch Healthcare ERP, autonomous multi-agent LLM platforms, and industrial enterprise portals. Author and co-author of 4 peer-reviewed journal articles (2026) spanning Hybrid Quantum-Classical Machine Learning, Computer Vision (YOLO11s), and Korean Hangeul Handwritten Text Recognition. Strong production command of Next.js, TypeScript, React, Python (FastAPI, Django, PyTorch, PennyLane), Laravel, Go, PostgreSQL, and Docker, combined with professional working proficiency in English and Korean (Upper-Intermediate).",
  skills: [
    {
      category: "Full-Stack & Mobile Engineering",
      bullets: [
        "TypeScript, JavaScript, Python, PHP, Go — Next.js (App Router), React, FastAPI, Django, Laravel, Nuxt.js, CodeIgniter 4",
        "Flutter and Ionic for cross-platform mobile application development",
        "RESTful APIs, WebSockets (Socket.io), Multi-Tenant SaaS, Role-Based Access Control (RBAC), and Audit Logging"
      ]
    },
    {
      category: "Applied AI, LLM & Quantum Machine Learning",
      bullets: [
        "Multi-Agent LLM Architectures, Asynchronous Cognitive Loops, Structured Tool/API Orchestration (FastAPI, Socket.io, Zustand)",
        "PyTorch, Computer Vision (YOLO11s, OpenCV, Handwritten Text Recognition), and NLP (RoBERTa Sentiment Classification)",
        "Tabular & Credit-Risk ML (XGBoost, LightGBM, CatBoost, Probability Calibration) and Hybrid Quantum-Classical ML (PennyLane, Variational Quantum Circuits, Quantum Kernel SVC)"
      ]
    },
    {
      category: "Cloud, Databases & Infrastructure",
      bullets: [
        "PostgreSQL (Neon Serverless), MySQL, Microsoft SQL Server",
        "Docker, Google Cloud Platform (GCP), Vercel, GitHub Actions CI/CD, Linux/CyberPanel",
        "IoT Telemetry (MQTT, ESP32/ESP8266) and Vercel Custom Metrics / Production Observability"
      ]
    },
    {
      category: "Architecture & Product Delivery",
      bullets: [
        "System Analysis & Design (ERD, Use Case, Workflow Modeling), Figma UI/UX, Draw.io, Power BI, Microsoft Azure AI",
        "Git/GitHub Team Workflows, Postman API Verification, and Agile End-to-End Delivery"
      ]
    },
    {
      category: "Languages",
      bullets: [
        "Indonesian (Native), English (Upper-Intermediate / Professional Working), Korean (Upper-Intermediate · TOPIK II / Hangeul HTR Research), Japanese (Upper-Beginner)"
      ]
    }
  ] satisfies CvSkillGroup[],
  workExperience: [
    {
      title: "Founding Engineer & Technical Lead (CTO) | Omnia Digital | Remote",
      period: "Jul 2026 - Present",
      bullets: [
        "Architected and led end-to-end full-stack engineering of Omnia (omniadigital.id), a multi-industry SaaS ERP and business operating system spanning 32+ production views across F&B, retail, and healthcare workspaces using Next.js, React, and TypeScript.",
        "Engineered modular multi-branch Point of Sale (POS), real-time cross-branch inventory synchronization, HRIS (digital attendance, automated payroll calculation, leave approvals), omnichannel reservation/queueing flows, and consolidated executive analytics.",
        "Delivered partner commerce ecosystems including the PT Amarta Referral & Partner Commerce Platform (amarta-demo.omniadigital.id), implementing QRIS checkout workflows, partner attribution windows, conversion tracking, and automated commission payouts.",
        "Established role-based access control (RBAC), modular frontend architecture, and cloud deployment standards enabling rapid multi-tenant customization across client verticals."
      ]
    },
    {
      title: "Full Stack Developer | Klinik Permata Adinda | Remote / Flexible",
      period: "May 2026 - Present",
      bullets: [
        "Architected, developed, and maintained a multi-branch clinical ERP system integrating 10+ core clinical and back-office modules to digitize daily operations across branches.",
        "Built end-to-end modules for patient registration, electronic medical records (EMR), pharmacy inventory, POS/cashier, finance, HRD, marketing, branch management, RBAC, compliance audit logs, and operational reporting.",
        "Designed relational database schemas, validation pipelines, dashboards, search/filtering workflows, and data export engines to centralize clinical and administrative data.",
        "Owned continuous remote production delivery including feature iterations, performance tuning, bug resolution, and stakeholder-driven operational enhancements."
      ]
    },
    {
      title: "Web Developer Intern | PT Century Batteries Indonesia | Karawang",
      period: "Feb 2025 - Aug 2025",
      subprojects: [
        {
          title:
            "CBI Supplier Portal - Enterprise Supplier Management System (CodeIgniter 4, SQL Server, QR Code, Enterprise)",
          bullets: [
            "Developed a digital supplier registration and onboarding system with structured forms to capture complete vendor data from the initial registration stage.",
            "Implemented document compliance tracking to monitor completeness and validity periods of critical supplier documents.",
            "Built an approval workflow with clear status visibility across procurement verification stakeholders.",
            "Designed a centralized supplier profile dashboard consolidating history, documents, and cooperation status for easier evaluation.",
            "Created administrative audit logs to record data changes and user activities for transparency and security compliance."
          ]
        },
        {
          title:
            "CBI Vendor Audit Portal - Digital Vendor Audit Platform (CodeIgniter 4, SQL Server, Enterprise)",
          bullets: [
            "Developed a structured audit planning module allowing teams to define schedules, scope, and inspection teams before site visits.",
            "Built a checklist-based scoring system to ensure consistent and measurable vendor evaluations.",
            "Implemented finding and corrective action tracking with follow-up monitoring until completion.",
            "Designed scoring and ranking dashboards to visualize vendor performance and prioritize improvement efforts.",
            "Created a centralized evidence repository to store audit documentation for management review."
          ]
        }
      ]
    },
    {
      title: "Data Analyst & AI Engineer | MariBelajar - MSIB Batch 7 | Remote",
      period: "Sep 2024 - Dec 2024",
      subprojects: [
        {
          title:
            "Echolytics - AI-Based Sentiment Analysis Platform (Django, Python, NLP, RoBERTa, Crawling)",
          bullets: [
            "Built an automated social media crawling engine that collects comments based on keywords or topics for continuous monitoring.",
            "Developed a sentiment classification pipeline using the RoBERTa NLP model to categorize opinions as positive, neutral, or negative.",
            "Designed a topic-based insight dashboard showing sentiment distribution per topic so communication teams can focus on high-impact issues.",
            "Implemented trend and spike monitoring to detect changes in conversation volume and sentiment for early reputation mitigation.",
            "Prepared stakeholder-ready summary reports for non-technical audiences."
          ]
        }
      ]
    }
  ] satisfies CvWorkExperience[],
  organizations: [
    {
      title: "Chief Executive Officer | UKM BPROTIC",
      period: "2025",
      bullets: [
        "Led technology strategy across divisions: Software Development, IoT, Mobile, UI/UX, and Game Development.",
        "Initiated Tech Academy as a project-based training center to improve members' technical competencies in robotics and software development."
      ]
    },
    {
      title: "Head of Academic and Scientific Department | HIMATIF UBP Karawang",
      period: "2025",
      bullets: [
        "Initiated and managed international certification programs in collaboration with Google and Huawei to improve student competency standards.",
        "Organized national technology seminars by managing the full event cycle from planning, speaker coordination, to technical execution."
      ]
    }
  ] satisfies CvOrganization[],
  featuredProjects: [
    {
      title:
        "Omnia - Multi-Industry SaaS ERP & Business Operating System (Next.js, React, TypeScript, Multi-Tenant SaaS)",
      slug: "omnia",
      bullets: [
        "Architected an all-in-one multi-industry SaaS ERP spanning 32+ production views connecting product site, solution catalog, and workspace portals for F&B, retail, and healthcare.",
        "Implemented multi-branch POS, real-time cross-branch stock tracking, HRIS (attendance, payroll, leave approvals), omnichannel reservations, and consolidated executive analytics under unified RBAC."
      ]
    },
    {
      title:
        "ERP Klinik Permata Adinda - Multi-Branch Clinical ERP System (Laravel, MySQL, REST API, ERP, Dashboard)",
      slug: "klinik-permata-adinda",
      bullets: [
        "Developed a multi-branch clinical ERP system integrating patient registration, medical records, pharmacy, POS/cashier, finance, HRD, marketing, branch management, role access, audit log, export data, and operational reporting.",
        "Built centralized workflows and dashboards to support daily clinical operations, administrative monitoring, and data-driven management review.",
        "Designed database relationships, validation logic, search, filtering, and modular access control to keep operational data structured and secure.",
        "Implemented user-requested improvements through continuous maintenance, bug fixing, and feature updates for real operational use."
      ]
    },
    {
      title:
        "Hostoo - Automated PHP Hosting Platform (Laravel, GCP, CyberPanel, Billing)",
      slug: "hostoo",
      bullets: [
        "Designed and built a conversion-focused landing page with value proposition, key features, usage guides, testimonials, and pricing packages.",
        "Implemented clean login and registration flows with security checks for fast and safe onboarding.",
        "Developed project and deployment management dashboards so users can manage projects, monitor deployment status, and track resource usage.",
        "Built subscription and billing panels showing active plans, payment history, payment methods, and upgrade actions in one place.",
        "Created an admin operations console for platform performance monitoring, subscription management, request validation, and operational control.",
        "Designed a theme-aware light/dark interface focused on readability, data hierarchy, and modern user experience."
      ]
    },
    {
      title:
        "Sikatup (PLN) - Transformer Condition Monitoring System (Laravel, MQTT, Monitoring, Enterprise)",
      slug: "sikatup",
      bullets: [
        "Helped PLN monitor transformer health periodically through indicator dashboards and priority alarms so potential issues can be handled faster.",
        "Built a transformer condition monitoring panel presenting core health parameters in a concise dashboard for continuous asset supervision.",
        "Implemented priority alarm handling by grouping alerts based on urgency so maintenance teams can focus on the highest-risk issues.",
        "Designed a maintenance coordination dashboard for inspection assignment, field follow-up, and incident resolution reporting.",
        "Created device health trend histories to support failure pattern analysis and preventive maintenance planning.",
        "Prepared status and action summaries for management review and internal operational audits."
      ]
    },
    {
      title:
        "Swiftyle - Hybrid Fashion Commerce Platform (Laravel, Ionic, E-commerce, Figma)",
      slug: "swiftyle",
      bullets: [
        "Connected a mobile fashion shopping experience with seller operational control through a web dashboard in one ecosystem.",
        "Built a seller catalog management system for managing products, stock, prices, and promotional content from a structured admin panel.",
        "Designed a mobile shopping experience emphasizing fast browsing, clear product details, and comfortable interactions to improve conversion.",
        "Implemented wishlist and promotion features to help users save favorite items and encourage campaign-driven purchases.",
        "Built checkout and payment integration to keep transaction flow consistent while maintaining status synchronization.",
        "Implemented order fulfillment tracking from processing to delivery to maintain post-purchase service quality."
      ]
    },
    {
      title:
        "Green Cold Products - QR-Based Inventory Management (Laravel, QR Code, Inventory)",
      slug: "green-cold",
      bullets: [
        "Modernized physical inventory with an end-to-end QR code system so stock recording, item validation, and audits can be performed more accurately.",
        "Developed a QR label generation system that assigns a unique label to every inventory item for easier identification in warehouses and operations.",
        "Built stock-in and stock-out scanning so item movement is recorded through scans and data remains synchronized with physical conditions.",
        "Implemented validation controls to detect duplicate or inconsistent data and minimize input errors from the beginning.",
        "Created inventory audit trails recording stock activity history to simplify stock opname and internal inspection.",
        "Designed a simple warehouse operations interface to reduce daily input time for operational teams."
      ]
    },
    {
      title:
        "Panopticon - Autonomous AI Civilization Engine (Next.js, Python, LLM, Socket.io, Zustand, FastAPI)",
      slug: "panopticon",
      bullets: [
        "Engineered an LLM cognitive processing cycle enabling agents to make autonomous decisions, develop personality traits, and interact based on civilization-era context.",
        "Implemented an autonomous judicial system where AI Lord agents independently judge criminal acts and assign configurable punishments such as fines, prison, or execution.",
        "Designed social mobility and hierarchy simulation, including marriage systems where agents inherit or change social status through partnerships.",
        "Integrated real-time state monitoring via Socket.io/WebSocket to track agent activity, map movement, and communication interactions instantly on the frontend.",
        "Built era transition and world-state persistence systems enabling transitions into new historical eras alongside agent intelligence evolution.",
        "Created a stable backend architecture using FastAPI and Uvicorn to manage hundreds of synchronous and asynchronous LLM calls with concurrent cognitive task processing."
      ]
    },
    {
      title:
        "Quantum HTR - Hangeul Handwritten Text Recognition System (Django, Python, Computer Vision, Deep Learning, HTR)",
      slug: "quantum-htr",
      bullets: [
        "Developed a hybrid quantum-classical deep learning HTR model trained to understand the complex syllable structure of handwritten Hangeul.",
        "Implemented Wongoji grid segmentation using computer vision algorithms to detect grid lines on exam paper and crop individual character images sequentially.",
        "Built Character Error Rate evaluation metrics to compare predicted text with ground truth for objective and mathematical model quality assessment.",
        "Created an interactive Django web interface wrapping the full AI pipeline so users can upload exam paper images and instantly view transcription results.",
        "Implemented batch evaluation and Excel export to process multiple test datasets simultaneously for academic analysis and research documentation."
      ]
    },
    {
      title:
        "PT Baruna Teknik Globalindo - Company Profile & Digital Product Catalog (Next.js, Product Catalog, SEO, UI/UX)",
      slug: "baruna-teknik-globalindo",
      bullets: [
        "Developed a structured digital product catalog categorizing hundreds of industrial pump and electric motor variants by brand and product type.",
        "Optimized the website for fast loading and organic search visibility for industrial B2B queries.",
        "Built a fully responsive B2B portal so industrial clients can access detailed technical product information from mobile or desktop devices.",
        "Integrated clear call-to-action elements on product pages to direct prospects to the sales team.",
        "Deployed and maintained the live production website at barunateknikglobalindo.com."
      ]
    }
  ] satisfies CvProject[],
  otherProjects: [
    {
      title:
        "Kumbung Jamur IoT - Real-Time Mushroom Cultivation Monitoring (Next.js, IoT, MQTT, Real-time)",
      slug: "kumbung-jamur",
      bullets: [
        "Built MQTT-based sensor telemetry for continuous temperature and humidity acquisition from IoT devices without manual intervention.",
        "Developed a real-time monitoring dashboard with clear environmental metrics so operators can identify critical condition changes quickly.",
        "Implemented threshold-based alerts to flag sensor values outside the ideal range for preventive action before harvest quality is affected."
      ]
    },
    {
      title:
        "Posify - Mobile Food Commerce Application (Flutter, Dart, API Integration)",
      slug: "posify",
      bullets: [
        "Designed a mobile-first menu discovery experience with product catalog layouts optimized for fast browsing, price details, and relevant variants.",
        "Built a cart-to-checkout flow optimized for mobile so transactions remain fast without confusing steps.",
        "Implemented order tracking with staged status updates such as processing, shipping, and completed."
      ]
    },
    {
      title:
        "SIAGA / Pharmacy POS - Pharmacy Operations System (PHP, MySQL, POS, Inventory)",
      slug: "siaga",
      bullets: [
        "Digitized pharmacy operations from medicine stock management, purchase and sales transactions, to daily financial reporting.",
        "Built POS modules for supplier purchases and customer sales with automatic price and discount calculations.",
        "Implemented stock management including inbound data, outbound data, minimum stock, and expiration warnings."
      ]
    },
    {
      title:
        "Certisend - Mass Certificate Distribution Automation (Laravel, Automation, Mail, Excel)",
      slug: "certisend",
      bullets: [
        "Built a certificate template engine with Excel import and validation to detect errors before batch sending.",
        "Designed batch email delivery with controlled parallelism and delivery status tracking including success, failure, and resend status.",
        "Created campaign history management for event documentation and administrative audit needs."
      ]
    },
    {
      title:
        "Web Desa Mekarjaya - Village Information & Service Portal (Laravel, Public Service)",
      slug: "web-desa-mekarjaya",
      bullets: [
        "Developed a village information hub and online letter request service for faster administrative processing.",
        "Implemented interactive area mapping and an administrative back office for centralized content management."
      ]
    },
    {
      title:
        "PopSkills - Gamified Learning Application (Figma, UI/UX, Mobile App, Gamification)",
      slug: "popskills",
      bullets: [
        "Designed a gamified learning UI with visual rewards such as badges, progress bars, experience points, and varied interactive quizzes.",
        "Built leaderboard, social competition, and comprehensive UI flows from splash screen to admin panel."
      ]
    }
  ] satisfies CvProject[],
  education: [
    {
      institution: "Universitas Buana Perjuangan Karawang",
      period: "Sep 2022 - May 2026",
      bullets: ["Bachelor of Informatics Engineering", "GPA: 3.94"]
    },
    {
      institution: "Sekolah Menengah Atas Negeri 1 Karawang",
      period: "2016 - 2019",
      bullets: ["Mathematics and Natural Sciences"]
    }
  ] satisfies CvEducation[],
  certifications: [
    {
      title: "Artificial Intelligence and Applications - Huawei ICT Academy",
      year: "2025",
      description:
        "Certification covering the application of artificial intelligence technologies and use cases across industry scenarios through the Huawei ecosystem."
    },
    {
      title: "Google IT Automation with Python - Google Career Certificates",
      year: "2025",
      description:
        "Professional certification covering system administration automation with Python scripts, code versioning with Git/GitHub, and cloud infrastructure management at scale."
    },
    {
      title: "Microsoft Certified: Azure AI Fundamentals (AI-900) - Microsoft",
      year: "2024",
      description:
        "Validated understanding of AI and Machine Learning concepts on Microsoft Azure, including Computer Vision, Natural Language Processing, and Generative AI workloads."
    }
  ] satisfies CvCertification[]
};
