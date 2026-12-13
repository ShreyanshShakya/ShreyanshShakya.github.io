"use client";

import { motion } from "framer-motion";
import { ExternalLink, FileText, Mic, BrainCircuit, CloudSun } from "lucide-react";

const researchAreas = [
  {
    title: "Speech Emotion Recognition",
    description: "Lightweight speech-emotion classification using MFCC features, data augmentation, and convolutional neural networks, with attention to speaker variability and practical model efficiency.",
    icon: Mic,
    tags: ["Speech AI", "MFCC", "CNN", "Data Augmentation"],
  },
  {
    title: "Medical Image Segmentation",
    description: "Comparative experiments with volumetric 3D U-Net architectures for brain MRI tumor segmentation, including multimodal preprocessing, patch-based training, and Dice/IoU evaluation.",
    icon: BrainCircuit,
    tags: ["3D U-Net", "EfficientNet", "BraTS 2020", "PyTorch"],
  },
  {
    title: "Weather Prediction",
    description: "City-specific forecasting using historical observations, temporal feature engineering, and XGBoost models, with emphasis on data preparation and location-dependent patterns.",
    icon: CloudSun,
    tags: ["XGBoost", "Time Series", "Feature Engineering"],
  },
];

export function ResearchClient() {
  return (
    <div className="container mx-auto px-6 py-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">Research &amp; Publications</h1>
        <p className="text-secondary text-lg mb-12 max-w-2xl">
          Published work and applied research areas across speech intelligence, medical imaging, and predictive machine learning.
        </p>
      </motion.div>

      <section className="rounded-xl border border-accent/30 bg-card p-6 sm:p-8 mb-12">
        <div className="flex items-center gap-2 text-xs text-accent uppercase tracking-widest font-mono mb-4">
          <FileText className="w-4 h-4" /> Peer-reviewed publication
        </div>
        <h2 className="text-xl sm:text-2xl font-heading font-semibold text-foreground mb-3">
          Speech Emotion Recognition: A Human-Centric Framework with Enhanced Data Augmentation and Lightweight CNN
        </h2>
        <p className="text-secondary text-sm mb-2">IEEE DECoN 2025</p>
        <p className="text-secondary text-sm mb-5">Research on data augmentation and a lightweight CNN approach for speech emotion recognition.</p>
        <a href="https://doi.org/10.1109/DECoN67170.2025.11448083" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-accent hover:underline">
          Read publication · DOI 10.1109/DECoN67170.2025.11448083 <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </section>

      <h2 className="text-sm text-secondary uppercase tracking-widest font-mono mb-6">Applied research areas</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {researchAreas.map((area, index) => {
          const Icon = area.icon;
          return (
            <motion.article key={area.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.08 }} className="rounded-xl border border-border bg-card p-6">
              <Icon className="w-6 h-6 text-accent mb-4" />
              <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{area.title}</h3>
              <p className="text-sm text-secondary leading-relaxed mb-4">{area.description}</p>
              <div className="flex flex-wrap gap-2">
                {area.tags.map(tag => <span key={tag} className="px-2 py-1 rounded border border-border text-xs font-mono text-secondary">{tag}</span>)}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
