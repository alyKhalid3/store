"use client";

import { useEffect, useRef, useState } from "react";

const base = "/demo/film";

/**
 * The film strip behind the opening. "intro" glides in and stops; "loop" is the same strip standing still
 * while its reels keep playing. Phones get their own upright framing. Reduced motion keeps the still picture.
 */
export function FilmHero() {
  const box = useRef<HTMLDivElement>(null);
  const intro = useRef<HTMLVideoElement>(null);
  const loop = useRef<HTMLVideoElement>(null);
  const settled = useRef(false); // the entrance is over, only the loop plays from here
  const [shown, setShown] = useState<"still" | "intro" | "loop">("still");
  const [stopped, setStopped] = useState(false);
  const [canPlay, setCanPlay] = useState(false);

  // Each framing has its own files. Turning the phone swaps to the other one, already in place.
  useEffect(() => {
    const a = intro.current;
    const b = loop.current;
    if (!a || !b || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const phone = window.matchMedia("(max-width: 639px)");
    const shape = () => (phone.matches ? "tall" : "wide");
    a.src = `${base}/${shape()}-intro.mp4`;
    b.src = `${base}/${shape()}-loop.mp4`;
    const turned = () => {
      const playing = !a.paused || !b.paused;
      settled.current = true;
      a.pause();
      setShown("still");
      b.src = `${base}/${shape()}-loop.mp4`;
      if (playing) b.play().catch(() => {});
    };
    phone.addEventListener("change", turned);
    return () => phone.removeEventListener("change", turned);
  }, []);

  useEffect(() => {
    const a = intro.current;
    const b = loop.current;
    if (!a || !b || !box.current || stopped) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([e]) => {
      const now = settled.current ? b : a;
      if (e.isIntersecting) now.play().catch(() => {});
      else now.pause();
    });
    seen.observe(box.current);
    return () => {
      seen.disconnect();
      a.pause();
      b.pause();
    };
  }, [stopped]);

  const video = "film-media";
  return (
    <>
      <div ref={box} className="film-scene" aria-hidden>
        <picture>
          <source media="(max-width: 639px) and (prefers-reduced-motion: reduce)" srcSet={`${base}/tall-still.jpg`} />
          <source media="(prefers-reduced-motion: reduce)" srcSet={`${base}/wide-still.jpg`} />
          <source media="(max-width: 639px)" srcSet={`${base}/tall-start.jpg`} />
          <img src={`${base}/wide-start.jpg`} alt="" fetchPriority="high" className={video} />
        </picture>
        <video
          ref={loop}
          muted
          loop
          playsInline
          preload="auto"
          tabIndex={-1}
          onPlaying={() => setShown("loop")}
          className={`${video} ${shown === "loop" ? "" : "opacity-0"}`}
        />
        <video
          ref={intro}
          muted
          playsInline
          preload="auto"
          tabIndex={-1}
          onPlaying={() => {
            setShown("intro");
            setCanPlay(true);
          }}
          onEnded={() => {
            settled.current = true;
            loop.current?.play().catch(() => {});
          }}
          className={`${video} ${shown === "intro" ? "" : "opacity-0"}`}
        />
      </div>
      {canPlay && (
        <button
          type="button"
          onClick={() => setStopped((s) => !s)}
          className="absolute bottom-3 right-4 z-10 min-h-11 text-sm text-ink underline-offset-4 hover:underline sm:right-6"
        >
          {stopped ? "شغّل الفيديوهات" : "وقّف الفيديوهات"}
        </button>
      )}
    </>
  );
}
