export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image_url: string | null;
  category: string;
}

export interface User {
  id: string;
  email: string;
  role: 'user' | 'admin';
}
