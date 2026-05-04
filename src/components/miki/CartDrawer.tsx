import { useShop } from "@/context/ShopContext";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export const CartDrawer = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { cart, cartOpen, setCartOpen, updateQty, removeFromCart, clearCart, cartTotal, cartCount } = useShop();
  const delivery = cartTotal >= 20 || cartTotal === 0 ? 0 : 3;
  const handleCheckout = () => {
    if (!isAuthenticated) {
      setCartOpen(false);
      navigate("/login", { state: { from: "/" } });
      return;
    }
    const finalTotal = (cartTotal + delivery).toFixed(2);
    clearCart();
    setCartOpen(false);
    toast.success(`Sifariş tamamlandı. Cəmi ${finalTotal} ₼`);
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)} className="fixed inset-0 bg-foreground/40 backdrop-blur-sm z-50" />
          <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 220 }} className="fixed right-0 top-0 bottom-0 w-full sm:w-[440px] bg-background z-50 flex flex-col shadow-2xl">
            <div className="flex items-center justify-between p-5 border-b border-border">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h3 className="font-display font-extrabold text-lg">Səbətim ({cartCount})</h3>
              </div>
              <button onClick={() => setCartOpen(false)} className="p-2 rounded-xl hover:bg-secondary"><X className="w-5 h-5" /></button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-6">
                <div className="w-20 h-20 rounded-full gradient-soft flex items-center justify-center text-4xl mb-4">🛒</div>
                <h4 className="font-display font-bold text-xl mb-2">Səbətiniz boşdur</h4>
                <p className="text-sm text-muted-foreground mb-6">Məhsul əlavə etməyə başlayın</p>
                <button onClick={() => setCartOpen(false)} className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:bg-primary-glow transition-smooth">Alış-verişə başla</button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {cart.map((item) => (
                    <div key={item.id} className="flex gap-3 bg-card rounded-2xl p-3 shadow-card">
                      <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] uppercase text-muted-foreground font-semibold">{item.brand}</p>
                        <h4 className="font-bold text-sm leading-tight line-clamp-2">{item.name}</h4>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-1 bg-secondary rounded-lg">
                            <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-7 h-7 flex items-center justify-center hover:text-primary"><Minus className="w-3 h-3" /></button>
                            <span className="w-6 text-center font-bold text-sm">{item.qty}</span>
                            <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-7 h-7 flex items-center justify-center hover:text-primary"><Plus className="w-3 h-3" /></button>
                          </div>
                          <div className="font-display font-extrabold text-primary">{(item.price * item.qty).toFixed(2)} ₼</div>
                        </div>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-muted-foreground hover:text-destructive p-1 self-start"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border p-5 space-y-3 bg-secondary/40">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Ara cəmi</span>
                    <span className="font-semibold">{cartTotal.toFixed(2)} ₼</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Çatdırılma</span>
                    <span className="font-semibold">{delivery === 0 ? "Pulsuz" : `${delivery.toFixed(2)} ₼`}</span>
                  </div>
                  <div className="flex justify-between font-display font-extrabold text-lg pt-2 border-t border-border">
                    <span>Cəmi</span>
                    <span className="text-primary">{(cartTotal + delivery).toFixed(2)} ₼</span>
                  </div>
                  <button onClick={handleCheckout} className="w-full gradient-green text-primary-foreground py-4 rounded-2xl font-bold hover:shadow-hover transition-smooth">Sifarişi Tamamla</button>
                  <button onClick={() => setCartOpen(false)} className="w-full text-center text-sm text-muted-foreground hover:text-primary">Alış-verişə davam et</button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
