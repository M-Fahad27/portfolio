import { motion } from "framer-motion";
import { ArrowUpRight, Brain, MessageSquareText, Mic, FileSearch, CalendarCheck } from "lucide-react";
import { Section } from "./Section";

const projects = [
  {
    icon: FileSearch,
    title: "DocuMind",
    subtitle: "Source-Grounded Document Q&A",
    desc: "Production-ready RAG chatbot deployed on Ubuntu 24 with Docker Compose, Nginx, HTTPS, and a custom domain — enabling instant, accurate document Q&A.",
    tags: ["Streamlit", "Flowise", "Qdrant", "Ollama", "Groq", "Docker"],
    gradient: "from-primary to-secondary",
  },
  {
    icon: CalendarCheck,
    title: "AI Meeting Assistant",
    subtitle: "Meeting Intelligence & Task Automation",
    desc: "Agentic pipeline that detects Meet recordings, transcribes via Whisper, extracts summaries, decisions & action items — auto-emailing recaps and creating prioritized ClickUp tasks.",
    tags: ["n8n", "Groq Whisper", "Cloudinary", "Gmail", "ClickUp"],
    gradient: "from-secondary to-primary",
  },
  {
    icon: Mic,
    title: "AI Sentiment Analyzer",
    subtitle: "Interview Analysis System",
    desc: "Designed and deployed an AI-powered interview analysis system that records candidate speech, transcribes audio, evaluates sentiment and confidence, and generates structured feedback using transformer-based LLMs.",
    tags: ["LLMs", "Transformers", "NLP", "Speech-to-Text"],
    gradient: "from-secondary to-accent",
  },
  {
    icon: MessageSquareText,
    title: "AI-Powered Mock Interview Simulator",
    subtitle: "Python • Streamlit • Gemini API",
    desc: "Built an interactive AI mock interview application that generates questions, evaluates candidate answers, provides structured scoring, creates feedback reports, and supports JSON report export.",
    tags: ["Python", "Streamlit", "Gemini API", "GenAI"],
    gradient: "from-accent to-primary",
  },
];

export const Projects = () => (
  <Section
    id="projects"
    eyebrow="// projects"
    title={<>Featured <span className="text-gradient">Projects</span></>}
    description="A selection of AI systems I've designed and shipped — from research experiments to production-ready applications."
  >
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((p, i) => (
        <motion.article
          key={p.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          whileHover={{ y: -8 }}
          className="group glass-card p-6 flex flex-col relative overflow-hidden"
        >
          <div className={`absolute -top-20 -right-20 w-48 h-48 rounded-full bg-gradient-to-br ${p.gradient} opacity-20 blur-3xl group-hover:opacity-40 transition-opacity`} />
          <div className="relative flex-1">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${p.gradient} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <p.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:rotate-45 transition-all" />
            </div>
            <h3 className="font-bold text-xl mb-1">{p.title}</h3>
            <p className="text-sm text-primary font-mono mb-4">{p.subtitle}</p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-5">{p.desc}</p>
            <div className="flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full text-xs bg-primary/10 text-primary border border-primary/20 font-mono">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  </Section>
);
