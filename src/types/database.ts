export interface Profile {
  id: string;
  full_name: string | null;
  role: "admin" | string;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  created_at: string;
}

export interface ProductVariant {
  name: string; // ej: "Talle" o "Color"
  options: string[]; // ej: ["S", "M", "L"]
}

export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  category_id: string | null;
  variants: ProductVariant[];
  images: string[];
  is_active: boolean;
  created_at: string;
  category?: Category | null;
}

export interface OrderItem {
  product_id: string;
  product_name: string;
  price: number;
  quantity: number;
  selected_variant?: Record<string, string> | null;
}

export type OrderStatus = "pending" | "paid" | "in_production" | "completed" | "cancelled";
export type PaymentMethod = "transfer";

export interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  shipping_address?: string | null;
  payment_method?: PaymentMethod | string;
  notes?: string | null;
  total_amount: number;
  status: OrderStatus | string;
  items: OrderItem[];
  created_at: string;
}

export interface StoreSettings {
  id: number;
  store_name: string;
  whatsapp_phone: string;
  contact_email: string;
  currency: string;
  bank_name: string;
  bank_holder: string;
  bank_alias: string;
  bank_cbu: string;
  instagram_reel_url?: string | null;
  updated_at?: string;
}

export interface Coupon {
  id: string;
  code: string;
  discount_type: "percentage" | "fixed";
  discount_value: number;
  min_purchase: number;
  is_active: boolean;
  created_at: string;
}

export interface CustomerSummary {
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  total_orders: number;
  total_spent: number;
  last_order_date: string;
  preferred_address?: string | null;
}

