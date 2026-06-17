"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skillGroups = [
  { category: "Languages", n: "A", skills: ["Python", "SQL", "R"] },
  {
    category: "Machine Learning",
    n: "B",
    skills: [
      "Scikit-learn", "XGBoost", "Random Forest",
      "Logistic Regression", "SVM", "Gradient Boosting",
      "Isolation Forest",
    ],
  },
  {
    category: "Deep Learning & AI",
    n: "C",
    skills: [
      "TensorFlow", "PyTorch", "YOLOv8",
      "BERT", "NLP", "PPO (RL)",
      "Generative AI",
    ],
  },
  {
    category: "Data & Analytics",
    n: "D",
    skills: [
      "Pandas", "NumPy", "Matplotlib",
      "Seaborn", "Power BI", "Tableau",
      "GTFS / Geospatial",
    ],
  },
  {
    category: "Cloud & Tools",
    n: "E",
    skills: [
      "Azure", "AWS", "GitHub",
      "TF-IDF", "Feature Engineering",
      "Time-Series Analysis",
    ],
  },
];

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6" style={{ background: "var(--paper-dim)" }}>
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex items-baseline justify-between mb-12">
            <h2 className="font-display font-black text-4xl md:text-6xl" style={{ color: "var(--ink)" }}>
              Stack<span style={{ color: "var(--gold)" }}>.</span>
            </h2>
            <span className="index-label">05 — What I Work With</span>
          </div>
          <div className="hr mb-16" />
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px card" style={{ borderWidth: 1 }}>
          {skillGroups.map((group, gi) => (
            <FadeIn key={group.category} delay={gi * 0.06}>
              <div
                className="p-6 h-full"
                style={{
                  borderRight: gi % 3 !== 2 ? "1px solid var(--line)" : "none",
                  borderBottom: "1px solid var(--line)",
                }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className="font-mono text-xs w-7 h-7 flex items-center justify-center"
                    style={{ border: "1px solid var(--line-strong)", color: "var(--ink)" }}
                  >
                    {group.n}
                  </span>
                  <h3 className="font-semibold text-sm" style={{ color: "var(--ink)" }}>
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-medium font-mono"
                      style={{
                        border: "1px solid var(--line)",
                        color: "var(--muted)",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Certifications strip */}
        <FadeIn delay={0.4}>
          <div className="mt-px card" style={{ borderWidth: 1, borderTop: "none" }}>
            <div className="p-6">
              <p className="index-label mb-4">Certifications</p>
              <div className="flex flex-wrap gap-x-8 gap-y-3">
                {[
                  "Microsoft Azure AI Essentials",
                  "Python Bootcamp — Udemy",
                  "Power BI",
                  "ML Foundations — LinkedIn",
                ].map((cert) => (
                  <span
                    key={cert}
                    className="text-sm font-medium flex items-center gap-2"
                    style={{ color: "var(--ink)" }}
                  >
                    <span style={{ color: "var(--muted)" }}>✓</span>
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
