import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import CatalogPage from "./pages/CatalogPage";
import WatchPage from "./pages/WatchPage";
import AboutPage from "./pages/AboutPage";
import PremiumPage from "./pages/PremiumPage";
import ChatPage from "./pages/ChatPage";
import TopRatedPage from "./pages/TopRatedPage";
import FavoritesPage from "./pages/FavoritesPage";
import AdminPage from "./pages/AdminPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/movies" element={<CatalogPage key="movies" />} />
          <Route path="/anime" element={<CatalogPage key="anime" />} />
          <Route path="/cartoons" element={<CatalogPage key="cartoons" />} />
          <Route path="/watch/:id" element={<WatchPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/premium" element={<PremiumPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/top" element={<TopRatedPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
