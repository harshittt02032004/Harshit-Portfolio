import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], display: "swap" });

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
const description =
  "Harshit Pandey — Technology Associate, Freelance Web Developer and CRM & Automation Specialist from India. Websites for real businesses, GoHighLevel CRM management and business automation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Harshit Pandey — Web Developer & CRM Automation Specialist",
    template: "%s · Harshit Pandey",
  },
  description,
  keywords: [
    "Harshit Pandey",
    "freelance web developer India",
    "GoHighLevel CRM specialist",
    "business automation",
    "website development",
    "booking automation",
  ],
  authors: [{ name: site.name, url: site.linkedin }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Harshit Pandey",
    title: "Harshit Pandey — Building Digital Experiences. Automating Business Growth.",
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Harshit Pandey — Web Developer & CRM Automation Specialist",
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#090B10", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Technology Associate, Freelance Web Developer, CRM & Automation Specialist",
  email: `mailto:${site.email}`,
  url: siteUrl,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  sameAs: [site.linkedin, site.github],
  alumniOf: "Gyan Ganga Institute of Technology and Sciences",
  knowsAbout: ["Website Development", "GoHighLevel", "CRM Management", "Business Automation", "SQL", "Power BI"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-blue focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
        >
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
