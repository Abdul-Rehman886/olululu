import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type MenuItem = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category: 'rice_boxes' | 'add_ons' | 'deals';
  image_url: string | null;
  is_available: boolean;
  is_featured: boolean;
};

export type Order = {
  id: string;
  user_id: string;
  total_amount: number;
  status: string;
  payment_method: string | null;
  delivery_address: string | null;
  phone: string | null;
  notes: string | null;
  coupon_code: string | null;
  discount: number;
  created_at: string;
};

export type Review = {
  id: string;
  user_id: string;
  rating: number;
  comment: string | null;
  is_approved: boolean;
  created_at: string;
};

export type Coupon = {
  id: string;
  code: string;
  discount_type: 'percentage' | 'fixed';
  discount_value: number;
  min_order: number;
  max_uses: number | null;
  used_count: number;
  expires_at: string | null;
  is_active: boolean;
};
