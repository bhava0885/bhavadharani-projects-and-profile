export const profile = {
  name: "N Bhavadharani",
  initials: "NB",
  title: "Aspiring Data Analyst | AI & DS Student",
  intro:
    "Motivated Artificial Intelligence and Data Science student with a strong foundation in programming, database technologies and software development. Passionate about exploring data, solving problems and developing technology-driven solutions. Eager to build a career in Data Analytics.",
  email: "bhava0885@gmail.com",
  phoneDisplay: "+91 99447 58646",
  phoneHref: "tel:+919944758646",
  location: "Ponneri, Tamil Nadu, India",
  github: "https://github.com/bhava0885",
  linkedin: "https://www.linkedin.com/in/bhavadharani-nandhakumar-878102333",
  resumeHref: "/downloads/N_Bhavadharani_Resume.pdf",
  resumeFile: "N_Bhavadharani_Resume.pdf",
  resumeImage: "/downloads/N_Bhavadharani_Resume.png",
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
] as const;

export const education = [
  {
    school: "Prathyusha Engineering College",
    detail: "Artificial Intelligence and Data Science",
    meta: "3rd Year · Expected graduation 2028",
    result: "7.9 / 10",
    resultLabel: "Current CGPA",
    current: true,
  },
  {
    school: "Adarsh Matric Hr. Sec. School",
    detail: "Higher Secondary",
    meta: "2024",
    result: "71.5%",
    resultLabel: "Score",
    current: false,
  },
  {
    school: "Unity Matric Hr. Sec. School",
    detail: "Secondary",
    meta: "2022",
    result: "82%",
    resultLabel: "Score",
    current: false,
  },
] as const;

export const skillGroups = [
  { title: "Programming", icon: "code", items: ["Python", "C", "JavaScript"] },
  { title: "Web Development", icon: "globe", items: ["HTML", "CSS", "React.js"] },
  { title: "Database", icon: "database", items: ["SQL", "MongoDB"] },
  { title: "Tools", icon: "wrench", items: ["VS Code", "Android Studio", "GitHub"] },
] as const;

export const certifications = [
  { issuer: "NPTEL", name: "Data Science in Python" },
  { issuer: "NPTEL", name: "Introduction to Internet of Things" },
] as const;

export const internship = {
  role: "Full Stack Development Internship",
  organization: "Learn Earth",
  duration: "1 Month",
} as const;

export type ProjectLink = { label: string; href: string; kind: "github" | "live" };

export type Project = {
  name: string;
  description: string;
  tech: string[];
  links: ProjectLink[];
  note?: string;
};

export const projects: Project[] = [
  {
    name: "ShopEase – E-Commerce Storefront",
    description:
      "An online shopping website where users can browse products and manage their shopping cart.",
    tech: ["React.js", "JavaScript", "HTML", "CSS", "Fake Store API"],
    links: [
      { label: "GitHub", href: "https://github.com/bhava0885/ShopEase-Ecommerce-Store", kind: "github" },
      { label: "Live Website", href: "https://delightful-baklava-dcad97.netlify.app/", kind: "live" },
    ],
  },
  {
    name: "Task Management System",
    description:
      "A task management application that allows users to create, view, update and delete tasks, with search and filtering options.",
    tech: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JavaScript"],
    links: [
      { label: "GitHub", href: "https://github.com/bhava0885/task-management-system", kind: "github" },
      { label: "Backend", href: "https://task-management-system-vkyx.onrender.com", kind: "live" },
    ],
  },
  {
    name: "Income & Expense Tracker",
    description:
      "A personal finance application that helps users track income and expenses, monitor their balance and manage transactions.",
    tech: ["HTML", "CSS", "JavaScript"],
    links: [
      { label: "GitHub", href: "https://github.com/bhava0885/income-expense-tracker-", kind: "github" },
    ],
  },
  {
    name: "Screen Sharing Application",
    description:
      "A real-time mobile screen sharing application that captures an Android device screen and streams it to a PC or web browser using WebRTC and Socket.IO.",
    tech: ["Android Studio", "Kotlin", "WebRTC", "Socket.IO", "Node.js", "JavaScript"],
    links: [],
    note: "Links coming soon",
  },
  {
    name: "Smart Study Planner",
    description:
      "A smart study planning application that helps students organize their study schedules, manage subjects and tasks, and track their learning progress.",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js (MERN Stack)"],
    links: [
      { label: "GitHub", href: "https://github.com/bhava0885/smart-study-planner-", kind: "github" },
      { label: "Frontend", href: "https://smart-study-planner-2-x7lc.onrender.com", kind: "live" },
      { label: "Backend", href: "https://smart-study-planner-1-q2yt.onrender.com", kind: "live" },
    ],
  },
];
