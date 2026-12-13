"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Activity, BookOpen, Brain, ExternalLink, Mic } from "lucide-react";

const stats = [
  {
    value: "82.56%",
    label: "Brain MRI Validation Dice",
    detail: "Reported for the Attention + EfficientNet 3D U-Net on BraTS 2020.",
    icon: Brain,
    href: "/projects/brain-mri-segmentation/",
    linkLabel: "View project evidence",
  },
  {
    value: "75.75%",
    label: "Brain MRI Validation IoU",
    detail: "Reported alongside the best validation Dice in the segmentation repository.",
    icon: Activity,
    href: "/projects/brain-mri-segmentation/",
    linkLabel: "View project evidence",
  },
  {
    value: "72%",
    label: "Speech Paper Abstract Accuracy",
    detail: "Reported in the IEEE paper abstract; the project page documents evaluation limitations.",
    icon: Mic,
    href: "/projects/speech-emotion-recognition/",
    linkLabel: "Paper and evaluation notes",
  },
  {
    value: "1",
    label: "IEEE Xplore Publication",
    detail: "Speech emotion recognition research, IEEE DECoN 2025.",
    icon: BookOpen,
    href: "https://doi.org/10.1109/DECoN67170.2025.11448083",
    linkLabel: "Read IEEE publication",
    external: true,
  },
];

export function ProjectResults() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="results" className="py-20 sm:py-24 relative">
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
          className="text-sm text-secondary uppercase tracking-widest font-mono mb-12 sm:mb-16 text-center"
        >
          Selected Project Results
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {stats.map((stat, i) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.5,
                  delay: shouldReduceMotion ? 0 : i * 0.08,
                }}
                className="group rounded-2xl border border-border bg-card/80 p-6 sm:p-8 hover:border-accent/30 transition-all duration-300"
              >
                <div className="flex items-start gap-5 sm:gap-7">
                  <div className="shrink-0 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl border border-border bg-background/60 text-accent transition-colors duration-300 group-hover:border-accent/40">
                    <Icon className="h-8 w-8 sm:h-9 sm:w-9" strokeWidth={1.7} aria-hidden="true" />
                  </div>

                  <div className="min-w-0 pt-1">
                    <p className="text-3xl sm:text-4xl font-heading font-bold text-foreground tracking-tight">
                      {stat.value}
                    </p>
                    <p className="text-sm sm:text-base text-accent mt-1 font-medium">
                      {stat.label}
                    </p>
                    <p className="text-sm text-secondary mt-2 leading-relaxed max-w-xl">
                      {stat.detail}
                    </p>
                    <a
                      href={stat.href}
                      target={stat.external ? "_blank" : undefined}
                      rel={stat.external ? "noopener noreferrer" : undefined}
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      {stat.linkLabel}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
