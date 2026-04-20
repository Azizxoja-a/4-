import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";
import { useAppStore } from "@/lib/store";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StarRating from "@/components/StarRating";
import FavoriteButton from "@/components/FavoriteButton";
import { Star, Play, ArrowLeft, Globe } from "lucide-react";
import { useMediaById } from "@/hooks/useAllMedia";

export default function WatchPage() {
  const { id } = useParams<{ id: string }>();
  const t = useTranslation();
  const lang = useAppStore((s) => s.lang);
  const item = useMediaById(id);

  if (!item) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="site-container pt-20">
        {/* Hero Banner */}
        <div className="relative h-[60vh] overflow-hidden">
          <div className="absolute inset-0 cinema-gradient z-10" />
          <div className="absolute inset-0 cinema-gradient-right z-10" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent z-10" />
          <img src={item.image} alt="" className="w-full h-full object-cover scale-110 blur-sm opacity-60" />
        </div>

        <div className="relative -mt-48 z-20 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row gap-8"
          >
            {/* Poster */}
            <div className="w-48 md:w-64 shrink-0">
              <img src={item.image} alt={item.title[lang]} className="w-full rounded-lg shadow-2xl border border-primary/20 ember-glow" />
            </div>

            {/* Info */}
            <div className="flex-1 space-y-4">
              <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary text-xs uppercase tracking-widest transition-colors">
                <ArrowLeft className="w-3 h-3" />
                Back
              </Link>

              <h1 className="font-display text-4xl md:text-5xl font-bold italic tracking-tighter text-foreground">
                {item.title[lang]}
              </h1>

              <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-primary fill-primary" />
                  <span className="font-bold text-primary">{item.rating}</span>
                </span>
                <span>{item.year}</span>
                <span className="uppercase text-[10px] font-bold tracking-widest px-2 py-0.5 bg-primary/15 border border-primary/40 text-primary rounded">
                  {item.type}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {item.genre.map((g) => (
                  <span key={g} className="px-3 py-1 glass-panel text-[10px] font-bold tracking-widest uppercase rounded text-muted-foreground">
                    {(t.genres as Record<string, string>)[g] ?? g}
                  </span>
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed max-w-xl">{item.description[lang]}</p>

              {/* Voiceover */}
              <div className="flex items-center gap-2 flex-wrap">
                <Globe className="w-4 h-4 text-primary" />
                <span className="text-xs text-muted-foreground">{t.voiceover}:</span>
                {item.voiceover.map((v) => (
                  <span key={v} className="px-2 py-0.5 glass-panel text-[10px] font-bold tracking-widest uppercase rounded text-foreground border border-primary/20">
                    {v}
                  </span>
                ))}
              </div>

              {/* User rating */}
              <div className="flex items-center gap-3 pt-2">
                <span className="text-xs text-muted-foreground uppercase tracking-widest">{t.rating.yourRating}:</span>
                <StarRating id={item.id} size={20} showLabel />
              </div>

              <div className="flex items-center gap-3 mt-4">
                <motion.a
                  href={
                    item.watchUrl ||
                    `https://www.google.com/search?q=${encodeURIComponent(
                      `${item.title.en || item.title.ru} ${item.year} ${item.type} watch online free`
                    )}`
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-primary to-primary-glow text-primary-foreground font-bold uppercase tracking-widest text-xs rounded-sm hover:opacity-90 transition-opacity shadow-[0_10px_30px_-10px_hsl(var(--primary)/0.6)]"
                >
                  <Play className="w-4 h-4" />
                  {t.hero.watch}
                </motion.a>
                <FavoriteButton id={item.id} size={20} className="!p-3" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
