"use client";
import { motion } from "framer-motion";
import { GitBranch, Link2, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="py-10 px-6"
      style={{ borderTop: "1px solid var(--line)", background: "var(--paper)" }}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <p className="font-display italic font-medium text-sm" style={{ color: "var(--ink)" }}>D. A<span style={{ color: "var(--gold)" }}>.</span> / portfolio</p>
          <p className="eyebrow text-sm mt-1" style={{ color: "var(--muted)" }}>
            Dhanush A — Data Scientist &amp; ML Engineer — Chennai, India
          </p>
        </div>

        <div className="flex items-center gap-2">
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
              className="p-2.5"
              style={{ border: "1px solid var(--line)", color: "var(--ink)" }}
            >
              <Icon size={14} />
            </motion.a>
          ))}
        </div>

        <p className="font-mono text-xs" style={{ color: "var(--muted)" }}>
          © {new Date().getFullYear()} Dhanush A.
        </p>
      </div>
    </footer>
  );
}
