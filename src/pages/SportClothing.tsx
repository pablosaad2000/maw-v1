import { Helmet } from "react-helmet-async";
import { ProductCard } from "@/components/shop/ProductCard";
import { sportProducts } from "@/data/products";

const SportClothing = () => {
  const clothingProducts = sportProducts.filter(p => p.category === "ملابس");

  return (
    <main className="container py-10">
      <Helmet>
        <title>ملابس رياضية | MAW Sports</title>
        <meta name="description" content="ملابس رياضية عالية الجودة من MAW Sports بروح تنافسية ولمسة ذهبية." />
        <link rel="canonical" href="/sport-clothing" />
        <meta property="og:title" content="ملابس رياضية" />
        <meta property="og:description" content="ملابس رياضية عالية الجودة" />
      </Helmet>

      <header className="mb-8">
        <h1 className="font-arabic text-3xl font-bold">الملابس الرياضية</h1>
        <p className="text-muted-foreground mt-2">راحة وأداء بتصميم حديث وخامات عالية الجودة.</p>
      </header>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {clothingProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </section>
    </main>
  );
};

export default SportClothing;

