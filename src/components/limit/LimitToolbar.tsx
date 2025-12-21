"use client";

type Props = {
  variable: string;
  setVariable: (v: string) => void;
  to: string;
  setTo: (v: string) => void;
};

export default function LimitToolbar({
  variable,
  setVariable,
  to,
  setTo,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-4 border rounded-lg p-4 bg-white">
      <span className="text-sm font-medium text-gray-600">Variabel</span>

      <select
        value={variable}
        onChange={(e) => setVariable(e.target.value)}
        className="border rounded px-2 py-1"
      >
        <option value="x">x</option>
        <option value="y">y</option>
        <option value="t">t</option>
      </select>

      <span className="text-sm font-medium text-gray-600">→</span>

      <select
        value={to}
        onChange={(e) => setTo(e.target.value)}
        className="border rounded px-2 py-1"
      >
        <option value="0">0</option>
        <option value="1">1</option>
        <option value="-1">-1</option>
        <option value="\\infty">∞</option>
        <option value="-\\infty">-∞</option>
      </select>
    </div>
  );
}
