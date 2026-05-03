import { Leaf, ShoppingBasket } from "lucide-react";

export const Logo = () => (
  <div className="flex items-center gap-2">
    <div className="relative w-10 h-10 rounded-2xl gradient-green flex items-center justify-center shadow-card">
      <ShoppingBasket className="w-5 h-5 text-primary-foreground" />
      <Leaf className="w-3.5 h-3.5 text-accent absolute -top-1 -right-1 rotate-12" />
    </div>
    <div className="flex flex-col leading-none">
      <span className="font-display font-extrabold text-xl text-foreground tracking-tight">Miki<span className="text-primary">Market</span></span>
      <span className="text-[10px] text-muted-foreground font-medium tracking-widest uppercase">Təzə · Sürətli</span>
    </div>
  </div>
);
