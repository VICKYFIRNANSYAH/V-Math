export type KeyDef = {
  label: string;
  insert: string;
};

export const KEYS: KeyDef[] = [
  { label: "x", insert: "x" },
  { label: "^", insert: "^" },
  { label: "√", insert: "sqrt()" },
  { label: "ln", insert: "ln()" },
  { label: "sin", insert: "sin()" },
  { label: "cos", insert: "cos()" },

  { label: "(", insert: "(" },
  { label: ")", insert: ")" },
  { label: "+", insert: "+" },
  { label: "-", insert: "-" },
  { label: "×", insert: "*" },
  { label: "÷", insert: "/" },
];
