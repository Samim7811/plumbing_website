"use client";
import { useEffect, useState } from "react";

export function useCan3D() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    try {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      setOk(!reduce && window.innerWidth >= 360 && !!gl);
    } catch {
      setOk(false);
    }
  }, []);
  return ok;
}
