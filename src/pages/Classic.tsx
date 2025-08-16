import { Helmet } from "react-helmet-async";
import { ProductCard } from "@/components/shop/ProductCard";
import { classicProducts } from "@/data/products";

const Classic = () => {
  return (
    <main className="container py-10">
      <Helmet>
        <title>كلاسيك | MAW Sports</title>
        <meta name="description" content="تسوق مجموعة الملابس الكلاسيكية من MAW Sports بجودة عالية وطابع ذهبي." />
        <link rel="canonical" href="/classic" />
        <meta property="og:title" content="ملابس كلاسيك" />
        <meta property="og:description" content="مجموعة كلاسيك راقية" />
      </Helmet>

      <header className="mb-8">
        <h1 className="font-arabic text-3xl font-bold">قسم الكلاسيك</h1>
        <p className="text-muted-foreground mt-2">تصاميم أنيقة وخامات فاخرة.</p>
      </header>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {classicProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </section>
    </main>
  );
};

export default Classic;
