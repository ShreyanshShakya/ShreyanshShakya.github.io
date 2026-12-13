import type { Metadata } from "next";
import { ResearchClient } from "./ResearchClient";

export const metadata: Metadata = {
  alternates: { canonical: "/research/" },
  title: "Research & Publications",
  description: "Published speech emotion recognition research and applied AI/ML work by Shreyansh Shakya.",
  openGraph: {
    type: "website",
    url: "https://shreyanshshakya.github.io/research/",
    title: "Research & Publications | Shreyansh Shakya",
    description: "Published research and applied AI/ML work.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Shreyansh Shakya — AI/ML Engineer Candidate" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Research & Publications | Shreyansh Shakya",
    description: "Published research and applied AI/ML work.",
    images: ["/og-image.png"],
  },
};

export default function ResearchPage() {
  return <ResearchClient />;
}
