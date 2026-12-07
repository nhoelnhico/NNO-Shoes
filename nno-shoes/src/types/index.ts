export type Category = "Running" | "Basketball" | "Lifestyle" | "Skate";

export interface Product {
  id: string;
  slug: string;          // used in the URL: /product/nno-runner-one
  name: string;
  brand: string;
  category: Category;
  colorway: string;
  price: number;         // whole pesos
  sizes: number[];       // US sizes available
  image: string;         // "/products/runner-one.jpg"
  description: string;
}

export interface CartItem {
  product: Product;
  size: number;
  quantity: number;
}