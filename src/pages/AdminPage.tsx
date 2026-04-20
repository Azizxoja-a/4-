import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Lock, Plus, Pencil, Trash2, LogOut, RefreshCw, Film, Tv, Clapperboard, Save, X, Flame } from "lucide-react";
import { MOCKAPI_URL, type RawApiItem } from "@/lib/api";

const ADMIN_PASSWORD = "noir2024";
const AUTH_KEY = "noir_admin_auth";

interface FormState {
  title: string;
  type: "movie" | "anime" | "cartoon";
  genre: string;
  year: string;
  rating: string;
  image: string;
  description: string;
  voiceover: string;
  featured: boolean;
  watchUrl: string;
}

const emptyForm: FormState = {
  title: "",
  type: "movie",
  genre: "",
  year: String(new Date().getFullYear()),
  rating: "8.0",
  image: "",
  description: "",
  voiceover: "ru, en",
  featured: false,
  watchUrl: "",
};

const typeIcon = { movie: Film, anime: Tv, cartoon: Clapperboard } as const;

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pwd, setPwd] = useState("");
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const qc = useQueryClient();

  useEffect(() => {
    if (sessionStorage.getItem(AUTH_KEY) === "1") setAuthed(true);
  }, []);

  const { data: items = [], isLoading, refetch } = useQuery<RawApiItem[]>({
    queryKey: ["admin-media"],
    queryFn: async () => {
      const res = await fetch(MOCKAPI_URL);
      if (!res.ok) throw new Error("Fetch failed");
      return res.json();
    },
    enabled: authed,
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pwd === ADMIN_PASSWORD) {
      sessionStorage.setItem(AUTH_KEY, "1");
      setAuthed(true);
      toast.success("Добро пожаловать, админ 🔥");
    } else {
      toast.error("Неверный пароль");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_KEY);
    setAuthed(false);
    setPwd("");
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleEdit = (item: RawApiItem) => {
    const titleStr = typeof item.title === "string" ? item.title : item.title?.ru || item.title?.en || item.name || "";
    const descStr = typeof item.description === "string" ? item.description : item.description?.ru || item.description?.en || "";
    const genreStr = Array.isArray(item.genre) ? item.genre.join(", ") : (item.genre || "");
    const voStr = Array.isArray(item.voiceover) ? item.voiceover.join(", ") : (item.voiceover || "ru");
    const t = (item.type || "movie") as FormState["type"];
    setForm({
      title: titleStr,
      type: ["movie", "anime", "cartoon"].includes(t) ? t : "movie",
      genre: genreStr,
      year: String(item.year || new Date().getFullYear()),
      rating: String(item.rating || "8.0"),
      image: item.image || "",
      description: descStr,
      voiceover: voStr,
      featured: Boolean(item.featured),
      watchUrl: item.watchUrl || item.url || item.link || "",
    });
    setEditingId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return toast.error("Введите название");
    if (!form.image.trim()) return toast.error("Введите URL картинки");

    const payload = {
      title: form.title.trim(),
      type: form.type,
      genre: form.genre.split(",").map((g) => g.trim()).filter(Boolean).join(", "),
      year: Number(form.year) || new Date().getFullYear(),
      rating: Number(form.rating) || 0,
      image: form.image.trim(),
      description: form.description.trim(),
      voiceover: form.voiceover.split(",").map((v) => v.trim()).filter(Boolean).join(", "),
      featured: form.featured,
      watchUrl: form.watchUrl.trim(),
    };

    try {
      const url = editingId ? `${MOCKAPI_URL}/${editingId}` : MOCKAPI_URL;
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      toast.success(editingId ? "Обновлено ✅" : "Добавлено ✅");
      resetForm();
      await refetch();
      qc.invalidateQueries({ queryKey: ["api-media"] });
    } catch (err) {
      toast.error("Ошибка сохранения: " + (err as Error).message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Точно удалить?")) return;
    try {
      const res = await fetch(`${MOCKAPI_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      toast.success("Удалено 🗑️");
      await refetch();
      qc.invalidateQueries({ queryKey: ["api-media"] });
    } catch (err) {
      toast.error("Ошибка удаления: " + (err as Error).message);
    }
  };

  if (!authed) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <motion.form
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          onSubmit={handleLogin}
          className="w-full max-w-sm glass-panel rounded-lg p-8 space-y-6 border border-primary/30"
        >
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-full bg-primary/10 border border-primary/30">
              <Lock className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display text-2xl italic tracking-tight">Admin Panel</h1>
              <p className="text-xs text-muted-foreground tracking-widest uppercase">NOIR. Control</p>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold tracking-widest uppercase text-muted-foreground">Пароль</label>
            <input
              type="password"
              value={pwd}
              onChange={(e) => setPwd(e.target.value)}
              autoFocus
              className="w-full px-4 py-3 bg-background border border-border rounded-sm text-foreground focus:outline-none focus:border-primary transition-colors"
              placeholder="••••••••"
            />
            <p className="text-[10px] text-muted-foreground">Подсказка: <code className="text-primary">noir2024</code></p>
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs rounded-sm hover:opacity-90 transition-opacity"
          >
            Войти
          </button>
        </motion.form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-40 bg-background/90 backdrop-blur-xl border-b border-primary/20 px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Flame className="w-5 h-5 text-primary" />
          <h1 className="font-display text-xl italic tracking-tight">
            NOIR<span className="text-primary">.</span> Admin
          </h1>
          <span className="hidden sm:inline text-[10px] font-bold tracking-widest uppercase text-muted-foreground border-l border-border pl-3 ml-1">
            {items.length} записей
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => refetch()}
            className="glass-panel rounded-full p-2 hover:bg-primary/10 hover:text-primary transition-all"
            aria-label="refresh"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>
          <button
            onClick={handleLogout}
            className="glass-panel rounded-full px-3 py-2 flex items-center gap-2 hover:bg-destructive/10 hover:text-destructive transition-all"
          >
            <LogOut className="w-3 h-3" />
            <span className="text-[10px] font-bold tracking-widest uppercase">Выйти</span>
          </button>
        </div>
      </header>

      <div className="site-container px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 py-8 grid lg:grid-cols-[1fr_1.4fr] gap-8">
        {/* Form */}
        <motion.section
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel rounded-lg p-6 border border-border h-fit lg:sticky lg:top-24"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-lg italic tracking-tight flex items-center gap-2">
              {editingId ? <Pencil className="w-4 h-4 text-primary" /> : <Plus className="w-4 h-4 text-primary" />}
              {editingId ? "Редактировать" : "Добавить видео"}
            </h2>
            {editingId && (
              <button onClick={resetForm} className="text-muted-foreground hover:text-foreground" aria-label="cancel">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Field label="Название">
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Например, Tiger Shadow"
                maxLength={120}
                className="adm-input"
              />
            </Field>

            <Field label="Категория">
              <div className="grid grid-cols-3 gap-2">
                {(["movie", "anime", "cartoon"] as const).map((t) => {
                  const Icon = typeIcon[t];
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setForm({ ...form, type: t })}
                      className={`flex flex-col items-center gap-1 py-3 rounded-sm text-[10px] font-bold uppercase tracking-widest transition-all ${
                        form.type === t
                          ? "bg-primary text-primary-foreground"
                          : "glass-panel text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {t}
                    </button>
                  );
                })}
              </div>
            </Field>

            <Field label="Жанры (через запятую)">
              <input
                value={form.genre}
                onChange={(e) => setForm({ ...form, genre: e.target.value })}
                placeholder="action, drama, horror"
                maxLength={200}
                className="adm-input"
              />
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Год">
                <input
                  type="number"
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
                  className="adm-input"
                />
              </Field>
              <Field label="Рейтинг (0-10)">
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: e.target.value })}
                  className="adm-input"
                />
              </Field>
            </div>

            <Field label="URL картинки (постер)">
              <input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="https://..."
                maxLength={500}
                className="adm-input"
              />
            </Field>

            <Field label="🔗 Ссылка на просмотр (куда перейдёт «Смотреть»)">
              <input
                value={form.watchUrl}
                onChange={(e) => setForm({ ...form, watchUrl: e.target.value })}
                placeholder="https://animego.org/anime/... или https://hdrezka.ag/..."
                maxLength={500}
                className="adm-input"
              />
            </Field>

            <Field label="Описание">
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                maxLength={1000}
                placeholder="Краткое описание сюжета..."
                className="adm-input resize-none"
              />
            </Field>

            <Field label="Озвучки (через запятую)">
              <input
                value={form.voiceover}
                onChange={(e) => setForm({ ...form, voiceover: e.target.value })}
                placeholder="ru, en, uz"
                maxLength={100}
                className="adm-input"
              />
            </Field>

            <label className="flex items-center gap-2 cursor-pointer text-sm">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="accent-primary w-4 h-4"
              />
              <span className="text-muted-foreground">Показывать в «Популярном» на главной</span>
            </label>

            <button
              type="submit"
              className="w-full py-3 bg-primary text-primary-foreground font-bold uppercase tracking-widest text-xs rounded-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              <Save className="w-3 h-3" />
              {editingId ? "Сохранить" : "Добавить"}
            </button>
          </form>
        </motion.section>

        {/* List */}
        <motion.section
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-display text-lg italic tracking-tight">Контент в базе</h2>
            <span className="text-[10px] font-bold tracking-widest uppercase text-muted-foreground">
              MockAPI · /movies
            </span>
          </div>

          {isLoading && <p className="text-muted-foreground text-sm">Загрузка...</p>}
          {!isLoading && items.length === 0 && (
            <div className="text-center py-16 glass-panel rounded-lg border border-dashed border-border">
              <p className="text-muted-foreground">Пока ничего не добавлено. Заполни форму слева 👈</p>
            </div>
          )}

          <AnimatePresence>
            {items.map((item) => {
              const titleStr = typeof item.title === "string" ? item.title : item.title?.ru || item.title?.en || item.name || "(без названия)";
              const t = (item.type || "movie") as keyof typeof typeIcon;
              const Icon = typeIcon[t] || Film;
              const genres = Array.isArray(item.genre) ? item.genre : (item.genre ? [item.genre] : []);
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="glass-panel rounded-lg p-3 border border-border flex gap-3 hover:border-primary/40 transition-colors"
                >
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt=""
                    className="w-16 h-24 object-cover rounded-sm bg-muted"
                    onError={(e) => ((e.target as HTMLImageElement).src = "/placeholder.svg")}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Icon className="w-3 h-3 text-primary shrink-0" />
                      <h3 className="font-bold truncate">{titleStr}</h3>
                      {item.featured && (
                        <span className="text-[9px] px-1.5 py-0.5 bg-primary/20 text-primary rounded-sm font-bold tracking-widest uppercase">★</span>
                      )}
                    </div>
                    <div className="text-[10px] text-muted-foreground tracking-widest uppercase mb-1">
                      {t} · {item.year || "—"} · ⭐ {item.rating || "—"}
                    </div>
                    {genres.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {genres.slice(0, 4).map((g, i) => (
                          <span key={i} className="text-[9px] px-1.5 py-0.5 bg-muted rounded-sm text-muted-foreground">
                            {g}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => handleEdit(item)}
                      className="p-2 rounded-sm hover:bg-primary/10 hover:text-primary transition-colors"
                      aria-label="edit"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 rounded-sm hover:bg-destructive/10 hover:text-destructive transition-colors"
                      aria-label="delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.section>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] font-bold tracking-widest uppercase text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}
