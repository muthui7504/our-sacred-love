import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { motion } from "framer-motion";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// 🔒 Unlock date (visitor local time)
const UNLOCK_DATE = new Date("2026-01-01T00:00:00");

const queryClient = new QueryClient();

const LockedScreen = () => {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = UNLOCK_DATE.getTime() - now;

      if (distance <= 0) {
        setTimeLeft("Almost there 🤍");
        clearInterval(interval);
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((distance / (1000 * 60)) % 60);
      const seconds = Math.floor((distance / 1000) % 60);

      setTimeLeft(
        `${days} days • ${hours} hrs • ${minutes} min • ${seconds} sec`
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center text-center px-6 bg-black text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="max-w-2xl"
      >
        <motion.h1
          animate={{ y: [0, -8, 0], scale: [1, 1.02, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="text-4xl md:text-6xl font-script mb-6"
        >
          Our Everlasting Story with My Beloved Olivia 💖
        </motion.h1>

        <p className="text-lg md:text-xl opacity-80 leading-relaxed">
          This love letter is waiting on God’s perfect timing.
          <br />
          <span className="italic block mt-4">
            When the moment is right, my sweetest Olivia, your heart will open to it 🤍
          </span>
        </p>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-8 text-lg tracking-wide font-light"
        >
          ⏳ {timeLeft}
        </motion.div>

        {/* Bible Passage */}
        <div className="mt-10 text-sm opacity-70 leading-relaxed">
          <p className="italic mb-2">
            “Arise, my dearest Olivia, my beautiful love, and come away.
            See! The winter is past; the rains are over and gone.”
          </p>
          <p className="opacity-60">— Song of Solomon 2:10–11</p>
        </div>

        <p className="mt-8 text-xs opacity-50">
          Waiting with all my love, patience, and faith 🤍
        </p>
      </motion.div>
    </div>
  );
};

const App = () => {
  const now = new Date();
  const isUnlocked = now >= UNLOCK_DATE;

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        {isUnlocked ? (
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        ) : (
          <LockedScreen />
        )}
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
