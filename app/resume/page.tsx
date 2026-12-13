import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { ResumeClient } from "./ResumeClient";

export const metadata: Metadata = {
  alternates: { canonical: "/resume/" },
  title: "Résumé",
  description: `${profile.positioning} résumé; ${profile.education.institution} B.Tech CSE, expected ${profile.education.expectedGraduation}. Open to internships and full-time roles in India.`,
  openGraph: {
    type: "website",
    url: "https://shreyanshshakya.github.io/resume/",
    title: "Résumé | Shreyansh Shakya",
    description: "AI/ML engineering résumé, projects, research, and experience.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Shreyansh Shakya — AI/ML Engineer Candidate" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Résumé | Shreyansh Shakya",
    description: "AI/ML engineering résumé, projects, research, and experience.",
    images: ["/og-image.png"],
  },
};

export default function ResumePage() {
  return <ResumeClient />;
}
