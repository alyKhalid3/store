import { site } from "@/lib/site";

export const metadata = { title: "الشروط" };

export default function Terms() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 leading-relaxed">
      <h1 className="font-display text-4xl font-bold">شروط الاستخدام</h1>

      <h2 className="mt-8 font-display text-xl font-bold">1. مين إحنا</h2>
      <p className="mt-2 text-ink-soft">
        <span dir="ltr">{site.name}</span> بيديره <span dir="ltr">{site.author}</span>. الطلب والدفع بيتموا مباشرة على واتساب.
      </p>

      <h2 className="mt-8 font-display text-xl font-bold">2. الرخصة</h2>
      <p className="mt-2 text-ink-soft">
        كل عملية شراء بتدي شخص واحد حق استخدام السكيل في شغله الشخصي والتجاري. ممنوع تبيع أو توزّع أو تنشر ملفات السكيل.
        الفيديوهات اللي تعملها بالسكيل ملكك، حتى اللي بتعملها لعملائك.
      </p>

      <h2 className="mt-8 font-display text-xl font-bold">3. رخص الأطراف التالتة</h2>
      <p className="mt-2 text-ink-soft">
        السكيل مبنية على Remotion، وده مجاني للأفراد وللشركات لحد 3 أشخاص، والشركات الأكبر محتاجة رخصة من Remotion.
        الخطوط برخصة OFL والمؤثرات الصوتية المرفقة CC0. تفاصيل كل ملف في LICENSES.md جوه السكيل.
      </p>

      <h2 className="mt-8 font-display text-xl font-bold">4. بدون ضمان</h2>
      <p className="mt-2 text-ink-soft">
        السكيل بتتسلّم &quot;كما هي&quot;. ناتج الذكاء الاصطناعي ممكن يغلط، فراجع أي فيديو قبل ما تنشره.
      </p>

      <h2 className="mt-8 font-display text-xl font-bold">5. التواصل</h2>
      <p className="mt-2 text-ink-soft">
        واتساب: <span dir="ltr">{site.whatsappDisplay}</span>
      </p>
    </article>
  );
}
