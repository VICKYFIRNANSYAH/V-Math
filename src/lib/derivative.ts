import { derivative, parse } from "mathjs";

export function computeDerivative(expression: string) {
  try {
    const node = parse(expression);
    const result = derivative(node, "x");
    return {
      success: true,
      original: node.toString(),
      derivative: result.toString(),
    };
  } catch (error: any) {
    return {
      success: false,
      error: "Ekspresi tidak valid",
    };
  }
}
