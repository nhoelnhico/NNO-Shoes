export type Category = "Running" | "Basketball" | "Lifestyle" | "Skate";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: Category;
  colorway: string;
  price: number; // whole pesos
  sizes: number[]; // US sizes in stock
  image: string; // path inside /public
  description: string;
}

export interface CartItem {
  product: Product;
  size: number;
  quantity: number;
}