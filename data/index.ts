import { DOCS, IMAGES } from "@/constants/assetsObj";

export const NAV_LINKS = [
  {
    name: "Work",
    link: "/#work",
  },
  {
    name: "About",
    link: "/about",
  },
  {
    name: "Contact",
    link: "#contact",
  },
];

// Keep your existing imports for IMAGES and DOCS at the top of the file.

export const PERSONAL_INFO = {
  name: "Sarosh Jan",
  emailLink: "mailto:sarosh0777@gmail.com",
  shortBio:
    "I turn product ideas into production software. Full-stack developer building web and mobile apps with React, Node.js and React Native, and using AI to ship faster without losing control of quality.",
  profileImage: IMAGES.profile,
  resumeLink: DOCS.resume,
  linkedinLink: "https://www.linkedin.com/in/sarosh-jan-6a556421b/",
  githubLink: "https://github.com/Sarosh077",
};

export const PROJECTS = [
  {
    title: "Multi-tenant B2B SaaS for Hospitality Businesses",
    description:
      "An operations and compliance platform for hospitality and food-service businesses, built from scratch. Includes dynamic role-based permissions, announcements with checklists, tasks and media, flexible recurring schedules, a custom form builder, and an onboarding flow for Network, Client, Branch and Sub-branch setup. Live in production with real clients, with new modules shipping regularly.",
    projectInfo: {
      year: "2025 - Present",
      role: "Full-Stack Developer",
      technologies: [
        "React",
        "React Native",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
    },
  },
  {
    title: "Parking Management Platform",
    description:
      "Maintained a production parking system used across many parking lots, shipping new features and fixing issues as they appeared. Added a multi-tenant mode where each company logs in to its own database, and rebuilt the React Native app from a new Figma design.",
    projectInfo: {
      year: "2025 - Present",
      role: "Full-Stack Developer",
      technologies: [
        "React",
        "React Native",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
    },
  },
  {
    title: "Fitness and Nutrition App",
    description:
      "A fitness app with an admin dashboard for managing recipes, blogs and foods with calories, and a mobile app that tracks steps and workouts from the phone's health data and lets users log meals. Added features and fixed bugs found in QA testing.",
    projectInfo: {
      year: "2024 - 2025",
      role: "Full-Stack Developer",
      technologies: [
        "React",
        "React Native",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
    },
  },
  {
    title: "Medical E-commerce and Delivery Apps",
    description:
      "Built the React Native customer app for a medical-services platform, matching the web mobile view's features and API integrations. Also built a separate React Native app for delivery riders to handle customer orders with live GPS tracking.",
    projectInfo: {
      year: "2023 - 2024",
      role: "Front-End Developer",
      technologies: ["React Native", "REST APIs", "GPS tracking"],
    },
  },
  {
    title: "Hospital Management System with CRM",
    description:
      "Joined a system already in production. Built new screens and integrated their APIs, redesigned existing screens such as the leads and orders screens, and maintained the application, including its marketing modules.",
    projectInfo: {
      year: "2023 - 2024",
      role: "Front-End Developer",
      technologies: ["React", "Material-UI", "REST APIs"],
    },
  },
  {
    title: "Unemployment Claim Employer Response Form",
    description:
      "A multi-step form for employers to answer a government's questions about an unemployment claim. It has many fields, and each step depends on the answers to the previous ones. Included a small backend that saves each employer's responses. Built while guiding a junior developer.",
    projectInfo: {
      year: 2024,
      role: "Front-End Developer",
      technologies: ["React", "Formik", "Yup validation", "REST API"],
    },
  },
  {
    title: "AI-Built Applications",
    description:
      "A PDF editing app and other applications built and tested end to end with AI-driven workflows: AI-assisted planning, project context kept in markdown files, and AI-generated test cases for verification. I set the plan and review the results.",
    projectInfo: {
      year: "2026 - Present",
      role: "Full-Stack Developer",
      technologies: ["Claude Code", "Codex", "Cursor", "AI workflows"],
    },
  },
];

export const ABOUT_ME_INFO = {
  title:
    "I am a full-stack developer based in Faisalabad, Pakistan, with a BS in Software Engineering.",
  description:
    "I have nearly 4 years of experience building web and mobile applications, from ideas, prototypes or Figma designs to live production use with real clients. I have built a multi-tenant B2B SaaS platform from scratch, designed role-based access control, and maintained systems in production. I care about the parts that make software last: clear data models, correct implementation, and code that stays easy to change. I use AI tools like Cursor and Claude Code every day to plan, build and test faster, while I stay responsible for the architecture, reviews and verification.",
};

export const CAPABILITIES = {
  title: "My Capabilities",
  description:
    "I build complete products, from the interface to the API and database, for web and mobile. I am always learning and adding new tools to my stack.",
  skills: [
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "React Native",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "MySQL",
    "Supabase",
    "Redux Toolkit",
    "React Query",
    "Tailwind CSS",
    "Material-UI",
    "Git",
    "Cursor",
    "Codex",
    "Claude Code",
  ],
};

export const MY_EXPERIENCE = {
  title: "My Experience",
  experiences: [
    {
      jobTitle: "Software Developer",
      company: "Topsol Solutions",
      companyLink: "",
      startDate: "Nov 2024",
      endDate: "",
      points: [
        "Built a multi-tenant B2B SaaS platform for hospitality businesses from scratch (React admin dashboard, Node.js/Express/MongoDB backend, React Native app), with dynamic role-based permissions, announcements, checklists, forms, scheduling, and an organization onboarding flow. Live in production with real clients, and I keep maintaining it and shipping new modules.",
        "Kept a complex, single-screen-heavy UI maintainable by using module-level context and small reusable components.",
        "Maintained a production parking management system across backend, web and React Native, added a multi-tenant mode with a separate database per company, and rebuilt the mobile app from a new Figma design.",
        "Added features and fixed QA-reported bugs on a fitness app (admin dashboard, Node.js backend and React Native app).",
        "Built and tested several applications, including a PDF editor, using AI-driven development and test workflows, and I am currently maintaining and extending a telehealth system.",
      ],
    },
    {
      jobTitle: "Front-End Developer",
      company: "Aiksol Technologies",
      companyLink: "",
      startDate: "Feb 2023",
      endDate: "Oct 2024",
      points: [
        "Built an employer response form for US unemployment claims, a multi-step form with conditional fields and a small backend that saves responses, while guiding a junior developer.",
        "Joined a hospital management system (with CRM and marketing modules) already in production. Built new screens and integrated their APIs, redesigned existing screens such as the leads and orders screens, and maintained the application.",
        "Built the React Native customer app for a medical-services e-commerce platform, plus a separate React Native app for delivery riders with live GPS tracking. Did most of the development, working alongside one other developer.",
        "Built most of the UI from Figma and integrated the APIs for a vehicle-rental auto shop site, assigning work to and guiding a junior developer.",
        "Maintained a property-agency management system and an in-house CRM, adding new features and API integrations and fixing UI issues.",
      ],
    },
  ],
};
