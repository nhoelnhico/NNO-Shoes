import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { selectItemCount, selectSubtotal, useCartStore } from "@/store/cart";

function App() {
  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);
  const count = useCartStore(selectItemCount);
  const subtotal = useCartStore(selectSubtotal);
  const shoe = products[0];

  return (
    <div className="space-y-4 p-8">
      <p>Items: {count} · Subtotal: {formatPrice(subtotal)}</p>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => addItem(shoe, 9)}>Add size 9</Button>
        <Button onClick={() => addItem(shoe, 10)}>Add size 10</Button>
        <Button variant="outline" onClick={() => updateQuantity(shoe.id, 9, 5)}>Size 9 → qty 5</Button>
        <Button variant="outline" onClick={() => removeItem(shoe.id, 10)}>Remove size 10</Button>
        <Button variant="destructive" onClick={clearCart}>Clear</Button>
      </div>
      <pre className="text-sm">{JSON.stringify(items.map(i => ({ size: i.size, qty: i.quantity })), null, 2)}</pre>
    </div>
  );
}

export default App;