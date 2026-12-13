"use client";

import { motion } from "framer-motion";
import { Download, Mail, Phone } from "lucide-react";
import { social } from "@/data/social";

const projects = [
  {
    name: "AgentForge — Multi-Agent Software Engineering Assistant",
    stack: "Python, Ollama, Multi-Agent Systems, Embeddings, Pytest",
    bullets: [
      "Built a local-first multi-agent workflow spanning requirements analysis, architecture, planning, code generation, validation, and bounded repair.",
      "Added semantic project memory, response caching, persistent repair history, and Python syntax, import, and pytest checks.",
    ],
  },
  {
    name: "Distributed ML Training Framework",
    stack: "Python, PyTorch DDP, gRPC, SQLite",
    bullets: [
      "Developed an MVP to coordinate heterogeneous LAN compute nodes through registration, hardware telemetry, job queuing, and resource-aware scheduling.",
      "Integrated PyTorch Distributed Data Parallel; documented the distinction between local execution tests and simulated multi-node workflows.",
    ],
  },
  {
    name: "Brain Tumor Segmentation",
    stack: "PyTorch, 3D U-Net, EfficientNet, BraTS 2020",
    bullets: [
      "Compared baseline and attention-enhanced 3D segmentation architectures using multimodal MRI preprocessing and volumetric patch training.",
      "Best project-reported validation result: 82.56% Dice and 75.75% IoU.",
    ],
  },
  {
    name: "Speech Emotion Recognition",
    stack: "TensorFlow, Lightweight 2D CNN, RAVDESS, MFCC",
    bullets: [
      "Developed a lightweight CNN using 39 MFCC, delta, and delta-delta features from RAVDESS audio.",
      "IEEE DECoN 2025 paper abstract reports 72% accuracy; the original notebook has documented augmentation/PCA-before-split and test-as-validation limitations.",
    ],
  },
  {
    name: "RealtyAI — Real-Estate RAG Assistant",
    stack: "Python, Sentence Transformers, ChromaDB, Hybrid Retrieval, OpenRouter, Streamlit",
    bullets: [
      "Built document preparation, embedding, vector indexing, and hybrid lexical/semantic retrieval components.",
      "Connected retrieved context to an OpenRouter-backed response client and Streamlit interface.",
    ],
  },
  {
    name: "Weather Prediction System",
    stack: "Python, XGBoost, Pandas, FastAPI, Docker, Gradio",
    bullets: [
      "Built a city-level forecasting pipeline using historical observations, lag-based features, and city-specific XGBoost models.",
      "Integrated prediction logic with a FastAPI serving layer and Gradio interface.",
    ],
  },
  {
    name: "GridLock — Traffic Demand Prediction",
    stack: "Python, XGBoost, CatBoost, LightGBM, Feature Engineering",
    bullets: [
      "Compared gradient-boosting approaches and evaluated road-type-aware blending through validation and error analysis.",
      "Repository README reports a final Version B leaderboard score of 91.946; no rank or award is claimed.",
    ],
  },
  {
    name: "Aster — AI Research Orchestration MVP",
    stack: "Node.js, LLM APIs, Multi-Agent Systems, PyTorch DDP, gRPC",
    bullets: [
      "Built a hackathon-stage workflow connecting literature review, hypothesis formation, experiment planning, worker execution, and evidence-labelled reporting.",
      "Clearly separates deterministic offline agents and simulated workers from documented execution paths.",
    ],
  },
];

const skills = [
  ["Programming", "Python, SQL, Java (Basic)"],
  ["Machine Learning", "Scikit-learn, XGBoost, CatBoost, LightGBM, feature engineering, time-series modeling, model evaluation"],
  ["Deep Learning", "PyTorch, TensorFlow, CNNs, 3D U-Net, EfficientNet, computer vision, audio ML"],
  ["Generative AI", "LLMs, Ollama, Qwen, RAG, embeddings, semantic retrieval, multi-agent systems"],
  ["Data & Research", "Pandas, NumPy, EDA, Librosa, MFCC, experimental design, validation, error analysis"],
  ["Engineering", "FastAPI, Docker, Git, GitHub, pytest, gRPC, SQLite, Streamlit, Gradio"],
];

const certifications = [
  "Oracle Data Science Professional — Oracle (2024)",
  "AWS Educate — Introduction to Cloud 101 (2024)",
  "Introduction to Machine Learning — NPTEL (2023)",
];

export function ResumeClient() {
  const printResume = () => window.print();

  return (
    <main className="container mx-auto px-4 sm:px-6 py-20 sm:py-24 print:px-0 print:py-0">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3 print:hidden">
          <div>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">Master Resume</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              General-purpose profile covering AI/ML engineering, applied research, and software systems.
              Tailor a copy to each job description when applying.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="/resume.pdf"
              download="Shreyansh-Shakya-Master-Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-background rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <Download className="w-4 h-4" /> Download Master Resume
            </a>
            <button
              onClick={printResume}
              className="px-5 py-2.5 border border-border text-foreground rounded-lg text-sm font-semibold hover:bg-card transition-colors"
            >
              Print this page
            </button>
          </div>
        </div>

        <article className="resume-document bg-white text-slate-900 rounded-xl shadow-2xl p-7 sm:p-10 print:shadow-none print:rounded-none print:p-8 print:text-black text-[13px] leading-[1.45]">
          <header className="text-center border-b border-slate-300 pb-4 mb-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Shreyansh Shakya</h2>
            <p className="mt-1">AI/ML Engineer Candidate · Banswara, Rajasthan</p>
            <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> +91-9116924202</span>
              <span className="inline-flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {social.email}</span>
              <a href={social.linkedin} target="_blank" rel="noreferrer" className="underline">LinkedIn</a>
              <a href={social.github} target="_blank" rel="noreferrer" className="underline">GitHub</a>
              <a href="https://shreyanshshakya.github.io" target="_blank" rel="noreferrer" className="underline">Portfolio</a>
            </div>
          </header>

          <div className="space-y-5">
            <section>
              <h3 className="resume-section-title">Professional Summary</h3>
              <p>
                Computer Science undergraduate at VIT Bhopal focused on AI/ML engineering and applied research.
                Hands-on experience building machine-learning pipelines, deep-learning models, retrieval-augmented
                applications, multi-agent systems, and distributed-compute prototypes. Interested in engineering
                reliable, testable AI systems and evaluating models with transparent methodology.
              </p>
            </section>

            <section>
              <h3 className="resume-section-title">Education</h3>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <strong>VIT Bhopal University</strong><span>Expected June 2027</span>
              </div>
              <p>B.Tech, Computer Science and Engineering · CGPA: 8.44/10</p>
            </section>

            <section>
              <h3 className="resume-section-title">Technical Skills</h3>
              <div className="space-y-1.5">
                {skills.map(([category, items]) => (
                  <p key={category}><strong>{category}:</strong> {items}</p>
                ))}
              </div>
            </section>

            <section>
              <h3 className="resume-section-title">Experience</h3>
              <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                <strong>Coding Jr — AI Research Intern</strong><span>April 2025 – July 2025</span>
              </div>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Conducted AI market research and competitive analysis to identify product-development opportunities and technology trends.</li>
                <li>Prepared technical presentations and research reports translating findings into structured, actionable recommendations.</li>
              </ul>
            </section>

            <section>
              <h3 className="resume-section-title">Selected Projects</h3>
              <div className="space-y-4">
                {projects.map((project) => (
                  <div key={project.name} className="resume-project">
                    <strong>{project.name}</strong>
                    <p className="text-xs mt-0.5 text-slate-600">{project.stack}</p>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      {project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h3 className="resume-section-title">Publication</h3>
              <p>
                <strong>Speech Emotion Recognition: A Human-Centric Framework with Enhanced Data Augmentation and Lightweight CNN.</strong>
                {" "}IEEE DECoN 2025.{" "}
                <a href="https://doi.org/10.1109/DECoN67170.2025.11448083" target="_blank" rel="noreferrer" className="underline">
                  DOI: 10.1109/DECoN67170.2025.11448083
                </a>
              </p>
            </section>

            <section>
              <h3 className="resume-section-title">Certifications</h3>
              <ul className="list-disc pl-5 space-y-1">
                {certifications.map((certification) => <li key={certification}>{certification}</li>)}
              </ul>
            </section>
          </div>
        </article>
      </motion.div>
      <style jsx global>{`
        .resume-section-title {
          font-size: 0.875rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          border-bottom: 1px solid #cbd5e1;
          padding-bottom: 0.25rem;
          margin-bottom: 0.5rem;
        }
        @media print {
          @page { size: A4; margin: 12mm; }
          body { background: white !important; }
          .resume-document { box-shadow: none !important; }
          .resume-project { break-inside: avoid; }
          a { color: #0f172a !important; text-decoration: none !important; }
        }
      `}</style>
    </main>
  );
}
