import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";

export const FeaturedGrid = () => {
  const featured = products.slice(0, 8);
  return (
    <section className="container mx-auto px-4 mt-16">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="font-display font-extrabold text-2xl md:text-3xl">Ən Populyar Məhsullar</h2>
          <p className="text-sm text-muted-foreground mt-1">Müştərilərimizin ən çox seçdiyi</p>
        </div>
        <a href="#" className="text-sm font-semibold text-primary hover:text-accent transition-smooth">Hamısına bax →</a>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
        {featured.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </section>
  );
};
