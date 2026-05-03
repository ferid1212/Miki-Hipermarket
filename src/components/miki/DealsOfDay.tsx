import { useEffect, useState } from "react";
import { products } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { Flame } from "lucide-react";

const useCountdown = () => {
  const [time, setTime] = useState({ h: 0, m: 0, s: 0 });
  useEffect(() => {
    const target = new Date();
    target.setHours(23, 59, 59);
    const t = setInterval(() => {
      const diff = +target - +new Date();
      if (diff <= 0) return;
      setTime({
        h: Math.floor(diff / 3.6e6),
        m: Math.floor((diff / 6e4) % 60),
        s: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  return time;
};

const Cell = ({ v, label }: { v: number; label: string }) => (
  <div className="flex flex-col items-center">
    <div className="bg-foreground text-background font-display font-extrabold text-2xl md:text-3xl rounded-xl px-3 py-2 min-w-[60px] text-center tabular-nums">
      {String(v).padStart(2, "0")}
    </div>
    <span className="text-[10px] text-muted-foreground mt-1 uppercase">{label}</span>
  </div>
);

export const DealsOfDay = () => {
  const { h, m, s } = useCountdown();
  const deals = products.filter((p) => p.discount).slice(0, 8);

  return (
    <section className="container mx-auto px-4 mt-16">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl gradient-gold flex items-center justify-center shadow-glow">
            <Flame className="w-6 h-6 text-accent-foreground" />
          </div>
          <div>
            <h2 className="font-display font-extrabold text-2xl md:text-3xl">Günün Təklifi</h2>
            <p className="text-sm text-muted-foreground">Yalnız bu gün — ən yaxşı qiymətlər</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Cell v={h} label="Saat" />
          <span className="text-2xl font-bold text-muted-foreground">:</span>
          <Cell v={m} label="Dəqiqə" />
          <span className="text-2xl font-bold text-muted-foreground">:</span>
          <Cell v={s} label="Saniyə" />
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4 snap-x snap-mandatory -mx-4 px-4">
        {deals.map((p) => (
          <div key={p.id} className="snap-start shrink-0 w-64 sm:w-72">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
};
