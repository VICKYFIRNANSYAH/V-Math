"use client";

import dynamic from "next/dynamic";

const MathInput = dynamic(() => import("./MathInput"), {
  ssr: false,
});

export default MathInput;
