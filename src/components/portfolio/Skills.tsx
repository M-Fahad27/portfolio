import { motion } from "framer-motion";
import {
  Brain, Cpu, Network, Sparkles, MessageSquare, Database,
  Code2, Cloud, Wrench, GitBranch, Layers, Rocket, Bot, Zap, Boxes, FileCode, Terminal
} from "lucide-react";
import { Section } from "./Section";

const skills = [
  { name: "Artificial Intelligence", icon: Brain },
  { name: "Machine Learning", icon: Cpu },
  { name: "Generative AI", icon: Sparkles },
  { name: "Large Language Models", icon: MessageSquare },
  { name: "RAG Systems", icon: Database },
  { name: "Agentic AI", icon: Bot },
  { name: "LangChain", icon: Network },
  { name: "Prompt Engineering", icon: Bot },
  { name: "Python", icon: Code2 },
  { name: "FastAPI", icon: Zap },
  { name: "Qdrant", icon: Layers },
  { name: "Docker", icon: Boxes },
  { name: "n8n", icon: Wrench },
  { name: "Flowise", icon: FileCode },
  { name: "REST APIs", icon: Terminal },
  { name: "Git", icon: GitBranch },
  { name: "AWS EC2", icon: Cloud },
  { name: "AWS S3", icon: Cloud },
  { name: "AWS Lambda", icon: Rocket },
];

export const Skills = () => (
  <Section
    id="skills"
    eyebrow="// stack"
    title={<>Skills & <span className="text-gradient">Technologies</span></>}
    description="The toolkit I use to design, train, and ship intelligent systems."
  >
    <div className="flex flex-wrap justify-center gap-3 md:gap-4">
      {skills.map((s, i) => (
        <motion.div
          key={s.name}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.04 }}
          whileHover={{ y: -4, scale: 1.05 }}
          className="group glass-card px-4 py-3 flex items-center gap-3 cursor-default hover:border-primary/50 transition-all"
        >
          <div className="w-9 h-9 rounded-lg bg-gradient-primary flex items-center justify-center group-hover:glow-primary transition-shadow">
            <s.icon className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="text-sm font-medium">{s.name}</span>
        </motion.div>
      ))}
    </div>
  </Section>
);
