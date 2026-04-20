import { useAppStore } from "@/lib/store";
import { translations } from "@/lib/i18n";

export const useTranslation = () => {
  const lang = useAppStore((s) => s.lang);
  return translations[lang] as typeof translations["ru"];
};
