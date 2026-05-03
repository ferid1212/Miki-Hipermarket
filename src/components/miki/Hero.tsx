import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

const slides = [
  {
    eyebrow: "Təzə · Hər gün",
    title: "Təravət qapınıza qədər çatdırılır",
    subtitle: "Yerli bağlardan birbaşa stolunuza. 2 saat ərzində çatdırılma.",
    cta: "İndi Al",
    bg: "gradient-green",
    accent: "🍅 🥬 🍇",
    pattern: "fruits",
  },
  {
    eyebrow: "Həftəsonu Endirimi",
    title: "Böyük Endirim — 50%-ə qədər",
    subtitle: "Yüzlərlə məhsulda, yalnız bu həftə. Endirim qaçırılmamalıdır!",
    cta: "Endirimləri Gör",
    bg: "gradient-gold",
    accent: "🔥 💛 ⚡",
    pattern: "sale",
  },
  {
    eyebrow: "Yeni Gəlir",
    title: "Bu həftənin yenilikləri",
    subtitle: "Premium marka məhsullar — seçilmiş, təzə və hazır.",
    cta: "Kəşf Et",
    bg: "bg-card",
    accent: "✨ 🌿 🎁",
    pattern: "new",
  },
];

export const Hero = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, []);
  const s = slides[i];

  return (
    <section className="container mx-auto px-4 mt-6">
      <div className={`relative overflow-hidden rounded-3xl ${s.bg} min-h-[420px] md:min-h-[480px] shadow-card transition-all duration-700`}>
        {/* decorative blobs */}
        <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-accent/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-primary/30 blur-3xl" />

        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 grid md:grid-cols-2 items-center gap-8 p-8 md:p-14 min-h-[420px] md:min-h-[480px]"
          >
            <div className={`${s.bg === "bg-card" ? "text-foreground" : "text-primary-foreground"}`}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-background/20 backdrop-blur text-sm font-semibold mb-5">
                <Sparkles className="w-4 h-4" /> {s.eyebrow}
              </div>
              <h1 className="font-display text-4xl md:text-6xl font-extrabold leading-[1.05] mb-5">{s.title}</h1>
              <p className="text-base md:text-lg opacity-90 mb-8 max-w-md">{s.subtitle}</p>
              <button className="group inline-flex items-center gap-2 bg-accent text-accent-foreground hover:bg-accent-glow px-7 py-4 rounded-2xl font-bold shadow-glow transition-smooth">
                {s.cta}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="hidden md:flex items-center justify-center text-9xl"
            >
              <div className="grid grid-cols-3 gap-6 text-7xl">
                {s.accent.split(" ").map((e, k) => (
                  <motion.div key={k} animate={{ rotate: [0, 8, -8, 0] }} transition={{ duration: 5, repeat: Infinity, delay: k * 0.3 }} className="bg-background/20 backdrop-blur rounded-3xl p-6 flex items-center justify-center">
                    {e}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {slides.map((_, k) => (
            <button key={k} onClick={() => setI(k)} className={`h-2 rounded-full transition-all ${k === i ? "bg-background w-10" : "bg-background/50 w-2"}`} />
          ))}
        </div>
      </div>
    </section>
  );
};
