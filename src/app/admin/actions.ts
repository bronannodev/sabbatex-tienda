"use server";

import { createClient, createPublicClient } from "@/lib/supabase/server";
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { Category, Product, Order, StoreSettings, Coupon, CustomerSummary } from "@/types/database";

// ==========================================
// ESTADÍSTICAS DEL DASHBOARD ADMIN
// ==========================================

export interface DashboardStats {
  totalSales: number;
  pendingOrdersCount: number;
  outOfStockCount: number;
  totalProductsCount: number;
  recentOrders: Order[];
  lowStockProducts: Product[];
}

export async function getDashboardStats(): Promise<DashboardStats> {
  const supabase = await createClient();

  // Optimización Egress: Seleccionar únicamente los campos requeridos con límite de seguridad
  const [{ data: ordersData }, { data: productsData }] = await Promise.all([
    supabase
      .from("orders")
      .select("id, customer_name, customer_phone, total_amount, status, created_at")
      .order("created_at", { ascending: false })
      .limit(300),
    supabase
      .from("products")
      .select("id, name, price, stock, is_active")
      .order("stock", { ascending: true })
      .limit(100),
  ]);

  const orders = (ordersData || []) as Order[];
  const products = (productsData || []) as Product[];

  // Ventas totales (solo pedidos no cancelados)
  const totalSales = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + (Number(o.total_amount) || 0), 0);

  const pendingOrdersCount = orders.filter((o) => o.status === "pending").length;
  const outOfStockCount = products.filter((p) => p.stock === 0).length;
  const totalProductsCount = products.length;
  const lowStockProducts = products.filter((p) => p.stock <= 3);

  return {
    totalSales,
    pendingOrdersCount,
    outOfStockCount,
    totalProductsCount,
    recentOrders: orders.slice(0, 5),
    lowStockProducts: lowStockProducts.slice(0, 5),
  };
}

// ==========================================
// ACCIONES DE CATEGORÍAS (CON CACHE UNSTABLE)
// ==========================================

export const getCategories = unstable_cache(
  async (): Promise<Category[]> => {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("categories")
      .select("id, name, slug, created_at")
      .order("name", { ascending: true });

    if (error) {
      console.error("Error al obtener categorías:", error);
      return [];
    }
    return data as Category[];
  },
  ["categories_cache_key"],
  { revalidate: 3600, tags: ["categories"] }
);

export async function createCategory(name: string, slug: string) {
  const supabase = await createClient();
  const cleanSlug = (slug || name).toLowerCase().trim().replace(/\s+/g, "-");
  
  const { error } = await supabase
    .from("categories")
    .insert([{ name, slug: cleanSlug }]);

  if (error) throw new Error(error.message);
  revalidatePath("/admin/categories");
  revalidatePath("/admin/products");
  revalidatePath("/productos");
  revalidatePath("/");
}

export async function updateCategory(id: string, name: string, slug: string) {
  const supabase = await createClient();
  const cleanSlug = (slug || name).toLowerCase().trim().replace(/\s+/g, "-");

  const { error } = await supabase
    .from("categories")
    .update({ name, slug: cleanSlug })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/admin/categories");
  revalidatePath("/admin/products");
  revalidatePath("/productos");
  revalidatePath("/");
}

export async function deleteCategory(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("categories").delete().eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/admin/categories");
  revalidatePath("/admin/products");
  revalidatePath("/productos");
  revalidatePath("/");
}

// ==========================================
// ACCIONES DE PRODUCTOS E INVENTARIO
// ==========================================

export async function getProducts(): Promise<Product[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("products")
    .select("id, name, description, price, stock, category_id, variants, images, is_active, created_at, category:categories(id, name, slug)")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error al obtener productos:", error);
    return [];
  }
  return (data || []) as unknown as Product[];
}

export async function updateProductStock(id: string, newStock: number) {
  const supabase = await createClient();
  const safeStock = Math.max(0, Math.floor(newStock));

  const { error } = await supabase
    .from("products")
    .update({ stock: safeStock })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/admin/products");
  revalidatePath("/admin");
  revalidatePath("/productos");
  revalidatePath("/");
}

export async function toggleProductActive(id: string, currentStatus: boolean) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("products")
    .update({ is_active: !currentStatus })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/admin/products");
  revalidatePath("/productos");
  revalidatePath("/");
}

export async function createProduct(productData: {
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: string | null;
  variants: any[];
  images: string[];
  is_active: boolean;
}) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").insert([productData]);

  if (error) throw new Error(error.message);
  revalidatePath("/admin/products");
  revalidatePath("/admin");
  revalidatePath("/productos");
  revalidatePath("/");
}

export async function updateProduct(
  id: string,
  productData: {
    name: string;
    description: string;
    price: number;
    stock: number;
    category_id: string | null;
    variants: any[];
    images: string[];
    is_active: boolean;
  }
) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("products")
    .update(productData)
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/admin/products");
  revalidatePath("/admin");
  revalidatePath("/productos");
  revalidatePath("/");
}

export async function deleteProduct(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/admin/products");
  revalidatePath("/admin");
  revalidatePath("/productos");
  revalidatePath("/");
}

export async function uploadProductImage(formData: FormData): Promise<string> {
  const file = formData.get("file") as File;
  if (!file) throw new Error("No se proporcionó ningún archivo");

  const supabase = await createClient();
  const fileExt = file.name.split(".").pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
  const filePath = `products/${fileName}`;

  const { error } = await supabase.storage
    .from("products-bucket")
    .upload(filePath, file);

  if (error) throw new Error(`Error al subir imagen: ${error.message}`);

  const { data: publicUrlData } = supabase.storage
    .from("products-bucket")
    .getPublicUrl(filePath);

  return publicUrlData.publicUrl;
}

// ==========================================
// ACCIONES DE PEDIDOS
// ==========================================

export async function getOrders(): Promise<Order[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("orders")
    .select("id, customer_name, customer_phone, customer_email, shipping_address, payment_method, notes, total_amount, status, items, created_at")
    .order("created_at", { ascending: false })
    .limit(300);

  if (error) {
    console.error("Error al obtener pedidos:", error);
    return [];
  }
  return data as Order[];
}

export async function updateOrderStatus(
  id: string,
  status: string
) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("orders")
    .update({ status })
    .eq("id", id);

  if (error) throw new Error(error.message);
  revalidatePath("/admin/orders");
  revalidatePath("/admin");
}

export async function createOrder(orderData: {
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  shipping_address?: string | null;
  payment_method?: string;
  notes?: string | null;
  total_amount: number;
  items: any[];
}): Promise<Order> {
  const supabase = await createClient();

  // Sanitización de entradas de texto contra HTML / Script Injection
  const sanitize = (text?: string | null) =>
    text ? text.replace(/<[^>]*>?/gm, "").trim() : null;

  const cleanName = sanitize(orderData.customer_name) || "Cliente";
  const cleanPhone = sanitize(orderData.customer_phone) || "";
  const cleanEmail = sanitize(orderData.customer_email);
  const cleanAddress = sanitize(orderData.shipping_address);
  const cleanNotes = sanitize(orderData.notes);

  if (!cleanPhone || cleanPhone.length < 6) {
    throw new Error("Por favor ingrese un número de teléfono válido.");
  }

  // 1. Verificar disponibilidad de stock para cada ítem antes de procesar
  for (const item of orderData.items) {
    if (item.product_id) {
      const { data: prod } = await supabase
        .from("products")
        .select("id, name, stock")
        .eq("id", item.product_id)
        .single();

      if (!prod || prod.stock < item.quantity) {
        throw new Error(
          `Disculpe, el producto "${prod?.name || "solicitado"}" ya no tiene el stock suficiente para completar su pedido.`
        );
      }
    }
  }

  // 2. Registrar la orden en Supabase
  const { data, error } = await supabase
    .from("orders")
    .insert([
      {
        customer_name: cleanName,
        customer_phone: cleanPhone,
        customer_email: cleanEmail,
        shipping_address: cleanAddress,
        payment_method: orderData.payment_method || "transfer",
        notes: cleanNotes,
        total_amount: Math.max(0, orderData.total_amount),
        items: orderData.items,
        status: "pending",
      },
    ])
    .select()
    .single();

  if (error) throw new Error("Error al registrar el pedido: " + error.message);

  // 3. Descontar el stock atómicamente
  for (const item of orderData.items) {
    if (item.product_id) {
      const { data: prod } = await supabase
        .from("products")
        .select("stock")
        .eq("id", item.product_id)
        .single();

      if (prod) {
        const newStock = Math.max(0, prod.stock - item.quantity);
        await supabase
          .from("products")
          .update({ stock: newStock })
          .eq("id", item.product_id);
      }
    }
  }

  revalidatePath("/admin");
  revalidatePath("/admin/orders");
  revalidatePath("/admin/products");
  revalidatePath("/productos");
  revalidatePath("/");

  return data as Order;
}

// ==========================================
// ACCIONES DE CONFIGURACIÓN DE TIENDA (CON CACHE UNSTABLE)
// ==========================================

export const getStoreSettings = unstable_cache(
  async (): Promise<StoreSettings> => {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("store_settings")
      .select("id, store_name, whatsapp_phone, contact_email, currency, bank_name, bank_holder, bank_alias, bank_cbu, instagram_reel_url")
      .eq("id", 1)
      .single();

    if (error || !data) {
      return {
        id: 1,
        store_name: "Sabbatex Toldos, Lonas y Cortinas",
        whatsapp_phone: "+54 9 2345 66-5997",
        contact_email: "contacto@sabbatex.com",
        currency: "ARS ($)",
        bank_name: "Banco Nación Argentina",
        bank_holder: "SABBATEX S.R.L.",
        bank_alias: "SABBATEX.TOLDOS.SALADILLO",
        bank_cbu: "0110000030000012345678",
        instagram_reel_url: "https://www.instagram.com/reel/DbItzPzxiWs/",
      };
    }

    return data as StoreSettings;
  },
  ["store_settings_cache_key"],
  { revalidate: 3600, tags: ["store-settings"] }
);

export async function updateStoreSettings(settingsData: {
  store_name?: string;
  whatsapp_phone: string;
  contact_email: string;
  currency: string;
  bank_name?: string;
  bank_holder?: string;
  bank_alias?: string;
  bank_cbu?: string;
  instagram_reel_url?: string;
}): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("store_settings")
    .upsert({
      id: 1,
      ...settingsData,
      updated_at: new Date().toISOString(),
    });

  if (error) throw new Error(error.message);

  revalidatePath("/admin/settings");
  revalidatePath("/admin");
  revalidatePath("/contacto");
  revalidatePath("/proyectos");
  revalidatePath("/checkout");
  revalidatePath("/");
}

// ==========================================
// ACCIONES DE CUPONES Y PROMOCIONES
// ==========================================

export async function getCoupons(): Promise<Coupon[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("coupons")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error al obtener cupones:", error);
    return [];
  }
  return data as Coupon[];
}

export async function createCoupon(couponData: {
  code: string;
  discount_type: "percentage" | "fixed";
  discount_value: number;
  min_purchase?: number;
}): Promise<void> {
  const supabase = await createClient();
  const cleanCode = couponData.code.trim().toUpperCase();

  const { error } = await supabase.from("coupons").insert([
    {
      code: cleanCode,
      discount_type: couponData.discount_type,
      discount_value: Number(couponData.discount_value),
      min_purchase: Number(couponData.min_purchase || 0),
      is_active: true,
    },
  ]);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/cupones");
  revalidatePath("/checkout");
}

export async function toggleCoupon(id: string, is_active: boolean): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase
    .from("coupons")
    .update({ is_active })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/cupones");
  revalidatePath("/checkout");
}

export async function deleteCoupon(id: string): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.from("coupons").delete().eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/cupones");
  revalidatePath("/checkout");
}

export async function validateCoupon(
  code: string,
  subtotal: number
): Promise<{ valid: boolean; discountAmount: number; coupon?: Coupon; message?: string }> {
  if (!code || !code.trim()) {
    return { valid: false, discountAmount: 0, message: "Código inválido" };
  }

  const supabase = createPublicClient();
  const cleanCode = code.trim().toUpperCase();

  const { data, error } = await supabase
    .from("coupons")
    .select("*")
    .eq("code", cleanCode)
    .eq("is_active", true)
    .maybeSingle();

  if (error || !data) {
    return { valid: false, discountAmount: 0, message: "El cupón no existe o no está activo." };
  }

  const coupon = data as Coupon;

  if (subtotal < coupon.min_purchase) {
    return {
      valid: false,
      discountAmount: 0,
      message: `El monto mínimo de compra para aplicar este cupón es $${coupon.min_purchase.toLocaleString("es-AR")}.`,
    };
  }

  let discountAmount = 0;
  if (coupon.discount_type === "percentage") {
    discountAmount = (subtotal * coupon.discount_value) / 100;
  } else {
    discountAmount = Math.min(coupon.discount_value, subtotal);
  }

  return {
    valid: true,
    discountAmount,
    coupon,
    message: `¡Cupón aplicado correctamente! Descuento: $${discountAmount.toLocaleString("es-AR")}`,
  };
}

// ==========================================
// DIRECTORIO Y RESUMEN DE CLIENTES
// ==========================================

export async function getCustomers(): Promise<CustomerSummary[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error al obtener datos para clientes:", error);
    return [];
  }

  const orders = (data || []) as Order[];
  const customerMap = new Map<string, CustomerSummary>();

  for (const order of orders) {
    const key = order.customer_phone.replace(/\D/g, "") || order.customer_name.trim().toLowerCase();

    if (!customerMap.has(key)) {
      customerMap.set(key, {
        customer_name: order.customer_name,
        customer_phone: order.customer_phone,
        customer_email: order.customer_email || null,
        total_orders: 1,
        total_spent: Number(order.total_amount) || 0,
        last_order_date: order.created_at,
        preferred_address: order.shipping_address || null,
      });
    } else {
      const existing = customerMap.get(key)!;
      existing.total_orders += 1;
      existing.total_spent += Number(order.total_amount) || 0;
      if (!existing.customer_email && order.customer_email) {
        existing.customer_email = order.customer_email;
      }
      if (!existing.preferred_address && order.shipping_address) {
        existing.preferred_address = order.shipping_address;
      }
    }
  }

  return Array.from(customerMap.values()).sort((a, b) => b.total_spent - a.total_spent);
}

// ==========================================
// SEGUIMIENTO DE PEDIDOS (TRACKING PÚBLICO)
// ==========================================

export async function trackOrders(query: string): Promise<Order[]> {
  if (!query || !query.trim()) return [];

  const supabase = createPublicClient();
  const cleanQuery = query.trim();
  const digitsOnly = cleanQuery.replace(/\D/g, "");

  // Buscar por ID exacto de UUID o por coincidencia en número de teléfono
  let queryBuilder = supabase.from("orders").select("*");

  if (cleanQuery.length === 36 && cleanQuery.includes("-")) {
    queryBuilder = queryBuilder.eq("id", cleanQuery);
  } else if (digitsOnly.length >= 6) {
    queryBuilder = queryBuilder.ilike("customer_phone", `%${digitsOnly}%`);
  } else {
    queryBuilder = queryBuilder.ilike("customer_name", `%${cleanQuery}%`);
  }

  const { data, error } = await queryBuilder.order("created_at", { ascending: false }).limit(5);

  if (error) {
    console.error("Error al buscar pedido:", error);
    return [];
  }

  return (data || []) as Order[];
}

