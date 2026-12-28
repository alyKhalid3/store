// Product catalog. Orders are taken on WhatsApp (see site.ts).
// Every claim here must be true of the shipped product. No invented numbers, reviews or urgency.

export type DemoLine =
  | { kind: "cmd"; text: string } // what the user types
  | { kind: "step"; text: string } // what the skill is doing
  | { kind: "out"; text: string }; // the result

export type Style = { key: string; name: string; kind: string; use: string; image: string; width: number; height: number };

/** A full video made with the skill, playable on the page. */
export type Reel = { name: string; kind: string; use: string; note?: string; src: string; poster: string; wide?: boolean };

export type Product = {
  slug: string;
  name: string;
  nameEn: string;
  short: string;
  /** Price while the offer in site.ts runs. */
  priceUsd: number;
  /** The normal price: struck through while the offer runs, the only price after it. */
  regularPriceUsd: number;
  type: string;
  styles: Style[];
  reels: Reel[];
  features: string[];
  includes: string[];
  requirements: string[];
  forWho: string[];
  runsOn: string[];
  video?: { src: string; poster: string; caption: string };
  demo?: DemoLine[];
  /** Messages pre-filled in WhatsApp when the visitor presses Buy: during the offer, and after it. */
  orderMessage: string;
  regularOrderMessage: string;
};

export const products: Product[] = [
  {
    slug: "video-editing",
    name: "سكيل المونتاج",
    nameEn: "Video Editing skill",
    short:
      "ابعت للوكيل الكليب أو الفويس أوفر والسكريبت. السكيل بتختار الستايل المناسب، وبتعملك ستوري بورد تراجعه، وبعدها بتبني فيديو ناعم ونظيف بمؤثرات صوتية متزامنة مع كل كلمة.",
    priceUsd: 10,
    regularPriceUsd: 20,
    type: "سكيل لوكلاء الذكاء الاصطناعي",
    styles: [
      {
        key: "D",
        name: "Clean slides",
        kind: "فويس أوفر · عربي أو إنجليزي",
        use: "مشاهد نظيفة، كلمات تظهر بوضوح، وصورة لكل جملة. للشرح وتطوير الذات.",
        image: "/demo/styles/style-d-clean-slide.jpg",
        width: 1764,
        height: 388,
      },
      {
        key: "G",
        name: "Cobalt Glass Daylight",
        kind: "فويس أوفر · 60 fps",
        use: "استوديو نهاري فاتح، أجسام ثلاثية الأبعاد من زجاج وكروم بلون أزرق كوبالت، وكلمات عربية كبيرة بعمق. لبيع منتج أو خدمة بشكل نظيف وسريع.",
        image: "/demo/styles/style-g-cobalt-glass.jpg",
        width: 2636,
        height: 420,
      },
      {
        key: "H",
        name: "Stone Gallery",
        kind: "فويس أوفر · 60 fps",
        use: "معرض حجري دافي، منحوتات على قواعد، ولون زمردي واحد مع خطوط عربية عريضة في الوسط. للنصايح والمحتوى التعليمي بشكل سينمائي.",
        image: "/demo/styles/style-h-stone-gallery.jpg",
        width: 2876,
        height: 420,
      },
    ],
    reels: [
      {
        name: "Documentary",
        kind: "وثائقي · فيديو عريض 16:9",
        use: "قصة حقيقية براوي واحد، وكاميرا بتتحرك جوه صور واقعية كأنها لقطة واحدة ما بتقطعش. للقصص والتاريخ وقنوات يوتيوب.",
        note: "الستايل ده بس محتاج Adobe After Effects (اشتراك منفصل) وحساب Gemini للصور. اتجرب على نسخة 2022 على ويندوز.",
        src: "/demo/reels/documentary.mp4",
        poster: "/demo/reels/documentary.jpg",
        wide: true,
      },
      {
        name: "ڤيلورا",
        kind: "إعلان منتج",
        use: "أوضة واحدة بتتغيّر مع كل كوفرتة.",
        src: "/demo/reels/velora.mp4",
        poster: "/demo/reels/velora.jpg",
      },
      {
        name: "أربع ريلز بأداة واحدة",
        kind: "أربع ستايلات في ريل",
        use: "أربع ريلز مختلفة، كلها معمولة بنفس السكيل.",
        src: "/demo/reels/four-reels.mp4",
        poster: "/demo/reels/four-reels.jpg",
      },
      {
        name: "القهوة",
        kind: "إعلان بمشهد 3D",
        use: "نفس الجملة 3 مرات، وكل مرة بشكل أقوى.",
        src: "/demo/reels/coffee.mp4",
        poster: "/demo/reels/coffee.jpg",
      },
    ],
    features: [
      "تختار الستايل والألوان بنفسها من كلامك وموضوعك، من غير ما تسألك",
      "ستوري بورد كامل قبل أي مونتاج: صورة لكل مشهد ولكل انتقال، تراجعه وتوافق عليه",
      "كل كلمة تظهر على الشاشة في نفس لحظة نطقها (توقيت الكلمات بالذكاء الاصطناعي)",
      "عربي وإنجليزي، والنص العربي دايمًا في المنتصف أو على اليمين",
      "تصميم صوتي بمؤثرات فقط، متزامن مع الصورة، ومضبوط على مستوى صوت مناسب للسوشيال",
      "فحوصات جودة قبل التسليم: نعومة حركة الكاميرا، الانتقالات، والنصوص",
    ],
    includes: [
      "ملف السكيل (SKILL.md) بكل قواعد الستايلات",
      "مشاريع جاهزة للستايلات الأساسية، تبني عليها أي ستايل جديد",
      "أدوات: تفريغ الكلام، الستوري بورد، فحص النعومة، قص الصور، فصل المتحدث",
      "خطوط (رخصة OFL) و20 صورة مقصوصة جاهزة",
      "مكتبة مؤثرات صوتية مجانية الحقوق (CC0)",
      "سكريبت تجهيز بيركّب كل حاجة مرة واحدة",
    ],
    requirements: [
      "وكيل ذكاء اصطناعي واحد: Claude Code أو Codex أو Antigravity",
      "Node.js 20 أو أحدث، وffmpeg",
      "Python 3.10 أو أحدث",
      "إنترنت أثناء التجهيز لأول مرة",
    ],
    forWho: [
      "صناع المحتوى اللي عايزين ريلز احترافية من غير ساعات مونتاج",
      "المونتيرين اللي عايزين يسلّموا شغلهم أسرع لعملائهم",
      "أي حد عنده كليب أو فويس أوفر وعايز فيديو موشن جرافيك نظيف",
    ],
    runsOn: [
      "Remotion: فيديو جاهز بالرندر مباشرة",
      "After Effects",
    ],
    video: {
      src: "/demo/video-skill-montage.mp4",
      poster: "/demo/video-skill-poster.jpg",
      caption: "لقطات من فيديوهات حقيقية معمولة بالسكيل",
    },
    orderMessage: "السلام عليكم، عايز أشتري سكيل المونتاج بسعر العرض 10$",
    regularOrderMessage: "السلام عليكم، عايز أشتري سكيل المونتاج بسعر 20$",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
