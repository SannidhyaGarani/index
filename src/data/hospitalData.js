export const HOSPITAL_INFO = {
  name: "Index Super Speciality Hospital",
  shortName: "Index",
  fullEntity: "Index Medical College Hospital & Research Centre",
  university: "Malwanchal University Indore (Index Group of Institutions)",
  city: "Indore",
  address: "Index Hospital, Near Khudel, Nemawar Road, NH-59A, District Indore, MP-452016",
  shortAddress: "Near Khudel, Nemawar Rd, NH-59A, Indore",
  helplineDisplay: "+91 78801 54609",
  helplineTel: "tel:+917880154609",
  emergencyDisplay: "+91 78801 54609",
  emergencyTel: "tel:+917880154609",
  email: "info@indexgroup.in",
  marketingEmail: "marketing@indexgroup.in",
  opdHours: "24×7 Emergency | OPD: Mon–Sat 9:00 AM – 5:00 PM",
  mapsUrl: "https://maps.google.com/?q=Index+Hospital+Near+Khudel+Nemawar+Road+NH-59A+Indore+MP+452016",
  socials: {
    facebook: "https://www.facebook.com/people/Index-Super-Speciality-Hospital-Indore/100090989580022/",
    twitter: "https://twitter.com/index_hospital",
    instagram: "https://www.instagram.com/indexhospital/",
    youtube: "https://youtube.com/@IndexHospital",
  },
  logos: {
    emblem: "/logos/image_3.png",
    officialWordmark: "/official/logos/index-logo.png",
    university: "/official/logos/malwanchal-logo.png",
    nabhBanner: "/official/logos/nabh-banner.png",
  },
};

export const NAV_ITEMS = [
  {
    id: "about",
    label: "About Us",
    href: "#about",
    summary: "Situated in the heart of Indore — excellence in clinical care & medical education.",
    subItems: [
      { title: "About Index Hospital", desc: "Overview, clinical legacy & campus", href: "#about" },
      { title: "Chairman's & Leadership Message", desc: "Vision from Vice-Chairman & Medical Superintendent", href: "#philosophy" },
      { title: "Mission, Vision & Values", desc: "Excellence, Community & Integrity", href: "#philosophy" },
      { title: "Certificates & Accreditations", desc: "NABH, NABL, ECHS & ISO Certified", href: "#accreditations" },
    ],
  },
  {
    id: "departments",
    label: "Departments",
    href: "#departments",
    summary: "Comprehensive super-speciality & broad-speciality clinical departments.",
    subItems: [
      { title: "Department of Cardiology", desc: "24×7 Cath Lab & interventional heart care", href: "#departments" },
      { title: "Department of Neurology", desc: "Neuro-diagnostics, stroke & brain care", href: "#departments" },
      { title: "Department of Orthopaedics", desc: "Joint replacement, trauma & spine care", href: "#departments" },
      { title: "Department of General Medicine", desc: "Primary, chronic & critical care medicine", href: "#departments" },
      { title: "Department of Pediatrics & IVF", desc: "Child health, NICU & fertility services", href: "#departments" },
      { title: "Department of Urology", desc: "Endourology, kidney care & transplant unit", href: "#departments" },
      { title: "ENT & Ophthalmology", desc: "Ear, nose, throat & micro-eye care", href: "#departments" },
      { title: "Dermatology & Radio Diagnosis", desc: "Skin care, CT scan, MRI & imaging", href: "#departments" },
    ],
  },
  {
    id: "doctors",
    label: "Doctors",
    href: "#doctors",
    summary: "Senior specialists with 10+ years of clinical excellence.",
    subItems: [],
  },
  {
    id: "facilities",
    label: "Facilities & Services",
    href: "#pillars",
    summary: "24×7 emergency, modular OTs, diagnostics & Government Health Schemes.",
    subItems: [
      { title: "Emergency & Trauma Care", desc: "24×7 critical-care & trauma management", href: "#pillars" },
      { title: "Government Schemes", desc: "ECHS, ESIC, Janani Suraksha & Sanjivni Yojna", href: "#accreditations" },
      { title: "Transplant & Implants", desc: "Kidney, Cornea Transplant & Cochlear Implants", href: "#pillars" },
      { title: "Diagnostic & Imaging Services", desc: "MRI, CT Scan, NABL Pathology & Dialysis", href: "#gallery" },
      { title: "Special School", desc: "Dedicated special education & rehabilitation", href: "#philosophy" },
      { title: "Wards & Rooms", desc: "Spacious ICU units, wards & patient rooms", href: "#gallery" },
    ],
  },
  {
    id: "explore",
    label: "Explore",
    href: "#news",
    summary: "Latest press releases, clinical milestones & campus gallery.",
    subItems: [
      { title: "Latest News & Events", desc: "Medical breakthroughs & Mega Health Camps", href: "#news" },
      { title: "Our Specialists", desc: "Consultants with 10+ years of experience", href: "#doctors" },
      { title: "Gallery & Infrastructure", desc: "Cath Lab, ICU, Dialysis & CT Scan suites", href: "#gallery" },
      { title: "Virtual Campus Overview", desc: "Tour our Nemawar Road medical campus", href: "#about" },
    ],
  },
  {
    id: "contact",
    label: "Contact Us",
    href: "#contact-footer",
    summary: "Nemawar Road, NH-59A, Near Khudel, Indore · +91 78801 54609",
    subItems: [],
  },
];

export const HERO_MEDIA = {
  videoUrl: "https://res.cloudinary.com/xnpswwjl/video/upload/v1797485942/854763747.mp4",
  fallbackImage: "/official/hero/campus-building.jpg",
  kicker: "Welcome to Index Super Speciality Hospital",
  headline: "Your Path to",
  italicAccent: "Exceptional Healthcare.",
  description:
    "Situated in Indore on Nemawar Road, Index Super Speciality Hospital unites cutting-edge medical technology, experienced specialists, and NABH & NABL accredited clinical excellence.",
  metric: { value: "NABH", label: "Hospital Accredited" },
  secondaryMetric: { value: "100+", label: "Specialist Doctors" },
};

export const HERO_SLIDES = [
  {
    id: 1,
    image: "/official/hero/campus-building.jpg",
    kicker: "Welcome to Index Super Speciality Hospital",
    headline: "Your Path to",
    italicAccent: "Exceptional Healthcare.",
    description:
      "Situated in Indore on Nemawar Road, Index Super Speciality Hospital unites cutting-edge medical technology, experienced specialists, and NABH & NABL accredited clinical excellence.",
    metric: { value: "NABH", label: "Hospital Accredited" },
    secondaryMetric: { value: "100+", label: "Specialist Doctors" },
  },
  {
    id: 2,
    image: "/official/hero/doctor-patient.jpg",
    kicker: "Your Wellness, Our Priority",
    headline: "Compassionate Care with",
    italicAccent: "Trusted Excellence.",
    description:
      "From preventive diagnostics to complex super-speciality treatments, our doctors and nurses connect with every patient through ethical medical practice and personalized support.",
    metric: { value: "24×7", label: "Emergency & Trauma" },
    secondaryMetric: { value: "15+", label: "Critical-Care Units" },
  },
  {
    id: 3,
    image: "/official/hero/hero-team.jpg",
    kicker: "Trusted by Thousands, Chosen for Excellence",
    headline: "Discover the Pinnacle of",
    italicAccent: "Modern Clinical Care.",
    description:
      "Equipped with Cath Lab, 3T/1.5T MRI, Siemens CT Scan, modular Operation Theatres, and dedicated Dialysis & ICU suites—delivering accurate diagnosis and faster recovery.",
    metric: { value: "NABL", label: "Lab & Diagnostics" },
    secondaryMetric: { value: "ECHS", label: "Approved Center" },
  },
];

export const DEPARTMENTS = [
  {
    id: "cardiology",
    name: "Department of Cardiology",
    category: "Super Speciality",
    leadTag: "Cath Lab Ready",
    image: "/official/departments/cardiology.jpg",
    procedures: ["Coronary Angiography", "Interventional Cardiology", "24×7 Cardiac Care"],
    description:
      "Where compassionate care and cutting-edge cardiac expertise meet—equipped with a modern Cath Lab and intensive coronary care.",
  },
  {
    id: "neurology",
    name: "Department of Neurology",
    category: "Super Speciality",
    leadTag: "Brain & Spine",
    image: "/official/departments/neurology.jpg",
    procedures: ["Stroke Management", "Neuro Diagnostics", "Skull & Spine Care"],
    description:
      "Comprehensive neurological evaluation and complex neurosurgical interventions backed by dedicated ICU monitoring.",
  },
  {
    id: "orthopedics",
    name: "Department of Orthopaedics",
    category: "Surgical",
    leadTag: "Joint & Trauma",
    image: "/official/departments/orthopedics.jpg",
    procedures: ["Robotic Joint Replacement", "Trauma Reconstruction", "Physiotherapy"],
    description:
      "Skilled orthopaedic surgeons and rehabilitation specialists restoring pain-free mobility from trauma and arthritis.",
  },
  {
    id: "general-medicine",
    name: "General Medicine",
    category: "Broad Speciality",
    leadTag: "Primary & Chronic",
    image: "/official/departments/general-medicine.jpg",
    procedures: ["Internal Medicine", "Diabetes & Hypertension", "Infectious Care"],
    description:
      "Where clinical insight and holistic diagnosis intersect for comprehensive adult and multi-system medical care.",
  },
  {
    id: "urology",
    name: "Department of Urology",
    category: "Super Speciality",
    leadTag: "Renal & Transplant",
    image: "/official/departments/urology.jpg",
    procedures: ["Kidney Transplantation", "Endourology & Stone Care", "Dialysis Unit"],
    description:
      "Specialized urological surgery, laser stone management, and an approved Kidney Transplantation program.",
  },
  {
    id: "pediatrics",
    name: "Department of Pediatrics",
    category: "Women & Child",
    leadTag: "NICU & Child Care",
    image: "/official/departments/pediatrics.jpg",
    procedures: ["Pediatric Intensive Care", "Child Health & Immunization", "Neonatology"],
    description:
      "Dedicated pediatricians delivering gentle, evidence-based inpatient, neonatal, and outpatient care for children.",
  },
  {
    id: "obgyn-ivf",
    name: "Obstetrics, Gynecology & IVF",
    category: "Women & Child",
    leadTag: "JSY & Fertility",
    image: "/official/departments/obgyn.jpg",
    procedures: ["High-Risk Pregnancy", "IVF & Fertility Services", "Laparoscopic Gynecology"],
    description:
      "Comprehensive women's health, Janani Suraksha Yojana maternity care, and advanced IVF fertility support.",
  },
  {
    id: "radiodiagnosis",
    name: "Radio Diagnosis & Imaging",
    category: "Diagnostics",
    leadTag: "MRI & CT Scan",
    image: "/official/departments/radiology.jpg",
    procedures: ["MRI Imaging", "Siemens CT Scan", "Digital Ultrasound & X-Ray"],
    description:
      "High-resolution diagnostic imaging operating round the clock for rapid, accurate clinical decision-making.",
  },
  {
    id: "ent",
    name: "Department of ENT",
    category: "Broad Speciality",
    leadTag: "Cochlear Implants",
    image: "/official/departments/ent.jpg",
    procedures: ["Cochlear Implants", "Micro-Ear Surgery", "Head & Neck Care"],
    description:
      "Highly skilled Ear, Nose, and Throat specialists providing microsurgical and cochlear implant rehabilitation.",
  },
  {
    id: "ophthalmology",
    name: "Department of Ophthalmology",
    category: "Broad Speciality",
    leadTag: "Cornea Transplant",
    image: "/official/departments/ophthalmology.jpg",
    procedures: ["Cornea Transplantation", "Cataract Micro-Surgery", "Blindness Control"],
    description:
      "Advanced eye care under District Blindness Control Society with specialized corneal transplantation facilities.",
  },
  {
    id: "dermatology",
    name: "Department of Dermatology",
    category: "Broad Speciality",
    leadTag: "Skin & VD",
    image: "/official/departments/dermatology.jpg",
    procedures: ["Clinical Dermatology", "Skin & VD Care", "Allergy Diagnostics"],
    description:
      "Evidence-based diagnosis and treatment for acute and chronic dermatological conditions.",
  },
  {
    id: "ivf",
    name: "IVF & Fertility Center",
    category: "Women & Child",
    leadTag: "Assisted Fertility",
    image: "/official/departments/ivf.jpg",
    procedures: ["IVF Counseling", "Fertility Diagnostics", "Embryology Support"],
    description:
      "Dedicated assisted-reproduction care combining modern embryology protocols with empathetic family counseling.",
  },
];

export const DOCTORS = [
  {
    name: "Dr. Sudhir Mourya",
    qualification: "MD (Medicine)",
    department: "General Medicine",
    image: "/official/doctors/sudhir-mourya.jpg",
  },
  {
    name: "Dr. Amit Katlana",
    qualification: "M.S. General Surgery",
    department: "General & Laparoscopic Surgery",
    image: "/official/doctors/amit-katlana.jpg",
  },
  {
    name: "Dr. Nilesh Guru",
    qualification: "MBBS, MS (Urology)",
    department: "Department of Urology",
    image: "/official/doctors/nilesh-guru.jpg",
  },
  {
    name: "Dr. Swati Prashant",
    qualification: "MD (Pediatrics)",
    department: "Department of Pediatrics",
    image: "/official/doctors/swati-prashant.jpg",
  },
  {
    name: "Dr. Pooja Deodhar",
    qualification: "MBBS, DGO, DNB",
    department: "Obstetrics & Gynecology",
    image: "/official/doctors/pooja-deodhar.jpg",
  },
  {
    name: "Dr. Sonali Mittal",
    qualification: "MBBS, MS (Ophthalmology)",
    department: "Department of Ophthalmology",
    image: "/official/doctors/sonali-mittal.jpg",
  },
  {
    name: "Dr. Parikshit Sharma",
    qualification: "MD (Skin & VD)",
    department: "Department of Dermatology",
    image: "/official/doctors/parikshit-sharma.jpg",
  },
  {
    name: "Dr. Sheetal Singh",
    qualification: "MD Radiodiagnosis",
    department: "Radio Diagnosis & Imaging",
    image: "/official/doctors/sheetal-singh.png",
  },
];

export const PILLARS = [
  {
    id: "specialization",
    index: "01",
    badge: "Comprehensive Specialization",
    title: "Multi-Disciplinary Medical Expertise",
    summary:
      "Index Super Speciality Hospital is renowned for extensive expertise across Cardiology, Neurology, Oncology, Orthopaedics, Urology, and broad clinical specialties under one roof.",
    highlights: [
      "Cardiology, Neurology & Oncology units",
      "Kidney & Cornea Transplantation programs",
      "Cochlear Implants & Special School support",
    ],
    metric: "15+",
    metricLabel: "Clinical Departments",
    image: "/official/departments/cardiology.jpg",
  },
  {
    id: "technology",
    index: "02",
    badge: "Advanced Technology",
    title: "Hi-Tech Operation Theatres & Imaging",
    summary:
      "Equipped with newly inaugurated hi-tech modular Operation Theatres, GE MRI, Siemens CT Scan, Cath Lab, and NABL-accredited laboratories for accurate diagnosis and faster recovery.",
    highlights: [
      "Three newly inaugurated Hi-Tech OTs",
      "Cath Lab, MRI & Siemens CT Scan",
      "15+ Critical-Care ICU & Dialysis Units",
    ],
    metric: "24×7",
    metricLabel: "Trauma & Cath Lab",
    image: "/official/hero/hero-diagnostics.jpg",
  },
  {
    id: "schemes",
    index: "03",
    badge: "Accessible & Govt Schemes",
    title: "Top-Notch & Budget-Friendly Care",
    summary:
      "Committed to community health through cashless Government Schemes including ECHS, ESIC, Janani Suraksha Yojana, Sanjivni Yojna, District Blindness Control, and Seva Sankalp Mega Camps.",
    highlights: [
      "ECHS & ESIC empanelled healthcare",
      "Janani Suraksha & Sanjivni Yojna",
      "Free Mega Health Camps across Indore",
    ],
    metric: "ECHS",
    metricLabel: "Veterans Empanelled",
    image: "/official/hero/doctor-patient.jpg",
  },
  {
    id: "team",
    index: "04",
    badge: "Expert Medical Team",
    title: "Specialists with 10+ Years Experience",
    summary:
      "Our senior doctors, surgeons, nurses, and support staff deliver personalized, empathetic care with efficient admission procedures and transparent communication.",
    highlights: [
      "100+ experienced doctors & faculty",
      "Strong doctor–patient communication",
      "Ethical & compassionate hospital care",
    ],
    metric: "100+",
    metricLabel: "Senior Doctors",
    image: "/official/gallery/icu.jpg",
  },
];

export const ACCREDITATIONS = [
  {
    id: "nabh",
    code: "NABH",
    title: "NABH Accredited",
    subtitle: "National Accreditation Board for Hospitals & Healthcare Providers",
    logo: "/official/logos/nabh.webp",
  },
  {
    id: "nabl",
    code: "NABL",
    title: "NABL Certified",
    subtitle: "National Accreditation Board for Testing & Calibration Laboratories",
    logo: "/official/logos/nabl.png",
  },
  {
    id: "echs",
    code: "ECHS",
    title: "ECHS Approved",
    subtitle: "Ex-Servicemen Contributory Health Scheme for Armed Forces",
    logo: "/official/logos/echs.png",
  },
  {
    id: "iso",
    code: "ISO",
    title: "ISO – IIDS / IMCHRC",
    subtitle: "Certified Quality Management & Clinical Safety Standards",
    logo: "/official/logos/iso.jpg",
  },
];

export const CAMPUS_GALLERY = [
  {
    id: 1,
    title: "Index Super Speciality Campus",
    category: "Campus",
    caption: "Index Hospital, Near Khudel, Nemawar Road, NH-59A, Indore.",
    image: "/official/hero/campus-building.jpg",
  },
  {
    id: 2,
    title: "Intensive Care Unit (ICU)",
    category: "Critical Care",
    caption: "15+ critical-care units equipped for 24×7 trauma & life support.",
    image: "/official/gallery/icu.jpg",
  },
  {
    id: 3,
    title: "Interventional Cath Lab",
    category: "Cardiology",
    caption: "Dedicated cardiac catheterization lab for emergency heart care.",
    image: "/official/departments/cardiology.jpg",
  },
  {
    id: 4,
    title: "CT Scan Diagnostic Suite",
    category: "Imaging",
    caption: "Siemens Healthineers CT imaging operating round the clock.",
    image: "/official/gallery/ct-scan.jpg",
  },
  {
    id: 5,
    title: "MRI Radio-Diagnosis Wing",
    category: "Diagnostics",
    caption: "Signa Explorer MRI suite with dedicated radiology specialists.",
    image: "/official/hero/hero-diagnostics.jpg",
  },
  {
    id: 6,
    title: "Modern Dialysis Unit",
    category: "Renal Care",
    caption: "Dedicated infection-controlled hemodialysis & nephrology care.",
    image: "/official/gallery/dialysis.jpg",
  },
  {
    id: 7,
    title: "Patient-Centered Ward Care",
    category: "Clinical Care",
    caption: "Strong doctor–patient interaction and attentive nursing rounds.",
    image: "/official/hero/doctor-patient.jpg",
  },
  {
    id: 8,
    title: "Awards & Institutional Recognition",
    category: "Recognition",
    caption: "Recognized for clinical excellence and surgical milestones.",
    image: "/official/gallery/excellence-award.jpg",
  },
];

export const NEWS_STORIES = [
  {
    id: 1,
    featured: true,
    category: "Trauma Care",
    date: "November 04, 2026",
    readTime: "Press Release",
    image: "/official/news/trauma-management.jpg",
    title:
      "Advanced Trauma Management and Life-Saving Techniques Play a Crucial Role in Saving Lives At Index Super Speciality Hospital",
    excerpt:
      "Rapid golden-hour trauma protocols, critical care ICU coordination, and surgical readiness at Index Hospital continue to save critical accident and emergency patients.",
    body: [
      "Index Super Speciality Hospital, Indore continues to strengthen emergency and critical trauma care through rapid golden-hour stabilization, multidisciplinary surgical intervention, and 24×7 ICU availability.",
      "With dedicated trauma specialists, diagnostic imaging, and round-the-clock operation theatres on Nemawar Road, critical patients receive timely, life-saving treatment without delay.",
    ],
  },
  {
    id: 2,
    featured: false,
    category: "Surgical Expansion",
    date: "October 17, 2026",
    readTime: "Press Release",
    image: "/official/news/three-hitech-ot.jpg",
    title:
      "Index Super Speciality Hospital Inaugurates Three Hi-Tech Operation Theatres to Expand Advanced Surgical Facilities",
    excerpt:
      "Three newly inaugurated modular, hi-tech operation theatres expand surgical capacity across super-speciality disciplines in Indore.",
    body: [
      "Index Super Speciality Hospital has inaugurated three state-of-the-art Hi-Tech Operation Theatres to further elevate surgical safety, infection control, and capacity for complex procedures.",
      "The expansion supports growing patient demand across Neurosurgery, Cardiology, Orthopaedics, Oncology, and Minimally Invasive Surgery.",
    ],
  },
  {
    id: 3,
    featured: false,
    category: "Community Outreach",
    date: "October 09, 2026",
    readTime: "Community Drive",
    image: "/official/news/mega-health-camp.png",
    title:
      "Free Mega Health Camp Under Seva Sankalp Abhiyan Benefits Residents in Indore",
    excerpt:
      "Specialist physicians, screenings, and free consultations under Seva Sankalp Abhiyan extended accessible healthcare to hundreds of local families.",
    body: [
      "Under the Seva Sankalp Abhiyan initiative, Index Super Speciality Hospital organized a Free Mega Health Camp providing specialist consultations, diagnostic screenings, and preventive health guidance for Indore residents.",
      "The outreach initiative reflects the hospital's ongoing commitment to community health and accessible medical care beyond hospital walls.",
    ],
  },
  {
    id: 4,
    featured: false,
    category: "Complex Oncology",
    date: "September 24, 2026",
    readTime: "Surgical Milestone",
    image: "/official/news/skull-scalp-surgery.jpg",
    title:
      "11-Hour Complex Cancer Surgery at Index Super Speciality Hospital, Indore Reconstructs Skull and Scalp",
    excerpt:
      "A marathon 11-hour multidisciplinary onco-surgical and reconstructive effort successfully removed an advanced tumor and reconstructed the skull and scalp.",
    body: [
      "In an extraordinary surgical achievement, a multidisciplinary team of surgical oncologists, neurosurgeons, and reconstructive specialists at Index Super Speciality Hospital performed an 11-hour complex cancer surgery to reconstruct the skull and scalp.",
      "The patient recovered steadily under specialized post-operative ICU care, underscoring the hospital's capability in handling high-complexity tertiary oncology cases.",
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "The doctors and nurses and aides were super helpful. I really appreciate all your kindness and good care you have provided me with. Thank you so much!",
    author: "Patient & Family Care Feedback",
    role: "In-Patient Department · Indore",
  },
  {
    quote:
      "All the hospital staff were very helpful and attentive throughout treatment. Truly grateful for their dedication and compassionate support.",
    author: "Verified Hospital Review",
    role: "Super Speciality Care · Index Hospital",
  },
];
