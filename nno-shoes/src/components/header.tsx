import { ShoppingBag } from "lucide-react";
import { Link } from "react-router";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { selectItemCount, useCartStore } from "@/store/cart";

export function Header() {
  const count = useCartStore(selectItemCount);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="text-xl font-bold tracking-tight">
          NNO<span className="text-muted-foreground">-Shoes</span>
        </Link>

        <Link
          to="/cart"
          aria-label={`Cart, ${count} items`}
          className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "relative")}
        >
          <ShoppingBag className="size-5" />
          {count > 0 && (
            <Badge className="absolute -right-1 -top-1 h-5 min-w-5 rounded-full px-1 text-xs">
              {count}
            </Badge>
          )}
        </Link>
      </div>
    </header>
  );
}