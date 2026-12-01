"use client";

import { useEffect, useRef } from "react";

/**
 * Bright beam layer that follows the pointer. It sets two CSS variables on
 * its parent (the element with class "spectrum-field"); the styles do the rest.
 */
export function SpectrumPointer() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const field = layerRef.current?.parentElement;
    if (!field) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const box = field.getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width) * 100;
      const y = (event.clientY - box.top) / box.height;
      field.style.setProperty("--pointer-x", `${x.toFixed(2)}%`);
      field.style.setProperty(
        "--pointer-peak",
        `${(35 + (1 - y) * 75).toFixed(2)}%`,
      );
    };
    const handleLeave = () => field.style.setProperty("--pointer-peak", "0%");

    field.addEventListener("pointermove", handleMove);
    field.addEventListener("pointerleave", handleLeave);
    return () => {
      field.removeEventListener("pointermove", handleMove);
      field.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return <div ref={layerRef} aria-hidden="true" className="beams-bright" />;
}
