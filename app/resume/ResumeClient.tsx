"use client";

import { motion } from "framer-motion";
import { Download, Mail, Phone } from "lucide-react";
import { social } from "@/data/social";

const sections = [
  {
    title: "Summary",
    content: (
      <p>
        Computer Science undergraduate focused on AI engineering, machine-learning systems, and applied research. Built projects spanning distributed training, multi-agent software engineering, fixed-income analytics, medical image segmentation, and speech AI.
      </p>
    ),
  },
  {
    title: "Education",
    content: (
      <div className="space-y-1">
        <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
          <strong>VIT Bhopal University</strong><span>Expected June 2027</span>
        </div>
        <p>B.Tech, Computer Science and Engineering | CGPA 8.44/10</p>
      </div>
    ),
  },
  {
    title: "Technical Skills",
    content: (
      <div className="space-y-1.5">
        <p><strong>Programming:</strong> Python, SQL, Java (Basic)</p>
        <p><strong>Machine Learning:</strong> PyTorch, TensorFlow, Scikit-learn, XGBoost, CatBoost, LightGBM, CNN, 3D U-Net, EfficientNet</p>
        <p><strong>Generative AI:</strong> LLMs, Ollama, Qwen, RAG, embeddings, semantic retrieval, multi-agent systems</p>
        <p><strong>Engineering:</strong> FastAPI, Docker, Git, GitHub, pytest, gRPC, SQLite, QuantLib</p>
        <p><strong>Data:</strong> Pandas, NumPy, EDA, feature engineering, model evaluation, Librosa, MFCC</p>
      </div>
    ),
  },
  {
    title: "Experience",
    content: (
      <div>
        <div className="flex flex-col sm:flex-row sm:justify-between gap-1"><strong>Coding Jr — AI Research Intern</strong><span>April 2025 – July 2025</span></div>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>Conducted AI market research and competitive analysis to identify product-development opportunities and technology trends.</li>
          <li>Prepared technical presentations and research reports translating findings into structured, actionable recommendations.</li>
        </ul>
      </div>
    ),
  },
  {
    title: "Selected Projects",
    content: (
      <div className="space-y-4">
        <div>
          <strong>AgentForge — Multi-Agent Software Engineering Assistant</strong>
          <p className="text-xs mt-1">Python, Ollama, Multi-Agent Systems, Vector Embeddings, Pytest</p>
          <ul className="list-disc pl-5 mt-1 space-y-1">
            <li>Built a local-first multi-agent workflow for requirements analysis, architecture, planning, code generation, validation, and bounded repair.</li>
            <li>Added semantic project memory, response caching, persistent repair history, and Python syntax/import/pytest checks.</li>
          </ul>
        </div>
        <div>
          <strong>Distributed ML Training Framework</strong>
          <p className="text-xs mt-1">Python, PyTorch DDP, gRPC, SQLite</p>
          <ul className="list-disc pl-5 mt-1 space-y-1">
            <li>Built an MVP for coordinating heterogeneous LAN compute nodes with node registration, hardware telemetry, job queuing, and resource-aware scheduling.</li>
            <li>Integrated PyTorch Distributed Data Parallel and documented the distinction between tested local execution and simulated multi-node workflows.</li>
          </ul>
        </div>
        <div>
          <strong>Brain Tumor Segmentation</strong>
          <p className="text-xs mt-1">PyTorch, 3D U-Net, EfficientNet, BraTS 2020</p>
          <ul className="list-disc pl-5 mt-1 space-y-1">
            <li>Compared baseline U-Net, EfficientNet U-Net, and attention-enhanced 3D architectures using multimodal MRI preprocessing, tumor-aware patch sampling, and mixed-precision training.</li>
            <li>Best reported validation result: 82.56% Dice and 75.75% IoU.</li>
          </ul>
        </div>
        <div>
          <strong>RealtyAI — Real-Estate RAG Assistant</strong>
          <p className="text-xs mt-1">Python, ChromaDB, Embeddings, Hybrid Retrieval, OpenRouter, Streamlit</p>
          <ul className="list-disc pl-5 mt-1 space-y-1">
            <li>Built a retrieval-augmented workflow with document preparation, sentence-transformer embeddings, ChromaDB indexing, and hybrid lexical/semantic retrieval.</li>
            <li>Connected retrieved context to an OpenRouter-backed response client and Streamlit interface; no quality or deployment metric is claimed.</li>
          </ul>
        </div>
        <div>
          <strong>Speech Emotion Recognition</strong>
          <p className="text-xs mt-1">TensorFlow, Lightweight CNN, MFCC, Librosa, Data Augmentation</p>
          <ul className="list-disc pl-5 mt-1 space-y-1">
            <li>Built a lightweight CNN using MFCC-derived features from RAVDESS audio. The IEEE DECoN 2025 paper abstract reports 72% accuracy; notebook evaluation has data-leakage limitations.</li>
            <li>Research published at IEEE DECoN 2025.</li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    title: "Publication",
    content: (
      <div>
        <p><strong>Speech Emotion Recognition: A Human-Centric Framework with Enhanced Data Augmentation and Lightweight CNN</strong></p>
        <p>IEEE DECoN 2025 · DOI: <a href="https://doi.org/10.1109/DECoN67170.2025.11448083" target="_blank" rel="noreferrer" className="underline">10.1109/DECoN67170.2025.11448083</a></p>
      </div>
    ),
  },
];

export function ResumeClient() {
  const printResume = () => window.print();

  return (
    <main className="container mx-auto px-4 sm:px-6 py-20 sm:py-24 print:px-0 print:py-0">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 print:hidden">
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-foreground">Resume</h1>
          <div className="flex flex-wrap gap-3">
            <a href="/resume.pdf" download="Shreyansh-Shakya-Resume.pdf" className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-background rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
              <Download className="w-4 h-4" /> Download PDF
            </a>
            <button onClick={printResume} className="px-5 py-2.5 border border-border text-foreground rounded-lg text-sm font-semibold hover:bg-card transition-colors">Print this page</button>
          </div>
        </div>

        <article className="bg-white text-slate-900 rounded-xl shadow-2xl p-7 sm:p-10 print:shadow-none print:rounded-none print:p-8 print:text-black text-[13px] leading-[1.45]">
          <header className="text-center border-b border-slate-300 pb-4 mb-5">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Shreyansh Shakya</h2>
            <p className="mt-1">Banswara, Rajasthan</p>
            <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs sm:text-sm">
              <span className="inline-flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> +91-9116924202</span>
              <span className="inline-flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> {social.email}</span>
              <a href={social.linkedin} target="_blank" rel="noreferrer" className="underline">LinkedIn</a>
              <a href={social.github} target="_blank" rel="noreferrer" className="underline">GitHub</a>
              <a href="https://shreyanshshakya.github.io" target="_blank" rel="noreferrer" className="underline">Portfolio</a>
            </div>
          </header>
          <div className="space-y-5">
            {sections.map((section) => (
              <section key={section.title}>
                <h3 className="text-sm font-bold uppercase tracking-wider border-b border-slate-300 pb-1 mb-2">{section.title}</h3>
                <div>{section.content}</div>
              </section>
            ))}
          </div>
        </article>
      </motion.div>
    </main>
  );
}
