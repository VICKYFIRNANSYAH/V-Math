"use client";

import { useEffect, useRef } from "react";
import { MathfieldElement } from "mathlive";
import "mathlive";

MathfieldElement.fontsDirectory = "/mathlive/fonts";

type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function MathInput({ value, onChange }: Props) {
  const ref = useRef<any>(null);

  useEffect(() => {
    if (!ref.current) return;

    const el = ref.current;
    el.value = value;

    const handler = () => onChange(el.value);
    el.addEventListener("input", handler);

    return () => el.removeEventListener("input", handler);
  }, []);

  useEffect(() => {
    if (ref.current && ref.current.value !== value) {
      ref.current.value = value;
    }
  }, [value]);

  return (
    <math-field
      ref={ref}
      class="w-full min-h-14 rounded border px-3 py-2 text-lg"
      virtual-keyboard-mode="onfocus"
    />
  );
}
