import { NextResponse } from "next/server";

// How many browsers have the page open right now. Each open tab sends a random id every 25 seconds;
// an id not heard from for 40 seconds is dropped. No cookies, no IP address, nothing kept.
// On Vercel this needs a Redis store (Storage > Upstash). Without one it answers null and the page shows nothing:
// never replace the real number with an invented one.

const KEEP_MS = 40_000;
const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

// One local server has one memory, so testing on this computer works without Redis.
const local = new Map<string, number>();

async function count(id: string): Promise<number | null> {
  const now = Date.now();
  if (url && token) {
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify([
        ["ZADD", "here", now, id],
        ["ZREMRANGEBYSCORE", "here", 0, now - KEEP_MS],
        ["ZCARD", "here"],
      ]),
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const out: { result?: number }[] = await res.json();
    return out[2]?.result ?? null;
  }
  if (process.env.VERCEL) return null;
  local.set(id, now);
  for (const [k, t] of local) if (t < now - KEEP_MS) local.delete(k);
  return local.size;
}

export async function POST(req: Request) {
  const id = (await req.text()).slice(0, 64);
  if (!/^[0-9a-f-]{36}$/.test(id)) return NextResponse.json({ count: null }, { status: 400 });
  return NextResponse.json({ count: await count(id).catch(() => null) }, { headers: { "Cache-Control": "no-store" } });
}
