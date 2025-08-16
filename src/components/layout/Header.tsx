import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";
import { SafeLink, SafeNavLink } from "@/components/router/SafeLink";

const Logo = () => (
  <SafeLink to="/" className="flex items-center gap-3">
    <img src="/lovable-uploads/076a7881-a592-4ce8-9566-ae9727469679.png" alt="شعار MAW" className="h-10 w-10 object-contain" loading="lazy" />
    <span className="font-display text-xl tracking-widest">MAW Sports</span>
  </SafeLink>
);

const Nav = () => (
  <nav className="hidden md:flex items-center gap-6 font-arabic text-sm">
    <SafeNavLink to="/" className={({isActive})=> isActive? "text-primary" : "text-muted-foreground hover:text-foreground"}>الرئيسية</SafeNavLink>
    <SafeNavLink to="/classic" className={({isActive})=> isActive? "text-primary" : "text-muted-foreground hover:text-foreground"}>كلاسيك</SafeNavLink>
    <SafeNavLink to="/sport-clothing" className={({isActive})=> isActive? "text-primary" : "text-muted-foreground hover:text-foreground"}>ملابس رياضية</SafeNavLink>
    <SafeNavLink to="/equipment" className={({isActive})=> isActive? "text-primary" : "text-muted-foreground hover:text-foreground"}>أدوات رياضية</SafeNavLink>
    <SafeNavLink to="/checkout" className={({isActive})=> isActive? "text-primary" : "text-muted-foreground hover:text-foreground"}>الدفع</SafeNavLink>
  </nav>
);

export const Header = () => {
  const { items, increment, decrement, remove, total } = useCart();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-background/70 backdrop-blur border-b border-border">
      <div className="container flex items-center justify-between py-3">
        <Logo />
        <Nav />
        <div className="flex items-center gap-3">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="سلة المشتريات">
                <ShoppingCart />
                {items.length > 0 && (
                  <span className="absolute -top-1 -left-1 rounded-full bg-primary text-primary-foreground text-[10px] px-1 leading-4">{items.reduce((a,b)=>a+b.qty,0)}</span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full sm:w-[420px]">
              <SheetHeader>
                <SheetTitle className="font-display">سلة المشتريات</SheetTitle>
              </SheetHeader>
              <div className="mt-4 space-y-4">
                {items.length === 0 ? (
                  <p className="text-muted-foreground">السلة فارغة.</p>
                ) : (
                  items.map((it) => (
                    <div key={it.id} className="flex items-center gap-3 border-b border-border pb-3">
                      <img src={it.image} alt={it.name} className="h-16 w-16 rounded object-cover" />
                      <div className="flex-1">
                        <div className="font-arabic font-medium">{it.name}</div>
                        <div className="text-sm text-muted-foreground">{it.price.toFixed(2)} EGP</div>
                        <div className="flex items-center gap-2 mt-2">
                          <Button variant="outline" size="sm" onClick={()=>decrement(it.id)}>-</Button>
                          <span className="min-w-6 text-center">{it.qty}</span>
                          <Button variant="outline" size="sm" onClick={()=>increment(it.id)}>+</Button>
                          <Button variant="ghost" size="sm" onClick={()=>remove(it.id)}>حذف</Button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
              <div className="mt-6 flex items-center justify-between font-arabic">
                <span>الإجمالي</span>
                <span className="font-semibold">{total.toFixed(2)} EGP</span>
              </div>
              <div className="mt-4">
                <SafeLink to="/checkout" onClick={()=>setOpen(false)}>
                  <Button className="w-full" variant="gold">إتمام الشراء</Button>
                </SafeLink>
              </div>
            </SheetContent>
          </Sheet>
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" aria-label="القائمة"><Menu /></Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col gap-4 mt-6 font-arabic">
                  <SafeNavLink to="/" className={({isActive})=> isActive? "text-primary" : "text-foreground"}>الرئيسية</SafeNavLink>
                  <SafeNavLink to="/classic" className={({isActive})=> isActive? "text-primary" : "text-foreground"}>كلاسيك</SafeNavLink>
                  <SafeNavLink to="/sport-clothing" className={({isActive})=> isActive? "text-primary" : "text-foreground"}>ملابس رياضية</SafeNavLink>
                  <SafeNavLink to="/equipment" className={({isActive})=> isActive? "text-primary" : "text-foreground"}>أدوات رياضية</SafeNavLink>
                  <SafeNavLink to="/checkout" className={({isActive})=> isActive? "text-primary" : "text-foreground"}>الدفع</SafeNavLink>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};
