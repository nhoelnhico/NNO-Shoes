import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Link } from "react-router";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/utils";
import { MAX_QTY, selectItemCount, selectSubtotal, useCartStore } from "@/store/cart";

export function CartPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const itemCount = useCartStore(selectItemCount);
  const subtotal = useCartStore(selectSubtotal);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 py-20 text-center">
        <ShoppingBag className="size-12 text-muted-foreground" />
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="text-muted-foreground">Find your next pair and it'll show up here.</p>
        <Link to="/" className={buttonVariants()}>Shop sneakers</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Your Cart <span className="text-muted-foreground">({itemCount})</span>
      </h1>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Cart lines */}
        <ul className="space-y-4 lg:col-span-2">
          {items.map(({ product, size, quantity }) => (
            <li key={`${product.id}-${size}`}>
              <Card className="py-4">
                <CardContent className="flex gap-4">
                  <Link to={`/product/${product.slug}`} className="shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="size-24 rounded-lg bg-muted object-cover sm:size-28"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link to={`/product/${product.slug}`} className="font-semibold hover:underline">
                          {product.name}
                        </Link>
                        <p className="text-sm text-muted-foreground">
                          {product.colorway} · US {size}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Remove ${product.name} size ${size}`}
                        onClick={() => removeItem(product.id, size)}
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(product.id, size, quantity - 1)}
                        >
                          <Minus className="size-4" />
                        </Button>
                        <span className="w-8 text-center tabular-nums" aria-live="polite">
                          {quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          aria-label="Increase quantity"
                          disabled={quantity >= MAX_QTY}
                          onClick={() => updateQuantity(product.id, size, quantity + 1)}
                        >
                          <Plus className="size-4" />
                        </Button>
                      </div>
                      <p className="font-semibold">{formatPrice(product.price * quantity)}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>

        {/* Order summary */}
        <Card className="h-fit lg:sticky lg:top-20">
          <CardHeader>
            <CardTitle>Order summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal ({itemCount} items)</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span>Free</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-2">
            <Button className="w-full" size="lg" disabled>
              Checkout (demo)
            </Button>
            <Button className="w-full" variant="outline" onClick={clearCart}>
              Clear cart
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}