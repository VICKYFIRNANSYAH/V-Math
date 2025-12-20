import { derivative, parse } from "mathjs";

/* ===============================
   NORMALIZER (INI KUNCI)
================================ */
function normalize(expr: string): string {
  let e = expr.toLowerCase();

  // ganti unicode minus
  e = e.replace(/[–—]/g, "-");

  // hapus spasi
  e = e.replace(/\s+/g, "");

  // f(x)=
  e = e.replace(/^f\s*\(\s*x\s*\)\s*=/, "");

  // sqrt(x) → sqrt(x)
  // (sudah OK, tapi kita pastikan)
  e = e.replace(/√/g, "sqrt");

  // implicit multiplication
  e = e.replace(/(\d)(x)/g, "$1*x"); // 5x → 5*x
  e = e.replace(/(x)(\d)/g, "$1*$2"); // x2 → x*2
  e = e.replace(/(\d)\(/g, "$1*("); // 5(x+1)
  e = e.replace(/x\(/g, "x*("); // x(x+1)
  e = e.replace(/\)\(/g, ")*(");

  // pangkat: x2 → x^2 (KHUSUS)
  e = e.replace(/x(\d+)/g, "x^$1");

  return e;
}

/* ===============================
   OUTPUT CLEANER (UI FRIENDLY)
================================ */
function beautify(expr: string): string {
  return expr
    .replace(/\*/g, "")
    .replace(/\^/g, "^")
    .replace(/sqrt\(([^)]+)\)/g, "√($1)");
}

/* ===============================
   MAIN FUNCTION
================================ */
export function computeDerivative(input: string) {
  try {
    const normalized = normalize(input);

    const node = parse(normalized);
    const result = derivative(node, "x").toString();

    return {
      success: true,
      original: beautify(normalized),
      derivative: beautify(result),
    };
  } catch (e) {
    return {
      success: false,
      error: "Ekspresi tidak valid",
    };
  }
}
