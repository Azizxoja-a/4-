import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "@/hooks/useTranslation";
import { useAppStore } from "@/lib/store";
import { Moon, Sun, Globe, Crown, MessageCircle, Flame, Heart } from "lucide-react";
import { motion } from "framer-motion";
import type { Lang } from "@/lib/i18n";

const langLabels: Record<Lang, string> = { ru: "РУ", en: "EN", uz: "UZ" };

export default function Navbar() {
  const t = useTranslation();
  const { lang, setLang, theme, toggleTheme } = useAppStore();
  const location = useLocation();

  const links = [
    { to: "/movies", label: t.nav.movies },
    { to: "/anime", label: t.nav.anime },
    { to: "/cartoons", label: t.nav.cartoons },
    { to: "/top", label: t.nav.top },
    { to: "/about", label: t.nav.about },
  ];

  const nextLang = (): Lang => {
    const langs: Lang[] = ["ru", "en", "uz"];
    return langs[(langs.indexOf(lang) + 1) % 3];
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-border shadow-[0_2px_30px_-10px_hsl(var(--primary)/0.4)]"
    >
      <div className="site-container px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-3 md:py-4 flex justify-between items-center">
      <div className="flex items-center gap-4 md:gap-10">
        <Link to="/" className="flex items-center gap-2 group">
          <Flame className="w-5 h-5 text-primary group-hover:animate-pulse" />
          <span className="font-display text-2xl md:text-3xl font-bold tracking-tighter italic text-foreground">
            NOIR<span className="text-primary">.</span>
          </span>
        </Link>
        <div className="hidden lg:flex gap-6 text-xs font-semibold tracking-widest uppercase text-muted-foreground">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`relative transition-colors hover:text-foreground py-1 ${
                location.pathname === l.to ? "text-primary" : ""
              }`}
            >
              {l.label}
              {location.pathname === l.to && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full"
                />
              )}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        <Link to="/favorites" className="glass-panel rounded-full p-2 hover:bg-primary/10 hover:text-primary transition-all">
          <Heart className="w-4 h-4" />
        </Link>
        <Link to="/chat" className="glass-panel rounded-full p-2 hover:bg-primary/10 hover:text-primary transition-all">
          <MessageCircle className="w-4 h-4" />
        </Link>

        <Link
          to="/premium"
          className="rounded-full px-3 py-1.5 md:px-4 md:py-2 flex items-center gap-2 bg-gradient-to-r from-primary to-primary-glow text-primary-foreground hover:opacity-90 transition-all shadow-[0_0_20px_-5px_hsl(var(--primary)/0.6)]"
        >
          <Crown className="w-3 h-3 animate-glow" />
          <span className="text-[10px] font-bold tracking-widest uppercase hidden sm:inline">{t.nav.premium}</span>
        </Link>

        <button
          onClick={() => setLang(nextLang())}
          className="glass-panel rounded-full px-3 py-1.5 flex items-center gap-2 hover:bg-primary/10 transition-all"
        >
          <Globe className="w-3 h-3 text-muted-foreground" />
          <span className="text-[10px] font-bold tracking-widest">{langLabels[lang]}</span>
        </button>

        <button
          onClick={toggleTheme}
          className="glass-panel rounded-full p-2 hover:bg-primary/10 transition-all"
        >
          {theme === "dark" ? <Sun className="w-4 h-4 text-primary" /> : <Moon className="w-4 h-4 text-muted-foreground" />}
        </button>
      </div>
      </div>
    </motion.nav>
  );
}
