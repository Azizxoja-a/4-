import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { toast } from "sonner";
import { useTranslation } from "@/hooks/useTranslation";

export default function FavoriteButton({ id, size = 16, className = "" }: { id: string; size?: number; className?: string }) {
  const favorites = useAppStore((s) => s.favorites);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const t = useTranslation();
  const isFav = favorites.includes(id);

  return (
    <motion.button
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.85 }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(id);
        toast(isFav ? t.favorites.removed : t.favorites.added);
      }}
      aria-label="favorite"
      className={`p-1.5 rounded-full bg-background/70 backdrop-blur-sm border border-primary/30 hover:border-primary transition-colors ${className}`}
    >
      <Heart
        style={{ width: size, height: size }}
        className={isFav ? "fill-primary text-primary" : "text-muted-foreground"}
      />
    </motion.button>
  );
}
