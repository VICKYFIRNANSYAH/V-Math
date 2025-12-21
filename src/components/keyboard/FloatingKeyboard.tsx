"use client";

import { Calculator } from "lucide-react";
import { useKeyboard } from "@/context/KeyboardContext";

export default function FloatingKeyboard() {
  const { toggle } = useKeyboard();

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 right-6 z-50
                 rounded-full bg-blue-600 p-4 text-white shadow-lg"
    >
      <Calculator size={22} />
    </button>
  );
}
