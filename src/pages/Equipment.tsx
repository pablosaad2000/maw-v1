import { Helmet } from "react-helmet-async";
import { ProductCard } from "@/components/shop/ProductCard";
import { sportProducts } from "@/data/products";

const Equipment = () => {
  const equipmentProducts = sportProducts.filter(p => p.category === "أدوات");

  return (
    <main className="container py-10">
      <Helmet>
        <title>أدوات رياضية | MAW Sports</title>
        <meta name="description" content="أدوات رياضية عالية الجودة من MAW Sports لتحقيق أفضل أداء رياضي." />
        <link rel="canonical" href="/equipment" />
        <meta property="og:title" content="أدوات رياضية" />
        <meta property="og:description" content="أدوات رياضية عالية الجودة" />
      </Helmet>

      <header className="mb-8">
        <h1 className="font-arabic text-3xl font-bold">الأدوات الرياضية</h1>
        <p className="text-muted-foreground mt-2">أدوات احترافية لتحقيق أفضل النتائج في التمارين والرياضة.</p>
      </header>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {equipmentProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </section>
    </main>
  );
};

export default Equipment;

