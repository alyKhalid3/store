import { products } from "@/lib/products";
import { ReelVideo } from "@/components/ReelVideo";
import { BuyButton, Price, TrustLine } from "@/components/BuyButton";
import { whatsappLink } from "@/lib/site";

// One product for now: the Video Editing skill.
const [p] = products;

// The AI agents the skill works with. "Works with" only: not every agent is tested yet.
const agents = ["Claude Code", "Codex", "Antigravity"];

const needs = [
  { icon: "computer", t: "جهاز كمبيوتر", d: "ويندوز أو ماك." },
  {
    icon: "agent",
    t: "وكيل ذكاء اصطناعي واحد",
    d: "Claude Code أو Codex أو Antigravity. كل واحد له حساب أو اشتراك خاص فيه، وهذا منفصل عن الـ 10 دولار حق السكيل.",
  },
  { icon: "node", t: "Node.js وأدوات مجانية", d: "كلها مجانية، وأرسل لك خطوات التجهيز مع السكيل." },
] as const;

const steps = [
  ["تفهم الفيديو", "تقرأ الكليب أو الفويس والسكربت، وتطلّع توقيت كل كلمة، وتحدد النبرة والجمهور."],
  ["تختار الستايل", "من الستايلات الجاهزة أو تسوي لك ستايل جديد على هويتك، وتختار الألوان المناسبة. بدون ما تسألك."],
  ["ستوري بورد تراجعه", "صورة لكل مشهد ولكل انتقال، بالكلام والصور والصوت. ما فيه مونتاج قبل موافقتك."],
  ["تبني وتفحص", "تبني الفيديو، وتفحص نعومة الحركة والانتقالات والنصوص والصوت قبل ما تسلّمه."],
];

const faqs: { q: string; a: string; link?: { label: string; href: string } }[] = [
  {
    q: "كيف أشتري؟",
    a: "اضغط زر الشراء، ويفتح لك واتساب برسالة جاهزة. أرسلها وأرد عليك بطرق الدفع المتاحة، وبعد الدفع يوصلك ملف السكيل.",
  },
  {
    q: "لازم أدفع اشتراك Claude؟",
    a: "لا. أي وكيل من الثلاثة يكفي: Claude Code أو Codex أو Antigravity. كل واحد له تسعيره الخاص، وهذا منفصل عن سعر السكيل.",
  },
  {
    q: "أقدر أستخدمها مع Codex أو Antigravity؟",
    a: "إيه، تشتغل مع Claude Code وCodex وAntigravity. تحط فولدر السكيل في المكان اللي يقرأ منه الوكيل السكيلز أو التعليمات، وأرسل لك الخطوات بالضبط لكل وكيل مع السكيل.",
  },
  {
    q: "ما عندي أي وكيل. وش أسوي؟",
    a: "أسوي لك الريل جاهز. كلمني على واتساب.",
    link: {
      label: "كلمني على واتساب",
      href: whatsappLink("السلام عليكم، ما عندي وكيل ذكاء اصطناعي وأبي تسوي لي ريل جاهز"),
    },
  },
  {
    q: "لازم أكون فاهم مونتاج أو برمجة؟",
    a: "لا. أنت ترسل الكليب أو الفويس والسكربت، والوكيل يسوي الشغل. بس تحتاج تركّب الأدوات مرة وحدة، والسكيل فيها سكربت تجهيز يسوي هذا.",
  },
  {
    q: "تشتغل بالعربي؟",
    a: "إيه. عربي وإنجليزي، والنص العربي ينضبط في المنتصف أو على اليمين. الستايل D مسوّى أصلًا لفيديوهات الشرح بالعربي.",
  },
  {
    q: "أقدر أستخدم الفيديوهات تجاريًا أو أسويها لعملاء؟",
    a: "إيه، الفيديوهات اللي تسويها ملكك. المؤثرات الصوتية المرفقة مجانية الحقوق (CC0) والخطوط برخصة OFL. ممنوع تبيع أو تشارك ملف السكيل نفسه.",
  },
  {
    q: "فيه أي رخصة لازم أعرفها؟",
    a: "السكيل مبنية على Remotion، وهو مجاني للأفراد وللشركات إلى 3 أشخاص. الشركات الأكبر تحتاج رخصة شركة من Remotion.",
  },
  {
    q: "كم ياخذ الرندر؟",
    a: "يعتمد على الستايل وجهازك. الستايل D أسرع بكثير، والستايلات ثلاثية الأبعاد (E وG وH) أثقل: ريل 33 ثانية بستايل E ياخذ تقريبًا ساعتين على 4 أنوية.",
  },
  {
    q: "لو علقت في شي؟",
    a: "كلمني على نفس رقم الواتساب وأساعدك تشغّلها.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero: price and the real output up front */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="blueprint pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:pb-20 lg:pt-16">
          <div>
            <p className="text-sm font-semibold text-amber-deep">
              {p.type} · <span dir="ltr">{p.nameEn}</span>
            </p>
            <h1 className="mt-3 font-display text-[38px] font-bold leading-[1.25] sm:text-[56px]">
              ريلز احترافية،
              <br />
              و<span className="text-amber-deep">الذكاء الاصطناعي</span> يسوي المونتاج بدالك.
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-ink-soft">تشتغل مع:</span>
              {agents.map((a) => (
                <span key={a} dir="ltr" className="rounded-full border border-line bg-white px-3 py-1 font-semibold text-ink">
                  {a}
                </span>
              ))}
            </div>
            <p className="mt-5 max-w-[36rem] text-lg leading-relaxed text-ink-soft">{p.short}</p>

            <div className="mt-8 rounded-2xl border border-line bg-white/90 p-5 sm:max-w-md">
              <Price product={p} />
              <div className="mt-5">
                <BuyButton product={p} size="lg" full />
              </div>
              <TrustLine className="mt-3" />
            </div>

            <ul className="mt-8 grid max-w-md grid-cols-3 gap-4 text-sm">
              <li>
                <p className="font-display text-2xl font-bold" dir="ltr">+5</p>
                <p className="text-ink-soft">ستايلات وأكثر</p>
              </li>
              <li>
                <p className="font-display text-2xl font-bold">عربي</p>
                <p className="text-ink-soft">وإنجليزي</p>
              </li>
              <li>
                <p className="font-display text-2xl font-bold" dir="ltr">9:16</p>
                <p className="text-ink-soft">ريلز وتيك توك</p>
              </li>
            </ul>
          </div>
          {p.video && (
            <figure>
              <ReelVideo src={p.video.src} poster={p.video.poster} label={`فيديو توضيحي: ${p.name}`} sound={false} />
              <figcaption className="mt-4 text-center text-sm text-ink-soft">{p.video.caption}</figcaption>
            </figure>
          )}
        </div>
      </section>

      {/* What you need: said up front so nobody thinks they must subscribe to one AI */}
      <section id="needs" className="scroll-mt-16 border-b border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-14">
          <h2 className="font-display text-3xl font-bold">وش تحتاج؟</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {needs.map((n) => (
              <li key={n.t} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-paper text-ink">
                  <NeedIcon name={n.icon} />
                </span>
                <div>
                  <h3 className="font-semibold">{n.t}</h3>
                  <p className="mt-1 text-ink-soft">{n.d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The styles, with real contact sheets */}
      <section id="styles" className="scroll-mt-16">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">ستايلات جاهزة، وتقدر تسوي غيرها كثير</h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">
            هذي أمثلة من الستايلات الجاهزة، لقطات من فيديوهات حقيقية. السكيل مو محصورة فيها: اطلب أي ستايل أو هوية وهي تبنيه بنفس النعومة.
          </p>
          <div className="mt-10 space-y-8">
            {p.styles.map((s) => (
              <article key={s.key} className="overflow-hidden rounded-2xl border border-line bg-white">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-5 pt-5 sm:px-7">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink font-display text-sm font-bold text-amber">{s.key}</span>
                  <h3 className="font-display text-xl font-bold" dir="ltr">{s.name}</h3>
                  <span className="text-sm text-ink-soft">{s.kind}</span>
                </div>
                <p className="px-5 pt-2 text-ink-soft sm:px-7">{s.use}</p>
                {/* Wide sheet: scrolls sideways on phones so the frames stay readable */}
                <div className="mt-4 overflow-x-auto bg-[#111]" dir="ltr">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={s.image}
                    alt={`لقطات من فيديو بستايل ${s.name}`}
                    loading="lazy"
                    className="block h-[240px] w-auto max-w-none sm:h-auto sm:w-full sm:max-w-full"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <h2 className="font-display text-3xl font-bold">كيف تشتغل؟</h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">الوكيل يشغّل السكيل على جهازك، وهي تمشي على هالخطوات:</p>
          <ol className="mt-10 grid gap-8 md:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-4 md:block">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/20 font-display font-bold">
                  {i + 1}
                </span>
                <div className="md:mt-4">
                  <h3 className="font-semibold">{t}</h3>
                  <p className="mt-1 text-ink-soft">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What you get + price */}
      <section id="buy" className="scroll-mt-16">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <div className="grid gap-10 rounded-2xl border border-line bg-white p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="font-display text-3xl font-bold sm:text-4xl">وش تسوي السكيل؟</h2>
              <ul className="mt-7 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-between rounded-xl bg-paper p-6 sm:p-7">
              <div>
                <Price product={p} />
                <h3 className="mt-7 font-semibold">داخل السكيل</h3>
                <ul className="mt-2 space-y-1.5 text-[15px] text-ink-soft">
                  {p.includes.map((i) => <li key={i}>• {i}</li>)}
                </ul>
              </div>
              <div className="mt-8 space-y-3">
                <BuyButton product={p} size="lg" full />
                <TrustLine className="text-center" />
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="font-display text-xl font-bold">مناسبة لـ</h3>
              <ul className="mt-3 space-y-2 text-ink-soft">
                {p.forWho.map((r) => <li key={r}>✓ {r}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold">المتطلبات بالتفصيل</h3>
              <ul className="mt-3 space-y-2 text-ink-soft">
                {p.requirements.map((r) => <li key={r}>• {r}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold">تشتغل على</h3>
              <ul className="mt-3 space-y-2 text-ink-soft">
                {p.runsOn.map((r) => <li key={r}>✓ {r}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-16 px-4 pb-16 sm:px-6 lg:pb-20">
        <h2 className="font-display text-3xl font-bold">أسئلة قبل ما تشتري</h2>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-2xl leading-none text-ink-soft transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[62ch] text-ink-soft">{f.a}</p>
              {f.link && (
                <a
                  href={f.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block font-semibold text-amber-deep underline underline-offset-4 hover:text-ink"
                >
                  {f.link.label}
                </a>
              )}
            </details>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <Price product={p} size="md" />
          <BuyButton product={p} size="lg" />
        </div>
      </section>

      {/* Mobile buy bar: the button is always one tap away */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 py-3 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-baseline gap-2" dir="ltr">
            <p className="font-display text-2xl font-bold leading-none">${p.priceUsd}</p>
            <p className="text-sm text-ink-soft line-through">${p.regularPriceUsd}</p>
          </div>
          <BuyButton product={p} label="اطلبها على واتساب" />
        </div>
      </div>
    </>
  );
}

function Check() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden className="mt-0.5 shrink-0">
      <circle cx="11" cy="11" r="10" fill="var(--paper)" stroke="var(--line)" />
      <path d="M6.5 11.2l3 3 6-6" fill="none" stroke="var(--amber-deep)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function NeedIcon({ name }: { name: "computer" | "agent" | "node" }) {
  const common = { width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "computer")
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    );
  if (name === "agent")
    return (
      <svg {...common}>
        <path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z" />
        <path d="M18 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
      <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
    </svg>
  );
}
