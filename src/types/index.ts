export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  seller: Seller;
  tags: string[];
}

export interface Seller {
  id: string;
  name: string;
  bio: string;
  avatar: string;
  rating: number;
  totalOrders: number;
  categories: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  customerInfo: {
    name: string;
    phone: string;
    address: string;
    email?: string;
  };
  paymentMethod: 'razorpay' | 'cod' | 'whatsapp';
  sellerId: string;
  createdAt: Date;
}

export interface Language {
  code: 'en' | 'hi';
  name: string;
}