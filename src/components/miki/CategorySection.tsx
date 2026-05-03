import { useEffect, useState } from "react";
import { categories, products } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { motion, AnimatePresence } from "framer-motion";

export const CategorySection = () => {
  const [active, setActive] = useState<string>(() => {
    if (typeof window === "undefined") return categories[0].slug;
    const h = window.location.hash.replace("#", "");
    return categories.find((c) => c.slug === h)?.slug || categories[0].slug;
  });

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace("#", "");
      const found = categories.find((c) => c.slug === h);
      if (found) {
        setActive(found.slug);
        const el = document.getElementById("category-section");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const current = categories.find((c) => c.slug === active)!;
  const filtered = products.filter((p) => p.category === active);

  return (
    <section id="category-section" className="container mx-auto px-4 mt-16 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl gradient-soft flex items-center justify-center text-3xl">
            {current.emoji}
          </div>
          <div>
            <h2 className="font-display font-extrabold text-2xl md:text-3xl">{current.label}</h2>
            <p className="text-sm text-muted-foreground">{filtered.length} məhsul tapıldı</p>
          </div>
        </div>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide max-w-full">
          {categories.map((c) => (
            <button
              key={c.slug}
              onClick={() => {
                window.location.hash = c.slug;
                setActive(c.slug);
              }}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-smooth flex items-center gap-1.5 ${
                active === c.slug
                  ? "bg-primary text-primary-foreground shadow-hover"
                  : "bg-secondary text-foreground hover:bg-muted"
              }`}
            >
              <span>{c.emoji}</span>
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5"
        >
          {filtered.length === 0 ? (
            <div className="col-span-full text-center py-16 text-muted-foreground">
              Bu kateqoriyada hələ məhsul yoxdur.
            </div>
          ) : (
            filtered.map((p) => <ProductCard key={p.id} product={p} />)
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
};
