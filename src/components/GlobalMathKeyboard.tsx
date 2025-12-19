"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useMathKeyboard } from "@/context/MathKeyboardContext";

const keys = [
  ["7", "8", "9", "+", "-"],
  ["4", "5", "6", "*", "/"],
  ["1", "2", "3", "^", "("],
  ["0", ".", "x", "pi", "e"],
  ["sin(", "cos(", "tan(", "ln(", "sqrt("],
];

export default function GlobalMathKeyboard() {
  const { open, closeKeyboard, insertText, backspace } = useMathKeyboard();

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={closeKeyboard}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 220, damping: 26 }}
            className="fixed bottom-0 left-0 right-0 z-50
                       bg-white border-t rounded-t-xl p-4"
          >
            <div className="max-w-3xl mx-auto space-y-2">
              {keys.map((row, i) => (
                <div key={i} className="grid grid-cols-5 gap-2">
                  {row.map((k) => (
                    <button
                      key={k}
                      onClick={() => insertText(k)}
                      className="py-2 rounded bg-gray-100 hover:bg-gray-200"
                    >
                      {k}
                    </button>
                  ))}
                </div>
              ))}

              <div className="flex gap-2 pt-2">
                <button
                  onClick={backspace}
                  className="flex-1 py-2 bg-yellow-200 rounded"
                >
                  ⌫
                </button>
                <button
                  onClick={closeKeyboard}
                  className="flex-1 py-2 bg-blue-600 text-white rounded"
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
