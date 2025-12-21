"use client";

import { useKeyboard } from "@/context/KeyboardContext";

type Props = {
  label: string;
  insert: string;
};


export default function KeyboardButton({ label, insert }: Props) {
  const { insertText } = useKeyboard();

  return (
    <button
      onClick={() => insertText(insert)}
      className="border rounded py-2 hover:bg-gray-100"
    >
      {label}
    </button>
  );
}

