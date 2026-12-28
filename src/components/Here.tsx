"use client";

import { useEffect, useState } from "react";

function words(n: number) {
  if (n === 2) return "شخصين على الصفحة دلوقتي";
  return `${n} ${n % 100 >= 3 && n % 100 <= 10 ? "أشخاص" : "شخص"} على الصفحة دلوقتي`;
}

/** Real number of people with the page open. Hidden while this visitor is alone or the counter is not set up. */
export function Here() {
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    // Kept for this tab only, so a reload is still the same person. getRandomValues also works on a plain http address, unlike randomUUID
    let id = sessionStorage.getItem("here") ?? "";
    if (!id) {
      const hex = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
      id = hex.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
      sessionStorage.setItem("here", id);
    }
    let gone = false;
    const beat = () => {
      if (document.hidden) return;
      fetch("/api/here", { method: "POST", body: id })
        .then((r) => r.json())
        .then((d) => !gone && setN(d.count))
        .catch(() => {});
    };
    beat();
    const timer = setInterval(beat, 25_000);
    document.addEventListener("visibilitychange", beat);
    return () => {
      gone = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", beat);
    };
  }, []);

  // The line keeps its place while empty, so nothing jumps when the number arrives
  return (
    <p className="flex min-h-7 items-center gap-2 text-[15px]">
      {n !== null && n >= 2 && (
        <>
          <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
          {words(n)}
        </>
      )}
    </p>
  );
}
