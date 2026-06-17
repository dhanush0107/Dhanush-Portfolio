"use client";
import { motion } from "framer-motion";
import { ArrowDown, GitBranch, Link2, Mail } from "lucide-react";

const tapeItems = [
  "Data Scientist", "ML Engineer", "AI Builder", "Computer Vision",
  "NLP", "Reinforcement Learning", "Chennai, India",
];

export default function Hero() {
  const scrollToProjects = () =>
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden pt-32 pb-10" style={{ background: "var(--paper)" }}>
      {/* Top metadata row */}
      <div className="px-6 max-w-6xl mx-auto w-full mb-10 md:mb-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between eyebrow text-base"
          style={{ color: "var(--muted)" }}
        >
          <span>File No. 001</span>
          <span className="hidden sm:inline">Status: <span style={{ color: "var(--gold)" }}>Available for Opportunities</span></span>
          <span>Est. 2024</span>
        </motion.div>
        <div className="hr mt-3" />
      </div>

      {/* Name block */}
      <div className="px-6 max-w-6xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <h1
            className="font-display font-black tracking-tight"
            style={{
              color: "var(--ink)",
              fontSize: "clamp(3.2rem, 12vw, 9.5rem)",
              lineHeight: 0.92,
              letterSpacing: "-0.02em",
            }}
          >
            Dhanush
          </h1>
          <h1
            className="font-display italic font-medium -mt-2 sm:-mt-4"
            style={{
              color: "var(--ink)",
              fontSize: "clamp(3.2rem, 12vw, 9.5rem)",
              lineHeight: 0.92,
              letterSpacing: "0em",
            }}
          >
            A.
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 md:mt-10 grid md:grid-cols-[1fr_auto] gap-8 items-end"
        >
          <p
            className="font-display italic text-xl md:text-2xl leading-snug max-w-xl"
            style={{ color: "var(--ink)", borderLeft: "2px solid var(--gold)", paddingLeft: "1.1rem" }}
          >
            Building intelligent systems — from real-time computer vision pipelines to
            NLP-driven automation — that turn messy data into decisions that actually matter.
          </p>

          <div className="eyebrow text-base leading-relaxed text-right hidden md:block" style={{ color: "var(--muted)" }}>
            <p>Role — Data Scientist</p>
            <p>Focus — ML / NLP / CV</p>
            <p>Based — Chennai, IN</p>
          </div>
        </motion.div>

        {/* CTA row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-wrap items-center gap-4 mt-12"
        >
          <motion.button
            onClick={scrollToProjects}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-7 py-3.5 text-sm font-semibold"
            style={{ background: "var(--gold)", color: "var(--paper)" }}
          >
            View Projects →
          </motion.button>

          <motion.a
            href="/Dhanush_A_Resume.pdf"
            download
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="px-7 py-3.5 text-sm font-semibold"
            style={{ border: "1px solid var(--line-strong)", color: "var(--ink)" }}
          >
            Download Resume
          </motion.a>

          <div className="flex items-center gap-2 ml-1">
            {[
              { icon: GitBranch, href: "https://github.com/dhanush0107", label: "GitHub" },
              { icon: Link2, href: "https://www.linkedin.com/in/dhanush-a-b37aa7293", label: "LinkedIn" },
              { icon: Mail, href: "mailto:dhanush.a01092003@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                aria-label={label}
                className="p-3"
                style={{ border: "1px solid var(--line)", color: "var(--ink)" }}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Marquee tape */}
      <div className="mt-auto pt-16">
        <div className="hr mb-0" />
        <div
          className="overflow-hidden py-3 panel-invert"
          style={{ borderBottom: "1px solid var(--line)" }}
        >
          <div className="flex whitespace-nowrap marquee-track" style={{ width: "max-content" }}>
            {[...tapeItems, ...tapeItems].map((item, i) => (
              <span key={i} className="eyebrow text-base mx-6 flex items-center gap-6">
                {item}
                <span aria-hidden>—</span>
              </span>
            ))}
          </div>
        </div>
        <div className="flex justify-center pt-6">
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            style={{ color: "var(--muted)" }}
          >
            <ArrowDown size={18} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
