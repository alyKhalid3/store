import { products } from "@/lib/products";
import { ReelVideo } from "@/components/ReelVideo";
import { BuyButton, Price, TrustLine } from "@/components/BuyButton";

// One product for now: the Video Editing skill.
const [p] = products;

const steps = [
  ["تفهم الفيديو", "تقرأ الكليب أو الفويس والسكربت، وتطلع توقيت كل كلمة، وتحدد النبرة والجمهور."],
  ["تختار الستايل", "من الخمس ستايلات، وتختار الألوان المناسبة لهويتك. من غير ما تسألك."],
  ["ستوري بورد تراجعه", "صورة لكل مشهد ولكل انتقال، بالكلام والصور والصوت. مفيش مونتاج قبل موافقتك."],
  ["تبني وتفحص", "تبني الفيديو، وتفحص نعومة الحركة والانتقالات والنصوص والصوت قبل ما تسلّمه."],
];

const faqs = [
  {
    q: "إزاي أشتري؟",
    a: "اضغط زرار الشراء، هيفتح واتساب برسالة جاهزة. ابعتها وأنا هرد عليك بطرق الدفع المتاحة، وبعد الدفع يوصلك ملف السكيل.",
  },
  {
    q: "محتاج أكون فاهم مونتاج أو برمجة؟",
    a: "لا. أنت بتبعت الكليب أو الفويس والسكربت وClaude بيعمل الشغل. محتاج بس تركّب الأدوات مرة واحدة، والسكيل فيها سكربت تجهيز بيعمل ده.",
  },
  {
    q: "بتشتغل بالعربي؟",
    a: "أيوه. عربي وإنجليزي، والنص العربي بيتظبط في المنتصف أو على اليمين. الستايل D معمول أصلًا لفيديوهات الشرح بالعربي.",
  },
  {
    q: "ينفع أستخدم الفيديوهات تجاريًا أو أعملها لعملاء؟",
    a: "أيوه، الفيديوهات اللي تعملها ملكك. المؤثرات الصوتية المرفقة مجانية الحقوق (CC0) والخطوط برخصة OFL. ممنوع تبيع أو تشارك ملف السكيل نفسه.",
  },
  {
    q: "هل في أي رخصة لازم أعرفها؟",
    a: "السكيل مبنية على Remotion، وده مجاني للأفراد وللشركات لحد 3 أشخاص. الشركات الأكبر محتاجة رخصة شركة من Remotion.",
  },
  {
    q: "الرندر بياخد وقت قد إيه؟",
    a: "على حسب الستايل وجهازك. الستايلات A إلى D أسرع بكتير، والستايل E (ثلاثي الأبعاد) هو الأتقل: ريل 33 ثانية بياخد حوالي ساعتين على 4 أنوية.",
  },
  {
    q: "لو وقفت في حاجة؟",
    a: "كلمني على نفس رقم الواتساب وأنا أساعدك تشغّلها.",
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
              <span className="text-amber-deep">Claude</span> يعمل المونتاج بدالك.
            </h1>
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
                <p className="font-display text-2xl font-bold">5</p>
                <p className="text-ink-soft">ستايلات جاهزة</p>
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

      {/* The five styles, with real contact sheets */}
      <section id="styles" className="scroll-mt-16">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">5 ستايلات جاهزة، والسكيل تختار الأنسب</h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft">
            كل ستايل اتبنى واتراجع لحد ما بقى ناعم ونظيف. دي لقطات من الفيديوهات الحقيقية.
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
          <h2 className="font-display text-3xl font-bold">بتشتغل إزاي؟</h2>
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
              <h2 className="font-display text-3xl font-bold sm:text-4xl">السكيل بتعمل إيه</h2>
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
                <h3 className="mt-7 font-semibold">جوّه السكيل</h3>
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
              <h3 className="font-display text-xl font-bold">هتحتاج</h3>
              <ul className="mt-3 space-y-2 text-ink-soft">
                {p.requirements.map((r) => <li key={r}>• {r}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold">مش مناسبة لو</h3>
              <ul className="mt-3 space-y-2 text-ink-soft">
                {p.notFor.map((r) => <li key={r}>✕ {r}</li>)}
              </ul>
            </div>
          </div>

          <h3 className="mt-12 font-display text-xl font-bold">التركيب بعد الشراء</h3>
          <pre className="mt-4 overflow-x-auto rounded-xl bg-term p-5 text-left font-mono text-[13.5px] leading-7 text-[#dbe6f3]" dir="ltr">
            {p.install.join("\n")}
          </pre>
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
