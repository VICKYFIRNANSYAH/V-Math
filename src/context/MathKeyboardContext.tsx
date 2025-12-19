"use client";

import { createContext, useContext, useState } from "react";

type ActiveEl = HTMLInputElement | HTMLTextAreaElement | null;

type ContextType = {
  open: boolean;
  toggle: () => void;
  close: () => void;
  activeInput: ActiveEl;
  setActiveInput: (el: ActiveEl) => void;
  notifyValueChange: (value: string) => void;
};

const MathKeyboardContext = createContext<ContextType | null>(null);

export function MathKeyboardProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [activeInput, setActiveInput] = useState<ActiveEl>(null);
  const [notifyValueChange] = useState<{
    fn?: (v: string) => void;
  }>({});

  return (
    <MathKeyboardContext.Provider
      value={{
        open,
        toggle: () => setOpen((o) => !o),
        close: () => setOpen(false),
        activeInput,
        setActiveInput,
        notifyValueChange: (v) => notifyValueChange.fn?.(v),
      }}
    >
      {children}
    </MathKeyboardContext.Provider>
  );
}

export function useMathKeyboard() {
  const ctx = useContext(MathKeyboardContext);
  if (!ctx) throw new Error("useMathKeyboard must be used in provider");
  return ctx;
}
