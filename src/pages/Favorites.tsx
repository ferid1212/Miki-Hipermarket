import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Header } from "@/components/miki/Header";
import { Footer } from "@/components/miki/Footer";
import { CartDrawer } from "@/components/miki/CartDrawer";
import { SearchModal } from "@/components/miki/SearchModal";
import { ProductCard } from "@/components/miki/ProductCard";
import { products } from "@/data/products";
import { useShop } from "@/context/ShopContext";

const Favorites = () => {
  const { wishlist } = useShop();
  const favoriteProducts = useMemo(
    () => products.filter((p) => wishlist.includes(p.id)),
    [wishlist],
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pt-8 pb-16">
        <div className="mb-8">
          <h1 className="font-display font-extrabold text-2xl md:text-3xl flex items-center gap-2">
            <Heart className="w-8 h-8 text-destructive fill-destructive" aria-hidden />
            Sevimlilər
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Ürək ilə saxladığınız məhsullar</p>
        </div>

        {favoriteProducts.length === 0 ? (
          <div className="rounded-3xl border border-border bg-card p-12 text-center max-w-lg mx-auto">
            <Heart className="w-14 h-14 mx-auto text-muted-foreground mb-4" strokeWidth={1.25} />
            <p className="font-semibold text-foreground mb-2">Hələ sevimli məhsul yoxdur</p>
            <p className="text-sm text-muted-foreground mb-6">Ana səhifədə məhsulların üzərindəki ürək ikonuna basın — onlar bura əlavə olunacaq.</p>
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold px-6 py-2.5 text-sm hover:bg-accent hover:text-accent-foreground transition-smooth"
            >
              Məhsullara bax
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {favoriteProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </main>
      <Footer />
      <CartDrawer />
      <SearchModal />
    </div>
  );
};

export default Favorites;
