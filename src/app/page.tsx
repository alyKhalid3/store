import { products } from "@/lib/products";
import { BuyBar } from "@/components/BuyBar";
import { Here } from "@/components/Here";
import { FilmHero } from "@/components/FilmHero";
import { BuyButton, OfferTimer, Price, ReadyReelButton, TrustLine } from "@/components/BuyButton";
import { readyReelMessage, whatsappLink } from "@/lib/site";

// One product for now: the Video Editing skill.
const [p] = products;

// The AI agents the skill works with. "Works with" only: not every agent is tested yet.
const agents = ["Claude Code", "Codex", "Antigravity"];

const needs = [
  ["جهاز كمبيوتر", "ويندوز أو ماك."],
  ["Node.js وأدوات مجانية", "كلها مجانية، وهبعتلك خطوات التجهيز مع السكيل."],
];

const steps = [
  ["بتفهم الفيديو", "بتقرا الكليب أو الفويس والسكريبت، وتطلّع توقيت كل كلمة، وتحدد النبرة والجمهور."],
  ["بتختار الستايل", "من الستايلات الجاهزة أو بتعملك ستايل جديد على هويتك، وبتختار الألوان المناسبة. من غير ما تسألك."],
  ["ستوري بورد تراجعه", "صورة لكل مشهد ولكل انتقال، بالكلام والصور والصوت. مفيش مونتاج قبل موافقتك."],
  ["بتبني وتفحص", "بتبني الفيديو، وتفحص نعومة الحركة والانتقالات والنصوص والصوت قبل ما تسلّمه."],
];

const faqs: { q: string; a: string; link?: { label: string; href: string } }[] = [
  {
    q: "أشتري إزاي؟",
    a: "اضغط زرار الشراء، وهيفتحلك واتساب برسالة جاهزة. ابعتها وأنا هرد عليك بطرق الدفع المتاحة، وبعد الدفع يوصلك ملف السكيل.",
  },
  {
    q: "أقدر أدفع بالجنيه؟",
    a: "أيوه، فودافون كاش أو إنستاباي، بنفس السعر بسعر الصرف يوم الدفع.",
  },
  {
    q: "بتفرق إيه السكيل عن الريل الجاهز؟",
    a: "السكيل بتعمل بيها ريلز كتير بنفسك. الريل الجاهز أنا اللي بعمله وبسلّمهولك.",
  },
  {
    q: "لازم أدفع اشتراك Claude؟",
    a: "لا. أي وكيل من التلاتة يكفي: Claude Code أو Codex أو Antigravity. كل واحد ليه أسعاره الخاصة، وده منفصل عن سعر السكيل.",
  },
  {
    q: "أقدر أستخدمها مع Codex أو Antigravity؟",
    a: "معمولة إنها تشتغل مع أي وكيل بيقدر يشغّل أوامر على جهازك، زي Claude Code وCodex وAntigravity. لو واجهتك مشكلة في التشغيل، كلمني وأساعدك.",
  },
  {
    q: "معنديش أي وكيل. أعمل إيه؟",
    a: "أنا أعملك الريل جاهز. كلمني على واتساب.",
    link: { label: "اطلب ريل جاهز على واتساب", href: whatsappLink(readyReelMessage) },
  },
  {
    q: "لازم أكون فاهم مونتاج أو برمجة؟",
    a: "لا. إنت بتبعت الكليب أو الفويس والسكريبت، والوكيل بيعمل الشغل. محتاج بس تركّب الأدوات مرة واحدة، والسكيل فيها سكريبت تجهيز بيعمل ده.",
  },
  {
    q: "بتشتغل بالعربي؟",
    a: "أيوه. عربي وإنجليزي، والنص العربي بيتظبط في المنتصف أو على اليمين. الستايل D معمول أصلًا لفيديوهات الشرح بالعربي.",
  },
  {
    q: "أقدر أستخدم الفيديوهات تجاريًا أو أعملها لعملاء؟",
    a: "أيوه، الفيديوهات اللي بتعملها ملكك. المؤثرات الصوتية المرفقة مجانية الحقوق (CC0) والخطوط برخصة OFL. ممنوع تبيع أو تشارك ملف السكيل نفسه.",
  },
  {
    q: "في أي رخصة لازم أعرفها؟",
    a: "السكيل مبنية على Remotion، وده مجاني للأفراد وللشركات لحد 3 أشخاص. الشركات الأكبر محتاجة رخصة شركة من Remotion.",
  },
  {
    q: "الرندر بياخد وقت قد إيه؟",
    a: "على حسب الستايل وجهازك. الستايل D أسرع بكتير، والستايلات ثلاثية الأبعاد (G وH) أتقل: ريل 3D مدته 33 ثانية بياخد حوالي ساعتين على 4 أنوية. وفي ستايل Documentary، الدقيقة بتاخد من ساعة لساعتين على كارت RTX 3050.",
  },
  {
    q: "لو وقفت في حاجة؟",
    a: "كلمني على نفس رقم الواتساب وأنا أساعدك تشغّلها.",
  },
];

const wrap = "mx-auto max-w-[1200px] px-4 sm:px-6";
const h2 = "font-display text-[1.7rem] font-semibold leading-[1.45] sm:text-4xl sm:leading-[1.4]";

export default function Home() {
  const wide = p.reels.filter((r) => r.wide);
  const tall = p.reels.filter((r) => !r.wide);
  const details: [string, string[]][] = [
    ["جوّه السكيل", p.includes],
    ["المتطلبات بالتفصيل", p.requirements],
    ["مناسبة لـ", p.forWho],
    ["بتشتغل على", p.runsOn],
  ];

  return (
    <>
      {/* Opening: the offer on an empty wall, beside a film strip of real reels that glides in and stops */}
      <section id="opening" className="film-hero">
        <FilmHero />
        <div className="pointer-events-none mx-auto w-full max-w-[1520px] px-4 pt-7 sm:px-6 sm:pt-12 min-[1280px]:pb-[clamp(3.25rem,4.6vw,6.5rem)] min-[1280px]:pt-0">
          <div className="film-text pointer-events-auto min-[1280px]:max-w-[29.5vw] 2xl:max-w-[30rem]">
            <h1>
              <span className="block text-[clamp(2.4rem,3.7vw,3.7rem)] font-bold leading-[1.25]">ريلز احترافية،</span>
              <span className="mt-1 block text-[clamp(1.2rem,1.65vw,1.65rem)] font-medium leading-[1.5]">والذكاء الاصطناعي بيعمل المونتاج بدالك.</span>
            </h1>
            <p className="mt-3 max-w-[34rem] leading-[1.7]">
              ابعت للوكيل الكليب أو الفويس أوفر والسكريبت. السكيل بتعملك ستوري بورد تراجعه، وبعدها بتبني الفيديو.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-4">
              <div className="w-full sm:w-auto"><BuyButton product={p} size="lg" full /></div>
              <div className="flex w-full flex-wrap items-center gap-x-7 gap-y-3">
                <Price product={p} size="md" note={false} />
                <OfferTimer product={p} />
              </div>
            </div>
          </div>
          {/* Wide screens: on the bottom line, beside the pause button */}
          <div className="mt-3 min-[1280px]:absolute min-[1280px]:bottom-5 min-[1280px]:right-44 min-[1280px]:mt-0"><Here /></div>
        </div>
      </section>

      {/* Two paths, then what you need: said up front so nobody thinks they must subscribe to one AI */}
      <section id="paths" className={`${wrap} scroll-mt-16 pt-12 lg:pt-16`}>
        <h2 className={h2}>اختار اللي يناسبك</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-[1.35fr_1fr]">
          <article className="rise flex flex-col rounded-2xl bg-raise p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold">اعمل الريل بنفسك</h3>
            <div className="mb-6 mt-5 grid flex-1 content-start gap-x-8 gap-y-4 sm:grid-cols-[auto_1fr]">
              <Price product={p} />
              <div className="space-y-2 text-ink-soft">
                <p>الدفع بالدولار أو بالجنيه المصري (فودافون كاش أو إنستاباي)</p>
                <p>محتاج كمبيوتر ووكيل ذكاء اصطناعي واحد: Claude Code أو Codex أو Antigravity.</p>
              </div>
            </div>
            <BuyButton product={p} size="lg" full label="order" />
          </article>
          <article className="rise flex flex-col rounded-2xl border border-line p-6 sm:p-8">
            <h3 className="font-display text-2xl font-semibold">أنا أعملك الريل</h3>
            <div className="mb-6 mt-5 flex-1 space-y-2">
              <p className="text-lg font-semibold">ابعتلي فكرتك أو السكريبت، وأقولك السعر والميعاد</p>
              <p className="text-ink-soft">لو معندكش وكيل ذكاء اصطناعي، أو معندكش وقت.</p>
            </div>
            <ReadyReelButton />
          </article>
        </div>

        <div id="needs" className="mt-12 scroll-mt-20 lg:mt-14">
          <h2 className="font-display text-xl font-semibold">محتاج إيه؟</h2>
          <dl className="mt-4 grid gap-x-10 gap-y-5 md:grid-cols-[1.7fr_0.8fr_1.2fr]">
            <div>
              <dt className="font-semibold">وكيل ذكاء اصطناعي واحد يكفي</dt>
              <dd className="text-ink-soft">
                {agents.join(" أو ")}. كل واحد ليه حساب أو اشتراك خاص بيه، وده منفصل عن سعر السكيل.
              </dd>
            </div>
            {needs.map(([t, d]) => (
              <div key={t}>
                <dt className="font-semibold">{t}</dt>
                <dd className="text-ink-soft">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* The work: three reels, the documentary, then frames from the ready styles. Nothing downloads until play. */}
      <section id="styles" className={`${wrap} scroll-mt-16 pt-16 lg:pt-28`}>
        <div className="grid gap-8 lg:grid-cols-[1.05fr_3fr] lg:gap-10">
          <div className="lg:pt-2">
            <h2 className={h2}>ستايلات جاهزة، وتقدر تعمل غيرها كتير</h2>
            <p className="mt-4 text-ink-soft">
              دي أمثلة من الستايلات الجاهزة، لقطات من فيديوهات حقيقية. السكيل مش محصورة فيها: اطلب أي ستايل أو هوية وهي تبنيه بنفس النعومة.
            </p>
          </div>
          {/* Phones: swipe sideways */}
          <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0">
            {tall.map((r) => (
              <article key={r.src} className="rise w-[74%] shrink-0 snap-start sm:w-auto">
                <video
                  src={r.src}
                  poster={r.poster}
                  aria-label={`ريل ${r.name}`}
                  controls
                  playsInline
                  preload="none"
                  className="block aspect-[9/16] w-full rounded-2xl bg-line object-cover"
                />
                <h3 className="mt-4 font-display text-lg font-semibold">{r.name}</h3>
                <p className="text-[15px] text-ink-soft">{r.use}</p>
              </article>
            ))}
          </div>
        </div>

        {wide.map((r) => (
          <article key={r.src} className="mt-12 grid items-center gap-5 lg:mt-20 lg:grid-cols-[1fr_2fr] lg:gap-10">
            <div className="order-2 lg:order-1">
              <h3 className="font-display text-2xl font-semibold">{r.name}</h3>
              <p className="mt-1 text-ink-soft">{r.kind}</p>
              <p className="mt-3">{r.use}</p>
              {r.note && <p className="mt-3 text-[15px] text-ink-soft">{r.note}</p>}
            </div>
            <video
              src={r.src}
              poster={r.poster}
              aria-label={`فيديو ${r.name}`}
              controls
              playsInline
              preload="none"
              className="dolly order-1 block aspect-video w-full rounded-2xl bg-line object-cover lg:order-2"
            />
          </article>
        ))}

        <div className="mt-12 space-y-9 lg:mt-20">
          {p.styles.map((s) => (
            <article key={s.key} className="rise">
              <h3 className="font-display text-xl font-semibold" dir="ltr">
                <span className="block text-right">{s.key} · {s.name}</span>
              </h3>
              <p className="mt-1 max-w-[75ch] text-ink-soft">{s.use}</p>
              <div className="-mx-4 mt-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:pb-2 sm:[scrollbar-color:var(--color-line)_transparent] sm:[scrollbar-width:thin] sm:px-0" tabIndex={0} role="region" aria-label={`لقطات ${s.name}`}>
                <div className="film-row">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.image}
                  alt={`لقطات من فيديو بستايل ${s.name}`}
                  width={s.width}
                  height={s.height}
                  loading="lazy"
                  className="h-[230px] w-auto max-w-none sm:h-[270px]"
                />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* How it works, next to a real storyboard the skill made */}
      <section id="how" className={`${wrap} scroll-mt-16 pt-16 lg:pt-28`}>
        <h2 className={h2}>بتشتغل إزاي؟</h2>
        <p className="mt-2 text-lg text-ink-soft">الوكيل بيشغّل السكيل على جهازك، وهي بتمشي على الخطوات دي:</p>
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-14">
          <ol className="space-y-6">
            {steps.map(([t, d]) => (
              <li key={t} className="rise">
                <h3 className="font-display text-xl font-semibold text-accent">{t}</h3>
                <p className="mt-1 text-ink-soft">{d}</p>
              </li>
            ))}
          </ol>
          <figure className="rise">
            {/* Phones: swipe the board at a size that can be read */}
            <div className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:overflow-visible sm:px-0" tabIndex={0} role="region" aria-label="الستوري بورد">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/demo/studio/storyboard.jpg" alt="ستوري بورد ريل القهوة: عشر لقطات بالكلام والصور" width={1500} height={1047} loading="lazy" className="h-auto w-[640px] max-w-none rounded-2xl sm:w-full" />
            </div>
            <figcaption className="mt-3 text-[15px] text-ink-soft">الستوري بورد الحقيقي لريل القهوة، قبل المونتاج.</figcaption>
          </figure>
        </div>
      </section>

      {/* What you get */}
      <section id="buy" className={`${wrap} scroll-mt-16 pt-16 lg:pt-28`}>
        <div className="rise rounded-2xl bg-raise p-6 sm:p-10 lg:p-12">
          <h2 className={h2}>السكيل بتعمل إيه؟</h2>
          <ul className="mt-6 grid gap-x-12 gap-y-4 md:grid-cols-2">
            {p.features.map((f) => <li key={f}>{f}</li>)}
          </ul>
          {/* Phones: the long lists fold away */}
          <div className="mt-7 divide-y divide-line border-t border-line md:hidden">
            {details.map(([t, items]) => (
              <details key={t} className="group last:-mb-3">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {t}
                  <span className="text-2xl font-light leading-none text-accent transition-transform duration-300 group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <ul className="space-y-1.5 pb-5 text-ink-soft">
                  {items.map((n) => <li key={n}>{n}</li>)}
                </ul>
              </details>
            ))}
          </div>
          <dl className="mt-10 hidden gap-x-12 gap-y-8 border-t border-line pt-9 md:grid md:grid-cols-2">
            {details.map(([t, items]) => (
              <div key={t}>
                <dt className="font-display text-lg font-semibold">{t}</dt>
                {items.map((n) => (
                  <dd key={n} className="mt-1.5 text-ink-soft">{n}</dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={`${wrap} grid scroll-mt-16 gap-6 pt-20 lg:grid-cols-[1fr_2.2fr] lg:gap-12 lg:pt-28`}>
        <h2 className={`${h2} lg:sticky lg:top-24 lg:self-start`}>أسئلة قبل ما تشتري</h2>
        <div className="divide-y divide-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-4 first:pt-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold hover:text-accent [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="font-display text-2xl font-light leading-none text-accent transition-transform duration-300 group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-2 max-w-[62ch] text-ink-soft">{f.a}</p>
              {f.link && (
                <a
                  href={f.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block font-semibold text-accent underline underline-offset-4 hover:text-accent-deep"
                >
                  {f.link.label}
                </a>
              )}
            </details>
          ))}
        </div>
      </section>

      {/* Closing offer */}
      <section className={`${wrap} py-16 lg:py-28`}>
        <div className="dolly flex flex-col gap-8 rounded-2xl bg-accent p-7 text-white sm:p-10 md:flex-row md:items-center md:justify-between lg:p-14">
          <div>
            <h2 className={h2}>ابدأ أول ريل بالسكيل</h2>
            <TrustLine className="mt-3 max-w-[42ch]" />
          </div>
          <div className="flex shrink-0 flex-col gap-6">
            <Price product={p} />
            <OfferTimer product={p} />
            <BuyButton product={p} size="lg" onAccent />
          </div>
        </div>
      </section>

      {/* Phone buy bar */}
      <BuyBar>
        <div className="flex items-center justify-between gap-3">
          <Price product={p} size="sm" note={false} />
          <BuyButton product={p} label="order" />
        </div>
      </BuyBar>
    </>
  );
}
