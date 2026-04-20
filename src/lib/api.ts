import { useQuery } from "@tanstack/react-query";
import type { MediaItem } from "@/lib/data";

// MockAPI base — admin panel writes to the same `movies` endpoint.
export const MOCKAPI_BASE = "https://694a84a526e870772065c1e3.mockapi.io";
export const MOCKAPI_ENDPOINT = ":projects";
export const MOCKAPI_URL = `${MOCKAPI_BASE}/${MOCKAPI_ENDPOINT}`;

// Raw shape that comes from mockapi (admin can use simple flat fields).
// We accept both flat strings and full multi-lang objects.
export interface RawApiItem {
  id: string;
  title?: string | { ru?: string; en?: string; uz?: string };
  name?: string; // fallback
  type?: "movie" | "anime" | "cartoon" | string;
  category?: string; // fallback for type
  genre?: string | string[];
  genres?: string | string[];
  year?: number | string;
  rating?: number | string;
  image?: string;
  poster?: string;
  cover?: string;
  backdrop?: string;
  voiceover?: string | string[];
  description?: string | { ru?: string; en?: string; uz?: string };
  about?: string;
  featured?: boolean;
  watchUrl?: string;
  url?: string;
  link?: string;
}

const toArray = (v: unknown): string[] => {
  if (!v) return [];
  if (Array.isArray(v)) return v.map(String);
  return String(v)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
};

const toLangObj = (v: unknown): { ru: string; en: string; uz: string } => {
  if (!v) return { ru: "", en: "", uz: "" };
  if (typeof v === "string") return { ru: v, en: v, uz: v };
  const o = v as { ru?: string; en?: string; uz?: string };
  const fallback = o.ru || o.en || o.uz || "";
  return { ru: o.ru || fallback, en: o.en || fallback, uz: o.uz || fallback };
};

const normalizeType = (raw: RawApiItem): MediaItem["type"] => {
  const t = (raw.type || raw.category || "movie").toString().toLowerCase();
  if (t.startsWith("anim") && !t.startsWith("anime")) return "cartoon"; // animation
  if (t === "anime") return "anime";
  if (t === "cartoon" || t === "multfilm" || t === "мультфильм" || t === "мульт") return "cartoon";
  return "movie";
};

export const normalizeItem = (raw: RawApiItem): MediaItem => {
  const title = toLangObj(raw.title || raw.name);
  const description = toLangObj(raw.description || raw.about);
  const image =
    raw.image ||
    raw.poster ||
    raw.cover ||
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&h=900&fit=crop";

  return {
    id: `api-${raw.id}`,
    title,
    description,
    type: normalizeType(raw),
    genre: toArray(raw.genre || raw.genres),
    year: Number(raw.year) || new Date().getFullYear(),
    rating: Number(raw.rating) || 0,
    image,
    backdrop: raw.backdrop,
    voiceover: toArray(raw.voiceover).length ? toArray(raw.voiceover) : ["ru"],
    featured: Boolean(raw.featured),
    watchUrl: raw.watchUrl || raw.url || raw.link || undefined,
  };
};

export const fetchApiMedia = async (): Promise<MediaItem[]> => {
  try {
    const res = await fetch(MOCKAPI_URL);
    if (!res.ok) return [];
    const data: RawApiItem[] = await res.json();
    if (!Array.isArray(data)) return [];
    return data.map(normalizeItem);
  } catch (e) {
    console.warn("MockAPI fetch failed", e);
    return [];
  }
};

export const useApiMedia = () =>
  useQuery({
    queryKey: ["api-media"],
    queryFn: fetchApiMedia,
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
