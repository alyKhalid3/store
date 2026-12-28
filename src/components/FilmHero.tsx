"use client";

import { useEffect, useRef, useState } from "react";
import { makeStrip, PITCH, shapes, type Shape, type Strip } from "@/components/film-strip";

const base = "/demo/film";
const ENTRANCE = 4; // seconds, and also how many reels glide past

/**
 * The film strip behind the opening. It glides in and stops, its reels keep playing, and the visitor can pull it
 * left and right (finger, mouse, sideways scroll). It always comes to rest with a reel at the edge.
 * Phones get their own upright framing. Without WebGL the still picture stays.
 */
export function FilmHero() {
  const [shape, setShape] = useState<Shape | null>(null);
  const entered = useRef(false);

  useEffect(() => {
    const phone = window.matchMedia("(max-width: 639px)");
    const pick = () => setShape(phone.matches ? "tall" : "wide");
    const first = setTimeout(pick, 0);
    phone.addEventListener("change", pick);
    return () => {
      clearTimeout(first);
      phone.removeEventListener("change", pick);
    };
  }, []);

  return (
    <>
      <div className="film-scene" aria-hidden>
        <picture>
          <source media="(max-width: 639px) and (prefers-reduced-motion: reduce)" srcSet={`${base}/tall-still.jpg`} />
          <source media="(prefers-reduced-motion: reduce)" srcSet={`${base}/wide-still.jpg`} />
          <source media="(max-width: 639px)" srcSet={`${base}/tall-start.jpg`} />
          <img src={`${base}/wide-start.jpg`} alt="" fetchPriority="high" className="film-media" />
        </picture>
      </div>
      {shape && <LiveStrip key={shape} shape={shape} entered={entered} />}
    </>
  );
}

function LiveStrip({ shape, entered }: { shape: Shape; entered: React.RefObject<boolean> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const wake = useRef<() => void>(() => {});
  
  const [ready, setReady] = useState(false);
  // Only ever mounted in the browser. Visitors who ask for less motion start with the videos stopped.
  const [stopped, setStopped] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const stoppedRef = useRef(stopped);
  const [pulled, setPulled] = useState(false);

  useEffect(() => {
    const el = canvas.current!;
    const film = video.current!;
    const { ratio, rest } = shapes[shape];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let strip: Strip | null = null;
    let dead = false;
    let seen = false;
    let raf = 0;
    let last = 0;
    let fresh = false; // a new video frame, a new size or a move is waiting to be drawn
    let filmTime = -1;
    let entrance = calm || entered.current ? 1 : 0; // 0 to 1
    let offset = entrance ? rest : rest + ENTRANCE * PITCH;
    let goal: number | null = null; // where the strip is gliding to after a pull
    let hold: { id: number; mark: number; time: number; speed: number } | null = null;
    let wheelEnd: ReturnType<typeof setTimeout>;

    // The picture covers its box like object-fit: cover, so work out where it really sits
    const frame = () => {
      const box = el.getBoundingClientRect();
      const w = Math.max(box.width, box.height * ratio);
      const right = window.matchMedia("(min-width: 1280px)").matches;
      return { w, h: w / ratio, x: box.left + (box.width - w) * (right ? 1 : 0.5), y: box.top + (box.height - w / ratio) * (right ? 0 : 0.5) };
    };
    const point = (e: { clientX: number; clientY: number }, move = 0) => {
      const f = frame();
      return [((e.clientX + move - f.x) / f.w) * 2 - 1, 1 - ((e.clientY - f.y) / f.h) * 2] as const;
    };
    const size = () => {
      const f = frame();
      const w = Math.min(Math.round(f.w * Math.min(devicePixelRatio || 1, 2)), 2560);
      if (el.width !== w) {
        el.width = w;
        el.height = Math.round(w / ratio);
      }
      fresh = true;
      wake.current();
    };

    const tick = (now: number) => {
      raf = 0;
      if (dead || !strip || !seen) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (entrance < 1 && !hold && goal === null) {
        entrance = Math.min(1, entrance + dt / ENTRANCE);
        offset = rest + ENTRANCE * PITCH * (1 - entrance) ** 3.2;
        if (entrance === 1) entered.current = true;
        fresh = true;
      } else if (goal !== null && !hold) {
        offset += (goal - offset) * (1 - Math.exp(-3 * dt));
        if (Math.abs(goal - offset) < 0.0005) {
          offset = goal;
          goal = null;
        }
        fresh = true;
      }
      if (film.readyState >= 2 && film.currentTime !== filmTime) {
        filmTime = film.currentTime;
        strip.reels(film);
        fresh = true;
      }
      if (fresh) strip.draw(offset);
      fresh = false;
      if (!film.paused || entrance < 1 || goal !== null || hold) raf = requestAnimationFrame(tick);
    };
    wake.current = () => {
      if (raf || dead) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const play = () => {
      if (seen && !stoppedRef.current) film.play().then(() => wake.current()).catch(() => {});
    };

    const take = () => {
      entrance = 1;
      entered.current = true;
      goal = null;
    };
    /** Let go: carry on with the speed of the hand, and stop with a reel at the edge. */
    const release = (speed: number) => {
      const end = offset + Math.max(-9, Math.min(9, speed)) / 3;
      goal = rest + Math.round((end - rest) / PITCH) * PITCH;
      wake.current();
    };
    const down = (e: PointerEvent) => {
      if (!strip || hold || e.button !== 0) return;
      const s = strip.at(...point(e));
      if (s === null) return;
      take();
      hold = { id: e.pointerId, mark: s - offset, time: e.timeStamp, speed: 0 };
      el.setPointerCapture(e.pointerId);
      el.style.cursor = "grabbing";
      wake.current();
    };
    const move = (e: PointerEvent) => {
      if (!strip) return;
      const [x, y] = point(e);
      if (!hold) {
        el.style.cursor = strip.at(x, y) === null ? "" : "grab";
        return;
      }
      if (e.pointerId !== hold.id) return;
      const next = strip.at(x, y, true)! - hold.mark;
      const dt = Math.max(e.timeStamp - hold.time, 1) / 1000;
      hold.speed += ((next - offset) / dt - hold.speed) * Math.min(1, dt * 25);
      hold.time = e.timeStamp;
      if (Math.abs(next - offset) > 0.001) setPulled(true);
      offset = next;
      fresh = true;
    };
    const up = (e: PointerEvent) => {
      if (!hold || e.pointerId !== hold.id) return;
      const speed = e.timeStamp - hold.time > 90 ? 0 : hold.speed;
      hold = null;
      el.style.cursor = "";
      release(calm ? 0 : speed);
    };
    const wheel = (e: WheelEvent) => {
      if (!strip || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      const from = strip.at(...point(e));
      if (from === null) return;
      e.preventDefault(); // otherwise a sideways swipe leaves the page
      take();
      const [x, y] = point(e, -e.deltaX);
      offset += strip.at(x, y, true)! - from;
      fresh = true;
      setPulled(true);
      wake.current();
      clearTimeout(wheelEnd);
      wheelEnd = setTimeout(() => release(0), 140);
    };

    const still = new Image();
    still.src = `${base}/reels.jpg`;
    Promise.all([makeStrip(el, shape), still.decode()])
      .then(([made]) => {
        if (dead) return made?.free();
        if (!made) return;
        strip = made;
        strip.reels(still);
        size();
        strip.draw(offset);
        setReady(true);
        watch.observe(el);
        wake.current();
      })
      .catch(() => {});

    const watch = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) {
        play();
        wake.current();
      } else film.pause();
    });
    const resized = new ResizeObserver(size);
    resized.observe(el);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("wheel", wheel, { passive: false });
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      clearTimeout(wheelEnd);
      watch.disconnect();
      resized.disconnect();
      film.pause();
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("wheel", wheel);
      strip?.free();
    };
  }, [shape, entered]);

  const toggle = () => {
    const next = !stopped;
    stoppedRef.current = next;
    setStopped(next);
    if (next) video.current?.pause();
    else video.current?.play().then(() => wake.current()).catch(() => {});
  };

  return (
    <>
      <div className={`film-scene film-live ${ready ? "" : "pointer-events-none opacity-0"}`} aria-hidden>
        <picture>
          <source media="(max-width: 639px)" srcSet={`${base}/tall-wall.jpg`} />
          <img src={`${base}/wide-wall.jpg`} alt="" className="film-media" />
        </picture>
        <canvas ref={canvas} className="film-media" />
        <video ref={video} src={`${base}/reels.mp4`} muted loop playsInline preload="auto" tabIndex={-1} className="film-source" />
      </div>
      {ready && (
        <>
          {/* Level with the visitor count, on the other side. Wide screens have the hand cursor instead. */}
          <p
            className={`pointer-events-none absolute bottom-[104vw] left-4 flex min-h-7 items-center text-[15px] transition-opacity duration-500 sm:bottom-[57vw] sm:left-6 min-[1280px]:hidden ${pulled ? "opacity-0" : ""}`}
          >
            اسحب الشريط
          </p>
          <button
            type="button"
            onClick={toggle}
            className="absolute bottom-3 right-4 z-10 min-h-11 text-sm text-ink underline-offset-4 hover:underline sm:right-6"
          >
            {stopped ? "شغّل الفيديوهات" : "وقّف الفيديوهات"}
          </button>
        </>
      )}
    </>
  );
}
