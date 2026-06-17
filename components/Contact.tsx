"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { GitBranch, Link2, Mail, MapPin, Send, FileDown } from "lucide-react";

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

const socials = [
  { icon: Mail, label: "Email", value: "dhanush.a01092003@gmail.com", href: "mailto:dhanush.a01092003@gmail.com" },
  { icon: Link2, label: "LinkedIn", value: "linkedin.com/in/dhanush-a-b37aa7293", href: "https://www.linkedin.com/in/dhanush-a-b37aa7293" },
  { icon: GitBranch, label: "GitHub", value: "github.com/dhanush0107", href: "https://github.com/dhanush0107" },
  { icon: MapPin, label: "Location", value: "Chennai, India", href: "#" },
];

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sent");
    setTimeout(() => setStatus("idle"), 3000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-28 px-6" style={{ background: "var(--paper)" }}>
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="font-display font-black text-4xl md:text-6xl" style={{ color: "var(--ink)" }}>
              Contact<span style={{ color: "var(--gold)" }}>.</span>
            </h2>
            <span className="index-label">06 — Get In Touch</span>
          </div>
          <div className="hr mb-10" />
          <p className="text-base mb-16 max-w-xl" style={{ color: "var(--muted)" }}>
            Open to internships, full-time roles, research collaborations, or just a good conversation
            about ML and data systems.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-px card" style={{ borderWidth: 1 }}>
          {/* Left: Socials + Resume */}
          <div style={{ borderRight: "1px solid var(--line)" }}>
            {socials.map((s, i) => (
              <FadeIn key={s.label} delay={i * 0.06}>
                <motion.a
                  href={s.href}
                  target={s.label !== "Location" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ backgroundColor: "var(--paper-dim)" }}
                  className="flex items-center gap-4 p-5"
                  style={{ borderBottom: "1px solid var(--line)" }}
                >
                  <div className="p-2.5" style={{ border: "1px solid var(--line-strong)" }}>
                    <s.icon size={16} style={{ color: "var(--ink)" }} />
                  </div>
                  <div>
                    <p className="eyebrow text-sm mb-0.5" style={{ color: "var(--muted)" }}>
                      {s.label}
                    </p>
                    <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>
                      {s.value}
                    </p>
                  </div>
                </motion.a>
              </FadeIn>
            ))}

            <FadeIn delay={0.3}>
              <motion.a
                href="/Dhanush_A_Resume.pdf"
                download
                whileHover={{ opacity: 0.85 }}
                className="flex items-center justify-center gap-3 w-full py-5 text-sm font-semibold panel-invert"
              >
                <FileDown size={16} />
                Download Resume (PDF)
              </motion.a>
            </FadeIn>
          </div>

          {/* Right: Contact form */}
          <FadeIn delay={0.15}>
            <form onSubmit={handleSubmit} className="p-6 space-y-4 h-full">
              <p className="font-display font-bold text-lg mb-2" style={{ color: "var(--ink)" }}>
                Send a message
              </p>

              {[
                { id: "name", label: "Your Name", type: "text", placeholder: "Ada Lovelace" },
                { id: "email", label: "Email", type: "email", placeholder: "ada@example.com" },
              ].map((field) => (
                <div key={field.id}>
                  <label
                    htmlFor={field.id}
                    className="block eyebrow text-sm mb-1.5"
                    style={{ color: "var(--muted)" }}
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type={field.type}
                    required
                    placeholder={field.placeholder}
                    value={form[field.id as "name" | "email"]}
                    onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm outline-none"
                    style={{
                      background: "transparent",
                      borderBottom: "1px solid var(--line-strong)",
                      color: "var(--ink)",
                    }}
                  />
                </div>
              ))}

              <div>
                <label
                  htmlFor="message"
                  className="block eyebrow text-sm mb-1.5"
                  style={{ color: "var(--muted)" }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  placeholder="Hi Dhanush, I'd love to talk about..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm outline-none resize-none"
                  style={{
                    background: "transparent",
                    border: "1px solid var(--line-strong)",
                    color: "var(--ink)",
                  }}
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ opacity: 0.85 }}
                whileTap={{ scale: 0.98 }}
                className="w-full flex items-center justify-center gap-2 py-3.5 text-sm font-semibold panel-invert"
              >
                {status === "sent" ? "✓ Message sent!" : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </motion.button>

              <p className="text-xs text-center pt-1" style={{ color: "var(--muted)" }}>
                Prefer email? Reach me directly at dhanush.a01092003@gmail.com
              </p>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
