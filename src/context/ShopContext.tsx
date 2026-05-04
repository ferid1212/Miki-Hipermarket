import { createContext, useContext, useState, ReactNode, useMemo } from "react";
import { Product } from "@/data/products";

type CartItem = Product & { qty: number };

type ShopCtx = {
  cart: CartItem[];
  wishlist: number[];
  cartOpen: boolean;
  searchOpen: boolean;
  addToCart: (p: Product) => void;
  removeFromCart: (id: number) => void;
  updateQty: (id: number, qty: number) => void;
  toggleWishlist: (id: number) => void;
  clearCart: () => void;
  setCartOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  cartCount: number;
  cartTotal: number;
};

const Ctx = createContext<ShopCtx | null>(null);

export const ShopProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const addToCart = (p: Product) => {
    setCart((c) => {
      const existing = c.find((i) => i.id === p.id);
      if (existing) return c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { ...p, qty: 1 }];
    });
    setCartOpen(true);
  };
  const removeFromCart = (id: number) => setCart((c) => c.filter((i) => i.id !== id));
  const updateQty = (id: number, qty: number) =>
    setCart((c) => (qty <= 0 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty } : i))));
  const toggleWishlist = (id: number) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  const clearCart = () => setCart([]);

  const { cartCount, cartTotal } = useMemo(() => ({
    cartCount: cart.reduce((s, i) => s + i.qty, 0),
    cartTotal: cart.reduce((s, i) => s + i.price * i.qty, 0),
  }), [cart]);

  return (
    <Ctx.Provider value={{ cart, wishlist, cartOpen, searchOpen, addToCart, removeFromCart, updateQty, toggleWishlist, clearCart, setCartOpen, setSearchOpen, cartCount, cartTotal }}>
      {children}
    </Ctx.Provider>
  );
};

export const useShop = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useShop must be used within ShopProvider");
  return c;
};
