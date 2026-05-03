import { useShop } from "@/context/ShopContext";
import { AnimatePresence, motion } from "framer-motion";
import { Search, TrendingUp, Clock, X } from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { products } from "@/data/products";

const recent = ["Quba alması", "Şollar süd", "Paxlava", "Toyuq əti"];

export const SearchModal = () => {
  const { searchOpen, setSearchOpen, addToCart } = useShop();
  const [q, setQ] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setSearchOpen(true); }
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSearchOpen]);

  const results = useMemo(() => q.trim() ? products.filter(p => p.name.toLowerCase().includes(q.toLowerCase()) || p.brand.toLowerCase().includes(q.toLowerCase())).slice(0, 6) : [], [q]);
  const trending = products.filter(p => p.badge === "Bestseller").slice(0, 4);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-foreground/50 backdrop-blur-md flex items-start justify-center pt-20 px-4" onClick={() => setSearchOpen(false)}>
          <motion.div initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} onClick={e => e.stopPropagation()} className="w-full max-w-2xl bg-background rounded-3xl shadow-2xl overflow-hidden">
            <div className="flex items-center gap-3 p-5 border-b border-border">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Məhsul, marka və ya kateqoriya axtar..." className="flex-1 bg-transparent outline-none text-base placeholder:text-muted-foreground" />
              <button onClick={() => setSearchOpen(false)} className="p-1.5 rounded-lg hover:bg-secondary"><X className="w-4 h-4" /></button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-5">
              {q.trim() === "" ? (
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3"><Clock className="w-3.5 h-3.5" /> Son axtarışlar</div>
                    <div className="flex flex-wrap gap-2">
                      {recent.map(r => (
                        <button key={r} onClick={() => setQ(r)} className="px-3 py-1.5 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground text-sm transition-smooth">{r}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3"><TrendingUp className="w-3.5 h-3.5" /> Trend məhsullar</div>
                    <div className="grid grid-cols-2 gap-2">
                      {trending.map(p => (
                        <button key={p.id} onClick={() => { addToCart(p); setSearchOpen(false); }} className="flex items-center gap-3 p-2 rounded-xl hover:bg-secondary transition-smooth text-left">
                          <img src={p.image} className="w-12 h-12 rounded-lg object-cover" alt={p.name} />
                          <div className="min-w-0">
                            <p className="font-semibold text-sm truncate">{p.name}</p>
                            <p className="text-xs text-primary font-bold">{p.price.toFixed(2)} ₼</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : results.length === 0 ? (
                <p className="text-center text-muted-foreground py-10">"{q}" üçün heç nə tapılmadı</p>
              ) : (
                <div className="space-y-2">
                  {results.map(p => (
                    <button key={p.id} onClick={() => { addToCart(p); setSearchOpen(false); }} className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-secondary transition-smooth text-left">
                      <img src={p.image} className="w-14 h-14 rounded-lg object-cover" alt={p.name} />
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] uppercase text-muted-foreground font-semibold">{p.brand}</p>
                        <p className="font-semibold text-sm truncate">{p.name}</p>
                      </div>
                      <span className="font-display font-extrabold text-primary">{p.price.toFixed(2)} ₼</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
