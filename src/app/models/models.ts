export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  imageUrl: string;
  images: string[];
  categoryId: number;
  categoryName: string;
  sizes: string[];
  rating: number;
  reviewCount: number;
  isTrending: boolean;
  isOnSale: boolean;
  discountPercent: number;
}

export interface Category {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  productCount: number;
}

export interface CartItem {
  id: number;
  productId: number;
  productName: string;
  productImage: string;
  price: number;
  size: string;
  quantity: number;
  total: number;
}

export interface Order {
  id: number;
  orderDate: string;
  totalAmount: number;
  status: string;
  shippingAddress: string;
  items: OrderItem[];
}

export interface OrderItem {
  productName: string;
  size: string;
  quantity: number;
  price: number;
}

export interface AuthResponse {
  token: string;
  fullName: string;
  email: string;
  userId: number;
}

export interface UserProfile {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  createdAt: string;
}
