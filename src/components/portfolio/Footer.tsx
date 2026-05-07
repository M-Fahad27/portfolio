import { Sparkles, Linkedin, Github } from "lucide-react";

export const Footer = () => (
  <footer className="border-t border-border/50 py-8 px-6">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
      <div className="flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-primary" />
        <span className="text-gradient font-semibold">Muhammad Fahad</span>
        <span>— AI Engineer</span>
      </div>

      <div className="flex items-center gap-3">
        <a
          href="https://www.linkedin.com/in/fahad2703"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="group relative w-9 h-9 rounded-full glass flex items-center justify-center hover:scale-110 transition-all duration-300"
        >
          <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[hsl(210,100%,55%)] to-[hsl(220,90%,40%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <Linkedin className="relative w-4 h-4 text-foreground group-hover:text-white transition-colors" />
        </a>
        <a
          href="https://github.com/M-Fahad27"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="group relative w-9 h-9 rounded-full glass flex items-center justify-center hover:scale-110 transition-all duration-300"
        >
          <span className="absolute inset-0 rounded-full bg-gradient-to-br from-[hsl(270,80%,55%)] to-[hsl(290,70%,40%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <Github className="relative w-4 h-4 text-foreground group-hover:text-white transition-colors" />
        </a>
      </div>

      <div className="font-mono text-xs">© {new Date().getFullYear()} — Built with intent.</div>
    </div>
  </footer>
);
