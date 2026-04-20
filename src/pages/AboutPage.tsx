import { motion } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Film, Tv, Clapperboard, Globe, Heart, Sparkles } from "lucide-react";

export default function AboutPage() {
  const t = useTranslation();
  const stats = [
    { icon: Film, label: t.about.movies500 },
    { icon: Tv, label: t.about.anime300 },
    { icon: Clapperboard, label: t.about.cartoons200 },
    { icon: Globe, label: t.about.languages },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-28 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pb-20 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-6 mb-16"
        >
          <Sparkles className="w-10 h-10 text-primary mx-auto animate-glow" />
          <h1 className="font-display text-5xl md:text-7xl italic tracking-tighter text-foreground">
            {t.about.title}
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
            {t.about.desc}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-20">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.1 }}
              whileHover={{ y: -4, borderColor: "hsl(var(--primary))" }}
              className="glass-panel rounded-lg p-6 flex flex-col items-center gap-3 text-center border border-border hover:border-primary/40 transition-all"
            >
              <s.icon className="w-8 h-8 text-primary" />
              <span className="font-display text-base md:text-lg italic text-foreground">{s.label}</span>
            </motion.div>
          ))}
        </div>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="velvet-gradient rounded-lg p-1 border border-primary/20 mb-12"
        >
          <div className="bg-card/60 backdrop-blur-xl rounded-lg p-8 md:p-12 space-y-4">
            <div className="flex items-center gap-3">
              <Heart className="w-6 h-6 text-primary" />
              <h2 className="font-display text-3xl italic tracking-tighter text-foreground">{t.about.mission}</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed">{t.about.missionDesc}</p>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="font-display text-3xl italic tracking-tighter text-foreground flex items-center gap-3">
            <Sparkles className="w-6 h-6 text-primary" />
            {t.about.recommendations}
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {t.about.recItems.map((rec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel rounded-lg p-5 border-l-2 border-primary"
              >
                <p className="text-foreground text-sm leading-relaxed">{rec}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
      <Footer />
    </div>
  );
}
