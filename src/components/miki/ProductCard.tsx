import { Heart, Star, Plus } from "lucide-react";
import { Product } from "@/data/products";
import { useShop } from "@/context/ShopContext";
import { motion } from "framer-motion";

const badgeStyles: Record<string, string> = {
  Yeni: "bg-primary text-primary-foreground",
  Endirim: "bg-destructive text-destructive-foreground",
  Bestseller: "bg-accent text-accent-foreground",
};

export const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const liked = wishlist.includes(product.id);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group relative bg-card rounded-3xl p-4 shadow-card hover:shadow-hover transition-smooth flex flex-col"
    >
      <div className="relative overflow-hidden rounded-2xl bg-secondary aspect-square mb-4">
        <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        {product.badge && (
          <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold ${badgeStyles[product.badge]}`}>
            {product.badge}
          </span>
        )}
        {product.discount && (
          <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold bg-destructive text-destructive-foreground">
            -{product.discount}%
          </span>
        )}
        <button
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full backdrop-blur bg-background/80 flex items-center justify-center transition-smooth hover:scale-110 ${liked ? "text-destructive" : "text-foreground"}`}
        >
          <Heart className="w-4 h-4" fill={liked ? "currentColor" : "none"} />
        </button>
      </div>

      <p className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold mb-1">{product.brand}</p>
      <h3 className="font-display font-bold text-foreground leading-tight mb-2 line-clamp-2 min-h-[2.5rem]">{product.name}</h3>

      <div className="flex items-center gap-1 mb-3">
        <Star className="w-3.5 h-3.5 fill-accent text-accent" />
        <span className="text-xs font-bold">{product.rating}</span>
        <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
      </div>

      <div className="flex items-end justify-between gap-2 mt-auto mb-3">
        <div>
          <div className="text-xl font-display font-extrabold text-primary">{product.price.toFixed(2)} ₼</div>
          {product.originalPrice && (
            <div className="text-xs text-muted-foreground line-through">{product.originalPrice.toFixed(2)} ₼</div>
          )}
        </div>
      </div>

      <button
        onClick={() => addToCart(product)}
        className="w-full bg-primary hover:bg-accent text-primary-foreground hover:text-accent-foreground py-2.5 rounded-xl font-bold text-sm transition-smooth flex items-center justify-center gap-2 group/btn"
      >
        <Plus className="w-4 h-4 group-hover/btn:rotate-90 transition-transform" />
        Səbətə əlavə et
      </button>
    </motion.div>
  );
};
