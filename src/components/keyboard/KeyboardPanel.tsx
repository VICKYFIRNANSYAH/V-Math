"use client";

import { KEYS } from "./keys";
import KeyboardButton from "../KeyboardButton";

export default function KeyboardPanel() {
  return (
    <div className="bg-white rounded-xl shadow-xl p-3 w-[280px]">
      <div className="grid grid-cols-6 gap-2">
        {KEYS.map((key) => (
          <KeyboardButton
            key={key.label}
            label={key.label}
            insert={key.insert}
          />
        ))}
      </div>
    </div>
  );
}
