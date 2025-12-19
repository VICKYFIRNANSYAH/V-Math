"use client";

import { motion } from "framer-motion";
import { Keyboard } from "lucide-react";
import { useMathKeyboard } from "@/context/MathKeyboardContext";

export default function FloatingKeyboardButton() {
  const { openKeyboard } = useMathKeyboard(); // ✅ BUKAN toggle

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={openKeyboard} // ✅ selalu buka, tidak toggle
      className="
        fixed bottom-6 right-6 z-50
        w-14 h-14 rounded-full
        bg-blue-600 text-white
        shadow-lg flex items-center justify-center
        hover:bg-blue-700
      "
    >
      <Keyboard size={24} />
    </motion.button>
  );
}
