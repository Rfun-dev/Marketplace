export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  description: string;
  stock: number;
  badge?: string;
}

export interface CartItem extends Product {
  quantity: number;
}
