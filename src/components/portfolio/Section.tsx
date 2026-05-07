import { motion } from "framer-motion";
import { ReactNode } from "react";

interface Props {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  children: ReactNode;
}

export const Section = ({ id, eyebrow, title, description, children }: Props) => (
  <section id={id} className="section-padding relative">
    <div className="max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        {eyebrow && false && (
          <div className="inline-flex px-4 py-1 rounded-full glass text-xs font-mono text-primary mb-4">
            {eyebrow}
          </div>
        )}
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">{title}</h2>
        {description && (
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground text-base md:text-lg">
            {description}
          </p>
        )}
      </motion.div>
      {children}
    </div>
  </section>
);
