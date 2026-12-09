export const HOSPITAL_INFO = {
  name: "Index Super Speciality Hospital",
  shortName: "INDEX",
  city: "Indore",
  address: "Nemawar Road, Near Khudel, Indore, MP 452016",
  helplineDisplay: "0731-4013600",
  helplineTel: "tel:+917314013600",
  emergencyDisplay: "0731-4013999",
  emergencyTel: "tel:+917314013999",
  email: "care@indexhospital.org",
  opdHours: "Mon – Sat · 8:00 AM – 8:00 PM | Sun · 8:00 AM – 2:00 PM",
  mapsUrl: "https://maps.google.com/?q=Index+Medical+College+Hospital+Nemawar+Road+Indore",
};

export const NAV_ITEMS = [
  {
    id: "about",
    label: "About",
    href: "#about",
    summary: "1,000+ bed tertiary campus under Malwanchal University, Indore.",
    subItems: [
      { title: "Overview & Vision", desc: "Institutional legacy & clinical leadership", href: "#about" },
      { title: "Accreditations", desc: "NABH, NABL, ECHS & ISO 9001:2015 standards", href: "#accreditations" },
      { title: "Care Philosophy", desc: "Clinical excellence, integrity & community", href: "#philosophy" },
      { title: "Campus Infrastructure", desc: "Modular OTs, 3T MRI & critical care suites", href: "#gallery" },
    ],
  },
  {
    id: "departments",
    label: "Specialties",
    href: "#departments",
    summary: "50+ super-speciality clinical & surgical centers of excellence.",
    subItems: [
      { title: "Cardiology & Cardiac Surgery", desc: "24×7 Cath Lab, angioplasty & bypass", href: "#departments" },
      { title: "Neurology & Neurosurgery", desc: "Stroke unit, spine & skull-base surgery", href: "#departments" },
      { title: "Orthopedics & Robotics", desc: "Robotic knee & hip joint replacement", href: "#departments" },
      { title: "Oncology & Cancer Care", desc: "Medical, surgical & radiation oncology", href: "#departments" },
      { title: "Gastroenterology & Hepatology", desc: "Advanced endoscopy & hepatobiliary unit", href: "#departments" },
      { title: "Urology, Nephrology & Dialysis", desc: "Renal care, stone & minimally invasive urology", href: "#departments" },
      { title: "Women, Child & IVF", desc: "High-risk obstetrics, NICU & fertility", href: "#departments" },
      { title: "ENT, Ophthalmology & Derma", desc: "Micro-ear, phaco eye & clinical dermatology", href: "#departments" },
    ],
  },
  {
    id: "facilities",
    label: "Facilities",
    href: "#pillars",
    summary: "Round-the-clock trauma response, modular OTs & advanced diagnostics.",
    subItems: [
      { title: "24×7 Emergency & Trauma", desc: "Rapid triage & PM Relief cashless trauma", href: "#pillars" },
      { title: "Critical Care & ICU Units", desc: "100+ dedicated NICU, PICU & ICCU beds", href: "#pillars" },
      { title: "15+ Modular Operation Theaters", desc: "HEPA-filtered robotic & laparoscopic suites", href: "#gallery" },
      { title: "3T MRI & 128-Slice CT", desc: "NABL-accredited imaging & pathology lab", href: "#gallery" },
    ],
  },
  {
    id: "news",
    label: "Updates",
    href: "#news",
    summary: "Clinical milestones, cashless schemes & medical breakthroughs.",
    subItems: [],
  },
  {
    id: "contact",
    label: "Contact",
    href: "#contact-footer",
    summary: "Directions to Nemawar Road campus & 24×7 patient helpdesk.",
    subItems: [],
  },
];

export const HERO_SLIDES = [
  {
    id: 1,
    image: "/images/luxury-hospital-atrium.jpg",
    fallbackImage: "/images/image_51.jpg",
    kicker: "NABH & NABL Accredited · Indore",
    headline: "Tertiary medicine, built around",
    italicAccent: "human dignity.",
    description:
      "Index Super Speciality Hospital unites 200+ senior consultants, 1,000+ beds, and 15+ modular operating theaters on Nemawar Road—delivering decisive care 24 hours a day.",
    metric: { value: "1,000+", label: "Hospital Beds" },
    secondaryMetric: { value: "50+", label: "Super Specialties" },
  },
  {
    id: 2,
    image: "/hero/hero3.png",
    fallbackImage: "/images/cardiac-cath-lab.jpg",
    kicker: "24×7 Cardiac & Trauma Command",
    headline: "When every second counts,",
    italicAccent: "precision responds.",
    description:
      "Dedicated emergency trauma bays, rapid Cath Lab activation, and 100+ critical care ICU beds staffed around the clock by senior intensivists and cardiologists.",
    metric: { value: "< 15 min", label: "Trauma Triage" },
    secondaryMetric: { value: "24×7", label: "Cath Lab Ready" },
  },
  {
    id: 3,
    image: "/hero/hero4.png",
    fallbackImage: "/hero/hero2.png",
    kicker: "Robotic & Minimally Invasive Surgery",
    headline: "Surgical mastery with",
    italicAccent: "faster recovery.",
    description:
      "From robotic joint replacements to complex neurovascular interventions, our HEPA-filtered modular surgical suites set the benchmark in Central India.",
    metric: { value: "15+", label: "Modular OTs" },
    secondaryMetric: { value: "200+", label: "Senior Specialists" },
  },
];

export const DEPARTMENTS = [
  {
    id: "cardiology",
    name: "Cardiology & Cardiac Sciences",
    category: "Cardiac & Neuro",
    leadTag: "24×7 Cath Lab",
    image: "/images/cardiac-cath-lab.jpg",
    procedures: ["Primary Angioplasty", "Bypass & Valve Surgery", "Electrophysiology"],
    description: "Comprehensive heart care from preventive echo screening to emergency interventional cardiology.",
  },
  {
    id: "neurology",
    name: "Neurology & Neurosurgery",
    category: "Cardiac & Neuro",
    leadTag: "Stroke Ready",
    image: "/hero/hero3.png",
    procedures: ["Acute Stroke Thrombolysis", "Micro-Neurosurgery", "Spine Reconstruction"],
    description: "24-hour neuro-trauma team managing stroke, epilepsy, and complex cranial & spinal disorders.",
  },
  {
    id: "orthopedics",
    name: "Orthopedics & Robotic Joints",
    category: "Surgical",
    leadTag: "Robotic Precision",
    image: "/hero/hero4.png",
    procedures: ["Robotic Knee Replacement", "Total Hip Arthroplasty", "Sports Ligament Repair"],
    description: "Sub-millimeter robotic joint alignment enabling faster mobilization and minimal post-op pain.",
  },
  {
    id: "oncology",
    name: "Oncology & Cancer Institute",
    category: "Surgical",
    leadTag: "Tumor Board",
    image: "/hero/hero2.png",
    procedures: ["Onco-Surgery", "Precision Chemotherapy", "Palliative & Integrative Care"],
    description: "Multidisciplinary tumor-board protocols combining surgical precision with compassionate recovery.",
  },
  {
    id: "diagnostics",
    name: "3T MRI & Advanced Imaging",
    category: "Diagnostics",
    leadTag: "NABL Certified",
    image: "/images/mri-diagnostics.jpg",
    procedures: ["3 Tesla Wide-Bore MRI", "128-Slice Cardiac CT", "Automated Pathology"],
    description: "Rapid, high-definition diagnostic reporting integrated directly with consultant bedside terminals.",
  },
  {
    id: "urology",
    name: "Urology & Renal Sciences",
    category: "Specialty Care",
    leadTag: "Endourology",
    image: "/images/luxury-hospital-atrium.jpg",
    procedures: ["Laser Stone Surgery (RIRS)", "Dialysis Center", "Reconstructive Urology"],
    description: "Minimally invasive laser urology paired with a dedicated infection-controlled hemodialysis unit.",
  },
  {
    id: "women-child",
    name: "High-Risk Obstetrics, IVF & NICU",
    category: "Women & Child",
    leadTag: "Level III NICU",
    image: "/images/deluxe-patient-suite.jpg",
    procedures: ["High-Risk Pregnancy Care", "Assisted Fertility (IVF)", "Neonatal Intensive Care"],
    description: "Round-the-clock maternal-fetal specialists protecting mothers and newborns in critical deliveries.",
  },
  {
    id: "ent-eye",
    name: "ENT, Ophthalmology & Derma",
    category: "Specialty Care",
    leadTag: "Micro-Surgery",
    image: "/images/image_51.jpg",
    procedures: ["Micro-Ear & Sinus Surgery", "Phaco Cataract Care", "Clinical Dermatology"],
    description: "High-precision outpatient and daycare surgical clinics for sensory and dermatological health.",
  },
];

export const PILLARS = [
  {
    id: "clinical",
    index: "01",
    badge: "50+ Super Specialties",
    title: "Multidisciplinary Clinical Depth",
    summary:
      "Every complex case benefits from cross-specialty tumor and clinical boards—bringing cardiologists, intensivists, and surgeons to one bedside plan.",
    highlights: ["50+ specialized clinical departments", "Evidence-based global treatment protocols", "Dedicated pre- and post-operative rehabilitation"],
    metric: "1,000+",
    metricLabel: "Bed Tertiary Capacity",
    image: "/hero/hero2.png",
  },
  {
    id: "trauma",
    index: "02",
    badge: "24×7 Emergency & Cashless",
    title: "Decisive Trauma & Cardiac Response",
    summary:
      "Equipped with rapid-triage trauma bays, 100+ critical care ICU beds, and cashless coverage under PM Relief, ECHS, and major insurance TPAs.",
    highlights: ["225+ accident patients treated cashless via PM Relief", "Instant Cath Lab & ventilator availability", "24×7 NABL pathology & blood bank"],
    metric: "< 15m",
    metricLabel: "Emergency Triage",
    image: "/hero/hero3.png",
  },
  {
    id: "tech",
    index: "03",
    badge: "Next-Gen Infrastructure",
    title: "Robotic Surgery & 3T Imaging",
    summary:
      "15+ HEPA-filtered modular operation theaters paired with robotic orthopedic assistance, 3 Tesla MRI, and 128-Slice CT diagnostics.",
    highlights: ["Sub-millimeter robotic joint precision", "Minimal incision laparoscopic suites", "Automated NABL laboratory turnaround"],
    metric: "15+",
    metricLabel: "Modular OTs",
    image: "/images/mri-diagnostics.jpg",
  },
  {
    id: "community",
    index: "04",
    badge: "Affordable & Ethical",
    title: "Transparent Care for Every Family",
    summary:
      "Rooted in Malwanchal University's academic mission, we provide top-tier treatment with transparent billing, rural outreach camps, and patient advocacy.",
    highlights: ["2L+ patients served across Central India", "Transparent estimates & 24×7 helpdesk", "Regular free rural screening camps"],
    metric: "200+",
    metricLabel: "Senior Consultants",
    image: "/images/deluxe-patient-suite.jpg",
  },
];

export const ACCREDITATIONS = [
  {
    id: "nabh",
    code: "NABH",
    title: "NABH Accredited",
    subtitle: "National Accreditation Board for Hospitals & Healthcare Providers",
    logo: "/logos/image_10.webp",
  },
  {
    id: "nabl",
    code: "NABL",
    title: "NABL Certified",
    subtitle: "Testing & Calibration Laboratories Diagnostic Accuracy",
    logo: "/logos/image_15.png",
  },
  {
    id: "echs",
    code: "ECHS",
    title: "ECHS Empanelled",
    subtitle: "Ex-Servicemen Contributory Health Scheme (Armed Forces)",
    logo: "/logos/echs.jpg",
  },
  {
    id: "iso",
    code: "ISO 9001",
    title: "ISO 9001:2015",
    subtitle: "Certified Quality Management & Clinical Governance",
    logo: "/logos/image_14.jpeg",
  },
];

export const CAMPUS_GALLERY = [
  {
    id: 1,
    title: "Index Super Speciality Campus",
    category: "Architecture",
    caption: "Sprawling 1,000+ bed medical campus on Nemawar Road, Indore.",
    image: "/images/image_51.jpg",
  },
  {
    id: 2,
    title: "Grand Atrium & Patient Concierge",
    category: "Hospitality",
    caption: "Calm, sunlit reception & international patient helpdesk.",
    image: "/images/luxury-hospital-atrium.jpg",
  },
  {
    id: 3,
    title: "Interventional Cardiac Cath Lab",
    category: "Cardiac Suite",
    caption: "24×7 emergency angiography & complex coronary interventions.",
    image: "/images/cardiac-cath-lab.jpg",
  },
  {
    id: 4,
    title: "3T MRI & 128-Slice CT Wing",
    category: "Diagnostics",
    caption: "Wide-bore calming imaging designed to minimize patient anxiety.",
    image: "/images/mri-diagnostics.jpg",
  },
  {
    id: 5,
    title: "Modular Robotic Operation Theater",
    category: "Surgical Suite",
    caption: "15+ laminar-airflow surgical suites with robotic assistance.",
    image: "/hero/hero4.png",
  },
  {
    id: 6,
    title: "Critical Care & Trauma ICU",
    category: "Critical Care",
    caption: "100+ monitored ICU beds with 1:1 critical nursing protocols.",
    image: "/hero/hero3.png",
  },
  {
    id: 7,
    title: "Deluxe In-Patient Recovery Suite",
    category: "Patient Suites",
    caption: "Private sunlit suites crafted for restful family-centered healing.",
    image: "/images/deluxe-patient-suite.jpg",
  },
  {
    id: 8,
    title: "Multidisciplinary Specialist Rounds",
    category: "Clinical Team",
    caption: "200+ senior physicians collaborating across 50+ specialties.",
    image: "/hero/hero2.png",
  },
];

export const NEWS_STORIES = [
  {
    id: 1,
    featured: true,
    category: "High-Risk Obstetrics",
    date: "July 05, 2026",
    readTime: "3 min read",
    image: "/images/deluxe-patient-suite.jpg",
    title: "Index Super Speciality Hospital Saves Mother and Baby in Rare High-Risk Pregnancy",
    excerpt:
      "A multidisciplinary team of senior obstetricians, cardiac anesthesiologists, and Level-III neonatologists coordinated round-the-clock ICU management to deliver both mother and newborn safely.",
    body: [
      "At Index Super Speciality Hospital, Indore, a coordinated team of maternal-fetal specialists, intensivists, and Level-III NICU neonatologists successfully managed an extraordinarily rare high-risk pregnancy complication.",
      "Using continuous hemodynamic monitoring and rapid multi-specialty intervention, both mother and child stabilized without complication and were discharged home in healthy condition.",
    ],
  },
  {
    id: 2,
    featured: false,
    category: "Cashless Trauma Care",
    date: "June 01, 2026",
    readTime: "2 min read",
    image: "/hero/hero3.png",
    title: "PM Relief Scheme Becomes a Lifeline: 225+ Road Accident Victims Treated Cashless",
    excerpt:
      "Emergency trauma units delivered zero-cost emergency surgeries and critical ICU stabilization under the central relief initiative.",
    body: [
      "Index Hospital's 24×7 Trauma & Emergency Command has provided seamless, cashless stabilization and life-saving surgical intervention to over 225 road accident victims under the PM Relief Scheme.",
      "With dedicated emergency bays and immediate blood bank & radiology access, patients receive critical golden-hour treatment without financial delay.",
    ],
  },
  {
    id: 3,
    featured: false,
    category: "Clinical Innovation",
    date: "June 01, 2026",
    readTime: "3 min read",
    image: "/images/luxury-hospital-atrium.jpg",
    title: "Madhya Pradesh's First Integrative Medicine Department Launches at Index Hospital",
    excerpt:
      "Uniting evidence-based modern surgical care with structured pain management, nutrition, and holistic recovery protocols.",
    body: [
      "Pioneering holistic tertiary healthcare in Central India, Index Super Speciality Hospital has inaugurated Madhya Pradesh's first dedicated Integrative Medicine Department.",
      "The department works alongside oncology, orthopedics, and cardiology teams to accelerate recovery, reduce chronic pain, and improve long-term quality of life.",
    ],
  },
  {
    id: 4,
    featured: false,
    category: "Robotic Orthopedics",
    date: "May 15, 2026",
    readTime: "2 min read",
    image: "/hero/hero4.png",
    title: "Robotic Knee Replacement Restores Pain-Free Mobility for Farmer Within 24 Hours",
    excerpt:
      "Sub-millimeter robotic alignment enabled same-day standing and rapid return to livelihood after years of severe osteoarthritis.",
    body: [
      "Suffering from severe bilateral knee arthritis for nearly a decade, a farmer from rural Madhya Pradesh regained pain-free walking ability within 24 hours of undergoing robotic-assisted knee replacement at Index Hospital.",
      "Robotic navigation preserved healthy bone stock and balanced ligaments with sub-millimeter accuracy.",
    ],
  },
];
