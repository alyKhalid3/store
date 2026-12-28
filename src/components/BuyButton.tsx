import type { Product } from "@/lib/products";
import { Countdown } from "@/components/Countdown";
import { getDeal } from "@/lib/deal";
import { readyReelMessage, whatsappLink } from "@/lib/site";

type Props = { product: Product; size?: "md" | "lg"; full?: boolean; label?: "short" | "order"; onAccent?: boolean };

/** Opens WhatsApp with a ready order message, at today's price. */
export async function BuyButton({ product, size = "md", full = false, label, onAccent = false }: Props) {
  const deal = await getDeal(product);
  const text = label === "short" ? `اشتري بـ ${deal.price}$` : label === "order" ? "اطلبها على واتساب" : `اطلبها بـ ${deal.price}$ على واتساب`;
  const pad = size === "lg" ? "px-7 py-4 text-[17px]" : "px-4 py-2.5 text-[15px]";
  const color = onAccent ? "bg-raise text-accent-deep hover:bg-white" : "bg-accent text-white hover:bg-accent-deep";
  return (
    <a
      href={whatsappLink(deal.onSale ? product.orderMessage : product.regularOrderMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-xl font-semibold transition active:translate-y-px ${color} ${pad} ${full ? "w-full" : ""}`}
    >
      <ChatIcon />
      {text}
    </a>
  );
}

/** Opens WhatsApp with the "make the reel for me" message. Outlined, so the skill stays the main button. */
export function ReadyReelButton() {
  return (
    <a
      href={whatsappLink(readyReelMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl border-[1.5px] border-accent px-7 py-4 text-[17px] font-semibold text-accent-deep transition hover:bg-accent/8 active:translate-y-px"
    >
      <ChatIcon />
      اطلب ريل جاهز
    </a>
  );
}

/** Today's price, with the normal one struck through and the end date while the offer runs. */
export async function Price({ product, size = "lg", note = true }: { product: Product; size?: "sm" | "md" | "lg"; note?: boolean }) {
  const deal = await getDeal(product);
  const now = { sm: "text-2xl", md: "text-4xl", lg: "text-5xl" }[size];
  const was = { sm: "text-sm", md: "text-xl", lg: "text-2xl" }[size];
  return (
    <div>
      <div className="flex items-end justify-end gap-3" dir="ltr">
        {deal.onSale && (
          <p className={`pb-1 line-through decoration-2 opacity-70 ${was}`}>
            <span className="sr-only">بدل </span>${deal.regular}
          </p>
        )}
        <p className={`font-bold leading-none ${now}`}>${deal.price}</p>
      </div>
      {deal.onSale && note && (
        <p className="mt-2.5 text-[15px] font-semibold">
          خصم {deal.percent}٪ لحد {deal.endText}
        </p>
      )}
    </div>
  );
}

/** Time left in the offer. Gone once it ends. */
export async function OfferTimer({ product }: { product: Product }) {
  const deal = await getDeal(product);
  return deal.onSale ? <Countdown endsAt={deal.endsAt} endText={deal.endText} /> : null;
}

export function TrustLine({ className = "" }: { className?: string }) {
  return (
    <p className={`text-[15px] ${className}`}>
      دفعة واحدة من غير اشتراك. بتكلمني مباشرة على واتساب، وبعد الدفع يوصلك ملف السكيل.
    </p>
  );
}

function ChatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 20.5l1.4-4.1A8.5 8.5 0 1 1 8 19.3z" />
    </svg>
  );
}
