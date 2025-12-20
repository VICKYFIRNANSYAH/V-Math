"use client";

import { useState } from "react";
import GraphPlot from "@/components/GraphPlot";
import { Trash2 } from "lucide-react";

const PRESET_FUNCTIONS = [
  { label: "Linear (x)", value: "x" },
  { label: "Kuadrat (x²)", value: "x^2" },
  { label: "Kubik (x³)", value: "x^3" },
  { label: "Sinus (sin x)", value: "sin(x)" },
  { label: "Cosinus (cos x)", value: "cos(x)" },
  { label: "Tangen (tan x)", value: "tan(x)" },
  { label: "Akar (√x)", value: "sqrt(x)" },
  { label: "Logaritma (ln x)", value: "log(x)" },
  { label: "Custom", value: "custom" },
];

type GraphFunction = {
  mode: string;
  expression: string;
  shiftX: number;
  shiftY: number;
};

export default function GraphPage() {
  const [functions, setFunctions] = useState<GraphFunction[]>([
    {
      mode: "x^2",
      expression: "x^2",
      shiftX: 0,
      shiftY: 0,
    },
  ]);

  const updateFunction = (
    index: number,
    key: keyof GraphFunction,
    value: string
  ) => {
    const updated = [...functions];
    updated[index] = {
      ...updated[index],
      [key]: key === "shiftX" || key === "shiftY" ? Number(value) : value,
    };
    setFunctions(updated);
  };

  const changeMode = (index: number, mode: string) => {
    const updated = [...functions];
    updated[index].mode = mode;
    updated[index].expression = mode === "custom" ? "" : mode;
    setFunctions(updated);
  };

  const addFunction = () => {
    setFunctions([
      ...functions,
      {
        mode: "x",
        expression: "x",
        shiftX: 0,
        shiftY: 0,
      },
    ]);
  };

  const removeFunction = (index: number) => {
    if (functions.length === 1) return; // ❗ minimal 1 fungsi
    setFunctions(functions.filter((_, i) => i !== index));
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Grafik Fungsi Pergeseran</h1>

      {/* INPUT PANEL */}
      <div className="space-y-4">
        {functions.map((f, i) => (
          <div
            key={i}
            className="grid grid-cols-1 md:grid-cols-6 gap-3 p-4 border rounded-lg bg-white"
          >
            {/* Pilih fungsi */}
            <select
              value={f.mode}
              onChange={(e) => changeMode(i, e.target.value)}
              className="border px-3 py-2 rounded"
            >
              {PRESET_FUNCTIONS.map((fn) => (
                <option key={fn.value} value={fn.value}>
                  {fn.label}
                </option>
              ))}
            </select>

            {/* Custom input */}
            {f.mode === "custom" && (
              <input
                value={f.expression}
                onChange={(e) =>
                  updateFunction(i, "expression", e.target.value)
                }
                placeholder="Contoh: x^2 + 3"
                className="border px-3 py-2 rounded md:col-span-2"
              />
            )}

            {/* Shift X */}
            <input
              type="number"
              value={f.shiftX}
              onChange={(e) => updateFunction(i, "shiftX", e.target.value)}
              placeholder="Shift X"
              className="border px-3 py-2 rounded"
            />

            {/* Shift Y */}
            <input
              type="number"
              value={f.shiftY}
              onChange={(e) => updateFunction(i, "shiftY", e.target.value)}
              placeholder="Shift Y"
              className="border px-3 py-2 rounded"
            />

            {/* Delete */}
            <button
              onClick={() => removeFunction(i)}
              disabled={functions.length === 1}
              className="flex items-center justify-center rounded border
              hover:bg-red-50 text-red-500 disabled:opacity-40"
              title="Hapus fungsi"
            >
              <Trash2 size={18} />
            </button>

            {/* Preview */}
            <div className="md:col-span-6 text-sm text-gray-500">
              y = f(x − {f.shiftX}) + {f.shiftY}, f(x) = {f.expression || "..."}
            </div>
          </div>
        ))}

        <button
          onClick={addFunction}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          + Tambah Fungsi
        </button>
      </div>

      {/* GRAPH */}
      <div className="bg-white border rounded-lg p-4">
        <GraphPlot
          functions={functions.map((f) => ({
            expression: f.expression,
            shiftX: f.shiftX,
            shiftY: f.shiftY,
          }))}
        />
      </div>
    </div>
  );
}
