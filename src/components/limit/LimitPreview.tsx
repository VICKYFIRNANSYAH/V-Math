"use client";

import "katex/dist/katex.min.css";
import { BlockMath } from "react-katex";

type Props = {
  latex: string;
  variable: string;
  to: string;
};

export default function LimitPreview({ latex, variable, to }: Props) {
  return (
    <div className="border rounded-lg p-6 bg-gray-50">
      <BlockMath math={`\\lim_{${variable} \\to ${to}} ${latex}`} />
    </div>
  );
}
