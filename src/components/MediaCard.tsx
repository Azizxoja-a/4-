import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { MediaItem } from "@/lib/data";
import { useAppStore } from "@/lib/store";
import { Star } from "lucide-react";
import StarRating from "./StarRating";
import FavoriteButton from "./FavoriteButton";

export default function MediaCard({ item, index = 0 }: { item: MediaItem; index?: number }) {
  const lang = useAppStore((s) => s.lang);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -4 }}
    >
      <Link to={`/watch/${item.id}`} className="group cursor-pointer block">
        <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-card border border-border group-hover:border-primary/40 transition-all duration-500 group-hover:shadow-[0_10px_40px_-10px_hsl(var(--primary)/0.5)]">
          <img
            src={item.image}
            alt={item.title[lang]}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            loading="lazy"
          />

          {/* Permanent gradient bottom for title legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

          {/* Top rating badge */}
          <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded-sm bg-background/80 backdrop-blur-sm border border-primary/40">
            <Star className="w-3 h-3 text-primary fill-primary" />
            <span className="text-[10px] font-bold text-primary">{item.rating.toFixed(1)}</span>
          </div>

          {/* Type tag + favorite */}
          <div className="absolute top-2 right-2 flex items-center gap-1.5">
            <FavoriteButton id={item.id} size={12} />
            <div className="px-2 py-0.5 rounded-sm bg-primary/20 backdrop-blur-sm border border-primary/40">
              <span className="text-[9px] font-bold uppercase tracking-widest text-primary">{item.type}</span>
            </div>
          </div>

          {/* Bottom info */}
          <div className="absolute bottom-0 left-0 right-0 p-3 space-y-1">
            <h3 className="text-sm font-display italic font-semibold text-foreground line-clamp-1">{item.title[lang]}</h3>
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground">{item.year}</span>
              <div onClick={(e) => e.preventDefault()}>
                <StarRating id={item.id} size={11} />
              </div>
            </div>
          </div>

          {/* Hover overlay */}
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      </Link>
    </motion.div>
  );
}
