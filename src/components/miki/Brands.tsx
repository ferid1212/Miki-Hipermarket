import { brands } from "@/data/products";

export const Brands = () => {
  const list = [...brands, ...brands];
  return (
    <section className="container mx-auto px-4 mt-16">
      <h3 className="text-center text-sm uppercase tracking-widest text-muted-foreground font-semibold mb-6">Etibarlı Markalar</h3>
      <div className="overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex gap-4 marquee w-max">
          {list.map((b, i) => (
            <div key={i} className="shrink-0 px-8 py-5 rounded-2xl bg-card shadow-card font-display font-extrabold text-xl text-muted-foreground hover:text-primary transition-smooth min-w-[180px] text-center">
              {b}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
