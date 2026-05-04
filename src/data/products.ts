export type Product = {
  id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: "Yeni" | "Endirim" | "Bestseller";
  inStock: boolean;
};

export const categories = [
  { slug: "meyve", label: "Meyvə & Tərəvəz", emoji: "🍎" },
  { slug: "et", label: "Ət & Balıq", emoji: "🥩" },
  { slug: "sud", label: "Süd Məhsulları", emoji: "🥛" },
  { slug: "corek", label: "Çörək", emoji: "🥖" },
  { slug: "icki", label: "İçkilər", emoji: "🥤" },
  { slug: "ev", label: "Ev üçün", emoji: "🧴" },
  { slug: "elektronika", label: "Elektronika", emoji: "📱" },
  { slug: "kosmetika", label: "Kosmetika", emoji: "💄" },
  { slug: "usaq", label: "Uşaq Məhsulları", emoji: "🍼" },
  { slug: "evheyvanlari", label: "Ev Heyvanları", emoji: "🐾" },
];

export const products: Product[] = [
  { id: 1, name: "Azərbaycan Narı", brand: "Goychay", category: "meyve", price: 4.5, originalPrice: 6, discount: 25, rating: 4.8, reviewCount: 234, image: "/nar-img.jpg", badge: "Endirim", inStock: true },
  { id: 2, name: "Quba Alması (1kg)", brand: "Quba Bağları", category: "meyve", price: 2.2, rating: 4.6, reviewCount: 187, image: "/quba-almasi.jpg", badge: "Bestseller", inStock: true },
  { id: 3, name: "Lənkəran Mandarini", brand: "Cənub", category: "meyve", price: 3.1, originalPrice: 4, discount: 23, rating: 4.7, reviewCount: 142, image: "/lenkeran-mandalini.jpg", badge: "Endirim", inStock: true },
  { id: 4, name: "Şəki Heyvası", brand: "Şəki Bağları", category: "meyve", price: 2.8, rating: 4.5, reviewCount: 98, image: "/Seki-heyvasi.webp", inStock: true },
  { id: 5, name: "Təzə Pomidor (1kg)", brand: "Yerli", category: "meyve", price: 1.9, rating: 4.4, reviewCount: 312, image: "/pomidor.png", badge: "Yeni", inStock: true },

  { id: 6, name: "Quzu Əti (1kg)", brand: "Atena", category: "et", price: 18.5, rating: 4.9, reviewCount: 421, image: "/quzu-eti.webp", badge: "Bestseller", inStock: true },
  { id: 7, name: "Mal Filesi", brand: "Atena", category: "et", price: 24, originalPrice: 30, discount: 20, rating: 4.8, reviewCount: 198, image: "/mal-eti.webp", badge: "Endirim", inStock: true },
  { id: 8, name: "Kür Naxası", brand: "Xəzər Balıq", category: "et", price: 14.2, rating: 4.6, reviewCount: 76, image: "/kur-baligi.jpg", inStock: true },
  { id: 9, name: "Toyuq Döşü (1kg)", brand: "Aysu", category: "et", price: 7.8, rating: 4.5, reviewCount: 289, image: "/toyuq-dos-eti.jpg", inStock: true },
  { id: 10, name: "Lavanqa Balıq", brand: "Xəzər Balıq", category: "et", price: 22, rating: 4.7, reviewCount: 54, image: "/lavanqa-baliq.jpg", badge: "Yeni", inStock: true },

  { id: 11, name: "Şollar Südü 1L", brand: "Şollar", category: "sud", price: 1.4, rating: 4.7, reviewCount: 502, image: "/sud.webp", badge: "Bestseller", inStock: true },
  { id: 12, name: "Pendir Motal", brand: "Atena", category: "sud", price: 9.5, originalPrice: 12, discount: 21, rating: 4.8, reviewCount: 167, image: "/motal-pendir.jpg", badge: "Endirim", inStock: true },
  { id: 13, name: "Qatıq 500g", brand: "Palsüd", category: "sud", price: 1.8, rating: 4.5, reviewCount: 234, image: "/qatiq.webp", inStock: true },
  { id: 14, name: "Kərə Yağı 200g", brand: "Milla", category: "sud", price: 4.2, rating: 4.6, reviewCount: 145, image: "/yag.webp", inStock: true },
  { id: 15, name: "Süzmə 400g", brand: "Şollar", category: "sud", price: 3.5, rating: 4.4, reviewCount: 89, image: "/suzme.jpg", badge: "Yeni", inStock: true },

  { id: 16, name: "Təndir Çörəyi", brand: "Bakı Çörək", category: "corek", price: 0.8, rating: 4.9, reviewCount: 678, image: "/tendir-coreyi.jpg", badge: "Bestseller", inStock: true },
  { id: 17, name: "Lavaş 5 ədəd", brand: "Bakı Çörək", category: "corek", price: 1.2, rating: 4.7, reviewCount: 345, image: "/lavas.jpg", inStock: true },
  { id: 18, name: "Şəkərbura (500g)", brand: "Şirniyyat Evi", category: "corek", price: 6.5, originalPrice: 8, discount: 19, rating: 4.8, reviewCount: 213, image: "/sekerbura.jpg", badge: "Endirim", inStock: true },
  { id: 19, name: "Paxlava (1kg)", brand: "Şirniyyat Evi", category: "corek", price: 14, rating: 4.9, reviewCount: 432, image: "/paxlava.jpg", badge: "Bestseller", inStock: true },
  { id: 20, name: "Bulka 6 ədəd", brand: "Bakı Çörək", category: "corek", price: 1.5, rating: 4.3, reviewCount: 87, image: "/bulka.jpg", inStock: true },

  { id: 21, name: "İsti Çay 250g", brand: "Azərçay", category: "icki", price: 3.2, rating: 4.8, reviewCount: 567, image: "/azercay.webp", badge: "Bestseller", inStock: true },
  { id: 22, name: "Sirab Su 1.5L", brand: "Sirab", category: "icki", price: 0.9, rating: 4.6, reviewCount: 432, image: "/sirab.webp", inStock: true },
  { id: 23, name: "Nar Şərabı", brand: "Az-Granata", category: "icki", price: 18, originalPrice: 24, discount: 25, rating: 4.7, reviewCount: 198, image: "/nar-serabi.jpg", badge: "Endirim", inStock: true },
  { id: 24, name: "Limonad Tarxun", brand: "Sirab", category: "icki", price: 1.8, rating: 4.5, reviewCount: 156, image: "/limonad.webp", badge: "Yeni", inStock: true },

  { id: 25, name: "Yuyucu Vasitə 1L", brand: "Fairy", category: "ev", price: 4.5, rating: 4.6, reviewCount: 234, image: "/fairy.jpg", inStock: true },
  { id: 26, name: "Tualet Kağızı 12-li", brand: "Familia", category: "ev", price: 8.9, originalPrice: 11, discount: 19, rating: 4.5, reviewCount: 312, image: "/tualet-kagizi.jpg", badge: "Endirim", inStock: true },
  { id: 27, name: "Çamaşır Tozu 3kg", brand: "Ariel", category: "ev", price: 16, rating: 4.7, reviewCount: 198, image: "/Ariel.webp", badge: "Bestseller", inStock: true },

  { id: 28, name: "Bluetooth Qulaqlıq", brand: "Anker", category: "elektronika", price: 89, originalPrice: 120, discount: 26, rating: 4.6, reviewCount: 432, image: "/qulaqliq.png", badge: "Endirim", inStock: true },
  { id: 29, name: "Smart Tərəzi", brand: "Xiaomi", category: "elektronika", price: 65, rating: 4.7, reviewCount: 187, image: "/terezi.png", badge: "Yeni", inStock: true },
  { id: 30, name: "Şarj Cihazı 65W", brand: "Anker", category: "elektronika", price: 45, rating: 4.8, reviewCount: 256, image: "/sarj-cihazi.webp", badge: "Bestseller", inStock: true },
  { id: 31, name: "USB-C Kabel 2m", brand: "Baseus", category: "elektronika", price: 12, rating: 4.5, reviewCount: 134, image: "/usb.webp", inStock: true },

  { id: 32, name: "Üz Kremi", brand: "Nivea", category: "kosmetika", price: 9.5, rating: 4.6, reviewCount: 189, image: "/uz-kremi.webp", inStock: true },
  { id: 33, name: "Şampun 400ml", brand: "Head & Shoulders", category: "kosmetika", price: 7.2, originalPrice: 9, discount: 20, rating: 4.7, reviewCount: 267, image: "/head-sampun.avif", badge: "Endirim", inStock: true },
  { id: 34, name: "Ətir 50ml", brand: "Lambre", category: "kosmetika", price: 28, rating: 4.5, reviewCount: 98, image: "/etir.jpg", badge: "Yeni", inStock: true },
];

export const brands = ["Azərçay", "Şollar", "Atena", "Sirab", "Bakı Çörək", "Milla", "Aysu", "Palsüd", "Goychay", "Familia"];
