import { Star } from "lucide-react";
import { useState } from "react";
import { useAppStore } from "@/lib/store";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useTranslation } from "@/hooks/useTranslation";

export default function StarRating({ id, size = 16, showLabel = false }: { id: string; size?: number; showLabel?: boolean }) {
  const userRating = useAppStore((s) => s.ratings[id] ?? 0);
  const rate = useAppStore((s) => s.rate);
  const t = useTranslation();
  const [hover, setHover] = useState(0);

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => {
          const active = n <= (hover || userRating);
          return (
            <motion.button
              key={n}
              whileHover={{ scale: 1.25 }}
              whileTap={{ scale: 0.85 }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                rate(id, n);
                toast(`${t.rating.rated}: ${n}/5 ⭐`);
              }}
              onMouseEnter={() => setHover(n)}
              aria-label={`${n} stars`}
              className="transition-colors"
            >
              <Star
                style={{ width: size, height: size }}
                className={active ? "fill-primary text-primary drop-shadow-[0_0_4px_hsl(var(--primary))]" : "text-muted-foreground"}
              />
            </motion.button>
          );
        })}
      </div>
      {showLabel && userRating > 0 && (
        <span className="text-xs text-primary font-bold">{userRating}/5</span>
      )}
    </div>
  );
}

