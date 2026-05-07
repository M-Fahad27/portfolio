import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Download, Mail, FolderOpen, Sparkles, Linkedin, Github } from "lucide-react";
import { NeuralBackground } from "./NeuralBackground";
import { AINeuralLayers } from "./AINeuralLayers";
import heroBg from "@/assets/hero-bg.jpg";
import avatar from "@/assets/avatar.jpg";

const roles = [
  "AI Engineer",
  "Machine Learning Engineer",
  "Generative AI Specialist",
  "LLM & RAG Developer",
];

const useTyping = () => {
  const [text, setText] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    const speed = deleting ? 50 : 90;
    const t = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), 1400);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setRoleIdx((i) => (i + 1) % roles.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, roleIdx]);

  return text;
};

export const Hero = () => {
  const typed = useTyping();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16"
    >
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
      <AINeuralLayers />
      <NeuralBackground />

      {/* Floating ambient orbs */}
      <div
        className="floating-orb"
        style={{
          width: 380,
          height: 380,
          top: "10%",
          left: "-6%",
          background: "hsl(217 91% 60% / 0.35)",
          animationDelay: "0s",
        }}
      />
      <div
        className="floating-orb"
        style={{
          width: 320,
          height: 320,
          bottom: "5%",
          right: "-4%",
          background: "hsl(270 91% 65% / 0.3)",
          animationDelay: "-5s",
        }}
      />
      <div
        className="floating-orb"
        style={{
          width: 220,
          height: 220,
          top: "55%",
          left: "45%",
          background: "hsl(280 85% 60% / 0.22)",
          animationDelay: "-9s",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid lg:grid-cols-[1.4fr_1fr] gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-6 text-xs font-mono">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-muted-foreground">Available for opportunities</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight">
            <span className="block shimmer-text">Muhammad Fahad</span>
            <span className="block mt-6 md:mt-8 text-gradient">
              Building Intelligent,
            </span>
            <span className="block text-gradient">
              Production-Ready AI.
            </span>
          </h1>

          <div className="mt-6 text-xl md:text-2xl font-mono text-muted-foreground min-h-[2em]">
            <span className="text-foreground">&gt; </span>
            <span className="typing-cursor text-gradient font-semibold">{typed}</span>
          </div>

          <p className="mt-6 max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed">
            Specializing in Artificial Intelligence, Machine Learning, Generative AI,
            LLMs, RAG Systems, Deep Learning, and Cloud Deployment.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-primary text-primary-foreground font-semibold glow-primary hover:scale-105 transition-transform"
            >
              <Sparkles className="w-4 h-4" /> Hire Me
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass text-foreground font-semibold hover:bg-primary/10 transition-colors"
            >
              <FolderOpen className="w-4 h-4" /> View Projects
            </a>
            <a
              href="/Muhammad_Fahad_Resume.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass text-foreground font-semibold hover:bg-primary/10 transition-colors"
            >
              <Download className="w-4 h-4" /> Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass text-foreground font-semibold hover:bg-primary/10 transition-colors"
            >
              <Mail className="w-4 h-4" /> Contact Me
            </a>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider hidden sm:inline">
              Find me on
            </span>
            <a
              href="https://www.linkedin.com/in/fahad2703"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn — in/fahad2703"
              className="group relative w-11 h-11 rounded-full glass flex items-center justify-center hover:scale-110 transition-all duration-300"
              style={{ boxShadow: "0 0 0 0 hsl(210 100% 55% / 0)" }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 8px 24px -4px hsl(210 100% 55% / 0.5)")}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 0 0 0 hsl(210 100% 55% / 0)")}
            >
              <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[hsl(210,100%,55%)] to-[hsl(220,90%,40%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Linkedin className="relative w-5 h-5 text-foreground group-hover:text-white transition-colors" />
            </a>
            <a
              href="https://github.com/M-Fahad27"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub — M-Fahad27"
              className="group relative w-11 h-11 rounded-full glass flex items-center justify-center hover:scale-110 transition-all duration-300"
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = "0 8px 24px -4px hsl(270 80% 55% / 0.5)")}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "0 0 0 0 hsl(270 80% 55% / 0)")}
            >
              <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[hsl(270,80%,55%)] to-[hsl(290,70%,40%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <Github className="relative w-5 h-5 text-foreground group-hover:text-white transition-colors" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
            {[
              { v: "10+", l: "AI Projects" },
              { v: "1yr+", l: "Experience" },
              { v: "15+", l: "Technologies" },
            ].map((s) => (
              <div key={s.l} className="glass-card p-4 text-center">
                <div className="text-2xl md:text-3xl font-bold text-gradient">{s.v}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto"
        >
          <div className="absolute -inset-6 bg-gradient-primary blur-3xl opacity-25 rounded-[2rem]" />
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-72 md:w-80 lg:w-[22rem] aspect-[4/5]"
          >
            {/* Static dual-layer glow frame */}
            <div className="absolute -inset-1 rounded-[1.6rem] bg-gradient-to-br from-primary/60 via-secondary/60 to-accent/60 opacity-80 blur-[2px]" />
            <div className="absolute -inset-3 rounded-[1.8rem] bg-gradient-to-tr from-primary/30 to-secondary/30 blur-2xl" />
            <div className="relative w-full h-full rounded-3xl overflow-hidden glass border-2 border-primary/30 shadow-elegant z-10">
              <img
                src={avatar}
                alt="Muhammad Fahad"
                width={768}
                height={960}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-1">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-primary opacity-75 animate-ping" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                  </span>
                  Muhammad Fahad
                </div>
                <div className="text-sm font-semibold text-gradient">AI Engineer</div>
              </div>
            </div>

            {/* Floating tech badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-6 top-12 glass-card px-3 py-2 text-xs font-mono z-20 hidden md:flex items-center gap-2"
              style={{ boxShadow: "0 8px 24px -6px hsl(217 91% 60% / 0.5)" }}
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              LLMs
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-4 top-1/3 glass-card px-3 py-2 text-xs font-mono z-20 hidden md:flex items-center gap-2"
              style={{ boxShadow: "0 8px 24px -6px hsl(270 91% 65% / 0.5)" }}
            >
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              RAG
            </motion.div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute -right-6 bottom-16 glass-card px-3 py-2 text-xs font-mono z-20 hidden md:flex items-center gap-2"
              style={{ boxShadow: "0 8px 24px -6px hsl(280 85% 60% / 0.5)" }}
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              PyTorch
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
};
