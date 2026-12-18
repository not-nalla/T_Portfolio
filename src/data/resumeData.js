export const PROFILE = {
  name: 'Tanish Agre',
  monogram: 'TA',
  role: 'Information Technology Student',
  headline: 'Building software, interfaces & interactive worlds.',
  summary:
    'I am Tanish Agre, motivated and detail-oriented Diploma in Information Technology (Second Year) student at Vidyalankar Polytechnic. Strong foundation in programming, web development, and basic networking concepts. Passionate about learning new technologies and applying practical knowledge. Seeking an internship opportunity to gain industry exposure and enhance technical skills.',
  availability: 'Seeking Internship Opportunities',
  locationShort: 'Grant Road, Mumbai-07',
  address: '15/5, Rachan 2, New Chikhalwadi, Sleater Road, Grant Road, Mumbai-07',
  phone: '+91 8356809191',
  email: 'tanishagre827@gmail.com',
  github: 'https://github.com/tanishagre',
  linkedin: 'https://linkedin.com/in/tanishagre',
  languages: [
    { name: 'English', note: 'Professional & Technical' },
    { name: 'Marathi', note: 'Native Fluency' },
    { name: 'Hindi', note: 'Fluent' },
  ],
};

export const EDUCATION = [
  {
    id: 'vidyalankar',
    period: '2024 — 2027',
    institution: 'Vidyalankar Polytechnic',
    degree: 'Diploma in Information Technology',
    status: 'Currently in 2nd Year',
    scoreLabel: '1st Year Result',
    score: '81.56%',
    highlights: [
      'Core coursework in OOP (C++), Java, Python, Database Management, and Web Technologies.',
      'Active participant in Smart India Hackathon (2025) and Industrial Hackathon (2026).',
    ],
  },
  {
    id: 'cumballa',
    period: '2012 — 2024',
    institution: 'Cumballa Hill High School',
    degree: 'Secondary School Certificate (SSC)',
    status: 'Year of Passing: 2024',
    scoreLabel: 'Percentage',
    score: '81.56%',
    highlights: [
      'Completed foundational schooling with distinction in mathematics and science.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'hackathon-frontend',
    title: 'Frontend in Hackathon Project',
    category: 'Web',
    stack: ['React.js', 'Component Architecture', 'Responsive UI'],
    year: '2026',
    accent: '#38BDF8',
    summary:
      'Designed and built the interactive client-side interface for a competitive hackathon submission using React.js, focusing on fast state updates and clear user flows under tight time constraints.',
    architecture: [
      'Modular React component hierarchy for rapid iteration during hackathon sprints.',
      'Responsive layout engineered for seamless desktop and mobile demonstration.',
      'Clean state management and API-ready data structures for team integration.',
    ],
  },
  {
    id: 'cafe-management',
    title: 'Cafe Management System',
    category: 'Python',
    stack: ['Python', 'Billing Logic', 'Order Workflow'],
    year: '2025',
    accent: '#FF5C35',
    summary:
      'A structured Python application to streamline cafe order intake, itemized billing, menu management, and daily sales calculations with accuracy.',
    architecture: [
      'Menu catalog and dynamic order-item calculation engine.',
      'Automated bill generation with tax and total breakdown.',
      'Clean, menu-driven workflow designed for quick counter operation.',
    ],
  },
  {
    id: 'hospital-management',
    title: 'Hospital Management System',
    category: 'Java',
    stack: ['Java', 'AWT', 'Swing Components'],
    year: '2025',
    accent: '#F59E0B',
    summary:
      'Desktop management application built in Java using AWT and Swing components to organize patient records, appointments, and administrative workflows.',
    architecture: [
      'Multi-window Swing GUI with forms, tables, and event-driven controls.',
      'Object-oriented Java classes modeling patients, doctors, and schedules.',
      'Input validation and structured record display using AWT & Swing layouts.',
    ],
  },
  {
    id: 'encryption-project',
    title: 'Encryption Project',
    category: 'Python',
    stack: ['Python', 'Cryptography', 'Data Security'],
    year: '2025',
    accent: '#10B981',
    summary:
      'A Python security utility implementing text/data encryption and decryption workflows to protect sensitive information from unauthorized reading.',
    architecture: [
      'Symmetric key transformation and cipher encoding/decoding pipeline.',
      'Deterministic decryption verification to ensure lossless message recovery.',
      'Built alongside cybersecurity coursework to understand practical data protection.',
    ],
  },
  {
    id: 'block-game',
    title: 'Block Game',
    category: 'Game Dev',
    stack: ['Unity', 'C# Scripting', 'Physics & Collision'],
    year: '2026',
    accent: '#A855F7',
    summary:
      'An interactive 3D/2D block-based game developed in Unity featuring responsive player controls, collision detection, and obstacle progression.',
    architecture: [
      'Unity scene composition with rigidbody physics and collision triggers.',
      'Responsive input handling and game-state loop (start, play, reset).',
      'Applied principles from the 2026 Game Development Workshop.',
    ],
  },
];

export const SKILL_GROUPS = [
  {
    group: 'Programming & OOP',
    items: [
      { name: 'OOP Concepts in C++', level: 'Core', tag: 'C++' },
      { name: 'Java Programming', level: 'Desktop & OOP', tag: 'AWT / Swing' },
      { name: 'Python Programming', level: 'Systems & Scripting', tag: 'Python 3' },
      { name: 'C Programming', level: 'Foundations', tag: 'Procedural' },
    ],
  },
  {
    group: 'Web, Game & Data',
    items: [
      { name: 'React.js & Web Dev', level: 'Frontend UI', tag: 'React / JS' },
      { name: 'Node.js Basics', level: 'Workshop Trained', tag: 'Runtime' },
      { name: 'Game Development (Unity)', level: 'Interactive 3D/2D', tag: 'Unity' },
      { name: 'Database Management', level: 'SQL & Schema', tag: 'DBMS' },
    ],
  },
];

export const MARQUEE_TECH = [
  'React.js',
  'Python',
  'Java AWT & Swing',
  'C++ OOP',
  'Unity Engine',
  'C Programming',
  'Database Management',
  'Node.js',
  'Networking Basics',
];

export const PARTICIPATION = [
  {
    year: '2026',
    title: 'Industrial Hackathon',
    type: 'Hackathon',
    detail: 'Collaborated under real-world problem statements to prototype practical software solutions.',
  },
  {
    year: '2026',
    title: 'Web Development Workshop',
    type: 'Workshop',
    detail: 'Hands-on training in modern frontend architecture, responsive layouts, and web workflows.',
  },
  {
    year: '2026',
    title: 'Game Development Workshop',
    type: 'Workshop',
    detail: 'Built interactive game mechanics, scenes, and physics-driven gameplay in Unity.',
  },
  {
    year: '2025',
    title: 'Smart India Hackathon',
    type: 'National Hackathon',
    detail: 'Participated in India’s flagship nationwide innovation hackathon solving civic & tech challenges.',
  },
];

export const CERTIFICATES = [
  {
    title: 'React and Node.js Workshop',
    issuer: 'Technical Workshop',
    focus: 'Full-stack JavaScript fundamentals & component-driven UI',
  },
  {
    title: 'Cyber Attack Course Certificate',
    issuer: 'Security Coursework',
    focus: 'Threat awareness, attack vectors & defensive fundamentals',
  },
  {
    title: 'Database Management Course Certificate',
    issuer: 'Database Coursework',
    focus: 'Relational modeling, SQL queries & data integrity',
  },
  {
    title: 'Participation in Game Development Workshop',
    issuer: 'Workshop Certificate',
    focus: 'Unity engine workflow, physics & interactive level design',
  },
  {
    title: 'Participation in Web Development Workshop',
    issuer: 'Workshop Certificate',
    focus: 'Modern HTML, CSS, JavaScript & responsive web engineering',
  },
];
