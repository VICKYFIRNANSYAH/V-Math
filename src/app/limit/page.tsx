"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import LimitInput from "@/components/limit/LimitInput";
import LimitPreview from "@/components/limit/LimitPreview";
import LimitToolbar from "@/components/limit/LimitToolbar";

export default function LimitPage() {
  const [latex, setLatex] = useState("\\sqrt{36x^2+7x+49}-6x");
  const [variable, setVariable] = useState("x");
  const [to, setTo] = useState("\\infty");

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto px-4 pt-6 pb-10 space-y-6"
    >
      <h1 className="text-2xl font-bold text-gray-800">Limit Fungsi</h1>

      {/* Toolbar */}
      <div className="bg-white border rounded-xl p-4">
        <LimitToolbar
          variable={variable}
          setVariable={setVariable}
          to={to}
          setTo={setTo}
        />
      </div>

      {/* Input */}
      <div className="bg-white border rounded-xl p-4">
        <label className="text-sm text-gray-600 mb-2 block">
          Masukkan fungsi
        </label>
        <LimitInput value={latex} onChange={setLatex} />
      </div>

      {/* Preview */}
      <div className="bg-gray-50 border rounded-xl p-4">
        <LimitPreview latex={latex} variable={variable} to={to} />
      </div>
    </motion.div>
  );
}
