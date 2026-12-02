// ─────────────────────────────────────────────────────────────
// Core personal details. Edit here — every section reads from this file.
// ─────────────────────────────────────────────────────────────
export const site = {
  name: "Harshit Pandey",
  title: "Technology Associate | Freelance Web Developer | CRM & Automation Specialist",
  statement:
    "I build digital experiences, automate business operations, and turn ideas into practical technology solutions.",
  location: "India",
  email: "harshitpandey02032004@gmail.com",
  linkedin: "https://linkedin.com/in/harshit-pandey-308807258",
  github: "https://github.com/harshittt02032004",
  // WhatsApp number in international format, digits only (no +, spaces or dashes).
  whatsapp: "919827398231",
  // Replace public/Harshit-Pandey-Resume.pdf to update the downloadable résumé.
  resume: "/Harshit-Pandey-Resume.pdf",
  // Replace public/images/harshit.jpg to change the hero portrait.
  portrait: "/images/harshit.jpg",
  availability: "Open to freelance projects, remote opportunities, and full-time roles.",
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Hi Harshit, I'd like to discuss a project."
)}`;
