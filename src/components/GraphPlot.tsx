"use client";

import { useEffect, useRef } from "react";
import functionPlot from "function-plot";

type GraphPlotProps = {
  functions: {
    expression: string;
    shiftX: number;
    shiftY: number;
  }[];
};

export default function GraphPlot({ functions }: GraphPlotProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    ref.current.innerHTML = "";

    functionPlot({
      target: ref.current,
      width: ref.current.clientWidth,
      height: 420,
      grid: true,
      xAxis: { domain: [-10, 10] },
      yAxis: { domain: [-10, 10] },
      data: functions.map((f) => ({
        fn: `${f.expression.replace(/x/g, `(x-${f.shiftX})`)}+${f.shiftY}`,
        sampler: "builtIn",
        graphType: "polyline",
      })),
    });
  }, [functions]);

  return <div ref={ref} className="w-full" />;
}
