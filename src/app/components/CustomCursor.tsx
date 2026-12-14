"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none fixed z-[200] hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#00f5a0] shadow-[0_0_12px_rgba(0,245,160,0.6)] md:block"
      style={{ left: position.x, top: position.y }}
    />
  );
}
