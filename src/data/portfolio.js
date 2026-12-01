// ─────────────────────────────────────────────────────────────
//  Semua konten portfolio ada di file ini.
//  Ubah teks / link / gambar di sini tanpa menyentuh komponen.
// ─────────────────────────────────────────────────────────────

export const profile = {
  fullName: 'Agung Bayu Saputra',
  shortName: 'BAYU',
  // teks setelah "I'm " (artikel a/an ditulis di sini)
  roles: ['a Web Developer', 'an AI-Powered Builder', 'a Full-Stack Engineer', 'a Problem Solver'],
  intro:
    'Building high-velocity web solutions by embracing modern AI workflows without compromising core engineering principles. Fast execution, architectural clarity, and real-world results.',
  // foto utama (formal) & foto saat hover
  photos: { formal: '/images/hero-suit.webp', alt: '/images/hero-kimono.webp' },
  whatsapp: 'https://api.whatsapp.com/send/?phone=6285643116008&text&type=phone_number&app_absent=0',
  socials: [
    { name: 'GitHub', href: 'https://github.com/BayuArlert', icon: 'github' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/agung-bayu-131a47295/', icon: 'linkedin' },
    { name: 'Instagram', href: 'https://www.instagram.com/by.u_arlert/', icon: 'instagram' },
  ],
};

export const navLinks = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'contact', label: 'CONTACT' },
];

// icon: react | laravel | node | python | js | git
export const techBand = [
  { name: 'React JS', icon: 'react' },
  { name: 'Laravel', icon: 'laravel' },
  { name: 'Node JS', icon: 'node' },
  { name: 'Python', icon: 'python' },
  { name: 'JavaScript', icon: 'js' },
  { name: 'Git', icon: 'git' },
];

export const about = {
  paragraph:
    'I am a passionate developer who leverages modern AI to iterate rapidly — backed by solid fundamentals in web architecture, data flow, and debugging. I turn ideas into robust, production-ready apps.',
  stats: [
    { value: '2+', label: 'Years Experience' },
    { value: '6+', label: 'Projects Built' },
    { value: '5+', label: 'Happy Clients' },
    { value: '3+', label: 'Open Source' },
  ],
  cards: [
    {
      title: 'My Philosophy',
      text: 'AI is the accelerator, strong core engineering is the steering wheel. I architect, audit, and refine — never blindly copy-paste.',
    },
    {
      title: 'The Mission',
      text: 'Turning complex ideas into clean, fast, and maintainable web applications that solve real problems for real users.',
    },
  ],
};

export const certificates = [
  {
    title: 'CODE FEST 2025',
    issuer: 'Arunai Engineering College',
    year: '2025',
    date: 'February 2025',
    tags: ['Hackathon', 'Competition', 'Teamwork'],
    image: '/images/sertif-hackathon.jpeg',
  },
];

export const education = [
  {
    title: 'Software Engineering (RPL)',
    place: 'Vocational High School — SMK',
    meta: 'Rekayasa Perangkat Lunak',
    note: 'Web & App Dev',
  },
  {
    title: 'AI & Machine Learning',
    place: 'Self-learning & Online Courses',
    meta: 'Ongoing',
    note: 'Deep Learning, CV',
  },
  {
    title: 'CODE FEST 2025 Hackathon',
    place: 'Arunai Engineering College',
    meta: '2025',
    note: 'Participant',
  },
];

export const skillGroups = [
  {
    title: 'Frontend',
    icon: 'layout',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Bootstrap', 'Framer Motion'],
  },
  {
    title: 'Backend',
    icon: 'server',
    items: ['PHP', 'Laravel', 'Node.js', 'Python', 'MySQL'],
  },
  {
    title: 'AI & Data',
    icon: 'brain',
    items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Data Analytics', 'Gemini API'],
  },
  {
    title: 'Tools & Automation',
    icon: 'wrench',
    items: ['Git & GitHub', 'CI/CD', 'Bash / Python Scripting', 'Web Scraping', 'Octoparse'],
  },
];

export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web Apps' },
  { id: 'scraping', label: 'Scraping' },
];

// category: salah satu id di projectFilters
export const projects = [
  {
    title: 'School Tuition Payment',
    category: 'web',
    description:
      'Web app for managing tuition payments digitally — student data, bill checking, payment history, receipt printing, and real-time financial reports.',
    tech: ['Laravel', 'Bootstrap', 'MySQL'],
    image: '/images/project-spp.jpg',
    github: 'https://github.com/RPL-Esemka-Mussi/SPP-Sekolah_Agung-Bayu-Saputra',
    demo: 'https://spp-payment-demo.vercel.app',
  },
  {
    title: 'Scanner Image – Phone Extractor',
    category: 'web',
    description:
      'Scan images to automatically detect and extract phone numbers using the Gemini API. Retrieve contact data from photos quickly and accurately.',
    tech: ['JavaScript', 'Vite', 'Gemini API'],
    image: '/images/project-scanner.png',
    github: 'https://github.com/BayuArlert/scanner-img',
    demo: 'https://scanner-img.vercel.app/',
  },
  {
    title: 'Barbershop Management',
    category: 'web',
    description:
      'Barbershop booking & management system: appointment scheduling, staff management, customer queue, and revenue analytics in one dashboard.',
    tech: ['Laravel', 'React', 'MySQL'],
    image: '/images/project-barber-2.png',
    github: 'https://github.com/BayuArlert',
  },
  {
    title: 'Clinic Management System',
    category: 'web',
    description:
      'Clinic platform covering patient registration, doctor scheduling, medical records, and appointment booking — built for real healthcare workflows.',
    tech: ['Laravel', 'React', 'MySQL'],
    image: '/images/project-clinic-2.png',
    github: 'https://github.com/BayuArlert',
  },
  {
    title: 'Google Maps & Web Data Scraper',
    category: 'scraping',
    description:
      'Automated lead generation from Google Maps and target sites — names, ratings, phone numbers, addresses, websites — exported as clean datasets.',
    tech: ['Web Scraping', 'Lead Gen', 'Automation'],
    image: '/images/project-gmaps-scraper.jpg',
    service: true,
  },
  {
    title: 'Job Portal Scraper (Octoparse)',
    category: 'scraping',
    description:
      'Multi-page Octoparse workflows for job portals and directories with pagination loops, dynamic scrolling, nested extraction, and Excel/CSV export.',
    tech: ['Octoparse', 'Web Scraping', 'Automation'],
    image: '/images/scrape_octoparse.png',
    service: true,
  },
];
