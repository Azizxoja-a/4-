import { useMemo } from "react";
import { allMedia, type MediaItem } from "@/lib/data";
import { useApiMedia } from "@/lib/api";

/**
 * Combined media: static built-in catalog + items added through the admin panel via mockapi.io.
 * Admin-added items appear FIRST so newly added content is immediately visible.
 */
export const useAllMedia = () => {
  const { data: apiItems = [], isLoading, refetch } = useApiMedia();
  const items = useMemo<MediaItem[]>(() => [...apiItems, ...allMedia], [apiItems]);
  return { items, isLoading, refetch, apiItems };
};

export const useMediaById = (id?: string) => {
  const { items } = useAllMedia();
  return items.find((m) => m.id === id);
};
