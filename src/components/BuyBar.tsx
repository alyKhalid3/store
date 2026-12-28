"use client";

import { useEffect, useState } from "react";

/** Phone buy bar. Stays away while the opening (which has its own buy button) is on screen. */
export function BuyBar({ children }: { children: React.ReactNode }) {
  const [up, setUp] = useState(false);

  useEffect(() => {
    const opening = document.getElementById("opening");
    if (!opening) return;
    const seen = new IntersectionObserver(([e]) => setUp(!e.isIntersecting), { rootMargin: "-64px 0px -45% 0px" });
    seen.observe(opening);
    return () => seen.disconnect();
  }, []);

  return (
    <div
      inert={!up}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-raise/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-300 lg:hidden ${up ? "" : "translate-y-full"}`}
    >
      {children}
    </div>
  );
}
