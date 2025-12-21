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
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
      <div className="text-sm text-gray-600 font-medium">Variabel</div>

      <select
        value={variable}
        onChange={(e) => setVariable(e.target.value)}
        className="border rounded px-3 py-2"
      >
        <option value="x">x</option>
        <option value="y">y</option>
        <option value="t">t</option>
      </select>

      <select
        value={to}
        onChange={(e) => setTo(e.target.value)}
        className="border rounded px-3 py-2"
      >
        <option value="0">0</option>
        <option value="1">1</option>
        <option value="\\infty">∞</option>
        <option value="-\\infty">-∞</option>
      </select>
    </div>
  );
}
