"use client";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export const AnimatedTestimonials = ({ certificates, autoplay = true }) => {
  const [active, setActive] = useState(0);

  const handleNext = () => {
    setActive((prev) => (prev + 1) % certificates.length);
  };

  const handlePrev = () => {
    setActive((prev) => (prev - 1 + certificates.length) % certificates.length);
  };

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(handleNext, 4000);
    return () => clearInterval(interval);
  }, [autoplay]);

  return (
    <div className="w-full flex flex-col items-center justify-center py-16">
      <div className="relative w-full max-w-4xl aspect-[16/9] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.img
            key={certificates[active].src}
            src={certificates[active].src}
            alt={`Certificate ${active + 1}`}
            draggable={false}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="h-full w-full object-contain rounded-2xl shadow-2xl"
          />
        </AnimatePresence>

        {/* Left Button */}
        <button
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 p-2 rounded-full transition"
        >
          <IconArrowLeft className="h-6 w-6 text-white" />
        </button>

        {/* Right Button */}
        <button
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 p-2 rounded-full transition"
        >
          <IconArrowRight className="h-6 w-6 text-white" />
        </button>
      </div>

      {/* Small Dots */}
      <div className="flex gap-2 mt-6">
        {certificates.map((_, i) => (
          <span
            key={i}
            className={`h-2 w-2 rounded-full ${
              i === active ? "bg-orange-400" : "bg-gray-400/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
