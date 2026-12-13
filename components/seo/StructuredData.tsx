import { social } from "@/data/social";

const siteUrl = "https://shreyanshshakya.github.io";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Shreyansh Shakya",
    url: siteUrl,
    sameAs: [social.github, social.linkedin],
    jobTitle: "AI/ML Engineer",
    knowsAbout: [
      "Machine Learning",
      "Distributed Machine Learning",
      "Agentic AI Systems",
      "Deep Learning",
      "Medical Image Analysis",
      "Speech Emotion Recognition",
      "MLOps",
      "PyTorch",
      "Python",
      "Software Engineering",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "VIT Bhopal University",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Shreyansh Shakya — AI/ML Engineer Portfolio",
    url: siteUrl,
    description:
      "Portfolio of Shreyansh Shakya, featuring applied machine learning, AI engineering, distributed ML infrastructure, and research projects.",
    publisher: {
      "@type": "Person",
      name: "Shreyansh Shakya",
    },
  },
];

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
