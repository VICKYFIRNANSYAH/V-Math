import { evaluate } from "mathjs";

export function safeEval(expression: string, x: number) {
  try {
    return evaluate(expression, { x });
  } catch {
    return null;
  }
}
