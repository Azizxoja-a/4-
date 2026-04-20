import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";
import { useAppStore } from "@/lib/store";
import MediaCard from "@/components/MediaCard";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Play, Info, Crown, Film, Tv, Clapperboard } from "lucide-react";
import { useAllMedia } from "@/hooks/useAllMedia";

export default function Index() {
  const t = useTranslation();
  const lang = useAppStore((s) => s.lang);
  const { items, apiItems } = useAllMedia();

  // Featured: prefer admin-added items, then built-in featured
  const featured = [...apiItems.slice(0, 3), ...items.filter((m) => m.featured)].slice(0, 3);
  const hero = featured[0] ?? items[0];

  const popularByType = (type: "movie" | "anime" | "cartoon") =>
    items.filter((m) => m.type === type).sort((a, b) => b.rating - a.rating).slice(0, 8);

  const popularMovies = popularByType("movie");
  const popularAnime = popularByType("anime");
  const popularCartoons = popularByType("cartoon");

  if (!hero) return null;

  const sections = [
    { title: t.home.popularMovies, items: popularMovies, link: "/movies", icon: Film },
    { title: t.home.popularAnime, items: popularAnime, link: "/anime", icon: Tv },
    { title: t.home.popularCartoons, items: popularCartoons, link: "/cartoons", icon: Clapperboard },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="site-container">
      {/* Hero */}
      <section className="relative h-[85vh] flex flex-col justify-end px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 pb-16 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 cinema-gradient z-10" />
          <div className="absolute inset-0 cinema-gradient-right z-10" />
          <img src={hero.image} alt="" className="w-full h-full object-cover scale-110" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl space-y-6 z-20"
        >
          <span className="inline-block px-3 py-1 glass-panel text-[10px] font-bold tracking-[0.2em] uppercase rounded">
            {t.home.popular}
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter text-foreground">
            {hero.title[lang]}
          </h1>
          <p className="max-w-md text-muted-foreground text-sm leading-relaxed">
            {hero.description[lang]}
          </p>
          <div className="flex items-center gap-3 pt-2">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to={`/watch/${hero.id}`}
                className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs rounded-sm hover:opacity-90 transition-opacity"
              >
                <Play className="w-4 h-4" />
                {t.hero.watch}
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to={`/watch/${hero.id}`}
                className="inline-flex items-center gap-2 px-8 py-3 glass-panel font-bold uppercase tracking-widest text-xs rounded-sm hover:bg-muted transition-colors text-foreground"
              >
                <Info className="w-4 h-4" />
                {t.hero.details}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Featured Row */}
      <section className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-12">
        <div className="flex justify-between items-end mb-6">
          <h2 className="font-display text-2xl italic tracking-tight text-foreground">{t.home.popular}</h2>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {featured.map((item, i) => (
            <MediaCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </section>

      {/* Catalog Sections */}
      {sections.map((section) => (
        <section key={section.link} className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-10">
          <div className="flex justify-between items-end border-b border-border pb-3 mb-6">
            <h2 className="font-display text-xl md:text-2xl italic tracking-tight flex items-center gap-2 text-foreground">
              <section.icon className="w-5 h-5 text-primary" />
              {section.title}
            </h2>
            <Link to={section.link} className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
              {t.home.viewAll}
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
            {section.items.slice(0, 4).map((item, i) => (
              <MediaCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </section>
      ))}

      {/* Premium Banner */}
      <section className="px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="velvet-gradient rounded-lg p-1 border border-border"
        >
          <div className="bg-card/60 backdrop-blur-xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-2">
                <Crown className="w-6 h-6 text-primary" />
                <h3 className="font-display text-3xl md:text-4xl italic tracking-tighter text-foreground">{t.premium.title}</h3>
              </div>
              <p className="text-muted-foreground max-w-md">{t.premium.desc}</p>
              <p className="text-primary font-bold text-lg">{t.premium.price}</p>
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/premium"
                className="px-10 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs rounded-sm hover:opacity-90 transition-opacity"
              >
                {t.premium.subscribe}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>
      </div>

      <Footer />
    </div>
  );
}
