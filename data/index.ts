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

export const PERSONAL_INFO = {
  name: "Sarosh Jan",
  emailLink: "mailto:sarosh0777@gmail.com",
  shortBio:
    "A full-stack developer from Faisalabad, Pakistan, building scalable web and mobile applications with React, Node.js and React Native.",
  profileImage: IMAGES.profile,
  resumeLink: DOCS.resume,
  linkedinLink: "https://www.linkedin.com/in/sarosh-jan-6a556421b/",
  githubLink: "https://github.com/Sarosh077",
};

export const PROJECTS = [
  {
    title: "Multi-tenant B2B SaaS for Hospitality",
    description:
      "A platform for day-to-day operations and compliance management in hospitality and food-service businesses. Organizations are onboarded with a 3-tier hierarchy (Networks, Branches, Sub-branches) and a dynamic role-based permission system. Includes a shift-based digital checklist with media attachments, task delegation and notifications, and a custom form builder. Live in production with active clients.",
    projectInfo: {
      year: 2024,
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
    title: "Parking Management System",
    description:
      "Redesigned the mobile app, improved security, and built new features across the back-end, web and mobile platforms.",
    projectInfo: {
      year: 2024,
      role: "Full-Stack Developer",
      technologies: ["React", "React Native", "Node.js", "Express.js"],
    },
  },
  {
    title: "Hospital Management System with CRM",
    description:
      "Maintained the system and built new UI features with API integration for the hospital management platform and its CRM module.",
    projectInfo: {
      year: 2023,
      role: "Front-End Developer",
      technologies: ["React", "REST APIs"],
    },
  },
];

export const ABOUT_ME_INFO = {
  title:
    "I am a full-stack developer based in Faisalabad, Pakistan, with a BS in Software Engineering.",
  description:
    "I have over 3 years of experience building web and mobile applications, from custom Figma designs to production. I have built a multi-tenant B2B SaaS platform from scratch, designed role-based access control systems, and created scalable APIs. I use AI-assisted workflows with tools like Cursor and Claude Code to ship faster while keeping quality and design decisions in my own hands.",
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
    "Git",
    "Cursor",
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
        "Architected and delivered a multi-tenant B2B SaaS platform from scratch, designing a 3-tier hierarchical organization model (Networks, Branches, Sub-branches) and a dynamic full-stack RBAC permission system across web and mobile users. Actively maintaining it in production and shipping new features.",
        "Engineered core operational modules, including a shift-based digital checklist with media attachments, an automated task delegation and notification engine, and a custom form builder.",
        "Contributed to a parking management system by redesigning its mobile app, improving security, and developing new features for the back-end, web and mobile platforms.",
        "Drove end-to-end product lifecycles for multiple cross-platform projects, from initial UI design to full-stack deployment, using separate admin web panels, Node.js/Express backends and React Native mobile apps.",
      ],
    },
    {
      jobTitle: "Front-End Developer",
      company: "Aiksol Technologies",
      companyLink: "",
      startDate: "Feb 2023",
      endDate: "Oct 2024",
      points: [
        "Developed responsive user interfaces for web and mobile applications using modern front-end frameworks.",
        "Integrated APIs and implemented dynamic UI logic to support multiple user roles and workflows.",
        "Designed and built complex application modules with a focus on efficient data handling and user interactions.",
        "Handled form management, error handling and intuitive user experiences across applications.",
      ],
    },
  ],
};
