"use client";

import { useState } from "react";
import { evaluate } from "mathjs";
import { BlockMath } from "react-katex";
import "katex/dist/katex.min.css";
import { motion } from "framer-motion";

/* ================== BUTTON ================== */
function Key({
  label,
  onClick,
  type = "number",
}: {
  label: string;
  onClick: () => void;
  type?: "number" | "operator" | "function";
}) {
  const base = "rounded-xl py-3 font-medium transition active:scale-95";

  const styles = {
    number: "bg-gray-100 hover:bg-gray-200 text-gray-800",
    operator: "bg-blue-100 text-blue-700 hover:bg-blue-200 font-semibold",
    function: "bg-purple-100 text-purple-700 hover:bg-purple-200 text-sm",
  };

  return (
    <button onClick={onClick} className={`${base} ${styles[type]}`}>
      {label}
    </button>
  );
}

/* ================== MAIN ================== */
export default function ScientificCalculator() {
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState("0");
  const [mode, setMode] = useState<"basic" | "scientific">("scientific");

  function append(val: string) {
    setExpr((p) => p + val);
  }

  function clear() {
    setExpr("");
    setResult("0");
  }

  function calculate() {
    try {
      const res = evaluate(
        expr
          .replace(/×/g, "*")
          .replace(/÷/g, "/")
          .replace(/π/g, "pi")
          .replace(/√/g, "sqrt")
      );
      setResult(res.toString());
    } catch {
      setResult("Error");
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-md rounded-2xl border bg-white p-4 shadow-sm"
    >
      {/* DISPLAY */}
      <div className="mb-3 rounded-xl bg-gray-50 p-4 text-right">
        <div className="text-sm text-gray-500 break-all">{expr || "0"}</div>
        <div className="text-3xl font-semibold text-gray-800">{result}</div>
      </div>

      {/* PREVIEW */}
      <div className="mb-4 rounded-xl bg-gray-50 p-2">
        <BlockMath math={expr || "0"} />
      </div>

      {/* MODE */}
      <div className="mb-4 flex gap-2">
        {["basic", "scientific"].map((m) => (
          <button
            key={m}
            onClick={() => setMode(m as any)}
            className={`flex-1 rounded-lg border py-1.5 text-sm
              ${mode === m ? "bg-blue-600 text-white" : "hover:bg-gray-100"}`}
          >
            {m.toUpperCase()}
          </button>
        ))}
      </div>

      {/* KEYPAD */}
      <div className="grid grid-cols-4 gap-2">
        {/* SCIENTIFIC */}
        {mode === "scientific" && (
          <>
            <Key label="sin" type="function" onClick={() => append("sin(")} />
            <Key label="cos" type="function" onClick={() => append("cos(")} />
            <Key label="tan" type="function" onClick={() => append("tan(")} />
            <Key label="π" type="function" onClick={() => append("π")} />
          </>
        )}

        {/* ROW 1 */}
        <Key label="7" onClick={() => append("7")} />
        <Key label="8" onClick={() => append("8")} />
        <Key label="9" onClick={() => append("9")} />
        <Key label="÷" type="operator" onClick={() => append("÷")} />

        {/* ROW 2 */}
        <Key label="4" onClick={() => append("4")} />
        <Key label="5" onClick={() => append("5")} />
        <Key label="6" onClick={() => append("6")} />
        <Key label="×" type="operator" onClick={() => append("×")} />

        {/* ROW 3 */}
        <Key label="1" onClick={() => append("1")} />
        <Key label="2" onClick={() => append("2")} />
        <Key label="3" onClick={() => append("3")} />
        <Key label="-" type="operator" onClick={() => append("-")} />

        {/* ROW 4 */}
        <Key label="0" onClick={() => append("0")} />
        <Key label="." onClick={() => append(".")} />
        <Key label="+" type="operator" onClick={() => append("+")} />

        {/* EQUAL */}
        <button
          onClick={calculate}
          className="rounded-xl bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
        >
          =
        </button>

        {/* CLEAR */}
        <button
          onClick={clear}
          className="col-span-4 rounded-xl bg-red-100 py-2 text-red-600 hover:bg-red-200"
        >
          Clear
        </button>
      </div>
    </motion.div>
  );
}
