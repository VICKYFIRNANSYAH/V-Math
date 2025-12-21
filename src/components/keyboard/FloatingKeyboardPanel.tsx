"use client";

import { useKeyboard } from "@/context/KeyboardContext";
import KeyboardPanel from "./KeyboardPanel";

export default function FloatingKeyboardPanel() {
  const { open } = useKeyboard();

  if (!open) return null;

  return (
    <div
      className="
        fixed bottom-24 right-6
        z-[99999]
        pointer-events-auto
      "
    >
      <KeyboardPanel />
    </div>
  );
}
