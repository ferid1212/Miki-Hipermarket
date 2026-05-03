import { Truck, Award, Gift } from "lucide-react";

const promos = [
  { icon: Truck, title: "Pulsuz Çatdırılma", desc: "20₼ üzəri sifarişlərdə tam ölkə üzrə", bg: "gradient-green", textLight: true },
  { icon: Award, title: "Sadiqlik Kartı", desc: "Hər alışda xal qazanın və endirim əldə edin", bg: "gradient-gold", textLight: false },
  { icon: Gift, title: "İlk Sifariş 15% Endirim", desc: "Promokod: MIKI15 — yeni müştərilər üçün", bg: "bg-foreground", textLight: true },
];

export const PromoBanners = () => (
  <section className="container mx-auto px-4 mt-16">
    <div className="grid md:grid-cols-3 gap-4">
      {promos.map((p, i) => (
        <div key={i} className={`relative overflow-hidden rounded-3xl p-6 ${p.bg} ${p.textLight ? "text-primary-foreground" : "text-foreground"} shadow-card hover:shadow-hover transition-smooth group`}>
          <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-background/10 group-hover:scale-150 transition-transform duration-700" />
          <p.icon className="w-10 h-10 mb-4 relative" />
          <h3 className="font-display font-extrabold text-xl mb-1 relative">{p.title}</h3>
          <p className="text-sm opacity-90 relative">{p.desc}</p>
        </div>
      ))}
    </div>
  </section>
);
