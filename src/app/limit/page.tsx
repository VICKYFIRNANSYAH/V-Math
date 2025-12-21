"use client";

import { useState } from "react";
import LimitInput from "@/components/limit/LimitInput";
import LimitPreview from "@/components/limit/LimitPreview";
import LimitToolbar from "@/components/limit/LimitToolbar";

export default function LimitPage() {
  const [latex, setLatex] = useState("\\sqrt{36x^2+7x+49}-6x");
  const [variable, setVariable] = useState("x");
  const [to, setTo] = useState("\\infty");

  return (
    <div className="max-w-5xl mx-auto px-4 pt-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Limit Fungsi</h1>

      {/* Toolbar */}
      <LimitToolbar
        variable={variable}
        setVariable={setVariable}
        to={to}
        setTo={setTo}
      />

      {/* Input */}
      <LimitInput value={latex} onChange={setLatex} />

      {/* Preview */}
      <LimitPreview latex={latex} variable={variable} to={to} />
    </div>
  );
}
