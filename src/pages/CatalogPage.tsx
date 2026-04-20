import { useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";
import { genresForType, type MediaItem } from "@/lib/data";
import MediaCard from "@/components/MediaCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAllMedia } from "@/hooks/useAllMedia";

export default function CatalogPage() {
  const location = useLocation();
  const type = location.pathname.replace("/", "");
  const mediaType = (type === "anime" ? "anime" : type === "cartoons" ? "cartoon" : "movie") as MediaItem["type"];
  const t = useTranslation();

  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  const { items: all } = useAllMedia();
  const byType = all.filter((m) => m.type === mediaType);
  const genres = genresForType(mediaType);
  const items = selectedGenre ? byType.filter((m) => m.genre.includes(selectedGenre)) : byType;

  const title = type === "anime" ? t.nav.anime : type === "cartoons" ? t.nav.cartoons : t.nav.movies;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="site-container pt-24 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pb-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-4xl md:text-6xl italic tracking-tighter mb-8 text-foreground"
        >
          {title}
        </motion.h1>

        {/* Genre Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          <button
            onClick={() => setSelectedGenre(null)}
            className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-widest transition-all ${
              !selectedGenre ? "bg-primary text-primary-foreground" : "glass-panel text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            {t.home.viewAll}
          </button>
          {genres.map((g) => (
            <motion.button
              key={g}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedGenre(g)}
              className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-widest transition-all ${
                selectedGenre === g ? "bg-primary text-primary-foreground" : "glass-panel text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {(t.genres as Record<string, string>)[g] ?? g}
            </motion.button>
          ))}
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {items.map((item, i) => (
            <MediaCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {items.length === 0 && (
          <p className="text-muted-foreground text-center py-20">{t.home.viewAll}</p>
        )}
      </div>

      <Footer />
    </div>
  );
}
