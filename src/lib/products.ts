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
  notFor: string[];
  install: string[];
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
      "ابعت لـ Claude الكليب أو الفويس أوفر والسكربت. السكيل تختار الستايل المناسب، تعملك ستوري بورد تراجعه، وبعدها تبني فيديو ناعم ونظيف بمؤثرات صوتية متزامنة مع كل كلمة.",
    priceUsd: 10,
    regularPriceUsd: 20,
    type: "سكيل لـ Claude Code",
    styles: [
      {
        key: "A",
        name: "Amber glow",
        kind: "توكينج هيد",
        use: "عناوين متوهجة، كلمات متحركة، وشرائح شرح. للمحتوى الدافئ والراقي.",
        image: "/demo/styles/style-a-amber-glow.jpg",
      },
      {
        key: "B",
        name: "Lime 3D",
        kind: "توكينج هيد",
        use: "كلمات ثلاثية الأبعاد متوهجة تحت الذقن وكاميرا ناعمة. للتقنية والمحتوى الحماسي.",
        image: "/demo/styles/style-b-lime-3d.jpg",
      },
      {
        key: "C",
        name: "Editorial poster",
        kind: "فويس أوفر",
        use: "بوسترات تحريرية بصور أبيض وأسود وكاميرا لا تتوقف. للقصص والمحتوى التحفيزي.",
        image: "/demo/styles/style-c-editorial-poster.jpg",
      },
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
        use: "استوديو ثلاثي الأبعاد وموبايلات بتعرض فيديوهاتك. لبيع خدمة أو منتج بأفخم شكل.",
        image: "/demo/styles/style-e-premium-3d.jpg",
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
      "4 مشاريع Remotion جاهزة للستايلات الخمسة",
      "أدوات: تفريغ الكلام، الستوري بورد، فحص النعومة، قص الصور، فصل المتحدث",
      "خطوط (رخصة OFL) و20 صورة مقصوصة جاهزة",
      "مكتبة مؤثرات صوتية مجانية الحقوق (CC0)",
      "سكربت تجهيز يركّب كل شيء مرة واحدة",
    ],
    requirements: [
      "Claude Code (الترمينال أو تطبيق الديسكتوب)",
      "Node.js 20 أو أحدث، وffmpeg",
      "Python 3.10 أو أحدث",
      "إنترنت أثناء التجهيز لأول مرة",
    ],
    forWho: [
      "صناع المحتوى اللي عايزين ريلز احترافية من غير ساعات مونتاج",
      "المونتيرين اللي عايزين يسلّموا شغل أسرع لعملائهم",
      "أي حد عنده كليب أو فويس أوفر وعايز فيديو موشن جرافيك نظيف",
    ],
    notFor: [
      "اللي عايز يعدّل على تايم لاين بريمير أو كاب كات. الناتج مشروع Remotion (كود)",
      "الأجهزة الضعيفة جدًا: الستايل E ثقيل في الرندر (ريل 33 ثانية حوالي ساعتين على 4 أنوية)",
    ],
    install: [
      "# فك الملف في فولدر السكيلز",
      "unzip video-editing.zip -d ~/.claude/skills/            # macOS / Linux",
      "tar -xf video-editing.zip -C $HOME\\.claude\\skills     # Windows PowerShell",
      "",
      "# التجهيز مرة واحدة",
      "bash ~/.claude/skills/video-editing/setup.sh",
      "",
      "# بعدها في Claude Code:",
      "اعملي ريل من الكليب ده بالسكيل",
    ],
    video: {
      src: "/demo/video-skill-montage.mp4",
      poster: "/demo/video-skill-poster.jpg",
      caption: "لقطات من فيديوهات حقيقية اتعملت بالسكيل",
    },
    orderMessage: "السلام عليكم، عايز أشتري سكيل المونتاج (Video Editing skill) بسعر العرض 10$",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}
