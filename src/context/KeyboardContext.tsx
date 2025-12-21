"use client";

import { createContext, useContext, useState } from "react";

type KeyboardTarget = {
  get: () => string;
  set: (v: string) => void;
};

type KeyboardContextType = {
  open: boolean;
  toggle: () => void;
  openKeyboard: () => void;
  closeKeyboard: () => void;

  setTarget: (t: KeyboardTarget) => void;
  insertText: (text: string) => void;
};

const KeyboardContext = createContext<KeyboardContextType | null>(null);

export function KeyboardProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [target, setTarget] = useState<KeyboardTarget | null>(null);

  const insertText = (text: string) => {
    if (!target) return;

    const current = target.get();

    // auto function ()
    if (text.endsWith("()")) {
      target.set(current + text.slice(0, -1) + ")");
    } else {
      target.set(current + text);
    }
  };

  return (
    <KeyboardContext.Provider
      value={{
        open,
        toggle: () => setOpen((v) => !v),
        openKeyboard: () => setOpen(true),
        closeKeyboard: () => setOpen(false),

        setTarget,
        insertText,
      }}
    >
      {children}
    </KeyboardContext.Provider>
  );
}

export function useKeyboard() {
  const ctx = useContext(KeyboardContext);
  if (!ctx) throw new Error("useKeyboard must be used inside KeyboardProvider");
  return ctx;
}
