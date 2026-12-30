import fs from "fs";
import path from "path";
import type { Metadata } from "next";
import ExperiencePortal from "@/components/experience-portal";
import { SEO_PAGES } from "@/lib/seo-config";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "ESTARRA — Engineering-Led Construction & Home Building Knowledge Hub in Lucknow",
  description:
    "ESTARRA is a Lucknow-based, engineering-led construction company led by Civil Engineer Umesh Srivastava (16+ yrs experience). Explore our original A–N Engineering Quality Guide, 14-step construction process, interactive tools, and book a Free Site Visit in Lucknow.",
  alternates: {
    canonical: SEO_PAGES.home.canonical,
  },
  keywords: SEO_PAGES.home.keywords,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: "ESTARRA",
  alternateName: "ESTARRA — Shine higher",
  description:
    "Engineering-led residential and commercial construction company in Lucknow & nearby areas. Designed. Engineered. Executed.",
  url: "https://estarra.in/",
  telephone: "+91-78000-74443",
  email: "info@estarra.in",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No. 115, Banshi Vihar, Azad Nagar",
    addressLocality: "Lucknow",
    addressRegion: "Uttar Pradesh",
    postalCode: "226003",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "City",
    name: "Lucknow",
  },
  openingHours: "Mo-Su 09:00-19:00",
  sameAs: [
    "https://www.instagram.com/estarra.in",
    "https://www.facebook.com/Estarra",
    "https://www.youtube.com/@ESTARRAofficial",
  ],
};

export default function Home() {
  const bodyHtml = fs.readFileSync(
    path.join(process.cwd(), "content", "experience-body.html"),
    "utf8"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ExperiencePortal bodyHtml={bodyHtml} />
    </>
  );
}
