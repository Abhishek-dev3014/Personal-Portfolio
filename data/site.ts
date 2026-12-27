export const siteConfig = {
  name: "Abhishek Singh",
  title: "Mobile & Full-Stack Developer",
  about:
    "I’m Abhishek, a developer based in India. I build iOS apps with Swift, cross-platform apps with React Native, and the web services that connect them.",
  email: "abhishek12439525@gmail.com",
  phone: "+91 7046833865",
  github: "https://github.com/Abhishek-dev3014",
  linkedin: "https://www.linkedin.com/in/abhishek-singh-3014-/",
  resumeHref: "/resume.pdf",
  domain: "https://personal-portfolio-mu-beryl-76.vercel.app",
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
];

export const skillGroups = [
  {
    title: "Mobile",
    skills: ["Swift", "UIKit", "SwiftUI", "React Native", "Expo"],
  },
  {
    title: "Frontend",
    skills: ["TypeScript", "Next.js", "React", "Tailwind CSS", "Accessibility"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Java", "Spring Boot", "Supabase", "PostgreSQL", "MongoDB", "REST APIs"],
  },
  {
    title: "UI & UX",
    skills: ["Performance", "Responsive UI", "Motion", "Design Systems"],
  },
  {
    title: "AI & ML",
    skills: ["Python", "FastAPI", "scikit-learn", "YOLOv8", "Roboflow"],
  },
];

export type ExperienceItem = {
  organization: string;
  headlineRole?: string;
  role: string;
  period: string;
  location?: string;
  workMode?: string;
  bullets: string[];
};

export const experience = [
  {
    organization: "Suresh Dani’s Classes",
    headlineRole: "AI Agent Development Intern",
    role: "Mobile App Developer",
    period: "Mar 2026 – Present",
    workMode: "Remote",
    bullets: [
      "Building an educational app for Android and iOS in React Native.",
      "Developing reusable screens and navigation with JavaScript and connecting them to REST APIs.",
      "Working with the team to integrate real-time data and AI features for learners.",
    ],
  },
  {
    organization: "iOS Development Center, SRMIST",
    role: "iOS App Developer",
    period: "Aug 2025 – Present",
    headlineRole: "Powered by Apple & Infosys",
    location: "Chennai, India",
    workMode: "On-site",
    bullets: [
      "Built native iOS applications using Swift, SwiftUI, and UIKit.",
      "Designed reusable components that adapt to different screen sizes.",
      "Integrated Supabase authentication, database access, and real-time updates.",
    ],
  },
  {
    organization: "Infosys Limited",
    headlineRole: "Intern (Training Program)",
    role: "iOS App Developer",
    period: "Mar 2026",
    location: "Mysore, India",
    bullets: [
      "Completed a four-week internship in software development and enterprise technologies.",
      "Worked with mentors and peers to design solutions for assigned projects.",
      "Presented the projects and technical findings during the final evaluation.",
    ],
  },
] satisfies ExperienceItem[];

export type Project = {
  title: string;
  description: string;
  category: string;
  stack: string[];
  featured?: boolean;
  summary: string;
  visual: "planner" | "vendor" | "planner-android" | "vendor-android" | "utsav-web"
    | "momentum" | "nextframee" | "expenses" | "workflow" | "car-rental" | "drone" | "productivity";
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  imageLabel: string;
};

export const projects: Project[] = [
  {
    title: "Momentum",
    visual: "momentum",
    summary: "A habit tracker for setting daily targets, timing focus sessions, and reviewing progress each week.",
    featured: true,
    description:
      "Set a goal like reading 20 pages a day, then log how many you actually read. I built Momentum with a React dashboard and a Spring Boot API to track these check-ins, run focus sessions, and show streaks and weekly trends.",
    category: "Web app",
    stack: ["React 19", "TypeScript", "Java 21", "Spring Boot", "Supabase", "PostgreSQL", "Recharts"],
    liveUrl: "https://momentum-kohl-eight.vercel.app/welcome",
    liveLabel: "Open Momentum",
    imageLabel: "Momentum’s daily habit list with three of four habits completed and a 12-day streak",
  },
  {
    title: "UTSAV Planner iOS",
    visual: "planner",
    summary: "Event planning, budgets, and vendor coordination in one iOS app.",
    featured: true,
    description:
      "Planners can compare vendor proposals, manage inventory, and follow payments against an event budget. I built the screens in UIKit and connected them to Supabase so the team can chat in the same app.",
    category: "iOS App",
    stack: ["Swift", "UIKit", "Storyboard", "Supabase", "Native iOS Architecture"],
    liveUrl: "https://apps.apple.com/in/app/utsaveventplanner/id6759706059",
    liveLabel: "App Store",
    imageLabel: "UTSAV Planner event dashboard and services screens on iOS",
  },
  {
    title: "NextFramee 3D",
    visual: "nextframee",
    summary: "A scroll-driven website for a VR and architectural visualization studio.",
    featured: true,
    description:
      "Scrolling moves visitors through an architectural walkthrough. I tied the scroll position to a sequence of images drawn on a canvas, then layered the studio’s content over the scene.",
    category: "Website",
    stack: [
      "Next.js 16",
      "React 19",
      "Tailwind CSS",
      "Framer Motion",
      "Lenis",
      "TypeScript",
    ],
    liveUrl: "https://next-frame-3-d.vercel.app",
    liveLabel: "Live demo",
    githubUrl: "https://github.com/Abhishek-dev3014/NextFrame_3D",
    imageLabel: "VR headset from the NextFramee studio site",
  },
  {
    title: "Expense Tracker AI",
    visual: "expenses",
    summary: "Personal finance dashboards with AI-assisted expense insights.",
    featured: true,
    description:
      "The dashboard brings transactions, goals, recurring payments, and shared expenses together. A separate FastAPI service runs the scikit-learn model that helps categorize spending.",
    category: "AI/ML",
    stack: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB",
      "FastAPI",
      "scikit-learn",
    ],
    liveUrl: "https://expense-tracker-beryl-delta.vercel.app",
    liveLabel: "Live demo",
    githubUrl: "https://github.com/Abhishek-dev3014/Expense-Tracker",
    imageLabel: "Illustration of a balance chart with sample data",
  },
  {
    title: "HR Workflow Designer",
    visual: "workflow",
    summary: "A drag-and-drop editor for building and testing HR workflows.",
    featured: true,
    description:
      "HR teams can connect steps on a canvas, configure each step, and simulate the sequence before using it. The editor validates the flow, saves drafts automatically, and supports JSON import and export.",
    category: "Website",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "React Flow"],
    liveUrl: "https://tredence-omega.vercel.app/",
    liveLabel: "Live demo",
    githubUrl: "https://github.com/Abhishek-dev3014/Tredence",
    imageLabel: "Example onboarding workflow from new hire to welcome email",
  },
  {
    title: "UTSAV Web Platform",
    visual: "utsav-web",
    summary: "A shared workspace for event planners, vendors, and administrators.",
    description:
      "Planners, vendors, and administrators each get a dashboard for their part of an event. They can coordinate services, track inventory and payments, and generate PDF quotations.",
    category: "Website",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Supabase",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand",
    ],
    liveUrl: "https://utsav-web-zeta.vercel.app/",
    liveLabel: "Live demo",
    imageLabel: "UTSAV branding over a wedding venue",
  },
  {
    title: "UTSAV Vendor Android",
    visual: "vendor-android",
    summary: "Manage event requests, update inventory, and chat with clients on Android.",
    description:
      "Vendors can respond to new requests, check which inventory is available, and update their portfolios. React Native screens bring venue details, payment tracking, and real-time chat together.",
    category: "Android App",
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "React Navigation",
      "Expo Notifications",
    ],
    liveUrl: "https://play.google.com/store/apps/details?id=com.utsav.vendor&pcampaignid=web_share",
    liveLabel: "Play Store",
    imageLabel: "Payments and services screens in UTSAV Vendor for Android",
  },
  {
    title: "Car Rental Fullstack",
    visual: "car-rental",
    summary: "A marketplace for booking cars and managing rental listings.",
    description:
      "Renters browse cars and make bookings. Owners manage their listings in the same marketplace, with a React interface backed by Express and MongoDB.",
    category: "Website",
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "REST API"],
    liveUrl: "https://car-rental-website-eta-eight.vercel.app/",
    liveLabel: "Live demo",
    githubUrl: "https://github.com/Abhishek-dev3014/CarRental-fullstack",
    imageLabel: "Silver sedan from the rental marketplace",
  },
  {
    title: "UTSAV Vendor iOS",
    visual: "vendor",
    summary: "A workspace for event vendors to manage leads, bookings, and payments.",
    description:
      "Vendors can turn an incoming lead into an event, review inventory, and track payments. The iOS app also lets them share a portfolio and chat with planners.",
    category: "iOS App",
    stack: ["Swift", "UIKit", "Supabase", "Storyboard", "Vendor Operations"],
    liveUrl: "https://apps.apple.com/in/app/utsavvendor/id6759786273",
    liveLabel: "App Store",
    imageLabel: "UTSAV Vendor dashboard and inventory screens on iOS",
  },
  {
    title: "Unauthorized Drone Detection",
    visual: "drone",
    summary: "A computer vision model that identifies drones in images.",
    description:
      "The detector uses YOLOv8 and labeled drone imagery. The repository includes dataset metadata and trained weights so the model can run on new images.",
    category: "AI/ML",
    stack: ["Python", "YOLOv8", "Roboflow", "Computer Vision", "Model Inference"],
    githubUrl: "https://github.com/Abhishek-dev3014/Unauthorized-Drone-Detection",
    imageLabel: "Illustration of a drone inside a detection box",
  },
  {
    title: "UTSAV Planner Android",
    visual: "planner-android",
    summary: "Plan events, compare vendors, and track payments on Android.",
    description:
      "The Android planner brings vendor selection, venue details, budgets, and payments into an event dashboard. I used Expo for push notifications and React Query to manage data from Supabase.",
    category: "Android App",
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "React Query",
      "NativeWind",
    ],
    liveUrl:
      "https://play.google.com/store/apps/details?id=com.utsavplanner.app&pcampaignid=web_share",
    liveLabel: "Play Store",
    imageLabel: "Payment tracking screen in UTSAV Planner for Android",
  },
  {
    title: "Productivity Dashboard UI",
    visual: "productivity",
    summary: "A UIKit dashboard with reusable components for light and dark modes.",
    description:
      "I built a dashboard in UIKit with reusable views and programmatic Auto Layout. Dynamic colors let the same components respond to light and dark mode changes.",
    category: "iOS App",
    stack: ["Swift", "UIKit", "Auto Layout", "Core Animation", "Dynamic UIColor"],
    githubUrl:
      "https://github.com/Abhishek-dev3014/UIKIT-Learning-Dark-Mode-and-Light-Mode-",
    imageLabel: "Illustration of a task list in light and dark mode",
  },
];
