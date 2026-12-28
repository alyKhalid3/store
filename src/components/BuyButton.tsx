import type { Product } from "@/lib/products";
import { offer, offerEndText, readyReelMessage, whatsappLink } from "@/lib/site";

type Props = { product: Product; size?: "md" | "lg"; full?: boolean; label?: string };

/** Opens WhatsApp with a ready order message. */
export function BuyButton({ product, size = "md", full = false, label }: Props) {
  const pad = size === "lg" ? "px-7 py-4 text-[17px]" : "px-4 py-2.5 text-[15px]";
  return (
    <a
      href={whatsappLink(product.orderMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-ink font-semibold text-white shadow-[inset_0_-3px_0_var(--amber)] transition hover:bg-[#163a63] ${pad} ${full ? "w-full" : ""}`}
    >
      <ChatIcon />
      {label ?? `اطلبها بـ ${product.priceUsd}$ على واتساب`}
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
      className="inline-flex w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl border-2 border-ink bg-white px-7 py-4 text-[17px] font-semibold text-ink transition hover:bg-paper"
    >
      <ChatIcon />
      اطلب ريل جاهز
    </a>
  );
}

/** "$10 (was $20)" with the offer label. */
export function Price({ product, size = "lg" }: { product: Product; size?: "md" | "lg" }) {
  const onSale = offer.active && product.regularPriceUsd > product.priceUsd;
  const end = offerEndText();
  return (
    <div>
      <div className="flex items-end gap-3">
        <p className={`font-display font-bold leading-none ${size === "lg" ? "text-6xl" : "text-3xl"}`} dir="ltr">
          ${product.priceUsd}
        </p>
        {onSale && (
          <p
            className={`pb-1 font-display text-ink-soft line-through decoration-2 ${size === "lg" ? "text-2xl" : "text-lg"}`}
            dir="ltr"
            aria-label={`بدل ${product.regularPriceUsd} دولار`}
          >
            ${product.regularPriceUsd}
          </p>
        )}
      </div>
      {onSale && (
        <p className="mt-3 inline-flex items-center rounded-full bg-amber/25 px-3 py-1 text-sm font-semibold text-amber-deep">
          {offer.label} · خصم {Math.round((1 - product.priceUsd / product.regularPriceUsd) * 100)}٪
        </p>
      )}
      {end && <p className="mt-2 text-sm text-ink-soft">{end}</p>}
    </div>
  );
}

export function TrustLine({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm text-ink-soft ${className}`}>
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
