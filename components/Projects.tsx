"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, GitBranch } from "lucide-react";

const projects = [
  {
    title: "AI Emergency Vehicle Traffic Control",
    description:
      "Real-time computer vision pipeline using YOLOv8 for ambulance detection in live traffic feeds. Integrated a PPO-based Deep Reinforcement Learning model to dynamically optimize signal timing and cut emergency response delays.",
    tech: ["YOLOv8", "PPO", "Deep RL", "Python", "OpenCV"],
    impact: "Measurable reduction in emergency vehicle delay times via adaptive signal control",
    github: "https://github.com/dhanush0107",
  },
  {
    title: "Multi-Modal AI Trip Planner",
    description:
      "AI-powered urban transit planner integrating bus, metro, and suburban rail data. Uses graph algorithms and real-time GTFS feeds to generate optimised multi-modal routes for Chennai commuters.",
    tech: ["Python", "Graph Algorithms", "GTFS", "NLP", "API Integration"],
    impact: "Deployed at Chennai CUMTA to improve commuter route planning across 3 transit modes",
    github: "https://github.com/dhanush0107",
  },
  {
    title: "Automated Transport Issue Ticketing",
    description:
      "NLP pipeline to classify weekly transport complaints using TF-IDF and BERT embeddings. Auto-routes issues across 5 departments with zero manual triage.",
    tech: ["BERT", "TF-IDF", "NLP", "Python", "Scikit-learn"],
    impact: "Categorised complaints into 8 issue types, eliminating manual sorting across 5 departments",
    github: "https://github.com/dhanush0107",
  },
  {
    title: "ODI Match Chase Predictor",
    description:
      "Binary classification system to predict successful run chases in Indian ODI matches. Compared Logistic Regression, Random Forest, and XGBoost on historical data with extensive feature engineering.",
    tech: ["XGBoost", "Random Forest", "Logistic Regression", "Pandas", "Python"],
    impact: "Improved precision and recall via venue, batting, and bowling feature engineering",
    github: "https://github.com/dhanush0107",
  },
  {
    title: "Stock Market Regime Detection",
    description:
      "Multi-class ML pipeline to detect bull, bear, and neutral market regimes using technical indicators (MACD, RSI, SMA). Benchmarked SVM, Decision Trees, and Gradient Boosting on OHLCV time-series data.",
    tech: ["MACD", "RSI", "SVM", "Gradient Boosting", "Time Series"],
    impact: "Comparative model analysis enabling automated regime-based trading signal generation",
    github: "https://github.com/dhanush0107",
  },
  {
    title: "Smart Meter Energy Forecasting",
    description:
      "End-to-end ML pipeline on smart meter data: regression models for household energy consumption forecasting + Isolation Forest for anomaly detection. Outputs actionable insights for demand-side management.",
    tech: ["Isolation Forest", "Regression", "Feature Eng.", "Python", "Pandas"],
    impact: "Enabled cost optimisation insights and demand anomaly alerts for household energy usage",
    github: "https://github.com/dhanush0107",
  },
];

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6" style={{ background: "var(--paper)" }}>
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex items-baseline justify-between mb-12">
            <h2 className="font-display font-black text-4xl md:text-6xl" style={{ color: "var(--ink)" }}>
              Projects<span style={{ color: "var(--gold)" }}>.</span>
            </h2>
            <span className="index-label">04 — What I&apos;ve Built</span>
          </div>
          <div className="hr mb-16" />
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-px card" style={{ borderWidth: 1 }}>
          {projects.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.06}>
              <motion.div
                whileHover={{ backgroundColor: "var(--paper-dim)" }}
                className="p-7 flex flex-col h-full group"
                style={{
                  borderRight: i % 2 === 0 ? "1px solid var(--line)" : "none",
                  borderBottom: "1px solid var(--line)",
                }}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-5">
                  <span className="font-mono text-xs" style={{ color: "var(--muted)" }}>
                    {String(i + 1).padStart(2, "0")} /06
                  </span>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 transition-opacity opacity-40 group-hover:opacity-100"
                    style={{ color: "var(--ink)" }}
                    aria-label="GitHub"
                  >
                    <GitBranch size={15} />
                  </a>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-xl mb-3" style={{ color: "var(--ink)" }}>
                  {p.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: "var(--muted)" }}>
                  {p.description}
                </p>

                {/* Impact */}
                <div
                  className="px-3 py-2.5 mb-5 text-xs leading-snug"
                  style={{ borderLeft: "2px solid var(--gold)", color: "var(--ink)" }}
                >
                  <span className="eyebrow font-semibold mr-1" style={{ color: "var(--gold)" }}>Impact —</span>
                  {p.impact}
                </div>

                {/* Tech chips */}
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-xs font-mono"
                      style={{
                        color: "var(--muted)",
                        border: "1px solid var(--line)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <div className="text-center mt-12">
            <motion.a
              href="https://github.com/dhanush0107"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold"
              style={{ border: "1px solid var(--line-strong)", color: "var(--ink)" }}
            >
              See all projects on GitHub
              <ArrowUpRight size={14} />
            </motion.a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
