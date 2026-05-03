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

const img = (seed: string | number) => `https://picsum.photos/seed/miki${seed}/600/600`;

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
  { id: 1, name: "Azərbaycan Narı", brand: "Goychay", category: "meyve", price: 4.5, originalPrice: 6, discount: 25, rating: 4.8, reviewCount: 234, image: img(1), badge: "Endirim", inStock: true },
  { id: 2, name: "Quba Alması (1kg)", brand: "Quba Bağları", category: "meyve", price: 2.2, rating: 4.6, reviewCount: 187, image: img(2), badge: "Bestseller", inStock: true },
  { id: 3, name: "Lənkəran Mandarini", brand: "Cənub", category: "meyve", price: 3.1, originalPrice: 4, discount: 23, rating: 4.7, reviewCount: 142, image: img(3), badge: "Endirim", inStock: true },
  { id: 4, name: "Şəki Heyvası", brand: "Şəki Bağları", category: "meyve", price: 2.8, rating: 4.5, reviewCount: 98, image: img(4), inStock: true },
  { id: 5, name: "Təzə Pomidor (1kg)", brand: "Yerli", category: "meyve", price: 1.9, rating: 4.4, reviewCount: 312, image: img(5), badge: "Yeni", inStock: true },

  { id: 6, name: "Quzu Əti (1kg)", brand: "Atena", category: "et", price: 18.5, rating: 4.9, reviewCount: 421, image: img(6), badge: "Bestseller", inStock: true },
  { id: 7, name: "Mal Filesi", brand: "Atena", category: "et", price: 24, originalPrice: 30, discount: 20, rating: 4.8, reviewCount: 198, image: img(7), badge: "Endirim", inStock: true },
  { id: 8, name: "Kür Naxası", brand: "Xəzər Balıq", category: "et", price: 14.2, rating: 4.6, reviewCount: 76, image: img(8), inStock: true },
  { id: 9, name: "Toyuq Döşü (1kg)", brand: "Aysu", category: "et", price: 7.8, rating: 4.5, reviewCount: 289, image: img(9), inStock: true },
  { id: 10, name: "Lavanqa Balıq", brand: "Xəzər Balıq", category: "et", price: 22, rating: 4.7, reviewCount: 54, image: img(10), badge: "Yeni", inStock: true },

  { id: 11, name: "Şollar Südü 1L", brand: "Şollar", category: "sud", price: 1.4, rating: 4.7, reviewCount: 502, image: img(11), badge: "Bestseller", inStock: true },
  { id: 12, name: "Pendir Motal", brand: "Atena", category: "sud", price: 9.5, originalPrice: 12, discount: 21, rating: 4.8, reviewCount: 167, image: img(12), badge: "Endirim", inStock: true },
  { id: 13, name: "Qatıq 500g", brand: "Palsüd", category: "sud", price: 1.8, rating: 4.5, reviewCount: 234, image: img(13), inStock: true },
  { id: 14, name: "Kərə Yağı 200g", brand: "Milla", category: "sud", price: 4.2, rating: 4.6, reviewCount: 145, image: img(14), inStock: true },
  { id: 15, name: "Süzmə 400g", brand: "Şollar", category: "sud", price: 3.5, rating: 4.4, reviewCount: 89, image: img(15), badge: "Yeni", inStock: true },

  { id: 16, name: "Təndir Çörəyi", brand: "Bakı Çörək", category: "corek", price: 0.8, rating: 4.9, reviewCount: 678, image: img(16), badge: "Bestseller", inStock: true },
  { id: 17, name: "Lavaş 5 ədəd", brand: "Bakı Çörək", category: "corek", price: 1.2, rating: 4.7, reviewCount: 345, image: img(17), inStock: true },
  { id: 18, name: "Şəkərbura (500g)", brand: "Şirniyyat Evi", category: "corek", price: 6.5, originalPrice: 8, discount: 19, rating: 4.8, reviewCount: 213, image: img(18), badge: "Endirim", inStock: true },
  { id: 19, name: "Paxlava (1kg)", brand: "Şirniyyat Evi", category: "corek", price: 14, rating: 4.9, reviewCount: 432, image: img(19), badge: "Bestseller", inStock: true },
  { id: 20, name: "Bulka 6 ədəd", brand: "Bakı Çörək", category: "corek", price: 1.5, rating: 4.3, reviewCount: 87, image: img(20), inStock: true },

  { id: 21, name: "İsti Çay 250g", brand: "Azərçay", category: "icki", price: 3.2, rating: 4.8, reviewCount: 567, image: img(21), badge: "Bestseller", inStock: true },
  { id: 22, name: "Sirab Su 1.5L", brand: "Sirab", category: "icki", price: 0.9, rating: 4.6, reviewCount: 432, image: img(22), inStock: true },
  { id: 23, name: "Nar Şərabı", brand: "Az-Granata", category: "icki", price: 18, originalPrice: 24, discount: 25, rating: 4.7, reviewCount: 198, image: img(23), badge: "Endirim", inStock: true },
  { id: 24, name: "Limonad Tarxun", brand: "Sirab", category: "icki", price: 1.8, rating: 4.5, reviewCount: 156, image: img(24), badge: "Yeni", inStock: true },

  { id: 25, name: "Yuyucu Vasitə 1L", brand: "Fairy", category: "ev", price: 4.5, rating: 4.6, reviewCount: 234, image: img(25), inStock: true },
  { id: 26, name: "Tualet Kağızı 12-li", brand: "Familia", category: "ev", price: 8.9, originalPrice: 11, discount: 19, rating: 4.5, reviewCount: 312, image: img(26), badge: "Endirim", inStock: true },
  { id: 27, name: "Çamaşır Tozu 3kg", brand: "Ariel", category: "ev", price: 16, rating: 4.7, reviewCount: 198, image: img(27), badge: "Bestseller", inStock: true },

  { id: 28, name: "Bluetooth Qulaqlıq", brand: "Anker", category: "elektronika", price: 89, originalPrice: 120, discount: 26, rating: 4.6, reviewCount: 432, image: img(28), badge: "Endirim", inStock: true },
  { id: 29, name: "Smart Tərəzi", brand: "Xiaomi", category: "elektronika", price: 65, rating: 4.7, reviewCount: 187, image: img(29), badge: "Yeni", inStock: true },
  { id: 30, name: "Şarj Cihazı 65W", brand: "Anker", category: "elektronika", price: 45, rating: 4.8, reviewCount: 256, image: img(30), badge: "Bestseller", inStock: true },
  { id: 31, name: "USB-C Kabel 2m", brand: "Baseus", category: "elektronika", price: 12, rating: 4.5, reviewCount: 134, image: img(31), inStock: true },

  { id: 32, name: "Üz Kremi", brand: "Nivea", category: "kosmetika", price: 9.5, rating: 4.6, reviewCount: 189, image: img(32), inStock: true },
  { id: 33, name: "Şampun 400ml", brand: "Head & Shoulders", category: "kosmetika", price: 7.2, originalPrice: 9, discount: 20, rating: 4.7, reviewCount: 267, image: img(33), badge: "Endirim", inStock: true },
  { id: 34, name: "Ətir 50ml", brand: "Lambre", category: "kosmetika", price: 28, rating: 4.5, reviewCount: 98, image: img(34), badge: "Yeni", inStock: true },
];

export const brands = ["Azərçay", "Şollar", "Atena", "Sirab", "Bakı Çörək", "Milla", "Aysu", "Palsüd", "Goychay", "Familia"];
