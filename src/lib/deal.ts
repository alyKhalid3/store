import { cacheLife } from "next/cache";
import type { Product } from "@/lib/products";
import { offer } from "@/lib/site";

export type Deal = { onSale: boolean; price: number; regular: number; percent: number; endsAt: number; endText: string };

/**
 * Today's price. While the offer runs it is priceUsd; once offer.endsAt passes, it is regularPriceUsd by itself,
 * on every price, button and WhatsApp message. The page re-checks each minute and is never more than 5 minutes behind.
 */
export async function getDeal(product: Pick<Product, "priceUsd" | "regularPriceUsd">): Promise<Deal> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 60, expire: 300 });
  const endsAt = Date.parse(offer.endsAt);
  const { priceUsd, regularPriceUsd: regular } = product;
  const onSale = offer.active && regular > priceUsd && Date.now() < endsAt;
  return {
    onSale,
    price: onSale ? priceUsd : regular,
    regular,
    percent: Math.round((1 - priceUsd / regular) * 100),
    endsAt,
    // The last day of the offer: one second before it ends
    endText: new Date(endsAt - 1000).toLocaleDateString("ar-EG-u-nu-latn", { day: "numeric", month: "long", timeZone: "Africa/Cairo" }),
  };
}
