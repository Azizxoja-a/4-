import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PoorModal from "@/components/PoorModal";
import { Crown, Check, Sparkles } from "lucide-react";

export default function PremiumPage() {
  const t = useTranslation();
  const [open, setOpen] = useState(false);

  const features = [
    "4K Ultra HD",
    "No Ads",
    "Exclusive Content",
    "Multi-device",
    "Offline Download",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-28 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pb-20 max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-8"
        >
          <div className="relative inline-block">
            <Crown className="w-16 h-16 text-primary mx-auto animate-glow" />
            <Sparkles className="absolute -top-2 -right-2 w-5 h-5 text-primary/70" />
          </div>
          <h1 className="font-display text-5xl md:text-6xl italic tracking-tighter text-foreground">
            {t.premium.title}
          </h1>
          <p className="text-muted-foreground text-lg">{t.premium.desc}</p>

          <div className="velvet-gradient rounded-lg p-1 border border-primary/30 ember-glow">
            <div className="bg-card/70 backdrop-blur-xl rounded-lg p-8 space-y-6">
              <p className="text-primary font-display text-4xl font-bold">{t.premium.price}</p>
              <div className="space-y-3 text-left max-w-xs mx-auto">
                {features.map((f) => (
                  <div key={f} className="flex items-center gap-3 text-foreground">
                    <Check className="w-4 h-4 text-primary" />
                    <span className="text-sm">{f}</span>
                  </div>
                ))}
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setOpen(true)}
                className="w-full py-4 bg-gradient-to-r from-primary to-primary-glow text-primary-foreground font-bold uppercase tracking-widest text-xs rounded-sm hover:opacity-90 transition-opacity shadow-[0_10px_30px_-10px_hsl(var(--primary)/0.6)]"
              >
                {t.premium.buy}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
      <PoorModal open={open} onClose={() => setOpen(false)} />
      <Footer />
    </div>
  );
}
