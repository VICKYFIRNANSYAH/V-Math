"use client";

import { useState } from "react";

const buttons = [
  ["C", "⌫", "(", ")"],
  ["sin", "cos", "tan", "π"],
  ["log", "ln", "√", "^"],
  ["7", "8", "9", "÷"],
  ["4", "5", "6", "×"],
  ["1", "2", "3", "-"],
  ["0", ".", "%", "+"],
  ["="],
];

export default function ScientificCalculator() {
  const [expression, setExpression] = useState("0");

  const sanitizeExpression = (exp: string) => {
    return exp
      .replace(/π/g, "Math.PI")
      .replace(/√/g, "Math.sqrt")
      .replace(/sin/g, "Math.sin")
      .replace(/cos/g, "Math.cos")
      .replace(/tan/g, "Math.tan")
      .replace(/log/g, "Math.log10")
      .replace(/ln/g, "Math.log")
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/\^/g, "**");
  };

  const handleClick = (value: string) => {
    if (value === "C") {
      setExpression("0");
      return;
    }

    if (value === "⌫") {
      setExpression(expression.length > 1 ? expression.slice(0, -1) : "0");
      return;
    }

    if (value === "=") {
      try {
        const result = eval(sanitizeExpression(expression));
        setExpression(String(result));
      } catch {
        setExpression("Error");
      }
      return;
    }

    if (expression === "0") {
      setExpression(value);
    } else {
      setExpression(expression + value);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow p-4">
      {/* Display */}
      <div className="mb-4 p-3 bg-gray-100 rounded text-right font-mono text-xl min-h-14">
        {expression}
      </div>

      {/* Buttons */}
      <div className="space-y-2">
        {buttons.map((row, i) => (
          <div key={i} className="grid grid-cols-4 gap-2">
            {row.map((btn) => (
              <button
                key={btn}
                onClick={() => handleClick(btn)}
                className={`
                  py-2 rounded font-medium
                  ${
                    btn === "="
                      ? "col-span-4 bg-blue-600 text-white hover:bg-blue-700"
                      : ["+", "-", "×", "÷", "^"].includes(btn)
                      ? "bg-blue-100 text-blue-700 hover:bg-blue-200"
                      : ["C", "⌫"].includes(btn)
                      ? "bg-red-100 text-red-600 hover:bg-red-200"
                      : [
                          "sin",
                          "cos",
                          "tan",
                          "log",
                          "ln",
                          "√",
                          "π",
                          "%",
                        ].includes(btn)
                      ? "bg-purple-100 text-purple-700 hover:bg-purple-200"
                      : "bg-gray-100 hover:bg-gray-200"
                  }
                `}
              >
                {btn}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
