import { social } from "@/data/social";
import { profile } from "@/data/profile";

const siteUrl = profile.portfolioUrl;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  email: `mailto:${social.email}`,
  sameAs: [social.github, social.linkedin],
  jobTitle: profile.positioning,
  description:
    `${profile.education.degree} at ${profile.education.institution}, expected ${profile.education.expectedGraduation}, CGPA ${profile.education.cgpa}. ${profile.availability}, ${profile.workArrangement}.`,
  affiliation: profile.education.institution,
  knowsAbout: [
    "Machine Learning",
    "Deep Learning",
    "Medical Image Segmentation",
    "Speech Emotion Recognition",
    "Predictive Modeling",
    "LLM Systems",
    "PyTorch",
    "TensorFlow",
    "Python",
    "Model Evaluation",
  ],
};

const webSiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${profile.name} — ${profile.positioning}`,
  url: siteUrl,
  description:
    `Portfolio of ${profile.name}, open to AI/ML internships and suitable full-time roles in India.`,
  author: {
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
  },
};

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: `${profile.name} — ${profile.positioning}`,
  url: siteUrl,
  mainEntity: personSchema,
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify([personSchema, webSiteSchema, profilePageSchema]),
      }}
    />
  );
}
