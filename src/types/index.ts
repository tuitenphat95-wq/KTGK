export interface User {
  uid: string;
  email: string;
  displayName?: string;
  role?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
  brand: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: "pending" | "confirmed" | "shipped" | "delivered";
  paymentMethod: "cash" | "card" | "transfer";
  createdAt: Date;
  shippingAddress: string;
  customerName?: string;
  customerPhone?: string;
}
