"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MathInput from "@/components/math/MathInput";
import { computeDerivative } from "@/lib/derivative";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

const EXAMPLES = ["\\sin(x)", "x^2 + 3x", "e^x", "\\ln(x)"];

export default function DerivativePage() {
  const [latex, setLatex] = useState("\\sin(x)");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  function handleCompute() {
    setLoading(true);
    setTimeout(() => {
      setResult(computeDerivative(latex));
      setLoading(false);
    }, 200);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-4xl px-4 py-8"
    >
      {/* HEADER */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight">
          Kalkulator Turunan
        </h1>
        <p className="mt-2 text-gray-600">
          Hitung turunan fungsi matematika secara instan
        </p>
      </div>

      {/* INPUT CARD */}
      <div className="rounded-xl border bg-white p-5 shadow-sm space-y-5">
        {/* LABEL */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Masukkan fungsi <span className="font-mono">f(x)</span>
          </label>
        </div>

        {/* INPUT + TOOLS */}
        <div className="flex items-stretch gap-2">
          <div className="flex-1">
            <MathInput value={latex} onChange={setLatex} />
          </div>

          {/* TOOLS */}
          <div className="flex flex-col gap-2">
            <button
              title="Keyboard"
              className="h-10 w-10 rounded-lg border hover:bg-gray-100"
              onClick={() => {
                (
                  document.querySelector("math-field") as HTMLElement | null
                )?.focus();
              }}
            >
              ⌨️
            </button>

            <button
              title="Menu"
              className="h-10 w-10 rounded-lg border hover:bg-gray-100"
            >
              ≡
            </button>
          </div>
        </div>

        {/* PREVIEW */}
        <div className="rounded-lg bg-gray-50 p-3">
          <p className="mb-1 text-xs text-gray-500">Preview</p>
          <BlockMath math={latex || "\\ "} />
        </div>

        {/* QUICK EXAMPLES */}
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              onClick={() => setLatex(ex)}
              className="rounded-full border px-3 py-1 text-sm hover:bg-gray-100"
            >
              <BlockMath math={ex} />
            </button>
          ))}
        </div>

        {/* ACTION */}
        <button
          onClick={handleCompute}
          disabled={loading}
          className="w-full rounded-lg bg-blue-600 py-2.5 font-medium text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Menghitung..." : "Hitung Turunan"}
        </button>
      </div>

      {/* RESULT */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 rounded-xl border bg-white p-5 shadow-sm"
          >
            <p className="text-sm text-gray-600 mb-1">Hasil Turunan</p>
            <div className="space-y-2">
              <BlockMath math={`f(x) = ${result.original}`} />
              <BlockMath math={`f'(x) = ${result.derivative}`} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
