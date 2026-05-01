export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
