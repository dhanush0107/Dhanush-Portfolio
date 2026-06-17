"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { label: "Projects Shipped", value: "6+" },
  { label: "ML Models Built", value: "10+" },
  { label: "Internship Months", value: "4" },
  { label: "CGPA", value: "7.3" },
];

const highlights = [
  { n: "01", text: "Deep Learning & Reinforcement Learning" },
  { n: "02", text: "End-to-end ML pipelines" },
  { n: "03", text: "Predictive modelling & forecasting" },
  { n: "04", text: "Real-time computer vision with YOLOv8" },
];

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="py-28 px-6" style={{ background: "var(--paper)" }}>
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex items-baseline justify-between mb-12">
            <h2 className="font-display font-black text-4xl md:text-6xl" style={{ color: "var(--ink)" }}>
              About<span style={{ color: "var(--gold)" }}>.</span>
            </h2>
            <span className="index-label">02 — Who I Am</span>
          </div>
          <div className="hr mb-16" />
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-14 items-start">
          {/* Text */}
          <div className="space-y-6">
            <FadeIn delay={0.1}>
              <p className="text-lg leading-relaxed font-display" style={{ color: "var(--ink)" }}>
                I&rsquo;m a <strong>M.Sc. Data Science graduate from SASTRA University</strong>,
                Chennai, with a passion for building AI systems that go beyond notebooks and into production.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
                My most recent internship at the <strong style={{ color: "var(--ink)" }}>Chennai Unified Metropolitan Transport Authority</strong> put
                me in the middle of real infrastructure challenges — designing NLP pipelines for complaint classification
                and building a multi-modal AI trip planner across bus, metro, and suburban rail networks.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
                Outside of transport tech, I&rsquo;ve worked across computer vision (YOLOv8 + PPO reinforcement
                learning), financial ML (market regime detection, stock forecasting), and sports analytics.
                I care about models that are interpretable, deployable, and genuinely useful.
              </p>
            </FadeIn>

            {/* Highlights */}
            <FadeIn delay={0.35}>
              <div className="pt-4">
                {highlights.map(({ n, text }, i) => (
                  <div key={n}>
                    <div className="flex items-center gap-4 py-3.5">
                      <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>{n}</span>
                      <span className="text-sm font-medium" style={{ color: "var(--ink)" }}>{text}</span>
                    </div>
                    {i < highlights.length - 1 && <div className="hr" />}
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Stats grid */}
          <FadeIn delay={0.2}>
            <div className="grid grid-cols-2 gap-px card" style={{ borderWidth: 1 }}>
              {stats.map(({ label, value }) => (
                <div
                  key={label}
                  className="p-7 text-center"
                  style={{ borderRight: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}
                >
                  <div className="font-display font-black text-4xl mb-2" style={{ color: "var(--gold)" }}>
                    {value}
                  </div>
                  <div className="eyebrow text-sm" style={{ color: "var(--muted)" }}>
                    {label}
                  </div>
                </div>
              ))}

              {/* Education card */}
              <div className="col-span-2 p-7">
                <p className="index-label mb-4">Education</p>
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <p className="font-semibold text-sm" style={{ color: "var(--ink)" }}>
                        M.Sc. Data Science
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                        SASTRA University · Graduated
                      </p>
                    </div>
                    <p className="font-mono text-xs" style={{ color: "var(--muted)" }}>2024–26</p>
                  </div>
                  <div className="hr" />
                  <div className="flex items-baseline justify-between">
                    <div>
                      <p className="font-semibold text-sm" style={{ color: "var(--ink)" }}>
                        B.Sc. Computer Science
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>
                        Bishop Heber College
                      </p>
                    </div>
                    <p className="font-mono text-xs" style={{ color: "var(--muted)" }}>2021–24</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
