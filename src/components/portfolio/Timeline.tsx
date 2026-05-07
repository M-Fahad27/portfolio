import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award } from "lucide-react";
import { Section } from "./Section";

const items = [
  {
    type: "exp" as const,
    icon: Briefcase,
    title: "AI Developer (Project Based)",
    sub: "Provoxio Ltd. — Remote",
    period: "Nov 2025 – Present",
    desc: "Engineered Speak-Align, processing 50–100 call recordings daily to automatically evaluate script compliance, order violations, and agent deviations — reducing manual QA review time by 50–60%.",
  },
  {
    type: "exp" as const,
    icon: Briefcase,
    title: "AI Engineer — Onsite",
    sub: "Veeivs",
    period: "Dec 2025 – Present",
    desc: "Deployed DocuMind, a production-ready RAG chatbot on Ubuntu 24 with Docker, Nginx & HTTPS. Built an AI Meeting Assistant that auto-transcribes recordings and delivers summaries, decisions & action items to Gmail and ClickUp. Built a Speaker Separation & Transcription pipeline and automated core business workflows with Agentic AI bots.",
  },
  {
    type: "edu" as const,
    icon: GraduationCap,
    title: "Bachelor in Computer Science",
    sub: "NUML — Main Campus",
    period: "2023 – 2027",
    desc: "Strong foundation in algorithms, data structures, software engineering, and applied AI / ML.",
  },
  {
    type: "edu" as const,
    icon: Award,
    title: "Certified AI Engineer Associate",
    sub: "School of AI — Udemy",
    period: "Certified",
    desc: "Validated expertise in AI engineering, model development, deployment, and applied machine learning.",
  },
  {
    type: "edu" as const,
    icon: Award,
    title: "AWS Cloud Solution Architect — Associate",
    sub: "Amazon Web Services",
    period: "Certified",
    desc: "Cloud architecture on AWS — designing scalable, resilient, and cost-optimized solutions.",
  },
];

export const Timeline = () => (
  <Section
    id="experience"
    eyebrow="// journey"
    title={<>Experience & <span className="text-gradient">Education</span></>}
    description="A focused journey building real-world AI systems and continuously sharpening engineering fundamentals."
  >
    <div className="relative max-w-4xl mx-auto">
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent opacity-40" />
      <div className="space-y-12">
        {items.map((it, i) => {
          const left = i % 2 === 0;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: left ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`relative md:grid md:grid-cols-2 md:gap-12 items-center ${
                left ? "" : "md:[&>*:first-child]:order-2"
              }`}
            >
              <div className={`pl-12 md:pl-0 ${left ? "md:text-right md:pr-8" : "md:pl-8"}`}>
                <div className="glass-card p-6 inline-block text-left max-w-md">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-mono">
                      {it.period}
                    </span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">
                      {it.type === "exp" ? "Experience" : "Education"}
                    </span>
                  </div>
                  <h3 className="font-bold text-lg">{it.title}</h3>
                  <p className="text-primary text-sm font-mono mb-2">{it.sub}</p>
                  <p className="text-sm text-muted-foreground">{it.desc}</p>
                </div>
              </div>
              <div className="absolute left-0 md:left-1/2 top-2 -translate-x-1/2 w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center glow-primary z-10">
                <it.icon className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="hidden md:block" />
            </motion.div>
          );
        })}
      </div>
    </div>
  </Section>
);
