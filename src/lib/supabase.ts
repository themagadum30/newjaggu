import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Table {
  id: string;
  table_number: number;
  qr_code: string;
  is_active: boolean;
  created_at: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  image_url: string;
  is_available: boolean;
  created_at: string;
}

export interface Order {
  id: string;
  table_id: string;
  status: 'pending' | 'preparing' | 'served' | 'completed';
  total_amount: number;
  special_instructions: string;
  created_at: string;
  updated_at: string;
  tables?: Table;
}

export interface OrderItem {
  id: string;
  order_id: string;
  menu_item_id: string;
  quantity: number;
  price: number;
  created_at: string;
  menu_items?: MenuItem;
}

export interface CartItem extends MenuItem {
  quantity: number;
}
