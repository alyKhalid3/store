"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const units = [
  ["يوم", 86400, Infinity],
  ["ساعة", 3600, 24],
  ["دقيقة", 60, 60],
  ["ثانية", 1, 60],
] as const;

/** Counts down to the real end of the offer (the same moment the price changes), then asks the server for the new price. */
export function Countdown({ endsAt, endText }: { endsAt: number; endText: string }) {
  const [left, setLeft] = useState<number | null>(null);
  const router = useRouter();

  useEffect(() => {
    let retry = 0;
    const tick = () => {
      const s = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setLeft(s);
      // The page can be cached for a little while after the end, so ask again until the price has changed.
      if (s === 0 && retry++ % 20 === 0) router.refresh();
    };
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [endsAt, router]);

  return (
    <div role="timer" aria-label={`العرض بينتهي آخر يوم ${endText}`}>
      <p aria-hidden className="mb-1.5 text-[15px] font-medium">العرض بينتهي بعد</p>
      <div aria-hidden className="flex gap-3 text-center">
      {units.map(([name, size, wrap]) => (
        <span key={name} className="min-w-8">
          <span className="block text-2xl font-semibold leading-none tabular-nums">
            {left === null ? <span className="opacity-0">00</span> : String(Math.floor(left / size) % wrap).padStart(2, "0")}
          </span>
          <span className="mt-1 block text-[13px] leading-tight">{name}</span>
        </span>
      ))}
      </div>
    </div>
  );
}
