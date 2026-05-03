import { Logo } from "./Logo";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const cols = [
  { title: "Haqqımızda", links: ["Şirkət", "Karyera", "Mətbuat", "Bloq"] },
  { title: "Kateqoriyalar", links: ["Meyvə & Tərəvəz", "Ət & Balıq", "Süd Məhsulları", "Elektronika"] },
  { title: "Müştəri Xidmətləri", links: ["Əlaqə", "Çatdırılma", "Geri Qaytarma", "FAQ"] },
  { title: "Tərəfdaşlıq", links: ["Satıcı ol", "Korporativ", "Affiliate", "API"] },
];

export const Footer = () => (
  <footer className="mt-20 bg-foreground text-background pt-16 pb-8">
    <div className="container mx-auto px-4">
      <div className="grid lg:grid-cols-6 gap-10">
        <div className="lg:col-span-2">
          <div className="bg-background rounded-2xl p-3 inline-block mb-4">
            <Logo />
          </div>
          <p className="text-sm text-background/70 mb-5 max-w-sm">Azərbaycanın ən sürətli və etibarlı onlayn hipermarketi. Təzə məhsullar qapınızda.</p>
          <div className="flex gap-3 mb-6">
            {[Facebook, Instagram, Twitter, Youtube].map((I, i) => (
              <a key={i} href="#" className="w-10 h-10 rounded-xl bg-background/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-smooth"><I className="w-4 h-4" /></a>
            ))}
          </div>
          <div className="flex gap-3">
            <a href="#" className="px-4 py-2 rounded-xl bg-background/10 hover:bg-background/20 transition-smooth text-xs">
              <div className="text-[10px] opacity-70">Endir:</div>
              <div className="font-bold">App Store</div>
            </a>
            <a href="#" className="px-4 py-2 rounded-xl bg-background/10 hover:bg-background/20 transition-smooth text-xs">
              <div className="text-[10px] opacity-70">Endir:</div>
              <div className="font-bold">Google Play</div>
            </a>
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h5 className="font-display font-bold mb-4">{c.title}</h5>
            <ul className="space-y-2">
              {c.links.map((l) => (
                <li key={l}><a href="#" className="text-sm text-background/70 hover:text-accent transition-smooth">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-background/10 mt-12 pt-6 flex flex-wrap gap-3 justify-between text-xs text-background/60">
        <span>© 2025 Miki Market. Bütün hüquqlar qorunur.</span>
        <div className="flex gap-5">
          <a href="#" className="hover:text-accent">Məxfilik</a>
          <a href="#" className="hover:text-accent">Şərtlər</a>
          <a href="#" className="hover:text-accent">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);
