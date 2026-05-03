import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";

export const FreshArrivals = () => {
  const fresh = products.filter(p => p.badge === "Yeni" || p.id > 24);
  return (
    <section className="container mx-auto px-4 mt-16">
      <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-1 animated-underline">Bu Həftə Yenilər</h2>
      <p className="text-sm text-muted-foreground mt-3 mb-6">Təzə gələnlərə ilk siz baxın</p>
      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory -mx-4 px-4">
        {fresh.map((p) => (
          <div key={p.id} className="snap-start shrink-0 w-60 sm:w-72">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
};
