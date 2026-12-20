// Product catalog. Orders are taken on WhatsApp (see site.ts).
// Every claim here must be true of the shipped product. No invented numbers, reviews or urgency.

export type DemoLine =
  | { kind: "cmd"; text: string } // what the user types
  | { kind: "step"; text: string } // what the skill is doing
  | { kind: "out"; text: string }; // the result

export type Style = { key: string; name: string; kind: string; use: string; image: string };

export type Product = {
  slug: string;
  name: string;
  nameEn: string;
  short: string;
  priceUsd: number;
  /** The normal price, shown struck through while the offer runs. */
  regularPriceUsd: number;
  type: string;
  styles: Style[];
  features: string[];
  includes: string[];
  requirements: string[];
  forWho: string[];
  runsOn: string[];
  video?: { src: string; poster: string; caption: string };
  demo?: DemoLine[];
  /** Message pre-filled in WhatsApp when the visitor presses Buy. */
  orderMessage: string;
};

export const products: Product[] = [
  {
    slug: "video-editing",
    name: "سكيل المونتاج",
    nameEn: "Video Editing skill",
    short:
      "أرسل للوكيل الكليب أو الفويس أوفر والسكربت. السكيل تختار الستايل المناسب، تسوي لك ستوري بورد تراجعه، وبعدها تبني فيديو ناعم ونظيف بمؤثرات صوتية متزامنة مع كل كلمة.",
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
      },
      {
        key: "E",
        name: "Premium 3D",
        kind: "فويس أوفر · 60 fps",
        use: "استوديو ثلاثي الأبعاد وموبايلات تعرض فيديوهاتك. لبيع خدمة أو منتج بأفخم شكل.",
        image: "/demo/styles/style-e-premium-3d.jpg",
      },
      {
        key: "G",
        name: "Cobalt Glass Daylight",
        kind: "فويس أوفر · 60 fps",
        use: "استوديو نهاري فاتح، أجسام ثلاثية الأبعاد من زجاج وكروم بلون أزرق كوبالت، وكلمات عربية كبيرة بعمق. لبيع منتج أو خدمة بشكل نظيف وسريع.",
        image: "/demo/styles/style-g-cobalt-glass.jpg",
      },
      {
        key: "H",
        name: "Stone Gallery",
        kind: "فويس أوفر · 60 fps",
        use: "معرض حجري دافي، منحوتات على قواعد، ولون زمردي واحد مع خطوط عربية عريضة في الوسط. للنصايح والمحتوى التعليمي بشكل سينمائي.",
        image: "/demo/styles/style-h-stone-gallery.jpg",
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
      "سكربت تجهيز يركّب كل شيء مرة واحدة",
    ],
    requirements: [
      "وكيل ذكاء اصطناعي واحد: Claude Code أو Codex أو Antigravity",
      "Node.js 20 أو أحدث، وffmpeg",
      "Python 3.10 أو أحدث",
      "إنترنت أثناء التجهيز لأول مرة",
    ],
    forWho: [
      "صناع المحتوى اللي يبون ريلز احترافية بدون ساعات مونتاج",
      "المونتيرين اللي يبون يسلّمون شغلهم أسرع لعملائهم",
      "أي أحد عنده كليب أو فويس أوفر ويبي فيديو موشن جرافيك نظيف",
    ],
    runsOn: [
      "Remotion: فيديو جاهز بالرندر مباشرة",
      "After Effects",
    ],
    video: {
      src: "/demo/video-skill-montage.mp4",
      poster: "/demo/video-skill-poster.jpg",
      caption: "لقطات من فيديوهات حقيقية مسوّاة بالسكيل",
    },
    orderMessage: "السلام عليكم، عايز أشتري سكيل المونتاج (Video Editing skill) بسعر العرض 10$",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
