"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { computeDerivative } from "@/lib/derivative";
import { useMathKeyboard } from "@/context/MathKeyboardContext";

const shortcuts = ["x", "x^2", "sin(x)", "cos(x)", "ln(x)", "sqrt(x)", "pi"];

export default function DerivativePage() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState<any>(null);

  const { setActiveInput, toggle } = useMathKeyboard();

  const handleCalculate = () => {
    const res = computeDerivative(expression);
    setResult(res);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 120 }}
      className="max-w-3xl mx-auto"
    >
      <h1 className="text-2xl font-bold mb-4">Kalkulator Turunan</h1>

      {/* Input */}
      <div className="bg-white border rounded-lg p-4 space-y-3">
        <label className="text-sm text-gray-600">Masukkan fungsi f(x)</label>

        <input
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          onFocus={(e) => setActiveInput(e.target)}
          onClick={toggle}
          placeholder="contoh: sin(x^2)"
          className="
            w-full border rounded px-3 py-2
            focus:outline-none focus:ring focus:ring-blue-200
          "
        />

        {/* Shortcuts */}
        <div className="flex flex-wrap gap-2">
          {shortcuts.map((s) => (
            <button
              key={s}
              onClick={() => setExpression((prev) => prev + s)}
              className="px-3 py-1 text-sm rounded bg-gray-100 hover:bg-gray-200"
            >
              {s}
            </button>
          ))}
        </div>

        <button
          onClick={handleCalculate}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Hitung Turunan
        </button>
      </div>

      {/* Result */}
      {result && (
        <motion.div
          layout
          className="mt-6 bg-white border rounded-lg p-4 space-y-2"
        >
          {result.success ? (
            <>
              <p className="text-gray-600">
                <strong>f(x)</strong> = {result.original}
              </p>
              <p className="text-blue-600 font-semibold">
                <strong>f′(x)</strong> = {result.derivative}
              </p>
            </>
          ) : (
            <p className="text-red-500">{result.error}</p>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
