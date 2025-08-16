
import { Helmet } from "react-helmet-async";
import { Hero } from "@/components/sections/Hero";
import { Button } from "@/components/ui/button";
import { SafeLink } from "@/components/router/SafeLink";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>MAW Sports | متجر كلاسيك وسبورت</title>
        <meta name="description" content="متجر ملابس كلاسيكية وسبورت وأدوات رياضية بطابع فرعوني ذهبي." />
        <link rel="canonical" href="/" />
      </Helmet>
      <div className="container py-10 space-y-12">
        <Hero />

        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <article className="rounded-xl border border-border p-8 bg-card hover:shadow-lg transition-shadow">
            <h2 className="font-arabic text-2xl font-bold">الملابس الكلاسيك</h2>
            <p className="text-muted-foreground mt-2">تفاصيل أنيقة وخامات فاخرة بطابع فرعوني مميز.</p>
            <SafeLink to="/classic"><Button className="mt-4" variant="gold">اكتشف الآن</Button></SafeLink>
          </article>
          <article className="rounded-xl border border-border p-8 bg-card hover:shadow-lg transition-shadow">
            <h2 className="font-arabic text-2xl font-bold">الملابس الرياضية</h2>
            <p className="text-muted-foreground mt-2">راحة وأداء بتصميم حديث وخامات عالية الجودة.</p>
            <SafeLink to="/sport-clothing"><Button className="mt-4" variant="gold">تسوق الملابس</Button></SafeLink>
          </article>
          <article className="rounded-xl border border-border p-8 bg-card hover:shadow-lg transition-shadow">
            <h2 className="font-arabic text-2xl font-bold">الأدوات الرياضية</h2>
            <p className="text-muted-foreground mt-2">أدوات احترافية لتحقيق أفضل النتائج في التمارين.</p>
            <SafeLink to="/equipment"><Button className="mt-4" variant="gold">تسوق الأدوات</Button></SafeLink>
          </article>
        </section>
      </div>
    </>
  );
};

export default Index;
