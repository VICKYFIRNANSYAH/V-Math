"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MathInput from "@/components/math/MathInput";
import { numericIntegral, symbolicIntegral } from "@/lib/integral";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

const EXAMPLES = ["x^2", "\\sin(x)", "e^x", "\\ln(x)"];

export default function IntegralPage() {
  const [latex, setLatex] = useState("x^2");
  const [mode, setMode] = useState<"symbolic" | "numeric">("symbolic");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  function handleCompute() {
    setLoading(true);
    setTimeout(() => {
      if (mode === "numeric") {
        setResult(numericIntegral(latex, Number(a), Number(b)));
      } else {
        setResult(symbolicIntegral(latex));
      }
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
          Kalkulator Integral
        </h1>
        <p className="mt-2 text-gray-600">
          Hitung integral tentu dan tak tentu dengan mudah
        </p>
      </div>

      {/* INPUT CARD */}
      <div className="rounded-xl border bg-white p-5 shadow-sm space-y-5">
        {/* MODE SWITCH */}
        <div className="flex gap-2">
          {["symbolic", "numeric"].map((m) => (
            <button
              key={m}
              onClick={() => setMode(m as any)}
              className={`flex-1 rounded-lg border py-2 text-sm font-medium
                ${mode === m ? "bg-blue-600 text-white" : "hover:bg-gray-100"}`}
            >
              {m === "symbolic" ? "Integral Tak Tentu" : "Integral Tentu"}
            </button>
          ))}
        </div>

        {/* INPUT */}
        <div>
          <label className="text-sm font-medium text-gray-700">
            Masukkan fungsi <span className="font-mono">f(x)</span>
          </label>
        </div>

        <div className="flex items-stretch gap-2">
          <div className="flex-1">
            <MathInput value={latex} onChange={setLatex} />
          </div>

          <div className="flex flex-col gap-2">
            <button
              className="h-10 w-10 rounded-lg border hover:bg-gray-100"
              title="Keyboard"
              onClick={() =>
                (
                  document.querySelector("math-field") as HTMLElement | null
                )?.focus()
              }
            >
              ⌨️
            </button>
          </div>
        </div>

        {/* PREVIEW */}
        <div className="rounded-lg bg-gray-50 p-3">
          <p className="mb-1 text-xs text-gray-500">Preview</p>
          <BlockMath math={latex || "\\ "} />
        </div>

        {/* LIMIT INPUT */}
        <AnimatePresence>
          {mode === "numeric" && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 gap-2"
            >
              <input
                value={a}
                onChange={(e) => setA(e.target.value)}
                placeholder="Batas bawah (a)"
                className="rounded-lg border px-3 py-2"
              />
              <input
                value={b}
                onChange={(e) => setB(e.target.value)}
                placeholder="Batas atas (b)"
                className="rounded-lg border px-3 py-2"
              />
            </motion.div>
          )}
        </AnimatePresence>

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
          {loading ? "Menghitung..." : "Hitung Integral"}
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
            {result.success ? (
              <>
                <p className="text-sm text-gray-600 mb-1">Hasil Integral</p>

                {mode === "numeric" ? (
                  <BlockMath
                    math={`\\int_{${a}}^{${b}} ${latex} \\, dx = ${result.value.toFixed(
                      6
                    )}`}
                  />
                ) : (
                  <>
                    <BlockMath
                      math={`\\int ${latex} \\, dx = ${result.result}`}
                    />
                    <p className="text-sm text-gray-500 mt-1">{result.note}</p>
                  </>
                )}
              </>
            ) : (
              <p className="text-red-500">{result.error}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
