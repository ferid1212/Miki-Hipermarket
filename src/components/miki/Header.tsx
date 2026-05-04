import { Heart, MapPin, Search, ShoppingCart, User, ChevronDown, Menu } from "lucide-react";
import { Logo } from "./Logo";
import { useShop } from "@/context/ShopContext";
import { categories } from "@/data/products";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export const Header = () => {
  const { cartCount, setCartOpen, setSearchOpen, wishlist } = useShop();
  const { isAuthenticated, userEmail, logout } = useAuth();
  const [mobileNav, setMobileNav] = useState(false);

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-4 h-20">
          <Link to="/" className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xl">
            <Logo />
          </Link>

          <button onClick={() => setSearchOpen(true)} className="hidden md:flex flex-1 max-w-2xl mx-auto items-center gap-3 bg-secondary hover:bg-muted transition-smooth rounded-2xl px-5 py-3 group border border-transparent hover:border-primary/20">
            <span className="flex items-center gap-1 text-sm font-semibold text-foreground border-r border-border pr-3">
              Bütün <ChevronDown className="w-4 h-4" />
            </span>
            <Search className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground flex-1 text-left">Məhsul axtar... məsələn "Quba alması"</span>
            <span className="text-xs px-2 py-1 rounded-md bg-background text-muted-foreground font-mono">⌘K</span>
          </button>

          <div className="flex items-center gap-1 md:gap-2 ml-auto">
            <button className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-secondary transition-smooth">
              <MapPin className="w-4 h-4 text-primary" />
              <div className="text-left leading-tight">
                <div className="text-[10px] text-muted-foreground">Çatdırılma</div>
                <div className="text-xs font-semibold">Bakı, Nəsimi</div>
              </div>
            </button>
            <Link
              to="/sevimliler"
              className="relative p-2.5 rounded-xl hover:bg-secondary transition-smooth inline-flex"
              aria-label="Sevimlilər"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-accent text-[10px] font-bold flex items-center justify-center">{wishlist.length}</span>
              )}
            </Link>
            <motion.button whileTap={{ scale: 0.9 }} onClick={() => setCartOpen(true)} className="relative p-2.5 rounded-xl gradient-green text-primary-foreground hover:shadow-hover transition-smooth">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <motion.span key={cartCount} initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-accent text-accent-foreground text-[11px] font-bold flex items-center justify-center">{cartCount}</motion.span>
              )}
            </motion.button>
            {isAuthenticated ? (
              <div className="hidden sm:flex items-center gap-2">
                <span className="text-xs text-muted-foreground max-w-28 truncate">{userEmail}</span>
                <button
                  onClick={logout}
                  className="px-3 py-2 rounded-xl hover:bg-secondary transition-smooth text-xs font-semibold"
                >
                  Çıxış
                </button>
              </div>
            ) : (
              <Link to="/login" className="p-2.5 rounded-xl hover:bg-secondary transition-smooth hidden sm:block" aria-label="Login ol"><User className="w-5 h-5" /></Link>
            )}
            <button className="p-2.5 rounded-xl hover:bg-secondary transition-smooth md:hidden" onClick={() => setMobileNav(v => !v)}><Menu className="w-5 h-5" /></button>
          </div>
        </div>

        <button onClick={() => setSearchOpen(true)} className="md:hidden w-full flex items-center gap-3 bg-secondary rounded-xl px-4 py-2.5 mb-3">
          <Search className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Məhsul axtar...</span>
        </button>

        <nav className={`${mobileNav ? "block" : "hidden"} md:block pb-3`}>
          <div className="flex md:items-center gap-1 overflow-x-auto scrollbar-hide flex-col md:flex-row">
            {categories.map((c) => (
              <a key={c.slug} href={`#${c.slug}`} className="whitespace-nowrap text-sm font-semibold text-muted-foreground hover:text-primary hover:bg-secondary px-3 py-2 rounded-lg transition-smooth flex items-center gap-1.5">
                <span>{c.emoji}</span>{c.label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
};
