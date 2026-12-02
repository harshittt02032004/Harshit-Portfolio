// ─────────────────────────────────────────────────────────────
// Client projects. Screenshots live in public/projects/<slug>/.
// Re-capture them any time with:  node scripts/capture.mjs [slug]
// To use your own image, drop a file in that folder and reference it in `shots`.
// ─────────────────────────────────────────────────────────────
export type Shot = { file: string; label: string; mobile?: boolean };

export type Project = {
  slug: string;
  number: string;
  name: string;
  category: string;
  industry: string;
  url: string;
  summary: string;
  overview: string[];
  objective: string;
  contribution: string[];
  features: string[];
  value: string[];
  tags: string[];
  /** Only technologies that are verified for this build. */
  tech: string[];
  shots: Shot[];
  related?: string;
  featured?: boolean;
  /** Half-width card on desktop (used for the last row). */
  half?: boolean;
};

const shots = (pages: [string, string][]): Shot[] => [
  { file: "home.webp", label: "Homepage" },
  ...pages.map(([file, label]) => ({ file: `${file}.webp`, label })),
  { file: "mobile.webp", label: "Mobile view", mobile: true },
];

export const projects: Project[] = [
  {
    slug: "bbsm-nursing-home",
    number: "01",
    name: "BBSM Nursing Home",
    category: "Healthcare / Hospital Website",
    industry: "Healthcare",
    url: "https://bbsm-nursing-home.vercel.app/",
    summary:
      "A professional hospital website that helps patients and families explore healthcare services and reach the team.",
    overview: [
      "Developed a professional website for BBSM Nursing Home to establish its digital presence and help patients and their families explore its healthcare services.",
      "The website provides a structured presentation of hospital information, medical services, and contact details, making it easier for visitors to discover the facility and connect with the healthcare team.",
    ],
    objective:
      "Give the hospital a credible online home where visitors can quickly find services, doctors and contact details.",
    contribution: [
      "Website design and development",
      "Information structure for services, doctors and hospital details",
      "Responsive layouts for desktop, tablet and mobile",
      "Deployment and launch",
    ],
    features: [
      "Dedicated About, Services, Doctors and Contact pages",
      "Structured presentation of medical services",
      "Clear contact details and enquiry paths",
      "Mobile-friendly responsive design",
    ],
    value: [
      "Professional online presence",
      "Better accessibility to hospital information",
      "Easier communication with prospective patients",
      "Digital presentation of healthcare services",
    ],
    tags: ["Healthcare", "Website Development", "Responsive Design"],
    tech: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    shots: shots([
      ["about", "About"],
      ["services", "Services"],
      ["doctors", "Doctors"],
      ["contact", "Contact"],
    ]),
    related: "Also deployed on its own domain — see Project 05.",
  },
  {
    slug: "dr-wasif-raza",
    number: "02",
    name: "Dr. Wasif Raza",
    category: "Medical Professional Website",
    industry: "Medical",
    url: "https://dr-wasif-raza.vercel.app/",
    summary:
      "A personal website presenting a doctor's expertise, profile and consultation options with a clear digital identity.",
    overview: [
      "Designed and developed a professional personal website for Dr. Wasif Raza to showcase his medical expertise, professional profile, qualifications, and healthcare services.",
      "The website creates a professional digital identity and helps prospective patients explore relevant information and consultation options.",
    ],
    objective:
      "Build a trustworthy personal brand online and make it simple for patients to learn about the doctor and enquire.",
    contribution: [
      "UI/UX design and website development",
      "Profile, qualifications and services presentation",
      "Animated, responsive page layouts",
      "Deployment and launch",
    ],
    features: [
      "Professional profile and qualifications",
      "Healthcare services overview",
      "Gallery and Contact pages",
      "Mobile-friendly responsive design",
    ],
    value: [
      "Stronger professional digital identity",
      "Better presentation of medical expertise",
      "Improved patient accessibility",
      "Easier enquiries",
    ],
    tags: ["Personal Branding", "Medical Website", "UI/UX"],
    tech: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    shots: shots([
      ["gallery", "Gallery"],
      ["contact", "Contact"],
    ]),
  },
  {
    slug: "advance-ayurveda",
    number: "03",
    name: "Advance Ayurveda",
    category: "Ayurvedic Healthcare Website",
    industry: "Ayurveda",
    url: "https://advance-ayurveda-three.vercel.app/",
    summary:
      "A digital platform presenting Ayurvedic treatments and consultation information through a calm, accessible experience.",
    overview: [
      "Developed a digital platform for Advance Ayurveda to present its Ayurvedic healthcare services and help visitors explore available treatment and consultation information.",
      "The website focuses on clear service presentation, professional design, and an accessible browsing experience.",
    ],
    objective:
      "Present the centre's treatments clearly and give visitors an easy route to consultation information.",
    contribution: [
      "Website design and development",
      "Treatment and service content structure",
      "Responsive layouts for all screen sizes",
      "Deployment and launch",
    ],
    features: [
      "Treatments, Doctors, About and Contact pages",
      "Clear service and treatment presentation",
      "Gallery and blog sections",
      "Mobile-friendly responsive design",
    ],
    value: [
      "Improved digital presence",
      "Better visibility of services",
      "Easier access to information",
      "More convenient communication with prospective patients",
    ],
    tags: ["Ayurveda", "Healthcare", "Web Development"],
    tech: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    shots: shots([
      ["about", "About"],
      ["treatments", "Treatments"],
      ["doctors", "Doctors"],
      ["contact", "Contact"],
    ]),
  },
  {
    slug: "patle-healthcare",
    number: "04",
    name: "Patle Healthcare",
    category: "Healthcare Website + Booking Automation",
    industry: "Healthcare",
    url: "https://www.patlehealthcare.com/",
    summary:
      "A healthcare website paired with booking automation that streamlines appointment enquiries and coordination.",
    overview: [
      "Developed a professional website for Patle Healthcare to showcase its healthcare services and provide visitors with an accessible way to explore treatment information and consultation options.",
      "Beyond website development, I also worked on booking automation to streamline the appointment enquiry and booking process.",
    ],
    objective:
      "Pair a clear, professional website with a more organised way to handle appointment enquiries.",
    contribution: [
      "Website design and development",
      "Service and treatment information structure",
      "Booking automation for appointment enquiries",
      "Responsive layouts and launch on the client's domain",
    ],
    features: [
      "About, Services, Gallery and Contact pages",
      "Appointment request path for patients",
      "Booking automation workflow behind the enquiry process",
      "Mobile-friendly responsive design",
    ],
    value: [
      "More organized booking enquiries",
      "Reduced repetitive manual coordination",
      "Better communication",
      "Smoother appointment management",
      "More structured patient interaction",
    ],
    tags: ["Healthcare", "Website Development", "Booking Automation", "Workflow Automation"],
    tech: ["Next.js", "React", "Tailwind CSS"],
    shots: shots([
      ["about", "About"],
      ["services", "Services"],
      ["contact", "Contact & booking"],
    ]),
    featured: true,
  },
  {
    slug: "bbsm-raebareli",
    number: "05",
    name: "BBSM Raebareli",
    category: "Healthcare / Business Website",
    industry: "Healthcare",
    url: "https://bbsmraebareli.com/",
    summary:
      "The dedicated branded-domain deployment for BBSM, where visitors explore services and business information.",
    overview: [
      "Developed a website for BBSM Raebareli to give the healthcare organization a dedicated branded online presence where visitors can explore services and access relevant business information.",
    ],
    objective:
      "Put the organisation on its own branded domain so patients can find and trust it more easily.",
    contribution: [
      "Website development",
      "Branded-domain deployment",
      "Responsive layouts for all screen sizes",
    ],
    features: [
      "About, Services, Doctors and Contact pages",
      "Dedicated branded domain",
      "Mobile-friendly responsive design",
    ],
    value: [
      "Dedicated branded domain",
      "Professional digital presentation",
      "Better online accessibility",
      "Service discovery",
    ],
    tags: ["Healthcare", "Business Website", "Web Development"],
    tech: ["Next.js", "React", "Tailwind CSS"],
    shots: shots([
      ["about", "About"],
      ["services", "Services"],
      ["contact", "Contact"],
    ]),
    related: "Related deployment — same organisation as Project 01, BBSM Nursing Home.",
  },
  {
    slug: "dr-asna-naqvi",
    number: "06",
    name: "Dr. Asna Naqvi",
    category: "Medical Professional Website",
    industry: "Medical",
    url: "https://asnanaqvi.com/",
    summary:
      "A structured personal website presenting a doctor's profile and women's healthcare services.",
    overview: [
      "Developed a professional personal website for Dr. Asna Naqvi to showcase her medical profile, professional information, and women's healthcare services through a structured digital experience.",
      "The website helps visitors explore relevant healthcare information and access consultation details.",
    ],
    objective:
      "Create a clear professional identity online and make consultation details easy to find.",
    contribution: [
      "UI/UX design and website development",
      "Profile and services content structure",
      "Responsive layouts for all screen sizes",
      "Launch on the client's domain",
    ],
    features: [
      "About, Services, Gallery and Contact pages",
      "Structured presentation of women's healthcare services",
      "Consultation and contact details",
      "Mobile-friendly responsive design",
    ],
    value: [
      "Professional digital identity",
      "Better presentation of healthcare services",
      "Improved patient accessibility",
      "Digital communication opportunities",
    ],
    tags: ["Personal Branding", "Medical Website", "UI/UX"],
    tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    shots: shots([
      ["about", "About"],
      ["services", "Services"],
      ["contact", "Contact"],
    ]),
  },
  {
    slug: "mannat-framing",
    number: "07",
    name: "Mannat Framing",
    category: "Construction / Business Website",
    industry: "Construction",
    url: "https://www.mannatframing.ca/",
    summary:
      "A business website for a Canada-based framing company, built to earn trust with builders, developers and homeowners.",
    overview: [
      "Developed a professional business website for Mannat Framing, a Canada-based construction and framing company.",
      "The website showcases the company's services and business capabilities while helping establish a stronger online presence for builders, developers, and homeowners.",
    ],
    objective:
      "Present the company's services credibly online and open a digital channel for project enquiries.",
    contribution: [
      "Website design and development",
      "Service and project presentation",
      "Animated, responsive page layouts",
      "Launch on the client's .ca domain",
    ],
    features: [
      "About, Services, Projects and Contact pages",
      "Service and capability presentation",
      "Smooth scrolling and motion design",
      "Mobile-friendly responsive design",
    ],
    value: [
      "Stronger business credibility",
      "Professional service presentation",
      "Better online visibility",
      "Easier access for potential customers",
      "A digital channel to support project enquiries and business development",
    ],
    tags: ["Construction", "Business Website", "International Client", "Responsive Design"],
    tech: ["Next.js", "React", "Framer Motion", "Lenis", "Vercel"],
    shots: shots([
      ["about", "About"],
      ["services", "Services"],
      ["projects", "Projects"],
      ["contact", "Contact"],
    ]),
  },
  {
    slug: "canx-global",
    number: "08",
    name: "Can X Global Solutions",
    category: "Immigration / Staffing / Corporate Website",
    industry: "Immigration & Staffing",
    url: "https://canxglobal.com/",
    summary:
      "The official corporate website for an international immigration and staffing company serving the US and Canada.",
    overview: [
      "Designed and developed the official website for Can X Global Solutions, an international immigration and staffing company serving the US and Canadian markets.",
      "The project involved building a professional corporate digital presence to communicate company services, present business information, and help potential clients and employers connect with the organization.",
      "In addition to website development, I managed the company's GoHighLevel CRM platform and supported its digital operations and automation workflows.",
    ],
    objective:
      "Communicate the company's services clearly and connect its web presence with CRM-based client management.",
    contribution: [
      "Website design and development",
      "Site structure, user experience and service presentation",
      "Responsive layouts",
      "GoHighLevel CRM management alongside the website",
    ],
    features: [
      "About, Services, Blog and Contact pages",
      "Service presentation for clients and employers",
      "Business enquiry channel",
      "Mobile-friendly responsive design",
    ],
    value: [
      "Professional corporate identity",
      "Better service presentation",
      "Improved online accessibility",
      "A digital channel for business enquiries",
      "Connection between website presence and CRM-based client management",
    ],
    tags: ["Corporate Website", "Immigration", "Staffing", "Website Development", "CRM Management"],
    tech: ["WordPress", "GoHighLevel"],
    shots: shots([
      ["about", "About"],
      ["services", "Services"],
      ["contact", "Contact"],
    ]),
    related: "Built during my role as Technology Associate — see Experience.",
    half: true,
  },
  {
    slug: "mann-clinic",
    number: "09",
    name: "Mann Clinic",
    category: "Mental Healthcare / Clinic Website",
    industry: "Mental Healthcare",
    url: "https://maan-clinic.vercel.app/",
    summary:
      "A calm, clearly structured website for Dr. Mohit Jain's psychiatry clinic, helping patients understand conditions and reach the clinic.",
    overview: [
      "Designed and developed the website for Mann Clinic, the psychiatry practice of Dr. Mohit Jain in Raebareli.",
      "The website presents the doctor's profile, the conditions treated, answers to common questions, and clear contact details in a calm, approachable format.",
    ],
    objective:
      "Give the clinic a trustworthy online presence where patients can learn about conditions and find how to reach the doctor.",
    contribution: [
      "Website design and development",
      "Content structure for the doctor profile and condition pages",
      "Animated, responsive page layouts",
      "Deployment and launch",
    ],
    features: [
      "Doctor profile, Conditions, FAQ and Contact pages",
      "Individual pages for the conditions treated",
      "Clear clinic contact details",
      "Mobile-friendly responsive design",
    ],
    value: [
      "Professional digital identity for the clinic",
      "Clear, accessible information on conditions",
      "Improved patient accessibility",
      "Easier enquiries",
    ],
    tags: ["Mental Healthcare", "Medical Website", "UI/UX", "Responsive Design"],
    tech: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Vercel"],
    shots: shots([
      ["about-dr-mohit-jain", "About the doctor"],
      ["conditions", "Conditions"],
      ["faq", "FAQ"],
      ["contact", "Contact"],
    ]),
    half: true,
  },
];

export const shotSrc = (p: Project, s: Shot) => `/projects/${p.slug}/${s.file}`;

export const bookingFlow = [
  "Patient Visits Website",
  "Explores Healthcare Services",
  "Submits Appointment Request",
  "Booking Automation Workflow",
  "Confirmation / Follow-up Communication",
  "Appointment Coordination",
];

export const crmFlow = [
  "Client / Lead",
  "CRM Pipeline",
  "Automated Email / SMS",
  "Follow-up",
  "Client Communication",
];
