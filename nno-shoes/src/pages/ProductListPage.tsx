import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";

export function ProductListPage() {
  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">All Sneakers</h1>
        <p className="text-muted-foreground">{products.length} styles</p>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}