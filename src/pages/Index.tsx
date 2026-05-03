import { ShopProvider } from "@/context/ShopContext";
import { Header } from "@/components/miki/Header";
import { Hero } from "@/components/miki/Hero";
import { CategoryGrid } from "@/components/miki/CategoryGrid";
import { DealsOfDay } from "@/components/miki/DealsOfDay";
import { FeaturedGrid } from "@/components/miki/FeaturedGrid";
import { CategorySection } from "@/components/miki/CategorySection";
import { PromoBanners } from "@/components/miki/PromoBanners";
import { FreshArrivals } from "@/components/miki/FreshArrivals";
import { Brands } from "@/components/miki/Brands";
import { USP } from "@/components/miki/USP";
import { Footer } from "@/components/miki/Footer";
import { CartDrawer } from "@/components/miki/CartDrawer";
import { SearchModal } from "@/components/miki/SearchModal";

const Index = () => (
  <ShopProvider>
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <CategoryGrid />
        <DealsOfDay />
        <FeaturedGrid />
        <CategorySection />
        <PromoBanners />
        <FreshArrivals />
        <Brands />
        <USP />
      </main>
      <Footer />
      <CartDrawer />
      <SearchModal />
    </div>
  </ShopProvider>
);

export default Index;
