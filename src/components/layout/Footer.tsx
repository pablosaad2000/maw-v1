export const Footer = () => {
  return (
    <footer className="border-t border-border mt-16">
      <div className="container py-8 grid gap-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src="/lovable-uploads/076a7881-a592-4ce8-9566-ae9727469679.png" alt="شعار MAW" className="h-8 w-8" loading="lazy" />
            <span className="font-display tracking-widest">MAW Sports</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">ملابس كلاسيكية وسبورت وأدوات رياضية بطابع فرعوني أنيق.</p>
        </div>
        <div className="font-arabic">
          <h3 className="font-semibold mb-2">روابط</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="/classic" className="hover:text-foreground">كلاسيك</a></li>
            <li><a href="/sport-clothing" className="hover:text-foreground">ملابس رياضية</a></li>
            <li><a href="/equipment" className="hover:text-foreground">أدوات رياضية</a></li>
            <li><a href="/checkout" className="hover:text-foreground">الدفع</a></li>
          </ul>
        </div>
        <div className="font-arabic">
          <h3 className="font-semibold mb-2">تواصل</h3>
          <p className="text-sm text-muted-foreground">البريد: support@maw-sports.com</p>
        </div>
      </div>
      <div className="border-t border-border py-4 space-y-3">
        <div className="text-center text-sm text-muted-foreground font-arabic italic">
          "في الحضارة المصرية القديمة كان ( lynx ) الوشق المصري او ( Maw ) رمزا للقوة والشجاعة والذكاء كما كان يعتبر حارسا ومحاربا ضد قوي الظلام"
        </div>
        <div className="text-center text-xs text-muted-foreground">© {new Date().getFullYear()} MAW Sports. جميع الحقوق محفوظة.</div>
      </div>
    </footer>
  );
};
