export type EventItem = {
  id: string
  category: string
  tags: string[]
  imageSrc: string
  imageClassName?: string
  priority?: boolean
  title: { id: string; en: string }
  subtitle?: { id: string; en: string }
  date: string
  time?: string
  location: string
  description?: { id: string; en: string }
  bullets?: { id: string[]; en: string[] }
  links?: { labelId: string; labelEn: string; href: string }[]
  organizer?: { id: string; en: string }
}

export const upcomingEvents: EventItem[] = [
  //
]

export const pastEvents: EventItem[] = [
  {
    id: "it-fest-x-cts-unpak-web-dev-2026",
    category: "Seminar & Workshop",
    tags: ["Web Development", "Modern Web", "Design to Code", "Universitas Pakuan"],
    imageSrc: "https://www.gambaryuk.com/1796286364668-2aqlgb.webp",
    priority: true,
    title: {
      id: "IT FEST X CTS: Code Your Way — From Ideas to Interactive Websites",
      en: "IT FEST X CTS: Code Your Way — From Ideas to Interactive Websites"
    },
    subtitle: {
      id: "IT FEST 2026 x Corner Talkshow",
      en: "IT FEST 2026 x Corner Talkshow"
    },
    date: "21 November 2026",
    time: "08.00 - 15.00 WIB",
    location: "Lt. 10 Gedung GPS, Universitas Pakuan",
    description: {
      id: "Sesi seminar Web Development di IT FEST X CTS, Universitas Pakuan, membahas alur mengubah ide menjadi website interaktif.",
      en: "Web Development seminar session at IT FEST X CTS, Pakuan University, covering the workflow of turning ideas into interactive websites."
    },
    bullets: {
      id: [
        "Web Development Overview: Mengenal ekosistem web modern dan peran penting developer.",
        "Modern Web Technologies: Pemanfaatan framework dan tools pengembangan web terkini.",
        "Design to Development: Strategi menerjemahkan rancangan visual menjadi kode web interaktif."
      ],
      en: [
        "Web Development Overview: Understanding the web development ecosystem and the role of a developer.",
        "Modern Web Technologies: Leveraging current web frameworks and modern development tools.",
        "Design to Development: Translating visual designs into interactive web code structures."
      ]
    },
    organizer: {
      id: "Diselenggarakan oleh: @ITFEST2026 x @CORNERTALKSHOW (Universitas Pakuan)",
      en: "Organized by: @ITFEST2026 x @CORNERTALKSHOW (Pakuan University)"
    }
  },
  {
    id: "mx-fest-2026-ctrl-shift-ai-beyond-mastery-bandung",
    category: "Seminar & Workshop",
    tags: ["AI", "Logitech", "MX Fest 2026", "UI/UX", "Product Design"],
    imageSrc: "https://www.gambaryuk.com/1793949704772-p94x9o.webp",
    priority: true,
    title: {
      id: "MX FEST 2026: Ctrl + Shift + AI | Beyond Mastery",
      en: "MX FEST 2026: Ctrl + Shift + AI | Beyond Mastery"
    },
    subtitle: {
      id: "MXperience Club x Logitech Indonesia",
      en: "MXperience Club x Logitech Indonesia"
    },
    date: "31 Oktober 2026",
    time: "10.00 WIB",
    location: "BEC, Bandung",
    description: {
      id: "Event akbar MX FEST 2026 bertajuk 'Ctrl + Shift + AI | Beyond Mastery' yang diselenggarakan oleh MXperience Club bersama Logitech Indonesia di BEC, Bandung. Menghadirkan sesi inspiratif dan diskusi mendalam seputar adaptasi dan shifting pekerjaan di era AI.",
      en: "Premier tech festival MX FEST 2026 themed 'Ctrl + Shift + AI | Beyond Mastery' hosted by MXperience Club and Logitech Indonesia at BEC, Bandung. Featuring inspiring discussions on job shifting and adaptations in the AI era."
    },
    bullets: {
      id: [
        "Membahas shifting dan transformasi lanskap pekerjaan di era AI dari berbagai sudut pandang: creative, coders, dan designer.",
        "Sharing strategi adaptasi, optimalisasi alur kerja digital, dan masa depan industri teknologi bersama para praktisi ternama."
      ],
      en: [
        "Discussing the shifting and transformation of the job landscape in the AI era from multiple perspectives: creatives, coders, and designers.",
        "Sharing adaptation strategies, digital workflow optimization, and the future of the tech industry with prominent practitioners."
      ]
    },
    organizer: {
      id: "Diselenggarakan oleh: MXperience Club (Didukung oleh: Logitech Indonesia)",
      en: "Organized by: MXperience Club (Supported by: Logitech Indonesia)"
    },
    links: [
      {
        labelId: "Link Pendaftaran / Info",
        labelEn: "Registration / Info Link",
        href: "https://bit.ly/MXFest26BDG"
      }
    ]
  },
  {
    id: "express-yourself-gensi-indosat-jgu-depok-2026",
    category: "Seminar & Workshop",
    tags: ["AI", "Generative AI", "Visual Creation", "Creative AI"],
    imageSrc: "https://www.gambaryuk.com/1791261700243-5265ir.webp",
    priority: true,
    title: {
      id: "Express Yourself, Buat Karya yang #LebihBaik",
      en: "Express Yourself, Create Works That Are #LebihBaik"
    },
    subtitle: {
      id: "Indosat 5G x Tribun Jabar",
      en: "Indosat 5G x Tribun Jabar"
    },
    date: "5 Oktober 2026",
    time: "09.00 - 12.00 WIB",
    location: "Jakarta Global University, Depok",
    description: {
      id: "Seminar dan workshop interaktif kolaborasi GENsi (GenerasiTerkoneksi) bersama Indosat 5G di Kampus Jakarta Global University (JGU) Depok. Membahas eksplorasi ide kreatif menjadi karya visual berbasis AI serta teknik kurasi estetika dan creative editing untuk menghasilkan karya berdampak positif.",
      en: "Interactive seminar and workshop in collaboration with GENsi (GenerasiTerkoneksi) and Indosat 5G at Jakarta Global University (JGU) Campus Depok. Discussing turning creative ideas into visual works using AI as well as aesthetic curation and creative editing techniques to produce impactful positive works."
    },
    bullets: {
      id: [
        "\"From Idea to Visual Creation\": Eksplorasi ide menjadi karya visual menggunakan AI bersama Aditya Fakhri Riansyah (AI & Fullstack Trainer at EduTech Company)",
        "\"Creative Judgement & Editing\": Kurasi visual, prompt refinement, dan pengeditan kreatif bersama Adela Mutiara Sani (Mentor AI @ Codepolitan)",
        "Pemanfaatan konektivitas dan ekosistem digital Indosat 5G untuk kreator muda",
        "Sesi sharing interaktif dan demonstrasi pembuatan karya visual dengan AI"
      ],
      en: [
        "\"From Idea to Visual Creation\": Transforming ideas into visual works using AI with Aditya Fakhri Riansyah (AI & Fullstack Trainer at EduTech Company)",
        "\"Creative Judgement & Editing\": Visual curation, prompt refinement, and creative editing with Adela Mutiara Sani (Mentor AI @ Codepolitan)",
        "Leveraging Indosat 5G digital connectivity and ecosystem for young creators",
        "Interactive sharing session and visual creation demonstration using AI"
      ]
    },
    organizer: {
      id: "Diselenggarakan oleh: GENsi & Indosat 5G (Didukung oleh: TribunJabar.id, Jakarta Global University)",
      en: "Organized by: GENsi & Indosat 5G (Supported by: TribunJabar.id, Jakarta Global University)"
    }
  },
  {
    id: "express-yourself-gensi-indosat-ubsi-2026",
    category: "Seminar & Workshop",
    tags: ["AI", "Generative AI", "Visual Creation", "Responsible AI"],
    imageSrc: "https://www.gambaryuk.com/1791007206181-fdjbn2.webp",
    priority: true,
    title: {
      id: "Express Yourself, Buat Karya yang #LebihBaik",
      en: "Express Yourself, Create Works That Are #LebihBaik"
    },
    subtitle: {
      id: "Indosat 5G x Tribun Jabar",
      en: "Indosat 5G x Tribun Jabar"
    },
    date: "30 September 2026",
    time: "09.00 - 12.00 WIB",
    location: "Universitas BSI, Sukabumi",
    description: {
      id: "Seminar dan workshop interaktif kolaborasi GENsi (GenerasiTerkoneksi) bersama Indosat 5G di Aula UBSI Sukabumi. Membahas eksplorasi ide kreatif menjadi karya visual berbasis AI serta pentingnya integritas, orisinalitas, dan pemanfaatan kecerdasan buatan secara bertanggung jawab (Responsible AI).",
      en: "Interactive seminar and workshop in collaboration with GENsi (GenerasiTerkoneksi) and Indosat 5G at UBSI Sukabumi Hall. Discussing transforming creative ideas into visual works using AI as well as highlighting the importance of originality and Responsible AI."
    },
    bullets: {
      id: [
        "\"From Idea to Visual Creation\": Eksplorasi ide menjadi karya visual menggunakan AI bersama Aditya Fakhri Riansyah (AI & Fullstack Trainer at EduTech Company)",
        "\"Originality & Responsible AI\": Menjaga orisinalitas dan etika pemanfaatan kecerdasan buatan bersama Arief Permadi (Dosen Universitas Muhammadiyah Bandung)",
        "Pemanfaatan konektivitas dan ekosistem digital Indosat 5G untuk kreator muda",
        "Sesi sharing interaktif dan tips membuat karya yang berdampak positif"
      ],
      en: [
        "\"From Idea to Visual Creation\": Transforming ideas into visual works using AI with Aditya Fakhri Riansyah (AI & Fullstack Trainer at EduTech Company)",
        "\"Originality & Responsible AI\": Preserving originality and ethical use of AI with Arief Permadi (Lecturer at Muhammadiyah University Bandung)",
        "Leveraging Indosat 5G digital connectivity and ecosystem for young creators",
        "Interactive sharing session and tips for creating impactful positive works"
      ]
    },
    organizer: {
      id: "Diselenggarakan oleh: GENsi & Indosat 5G (Didukung oleh: TribunJabar.id, Universitas BSI, DICO)",
      en: "Organized by: GENsi & Indosat 5G (Supported by: TribunJabar.id, UBSI University, DICO)"
    },
    links: [
      { labelId: "Slide Presentasi", labelEn: "Presentation Slides", href: "https://docs.google.com/presentation/d/1xbs7p1b98GYSC20UqFswjp9fs3rtsODAu6NKgIWGTyA/edit?usp=sharing" }
    ]
  },
  {
    id: "coding-lebih-cepat-inixindo-2026",
    category: "Webinar",
    tags: ["AI", "Software Development", "Prompt Engineering", "Productivity"],
    imageSrc: "https://www.gambaryuk.com/1784019787797-ljnddj.webp",
    priority: true,
    title: {
      id: "Coding Lebih Cepat, Kerja Lebih Cerdas: Menjadi Developer Masa Depan dengan AI",
      en: "Coding Faster, Working Smarter: Becoming a Developer of the Future with AI"
    },
    subtitle: {
      id: "Inixindo Jogja & eduparx",
      en: "Inixindo Jogja & eduparx"
    },
    date: "23 Juli 2026",
    time: "14.00 WIB",
    location: "Online",
    description: {
      id: "Webinar kolaborasi Inixindo Jogja dan eduparx untuk membantu developer coding lebih cepat dan bekerja lebih cerdas menggunakan AI. Pelajari tren terbaru AI, teknik prompt engineering, dan best practice peningkatan produktivitas kerja.",
      en: "A collaborative webinar by Inixindo Jogja and eduparx to help developers code faster and work smarter using AI. Learn the latest AI trends, prompt engineering techniques, and best practices for increasing work productivity."
    },
    bullets: {
      id: [
        "Tren AI dalam Software Development",
        "AI untuk Coding, Debugging & Dokumentasi",
        "Prompt Engineering untuk Developer",
        "Best Practice Penggunaan AI",
        "Meningkatkan Produktivitas & Kualitas Kode"
      ],
      en: [
        "AI Trends in Software Development",
        "AI for Coding, Debugging & Documentation",
        "Prompt Engineering for Developers",
        "Best Practices in Using AI",
        "Improving Productivity & Code Quality"
      ]
    },
    links: [
      { labelId: "Daftar Sekarang", labelEn: "Register Now", href: "https://eduparx.id/home/events" }
    ],
    organizer: {
      id: "Diselenggarakan oleh: Inixindo Jogja & eduparx",
      en: "Organized by: Inixindo Jogja & eduparx"
    }
  },
  {
    id: "airena-belajar-unisba-2026",
    category: "Seminar & Workshop",
    tags: ["AI", "Gemini", "Workshop", "Video Editing", "Education"],
    imageSrc: "https://www.gambaryuk.com/1783414661178-glh9bd.webp",
    title: {
      id: "Airena Belajar: Ngulik AI bersama Para Expert",
      en: "Airena Belajar: Exploring AI with Experts"
    },
    subtitle: {
      id: "IM3 with Google Gemini",
      en: "IM3 with Google Gemini"
    },
    date: "02 Juli 2026",
    time: "09.00 - 12.00 WIB",
    location: "Universitas Islam Bandung",
    description: {
      id: "Sesi edukasi interaktif kolaborasi IM3 dan Google Gemini di Universitas Islam Bandung (UNISBA) untuk membahas pemanfaatan ekosistem AI Gemini dalam produktivitas mahasiswa, pengenalan AI Campus Hack, serta praktik langsung membuat video kreatif menggunakan AI.",
      en: "An interactive educational session in collaboration with IM3 and Google Gemini at Bandung Islamic University (UNISBA) to discuss the utilization of the Gemini AI ecosystem for student productivity, introduction to AI Campus Hack, and hands-on creative video creation using AI."
    },
    bullets: {
      id: [
        "AI Campus Hack dengan Gemini",
        "Membuat gambar dengan Nano Banana",
        "Praktek membuat video dengan Gemini"
      ],
      en: [
        "AI Campus Hack with Gemini",
        "Making Images with Nano Banana",
        "Hands-on video creation with Gemini"
      ]
    },
    links: [
      { labelId: "Pendaftaran", labelEn: "Registration", href: "https://bit.ly/AirenaBelajar-Unisba" }
    ],
    organizer: {
      id: "Diselenggarakan oleh: IM3 dan Google Gemini",
      en: "Organized by: IM3 and Google Gemini"
    }
  },
  {
    id: "build-with-ai-pustekinfo-dpr-2026",
    category: "Workshop",
    tags: ["AI", "Vibe Coding", "Programming", "Web Development", "Internal Workshop"],
    imageSrc: "https://www.gambaryuk.com/1783415423040-qslqq7.webp",
    title: {
      id: "Build with AI: Real World Vibe Coding",
      en: "Build with AI: Real World Vibe Coding"
    },
    subtitle: {
      id: "DPR RI - PUSTEKINFO",
      en: "DPR RI - PUSTEKINFO"
    },
    date: "05 Juni 2026",
    time: "09.00 - 17.00 WIB",
    location: "Ramada by Wyndham Serpong Hotel",
    description: {
      id: "Workshop internal bagi karyawan PUSTEKINFO di bawah Sekretariat Jenderal DPR RI mengenai implementasi AI dalam alur kerja pengembangan perangkat lunak (Vibe Coding) untuk mempercepat pembangunan situs web dan aplikasi secara efisien.",
      en: "Internal workshop for PUSTEKINFO employees under the Secretariat General of the DPR RI regarding the implementation of AI in software development workflows (Vibe Coding) to accelerate web and application building efficiently."
    },
    bullets: {
      id: [
        "Vibe Coding Programmer Setup (Setup + First Prompt + Workflow Config)",
        "Build a Personal Website — End to End (Full Build with Vibe Coding)",
        "Build a POS System — Point of Sale (Full Product Build · Production MVP)",
        "AI Tools Stack Comparison Preview (Overview + What's Next)"
      ],
      en: [
        "Vibe Coding Programmer Setup (Setup + First Prompt + Workflow Config)",
        "Build a Personal Website — End to End (Full Build with Vibe Coding)",
        "Build a POS System — Point of Sale (Full Product Build · Production MVP)",
        "AI Tools Stack Comparison Preview (Overview + What's Next)"
      ]
    },
    organizer: {
      id: "Diselenggarakan oleh: PUSTEKINFO Sekretariat Jenderal DPR RI",
      en: "Organized by: PUSTEKINFO Secretariat General of the DPR RI"
    }
  },
  {
    id: "optima-ai-nurtanio-2026",
    category: "Seminar & Workshop",
    tags: ["AI", "Digital Business", "Digital Marketing", "Branding", "Workshop"],
    imageSrc: "https://ltdwpaciulpophywcuam.supabase.co/storage/v1/object/public/shared-images/1779682354707-6u4isq.webp",
    title: {
      id: "OPTIMA AI: Pemanfaatan AI dalam Bisnis Digital",
      en: "OPTIMA AI: Leveraging AI in Digital Business"
    },
    subtitle: {
      id: "Himpunan Mahasiswa Manajemen Universitas Nurtanio Bandung",
      en: "Management Student Association of Nurtanio University Bandung"
    },
    date: "30 Mei 2026",
    time: "08.30 WIB - Selesai",
    location: "Universitas Nurtanio Bandung",
    description: {
      id: "Seminar dan Workshop kolaborasi bersama Himpunan Mahasiswa Manajemen Universitas Nurtanio Bandung membahas strategi pintar pemanfaatan kecerdasan buatan (AI) untuk meningkatkan skala dan efisiensi bisnis digital.",
      en: "Collaborative Seminar and Workshop with the Management Student Association of Nurtanio University Bandung discussing smart strategies in leveraging artificial intelligence (AI) to scale and optimize digital business."
    },
    bullets: {
      id: [
        "Strategi branding dan digital marketing di era modern",
        "Praktik langsung pemanfaatan AI untuk operasional dan efisiensi bisnis",
        "Membangun bisnis digital yang adaptif dan siap bersaing di masa depan"
      ],
      en: [
        "Branding strategies and digital marketing in the modern era",
        "Hands-on practice using AI for business operations and efficiency",
        "Building an adaptive digital business ready to compete in the future"
      ]
    },
    links: [
      { labelId: "Daftar Sekarang", labelEn: "Register Now", href: "https://forms.gle/hHTSRgER5c9e5fXG8" }
    ],
    organizer: {
      id: "Diselenggarakan oleh: Himpunan Mahasiswa Manajemen Universitas Nurtanio Bandung (Kabinet Intarmoni)",
      en: "Organized by: Management Student Association of Nurtanio University Bandung (Intarmoni Cabinet)"
    }
  },
  {
    id: "demystifying-ai-bootcamp-sakarya-2026",
    category: "Webinar",
    tags: ["AI", "Career Development", "Prompt Engineering", "Productivity"],
    imageSrc: "https://ltdwpaciulpophywcuam.supabase.co/storage/v1/object/public/shared-images/1779684156982-kmakyo.webp",
    title: {
      id: "Demystifying AI: Navigasi Teknologi Cerdas untuk Kesiapan Karir Masa Depan",
      en: "Demystifying AI: Navigating Smart Technology for Future Career Readiness"
    },
    subtitle: {
      id: "Bootcamp Sakarya Project x UPI x Youth in Action 2",
      en: "Sakarya Project Bootcamp x UPI x Youth in Action 2"
    },
    date: "22 Mei 2026",
    time: "19.30 WIB - Selesai",
    location: "Live on Zoom Meeting",
    description: {
      id: "Webinar interaktif membahas dasar-dasar kecerdasan buatan (AI), meluruskan miskonsepsi publik, memberikan formula prompting praktis, serta menunjukkan bagaimana mengintegrasikan AI secara produktif dan etis untuk karir masa depan pemuda.",
      en: "Interactive webinar discussing the fundamentals of artificial intelligence (AI), correcting public misconceptions, providing practical prompting formulas, and demonstrating how to integrate AI productively and ethically for the future careers of youth."
    },
    bullets: {
      id: [
        "Demystifying AI: Meluruskan miskonsepsi AI sebagai asisten penunjang karir",
        "Mengenal ekosistem platform AI populer gratis (ChatGPT, Gemini, Claude, Perplexity)",
        "Rumus praktis Prompting R-T-C (Role, Task, Context) untuk hasil yang akurat",
        "Implementasi AI untuk riset loker, draf kepenulisan, dan portofolio pemula",
        "Pentingnya verifikasi hasil AI untuk menjaga keaslian kreativitas"
      ],
      en: [
        "Demystifying AI: Correcting misconceptions about AI as a career assistant",
        "Introduction to popular free AI platforms (ChatGPT, Gemini, Claude, Perplexity)",
        "Practical R-T-C (Role, Task, Context) Prompting formula for accurate results",
        "Implementing AI for job research, writing drafts, and beginner portfolios",
        "The importance of verifying AI outputs to preserve original creativity"
      ]
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/1nBfGNq9UO8d4RGZjJRYrt08m4FMU5O6540dT_PNRZf4/edit?usp=sharing" },
      { labelId: "Tonton Rekaman", labelEn: "Watch Recording", href: "https://youtu.be/E3_JPdNp5UA?si=C30uWrLJw2IXTbnu" },
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://bit.ly/BoothcampSakarya" }
    ],
    organizer: {
      id: "Diselenggarakan oleh: Sakarya Project x UPI x Youth in Action 2",
      en: "Organized by: Sakarya Project x UPI x Youth in Action 2"
    }
  },
  {
    id: "diklat-asn-dinsos-jabar-2026",
    category: "Training",
    tags: ["AI", "ASN", "Productivity", "Government", "Training"],
    imageSrc: "https://ltdwpaciulpophywcuam.supabase.co/storage/v1/object/public/shared-images/1779683574796-piv9lq.webp",
    priority: true,
    title: {
      id: "Penerapan Artificial Intelligence Pada Pekerjaan Sehari-Hari bagi ASN",
      en: "Implementation of Artificial Intelligence in Daily Work for Civil Servants (ASN)"
    },
    subtitle: {
      id: "Dinas Sosial Provinsi Jawa Barat",
      en: "Department of Social Affairs West Java Province"
    },
    date: "21 Mei 2026",
    time: "08.00 - 14.20 WIB",
    location: "Dinas Sosial Provinsi Jawa Barat",
    description: {
      id: "Pendidikan dan pelatihan internal bagi Aparatur Sipil Negara (ASN) di lingkungan Dinas Sosial Provinsi Jawa Barat mengenai pemanfaatan praktis teknologi Artificial Intelligence (AI) untuk mempercepat administrasi, pelayanan publik, dan efisiensi kerja sehari-hari.",
      en: "Internal education and training for Civil Servants (ASN) within the West Java Provincial Social Services Department regarding the practical use of Artificial Intelligence (AI) technology to accelerate administration, public services, and daily work efficiency."
    },
    bullets: {
      id: [
        "Membuat Notulensi dan Sambutan Berbasis AI",
        "Pengolahan dan Analisis Data Berbasis AI",
        "Infografis dan Konten Publikasi Berbasis AI"
      ],
      en: [
        "AI-Based Minutes and Welcome Speech Creation",
        "AI-Based Data Processing and Analysis",
        "AI-Based Infographics and Publication Content"
      ]
    },
    organizer: {
      id: "Diselenggarakan oleh: Dinas Sosial Provinsi Jawa Barat",
      en: "Organized by: West Java Provincial Social Services Department"
    }
  },
  {
    id: "seminar-webinar-nasional-ai-usb-2026",
    category: "Seminar & Webinar",
    tags: ["AI", "Seminar", "Webinar", "Networking", "Career"],
    imageSrc: "https://ltdwpaciulpophywcuam.supabase.co/storage/v1/object/public/shared-images/1778600218686-spabsb.webp",
    title: {
      id: "Advancing Artificial Intelligence: Empowering Innovation in the Intelligent Era",
      en: "Advancing Artificial Intelligence: Empowering Innovation in the Intelligent Era"
    },
    subtitle: {
      id: "HIMATIF Univ. Sangga Buana YPKP",
      en: "HIMATIF University of Sangga Buana YPKP"
    },
    date: "13 Mei 2026",
    time: "09.00 - 12.00 WIB",
    location: "Univ. Sangga Buana YPKP Bandung",
    description: {
      id: "Seminar & webinar nasional membahas bagaimana AI menjadi penggerak utama inovasi.",
      en: "A national seminar & webinar on how AI becomes a primary driver of innovation."
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/19F7KXkTBhIH73KgkOnClUktQhm3XS5NblljjFSDtU3s/edit?usp=sharing" },
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://www.instagram.com/p/DYO3gaKD4O-/?img_index=2" }
    ],
    bullets: {
      id: [
        "AI-driven innovation: otomatisasi menjadi pencipta nilai (value creator)",
        "Area kunci inovasi: produk/layanan, model bisnis",
        "Keunggulan kompetitif",
        "Kolaborasi Human-AI, sinergi lintas sektor, dan peran Gen AI untuk kreativitas"
      ],
      en: [
        "AI-driven innovation: shifting from automation to value creation",
        "Key innovation areas: products/services, business models (AI-as-a-Service, data monetization), and accelerated R&D",
        "Competitive advantage: blue ocean strategy, faster time-to-market, and predictive/prescriptive decision-making",
        "Ecosystem & trends: Human-AI collaboration, cross-sector synergy, and Generative AI for creativity"
      ]
    },
    organizer: {
      id: "Diselenggarakan oleh: Universitas Sangga Buana YPKP Bandung",
      en: "Organized by: Sangga Buana University YPKP Bandung"
    }
  },
  {
    id: "build-with-trae-codepolitan-2026",
    category: "Offline Event",
    tags: ["AI", "Vibe Coding", "Trae", "CODEPOLITAN", "Productivity"],
    imageSrc: "https://ltdwpaciulpophywcuam.supabase.co/storage/v1/object/public/shared-images/1779682076943-eg3khx.webp",
    title: {
      id: "Build Faster with AI: Experience the Vibe Coding Era",
      en: "Build Faster with AI: Experience the Vibe Coding Era"
    },
    subtitle: {
      id: "Trae x CODEPOLITAN",
      en: "Trae x CODEPOLITAN"
    },
    date: "12 Mei 2026",
    time: "15.00 - 17.00 WIB",
    location: "Auditorium Bandung Creative Hub",
    description: {
      id: "Event offline kolaborasi CODEPOLITAN dengan Trae membahas era baru pengembangan aplikasi menggunakan AI (Vibe Coding). Menampilkan sesi hands-on build website super cepat bersama Aditya Fakhri dan Ahmad Oriza.",
      en: "Offline event collaboration between CODEPOLITAN and Trae discussing the new era of application development using AI (Vibe Coding). Featuring a hands-on session to build websites super fast with Aditya Fakhri and Ahmad Oriza."
    },
    bullets: {
      id: [
        "Pengenalan Vibe Coding dan editor AI Trae",
        "Eksplorasi fitur-fitur canggih Trae untuk coding super cepat",
        "Live Demo & Hands-on: Membangun aplikasi dari nol dalam hitungan menit",
        "Tips dan trik memaksimalkan AI asisten dalam workflow development harian"
      ],
      en: [
        "Introduction to Vibe Coding and the Trae AI editor",
        "Exploring Trae's advanced features for super fast coding",
        "Live Demo & Hands-on: Building an application from scratch in minutes",
        "Tips and tricks to maximize AI assistants in daily development workflow"
      ]
    },
    links: [
      { labelId: "Lihat Materi 1", labelEn: "View Materials 1", href: "https://docs.google.com/presentation/d/1q1agKrJhhxp6Fmmw5Yph54jbJAS0wOYhnntPdIZ72h4/edit?usp=sharing" },
      { labelId: "Lihat Materi 2", labelEn: "View Materials 2", href: "https://docs.google.com/presentation/d/1u_5O1XhNqGz3jWP-LbB13dZegg7CTjbI1-eMmqTHErE/edit?usp=sharing" },
      { labelId: "Lihat Dokumentasi", labelEn: "View Documentation", href: "https://drive.google.com/drive/folders/1MOm-HMayWBHh73XsXuW_OkiP0gnQ9d_0?usp=drive_link" },
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://luma.com/9bsobj8p" }
    ],
    organizer: {
      id: "Diselenggarakan oleh: CODEPOLITAN x Trae",
      en: "Organized by: CODEPOLITAN x Trae"
    }
  },
  {
    id: "workshop-pertamina-patra-niaga-2026",
    category: "Workshop",
    tags: ["AI", "Data Visualization", "Vibe Coding", "Productivity"],
    imageSrc: "https://ltdwpaciulpophywcuam.supabase.co/storage/v1/object/public/shared-images/1776851454220-0ulc08.webp",
    title: {
      id: "Workshop Internal Perusahaan: AI untuk Produktivitas Kerja di Pertamina",
      en: "Internal Company Workshop: AI for Work Productivity at Pertamina"
    },
    subtitle: {
      id: "Pertamina Patra Niaga",
      en: "Pertamina Patra Niaga"
    },
    date: "15 April 2026",
    location: "25hours Hotel Jakarta The Oddbird",
    description: {
      id: "Workshop internal bersama Pertamina Patra Niaga membahas pemanfaatan AI untuk meningkatkan produktivitas kerja, mulai dari visualisasi data, pengambilan keputusan, pembuatan notulensi meeting, hingga pembuatan website/tools dengan AI.",
      en: "Internal workshop with Pertamina Patra Niaga discussing the use of AI to improve work productivity, from data visualization, decision making, meeting minutes creation, to building websites/tools with AI."
    },
    bullets: {
      id: [
        "Visualisasi data dan pengambilan keputusan menggunakan AI",
        "Membuat notulensi meeting dengan AI",
        "Membuat SOP & manual book dengan AI",
        "Membuat website/tools dengan AI (Vibe Coding)"
      ],
      en: [
        "Data visualization and decision making using AI",
        "Creating meeting minutes with AI",
        "Creating SOP & manual books with AI",
        "Building websites/tools with AI (Vibe Coding)"
      ]
    },
    organizer: {
      id: "Diselenggarakan oleh: Pertamina Patra Niaga",
      en: "Organized by: Pertamina Patra Niaga"
    }
  },
  {
    id: "techtalk-web-2-gdg-uinjkt-2026",
    category: "TechTalk",
    tags: ["Web Development", "AI", "Vibe Coding", "Career"],
    imageSrc: "https://ltdwpaciulpophywcuam.supabase.co/storage/v1/object/public/shared-images/1775883164742-faw4s3.webp",
    title: {
      id: "From Idea to Industry: Web Development in the Age of AI",
      en: "From Idea to Industry: Web Development in the Age of AI"
    },
    subtitle: {
      id: "GDGoC UIN Syarif Hidayatullah Jakarta",
      en: "GDGoC UIN Syarif Hidayatullah Jakarta"
    },
    date: "11 April 2026",
    time: "09.00 - 12.00 WIB",
    location: "Live on Zoom",
    description: {
      id: "TechTalk tentang Web Development di era AI. Membahas cara mengubah AI menjadi asisten pribadi untuk ideasi & design yang lebih tajam, coding & debugging secepat kilat, dan career roadmap (Frontend, Backend, atau Fullstack). Bukan sekadar teori, tapi curhat industri dari pengalaman nyata.",
      en: "TechTalk about Web Development in the AI era. Discussing how to turn AI into a personal assistant for sharper ideation & design, lightning-fast coding & debugging, and career roadmap (Frontend, Backend, or Fullstack). Not just theory, but real industry insights from practical experience."
    },
    bullets: {
      id: [
        "Workflow Modern: Idea → Design → Development → Deploy → Improve",
        "Ideasi & Design yang lebih tajam dengan AI",
        "Coding & Debugging secepat kilat",
        "Career Roadmap: Frontend, Backend, atau Fullstack",
        "Curhat industri: cara dapat pekerjaan pertama & tanggung jawab nyata di perusahaan",
        "Sesi Deep Q&A"
      ],
      en: [
        "Modern Workflow: Idea → Design → Development → Deploy → Improve",
        "Sharper Ideation & Design with AI",
        "Lightning-fast Coding & Debugging",
        "Career Roadmap: Frontend, Backend, or Fullstack",
        "Industry insights: how to land your first job & real responsibilities at companies",
        "Deep Q&A Session"
      ]
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/1ysNyWPMYqrI4aTFqh7DOuPYMwqvrAjkfJ_0fIHj7Z60/edit?usp=sharing" },
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://bit.ly/OpenRegistrationTechTalkWeb2-2526" }
    ],
    organizer: {
      id: "Diselenggarakan oleh: Google Developer Group On Campus UIN Syarif Hidayatullah Jakarta",
      en: "Organized by: Google Developer Group On Campus UIN Syarif Hidayatullah Jakarta"
    }
  },
  {
    id: "workshop-webdev-polines-2026",
    category: "Workshop",
    tags: ["Web Development", "AI", "Workshop"],
    imageSrc: "https://kmjodkwdcxenijqgxnhh.supabase.co/storage/v1/object/public/shared-images/1773035940630-2sznch.webp",
    title: {
      id: "Workshop Web Development: Build Your Own Website with AI",
      en: "Web Development Workshop: Build Your Own Website with AI"
    },
    subtitle: {
      id: "Techup Politeknik Negeri Semarang",
      en: "Techup Politeknik Negeri Semarang"
    },
    date: "03 April 2026",
    time: "07.00 WIB",
    location: "Politeknik Negeri Semarang, Kota Semarang",
    description: {
      id: "Workshop offline di Politeknik Negeri Semarang membahas pembuatan website mandiri menggunakan teknologi AI bersama Aditya Fakhri Riansyah.",
      en: "Offline workshop at Semarang State Polytechnic discussing independent website creation using AI technology with Aditya Fakhri Riansyah."
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/1KWuRbB6Sjmp3NAgixXyuOgX0D_cVs67lUGsj7bvuF2M/edit?usp=sharing" },
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://docs.google.com/forms/d/e/1FAIpQLSeU3cI15mTnQBoYyipuMKmWRSptgLYP81DRwMfURC4trlXAdQ/viewform" }
    ],
    organizer: {
      id: "Diselenggarakan oleh: Techup Politeknik Negeri Semarang",
      en: "Organized by: Techup Politeknik Negeri Semarang"
    }
  },
  {
    id: "ngabuburit-produktif-thr-digital",
    category: "Workshop",
    tags: ["Lovable", "Antigravity", "Vibe Coding", "AI"],
    imageSrc: "https://kmjodkwdcxenijqgxnhh.supabase.co/storage/v1/object/public/shared-images/1773033054845-3xdk2m.webp",
    title: {
      id: "Ngabuburit Produktif: Bikin Aplikasi THR Kaget Digital dengan Vibe Coding",
      en: "Productive Ngabuburit: Build a Digital THR Surprise App with Vibe Coding"
    },
    subtitle: {
      id: "Dunia Coding Academy",
      en: "Dunia Coding Academy"
    },
    date: "14 - 15 Maret 2026",
    time: "15.30 WIB",
    location: "Live on Google Meet",
    description: {
      id: "Workshop online membahas pembuatan aplikasi THR Digital menggunakan Lovable, Antigravity, dan AI.",
      en: "Online workshop discussing the creation of a Digital THR application using Lovable, Antigravity, and AI."
    },
    bullets: {
      id: [
        "Mengenal konsep fitur THR Kaget pada aplikasi fintech",
        "Pengenalan Vibe Coding dan best practice menggunakan AI untuk coding",
        "Eksplorasi tools Lovable & Antigravity untuk membangun aplikasi",
        "Membuat prototype aplikasi THR Digital dengan AI",
        "Implementasi fitur Generate Link, Claim THR & Random Nominal",
        "Integrasi project Lovable → GitHub → Local Development & Deploy",
        "Output: Aplikasi THR Digital terdeploy + link project portfolio"
      ],
      en: [
        "Introduction to the THR Surprise feature concept in fintech apps",
        "Introduction to Vibe Coding and best practices using AI for coding",
        "Exploring Lovable & Antigravity tools to build an application",
        "Creating a Digital THR app prototype with AI",
        "Implementing Generate Link, Claim THR & Random Nominal features",
        "Lovable project integration → GitHub → Local Development & Deploy",
        "Output: Deployed Digital THR App + project portfolio link"
      ]
    },
    links: [
      { labelId: "Materi Hari ke-1", labelEn: "Materials Day 1", href: "https://docs.google.com/presentation/d/1lAhjfmTmX4TnKUcXH8Bf3O_olbh6cZ3MIggczmszbJU/edit?usp=sharing" },
      { labelId: "Materi Hari ke-2", labelEn: "Materials Day 2", href: "https://docs.google.com/presentation/d/1bFVOhZ1sBHSLiyslAb9fxI02T4uPbBp_Mo1kgraEntw/edit?usp=sharing" },
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://duniacoding.id/event" }
    ],
    organizer: {
      id: "Diselenggarakan oleh: Dunia Coding Academy",
      en: "Organized by: Dunia Coding Academy"
    }
  },
  {
    id: "devcoach-229-laravel",
    category: "Live Session",
    tags: ["Laravel", "Framework", "Web"],
    imageSrc: "https://kmjodkwdcxenijqgxnhh.supabase.co/storage/v1/object/public/shared-images/1773033055414-k39wo8.webp",
    title: {
      id: "DevCoach #230: Is Laravel dead?",
      en: "DevCoach #230: Is Laravel dead?"
    },
    subtitle: {
      id: "Dicoding Indonesia",
      en: "Dicoding Indonesia"
    },
    date: "13 Maret 2026",
    time: "16.00 - 17.00 WIB",
    location: "Live on YouTube",
    description: {
      id: "Sesi DevCoach yang membedah framework Laravel, alasan industri menyukainya, serta demonstrasi live dari instalasi hingga aksi.",
      en: "DevCoach session analyzing the Laravel framework, why the industry loves it, and a live demonstration from installation to action."
    },
    bullets: {
      id: [
        "Bedah framework Laravel",
        "Why Industry Loves It?",
        "Live Demo: From Install to Action!"
      ],
      en: [
        "Dissecting the Laravel framework",
        "Why Industry Loves It?",
        "Live Demo: From Install to Action!"
      ]
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/1jRb1zD9c6doRmcxBpJ728I0EVm_QzayTKPpYoEPHoaY/edit?usp=sharing" },
      { labelId: "Tonton Rekaman", labelEn: "Watch Recording", href: "https://www.youtube.com/live/52H_TUqozb4" },
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://dicoding.id/devcoach" }
    ],
    organizer: {
      id: "Diselenggarakan oleh: Dicoding Indonesia",
      en: "Organized by: Dicoding Indonesia"
    }
  },
  {
    id: "bsb-vibe-coding-ramadhan-2026",
    category: "Offline Event",
    tags: ["Vibe Coding", "AI", "Ramadhan", "Charity"],
    imageSrc: "https://kmjodkwdcxenijqgxnhh.supabase.co/storage/v1/object/public/shared-images/1772692127547-v5hyta.webp",
    title: {
      id: "Vibe Coding Ramadhan: Aplikasi AI Rekomendasi Menu Sahur & Buka Puasa",
      en: "Vibe Coding Ramadhan: AI App for Sahur & Iftar Menu Recommendations"
    },
    subtitle: {
      id: "Belajar Sambil Beramal Season 6 - GDG Bandung x Logitech",
      en: "Learn While Donating Season 6 - GDG Bandung x Logitech"
    },
    date: "07 Maret 2026",
    time: "14.00 - 19.30 WIB",
    location: "Kota Bandung",
    description: {
      id: "Event offline Belajar Sambil Beramal Season 6. TechTalk Vibe Coding membahas pembuatan aplikasi AI rekomendasi menu sahur & buka puasa. Level Up Your Skill, Scale Up Your Charity.",
      en: "Belajar Sambil Beramal Season 6 offline event. TechTalk Vibe Coding discussing the creation of an AI app for sahur & iftar menu recommendations. Level Up Your Skill, Scale Up Your Charity."
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/13cl4wEL_bVjM9oekpiwiDqh0_pn3mIJzmG73fyFSsNE/edit?usp=sharing" },
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://gdg.community.dev/events/details/google-gdg-bandung-presents-offline-vibe-coding-to-production-building-ai-apps-for-ramadhan/" }
    ],
    organizer: {
      id: "Diselenggarakan oleh: GDG Bandung, Binary Nusantara, BandungDev, MX Perience Club",
      en: "Organized by: GDG Bandung, Binary Nusantara, BandungDev, MX Perience Club"
    }
  },
  {
    id: "vibe-coding-101-antigravity",
    category: "Workshop",
    tags: ["AI", "Vibe Coding", "Lovable", "Antigravity"],
    imageSrc: "https://kmjodkwdcxenijqgxnhh.supabase.co/storage/v1/object/public/shared-images/1772614312178-vznxaw.webp",
    imageClassName: "object-contain bg-white",
    title: {
      id: "Vibe Coding 101: Membangun Aplikasi Berbasis AI Dengan Antigravity",
      en: "Vibe Coding 101: Building AI-Based Applications With Antigravity",
    },
    subtitle: {
      id: "RuangAI by CODEPOLITAN",
      en: "RuangAI by CODEPOLITAN",
    },
    date: "04 Maret 2026",
    time: "10.00 - 12.00 WIB",
    location: "Online",
    description: {
      id: "Workshop hands-on membangun aplikasi berbasis AI menggunakan Lovable dan Antigravity, dengan studi kasus pembuatan Aplikasi \"Falaah\" - Smart Ibadah Tracker.",
      en: "Hands-on workshop on building AI-based applications using Lovable and Antigravity, with a case study on creating the \"Falaah\" Application - Smart Ibadah Tracker.",
    },
    bullets: {
      id: [
        "Pengenalan Vibe Coding dan tools AI",
        "Membangun aplikasi berbasis AI menggunakan Lovable dan Antigravity",
        "Studi kasus: Smart Ibadah Tracker \"Falaah\"",
      ],
      en: [
        "Introduction to Vibe Coding and AI tools",
        "Building AI-based apps using Lovable and Antigravity",
        "Case study: Smart Ibadah Tracker \"Falaah\"",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: RuangAI By CODEPOLITAN",
      en: "Organized by: RuangAI By CODEPOLITAN",
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/1oDUazVN5F4DTafOhilTx7Oji-M1EDvukRegnOIVIEnQ/edit?usp=sharing" },
      { labelId: "Tonton Rekaman", labelEn: "Watch Recording", href: "https://youtu.be/avHl5Pr2TIY" }
    ],
  },
  {
    id: "devhandal-circle-offline-2026",
    category: "Meet & Greet",
    tags: ["DevHandal", "Networking", "Career"],
    imageSrc: "https://kmjodkwdcxenijqgxnhh.supabase.co/storage/v1/object/public/shared-images/1772692127231-qpwkjg.webp",
    title: {
      id: "DevHandal Circle: Expert Meet & Greet Offline",
      en: "DevHandal Circle: Expert Meet & Greet Offline"
    },
    subtitle: {
      id: "Developer Handal x CODEPOLITAN x Tencent EdgeOne",
      en: "Developer Handal x CODEPOLITAN x Tencent EdgeOne"
    },
    date: "15 Februari 2026",
    time: "09.00 - 14.00 WIB",
    location: "BLOCK71, Kota Bandung",
    description: {
      id: "Sesi offline eksklusif untuk graduated DevHandal 2026. Buka peluang terhubung ke para Expert, jalin relasi dan dapatkan doorprize menarik.",
      en: "Exclusive offline session for graduated DevHandal 2026. Open opportunities to connect with Experts, build networks and get exciting doorprizes."
    },
    organizer: {
      id: "Diselenggarakan oleh: DevHandal, CODEPOLITAN & Tencent EdgeOne",
      en: "Organized by: DevHandal, CODEPOLITAN & Tencent EdgeOne"
    },
    links: [
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://luma.com/knyqhp0f" }
    ],
  },
  {
    id: "idcamp-dicoding-ai-web-dev",
    category: "Live Session",
    tags: ["AI", "Web Dev", "Lovable", "Antigravity"],
    imageSrc: "https://kmjodkwdcxenijqgxnhh.supabase.co/storage/v1/object/public/shared-images/1772692126933-1z0scs.webp",
    title: {
      id: "IDCamp x Dicoding Live: AI Web Dev - Build Real Apps with Lovable & Antigravity",
      en: "IDCamp x Dicoding Live: AI Web Dev - Build Real Apps with Lovable & Antigravity"
    },
    subtitle: {
      id: "AI Series by IDCamp x Dicoding",
      en: "AI Series by IDCamp x Dicoding"
    },
    date: "10 Februari 2026",
    time: "19.00 - 20.30 WIB",
    location: "Live on YouTube",
    description: {
      id: "Sesi IDCamp x Dicoding Live membahas cara membangun aplikasi nyata menggunakan Lovable & Antigravity bersama Cantika Putri dan Aditya Fakhri Riansyah.",
      en: "IDCamp x Dicoding Live session discussing how to build real apps using Lovable & Antigravity with Cantika Putri and Aditya Fakhri Riansyah."
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/1-Zq0fb7ZpT3I0LSe9_YZu5R7kf6eH_cZJaRPOHcv-Lk/edit?usp=sharing" },
      { labelId: "Tonton Rekaman", labelEn: "Watch Recording", href: "https://www.youtube.com/live/YTh2zlwgmOc?si=MXL9lRwdu-TH-Xze" },
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://dicoding.com/events/9539" }
    ],
    organizer: {
      id: "Diselenggarakan oleh: IDCamp & Dicoding",
      en: "Organized by: IDCamp & Dicoding"
    }
  },
  {
    id: "ruangai-live-20-image-tools",
    category: "Live Session",
    tags: ["AI", "Vibe Coding", "Image Tools", "Productivity"],
    imageSrc: "https://kmjodkwdcxenijqgxnhh.supabase.co/storage/v1/object/public/shared-images/1772699383774-gfd9zy.webp",
    title: {
      id: "Production-Ready Image Tools With Vibe Coding: Resize, Compress, Convert",
      en: "Production-Ready Image Tools With Vibe Coding: Resize, Compress, Convert"
    },
    subtitle: {
      id: "RuangAI by CODEPOLITAN",
      en: "RuangAI by CODEPOLITAN"
    },
    date: "05 Februari 2026",
    time: "10.00 - 11.30 WIB",
    location: "Live on Zoom",
    description: {
      id: "Sesi live reguler RuangAI pertemuan ke-20 bersama Aji dan Aditya, membahas pembuatan Production-Ready Image Tools (Resize, Compress, Convert) dengan pendekatan Vibe Coding.",
      en: "Regular RuangAI live session meeting 20 with Aji and Aditya, discussing the creation of Production-Ready Image Tools (Resize, Compress, Convert) using the Vibe Coding approach."
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://drive.google.com/file/d/1F1b9nVj9fXna_rG_-EpKJ4Un4q7z9U3l/view?usp=sharing" },
      { labelId: "Tonton Rekaman", labelEn: "Watch Recording", href: "https://youtu.be/Et9-BGtFYqI" }
    ],
    organizer: {
      id: "Diselenggarakan oleh: RuangAI by CODEPOLITAN",
      en: "Organized by: RuangAI by CODEPOLITAN"
    }
  },
  {
    id: "live-session-unindra-2026",
    category: "Live Session",
    tags: ["AI", "SaaS Builder", "POS"],
    imageSrc: "https://kmjodkwdcxenijqgxnhh.supabase.co/storage/v1/object/public/shared-images/1772692126590-x40don.webp",
    title: {
      id: "Spesial Live Session: Bangun POS Warung pakai Lovable & Antigravity",
      en: "Special Live Session: Build a Warung POS with Lovable & Antigravity"
    },
    subtitle: {
      id: "RuangAI by CODEPOLITAN",
      en: "RuangAI by CODEPOLITAN"
    },
    date: "31 Januari 2026",
    time: "09.00 - 11.30 WIB",
    location: "Live on Zoom",
    description: {
      id: "Sesi live spesial bersama RuangAI dan Universitas Indraprasta PGRI membahas cara membangun aplikasi POS untuk warung menggunakan Lovable dan Antigravity bersama Aditya, Felisha, dan Adela.",
      en: "Special live session with RuangAI and Indraprasta PGRI University discussing how to build a POS app for warung using Lovable and Antigravity with Aditya, Felisha, and Adela."
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://www.canva.com/design/DAHDD81OVNs/t07610cbTQQex9cQlaZlIQ/edit?utm_content=DAHDD81OVNs&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton" },
      { labelId: "Tonton Rekaman", labelEn: "Watch Recording", href: "https://youtu.be/oMSvs1iWKgs" }
    ],
    organizer: {
      id: "Diselenggarakan oleh: Universitas Indraprasta PGRI & RuangAI",
      en: "Organized by: Indraprasta PGRI University & RuangAI"
    }
  },
  {
    id: "training-gen-ai-smkn2-sukabumi-2026",
    category: "Training",
    tags: ["AI", "Generative AI", "Coding Assist", "SaaS Builder"],
    imageSrc: "https://kmjodkwdcxenijqgxnhh.supabase.co/storage/v1/object/public/shared-images/1772697046298-1afkze.webp",
    title: {
      id: "Siap Kerja di Era AI: Skill Digital yang Wajib Dimiliki Anak SMK",
      en: "Ready to Work in the AI Era: Digital Skills Every SMK Student Must Have"
    },
    subtitle: {
      id: "Training Generative AI Bagi Siswa SMKN 2 Sukabumi ",
      en: "Generative AI Training for SMKN 2 Sukabumi Students"
    },
    date: "28 Januari 2026",
    time: "09.00 - 12.00 WIB",
    location: "SMKN 2 Sukabumi",
    description: {
      id: "Training Generative AI eksklusif untuk membekali siswa SMKN 2 Sukabumi dengan skill digital agar siap kerja di era AI.",
      en: "Exclusive Generative AI Training to equip SMKN 2 Sukabumi students with digital skills to be ready for work in the AI era."
    },
    bullets: {
      id: [
        "Pengenalan dan literasi dasar AI untuk mempermudah pekerjaan",
        "Mengenal berbagai AI Tools populer penunjang produktivitas",
        "Persiapan masuk dunia kerja dengan mindset digital",
        "Pembuatan CV terstruktur dan persiapan wawancara"
      ],
      en: [
        "Introduction and basic AI literacy to simplify work",
        "Get to know various popular AI Tools supporting productivity",
        "Preparation to enter the workforce with a digital mindset",
        "Structured CV creation and interview preparation"
      ]
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://www.canva.com/design/DAHDD7AgbVE/dCu4D8fzO70AzDxfRavfEQ/edit?utm_content=DAHDD7AgbVE&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton" }
    ],
    organizer: {
      id: "Diselenggarakan oleh: RuangAI By CODEPOLITAN & SMKN 2 Sukabumi",
      en: "Organized by: RuangAI By CODEPOLITAN & SMKN 2 Sukabumi"
    }
  },
  {
    id: "seminar-himatif-2025",
    category: "Seminar",
    tags: ["AI", "Frontend", "Backend", "Web Development"],
    imageSrc: "/speaking/seminar-himatif.webp",
    title: {
      id: "Intelligent Project Delivery (Seminar Nasional)",
      en: "Intelligent Project Delivery (National Seminar)",
    },
    subtitle: {
      id: "Empowering Frontend-Backend Development with AI",
      en: "Empowering Frontend-Backend Development with AI",
    },
    date: "13 Desember 2025",
    time: "10.30 - 12.50 WIB",
    location: "Univ. Widyatama, Bandung",
    description: {
      id: "Membahas integrasi AI dalam pengembangan Front-end & Back-end serta strategi Intelligent Project Delivery.",
      en: "Discussing AI integration in Front-end & Back-end development and Intelligent Project Delivery strategies.",
    },
    bullets: {
      id: [
        "Nambah Wawasan Baru tentang integrasi AI",
        "Implementasi AI dalam project development",
        "E-Certificate Nasional",
      ],
      en: [
        "Gain new insights on AI integration",
        "AI implementation in project development",
        "National E-Certificate",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: HIMATIF UTAMA",
      en: "Organized by: HIMATIF UTAMA",
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/1WrNPxLq5lZxu7ajDjJ7La6rt3VYhVjv3QzFhDYf3JFU/edit?usp=sharing" },
      { labelId: "Lihat Dokumentasi", labelEn: "View Documentation", href: "https://drive.google.com/drive/folders/1rZGjyb3AQKkffg-a-bevu8K4JeOmyJMg?usp=drive_link" },
    ],
  },
  {
    id: "workshop-rai-dec-2025",
    category: "Workshop",
    tags: ["AI", "Finance", "Automation", "SaaS"],
    imageSrc: "/speaking/workshop-rai.webp",
    title: {
      id: "Bangun Asisten Keuangan UMKM Otomatis via WhatsApp Pakai AI",
      en: "Build Automated SME Finance Assistant via WhatsApp Using AI",
    },
    subtitle: {
      id: "RuangAI by CODEPOLITAN",
      en: "RuangAI by CODEPOLITAN",
    },
    date: "07 Desember 2025",
    time: "10.00 - 13.00 WIB",
    location: "Live on Zoom",
    description: {
      id: "Belajar membuat sistem asisten keuangan otomatis untuk UMKM yang terintegrasi dengan WhatsApp dan AI, lengkap dengan dashboard pelaporan.",
      en: "Learn to build an automated financial assistant system for SMEs integrated with WhatsApp and AI, complete with a reporting dashboard.",
    },
    bullets: {
      id: [
        "Laporan otomatis harian, mingguan, dan bulanan",
        "Dashboard web pemasukan, pengeluaran & profit",
        "Export laporan ke PDF untuk presentasi",
      ],
      en: [
        "Automated daily, weekly, and monthly reports",
        "Web dashboard for income, expenses & profit",
        "Export reports to PDF for presentation",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: RuangAI by CODEPOLITAN",
      en: "Organized by: RuangAI by CODEPOLITAN",
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/1LIHHaunjhWZhRKPbMze09VcHYyTYANv_F1xQCozKjp4/edit?usp=sharing" },
      { labelId: "Tonton Rekaman", labelEn: "Watch Recording", href: "https://youtu.be/eSfT3OJguvw" },
    ],
  },
  {
    id: "corner-talkshow-pakuan-2025",
    category: "Seminar",
    tags: ["AI", "Prompt Engineering", "Productivity"],
    imageSrc: "/speaking/cornettalkshow-unpak-2025.webp",
    title: {
      id: "From Prompt to Productive Code: Jadikan Prompt sebagai Solusi Nyata",
      en: "From Prompt to Productive Code: Turn Prompts into Real Solutions",
    },
    subtitle: {
      id: "Corner Talkshow",
      en: "Corner Talkshow",
    },
    date: "06 Desember 2025",
    time: "08.00 - 14.00 WIB",
    location: "Universitas Pakuan, Bogor",
    description: {
      id: "Sesi talkshow praktis tentang pemanfaatan AI dan prompt engineering untuk meningkatkan produktivitas pengembangan perangkat lunak.",
      en: "Practical talkshow on leveraging AI and prompt engineering to boost software development productivity.",
    },
    bullets: {
      id: [
        "AI untuk coding, debugging, dan analisis sistem",
        "Skill penting agar relevan & adaptif",
        "Etika & regulasi AI untuk developer",
        "Tips produktif belajar teknologi baru",
      ],
      en: [
        "AI for coding, debugging & system analysis",
        "Key skills to stay relevant & adaptable",
        "AI ethics & regulations for developers",
        "Tips for productive tech learning",
      ],
    },
    organizer: { id: "Diselenggarakan oleh: Corner Talkshow HIMAKOM UNPAK", en: "Organized by: Corner Talkshow HIMAKOM UNPAK" },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/1RTws1kV52FifDB5PPddJXdelZq6D-Z4KmeSvehnNBUY/edit?usp=sharing" },
      { labelId: "Lihat Dokumentasi", labelEn: "View Documentation", href: "https://drive.google.com/drive/folders/1Zd_67jFnc-wp4m_c8Z7DEmmdnjIq4_6Z" },
    ],
  },
  {
    id: "it-fest-uho-2025",
    category: "Seminar",
    tags: ["AI", "Mindset", "Career Development"],
    imageSrc: "/speaking/it-fest-uho-2025.webp",
    title: {
      id: "Unleashing The Infinite Potential: Skills, Mindset, and AI for The Future",
      en: "Unleashing The Infinite Potential: Skills, Mindset, and AI for The Future",
    },
    subtitle: {
      id: "IT Fest 18 UHO",
      en: "IT Fest 18 UHO",
    },
    date: "29 Nov 2025",
    time: "08.00 - 12.00 WITA",
    location: "UHO, Kendari, Sulawesi Tenggara",
    description: {
      id: "Sesi ini membahas transformasi AI, skill & mindset era digital, serta masa depan & etika AI.",
      en: "This session will cover AI transformation, digital era skills & mindset, and the future & ethics of AI.",
    },
    bullets: {
      id: [
        "Apa itu AI, jenisnya, dan contoh penerapan di berbagai bidang",
        "Dampak AI terhadap cara kerja dan peluang karier",
        "Skill kunci: literasi digital, data mindset, critical thinking, kreativitas",
        "Pentingnya lifelong learning",
        "Penggunaan AI yang beretika",
        "Peran generasi muda dalam inovasi dan solusi berkelanjutan",
      ],
      en: [
        "What AI is, its types, and application examples across various fields",
        "Impact of AI on work methods and career opportunities",
        "Key skills: digital literacy, data mindset, critical thinking, creativity",
        "The importance of lifelong learning",
        "Ethical use of AI",
        "The role of the younger generation in innovation and sustainable solutions",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: IT Fest 18 UHO",
      en: "Organized by: IT Fest 18 UHO",
    },
    links: [
      {
        labelId: "Lihat Materi",
        labelEn: "View Materials",
        href: "https://docs.google.com/presentation/d/1_D1U2UpX3d0hsDFUmXXs1z6Vd8bO-OR3Kh-wyCyolBk/edit?usp=sharing",
      },
      {
        labelId: "Lihat Dokumentasi",
        labelEn: "View Documentation",
        href: "https://drive.google.com/drive/folders/1cKFjovFN90rQRn0e_RxPT5yPzHjsEWNF",
      },
    ],
  },
  {
    id: "kelasfullstack-uiux-dpr",
    category: "Webinar",
    tags: ["UI/UX", "Figma", "Redesign", "Web Design"],
    imageSrc: "/speaking/uiux-dpr.webp",
    title: {
      id: "Belajar UI/UX Web Dengan Figma \"Re-Design Web DPR RI\"",
      en: "Learn Web UI/UX With Figma \"DPR RI Web Re-Design\"",
    },
    subtitle: {
      id: "KelasFullstack by CODEPOLITAN",
      en: "KelasFullstack by CODEPOLITAN",
    },
    date: "20 September 2025",
    time: "19.00 - 21.00 WIB",
    location: "Live on Zoom",
    description: {
      id: "Webinar UI/UX eksklusif membahas proses redesign website DPR RI menggunakan Figma. Dipandu oleh Ahmad Oriza & Aditya Fakhri, mengupas teknik desain antarmuka pemerintahan yang modern.",
      en: "Exclusive UI/UX webinar discussing the redesign process of the DPR RI website using Figma. Led by Ahmad Oriza & Aditya Fakhri, exploring modern government interface design techniques.",
    },
    bullets: {
      id: [
        "Studi kasus nyata: Transformasi tampilan Web DPR RI",
        "Workflow desain profesional di Figma",
        "Prinsip desain UI/UX untuk website instansi publik",
        "Diskusi seputar karir dan skill UI/UX Designer",
      ],
      en: [
        "Real case study: DPR RI Web interface transformation",
        "Professional design workflow in Figma",
        "UI/UX design principles for public agency websites",
        "Discussion on UI/UX Designer careers and skills",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: KelasFullstack",
      en: "Organized by: KelasFullstack",
    },
    links: [
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://www.codepolitan.com/events/belajar-uiux-web-dengan-figma-studi-kasus-redesign-web-dpr-ri/" },
    ],
  },
  {
    id: "road-to-devfest-bandung-2025",
    category: "Seminar",
    tags: ["Firebase", "AI", "Cloud", "Web Development"],
    imageSrc: "/speaking/rtd1.webp",
    title: {
      id: "AI-Powered Web Dev: Build and Deploy with Firebase Studio",
      en: "AI-Powered Web Dev: Build and Deploy with Firebase Studio",
    },
    subtitle: {
      id: "Road to DevFest Bandung 2025",
      en: "Road to DevFest Bandung 2025",
    },
    date: "23 Agustus 2025",
    time: "13.00 - 16.00 WIB",
    location: "Univ. Maranatha, Bandung",
    description: {
      id: "Membahas cara membangun dan men-deploy aplikasi web berbasis AI dengan lebih cepat menggunakan Firebase Studio. Berkolaborasi dengan M. Haidar Hanif & Didiet Agus P. dalam topik Web & Cloud.",
      en: "Discussing how to build and deploy AI-based web applications faster using Firebase Studio. Collaborating with M. Haidar Hanif & Didiet Agus P. on Web & Cloud topics.",
    },
    bullets: {
      id: [
        "Eksplorasi fitur Firebase Studio untuk pengembangan Web AI",
        "Demo live: Dari kode lokal ke deployment cloud global",
        "Best practice arsitektur modern untuk skalabilitas",
        "Diskusi panel tentang masa depan tools developer",
      ],
      en: [
        "Exploring Firebase Studio features for AI Web development",
        "Live demo: From local code to global cloud deployment",
        "Modern architecture best practices for scalability",
        "Panel discussion on the future of developer tools",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: GDG Bandung",
      en: "Organized by: GDG Bandung",
    },
    links: [
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://gdgbandung.com/devfestbdg1" },
      {
        labelId: "Lihat Materi",
        labelEn: "View Materials",
        href: "https://docs.google.com/presentation/d/15mex0XAbWizYXZz9iA7qk8AQ6sppjD832s0mAN8I1mI/edit?usp=sharing",
      },
      {
        labelId: "Lihat Dokumentasi",
        labelEn: "View Documentation",
        href: "https://drive.google.com/drive/folders/1BPs6G7ZFFIuHEtuh-re96brN_A4Ci_SY",
      },
    ],
  },
  {
    id: "kelasfullstack-mahasiswa-ti-ai",
    category: "Webinar",
    tags: ["Career", "AI", "Student", "Personal Branding"],
    imageSrc: "/speaking/mahasiswa-ti.webp",
    title: {
      id: "Mahasiswa TI: Bertahan di Era AI? Hadapi Karir & Stand Out",
      en: "IT Students: Surviving in AI Era? Career & Standing Out",
    },
    subtitle: {
      id: "Webinar KelasFullstack",
      en: "KelasFullstack Webinar",
    },
    date: "09 Agustus 2025",
    time: "19.00 WIB - Selesai",
    location: "Live on Zoom",
    description: {
      id: "Webinar eksklusif bareng praktisi industri yang akan membantu memahami arah karier di tengah gempuran teknologi. Diskusi seru tentang strategi bertahan dan cara 'stand out' di tengah keramaian talent.",
      en: "Exclusive webinar with industry practitioners to help understand career directions amidst tech disruption. Exciting discussion on survival strategies and how to 'stand out' in the talent crowd.",
    },
    bullets: {
      id: [
        "Tips menghadapi ketidakpastian karir di era AI",
        "Strategi personal branding untuk mahasiswa IT",
        "Insight industri dari Ahmad Oriza, Safira, & Aditya Fakhri",
        "Sesi tanya jawab seputar pengembangan diri",
      ],
      en: [
        "Tips for facing career uncertainty in the AI era",
        "Personal branding strategies for IT students",
        "Industry insights from Ahmad Oriza, Safira, & Aditya Fakhri",
        "Q&A session on self-development",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: KelasFullstack",
      en: "Organized by: KelasFullstack",
    },
    links: [
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://www.codepolitan.com/events/mahasiswa-ti-bertahan-di-era-al-gimana-caranya-di-tengah-derasnya-perkembangan-teknologi/" },
      { labelId: "Tonton Rekaman", labelEn: "Watch Recording", href: "https://www.youtube.com/live/h6gUQZMTeEM?si=TElq259BGy79KrGz" },
    ],
  },
  {
    id: "qwords-digital-sprint",
    category: "Workshop",
    tags: ["Personal Branding", "Career Development"],
    imageSrc: "/speaking/qwords.webp",
    imageClassName: "object-contain bg-white",
    title: {
      id: "Belajar Bikin Website 10 Hari, Langsung Siap Terima Project!",
      en: "Learn to Build Websites in 10 Days, Ready to Accept Projects!",
    },
    subtitle: { id: "Qwords Digital Sprint", en: "Qwords Digital Sprint" },
    date: "25 Juli 2025",
    time: "19.00 - 21.00 WIB",
    location: "Live on Zoom",
    description: {
      id: "Sesi khusus membahas tentang pengembangan karir sebagai developer, meliputi:",
      en: "Special session discussing career development as a developer, including:",
    },
    bullets: {
      id: [
        "Membangun personal branding dan portofolio yang menarik",
        "Teknik pitching efektif untuk HRD dan klien",
        "Membangun mindset kolaboratif dalam tim development",
      ],
      en: [
        "Building personal branding and an attractive portfolio",
        "Effective pitching techniques for HR and clients",
        "Building collaborative mindset in development teams",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: Qwords Cloud Web Hosting Indonesia",
      en: "Organized by: Qwords Cloud Web Hosting Indonesia",
    },
    links: [
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://s.id/qdswebdev" },
      {
        labelId: "Lihat Materi",
        labelEn: "View Materials",
        href: "https://docs.google.com/presentation/d/1da5uz69oyHXmcXYrkpo7Sifyz4NvPsrttZgCo_WvW-A/edit?usp=sharing",
      },
      { labelId: "Tonton Rekaman", labelEn: "Watch Recording", href: "https://youtu.be/GOMbDAFmD-s" },
    ],
  },
  {
    id: "dunia-coding-react-workshop",
    category: "Workshop",
    tags: ["React JS", "Web Development", "Portfolio"],
    imageSrc: "/speaking/workshop-react.webp",
    title: {
      id: "Workshop Basic React JS: Bangun Website Perpustakaan",
      en: "Basic React JS Workshop: Build a Library Website",
    },
    subtitle: {
      id: "Dunia Coding Academy Workshop",
      en: "Dunia Coding Academy Workshop",
    },
    date: "18 - 19 Juli 2025",
    time: "19.30 WIB - 21.30 WIB",
    location: "Live on Google Meet",
    description: {
      id: "Workshop intensif 2 hari belajar React JS dari dasar sekaligus membangun portofolio website perpustakaan. Cocok untuk pemula yang ingin terjun ke dunia Front-End Developer.",
      en: "2-day intensive workshop learning React JS from scratch while building a library website portfolio. Suitable for beginners wanting to dive into Front-End Development.",
    },
    bullets: {
      id: [
        "Konsep dasar React JS (Components, Props, State)",
        "Studi kasus: Membuat Website Perpustakaan",
        "Source code & sertifikat",
        "Sesi diskusi dan tanya jawab interaktif",
      ],
      en: [
        "React JS basic concepts (Components, Props, State)",
        "Case study: Building a Library Website",
        "Source code & certificate",
        "Interactive Q&A and discussion sessions",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: Dunia Coding Academy",
      en: "Organized by: Dunia Coding Academy",
    },
    links: [
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://duniacoding.id/event/belajar-react-sekaligus-bikin-portofolio-yuk-bangun-website-perpustakaan-sendiri-2025" },
      { labelId: "Materi Day 1", labelEn: "Material Day 1", href: "https://docs.google.com/presentation/d/1284ZvzWPA43_kpwd5D5tUm_WDj5r288dJ6e92Y5Fs1A/edit?usp=sharing" },
      { labelId: "Materi Day 2", labelEn: "Material Day 2", href: "https://docs.google.com/presentation/d/1za7BJYLiuaFBY3I92u25O0P8Wxm_xlgIvVNkCnfaBhI/edit?usp=sharing" },
      { labelId: "Rekaman Day 1", labelEn: "Recording Day 1", href: "https://youtu.be/B9XmU5tklrs" },
      { labelId: "Rekaman Day 2", labelEn: "Recording Day 2", href: "https://youtu.be/1OGmf6ve5y0" },
    ],
  },
  {
    id: "kelasfullstack-landing-page-ai",
    category: "Webinar",
    tags: ["AI", "Web Development", "Landing Page", "No-Code"],
    imageSrc: "/speaking/landing-page.webp",
    title: {
      id: "Membuat Landing Page Produk Pro dengan AI Assist Coding",
      en: "Building Pro Product Landing Page with AI Assist Coding",
    },
    subtitle: {
      id: "KelasFullstack by CODEPOLITAN",
      en: "KelasFullstack by CODEPOLITAN",
    },
    date: "03 Juli 2025",
    time: "15.00 WIB - Selesai",
    location: "Live on Zoom",
    description: {
      id: "Belajar bikin landing page profesional siap jualan pakai AI tools! Mulai dari dasar, pakai builder kayak Bolt & V0, plus workflow coding dengan bantuan AI. Praktis, tanpa ribet ngoding dari nol!",
      en: "Learn to build professional landing pages ready for sales using AI tools! Starting from basics, using builders like Bolt & V0, plus AI-assisted coding workflow. Practical, no complex coding from scratch!",
    },
    bullets: {
      id: [
        "Dasar pembuatan landing page profesional",
        "Menggunakan AI tools (Bolt & V0)",
        "Workflow coding dengan bantuan AI",
        "Tanpa ribet ngoding dari nol",
      ],
      en: [
        "Basics of professional landing page creation",
        "Using AI tools (Bolt & V0)",
        "AI-assisted coding workflow",
        "Hassle-free, no coding from scratch",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: KelasFullstack",
      en: "Organized by: KelasFullstack",
    },
    links: [
      {
        labelId: "Lihat Materi",
        labelEn: "View Materials",
        href: "https://www.canva.com/design/DAGr6N5jvG8/TEeme4vMbPU3pMBHyOdGOA/edit?utm_content=DAGr6N5jvG8&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
      },
      {
        labelId: "Tonton Rekaman",
        labelEn: "Watch Recording",
        href: "https://www.youtube.com/live/hfdJPrgO-zk?si=UxGPwdqgA7Y7kcpZ",
      },
    ],
  },
  {
    id: "upi-laravel-12",
    category: "Workshop",
    tags: ["Laravel 12", "Web Development"],
    imageSrc: "/speaking/upilaravel.webp",
    imageClassName: "object-contain bg-white",
    priority: true,
    title: {
      id: "Membuat Aplikasi Web Sederhana dengan Laravel 12",
      en: "Building Simple Web Applications with Laravel 12",
    },
    subtitle: {
      id: "Pelatihan Laravel 12 untuk Pemula + Studi Kasus",
      en: "Laravel 12 Training for Beginners + Case Study",
    },
    date: "04 Juni 2025",
    time: "09.00-17.00 WIB",
    location: "Univ. Pendidikan Indonesia, Bandung",
    description: {
      id: "Pelatihan intensif untuk pemula yang ingin mempelajari dasar-dasar Laravel 12. Peserta akan mempraktikkan pembuatan aplikasi web sederhana melalui studi kasus nyata, mulai dari instalasi hingga deployment.",
      en: "Intensive training for beginners who want to learn the basics of Laravel 12. Participants will practice building simple web applications through real case studies, from installation to deployment.",
    },
    organizer: {
      id: "Diselenggarakan oleh: Himpunan Mahasiswa Ilmu Komputer UPI",
      en: "Organized by: Computer Science Student Association UPI",
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "#" },
    ],
  },
  {
    id: "instagram-kf",
    category: "Workshop",
    tags: ["Fullstack", "Tailwind CSS"],
    imageSrc: "/speaking/instagram-KF.webp",
    title: {
      id: "Styling Website Dengan Tailwind dari Nol",
      en: "Styling Websites With Tailwind from Scratch",
    },
    subtitle: { id: "KelasFullstack by CODEPOLITAN", en: "KelasFullstack by CODEPOLITAN" },
    date: "16 Mei 2025",
    time: "15.00 - 17.00 WIB",
    location: "Live on Zoom",
    description: {
      id: "Workshop interaktif membahas dasar-dasar penggunaan Tailwind CSS untuk styling website modern. Peserta akan belajar mulai dari instalasi, konsep utility-first, hingga praktik membangun tampilan responsif secara langsung.",
      en: "Interactive workshop covering the basics of using Tailwind CSS for modern website styling. Participants will learn from installation, utility-first concepts, to hands-on practice building responsive layouts.",
    },
    links: [
      { labelId: "Halaman Event", labelEn: "Event Page", href: "https://pay.codepolitan.com/?slug=program-fullstack-web-development-lifetime&coupon=ADITYAFAKHRI" },
      { labelId: "Tonton Rekaman", labelEn: "Watch Recording", href: "https://www.codepolitan.com/course/intro/tailwind-dasar-desain-web-kilat-jaman-sekarang/" },
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/1nGqXbBuwlhv9QoQYRzyEyz4wBaRWhOcxdYu-Kfr4p1k/edit?usp=sharing" },
    ],
    organizer: { id: "Diselenggarakan oleh: KelasFullstack", en: "Organized by: KelasFullstack" },
  },
  {
    id: "chayon-masterclass",
    category: "Masterclass",
    tags: ["Roadmap", "Career"],
    imageSrc: "/speaking/chayon.webp",
    title: {
      id: "Roadmap Menjadi Programmer Profesional: Dari Nol Sampai Pro",
      en: "Professional Programmer Roadmap: From Zero to Pro",
    },
    subtitle: { id: "Chayon Masterclass", en: "Chayon Masterclass" },
    date: "03 Mei 2025",
    time: "10.00 - 11.30 WIB",
    location: "Live on Zoom",
    description: {
      id: "Sesi masterclass membahas langkah-langkah praktis dan roadmap lengkap untuk menjadi programmer profesional, mulai dari dasar hingga siap kerja di industri. Cocok untuk pemula maupun yang ingin memperkuat fondasi karier di bidang teknologi.",
      en: "Masterclass session discussing practical steps and complete roadmap to become a professional programmer, from basics to industry-ready. Suitable for beginners and those looking to strengthen their career foundation in technology.",
    },
    links: [
      { labelId: "Tonton Rekaman", labelEn: "Watch Recording", href: "https://youtu.be/JDOhYebLaCw" },
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/1tbQUYvYjsHN5Sl7NyPcjjBTnY4NZjYat3yasWCuw29o/edit?usp=sharing" },
    ],
    organizer: { id: "Diselenggarakan oleh: Chayon Online Course", en: "Organized by: Chayon Online Course" },
  },
  {
    id: "aico-webinar",
    category: "Webinar",
    tags: ["AI", "Web Development"],
    imageSrc: "/speaking/aico.webp",
    title: {
      id: "AI Driven Webcraft: Mengubah Ide Menjadi Website",
      en: "AI Driven Webcraft: Transform Your Ideas into Websites",
    },
    subtitle: {
      id: "AICO Community",
      en: "AICO Community",
    },
    date: "25 April 2025",
    time: "19.00-20.00 WIB",
    location: "Live on Zoom",
    description: {
      id: "Demo langsung penggunaan AI untuk membangun website dengan tools seperti v0.dev dan Bolt. Mengenalkan AI-driven development untuk developer pemula dan praktisi industri kreatif.",
      en: "Live demo of using AI to build websites with tools like v0.dev and Bolt. Introducing AI-driven development for beginner developers and creative industry practitioners.",
    },
    links: [
      { labelId: "Tonton Rekaman", labelEn: "Watch Recording", href: "https://youtu.be/jztfelvj8UM" },
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/1lQkzTt7UvrDlQ86SdeCHz7kPOEFEGSDgPAxLT78BqC4/edit?usp=sharing" },
    ],
    organizer: { id: "Diselenggarakan oleh: AICO Community", en: "Organized by: AICO Community" },
  },
  {
    id: "bsb-webinar",
    category: "Webinar",
    tags: ["Personal Branding", "Career Development"],
    imageSrc: "/speaking/bsb.webp",
    title: {
      id: "More Than Just Code: Build a Powerful Personal Brand as a Developer",
      en: "More Than Just Code: Build a Powerful Personal Brand as a Developer",
    },
    subtitle: {
      id: "Belajar Sambil Beramal Season 5 - GDG Bandung",
      en: "Belajar Sambil Beramal Season 5 - GDG Bandung",
    },
    date: "20 Maret 2025",
    time: "15.00 - 16.00 WIB",
    location: "Live on Zoom",
    description: {
      id: "Sesi ini fokus pada personal branding developer. Membahas cara membangun reputasi melalui komunikasi efektif, berbagi pengetahuan, dan aktif di komunitas teknologi.",
      en: "This session focuses on developer personal branding. Discussing ways to build reputation through effective communication, knowledge sharing, and active participation in tech communities.",
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/1Om-ZNp9IzvwMjB4Zn8-wQPB2e2AJwQiNElNrudJXoYc/edit?usp=sharing" },
    ],
    organizer: { id: "Diselenggarakan oleh: GDG Bandung, GDG On Campus & Binary Nusantara", en: "Organized by: GDG Bandung, GDG On Campus & Binary Nusantara" },
  },
  {
    id: "partiums-seminar",
    category: "Seminar",
    tags: ["Technology Ethics", "Digital Literacy"],
    imageSrc: "/speaking/partiums.webp",
    title: {
      id: "Seminar Nasional: Etika Teknologi dan Dampak Sosial",
      en: "National Seminar: Technology Ethics and Social Impact",
    },
    subtitle: {
      id: "Literasi dan Etika di Era Teknologi",
      en: "Literacy and Ethics in the Technology Era",
    },
    date: "05 Oktober 2024",
    location: "Universitas Muhammadiyah Surakarta, Jawa Tengah",
    description: {
      id: "Seminar nasional membahas etika teknologi dan dampaknya terhadap masyarakat, mencakup:",
      en: "National seminar discussing technology ethics and its impact on society, covering:",
    },
    bullets: {
      id: [
        "Etika penggunaan teknologi di ranah publik",
        "Dampak sosial dari digitalisasi dan kecerdasan buatan",
        "Peran developer dalam membentuk ekosistem digital yang sehat",
      ],
      en: [
        "Ethics of technology use in public domain",
        "Social impact of digitalization and artificial intelligence",
        "Developer's role in shaping a healthy digital ecosystem",
      ],
    },
    links: [
      { labelId: "Lihat Dokumentasi", labelEn: "View Documentation", href: "https://drive.google.com/drive/folders/1SA8gdYKN51MhnAiS4Jw2b7KMaErUXPVQ" },
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/1nGqXbBuwlhv9QoQYRzyEyz4wBaRWhOcxdYu-Kfr4p1k/edit?usp=sharing" },
    ],
    organizer: { id: "Diselenggarakan oleh: HIMATIF Universitas Muhammadiyah Surakarta", en: "Organized by: HIMATIF Universitas Muhammadiyah Surakarta" },
  },
  {
    id: "bangkit-widyatama-2023",
    category: "Seminar",
    tags: ["Career Development", "Bangkit", "Google"],
    imageSrc: "/speaking/bangkit.webp",
    title: {
      id: "Sukses Karir IT Bersama Bangkit 2024",
      en: "IT Career Success with Bangkit 2024",
    },
    subtitle: {
      id: "by Bangkit Ambassador Universitas Widyatama",
      en: "by Bangkit Ambassador Widyatama University",
    },
    date: "08 Desember 2023",
    time: "13.00 - 16.00 WIB",
    location: "Univ. Widyatama, Bandung",
    description: {
      id: "Sebagai Bangkit 2023 Distinction Graduate dan GDSC Lead Widyatama, berbagi pengalaman tentang perjalanan karir IT melalui program Bangkit dan ekosistem Google Developer Student Clubs.",
      en: "As Bangkit 2023 Distinction Graduate and GDSC Lead Widyatama, sharing experiences about IT career journey through Bangkit program and Google Developer Student Clubs ecosystem.",
    },
    bullets: {
      id: [
        "Pengalaman mengikuti program Bangkit Academy",
        "Tips sukses dalam program pembelajaran intensif",
        "Peluang karir setelah lulus dari Bangkit",
        "Peran komunitas dalam pengembangan karir teknologi",
      ],
      en: [
        "Experience participating in Bangkit Academy program",
        "Tips for success in intensive learning programs",
        "Career opportunities after graduating from Bangkit",
        "The role of community in technology career development",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: Bangkit Ambassador & GDSC Universitas Widyatama",
      en: "Organized by: Bangkit Ambassador & GDSC Widyatama University",
    },
  },
  {
    id: "gdgoc-info-session",
    category: "Info Session",
    tags: ["Community", "Career Development"],
    imageSrc: "/speaking/gdgoc.webp",
    title: {
      id: "Empowering Your Tech Future: Discover Google Developer on Campus Widyatama!",
      en: "Empowering Your Tech Future: Discover Google Developer on Campus Widyatama!",
    },
    subtitle: { id: "GDGOC Info Session", en: "GDGOC Info Session" },
    date: "24 November 2024",
    time: "19.00- 21.00 WIB",
    location: "Live on Google Meet",
    description: {
      id: "Sebagai Former Lead GDSC '23, membagikan pengalaman seputar:",
      en: "As a Former GDSC Lead '23, sharing experiences about:",
    },
    bullets: {
      id: [
        "Kepemimpinan dan kontribusi dalam komunitas teknologi",
        "Insight membangun karir teknologi lewat ekosistem Google Developer",
        "Tips berkontribusi aktif di komunitas teknologi",
      ],
      en: [
        "Leadership and contribution in tech communities",
        "Insights on building tech career through Google Developer ecosystem",
        "Tips for active contribution in tech communities",
      ],
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/14cD8JzY5NyWRxGwIjLzPlVmn1ZJyNRpt0KpUfOKSJbU/edit?usp=sharing" },
    ],
    organizer: { id: "Diselenggarakan oleh: GDGoC – Universitas Widyatama", en: "Organized by: GDGoC – Universitas Widyatama" },
  },
  {
    id: "gdsc-info-session-2023",
    category: "Info Session",
    tags: ["Community", "Career Development", "GDSC"],
    imageSrc: "/speaking/gdsc2023.webp",
    title: {
      id: "GDSC Info Session: Kickstart Your Tech Career with GDSC",
      en: "GDSC Info Session: Kickstart Your Tech Career with GDSC",
    },
    subtitle: { id: "GDSC Widyatama Info Session", en: "GDSC Widyatama Info Session" },
    date: "21 Oktober 2023",
    time: "19.30 - 20.30 WIB",
    location: "Live on Google Meet",
    description: {
      id: "Info session GDSC Widyatama yang membahas peluang dan manfaat bergabung dengan Google Developer Student Clubs. Dipandu oleh Hadian Rahmat (Former Lead GDSC Widyatama 2020) dan Aditya Fakhri Riansyah (Lead GDSC Widyatama 2023).",
      en: "GDSC Widyatama info session discussing opportunities and benefits of joining Google Developer Student Clubs. Led by Hadian Rahmat (Former Lead GDSC Widyatama 2020) and Aditya Fakhri Riansyah (Lead GDSC Widyatama 2023).",
    },
    bullets: {
      id: [
        "Mengenal GDSC dan ekosistem Google Developer",
        "Peluang belajar dan networking di komunitas teknologi",
        "Pengalaman dari Former Lead dan Current Lead GDSC",
        "Tips memaksimalkan manfaat dari komunitas teknologi",
      ],
      en: [
        "Getting to know GDSC and Google Developer ecosystem",
        "Learning and networking opportunities in tech communities",
        "Experiences from Former Lead and Current Lead GDSC",
        "Tips to maximize benefits from tech communities",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: GDSC Widyatama University",
      en: "Organized by: GDSC Widyatama University",
    },
  },
  {
    id: "mezink-programming-101",
    category: "Workshop",
    tags: ["Programming", "Beginner", "Coding"],
    imageSrc: "/speaking/mezink.webp",
    title: {
      id: "Programming 101: Exploring the Coding Universe",
      en: "Programming 101: Exploring the Coding Universe",
    },
    subtitle: {
      id: "Mezink Academy Live Workshop",
      en: "Mezink Academy Live Workshop",
    },
    date: "25 Agustus",
    time: "19.30 WIB",
    location: "Live on Zoom",
    description: {
      id: "Workshop live interaktif untuk pemula yang ingin menjelajahi dunia pemrograman. Membahas dasar-dasar coding dan membangun fondasi yang kuat untuk perjalanan belajar programming.",
      en: "Interactive live workshop for beginners who want to explore the programming world. Discussing coding basics and building a strong foundation for the programming learning journey.",
    },
    bullets: {
      id: [
        "Pengenalan dasar pemrograman dan coding universe",
        "Memahami logika pemrograman untuk pemula",
        "Tips memilih bahasa pemrograman pertama",
        "Praktik langsung dengan mentor berpengalaman",
      ],
      en: [
        "Introduction to programming basics and coding universe",
        "Understanding programming logic for beginners",
        "Tips for choosing your first programming language",
        "Hands-on practice with experienced mentor",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: Mezink Academy",
      en: "Organized by: Mezink Academy",
    },
  },
  {
    id: "gamelab-glow-240",
    category: "Webinar",
    tags: ["Softskill", "Career Development", "AI"],
    imageSrc: "/speaking/gamelab.webp",
    title: {
      id: "GLOW#240 – Softskill untuk Raih Karier Software Engineer di Era AI",
      en: "GLOW#240 – Softskills to Achieve Software Engineer Career in AI Era",
    },
    subtitle: {
      id: "Gamelab Indonesia Online Webinar",
      en: "Gamelab Indonesia Online Webinar",
    },
    date: "14 Juni 2024",
    time: "15.30 - 16.30 WIB",
    location: "Live on Zoom",
    description: {
      id: "Sesi khusus membahas pengembangan softskill untuk software engineer:",
      en: "Special session discussing softskill development for software engineers:",
    },
    bullets: {
      id: [
        "Pentingnya softskill untuk menunjang karier di bidang pemrograman",
        "Keterampilan komunikasi, problem solving, dan teamwork",
        "Tantangan menjadi software engineer di era AI",
        "Tips praktis untuk mengembangkan diri sebagai developer modern",
      ],
      en: [
        "The importance of softskills for career support in programming",
        "Communication skills, problem solving, and teamwork",
        "Challenges of being a software engineer in the AI era",
        "Practical tips for self-development as a modern developer",
      ],
    },
    links: [
      { labelId: "Lihat Materi", labelEn: "View Materials", href: "https://docs.google.com/presentation/d/1SYh7nEgnVJApEeqOf3yB68rOlgR24qvOk2b1tjLGm3o/edit?usp=sharing" },
    ],
    organizer: { id: "Diselenggarakan oleh: GAMELAB Indonesia", en: "Organized by: GAMELAB Indonesia" },
  },
  {
    id: "uiuxindo-mindo-talk-1",
    category: "Talkshow",
    tags: ["Front-End", "Career", "Self-Taught"],
    imageSrc: "/speaking/uiuixindo.webp",
    title: {
      id: "Kiat Praktis Belajar Front-End Development Secara Otodidak Tanpa Modal",
      en: "Practical Tips for Self-Taught Front-End Development Without Capital",
    },
    subtitle: {
      id: "Mindo-Talk: TECHNOLOGY SERIES #1",
      en: "Mindo-Talk: TECHNOLOGY SERIES #1",
    },
    date: "30 April 2024",
    time: "19.00 - 20.00 WIB",
    location: "Live on Discord",
    description: {
      id: "Diskusi santai membahas strategi dan tips praktis belajar Front-End Development secara otodidak tanpa biaya, mulai dari roadmap belajar hingga tips mendapatkan pekerjaan.",
      en: "Casual discussion on strategies and practical tips for self-taught Front-End Development without cost, covering learning roadmaps to job hunting tips.",
    },
    bullets: {
      id: [
        "Tips belajar coding otodidak yang efektif",
        "Pemanfaatan sumber belajar gratis berkualitas",
        "Membangun portofolio tanpa modal",
        "Networking dan personal branding untuk pemula",
      ],
      en: [
        "Effective self-taught coding tips",
        "Leveraging high-quality free learning resources",
        "Building a portfolio without capital",
        "Networking and personal branding for beginners",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: UIUXINDO",
      en: "Organized by: UIUXINDO",
    },
    links: [],
  },
  {
    id: "gdsc-tech-ramadan-1",
    category: "Webinar",
    tags: ["IT Student", "Career", "Self-Development"],
    imageSrc: "/speaking/tech-ramadan.webp",
    title: {
      id: "Unleashing Your Potential as an IT Student",
      en: "Unleashing Your Potential as an IT Student",
    },
    subtitle: {
      id: "#TechRamadanSeries1 GDSC Polines x GDSC Widyatama",
      en: "#TechRamadanSeries1 GDSC Polines x GDSC Widyatama",
    },
    date: "22 Maret 2024",
    time: "14.30 - 16.00 WIB",
    location: "Live on Zoom",
    description: {
      id: "Sharing session santai ngabuburit membahas tips dan trik memaksimalkan potensi sebagai mahasiswa IT agar siap menghadapi dunia kerja.",
      en: "Casual sharing session while waiting for iftar, discussing tips and tricks to maximize potential as an IT student to be ready for the professional world.",
    },
    bullets: {
      id: [
        "Menggali potensi diri di luar perkuliahan",
        "Pentingnya komunitas untuk pertumbuhan karir",
        "Tips menyeimbangkan akademik dan organisasi",
        "Persiapan karir sejak masa kuliah",
      ],
      en: [
        "Unlocking self-potential beyond lectures",
        "Importance of communities for career growth",
        "Tips for balancing academics and organizations",
        "Career preparation since college days",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: GDSC Polines x GDSC Widyatama",
      en: "Organized by: GDSC Polines x GDSC Widyatama",
    },
    links: [],
  },
  {
    id: "dinotis-coding-pemula-2022",
    category: "Webinar",
    tags: ["Beginner", "Coding", "Career"],
    imageSrc: "/speaking/dinotis.webp",
    title: {
      id: "Begini Langkah Pertama Belajar Coding Untuk Pemula",
      en: "First Steps to Learn Coding for Beginners",
    },
    subtitle: {
      id: "#DinotisEdu",
      en: "#DinotisEdu",
    },
    date: "06 November 2022",
    time: "19.45 - 21.00 WIB",
    location: "Live on Dinotis",
    description: {
      id: "Sesi webinar untuk pemula yang ingin memulai perjalanan belajar coding. Membahas langkah-langkah praktis dan roadmap untuk memulai karir sebagai developer.",
      en: "Webinar session for beginners who want to start their coding journey. Discussing practical steps and roadmap to start a career as a developer.",
    },
    bullets: {
      id: [
        "Langkah pertama memulai belajar coding",
        "Memilih bahasa pemrograman yang tepat untuk pemula",
        "Sumber belajar gratis dan berkualitas",
        "Tips konsisten dalam belajar coding",
      ],
      en: [
        "First steps to start learning coding",
        "Choosing the right programming language for beginners",
        "Free and quality learning resources",
        "Tips for consistency in learning coding",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: Dinotis",
      en: "Organized by: Dinotis",
    },
  },
  {
    id: "shield-up-from-cyber-attack-techconnect-2022",
    category: "AMA Session",
    tags: ["Cyber Security", "Web Security", "Cyber Attack", "Web Developer", "Telegram"],
    imageSrc: "https://www.gambaryuk.com/1792483523603-lzrylz.webp",
    title: {
      id: "Shield Up from Cyber Attack",
      en: "Shield Up from Cyber Attack",
    },
    subtitle: {
      id: "ASK ME ANYTHING (AMA) with Techconnect",
      en: "ASK ME ANYTHING (AMA) with Techconnect",
    },
    date: "16 September 2022",
    time: "16.00 - 17.00 WIB",
    location: "Telegram",
    description: {
      id: "Sesi Ask Me Anything (AMA) di Telegram bersama Techconnect. Membahas fundamental kesiapan dan perlindungan sistem web dari ancaman cyber attack, celah keamanan umum, serta langkah praktis bagi web developer untuk memproteksi aplikasi.",
      en: "Ask Me Anything (AMA) session on Telegram with Techconnect. Discussing web system security fundamentals against cyber attack threats, common vulnerabilities, and practical steps for web developers to shield applications.",
    },
    bullets: {
      id: [
        "Pengenalan ragam jenis cyber attack yang kerap mengancam sistem digital",
        "Langkah preventif dan best practices keamanan dasar untuk web developer",
        "Strategi proteksi data dan penanganan insiden keamanan web",
        "Sesi tanya jawab terbuka (Ask Me Anything) seputar keamanan siber dan web development",
      ],
      en: [
        "Overview of common cyber attack types threatening digital systems",
        "Preventive measures and basic security best practices for web developers",
        "Data protection strategies and handling web security incidents",
        "Open Ask Me Anything (AMA) Q&A session regarding cybersecurity and web development",
      ],
    },
    organizer: {
      id: "Diselenggarakan oleh: Techconnect",
      en: "Organized by: Techconnect",
    },
    links: [],
  },
]

