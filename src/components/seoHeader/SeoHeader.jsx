import React from "react";
import { Helmet } from "react-helmet";
import { useLocation } from "react-router-dom";
import { metaFor, canonicalUrl } from "../../pageMeta.js";
import {
  greeting,
  seo,
  socialMediaLinks,
  experience,
  contactPageData,
  certifications,
  degrees,
  projects,
} from "../../portfolio.js";

function SeoHeader() {
  const location = useLocation();
  const meta = metaFor(location.pathname, projects?.data || []);
  const url = canonicalUrl(meta.path);
  let sameAs = [];
  socialMediaLinks
    .filter(
      (media) =>
        !(media.link.startsWith("tel") || media.link.startsWith("mailto"))
    )
    .forEach((media) => {
      sameAs.push(media.link);
    });

  let mail = socialMediaLinks
    .find((media) => media.link.startsWith("mailto"))
    .link.substring("mailto:".length);
  // First section with experiences (e.g. Internships or Research & Teaching) — use first role as current
  const sectionWithWork = experience.sections?.find(
    (section) => section.experiences?.length > 0
  );
  let job = sectionWithWork?.experiences?.at(0);

  let credentials = [];
  (certifications.certifications || []).forEach((certification) => {
    credentials.push({
      "@context": "https://schema.org",
      "@type": "EducationalOccupationalCredential",
      url: certification.certificate_link,
      name: certification.title,
      description: certification.subtitle,
    });
  });
  const data = {
    "@context": "https://schema.org/",
    "@type": "Person",
    name: greeting.title,
    url: seo?.og?.url,
    email: mail,
    sameAs: sameAs,
    ...(job && {
      jobTitle: job.title,
      worksFor: {
        "@type": "Organization",
        name: job.company,
      },
    }),
    address: {
      "@type": "PostalAddress",
      addressLocality: contactPageData.addressSection?.locality,
      addressRegion: contactPageData.addressSection?.region,
      addressCountry: contactPageData.addressSection?.country,
      postalCode: contactPageData.addressSection?.postalCode,
      streetAddress: contactPageData.addressSection?.streetAddress,
    },
    hasCredential: credentials,
    alumniOf: (degrees?.degrees || []).map((degree) => ({
      "@type": "CollegeOrUniversity",
      name: degree.title,
    })),
    knowsAbout: [
      "Machine Learning",
      "Computer Vision",
      "Robotics",
      "Reinforcement Learning",
      "Autonomous Vehicles",
    ],
  };
  return (
    <Helmet>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:type" content={seo?.og?.type ?? "website"} />
      <meta property="og:url" content={url} />
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  );
}

export default SeoHeader;
