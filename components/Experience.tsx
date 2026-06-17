"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    role: "Data Science Intern",
    fullName: "Chennai Unified Metropolitan Transport Authority",
    duration: "Jan 2026 – Apr 2026",
    location: "Chennai, India",
    type: "Internship",
    bullets: [
      "Designed and built a Multi-Modal AI Trip Planner integrating bus, metro, and suburban rail GTFS feeds using Python and graph algorithms — streamlining urban route planning for commuters across Chennai.",
      "Engineered an NLP-based issue ticketing system using TF-IDF and BERT embeddings to automatically classify weekly transport complaints into 8 categories and route them across 5 departments.",
      "Reduced manual triage effort to near-zero; the classification pipeline now runs weekly without human intervention.",
    ],
  },
  {
    role: "Networking Intern",
    fullName: "Bharat Sanchar Nigam Limited",
    duration: "January 2024",
    location: "Trichy, India",
    type: "Internship",
    bullets: [
      "Hands-on exposure to routers, switching systems, and enterprise telecom infrastructure.",
      "Observed real-world network configuration, fault analysis, and signal routing workflows.",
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
      transition={{ duration: 0.55, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6" style={{ background: "var(--paper-dim)" }}>
      <div className="max-w-4xl mx-auto">
        <FadeIn>
          <div className="flex items-baseline justify-between mb-12">
            <h2 className="font-display font-black text-4xl md:text-6xl" style={{ color: "var(--ink)" }}>
              Experience<span style={{ color: "var(--gold)" }}>.</span>
            </h2>
            <span className="index-label">03 — Work History</span>
          </div>
          <div className="hr mb-16" />
        </FadeIn>

        <div>
          {experiences.map((exp, i) => (
            <FadeIn key={exp.fullName} delay={i * 0.12}>
              <div className="py-8" style={{ borderBottom: i < experiences.length - 1 ? "1px solid var(--line)" : "none" }}>
                <div className="grid md:grid-cols-[110px_1fr] gap-6">
                  <div className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                    <p style={{ color: "var(--gold)" }} className="font-semibold mb-1">{String(i + 1).padStart(2, "0")}</p>
                    <p>{exp.duration}</p>
                    <p className="mt-1">{exp.location}</p>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                      <h3 className="font-display font-bold text-2xl" style={{ color: "var(--ink)" }}>
                        {exp.role}
                      </h3>
                      <span className="eyebrow text-sm px-2 py-1" style={{ border: "1px solid var(--line-strong)", color: "var(--muted)" }}>
                        {exp.type}
                      </span>
                    </div>
                    <p className="font-medium text-sm mb-4" style={{ color: "var(--muted)" }}>
                      {exp.fullName}
                    </p>

                    <ul className="space-y-3">
                      {exp.bullets.map((bullet, bi) => (
                        <li key={bi} className="flex gap-3 text-sm leading-relaxed" style={{ color: "var(--ink)" }}>
                          <span className="font-mono mt-0.5" style={{ color: "var(--muted)" }}>—</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
