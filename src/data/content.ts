// Section copy. Edit freely — no layout code in here.

export const about = {
  heading: ["More Than Just a Developer.", "A Technology-Driven Problem Solver."],
  paragraphs: [
    "I'm Harshit Pandey, a technology professional with a background in Computer Science and Data Science and hands-on experience in website development, technical support over chat, voice and email, networking fundamentals, CRM management, business automation, and digital operations.",
    "I recently worked as a Technology Associate at Can X Global Solutions, an international immigration and staffing company based in Surrey, British Columbia, Canada, serving the US and Canadian markets.",
    "During my time at Can X Global Solutions, I worked on developing the company's website, managing its GoHighLevel CRM platform, supporting client onboarding, resolving technical issues, creating automated email and SMS templates, and improving internal business operations.",
    "Alongside my professional experience, I have independently developed websites for multiple clients across different industries, helping businesses establish their online presence, showcase their services, and connect with potential customers.",
  ],
  closing:
    "My approach is simple: technology should not just look good. It should solve problems, simplify processes, and create real business value.",
  cards: [
    {
      icon: "code",
      title: "Digital Development",
      text: "Building modern, responsive websites that help businesses establish a strong online identity.",
    },
    {
      icon: "workflow",
      title: "Business Automation",
      text: "Managing CRM platforms, automating communication, and simplifying repetitive business processes.",
    },
    {
      icon: "bulb",
      title: "Technical Problem Solving",
      text: "Understanding business challenges and delivering practical technology-driven solutions.",
    },
  ],
};

export const experience = {
  company: "Can X Global Solutions",
  role: "Technology Associate",
  location: "Surrey, British Columbia, Canada",
  period: "Jan 2026 – May 2026",
  url: "https://canxglobal.com/",
  description:
    "Worked with Can X Global Solutions, an international immigration and staffing company operating across the United States and Canada, contributing to its website development, CRM management, client onboarding, technical support, and daily digital operations.",
  areas: [
    {
      key: "web",
      icon: "globe",
      title: "Website Development",
      points: [
        "Designed and developed the official Can X Global website.",
        "Created a professional digital presence for the company.",
        "Worked on website structure, user experience, responsive layouts, and service presentation.",
        "Helped the organization communicate its services to potential clients and employers.",
      ],
      tags: ["Website Development", "WordPress", "UX", "Responsive Layouts"],
    },
    {
      key: "crm",
      icon: "workflow",
      title: "CRM Management — GoHighLevel",
      points: [
        "Managed the company's GoHighLevel CRM platform.",
        "Worked with client information, lead tracking, and pipeline management.",
        "Created automated email templates.",
        "Created automated SMS communication templates.",
        "Developed follow-up workflows for prospects and returning clients.",
        "Helped streamline internal communication and client management.",
      ],
      tags: ["GoHighLevel", "Pipelines", "Email Templates", "SMS Templates", "Follow-up Workflows"],
    },
    {
      key: "support",
      icon: "support",
      title: "Client Onboarding & Technical Support",
      points: [
        "Worked closely with clients during onboarding.",
        "Helped clients understand technical processes and systems.",
        "Resolved technical issues and provided practical solutions.",
        "Provided technical support to users over chat, voice calls, and email.",
        "Applied networking fundamentals to troubleshoot connectivity and system-related issues.",
        "Coordinated with internal teams to improve operational efficiency.",
      ],
      tags: ["Client Onboarding", "Chat · Voice · Email Support", "Networking Basics", "Troubleshooting"],
    },
    {
      key: "data",
      icon: "chart",
      title: "Data & Business Operations",
      points: [
        "Worked with Microsoft Excel for data organization and reporting.",
        "Used SQL for data-related tasks.",
        "Worked with Power BI and data analysis tools.",
        "Supported daily business operations.",
        "Helped improve digital processes and operational workflows.",
      ],
      tags: ["Microsoft Excel", "SQL", "Power BI", "Data Analysis"],
    },
  ],
  // CRM screenshots: add an image to public/crm/ and set `src` (e.g. "/crm/pipeline.png").
  // Entries whose `src` is null are simply not shown — nothing is faked.
  crmShots: [
    { src: null as string | null, label: "Pipeline view" },
    { src: null as string | null, label: "Email / SMS templates" },
    { src: null as string | null, label: "Follow-up workflow" },
  ],
};

export const automation = {
  heading: ["Beyond Websites —", "Making Business Operations Smarter."],
  description:
    "Building a website is only one part of a business's digital journey. I also work with CRM platforms and automation tools to simplify communication, manage clients, and improve operational workflows.",
  features: [
    {
      icon: "workflow",
      title: "GoHighLevel CRM Management",
      points: [
        "CRM management",
        "Lead and client pipeline management",
        "Client data organization",
        "Email templates",
        "SMS templates",
        "Follow-up workflows",
        "Communication management",
      ],
    },
    {
      icon: "mail",
      title: "Email & SMS Automation",
      points: [
        "Automated email communication",
        "SMS templates",
        "Returning-client follow-up workflows",
        "Prospect communication",
        "Automated follow-up processes",
      ],
    },
    {
      icon: "calendar",
      title: "Booking Automation",
      text: "On the Patle Healthcare project, appointment enquiry handling and booking automation support better communication and organized appointment management.",
      points: ["Organized booking enquiries", "Follow-up communication", "Appointment coordination"],
      link: { label: "See the Patle Healthcare project", project: "patle-healthcare" },
    },
    {
      icon: "support",
      title: "Digital Operations",
      points: [
        "Client onboarding",
        "Technical troubleshooting",
        "Support via chat, voice and email",
        "Client support",
        "Data organization",
        "Process improvement",
        "Internal operational support",
      ],
    },
  ],
};

export const skills = [
  {
    icon: "code",
    title: "Web Development",
    items: ["HTML", "Frontend Development", "UI/UX", "Responsive Web Design", "MongoDB"],
  },
  {
    icon: "workflow",
    title: "CRM & Automation",
    items: ["GoHighLevel", "Workflow Automation", "SMS Automation", "Pipeline Management", "Client Data Management"],
  },
  {
    icon: "chart",
    title: "Data & Analytics",
    items: ["Microsoft Excel", "SQL", "Power BI", "Data Analysis"],
  },
  {
    icon: "cpu",
    title: "Programming & Computer Science",
    items: ["Python", "Data Structures & Algorithms", "Object-Oriented Programming", "Database Management Systems"],
  },
  {
    icon: "network",
    title: "Networking & Technical Support",
    items: ["TCP/IP", "OSI Model", "DNS & DHCP", "Routing & Switching", "VLANs", "Network Troubleshooting", "Chat, Voice & Email Support"],
  },
  {
    icon: "sparkles",
    title: "AI & Productivity",
    items: ["Generative AI", "Large Language Models", "Prompt Engineering", "GitHub", "AI-powered Productivity Tools"],
  },
];

export const education = {
  degree: "B.Tech — Computer Science & Data Science",
  school: "Gyan Ganga Institute of Technology and Sciences",
  detail: "CGPA: 7.43",
  certifications: [
    { title: "AI Fundamentals", issuer: "Google", date: "2026" },
    { title: "Generative AI: Introduction to Large Language Models", issuer: "LinkedIn Learning", date: "" },
    { title: "Build with AI: SQL AI Agents in Production", issuer: "LinkedIn Learning", date: "" },
    { title: "SAP S/4HANA Essential Training", issuer: "LinkedIn Learning", date: "April 2026" },
    { title: "CCNA 1: Introduction to Networks", issuer: "Cisco Networking Academy", date: "" },
  ],
};

export const why = [
  {
    icon: "target",
    title: "Business-Focused Thinking",
    text: "I understand that websites and digital systems should serve real business objectives, not just look attractive.",
  },
  {
    icon: "briefcase",
    title: "Real-World Client Experience",
    text: "I have developed websites for real businesses and professionals across multiple industries.",
  },
  {
    icon: "layers",
    title: "Development + Automation",
    text: "I combine website development with CRM management and automation knowledge to help businesses build better digital workflows.",
  },
  {
    icon: "message",
    title: "Client Communication",
    text: "I value clear communication, understanding requirements, resolving issues, and delivering practical solutions.",
  },
];
