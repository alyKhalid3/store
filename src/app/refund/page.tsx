import { site, whatsappLink } from "@/lib/site";

export const metadata = { title: "سياسة الاسترجاع" };

export default function Refund() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 leading-relaxed">
      <h1 className="font-display text-4xl font-bold">سياسة الاسترجاع</h1>
      <p className="mt-6 text-ink-soft">السكيل منتج رقمي، فالبيع نهائي بعد ما يوصلك الملف.</p>
      <p className="mt-4 text-ink-soft">
        لو الملف فيه مشكلة، أو ناقص ملفات، أو مش مطابق للوصف في الصفحة، كلمني على{" "}
        <a className="underline" href={whatsappLink("السلام عليكم، عندي مشكلة في ملف سكيل المونتاج")} target="_blank" rel="noopener noreferrer">
          واتساب <span dir="ltr">{site.whatsappDisplay}</span>
        </a>
        . هصلّح المشكلة أو أبعتلك ملف جديد، ولو ماقدرتش، هرجّعلك فلوسك.
      </p>
    </article>
  );
}
