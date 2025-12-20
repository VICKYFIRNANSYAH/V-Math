"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { computeDerivative } from "@/lib/derivative";
import { useMathKeyboard } from "@/context/MathKeyboardContext";

export default function DerivativePage() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState<any>(null);
  const editableRef = useRef<HTMLDivElement>(null);

  const { openKeyboard, bind, unbind } = useMathKeyboard();

  useEffect(() => {
    bind({ value: expression, setValue: setExpression });
    return () => unbind();
  }, [expression]);

  useEffect(() => {
    if (editableRef.current && editableRef.current.textContent !== expression) {
      editableRef.current.textContent = expression;
    }
  }, [expression]);

  const handleCalculate = () => {
    setResult(computeDerivative(expression));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto"
    >
      <h1 className="text-2xl font-bold mb-4">Kalkulator Turunan</h1>

      <div className="bg-white border rounded-lg p-4 space-y-3">
        <label className="text-sm text-gray-600">Masukkan fungsi f(x)</label>

        {/* CONTENT EDITABLE */}
        <div
          ref={editableRef}
          contentEditable
          suppressContentEditableWarning
          onFocus={openKeyboard}
          onInput={(e) => {
            const text = e.currentTarget.textContent || "";
            setExpression(text);
          }}
          className="w-full min-h-11 border rounded px-3 py-2
                     focus:outline-none focus:ring focus:ring-blue-200"
        />

        <button
          onClick={handleCalculate}
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Hitung Turunan
        </button>
      </div>

      {result && (
        <div className="mt-6 bg-white border rounded-lg p-4">
          {result.success ? (
            <>
              <p>f(x) = {result.original}</p>
              <p className="text-blue-600 font-semibold">
                f′(x) = {result.derivative}
              </p>
            </>
          ) : (
            <p className="text-red-500">{result.error}</p>
          )}
        </div>
      )}
    </motion.div>
  );
}
