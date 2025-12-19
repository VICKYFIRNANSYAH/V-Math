"use client";

import { useState } from "react";
import { numericIntegral, symbolicIntegral } from "@/lib/integral";
import { motion } from "framer-motion";

export default function IntegralPage() {
  const [expr, setExpr] = useState("");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState<any>(null);

  const handleCalculate = () => {
    if (a !== "" && b !== "") {
      setResult(numericIntegral(expr, Number(a), Number(b)));
    } else {
      setResult(symbolicIntegral(expr));
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Kalkulator Integral</h1>

      <div className="bg-white border rounded-lg p-4 space-y-3">
        <input
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          placeholder="f(x), contoh: x^2 + sin(x)"
          className="w-full border rounded px-3 py-2"
        />

        {/* Batas Integral */}
        <div className="grid grid-cols-2 gap-2">
          <input
            value={a}
            onChange={(e) => setA(e.target.value)}
            placeholder="Batas bawah (a)"
            className="border rounded px-3 py-2"
          />
          <input
            value={b}
            onChange={(e) => setB(e.target.value)}
            placeholder="Batas atas (b)"
            className="border rounded px-3 py-2"
          />
        </div>

        <button
          onClick={handleCalculate}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Hitung Integral
        </button>
      </div>

      {result && (
        <motion.div layout className="bg-white border rounded-lg p-4">
          {result.success ? (
            <>
              {result.value !== undefined ? (
                <p>
                  <strong>Hasil Integral:</strong> {result.value.toFixed(6)}
                </p>
              ) : (
                <>
                  <p>{result.result}</p>
                  <p className="text-sm text-gray-500">{result.note}</p>
                </>
              )}
            </>
          ) : (
            <p className="text-red-500">{result.error}</p>
          )}
        </motion.div>
      )}
    </div>
  );
}
