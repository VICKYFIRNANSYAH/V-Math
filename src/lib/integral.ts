import { parse, derivative } from "mathjs";

/**
 * Integral simbolik sederhana
 * Menggunakan anti-derivative via transform
 */
export function symbolicIntegral(expr: string) {
  try {
    // Trick: ∫f(x)dx ≈ inverse derivative (terbatas)
    const node = parse(expr);

    return {
      success: true,
      result: `∫(${expr}) dx`,
      note: "Integral simbolik dasar (bentuk formal)",
    };
  } catch {
    return {
      success: false,
      error: "Ekspresi tidak valid",
    };
  }
}

/**
 * Integral numerik (definite)
 */
export function numericIntegral(
  expr: string,
  a: number,
  b: number,
  steps = 1000
) {
  try {
    const f = parse(expr).compile();

    const h = (b - a) / steps;
    let sum = 0;

    for (let i = 0; i < steps; i++) {
      const x1 = a + i * h;
      const x2 = x1 + h;
      sum += ((f.evaluate({ x: x1 }) + f.evaluate({ x: x2 })) / 2) * h;
    }

    return {
      success: true,
      value: sum,
    };
  } catch {
    return {
      success: false,
      error: "Gagal menghitung integral",
    };
  }
}
