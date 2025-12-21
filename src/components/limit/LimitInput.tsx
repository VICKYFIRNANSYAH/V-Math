"use client";

import { useEffect, useRef } from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function LimitInput({ value, onChange }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mf: any;

    import("mathlive").then(({ MathfieldElement }) => {
      if (!ref.current || ref.current.children.length > 0) return;

      mf = new MathfieldElement();

      // SET PROPERTIES SETELAH INISIALISASI
      mf.smartMode = true;
      mf.virtualKeyboardMode = "onfocus";
      mf.virtualKeyboardTheme = "material";

      mf.value = value;

      mf.addEventListener("input", () => {
        onChange(mf.value);
      });

      ref.current!.appendChild(mf);
    });

    return () => {
      mf?.remove?.();
    };
  }, []);

  return (
    <div className="border rounded-lg p-4 bg-white">
      <div ref={ref} />
    </div>
  );
}
