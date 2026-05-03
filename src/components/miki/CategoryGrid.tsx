import { categories } from "@/data/products";
import { motion } from "framer-motion";

export const CategoryGrid = () => (
  <section className="container mx-auto px-4 mt-12">
    <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-10 gap-3 md:gap-4">
      {categories.map((c, i) => (
        <motion.a
          key={c.slug}
          href={`#${c.slug}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          whileHover={{ scale: 1.08, y: -4 }}
          className="group flex flex-col items-center gap-2 p-3 rounded-2xl bg-card hover:bg-primary/5 shadow-card hover:shadow-hover transition-smooth"
        >
          <div className="w-14 h-14 rounded-full gradient-soft flex items-center justify-center text-3xl group-hover:gradient-gold transition-smooth">
            {c.emoji}
          </div>
          <span className="text-xs font-semibold text-center text-foreground leading-tight">{c.label}</span>
        </motion.a>
      ))}
    </div>
  </section>
);
