import type { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { site, whatsappLink } from "@/lib/site";
import { products } from "@/lib/products";
import { BuyButton } from "@/components/BuyButton";

// Rubik (SIL OFL 1.1), one variable file with Arabic and Latin, bundled locally.
const rubik = localFont({
  src: "../fonts/Rubik-var.woff2",
  weight: "300 900",
  variable: "--font-rubik",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `سكيل المونتاج بالذكاء الاصطناعي | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
};

const [product] = products;

function Wordmark() {
  // "aly.build" with the dot in amber. The visible text stays the real name for screen readers.
  const [first, rest] = site.name.split(".");
  return (
    <span className="font-sans text-[22px] font-bold" dir="ltr">
      {first}
      <span className="sr-only">.</span>
      <span aria-hidden className="mx-[2px] inline-block h-[7px] w-[7px] rounded-full bg-amber" />
      {rest}
    </span>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`h-full antialiased ${rubik.variable}`}>
      <body className="flex min-h-full flex-col">
        <header className="sticky top-0 z-40 bg-paper/80 backdrop-blur-md">
          <nav className="mx-auto flex h-16 max-w-[1520px] items-center justify-between gap-4 px-4 sm:px-6">
            <Link href="/" className="whitespace-nowrap" aria-label={`${site.name} الرئيسية`}>
              <Wordmark />
            </Link>
            <div className="flex items-center gap-5 whitespace-nowrap text-[15px] text-ink">
              <Link href="/#styles" className="py-3 underline-offset-8 hover:underline">الستايلات</Link>
              <Link href="/#faq" className="py-3 underline-offset-8 hover:underline">أسئلة</Link>
              {/* On phones the opening and the bottom bar already carry the buy button */}
              <div className="hidden sm:block"><BuyButton product={product} label="short" /></div>
            </div>
          </nav>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t border-line pb-24 lg:pb-0">
          <div className="mx-auto grid max-w-[1200px] gap-8 px-6 py-12 sm:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <Link href="/" aria-label={`${site.name} الرئيسية`}>
                <Wordmark />
              </Link>
              <p className="mt-3 max-w-sm text-sm text-ink-soft">
                الطلب والدفع مباشرة معي على واتساب. متجر مستقل، غير تابع لـ Anthropic أو OpenAI أو Google.
              </p>
            </div>
            <div className="text-sm">
              <p className="font-semibold">السكيل</p>
              <ul className="mt-2 text-ink-soft">
                <li><Link href="/#styles" className="inline-block py-1.5 hover:text-ink">الستايلات</Link></li>
                <li><Link href="/#faq" className="inline-block py-1.5 hover:text-ink">أسئلة</Link></li>
              </ul>
            </div>
            <div className="text-sm">
              <p className="font-semibold">تواصل</p>
              <ul className="mt-2 text-ink-soft">
                <li>
                  <a href={whatsappLink("السلام عليكم، عندي سؤال عن سكيل المونتاج")} target="_blank" rel="noopener noreferrer" className="inline-block py-1.5 hover:text-ink">
                    واتساب: <span dir="ltr">{site.whatsappDisplay}</span>
                  </a>
                </li>
                <li><Link href="/refund" className="inline-block py-1.5 hover:text-ink">سياسة الاسترجاع</Link></li>
                <li><Link href="/terms" className="inline-block py-1.5 hover:text-ink">الشروط</Link></li>
              </ul>
            </div>
          </div>
          <p className="mx-auto max-w-[1200px] px-6 pb-8 text-xs text-ink-soft">© 2026 <span dir="ltr">{site.author}</span></p>
        </footer>
      </body>
    </html>
  );
}
