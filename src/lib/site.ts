// Global store settings: brand, WhatsApp ordering and the current offer.

export const site = {
  name: "aly.build",
  tagline: "سكيلز للذكاء الاصطناعي مبنية من شغل حقيقي",
  description:
    "سكيل المونتاج بالذكاء الاصطناعي، بتشتغل مع Claude Code وCodex وAntigravity: ابعت الكليب أو الفويس أوفر، والوكيل بيختار الستايل ويعمل ستوري بورد ويبني فيديو ناعم ونظيف بمؤثرات صوتية. أو اطلب مني ريل جاهز.",
  author: "Ali Elzeary",
  // Orders are taken on WhatsApp. International format, digits only (used in wa.me links).
  whatsapp: "201023129345",
  whatsappDisplay: "+20 102 312 9345",
  links: {
    linkedin: "https://www.linkedin.com/in/aly-khalid",
  },
};

// The launch offer. Keep it true: when the offer ends, set priceUsd to regularPriceUsd (or set active: false).
// endsAt: an ISO date ("2026-12-31") shows "العرض حتى ..." on the page; leave "" for no date.
export const offer = {
  active: true,
  label: "سعر الإطلاق لفترة محدودة",
  endsAt: "",
};

/** Pre-filled WhatsApp text for "I make the reel for you" (Card B and the no-agent FAQ). */
export const readyReelMessage = "السلام عليكم، عايز ريل جاهز لمشروعي";

/** wa.me link with a ready message, so the visitor only has to press send. */
export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function offerEndText(): string | null {
  if (!offer.active || !offer.endsAt) return null;
  const d = new Date(`${offer.endsAt}T23:59:00+02:00`);
  return `العرض حتى ${d.toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Cairo" })}`;
}
