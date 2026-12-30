// Single source of truth for portfolio content. Edit here to update the site.
export const profile = {
  name: "Divya Patidar",
  title: "Aspiring Software Development Engineer | Full-Stack Developer | Computer Science Student",
  location: "Jaipur, Rajasthan, India",
  // Add your real address; leave empty to show a placeholder.
  email: "pateldivya99600@gmail.com",
  emailPlaceholder: "your.email@example.com",
  // Put your PDF at public/resume.pdf and set this to "/resume.pdf".
  resumeUrl: "/resume.pdf",
  resumePreview: "/certs/resume-preview.jpg",
  cgpa: "9.16",
  // Optional: a Formspree / Getform / custom endpoint that accepts JSON POST.
  formEndpoint: "https://formspree.io/f/mzegolel",
};

export const socials = [
  { id: "github", name: "GitHub", url: "https://github.com/Patidardivya", blurb: "Source code, project repositories and open development work." },
  { id: "linkedin", name: "LinkedIn", url: "https://linkedin.com/in/divya-patidar-106582320", blurb: "Professional profile, education and networking." },
  { id: "leetcode", name: "LeetCode", url: "https://leetcode.com/u/patidivya/", blurb: "Data structures and algorithms practice and problem solving." },
] as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const techFloaters = ["C++", "React", "JavaScript", "PostgreSQL", "Node.js"];

export const skillGroups = [
  { title: "Programming Languages", icon: "code", items: ["C++", "C", "Python", "JavaScript", "SQL"] },
  { title: "Frontend Development", icon: "layout", items: ["HTML5", "CSS3", "React.js", "Vite", "Tailwind CSS"] },
  { title: "Backend Development", icon: "server", items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Socket.IO"] },
  { title: "Databases", icon: "database", items: ["PostgreSQL", "MySQL", "Prisma ORM"] },
  { title: "Core Computer Science", icon: "cpu", items: ["Data Structures and Algorithms", "Object-Oriented Programming", "Database Management Systems", "Operating Systems", "Computer Networks", "Software Engineering", "Problem Solving"] },
  { title: "Developer Tools", icon: "tool", items: ["Git", "GitHub", "Visual Studio Code", "Render"] },
];

export const myturn = {
  title: "MyTurn",
  tagline: "A live queue you can join from anywhere.",
  description:
    "MyTurn lets customers book appointments, join a queue remotely and see their estimated wait. I built separate views for customers, service providers and administrators.",
  problem:
    "Traditional queues waste people's time and create overcrowding in banks, hospitals, and service centers.",
  solution:
    "A web platform where people join a queue remotely and receive a digital token. Live position and estimated waiting time update in real time, so nobody has to stand in line to hold their place.",
  features: [
    "Digital queue and token management",
    "Remote queue joining",
    "Appointment booking",
    "Live queue position and estimated waiting time",
    "Real-time updates",
    "User, service provider, and administrator roles",
    "Organization approval and analytics dashboard",
    "Responsive user interface",
  ],
  stack: ["React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Prisma ORM", "JWT", "Socket.IO", "REST APIs"],
  contribution: [
    "Developed the full-stack system where customers join queues remotely, generate tokens, and track live position and estimated waiting time.",
    "Implemented real-time updates with Socket.IO (WebSockets) so customers and providers see queue changes instantly without a page refresh.",
    "Designed role-based access control for three roles (User, Service Provider, Admin) covering token management, queue operations, organization approval and analytics.",
    "Built secure RESTful APIs with Express.js using JWT authentication, password hashing and input validation, with database operations managed through Prisma ORM.",
    "Deployed the application on Render with a live demo.",
  ],
  contributionNote: "",
  challenges: [
    "Concurrency-safe token generation: PostgreSQL transactions prevent duplicate token allocation when many users join a queue simultaneously.",
    "Keeping queue position and wait estimates consistent across clients in real time.",
    "Separating permissions and experiences for users, service providers and admins.",
  ],
  screenshots: [
    { title: "Landing Page", image: "/projects/myturn/landing-page.png" },
    { title: "User Dashboard", image: "/projects/myturn/dashboard.png" },
  ],
  demo: "https://myturn-frontend.onrender.com/",
  github: "https://github.com/Patidardivya/MyTurn.git",
};

// Reusable: add more entries and they render as additional project cards.
export const otherProjects: { title: string; tagline: string; description: string; stack: string[]; demo?: string; github?: string }[] = [];

export const education = [
  { when: "2024 – Present", current: true, title: "B.Tech in Computer Science and Engineering", sub: "JECRC University, Jaipur, Rajasthan" },
  { when: "2024", title: "Senior Secondary (XII)", score: "89.80%", sub: "Vidhya Vihar Senior Secondary School, RBSE" },
  { when: "2022", title: "Secondary School (X)", score: "83.50%", sub: "Vidhya Vihar Senior Secondary School, RBSE" },
];

export type AcademicDocument = {
  semester: string;
  title: string;
  sgpa: string;
  credits: number;
  image: string;
};

export const academicDocuments: AcademicDocument[] = [
  { semester: "Semester 1", title: "First Semester Grade Card", sgpa: "8.89", credits: 19, image: "/academics/semester-1-grade-card.jpeg" },
  { semester: "Semester 2", title: "Second Semester Grade Card", sgpa: "8.77", credits: 22, image: "/academics/semester-2-grade-card.jpeg" },
  { semester: "Semester 3", title: "Third Semester Grade Card", sgpa: "9.52", credits: 22, image: "/academics/semester-3-grade-card.jpeg" },
  { semester: "Semester 4", title: "Fourth Semester Grade Card", sgpa: "9.43", credits: 21, image: "/academics/semester-4-grade-card.jpeg" },
];

export type CertType = "Learning Path" | "Course Completion" | "Official Examination" | "Participation";
export const certTypes: CertType[] = ["Learning Path", "Course Completion", "Official Examination", "Participation"];
export const certCategories = ["Programming", "Data Structures and Algorithms", "Web Development", "Cloud Computing", "Computer Science", "Interdisciplinary"];
export type Certificate = {
  name: string; org: string; date: string; category: string; type: CertType; skills: string[];
  image: string; fileUrl: string; verifyUrl?: string; credentialId?: string; note?: string;
};
export const certificates: Certificate[] = [
  { name: "Computing Foundations — Google Cloud Career Launchpad", org: "Google Cloud", date: "16 Mar 2026", category: "Cloud Computing", type: "Learning Path", skills: ["Cloud fundamentals", "Google Cloud labs"], image: "/certs/google-cloud.jpg", fileUrl: "/certs/google-cloud.pdf", credentialId: "nzrcZC8C", note: "Completed all courses and labs in the track. Never expires." },
  { name: "Decode C++ with DSA", org: "Physics Wallah", date: "3 Jul 2026", category: "Data Structures and Algorithms", type: "Course Completion", skills: ["C++", "Data Structures", "Algorithms"], image: "/certs/decode-dsa.jpg", fileUrl: "/certs/decode-dsa.pdf", credentialId: "44b062c6-4b41-4d1e-b0ec-71510ba877bc" },
  { name: "Learning Full Stack Development", org: "Infosys (Wingspan)", date: "9 Sep 2026", category: "Web Development", type: "Course Completion", skills: ["Full-stack development"], image: "/certs/infosys-fullstack.jpg", fileUrl: "/certs/infosys-fullstack.pdf", verifyUrl: "https://verify.onwingspan.com" },
  { name: "Cyber Job Simulation", org: "Deloitte (via Forage)", date: "5 Jul 2025", category: "Computer Science", type: "Course Completion", skills: ["Cyber security"], image: "/certs/deloitte-cyber.jpg", fileUrl: "/certs/deloitte-cyber.pdf", credentialId: "KxAuSGxwseQdFdRr2", verifyUrl: "https://www.theforage.com/" },
  { name: "Google AI Educator Series for India", org: "Google for Education (Gemini)", date: "Issued 05/10/2026", category: "Computer Science", type: "Course Completion", skills: ["Generative AI literacy"], image: "/certs/google-ai-educator.jpg", fileUrl: "/certs/google-ai-educator.pdf", note: "Five hours of coursework." },
  { name: "Wildlife Ecology", org: "NPTEL", date: "Jul–Oct 2026", category: "Interdisciplinary", type: "Official Examination", skills: ["Wildlife ecology", "12-week course", "4 credits recommended"], image: "/certs/nptel-wildlife.jpg", fileUrl: "/certs/nptel-wildlife.pdf", credentialId: "NPTEL26GE83S1156500299", note: "Elite certificate with 97%: assignments 25/25 and exam 72/75." },
  { name: "Tata Quiz — Tata Imagination Challenge 2026", org: "Tata Group (via Unstop)", date: "2026", category: "Interdisciplinary", type: "Participation", skills: ["Quiz", "General knowledge", "Problem solving"], image: "/certs/tata-quiz-2026.png", fileUrl: "/certs/tata-quiz-2026.png", note: "Certificate of participation." },
];

export const achievements = {
  highlights: [
    {
      kind: "coding", issuer: "LeetCode · 2026", stat: "250+",
      title: "Problems solved in C++",
      detail: "I earned the 50 Days and 100 Days coding badges while practicing topics including trees, backtracking and dynamic programming.",
      href: "https://leetcode.com/u/patidivya/", link: "View LeetCode profile"
    },
    {
      kind: "academic", issuer: "NPTEL · Jul–Oct 2026", stat: "97%",
      title: "Elite certificate in Wildlife Ecology",
      detail: "I scored 25/25 on assignments and 72/75 on the final exam in this 12-week course.",
      href: "/certs/nptel-wildlife.pdf", link: "View Elite certificate"
    }
  ],
  records: [
    { title: "Academic performance", detail: `${profile.cgpa}/10 CGPA · B.Tech in Computer Science and Engineering, JECRC University`, href: "#education", link: "Semester grades" },
    { title: "Adobe University Hackathon", detail: "Participant · JECRC University", href: "/certs/adobe-hackathon.pdf", link: "Certificate" },
    { title: "JU Rhythm 2025", detail: "BGMI event volunteer · JECRC University · 4–6 March 2025", href: "/certs/ju-rhythm.jpg", link: "Certificate of Appreciation" },
    { title: "JU Idea Spark 2.0", detail: "Participant · Solution design and team presentations · 15 Sep 2025", href: "/certs/idea-spark.jpg", link: "Certificate" }
  ]
};


export const learning = [
  { topic: "Advanced Data Structures and Algorithms", status: 2, goal: "Practice recognizing when to use backtracking, tree traversal or dynamic programming." },
  { topic: "Full-Stack Development", status: 2, goal: "Take more web apps from a first interface to a deployed product." },
  { topic: "Backend Engineering", status: 1, goal: "Design APIs with clear authentication rules and test how they handle growing traffic." },
  { topic: "Database Management", status: 1, goal: "Compare database schemas and measure how indexes affect query speed." },
  { topic: "Cloud Fundamentals", status: 0, goal: "Learn how compute, storage and networking work together when deploying an app." },
  { topic: "Software Engineering Best Practices", status: 1, goal: "Write automated tests and refactor code so future changes are easier to review." },
];
export const statusLabels = ["Exploring", "Learning", "Practicing"];
