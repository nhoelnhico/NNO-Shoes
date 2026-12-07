import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const addItem = useCartStore((s) => s.addItem);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Shoe not found</h1>
        <p className="text-muted-foreground">This sneaker may have sold out or the link is wrong.</p>
        <Link to="/" className={buttonVariants()}>Back to all sneakers</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (selectedSize === null) return;
    addItem(product, selectedSize);
    toast.success(`${product.name} · US ${selectedSize} added to cart`, {
      action: { label: "View cart", onClick: () => navigate("/cart") },
    });
  };

  return (
    <div className="space-y-6">
      <Link to="/" className={buttonVariants({ variant: "ghost", size: "sm" })}>
        <ArrowLeft className="size-4" /> All sneakers
      </Link>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-xl bg-muted">
          <img
            src={product.image}
            alt={`${product.name} in ${product.colorway}`}
            className="size-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <Badge variant="secondary">{product.category}</Badge>
            <h1 className="text-3xl font-bold tracking-tight">{product.name}</h1>
            <p className="text-muted-foreground">{product.colorway}</p>
            <p className="text-2xl font-semibold">{formatPrice(product.price)}</p>
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-medium">Select size (US)</h2>
              {selectedSize === null && (
                <span className="text-sm text-muted-foreground">Required</span>
              )}
            </div>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
              {product.sizes.map((size) => (
                <Button
                  key={size}
                  variant={selectedSize === size ? "default" : "outline"}
                  aria-pressed={selectedSize === size}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </Button>
              ))}
            </div>
          </div>

          <Button
            size="lg"
            className="w-full"
            disabled={selectedSize === null}
            onClick={handleAddToCart}
          >
            {selectedSize === null ? "Select a size" : "Add to cart"}
          </Button>

          <Separator />

          <p className="leading-relaxed text-muted-foreground">{product.description}</p>
        </div>
      </div>
    </div>
  );
}