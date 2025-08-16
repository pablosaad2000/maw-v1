import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
};

export const ProductCard = ({ product }: { product: Product }) => {
  const { addItem } = useCart();
  return (
    <article className="group rounded-xl border border-border bg-card p-3 transition hover:shadow-[var(--shadow-elegant)]">
      <div className="aspect-square overflow-hidden rounded-lg bg-muted">
        <img src={product.image} alt={product.name} loading="lazy" className="size-full object-cover transition group-hover:scale-105" />
      </div>
      <div className="mt-3">
        <h3 className="font-arabic font-semibold">{product.name}</h3>
        <p className="text-sm text-muted-foreground">{product.price.toFixed(2)} EGP</p>
        <Button className="mt-3 w-full" variant="gold" onClick={()=>addItem({id: product.id, name: product.name, price: product.price, image: product.image})}>أضف للسلة</Button>
      </div>
    </article>
  );
};
