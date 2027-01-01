export const profile = {
  name: "Roshan Kumar",
  headline: "Software engineer — Frontend & Full Stack",
  experience: "2.5 years",
  location: "New Delhi, India",
  email: "roshangupta1887@gmail.com",
  linkedin: "https://www.linkedin.com/in/roshan-kumar-reactjs-developer/",
  github: "https://github.com/ramalloc",
  url: "https://roshan-kumar-portfolio.vercel.app",
  resume: "/Roshan_Kumar_Resume.pdf",
  availability: "Open to opportunities",
};

export type Project = {
  slug: string;
  name: string;
  company: string;
  category: string;
  summary: string;
  description: string;
  role: string;
  period: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  challenge: string;
  contributions: { title: string; text: string }[];
  flow: string[];
  outcome: string;
  visual: "tax" | "trace" | "trade" | "learning" | "erp" | "office";
  productUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "finalitic",
    name: "Finalitic",
    company: "Prima Felicitas",
    category: "AI · Fintech · Compliance",
    summary:
      "Turning complex statutory filing into guided, evidence-driven workflows.",
    description:
      "An AI-integrated tax compliance platform spanning document intake, statutory return preparation, human review, and multi-role approvals.",
    role: "Frontend Developer · full-stack contributions",
    period: "2026 – present",
    visual: "tax",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "OpenAI API",
    ],
    metrics: [
      { value: "11", label: "TDS workflow steps" },
      { value: "4", label: "Permissioned roles" },
      { value: "3", label: "GST return types" },
    ],
    challenge:
      "Tax compliance requires reliable document evidence, accurate structured data and auditable approvals. Complex filing variants also need consistent interfaces without hiding validation issues from accountants.",
    contributions: [
      {
        title: "Role-aware filing workflows",
        text: "Implemented an 11-step TDS return flow and role-based access for company users, accountants, managers and firm owners, including validated form selection and pre-filled edit modes.",
      },
      {
        title: "GST and income-tax return preparation",
        text: "Built frontend and backend workflows for CMP-08, GSTR-4, GSTR-10, Form 141 Schedule D, ITR-2 and ITR-3, covering working papers, classification, validation, review and approval.",
      },
      {
        title: "Document intelligence and human review",
        text: "Integrated AI-assisted structured extraction of deduction and challan data, reconciliation, service-error fallback and manual review of uncertain or mismatched evidence.",
      },
      {
        title: "Configurable evidence requirements",
        text: "Built checklists for forms 24Q, 26Q, 27Q, 27EQ and specified transaction statements. I used Zod to validate document rules and Prisma seed scripts to update templates without disrupting existing filings.",
      },
      {
        title: "Workflow consistency and testing",
        text: "Worked on ESI applicability and monthly contribution filing, source cross-checks, frontend review consistency and end-to-end ITR-2/ITR-3 testing.",
      },
    ],
    flow: [
      "Document intake",
      "Classification",
      "AI extraction",
      "Working paper",
      "Cross-check",
      "Review & approval",
    ],
    outcome:
      "Delivered integrated filing workflows, reusable validation patterns and traceable review stages, with end-to-end testing of ITR-2, ITR-3 and Form 141 export.",
  },
  {
    slug: "aware",
    name: "Aware",
    company: "Prima Felicitas",
    category: "Enterprise · Reporting · Data visualization",
    summary:
      "A shared reporting architecture for complex supply-chain traceability.",
    description:
      "A supply-chain traceability reporting platform with a consistent document design system, interactive product-flow visualizations and reliable multi-page printing.",
    role: "Frontend Developer",
    period: "2026 – present",
    visual: "trace",
    stack: [
      "Angular",
      "TypeScript",
      "RxJS",
      "D3.js",
      "d3-sankey",
      "SCSS",
      "ResizeObserver",
    ],
    metrics: [
      { value: "16", label: "Report types migrated" },
      { value: "30+", label: "Reusable components" },
      { value: "260+", label: "Design tokens" },
    ],
    challenge:
      "Independently maintained reports had inconsistent layouts and print behavior. A shared document system needed to support different report types, page sizes and browser rendering engines.",
    contributions: [
      {
        title: "Reusable document architecture",
        text: "Centralized 16 Angular reporting experiences in a shared DocumentModule with 30+ reusable components and a design system using 260+ CSS custom properties.",
      },
      {
        title: "Cross-browser printing",
        text: "Engineered portrait and landscape A4 layouts, pagination and ResizeObserver-based header/footer sizing. Corrected Safari timing issues that produced freezes and blank pages.",
      },
      {
        title: "Interactive traceability",
        text: "Created a product-flow report using D3.js and d3-sankey to communicate relationships between product streams and source data.",
      },
      {
        title: "Styling and maintainability",
        text: "Audited 51 SCSS files to identify duplication and align reporting styles with centralized component patterns.",
      },
    ],
    flow: [
      "Source data",
      "Shared document shell",
      "Reusable components",
      "Layout & pagination",
      "Browser print",
    ],
    outcome:
      "Migrated 16 report types to a common architecture and improved consistency of layout, styles and physical page rendering.",
  },
  {
    slug: "friddy",
    name: "Friddy",
    company: "Prima Felicitas",
    category: "Web3 · Trading · Fintech",
    summary:
      "Making multi-state cryptocurrency transactions understandable and usable.",
    description:
      "A Web3 trading experience with peer-to-peer orders, token presale checkout, wallet connectivity and permissioned marketplace administration.",
    role: "Frontend Developer",
    period: "2026 – present",
    visual: "trade",
    stack: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Redux Saga",
      "Ethers.js",
      "Wagmi",
      "Viem",
      "Reown AppKit",
      "Big.js",
    ],
    metrics: [
      { value: "7", label: "P2P lifecycle states" },
      { value: "5", label: "Admin modules" },
      { value: "Web3", label: "Wallet integrations" },
    ],
    challenge:
      "Peer-to-peer trading and wallet-dependent actions involve asynchronous state transitions, precise amounts, permissions and user feedback. The interface must represent this complexity clearly.",
    contributions: [
      {
        title: "P2P transaction lifecycle",
        text: "Built marketplace discovery, offer creation and editing, buy orders, seller matching, payment confirmation and completion in a role-aware seven-state flow.",
      },
      {
        title: "Presale and wallet connectivity",
        text: "Developed multi-step token presale checkout, dashboards and token-management forms with React Hook Form, Zod and Big.js, integrating Reown AppKit, ethers.js, wagmi and viem.",
      },
      {
        title: "Marketplace administration",
        text: "Shipped Wallet, Transactions, Treasury, User Management and Tokenization modules with controls for marketplace and transaction restrictions.",
      },
      {
        title: "State and interaction design",
        text: "Used Redux Toolkit and Redux Saga to coordinate asynchronous trading states, form validation and wallet interactions.",
      },
    ],
    flow: [
      "Discover offer",
      "Create order",
      "Match seller",
      "Payment confirmation",
      "Completion",
    ],
    outcome:
      "Implemented a multi-role trading experience and administrative tools, with wallet interactions and state-aware user flows.",
  },
  {
    slug: "ifh",
    name: "IFH EdTech",
    company: "Jina Code Systems",
    category: "Education · SaaS",
    summary:
      "Learning and administration portals with payments and secure video delivery.",
    description:
      "A dual-portal education platform for students and administrators with assessments, live classes, encrypted lesson recordings and payment integration.",
    role: "Frontend Developer",
    period: "Jun 2025 – Oct 2025",
    visual: "learning",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Material UI",
      "React Hook Form",
      "JWT",
      "Paytm",
      "VdoCipher",
    ],
    metrics: [
      { value: "+30%", label: "Student engagement" },
      { value: "−50%", label: "Manual effort" },
      { value: "+20%", label: "Payment success rate" },
    ],
    challenge:
      "Student learning and administrative operations needed distinct permissions and streamlined journeys while coordinating payments, assessments and secure media.",
    contributions: [
      {
        title: "Student and admin portals",
        text: "Delivered two separate portal experiences with role-based access, live classes and administrative controls.",
      },
      {
        title: "Assessment and content delivery",
        text: "Implemented auto-scored evaluations and encrypted recording playback through VideoCrypt and VdoCipher.",
      },
      {
        title: "Payments and authentication",
        text: "Integrated Paytm payments, JWT authentication, Google sign-in, React Hook Form and PDF handling through pdf-lib.",
      },
    ],
    flow: [
      "Authenticate",
      "Select course",
      "Access learning",
      "Assessment",
      "Review progress",
    ],
    outcome:
      "Students could pay, attend classes and get assessment results in one portal. Automatic scoring and reporting cut the manual work for administrators.",
  },
  {
    slug: "eris",
    name: "ERIS ERP",
    company: "Jina Code Systems",
    category: "ERP · B2B · Commerce",
    summary:
      "Digitizing supplier-customer trading, negotiation and shipping records.",
    description:
      "A paper trading and shipping ERP with administrative and customer portals, negotiation workflows and operational dashboarding.",
    role: "Frontend Developer",
    period: "Jun 2025 – Oct 2025",
    visual: "erp",
    stack: [
      "React",
      "Tailwind CSS",
      "JWT",
      "REST APIs",
      "jsPDF",
      "Data visualization",
    ],
    metrics: [
      { value: "+35%", label: "Platform adoption" },
      { value: "−40%", label: "Paperwork" },
      { value: "−25%", label: "Onboarding time" },
    ],
    challenge:
      "Supplier and customer interactions require consistent bid, counteroffer and acceptance states, plus reliable supporting documents and role-aware data access.",
    contributions: [
      {
        title: "Portal modernization",
        text: "Revamped the admin panel and implemented the customer portal with bid, counteroffer and acceptance workflows.",
      },
      {
        title: "Business insights",
        text: "Added interactive analytics dashboards to organize operational information.",
      },
      {
        title: "Authentication and documents",
        text: "Implemented role-based JWT authentication and jsPDF generation for trade and shipping records.",
      },
    ],
    flow: [
      "Create opportunity",
      "Submit bid",
      "Counteroffer",
      "Acceptance",
      "Document generation",
    ],
    outcome:
      "Customers could negotiate orders and generate shipping records in the same workflow. The team saw a 20% improvement in deal closure.",
  },
  {
    slug: "ozii",
    name: "OZii",
    company: "Plutonic Services Pvt. Ltd.",
    category: "HR software · Office management",
    productUrl: "https://ozii.in/",
    visual: "office",
    period: "Jun 2024 – May 2025",
    role: "Frontend Developer",
    summary: "A dashboard that remembers where you left off.",
    description:
      "At Plutonic Services, I worked on the React frontend of the product that became OZii. Today OZii brings tasks, employee requests and HR operations into one place.",
    stack: [
      "React",
      "Redux Toolkit",
      "Redux Persist",
      "React Router",
      "Ant Design",
      "TinyMCE",
      "React Beautiful DnD",
      "Axios",
      "Firebase",
      "JWT",
      "Redux Logger",
    ],
    metrics: [
      { value: "−25%", label: "Page load time" },
      { value: "+40%", label: "User engagement" },
      { value: "+30%", label: "User satisfaction" },
    ],
    challenge:
      "People switch between screens throughout the day. My challenge was to keep dashboards responsive as data loaded and preserve useful context when someone came back.",
    contributions: [
      {
        title: "Dashboards and editing",
        text: "I built responsive views and data visualizations with React and Ant Design, and integrated TinyMCE for rich text editing.",
      },
      {
        title: "Navigation and saved state",
        text: "I wired up navigation with React Router, added drag-and-drop interactions with React Beautiful DnD and used Redux Persist to retain state across sessions.",
      },
      {
        title: "Data loading and debugging",
        text: "I connected REST endpoints through Axios, integrated Firebase services and organized state with Redux Toolkit. Redux Logger helped me trace changes when screens behaved unexpectedly.",
      },
      {
        title: "Teamwork",
        text: "I took part in code reviews and mentored junior developers on the team.",
      },
    ],
    flow: [
      "Fetch data",
      "Update Redux state",
      "Render dashboard",
      "Reorder items",
      "Restore saved state",
    ],
    outcome:
      "The dashboard loaded 25% faster. Users could move between views and return to saved state across sessions. The example above illustrates that interaction with sample tasks stored in your browser.",
  },
];

export const experience = [
  {
    company: "Prima Felicitas",
    role: "Frontend Developer",
    period: "Mar 2026 – Present",
    location: "Noida, India",
    description:
      "Developing enterprise React and Angular applications, Web3 trading and AI-assisted compliance workflows.",
    work: ["finalitic", "aware", "friddy"],
  },
  {
    company: "Jina Code Systems",
    role: "Frontend Developer",
    period: "Jun 2025 – Oct 2025",
    location: "Gurugram, India",
    description:
      "Delivered student/admin portals, secure video and payments; built role-based ERP and trading interfaces.",
    work: ["ifh", "eris"],
  },
  {
    company: "Plutonic Services Pvt. Ltd.",
    role: "Frontend Developer",
    period: "Jun 2024 – May 2025",
    location: "Noida, India",
    description:
      "Built React dashboards for the product that became OZii. I connected REST APIs and Firebase, added drag-and-drop controls and cut page load time by 25%.",
    work: ["ozii"],
  },
];

export const skillGroups = [
  {
    name: "Frontend engineering",
    description: "Interfaces, application architecture and product workflows",
    skills: [
      "React",
      "Next.js",
      "Angular",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Material UI",
      "RxJS",
      "Redux Toolkit",
      "Redux Saga",
      "TanStack Query",
      "Zustand",
      "React Hook Form",
      "Ant Design",
    ],
  },
  {
    name: "Backend & data",
    description: "Business APIs, relational data and integrations",
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "Drizzle ORM",
      "REST APIs",
      "SQL",
      "MongoDB",
      "Firebase",
      "Socket.IO",
    ],
  },
  {
    name: "AI & workflow systems",
    description: "Document intelligence, validation and reliable review stages",
    skills: [
      "OpenAI API",
      "Structured extraction",
      "Zod",
      "Human review",
      "Document workflows",
      "RBAC",
    ],
  },
  {
    name: "Reporting & Web3",
    description: "Specialized visualization and transaction-heavy experiences",
    skills: [
      "D3.js",
      "d3-sankey",
      "jsPDF",
      "pdf-lib",
      "Ethers.js",
      "Wagmi",
      "Viem",
      "Big.js",
      "Reown AppKit",
    ],
  },
];

export const lab = [
  {
    name: "Ridhi Marketing ERP",
    description:
      "I built company-scoped authentication, sales returns, delivery challans and credit notes for a manufacturing ERP. I also wrote purchasing APIs and used Big.js to recalculate invoice totals in a single transaction.",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Drizzle"],
    link: null,
    tag: "Full-stack architecture",
  },
  {
    name: "UTube Backend",
    description:
      "I built REST APIs for video uploads, comments, likes and playlists. Multer and Cloudinary handle media uploads, while JWT and bcrypt handle authentication and password hashing.",
    stack: ["Node.js", "Express", "MongoDB", "Mongoose", "Cloudinary"],
    link: null,
    tag: "Video API",
  },
  {
    name: "Collaborative Code Editor",
    description:
      "I used CodeMirror for syntax highlighting and Socket.IO to synchronize edits as multiple people worked in the same session.",
    stack: ["React", "Node.js", "Socket.IO", "CodeMirror"],
    link: "https://github.com/ramalloc/Collaboratie-Code-Editor",
    tag: "Real-time systems",
  },
  {
    name: "MeraBlog",
    description:
      "I built a publishing flow with TinyMCE for rich text and Appwrite for backend services. Optimizing Redux state reduced load times by 40%.",
    stack: ["React", "Redux Toolkit", "TinyMCE", "Appwrite"],
    link: "https://mera-blog.vercel.app/",
    tag: "Web application",
  },
];
