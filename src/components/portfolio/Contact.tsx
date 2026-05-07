import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Github, Send, ArrowUpRight } from "lucide-react";
import { useState, FormEvent } from "react";
import { Section } from "./Section";
import { toast } from "sonner";

const contactItems = [
  { icon: Mail, label: "Email", value: "mfahad2405@gmail.com", href: "mailto:mfahad2405@gmail.com" },
  { icon: Phone, label: "Phone", value: "+92 349 5326867", href: "tel:+923495326867" },
  { icon: MapPin, label: "Location", value: "Islamabad, Pakistan", href: "#" },
];

const socials = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    handle: "in/fahad2703",
    cta: "Let's Connect",
    href: "https://www.linkedin.com/in/fahad2703",
    gradient: "from-[hsl(210,100%,55%)] to-[hsl(220,90%,40%)]",
    glow: "hsl(210 100% 55% / 0.45)",
  },
  {
    icon: Github,
    label: "GitHub",
    handle: "@M-Fahad27",
    cta: "View My Code",
    href: "https://github.com/M-Fahad27",
    gradient: "from-[hsl(270,80%,55%)] to-[hsl(290,70%,40%)]",
    glow: "hsl(270 80% 55% / 0.45)",
  },
];

export const Contact = () => {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");
    setSending(true);
    setTimeout(() => {
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:mfahad2405@gmail.com?subject=${subject}&body=${body}`;
      toast.success("Opening your email client...");
      setSending(false);
      form.reset();
    }, 400);
  };

  return (
    <Section
      id="contact"
      eyebrow="// contact"
      title={<>Let's Build <span className="text-gradient">Together</span></>}
      description="Have a project in mind or a role to discuss? I'd love to hear from you."
    >
      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          {contactItems.map((c) => (
            <a
              key={c.label}
              href={c.href}
              className="flex items-center gap-4 glass-card p-5 hover:border-primary/50 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center flex-shrink-0 group-hover:glow-primary transition-shadow">
                <c.icon className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-muted-foreground uppercase tracking-wider">{c.label}</div>
                <div className="font-medium truncate">{c.value}</div>
              </div>
            </a>
          ))}

          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            {socials.map((s, i) => (
              <motion.a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative glass-card p-5 overflow-hidden"
              >
                <div
                  className={`absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br ${s.gradient} opacity-30 blur-3xl group-hover:opacity-60 transition-opacity duration-500`}
                />
                <div className="relative flex items-start justify-between">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    style={{ boxShadow: `0 8px 24px -4px ${s.glow}` }}
                  >
                    <s.icon className="w-6 h-6 text-white" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:rotate-45 transition-all duration-300" />
                </div>
                <div className="relative mt-4">
                  <div className="text-xs text-muted-foreground uppercase tracking-wider font-mono">
                    {s.cta}
                  </div>
                  <div className="font-bold text-lg mt-0.5">{s.label}</div>
                  <div className="text-sm text-primary font-mono mt-0.5 truncate">
                    {s.handle}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onSubmit={onSubmit}
          className="glass-card p-6 md:p-8 space-y-4"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Name</label>
              <input
                name="name"
                required
                className="mt-1 w-full bg-background/50 border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Email</label>
              <input
                name="email"
                type="email"
                required
                className="mt-1 w-full bg-background/50 border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                placeholder="you@example.com"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground font-mono uppercase tracking-wider">Message</label>
            <textarea
              name="message"
              required
              rows={6}
              className="mt-1 w-full bg-background/50 border border-border rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
              placeholder="Tell me about your project or role..."
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-semibold glow-primary hover:scale-[1.02] transition-transform disabled:opacity-60"
          >
            <Send className="w-4 h-4" />
            {sending ? "Sending..." : "Send Message"}
          </button>
        </motion.form>
      </div>
    </Section>
  );
};
