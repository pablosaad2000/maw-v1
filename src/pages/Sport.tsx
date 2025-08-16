import { Helmet } from "react-helmet-async";
import { ProductCard } from "@/components/shop/ProductCard";
import { sportProducts } from "@/data/products";

const Sport = () => {
  return (
    <main className="container py-10">
      <Helmet>
        <title>سبورت وأدوات | MAW Sports</title>
        <meta name="description" content="ملابس سبورت وأدوات رياضية من MAW Sports بروح تنافسية ولمسة ذهبية." />
        <link rel="canonical" href="/sport" />
        <meta property="og:title" content="سبورت وأدوات" />
        <meta property="og:description" content="ملابس وأدوات رياضية" />
      </Helmet>

      <header className="mb-8">
        <h1 className="font-arabic text-3xl font-bold">قسم السبورت والأدوات</h1>
        <p className="text-muted-foreground mt-2">أداء عالي بتفاصيل عصرية.</p>
      </header>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {sportProducts.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </section>
    </main>
  );
};

export default Sport;
