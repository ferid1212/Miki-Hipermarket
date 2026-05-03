import { Truck, ShieldCheck, CreditCard, RotateCcw } from "lucide-react";

const items = [
  { icon: Truck, title: "Sürətli Çatdırılma", desc: "2 saat ərzində qapınıza" },
  { icon: ShieldCheck, title: "Keyfiyyət Zəmanəti", desc: "Yalnız təzə və orijinal" },
  { icon: CreditCard, title: "Çoxlu Ödəniş", desc: "Kart, nağd və ya hissə-hissə" },
  { icon: RotateCcw, title: "Asan Geri Qaytarma", desc: "14 gün içində problemsiz" },
];

export const USP = () => (
  <section className="container mx-auto px-4 mt-16">
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((it, i) => (
        <div key={i} className="bg-card rounded-3xl p-6 shadow-card hover:shadow-hover transition-smooth group">
          <div className="w-14 h-14 rounded-2xl gradient-soft flex items-center justify-center mb-4 group-hover:gradient-green transition-smooth">
            <it.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-smooth" />
          </div>
          <h4 className="font-display font-extrabold text-lg mb-1">{it.title}</h4>
          <p className="text-sm text-muted-foreground">{it.desc}</p>
        </div>
      ))}
    </div>
  </section>
);
