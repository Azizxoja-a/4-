import { Link } from "react-router-dom";
import { useTranslation } from "@/hooks/useTranslation";
import { Flame, Send, MessageCircle, Mail } from "lucide-react";

export default function Footer() {
  const t = useTranslation();

  return (
    <footer className="relative mt-20 bg-gradient-to-b from-background via-background to-card border-t border-primary/20">
      <div className="absolute top-0 left-0 right-0 h-px ember-divider" />
      <div className="absolute -top-px left-1/2 -translate-x-1/2 w-32 h-1 bg-primary/60 blur-md" />

      <div className="site-container px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-14 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2 space-y-4">
          <Link to="/" className="flex items-center gap-2">
            <Flame className="w-6 h-6 text-primary" />
            <span className="font-display text-3xl font-bold italic tracking-tighter text-foreground">
              NOIR<span className="text-primary">.</span>
            </span>
          </Link>
          <p className="text-muted-foreground text-sm max-w-md leading-relaxed">{t.about.desc}</p>
          <div className="flex gap-3 pt-2">
            <a
              href="https://t.me/Zvzvvzzvvzm"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram @Zvzvvzzvvzm"
              className="glass-panel rounded-full p-2 hover:bg-primary/10 hover:text-primary transition-all"
            >
              <Send className="w-4 h-4" />
            </a>
            <a
              href="/chat"
              className="glass-panel rounded-full p-2 hover:bg-primary/10 hover:text-primary transition-all"
              aria-label="Chat"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href="mailto:hello@noir.app"
              className="glass-panel rounded-full p-2 hover:bg-primary/10 hover:text-primary transition-all"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold tracking-widest uppercase text-primary">Каталог</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link to="/movies" className="hover:text-foreground transition-colors">{t.nav.movies}</Link>
            <Link to="/anime" className="hover:text-foreground transition-colors">{t.nav.anime}</Link>
            <Link to="/cartoons" className="hover:text-foreground transition-colors">{t.nav.cartoons}</Link>
            <Link to="/top" className="hover:text-foreground transition-colors">{t.home.topRated}</Link>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold tracking-widest uppercase text-primary">Info</h4>
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            <Link to="/about" className="hover:text-foreground transition-colors">{t.nav.about}</Link>
            <Link to="/premium" className="hover:text-foreground transition-colors">{t.nav.premium}</Link>
            <Link to="/chat" className="hover:text-foreground transition-colors">{t.nav.chat}</Link>
            <span className="hover:text-foreground transition-colors cursor-pointer">{t.footer.terms}</span>
            <span className="hover:text-foreground transition-colors cursor-pointer">{t.footer.privacy}</span>
          </div>
        </div>
      </div>

      <div className="site-container border-t border-border px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-[10px] font-bold tracking-widest uppercase text-muted-foreground">
        <span>&copy; 2024 NOIR. {t.footer.rights}</span>
        <span className="text-primary/80">{t.footer.made}</span>
      </div>
    </footer>
  );
}
