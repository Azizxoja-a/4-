import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "@/hooks/useTranslation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Send } from "lucide-react";

interface Message {
  id: number;
  user: string;
  text: string;
  time: string;
}

const demoMessages: Message[] = [
  { id: 1, user: "Алексей", text: "Кто смотрел новое аниме Клинок Вечности?", time: "12:30" },
  { id: 2, user: "Dilnoza", text: "Ha, juda zo'r anime!", time: "12:32" },
  { id: 3, user: "John", text: "Best anime this season for sure!", time: "12:35" },
];

export default function ChatPage() {
  const t = useTranslation();
  const [messages, setMessages] = useState<Message[]>(demoMessages);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), user: "You", text: input.trim(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) },
    ]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 pt-24 px-4 md:px-12 pb-4 flex flex-col max-w-3xl mx-auto w-full">
        <h1 className="font-display text-3xl italic tracking-tighter mb-6 text-foreground">{t.nav.chat}</h1>

        <div className="flex-1 glass-panel rounded-lg p-4 overflow-y-auto space-y-3 mb-4 max-h-[60vh]">
          {messages.map((msg, i) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground shrink-0">
                {msg.user[0]}
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xs font-bold text-foreground">{msg.user}</span>
                  <span className="text-[10px] text-muted-foreground">{msg.time}</span>
                </div>
                <p className="text-sm text-muted-foreground">{msg.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="..."
            className="flex-1 px-4 py-3 glass-panel rounded-sm text-sm bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={send}
            className="px-4 py-3 bg-primary text-primary-foreground rounded-sm"
          >
            <Send className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
      <Footer />
    </div>
  );
}
