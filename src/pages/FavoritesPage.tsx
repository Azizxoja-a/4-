import { motion } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";
import { useAppStore } from "@/lib/store";
import MediaCard from "@/components/MediaCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useAllMedia } from "@/hooks/useAllMedia";

export default function FavoritesPage() {
  const t = useTranslation();
  const favorites = useAppStore((s) => s.favorites);
  const { items: all } = useAllMedia();
  const items = all.filter((m) => favorites.includes(m.id));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="site-container pt-24 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-10"
        >
          <Heart className="w-10 h-10 text-primary fill-primary animate-glow" />
          <h1 className="font-display text-4xl md:text-6xl italic tracking-tighter text-foreground">
            {t.favorites.title}
          </h1>
        </motion.div>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 space-y-4"
          >
            <Heart className="w-16 h-16 text-muted-foreground mx-auto" />
            <p className="text-muted-foreground text-lg">{t.favorites.empty}</p>
            <Link
              to="/"
              className="inline-block px-6 py-3 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs rounded-sm hover:opacity-90 transition-opacity"
            >
              {t.home.viewAll}
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {items.map((item, i) => (
              <MediaCard key={item.id} item={item} index={i} />
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
