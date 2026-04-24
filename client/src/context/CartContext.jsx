import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    const raw = localStorage.getItem("cart_items");
    return raw ? JSON.parse(raw) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart_items", JSON.stringify(items));
  }, [items]);

  const addToCart = (product) => {
    setItems((prev) => {
      const index = prev.findIndex((item) => item.id === product.id);

      if (index !== -1) {
        const copy = [...prev];
        copy[index] = { ...copy[index], qty: copy[index].qty + 1 };
        return copy;
      }

      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQty = (id, qty) => {
    const nextQty = Math.max(1, Number(qty));
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, qty: nextQty } : item)));
  };

  const clearCart = () => setItems([]);

  const total = items.reduce((acc, item) => acc + item.price * item.qty, 0);

  const value = useMemo(
    () => ({ items, addToCart, removeItem, updateQty, clearCart, total }),
    [items, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => useContext(CartContext);
