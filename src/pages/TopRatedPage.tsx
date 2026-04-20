import { motion } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";
import MediaCard from "@/components/MediaCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Trophy, Flame } from "lucide-react";
import { useAllMedia } from "@/hooks/useAllMedia";

export default function TopRatedPage() {
  const t = useTranslation();
  const { items: all } = useAllMedia();
  const items = [...all].sort((a, b) => b.rating - a.rating).slice(0, 20);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="site-container pt-24 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-3"
        >
          <Trophy className="w-10 h-10 text-primary animate-glow" />
          <h1 className="font-display text-4xl md:text-6xl italic tracking-tighter text-foreground">
            {t.home.topRated}
          </h1>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 text-muted-foreground text-sm mb-10"
        >
          <Flame className="w-4 h-4 text-primary" />
          <span>Самое популярное и высоко оценённое во всех категориях</span>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {items.map((item, i) => (
            <div key={item.id} className="relative">
              {i < 3 && (
                <div className="absolute -top-2 -left-2 z-10 w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center font-display font-bold text-primary-foreground text-sm shadow-[0_4px_15px_-2px_hsl(var(--primary)/0.6)]">
                  {i + 1}
                </div>
              )}
              <MediaCard item={item} index={i} />
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
