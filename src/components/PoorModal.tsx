import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";
import { Coins, X } from "lucide-react";

export default function PoorModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const t = useTranslation();

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ scale: 0.85, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 18, stiffness: 220 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-md w-full bg-card border border-primary/40 rounded-lg overflow-hidden ember-glow"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/10 pointer-events-none" />

            <button
              onClick={onClose}
              className="absolute top-3 right-3 p-1.5 rounded-full hover:bg-muted transition-colors z-10"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>

            <div className="relative p-8 text-center space-y-5">
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 border border-primary/30"
              >
                <Coins className="w-10 h-10 text-primary" />
              </motion.div>

              <h2 className="font-display text-3xl italic tracking-tighter text-foreground">
                {t.poor.title}
              </h2>

              <p className="text-muted-foreground text-sm leading-relaxed">{t.poor.desc}</p>

              <p className="text-xs italic text-primary/80">{t.poor.consolation}</p>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onClose}
                className="w-full py-3 bg-gradient-to-r from-primary to-primary-glow text-primary-foreground font-bold uppercase tracking-widest text-xs rounded-sm hover:opacity-90 transition-opacity"
              >
                {t.poor.action}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
