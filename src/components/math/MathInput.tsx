"use client";

import { useEffect, useRef } from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function MathInput({ value, onChange }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const mfRef = useRef<any>(null);

  useEffect(() => {
    let alive = true;

    import("mathlive").then((mathlive) => {
      if (!alive || !hostRef.current) return;

      (mathlive as any).MathfieldElement.fontsDirectory = `${process.env.NEXT_PUBLIC_BASE_PATH}/mathlive/fonts`;

      if (hostRef.current.childElementCount > 0) return;

      const mf = new mathlive.MathfieldElement();
      mfRef.current = mf;

      const mfa = mf as any;
      mfa.smartMode = true;
      mfa.virtualKeyboardMode = "onfocus";
      mfa.virtualKeyboardTheme = "material";
      mfa.value = value;

      mf.addEventListener("input", () => {
        onChange(mf.value);
      });

      hostRef.current.appendChild(mf);
    });

    return () => {
      alive = false;
      mfRef.current?.remove?.();
    };
  }, []);

  useEffect(() => {
    if (mfRef.current && mfRef.current.value !== value) {
      mfRef.current.value = value;
    }
  }, [value]);

  return (
    <div className="border rounded-lg p-3 bg-white">
      <div ref={hostRef} />
    </div>
  );
}
