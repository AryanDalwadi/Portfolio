import type { NavItem } from "./nav-icon";

type Profile = {
  name: string;
  title: string;
  subtitle: string;
  summary: string;
  summaryShort: string;
  location: string;
  phone: string;
  email: string;
  github: string;
  linkedin: string;
  experience: string;
  photo?: string;
};

export const profile: Profile = {
  name: "Aryan Dalwadi",
  title: "Full Stack Developer",
  subtitle: "React.js | Node.js | TypeScript | PostgreSQL",
  summary:
    "Full Stack Developer with 3.5+ years of experience building scalable, secure, and enterprise-grade web applications using React.js, TypeScript, Node.js, Express.js, and SQL databases. Developed 80+ RESTful API modules across SaaS CRM, logistics, healthcare, billing, and fintech platforms, achieving approximately 20% faster API response times and 30% reduction in critical database query execution time. Experienced in designing event-driven microservices using Apache Kafka, PostgreSQL, Redis, Docker, and Razorpay, with expertise in transactional outbox patterns, idempotent processing, and distributed system reliability. Skilled in multi-tenant architecture, JWT/RBAC security, Redux Toolkit, AWS S3, CI/CD, and Azure DevOps. Passionate about backend engineering, application performance optimization, scalable architecture, and AI-assisted development using Cursor, Google Antigravity, and ChatGPT.",
  summaryShort:
    "I am Aryan Dalwadi, a Full Stack Developer with 3.5+ years of experience building scalable, secure, and enterprise-grade applications with React.js, TypeScript, Node.js, and SQL databases.",
  location: "Ahmedabad, India",
  phone: "+91 9558046979",
  email: "aryandalwadi@gmail.com",
  github: "https://github.com/AryanDalwadi",
  linkedin: "https://www.linkedin.com/in/aryan-dalwadi/",
  experience: "3.5+ years",
  photo: "/profile/aryan-dalwadi.png",
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Education", href: "/education", icon: "graduation" },
  { label: "Experience", href: "/experience", icon: "briefcase" },
  { label: "Tech Stack", href: "/tech-stack", icon: "code" },
  { label: "Projects", href: "/projects", icon: "folder" },
  { label: "Resume", href: "/resume", icon: "file" },
];

export const techGroups = [
  {
    title: "Programming Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "SQL"],
  },
  {
    title: "Frontend",
    items: [
      "React.js",
      "HTML5",
      "CSS3",
      "Redux Toolkit",
      "Context API",
      "Material-UI (MUI)",
      "React Router",
      "React Hook Form",
      "Tailwind CSS",
      "Responsive UI Development",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "GraphQL",
      "JWT Authentication",
      "RBAC",
      "Third-Party API Integration",
      "Kafka",
      "Transactional Outbox",
      "Idempotent Consumers",
    ],
  },
  {
    title: "Databases",
    items: [
      "MSSQL",
      "MySQL",
      "Query Optimization",
      "Stored Procedures",
      "Schema Design",
      "PostgreSQL",
    ],
  },
  {
    title: "Security",
    items: [
      "JWT Auth",
      "OAuth 2.0",
      "CORS",
      "Helmet.js",
      "XSS Prevention",
      "AES Encryption",
      "SQL Injection Prevention",
      "HMAC Webhook Verification",
    ],
  },
  {
    title: "Testing & API Tools",
    items: [
      "Jest",
      "React Testing Library (RTL)",
      "Unit Testing",
      "Postman",
      "REST API Testing",
      "API Validation",
      "Debugging",
    ],
  },
  {
    title: "Version Control & DevOps",
    items: [
      "Git",
      "GitHub",
      "Azure DevOps",
      "Pull Requests",
      "Code Reviews",
      "CI/CD Pipelines",
      "PM2",
    ],
  },
  {
    title: "Cloud & Tools",
    items: [
      "AWS S3",
      "Firebase (FCM)",
      "Redis",
      "Node-Cron",
      "Google Maps API",
      "Google Drive API",
      "Docker",
      "Docker Compose",
      "Railway",
      "Neon",
      "Upstash",
      "GitHub Actions",
    ],
  },
  {
    title: "Architecture & Practices",
    items: [
      "Microservices Architecture",
      "Multi-Tenant Architecture",
      "Component-Based Architecture",
      "API Optimization",
      "Real-Time Systems",
      "System Design",
      "Event-Driven Microservices",
      "API Gateway",
    ],
  },
  {
    title: "Development Practices",
    items: ["Agile/Scrum", "SDLC", "Git-based Development", "Debugging"],
  },
  {
    title: "AI-Assisted Development",
    items: [
      "Cursor IDE",
      "Google Antigravity",
      "ChatGPT",
      "Prompt Engineering",
      "AI-Assisted Code Generation",
      "Code Refactoring",
    ],
  },
];

export const projects = [
  {
    title: "Arcade Booking",
    slug: "arcade-booking",
    overview:
      "An event-driven microservices booking platform with a React and TypeScript client for identity, catalog, booking, and payment workflows.",
    problem:
      "Booking, payment, and notifications needed independent services that stay consistent when events are replayed, without duplicate bookings or repeated notifications.",
    solution:
      "Built an API gateway in front of services that own their own logic and data, using versioned Kafka events, a PostgreSQL transactional outbox, and idempotent consumers, with Razorpay test checkout and signed webhooks.",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Kafka",
      "Redis",
      "Razorpay",
    ],
    features: [
      "React and TypeScript client with an API gateway for identity, catalog, booking, and payment",
      "Versioned Kafka events, PostgreSQL transactional outbox, and idempotent consumers",
      "Booking consistency that prevents duplicate bookings and repeated notifications during event replay",
      "Services on Railway, PostgreSQL on Neon, Redis on Upstash, and signed Razorpay webhooks",
    ],
  },
  {
    title: "CRM Emperor",
    slug: "crm-emperor",
    image: "/projects/crm-emperor/logo.png",
    imageWidth: 150,
    imageHeight: 150,
    galleryModules: [
      {
        name: "Real Estate",
        images: [
          "/projects/crm-emperor/real-estate/home.png",
          "/projects/crm-emperor/real-estate/landing.png",
          "/projects/crm-emperor/real-estate/dashboard.png",
          "/projects/crm-emperor/real-estate/inquiry.png",
        ],
      },
      {
        name: "User",
        images: [
          "/projects/crm-emperor/user/form.png",
          "/projects/crm-emperor/user/module-assignment.png",
          "/projects/crm-emperor/user/menu-master.png",
          "/projects/crm-emperor/user/employee-id-card.png",
          "/projects/crm-emperor/user/party-module-assignment.png",
          "/projects/crm-emperor/user/menu-rights.png",
        ],
      },
      {
        name: "WaBus",
        images: [
          "/projects/crm-emperor/wabus/user-list.png",
          "/projects/crm-emperor/wabus/template-list.png",
          "/projects/crm-emperor/wabus/campaign-list.png",
        ],
      },
    ],
    overview:
      "A multi-tenant SaaS CRM platform for Real Estate, Billing, CMS, Admin, HR, recruitment, restaurant, stock, file manager, WaBus, wallet, and WhatsApp operations.",
    problem:
      "Multiple clients needed a centralized CRM with isolated tenant databases, role-based access, secure APIs, and modular workflows across business departments.",
    solution:
      "Built responsive React.js interfaces with Redux Toolkit, Context API, and Material UI, integrated with 80+ RESTful Node.js APIs, JWT/AES authentication, RBAC authorization, and optimized MSSQL workflows.",
    stack: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MSSQL",
      "JWT",
      "RBAC",
    ],
    features: [
      "Multi-tenant SaaS architecture with isolated tenant databases",
      "Responsive React.js enterprise interfaces with Redux Toolkit and Material UI",
      "Real Estate, Billing, CMS, Admin, HRMS, and module-wise workflows",
      "80+ REST API modules with validation and standardized responses",
      "~20% faster API responses and ~30% faster critical SQL queries",
      "JWT/AES authentication, RBAC, and secure role-scoped access",
    ],
  },
  {
    title: "Haulerr",
    slug: "haulerr",
    image: "/projects/haulerr/logo.png",
    imageFit: "cover",
    imageWidth: 420,
    imageHeight: 200,
    galleryImages: [
      "/projects/haulerr/zone-master.png",
      "/projects/haulerr/rider-dashboard.png",
      "/projects/haulerr/order-master.png",
      "/projects/haulerr/rider-master.png",
      "/projects/haulerr/order-history.png",
      "/projects/haulerr/order-details.png",
    ],
    overview:
      "A full-stack logistics and delivery platform with responsive React.js interfaces, real-time rider tracking, and operational workflow automation.",
    problem:
      "The platform needed responsive order management UI, accurate delivery zones, real-time synchronization, fare calculation, OTP authentication, and order notifications.",
    solution:
      "Developed React.js interfaces integrated with RESTful APIs, polygon-based Google Maps zones, dynamic GST/IGST fare logic, WhatsApp Business API webhooks, Redis, and Firebase push notifications.",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "Google Maps API",
      "Redis",
      "Firebase",
      "WhatsApp API",
    ],
    features: [
      "Responsive React.js interfaces for orders and rider operations",
      "Real-time rider tracking and alert system",
      "Dynamic fare calculation with GST/IGST logic",
      "Polygon-based service zones with Google Maps API",
      "WhatsApp OTP authentication and webhook-driven notifications",
    ],
  },
  {
    title: "Fusion Pizza",
    slug: "fusion-pizza",
    image: "/projects/fusion-pizza/logo.png",
    imageFit: "cover",
    imageWidth: 320,
    imageHeight: 100,
    galleryImages: [
      "/projects/fusion-pizza/home.png",
      "/projects/fusion-pizza/invoice.png",
      "/projects/fusion-pizza/audit.png",
      "/projects/fusion-pizza/product-link.png",
    ],
    overview:
      "A billing and inventory management system for multi-outlet restaurants with real-time GST computation and PDF invoice generation.",
    problem:
      "Restaurant teams needed real-time GST computation, PDF invoices, inventory visibility across outlets, and compliant reporting.",
    solution:
      "Engineered billing and inventory workflows with automated PDF invoice generation, multi-outlet inventory dashboards, audit logs, and compliance reporting.",
    stack: ["React.js", "Node.js", "Express.js", "MSSQL", "GST", "PDF Generation"],
    features: [
      "Real-time GST computation and PDF invoice generation",
      "Multi-outlet inventory tracking dashboard",
      "Audit logs and compliance reporting",
      "Daily stock and transaction tracking",
    ],
  },
  {
    title: "IVF Management System – Esha IVF",
    slug: "esha-ivf-management",
    image: "/projects/esha-ivf-management/logo.png",
    imageWidth: 250,
    imageHeight: 90,
    galleryImages: [
      "/projects/esha-ivf-management/login.png",
      "/projects/esha-ivf-management/appointment.png",
      "/projects/esha-ivf-management/doctor-form.png",
      "/projects/esha-ivf-management/appointment-list.png",
      "/projects/esha-ivf-management/upload-report.png",
    ],
    overview:
      "A scalable healthcare platform covering patient lifecycle, appointments, and lab workflows with secure admin dashboards.",
    problem:
      "Healthcare teams needed controlled workflow management for 200+ daily patient operations, appointments, lab processing, and automated communication.",
    solution:
      "Developed React.js modules with secure backend APIs, Firebase and WhatsApp automated communication, and admin dashboards for healthcare workflow management.",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "Firebase",
      "WhatsApp API",
      "MSSQL",
    ],
    features: [
      "200+ daily patient workflows across core operations",
      "Patient lifecycle, appointments, and lab workflows",
      "Firebase and WhatsApp automated communication",
      "Secure admin dashboards and backend APIs",
    ],
  },
  {
    title: "File Manager System",
    slug: "file-manager-system",
    image: "/projects/file-manager-system/logo.png",
    imageWidth: 210,
    imageHeight: 200,
    galleryImages: [
      "/projects/file-manager-system/folders.png",
      "/projects/file-manager-system/users.png",
      "/projects/file-manager-system/pdf-report.png",
    ],
    overview:
      "A hybrid document module for the CRM that stores new uploads in Google Drive while keeping legacy server and SFTP files available.",
    problem:
      "Teams needed Google Drive uploads with resumable progress, retry, and cancel, without breaking existing server and SFTP document URLs, plus safer folder deletion and restore.",
    solution:
      "Delivered OAuth My Drive uploads with resumable chunked transfers, plus folder create, multi-select soft delete with cascade, Recycle Bin restore, and permanent delete through MSSQL stored procedures.",
    stack: ["React.js", "Node.js", "Express.js", "MSSQL", "Google Drive API", "OAuth"],
    features: [
      "Google Drive OAuth uploads to My Drive with resumable chunked transfers",
      "Progress tracking, retry, and cancel for large uploads",
      "Legacy server and SFTP files continue to open through existing URLs",
      "Folder create, multi-select soft delete with cascade, and Recycle Bin restore and permanent delete",
    ],
  },
  {
    title: "Loan Processing Module",
    slug: "loan-processing-module",
    image: "/projects/loan-processing-module/logo.png",
    imageWidth: 210,
    imageHeight:180,
    galleryImages: [
      "/projects/loan-processing-module/approve.png",
      "/projects/loan-processing-module/form.png",
      "/projects/loan-processing-module/upload.png",
      "/projects/loan-processing-module/members.png",
    ],
    overview:
      "A multi-step loan workflow system with approval hierarchy, document uploads, notifications, and PDF generation.",
    problem:
      "Loan teams needed to process 100+ daily applications with structured approvals, document management, and borrower/surety tracking.",
    solution:
      "Implemented multi-step loan workflows with AWS S3 document uploads, approval hierarchy, borrower and surety management, notifications, and PDF generation.",
    stack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MSSQL",
      "AWS S3",
      "PDF Generation",
    ],
    features: [
      "100+ daily loan applications with approval hierarchy",
      "AWS S3 document uploads",
      "Borrower and surety management",
      "Notification workflows and PDF generation",
    ],
  },
];

export const experience = [
  {
    company: "Prashi Solution, Ahmedabad",
    role: "Full Stack Developer",
    duration: "Dec 2023 - Present",
    responsibilities: [
      "Developed responsive and reusable React.js components using Redux Toolkit, Context API, React Router, and Material UI, and integrated them with RESTful Node.js APIs for form handling, state management, validation, and enterprise workflows.",
      "Engineered and scaled a multi-tenant SaaS CRM platform (CRM Emperor) supporting Real Estate, Billing, CMS, and Admin modules for multiple clients using isolated tenant databases with secure tenant-level data isolation.",
      "Designed, developed, and optimized 80+ RESTful API modules using Node.js and Express, with request validation, structured error handling, standardized responses, and scalable API workflows.",
      "Designed and implemented JWT/AES authentication, CORS, Helmet.js, XSS prevention, and RBAC-based authorization for secure, role-scoped access across modules and API endpoints.",
      "Improved MSSQL queries, backend workflows, and React.js components, reducing API response time by ~20% and critical query execution time by ~30%.",
      "Implemented unit tests with Jest for Node.js services and Jest with React Testing Library for React components.",
      "Managed Git-based development on Azure DevOps, including branching, pull requests, code reviews, and merging, and took part in Agile/Scrum ceremonies with QA and development teams.",
      "Used Cursor, Google Antigravity, and ChatGPT to generate and refactor code, troubleshoot issues, and speed up delivery through structured prompt engineering.",
    ],
    details:
      "Project experience across SaaS CRM, logistics and delivery, billing and inventory, healthcare, document management, and loan processing platforms using React.js, TypeScript, Node.js, Express.js, MSSQL, Redis, Firebase, AWS S3, Google Drive, and third-party APIs.",
    impact:
      "Delivered 80+ REST API modules, ~20% faster APIs, ~30% faster critical SQL queries, multi-tenant SaaS CRM workflows, secure JWT/RBAC access, hybrid Google Drive document management, and unit tests with Jest and React Testing Library.",
    technologies:
      "React.js, Redux Toolkit, TypeScript, Node.js, Express.js, GraphQL, MSSQL, PostgreSQL, Jest, React Testing Library, Redis, Firebase, AWS S3, Docker, Azure DevOps, Git",
    projects: [
      "CRM Emperor: Engineered and scaled a multi-tenant SaaS CRM with Real Estate, Billing, CMS, and Admin modules, isolated tenant databases, responsive React.js interfaces, 80+ RESTful APIs, JWT/AES authentication, RBAC authorization, and optimized MSSQL workflows.",
      "Haulerr: Designed and deployed a logistics and delivery platform with responsive React.js interfaces, RESTful Node.js APIs, real-time rider tracking, GST/IGST fare calculation, Google Maps polygon zones, and WhatsApp OTP and webhook notifications.",
      "Fusion Pizza: Engineered a billing and inventory system with real-time GST computation, PDF invoice generation, multi-outlet inventory tracking, audit logs, and compliance reporting.",
      "IVF Management System – Esha IVF: Developed a healthcare platform for patient lifecycle, appointments, and lab workflows supporting 200+ daily patient workflows, with Firebase and WhatsApp communication and secure admin dashboards.",
      "File Manager System: Delivered a hybrid document module where new uploads go to Google Drive via OAuth with resumable chunked uploads, progress, retry, and cancel, while legacy server and SFTP files keep working. Added folder create, multi-select soft delete with cascade, and Recycle Bin restore and permanent delete through MSSQL stored procedures.",
      "Loan Processing Module: Developed a multi-step loan workflow handling 100+ applications daily with an approval hierarchy, AWS S3 document uploads, borrower and surety management, notification workflows, and PDF generation.",
    ],
  },
  {
    company: "Shersmart Infotech, Ahmedabad",
    role: "Frontend Developer / Intern",
    duration: "Jan 2023 - Dec 2023",
    details:
      "Intern from Jan 2023 to Jun 2023 and full-time from Jul 2023 to Dec 2023. Developed reusable React.js and Material UI components and implemented CRUD workflows through REST APIs.",
    impact:
      "Used React Hooks and state management to improve frontend responsiveness and maintainability.",
    technologies: "React.js, Material UI, REST APIs, React Hooks, JavaScript",
  },
  {
    company: "Parshi Emerging Technologies PVT LTD, Remote",
    role: "Intern",
    duration: "Jul 2022 - Dec 2022",
    details:
      "Applied Python OOP concepts including inheritance, polymorphism, and encapsulation.",
    impact:
      "Used NumPy and Pandas for data manipulation, analysis, and problem-solving.",
    technologies: "Python, OOP, NumPy, Pandas",
  },
  {
    company: "Linear Loop Private Limited, Ahmedabad",
    role: "Intern",
    duration: "Jan 2022 - Apr 2022",
    details:
      "Developed a Bank Statement Analyzer to automate extraction, analysis, and visualization of financial statements.",
    impact:
      "Built it with Python, Flask, Pandas, NumPy, SQLAlchemy, Dash, and Matplotlib, including PDF-to-CSV conversion, authentication, data visualization, and real-time financial analytics.",
    technologies: "Python, Flask, Pandas, NumPy, SQLAlchemy, Dash, Matplotlib",
  },
];

export const education = [
  {
    degree: "B.E. - Information Technology",
    institution:
      "Silver Oak College of Engineering and Technology, Ahmedabad, Gujarat",
    year: "2018 - 2022 | CGPA: 8.68",
  },
];

export const certifications = [
  "Diploma in Multilingual Computer Programming (C-DAC) | Jan 2019 - Jul 2019",
  "HTML, CSS, JavaScript, React – Online Certification Course",
];
