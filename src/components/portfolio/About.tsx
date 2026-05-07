import { motion } from "framer-motion";
import { Brain, Rocket, Cloud, Code2 } from "lucide-react";
import { Section } from "./Section";

const cards = [
  { icon: Brain, title: "Deep Learning & GenAI", desc: "Designing neural networks and generative AI systems." },
  { icon: Code2, title: "LLMs & RAG", desc: "Building retrieval-augmented pipelines with modern LLMs." },
  { icon: Cloud, title: "Cloud Deployment", desc: "Shipping scalable AI on AWS with MLOps best practices." },
  { icon: Rocket, title: "End-to-End Delivery", desc: "Concept to production — reliable, real-world impact." },
];

export const About = () => (
  <Section
    id="about"
    eyebrow="// about"
    title={<>About <span className="text-gradient">Me</span></>}
    description="I am an AI Engineer passionate about building intelligent systems end-to-end — from training and fine-tuning ML models to deploying them in production at scale. Skilled in LLMs, RAG pipelines, agentic frameworks, automation, and cloud deployment on AWS. I bring both technical depth and adaptability, with a clear goal of growing into a senior AI engineering role leading impactful, cutting-edge projects."
  >
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((c, i) => (
        <motion.div
          key={c.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          whileHover={{ y: -6 }}
          className="glass-card p-6 group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 transition-opacity" />
          <div className="relative">
            <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 glow-primary">
              <c.icon className="w-6 h-6 text-primary-foreground" />
            </div>
            <h3 className="font-semibold text-lg mb-2">{c.title}</h3>
            <p className="text-sm text-muted-foreground">{c.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </Section>
);
