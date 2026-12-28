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

// The offer. priceUsd holds until endsAt, then every price and message goes back to regularPriceUsd by itself (see deal.ts).
// The countdown on the page runs to this same moment. Keep it a real date: do not move it to keep the urgency going.
export const offer = {
  active: true,
  // Midnight at the end of 31 December 2026, Egypt time
  endsAt: "2027-01-01T00:00:00+02:00",
};

/** Pre-filled WhatsApp text for "I make the reel for you" (Card B and the no-agent FAQ). */
export const readyReelMessage = "السلام عليكم، عايز ريل جاهز لمشروعي";

/** wa.me link with a ready message, so the visitor only has to press send. */
export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
