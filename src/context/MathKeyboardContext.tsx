"use client";

import { createContext, useContext, useState } from "react";

type BindInput = {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
};

type MathKeyboardContextType = {
  open: boolean;
  openKeyboard: () => void;
  closeKeyboard: () => void;

  insertText: (text: string) => void;
  backspace: () => void;

  bindInput: BindInput | null;
  bind: (b: BindInput) => void;
  unbind: () => void;
};

const MathKeyboardContext = createContext<MathKeyboardContextType | null>(null);

export function MathKeyboardProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [bindInput, setBindInput] = useState<BindInput | null>(null);

  const autoPair = (text: string) => {
    if (text === "(") return "()";
    if (text === "sqrt(") return "sqrt()";
    if (text === "ln(") return "ln()";
    if (text === "sin(") return "sin()";
    if (text === "cos(") return "cos()";
    if (text === "tan(") return "tan()";
    return text;
  };

  const insertText = (text: string) => {
    if (!bindInput) return;
    bindInput.setValue((prev) => prev + autoPair(text));
  };

  const backspace = () => {
    if (!bindInput) return;
    bindInput.setValue((prev) => prev.slice(0, -1));
  };

  return (
    <MathKeyboardContext.Provider
      value={{
        open,
        openKeyboard: () => setOpen(true),
        closeKeyboard: () => setOpen(false),

        insertText,
        backspace,

        bindInput,
        bind: setBindInput,
        unbind: () => setBindInput(null),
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
