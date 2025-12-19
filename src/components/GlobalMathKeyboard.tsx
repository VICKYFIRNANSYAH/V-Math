"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMathKeyboard } from "@/context/MathKeyboardContext";

const keys = [
  ["7", "8", "9", "+", "-"],
  ["4", "5", "6", "*", "/"],
  ["1", "2", "3", "^", "()"],
  ["0", ".", "x", "pi", "e"],
  ["sin(", "cos(", "tan(", "ln(", "sqrt("],
];

export default function GlobalMathKeyboard() {
  const { open, close, activeInput } = useMathKeyboard();

  const insert = (text: string) => {
    if (!activeInput) return;

    const start = activeInput.selectionStart ?? activeInput.value.length;
    const end = activeInput.selectionEnd ?? activeInput.value.length;

    activeInput.value =
      activeInput.value.slice(0, start) + text + activeInput.value.slice(end);

    const cursor = start + text.length;
    activeInput.setSelectionRange(cursor, cursor);
    activeInput.focus();

    activeInput.dispatchEvent(new Event("input", { bubbles: true }));
  };

  const backspace = () => {
    if (!activeInput) return;

    const start = activeInput.selectionStart ?? activeInput.value.length;
    const end = activeInput.selectionEnd ?? activeInput.value.length;

    if (start === 0 && end === 0) return;

    activeInput.value =
      activeInput.value.slice(0, start - 1) + activeInput.value.slice(end);

    const cursor = Math.max(start - 1, 0);
    activeInput.setSelectionRange(cursor, cursor);
    activeInput.focus();

    activeInput.dispatchEvent(new Event("input", { bubbles: true }));
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Keyboard */}
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="
              fixed bottom-0 left-0 right-0 z-50
              bg-white border-t rounded-t-xl p-4
            "
          >
            <div className="max-w-3xl mx-auto space-y-2">
              {keys.map((row, i) => (
                <div key={i} className="grid grid-cols-5 gap-2">
                  {row.map((k) => (
                    <button
                      key={k}
                      onMouseDown={(e) => e.preventDefault()} // ⬅️ penting!
                      onClick={() => {
                        if (k === "()") {
                          insert("()");
                          // cursor di dalam kurung
                          setTimeout(() => {
                            if (!activeInput) return;
                            const pos = activeInput.selectionStart ?? 1;
                            activeInput.setSelectionRange(pos - 1, pos - 1);
                          });
                        } else {
                          insert(k);
                        }
                      }}
                      className="py-2 rounded bg-gray-100 hover:bg-gray-200"
                    >
                      {k}
                    </button>
                  ))}
                </div>
              ))}

              <div className="flex gap-2">
                <button
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={backspace}
                  className="flex-1 py-2 rounded bg-yellow-100"
                >
                  ⌫
                </button>
                <button
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={close}
                  className="flex-1 py-2 rounded bg-blue-600 text-white"
                >
                  Tutup
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
