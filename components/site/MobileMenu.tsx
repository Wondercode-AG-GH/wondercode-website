"use client";

import { useRef, type ReactNode } from "react";

/** Disclosure for the phone menu. Closes itself once a link inside is tapped. */
export function MobileMenu({ children }: { children: ReactNode }) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  return (
    <details
      ref={detailsRef}
      className="group relative lg:hidden"
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("a")) detailsRef.current?.removeAttribute("open");
      }}
    >
      {children}
    </details>
  );
}
