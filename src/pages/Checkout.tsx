import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Helmet } from "react-helmet-async";
import { toast } from "sonner";

const Checkout = () => {
  const { items, total, clear } = useCart();

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    toast.success("تم استلام طلبك! سنتواصل معك لتأكيد الشحن.");
    clear();
  };

  return (
    <main className="container py-10 grid gap-8 md:grid-cols-2">
      <Helmet>
        <title>الدفع | MAW Sports</title>
        <meta name="description" content="أكمل عملية الشراء من MAW Sports بسهولة وأمان." />
        <link rel="canonical" href="/checkout" />
      </Helmet>

      <section>
        <h1 className="font-arabic text-3xl font-bold mb-4">بيانات الشحن</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name" className="font-arabic">الاسم الكامل</Label>
            <Input id="name" required placeholder="اكتب اسمك" />
          </div>
          <div>
            <Label htmlFor="phone" className="font-arabic">رقم الهاتف</Label>
            <Input id="phone" required type="tel" placeholder="01XXXXXXXXX" />
          </div>
          <div>
            <Label htmlFor="address" className="font-arabic">العنوان</Label>
            <Input id="address" required placeholder="المدينة - الشارع - رقم المنزل" />
          </div>
          <Button type="submit" variant="gold" className="w-full">تأكيد الطلب</Button>
        </form>
      </section>

      <aside>
        <h2 className="font-arabic text-2xl font-bold mb-4">ملخص الطلب</h2>
        <div className="space-y-3">
          {items.length === 0 ? (
            <p className="text-muted-foreground">لا توجد عناصر في السلة.</p>
          ) : (
            items.map((it) => (
              <div key={it.id} className="flex items-center justify-between border-b border-border pb-2">
                <div className="flex items-center gap-3">
                  <img src={it.image} alt={it.name} className="h-12 w-12 rounded object-cover" />
                  <span className="font-arabic">{it.name}</span>
                </div>
                <span className="text-sm text-muted-foreground">x{it.qty} — {(it.price * it.qty).toFixed(2)} EGP</span>
              </div>
            ))
          )}
        </div>
        <div className="mt-4 flex items-center justify-between font-arabic">
          <span>الإجمالي</span>
          <span className="font-semibold">{total.toFixed(2)} EGP</span>
        </div>
      </aside>
    </main>
  );
};

export default Checkout;
