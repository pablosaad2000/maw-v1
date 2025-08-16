import { Button } from "@/components/ui/button";
import { SafeLink } from "@/components/router/SafeLink";

export const Hero = () => {
  return (
    <section className="relative">
      <div className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-b from-background/60 to-background/80">
        <div className="relative px-6 md:px-12 py-20 md:py-28 text-center">
          <img src="/lovable-uploads/e20c1d35-6623-43a1-815b-30bc6f9d1497.png" alt="وشق ذهبي" className="pointer-events-none absolute inset-0 m-auto h-[420px] opacity-10 object-contain" />
          <h1 className="relative z-10 font-display text-4xl md:text-6xl tracking-widest">MAW Sports</h1>
          <p className="relative z-10 mt-4 font-arabic text-lg md:text-xl text-muted-foreground">أناقة الكلاسيك وروح السبورت — خامات مختارة بتفاصيل ذهبية مستوحاة من الحضارة المصرية.</p>
          <div className="relative z-10 mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <SafeLink to="/classic"><Button variant="hero" size="lg">تسوق الكلاسيك</Button></SafeLink>
            <SafeLink to="/sport-clothing"><Button variant="gold" size="lg">الملابس الرياضية</Button></SafeLink>
            <SafeLink to="/equipment"><Button variant="outline" size="lg">الأدوات الرياضية</Button></SafeLink>
          </div>
        </div>
      </div>
    </section>
  );
};
