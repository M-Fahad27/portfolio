import { useEffect } from "react";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Timeline } from "@/components/portfolio/Timeline";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

const Index = () => {
  useEffect(() => {
    document.title = "Muhammad Fahad — AI Engineer | ML, GenAI, LLMs & RAG";
    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta(
      "description",
      "Muhammad Fahad — AI Engineer specializing in Machine Learning, Generative AI, LLMs, RAG systems, Deep Learning, and Cloud Deployment."
    );

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", window.location.origin + "/");

    const ld = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: "Muhammad Fahad",
      jobTitle: "AI Engineer",
      email: "mailto:mfahad2405@gmail.com",
      url: "https://www.fahadAI.site",
      telephone: "+923495326867",
      address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
      sameAs: ["https://www.linkedin.com/in/fahad2703", "https://github.com/M-Fahad27"],
    };
    let script = document.getElementById("ld-person") as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "ld-person";
      document.head.appendChild(script);
    }
    script.text = JSON.stringify(ld);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Timeline />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
