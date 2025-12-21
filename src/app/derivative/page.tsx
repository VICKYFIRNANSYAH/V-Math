"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import MathInput from "@/components/math/MathInput.client";
import { computeDerivative } from "@/lib/derivative";

export default function DerivativePage() {
  const [latex, setLatex] = useState("\\sin(x)");
  const [result, setResult] = useState<any>(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto"
    >
      <h1 className="text-2xl font-bold mb-4">Kalkulator Turunan</h1>

      <div className="bg-white border rounded-lg p-4 space-y-3">
        <label className="text-sm text-gray-600">Masukkan fungsi f(x)</label>

        <MathInput value={latex} onChange={setLatex} />

        <button
          onClick={() => setResult(computeDerivative(latex))}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Hitung Turunan
        </button>
      </div>

      {result && (
        <div className="mt-6 bg-white border rounded-lg p-4">
          <p>f(x) = {result.original}</p>
          <p className="text-blue-600 font-semibold">
            f′(x) = {result.derivative}
          </p>
        </div>
      )}
    </motion.div>
  );
}
