"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product } from "@/types/database";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: Record<string, string>;
}

interface CartContextType {
  items: CartItem[];
  addItem: (product: Product, quantity?: number, selectedVariant?: Record<string, string>) => void;
  removeItem: (index: number) => void;
  updateQuantity: (index: number, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  totalAmount: number;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Cargar carrito desde localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("sabatex_cart");
      if (saved) {
        setItems(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Error al cargar carrito:", e);
    }
    setLoaded(true);
  }, []);

  // Guardar carrito en localStorage
  useEffect(() => {
    if (loaded) {
      localStorage.setItem("sabatex_cart", JSON.stringify(items));
    }
  }, [items, loaded]);

  const addItem = (
    product: Product,
    quantity = 1,
    selectedVariant?: Record<string, string>
  ) => {
    setItems((prev) => {
      // Buscar si ya existe el mismo producto con la misma variante
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          JSON.stringify(item.selectedVariant || {}) ===
            JSON.stringify(selectedVariant || {})
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        const currentQty = updated[existingIdx].quantity;
        const maxStock = product.stock;
        updated[existingIdx].quantity = Math.min(maxStock, currentQty + quantity);
        return updated;
      }

      return [
        ...prev,
        {
          product,
          quantity: Math.min(product.stock, quantity),
          selectedVariant,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const removeItem = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const updateQuantity = (index: number, quantity: number) => {
    setItems((prev) => {
      const updated = [...prev];
      if (quantity <= 0) {
        return updated.filter((_, i) => i !== index);
      }
      const maxStock = updated[index].product.stock;
      updated[index].quantity = Math.min(maxStock, quantity);
      return updated;
    });
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalAmount = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        totalAmount,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    return {
      items: [],
      addItem: () => {},
      removeItem: () => {},
      updateQuantity: () => {},
      clearCart: () => {},
      isCartOpen: false,
      setIsCartOpen: () => {},
      totalAmount: 0,
      totalItems: 0,
    };
  }
  return context;
}
