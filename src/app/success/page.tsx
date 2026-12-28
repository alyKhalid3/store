import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";

export const metadata = { title: "شكرًا" };

export default function Success() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-24 text-center">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl border border-line bg-raise text-2xl text-accent">✓</div>
      <h1 className="mt-6 font-display text-4xl font-bold">شكرًا لطلبك!</h1>
      <p className="mt-4 leading-relaxed text-ink-soft">
        هبعتلك ملف السكيل على واتساب. فكّه في فولدر السكيلز (<code className="font-mono text-sm" dir="ltr">~/.claude/skills/</code>)
        وشغّل سكربت التجهيز مرة واحدة.
      </p>
      <p className="mt-8 text-sm text-ink-soft">
        ماوصلكش حاجة؟{" "}
        <a className="underline" href={whatsappLink("السلام عليكم، دفعت ثمن سكيل المونتاج ومستني الملف")} target="_blank" rel="noopener noreferrer">
          كلمني على واتساب <span dir="ltr">{site.whatsappDisplay}</span>
        </a>
      </p>
      <Link href="/" className="mt-8 inline-block rounded-xl border border-ink-soft/50 px-5 py-2.5 text-sm font-semibold hover:bg-raise">
        الصفحة الرئيسية
      </Link>
    </div>
  );
}
