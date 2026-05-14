"use client";

import {
  BarChart3,
  Bell,
  Bookmark,
  Bot,
  Check,
  ChevronDown,
  CircleDollarSign,
  Grid2X2,
  Heart,
  Home,
  Layers3,
  Menu,
  MessageCircle,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trash2,
  User,
  X,
  Zap
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  type PanInfo
} from "framer-motion";
import type * as React from "react";
import { useEffect, useMemo, useState } from "react";

const categories = [
  "Fashion",
  "Ethnic Wear",
  "Sarees",
  "Sneakers",
  "Sports",
  "Beauty",
  "Mobiles",
  "Electronics",
  "Home & Kitchen",
  "Grocery",
  "Jewellery",
  "Books",
  "Toys",
  "Lifestyle"
] as const;

type Category = (typeof categories)[number];

type Product = {
  id: number;
  title: string;
  brand: string;
  category: Category;
  price: number;
  rating: number;
  discount: string;
  image: string;
  description: string;
  aiTag: string;
  color: string;
};

type ViewId =
  | "landing"
  | "discover"
  | "ai"
  | "wishlist"
  | "categories"
  | "tracker"
  | "profile";

type ProductInput = Omit<Product, "id" | "category">;

type ProductRow = [
  title: string,
  brand: string,
  price: number,
  rating: number,
  discount: string,
  image: string,
  description: string,
  aiTag: string
];

const indianImages = {
  fashion: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=900&q=85",
  ethnic: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85",
  saree: "https://images.unsplash.com/photo-1610189019523-8485fcba3fc3?auto=format&fit=crop&w=900&q=85",
  sneakers: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
  sports: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=85",
  beauty: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85",
  mobile: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=85",
  electronics: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
  home: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85",
  grocery: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85",
  jewellery: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=85",
  books: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=85",
  toys: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=900&q=85",
  lifestyle: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85"
};

const categoryColors = ["#ED5A2A", "#0E5E50", "#F2C84B", "#4FB1C8", "#B6A4E2", "#E89A86"];

const productRows: Record<Category, ProductRow[]> = {
  Fashion: [
    ["Ajio Slim Fit Denim Jacket", "DNMX", 1799, 4.5, "Flat 45% off", indianImages.fashion, "Lightweight denim layer for city evenings and campus fits.", "Great with your streetwear saves"],
    ["Myntra Linen Blend Shirt", "Roadster", 1299, 4.4, "₹700 off", indianImages.fashion, "Breathable linen-blend shirt for humid Indian summers.", "Office-to-weekend pick"],
    ["Max Regular Fit Chinos", "Max Fashion", 999, 4.3, "Buy 2 save ₹500", indianImages.fashion, "Everyday stretch chinos with a clean tapered shape.", "Budget-friendly essential"],
    ["H&M Oversized Graphic Tee", "H&M India", 799, 4.6, "New drop", indianImages.fashion, "Soft cotton tee with a relaxed streetwear silhouette.", "Trending in Gen Z carts"],
    ["Van Heusen Work Blazer", "Van Heusen", 3499, 4.5, "30% off", indianImages.fashion, "Sharp single-breasted blazer for presentations and dinners.", "Premium formal match"]
  ],
  "Ethnic Wear": [
    ["Libas Cotton Kurta Set", "Libas", 1899, 4.7, "₹900 off", indianImages.ethnic, "Printed cotton kurta set with straight pants and dupatta.", "Festive value pick"],
    ["Manyavar Nehru Jacket", "Manyavar", 2999, 4.6, "Wedding edit", indianImages.ethnic, "Textured sleeveless jacket for kurta and trouser layering.", "Ceremony-ready match"],
    ["W for Woman Rayon Kurti", "W", 1199, 4.4, "40% off", indianImages.ethnic, "Flowy rayon kurti with subtle embroidery and side pockets.", "Daily ethnic favorite"],
    ["Fabindia Ikat Dupatta", "Fabindia", 1490, 4.8, "Handloom pick", indianImages.ethnic, "Soft cotton dupatta with an artisanal ikat-inspired weave.", "Craft-led recommendation"],
    ["Biba Anarkali Set", "Biba", 2799, 4.5, "₹1,200 off", indianImages.ethnic, "Flared anarkali set with festive print and airy lining.", "High-save occasion item"]
  ],
  Sarees: [
    ["Mimosa Banarasi Silk Saree", "Mimosa", 3299, 4.6, "₹1,500 off", indianImages.saree, "Rich zari-inspired silk blend saree with blouse piece.", "Wedding guest pick"],
    ["Suta Mul Cotton Saree", "Suta", 2890, 4.8, "Handcrafted", indianImages.saree, "Feather-soft cotton saree for all-day comfort.", "Slow-fashion signal"],
    ["Nalli Kanjivaram Style Saree", "Nalli", 5499, 4.7, "Festival deal", indianImages.saree, "Traditional silk-look saree with contrast border.", "Premium ethnic match"],
    ["Indya Pre-Draped Saree", "Indya", 2499, 4.5, "35% off", indianImages.saree, "Ready-to-wear saree with modern pleating and belt detail.", "Quick glam pick"],
    ["Kalanjali Linen Saree", "Kalanjali", 1999, 4.4, "₹800 off", indianImages.saree, "Textured linen saree for office and brunch styling.", "Minimal wardrobe fit"]
  ],
  Sneakers: [
    ["Nike Downshifter 13", "Nike", 4295, 4.6, "10% off", indianImages.sneakers, "Light running sneakers with cushioned everyday support.", "Popular in your size"],
    ["Adidas Runfalcon 3.0", "Adidas", 3599, 4.5, "₹1,000 off", indianImages.sneakers, "Versatile trainers for gym, travel, and daily commutes.", "Best value runner"],
    ["Puma Smashic Sneakers", "Puma", 2799, 4.4, "40% off", indianImages.sneakers, "Court-inspired sneaker with clean contrast branding.", "Pairs with saved denim"],
    ["Campus North Plus", "Campus", 1499, 4.3, "Deal of the day", indianImages.sneakers, "Affordable walking shoe with breathable mesh upper.", "Budget comfort pick"],
    ["Red Tape White Casual Sneakers", "Red Tape", 1899, 4.5, "60% off", indianImages.sneakers, "Minimal white sneakers for everyday Indian casualwear.", "High wishlist signal"]
  ],
  Sports: [
    ["HRX Training Joggers", "HRX", 1199, 4.4, "50% off", indianImages.sports, "Stretch joggers for workouts, walks, and errands.", "Athleisure match"],
    ["Nivia Storm Football", "Nivia", 799, 4.5, "₹300 off", indianImages.sports, "Durable football for turf and school grounds.", "Weekend sport pick"],
    ["Decathlon Yoga Mat 6mm", "Decathlon", 999, 4.6, "Best seller", indianImages.sports, "Grippy mat for yoga, stretching, and home workouts.", "Home fitness favorite"],
    ["Boldfit Resistance Band Set", "Boldfit", 699, 4.4, "Combo deal", indianImages.sports, "Portable resistance bands for strength and mobility sessions.", "Compact gym add-on"],
    ["Yonex Nanoray Badminton Racquet", "Yonex", 2199, 4.7, "₹700 off", indianImages.sports, "Light racquet for fast rallies and club play.", "Top rated sport item"]
  ],
  Beauty: [
    ["Mamaearth Vitamin C Face Serum", "Mamaearth", 599, 4.4, "Buy 1 get 1", indianImages.beauty, "Brightening serum for dullness and uneven tone.", "Skincare routine fit"],
    ["Lakme 9to5 Matte Lip Color", "Lakme", 399, 4.3, "25% off", indianImages.beauty, "Office-friendly matte lipstick with comfortable wear.", "Popular shade match"],
    ["Minimalist Niacinamide 10%", "Minimalist", 599, 4.6, "₹100 off", indianImages.beauty, "Serum for oil control, pores, and clearer skin texture.", "High repeat purchase"],
    ["Plum Green Tea Moisturizer", "Plum", 470, 4.5, "30% off", indianImages.beauty, "Light gel moisturizer for Indian humid weather.", "Monsoon-friendly pick"],
    ["Nykaa Wanderlust Body Mist", "Nykaa", 349, 4.4, "Under ₹500", indianImages.beauty, "Everyday body mist with fresh floral notes.", "Giftable beauty find"]
  ],
  Mobiles: [
    ["iPhone 15 128GB", "Apple", 69900, 4.8, "Bank offer ₹4,000", indianImages.mobile, "A15-era premium camera phone with smooth iOS experience.", "Premium upgrade signal"],
    ["Samsung Galaxy S24 5G", "Samsung", 59999, 4.7, "Exchange bonus", indianImages.mobile, "Compact flagship Android with bright display and AI features.", "Android flagship match"],
    ["OnePlus Nord CE4", "OnePlus", 24999, 4.5, "No-cost EMI", indianImages.mobile, "Fast-charging 5G phone for daily multitasking.", "Value performance pick"],
    ["Redmi Note 13 Pro", "Xiaomi", 23999, 4.4, "₹2,000 off", indianImages.mobile, "High-resolution display and camera-first midrange phone.", "Best camera under ₹25k"],
    ["Realme Narzo 70 Pro", "Realme", 19999, 4.3, "Launch deal", indianImages.mobile, "Smooth gaming-ready phone with strong battery life.", "Budget 5G match"]
  ],
  Electronics: [
    ["boAt Airdopes 141 ANC", "boAt", 1499, 4.4, "65% off", indianImages.electronics, "ANC earbuds with low-latency mode and long battery backup.", "Commute favorite"],
    ["Noise ColorFit Pro 5", "Noise", 3999, 4.5, "₹1,500 off", indianImages.electronics, "Smartwatch with AMOLED display and health tracking.", "Wearable upgrade"],
    ["Sony WH-CH720N Headphones", "Sony", 8990, 4.7, "₹3,000 off", indianImages.electronics, "Wireless noise-cancelling headphones for work and travel.", "Premium audio pick"],
    ["JBL Flip Essential 2", "JBL", 6999, 4.6, "Festival price", indianImages.electronics, "Portable Bluetooth speaker with punchy bass.", "Party-ready add-on"],
    ["Portronics 65W GaN Charger", "Portronics", 1999, 4.5, "Combo saver", indianImages.electronics, "Compact fast charger for phone, tablet, and laptop.", "Travel tech essential"]
  ],
  "Home & Kitchen": [
    ["Prestige Svachh Pressure Cooker 5L", "Prestige", 2299, 4.6, "₹900 off", indianImages.home, "Stainless steel cooker designed for everyday Indian cooking.", "Kitchen staple pick"],
    ["Milton Thermosteel Flask 1L", "Milton", 899, 4.5, "35% off", indianImages.home, "Insulated flask for office tea, coffee, and travel.", "Daily use signal"],
    ["Hawkins Futura Tawa 28cm", "Hawkins", 1199, 4.7, "₹400 off", indianImages.home, "Hard-anodised tawa for dosas, rotis, and parathas.", "Popular kitchen add-on"],
    ["Wakefit Memory Foam Pillow", "Wakefit", 999, 4.4, "Buy 2 save ₹300", indianImages.home, "Supportive pillow with breathable cover.", "Sleep upgrade pick"],
    ["Urban Ladder Bedside Lamp", "Urban Ladder", 1799, 4.3, "40% off", indianImages.home, "Warm ambient lamp for bedrooms and reading corners.", "Home mood match"]
  ],
  Grocery: [
    ["Tata Sampann Toor Dal 1kg", "Tata Sampann", 189, 4.6, "₹25 off", indianImages.grocery, "Unpolished toor dal for everyday Indian meals.", "Monthly basket staple"],
    ["Aashirvaad Atta 10kg", "Aashirvaad", 499, 4.7, "Super saver", indianImages.grocery, "Whole wheat atta for soft rotis and parathas.", "Family pack pick"],
    ["Fortune Sunlite Oil 5L", "Fortune", 699, 4.5, "₹80 off", indianImages.grocery, "Refined sunflower oil for everyday cooking.", "High repeat grocery"],
    ["Bru Instant Coffee 200g", "Bru", 349, 4.4, "15% off", indianImages.grocery, "Classic instant coffee for quick filter-style cups.", "Pantry restock signal"],
    ["Haldiram's Kaju Mix 400g", "Haldiram's", 299, 4.5, "Snack deal", indianImages.grocery, "Crunchy namkeen mix for chai-time snacking.", "Weekend cart add-on"]
  ],
  Jewellery: [
    ["CaratLane Gold Plated Pendant", "CaratLane", 3999, 4.6, "₹1,000 off", indianImages.jewellery, "Minimal pendant for everyday office and festive styling.", "Gift-ready pick"],
    ["Mia Silver Hoop Earrings", "Mia by Tanishq", 2499, 4.7, "New arrival", indianImages.jewellery, "Sterling silver hoops with a polished modern finish.", "Premium accessory match"],
    ["Voylla Kundan Choker Set", "Voylla", 1899, 4.4, "55% off", indianImages.jewellery, "Occasion choker set with kundan-inspired detailing.", "Festive outfit add-on"],
    ["Giva Rose Gold Bracelet", "Giva", 1799, 4.5, "₹500 off", indianImages.jewellery, "Rose gold bracelet with delicate everyday sparkle.", "Trending gifting item"],
    ["Zaveri Pearls Jhumka Earrings", "Zaveri Pearls", 799, 4.3, "Under ₹1,000", indianImages.jewellery, "Classic jhumkas for sarees, kurtas, and lehengas.", "Ethnic styling match"]
  ],
  Books: [
    ["Atomic Habits Paperback", "Penguin Random House", 499, 4.8, "20% off", indianImages.books, "Practical habit-building guide loved by Indian readers.", "Self-growth favorite"],
    ["The Psychology of Money", "Harriman House", 399, 4.7, "₹100 off", indianImages.books, "Short lessons on wealth, behaviour, and long-term thinking.", "Finance shelf match"],
    ["Ikigai Hardcover", "Penguin", 549, 4.6, "Giftable", indianImages.books, "Gentle guide to purpose, longevity, and simple living.", "Wellness read pick"],
    ["India That Is Bharat", "Bloomsbury India", 699, 4.5, "Reader's deal", indianImages.books, "Thoughtful read on Indian civilisational identity.", "Non-fiction signal"],
    ["Grandma's Bag of Stories", "Puffin", 249, 4.8, "Kids bestseller", indianImages.books, "Warm Indian stories for family reading time.", "Family cart add-on"]
  ],
  Toys: [
    ["Funskool Monopoly India Edition", "Funskool", 699, 4.5, "₹250 off", indianImages.toys, "Classic board game with India-inspired play sessions.", "Family game night"],
    ["Smartivity Hydraulic Plane Kit", "Smartivity", 999, 4.6, "STEM pick", indianImages.toys, "Buildable science kit for hands-on learning.", "Creative learning match"],
    ["Hamleys Plush Teddy 40cm", "Hamleys", 1299, 4.7, "30% off", indianImages.toys, "Soft plush toy for birthdays and cozy corners.", "Gift under ₹1,500"],
    ["Lego Classic Brick Box", "LEGO", 2199, 4.8, "Bank offer", indianImages.toys, "Open-ended brick box for creative builds.", "Premium toy pick"],
    ["Ariro Wooden Stacking Toy", "Ariro", 899, 4.5, "Montessori", indianImages.toys, "Wooden stacking toy for early learning and motor skills.", "Screen-free favorite"]
  ],
  Lifestyle: [
    ["Chumbak Ceramic Coffee Mug", "Chumbak", 595, 4.5, "Buy 2 save ₹150", indianImages.lifestyle, "Colorful ceramic mug with cheerful Indian design.", "Desk mood pick"],
    ["The Souled Store Backpack", "The Souled Store", 1499, 4.4, "35% off", indianImages.lifestyle, "Everyday backpack for college, office, and short trips.", "Campus essential"],
    ["Bombay Shaving Company Kit", "Bombay Shaving Company", 999, 4.5, "Gift set", indianImages.lifestyle, "Grooming kit with shave, beard, and skincare basics.", "Men's gifting pick"],
    ["Phool Natural Incense Cones", "Phool", 399, 4.6, "Eco pick", indianImages.lifestyle, "Upcycled floral incense cones for calm home rituals.", "Mindful living match"],
    ["DailyObjects Desk Mat", "DailyObjects", 1299, 4.4, "Work setup deal", indianImages.lifestyle, "Premium desk mat for cleaner work-from-home setups.", "Workspace refresh"]
  ]
};

const productData = Object.fromEntries(
  Object.entries(productRows).map(([category, items], categoryIndex) => [
    category,
    items.map(([title, brand, price, rating, discount, image, description, aiTag], itemIndex) => ({
      title,
      brand,
      price,
      rating,
      discount,
      image,
      description,
      aiTag,
      color: categoryColors[(categoryIndex + itemIndex) % categoryColors.length]
    }))
  ])
) as Record<Category, ProductInput[]>;

const allProducts: Product[] = Object.entries(productData).flatMap(([category, items], groupIndex) =>
  items.map((item, itemIndex) => ({
    ...item,
    id: groupIndex * 10 + itemIndex + 1,
    category: category as Category
  }))
);

const navItems: { id: ViewId; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: "landing", label: "Home", icon: Home },
  { id: "discover", label: "Swipe", icon: Layers3 },
  { id: "ai", label: "AI Picks", icon: Sparkles },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "categories", label: "Browse", icon: Grid2X2 },
  { id: "tracker", label: "Tracker", icon: BarChart3 },
  { id: "profile", label: "Profile", icon: User }
];

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

export default function ShopSwipeApp() {
  const [activeView, setActiveView] = useState<ViewId>("landing");
  const [selectedCategory, setSelectedCategory] = useState<Category>("Fashion");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [wishlist, setWishlist] = useState<number[]>([1, 12, 25, 34]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCompare, setShowCompare] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [notification, setNotification] = useState("Welcome back. Your swipe taste score is up 18%.");
  const [chatOpen, setChatOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeView]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1000);
    return () => window.clearTimeout(timer);
  }, []);

  const swipeProducts = useMemo(() => productData[selectedCategory].map((p, index) => {
    const base = allProducts.find((item) => item.title === p.title);
    return base ?? { ...p, id: index + 1, category: selectedCategory };
  }), [selectedCategory]);

  const currentDeck = useMemo(() => {
    const deck = [...swipeProducts.slice(currentIndex), ...swipeProducts.slice(0, currentIndex)];
    return deck.slice(0, 5);
  }, [currentIndex, swipeProducts]);

  const wishlistedProducts = allProducts.filter((product) => wishlist.includes(product.id));

  function cycleDeck() {
    setCurrentIndex((value) => (value + 1) % swipeProducts.length);
  }

  function addToWishlist(product: Product) {
    setWishlist((items) => (items.includes(product.id) ? items : [product.id, ...items]));
    setNotification(`${product.title} saved to your wishlist.`);
  }

  function removeFromWishlist(product: Product) {
    setWishlist((items) => items.filter((id) => id !== product.id));
    setNotification(`${product.title} removed from wishlist.`);
  }

  function handleSwipe(direction: "left" | "right" | "up", product: Product) {
    if (direction === "right") {
      addToWishlist(product);
    }
    if (direction === "up") {
      setSelectedProduct(product);
    }
    if (direction === "left") {
      setNotification(`${product.title} discarded. Refining your recommendations.`);
    }
    cycleDeck();
  }

  return (
    <main className="min-h-screen overflow-hidden pb-24 text-[var(--ink)] lg:pb-0">
      <DesktopSidebar activeView={activeView} setActiveView={setActiveView} wishlistCount={wishlist.length} />
      <div className="lg:pl-24">
        <TopBar
          setActiveView={setActiveView}
          wishlistCount={wishlist.length}
          notification={notification}
        />
        <AnimatePresence mode="wait">
          <motion.section
            key={activeView}
            initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -16, filter: "blur(8px)" }}
            transition={{ duration: 0.38, ease: "easeOut" }}
            className="mx-auto w-full max-w-7xl px-4 pb-10 pt-3 sm:px-6 lg:px-8"
          >
            {activeView === "landing" && (
              <LandingView
                products={allProducts}
                setActiveView={setActiveView}
                setSelectedProduct={setSelectedProduct}
              />
            )}
            {activeView === "discover" && (
              <DiscoverView
                categories={categories}
                selectedCategory={selectedCategory}
                setSelectedCategory={(category) => {
                  setSelectedCategory(category);
                  setCurrentIndex(0);
                }}
                deck={currentDeck}
                onSwipe={handleSwipe}
                onWishlist={addToWishlist}
                onDetails={setSelectedProduct}
                wishlist={wishlist}
              />
            )}
            {activeView === "ai" && (
              <AIView
                products={allProducts}
                loading={loading}
                onWishlist={addToWishlist}
                onDetails={setSelectedProduct}
                setActiveView={setActiveView}
              />
            )}
            {activeView === "wishlist" && (
              <WishlistView
                products={wishlistedProducts}
                allProducts={allProducts}
                removeFromWishlist={removeFromWishlist}
                onDetails={setSelectedProduct}
                setShowCompare={setShowCompare}
              />
            )}
            {activeView === "categories" && (
              <CategoriesView
                products={allProducts}
                categories={categories}
                onDetails={setSelectedProduct}
                onWishlist={addToWishlist}
              />
            )}
            {activeView === "tracker" && <TrackerView products={wishlistedProducts} />}
            {activeView === "profile" && (
              <ProfileView
                wishlistCount={wishlist.length}
                setActiveView={setActiveView}
                products={wishlistedProducts}
              />
            )}
          </motion.section>
        </AnimatePresence>
      </div>

      <MobileNav activeView={activeView} setActiveView={setActiveView} wishlistCount={wishlist.length} />
      <FloatingAssistant chatOpen={chatOpen} setChatOpen={setChatOpen} />
      <Toast message={notification} />

      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            similar={allProducts.filter((item) => item.category === selectedProduct.category && item.id !== selectedProduct.id)}
            isSaved={wishlist.includes(selectedProduct.id)}
            onClose={() => setSelectedProduct(null)}
            onWishlist={addToWishlist}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCompare && (
          <CompareModal products={wishlistedProducts.slice(0, 3)} onClose={() => setShowCompare(false)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showOnboarding && <OnboardingModal onClose={() => setShowOnboarding(false)} />}
      </AnimatePresence>
    </main>
  );
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-11 w-11 overflow-hidden rounded-[14px] bg-ink shadow-lift">
        <img
          src="/shop-swipe-mark.png"
          alt="Shop Swipe logo"
          className="h-full w-full object-cover"
        />
        <motion.span
          className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-coral"
          animate={{ scale: [1, 1.18, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
      </div>
      {!compact && (
        <div>
          <p className="text-lg font-black leading-none">Shop Swipe</p>
          <p className="mt-1 text-xs font-semibold text-muted">Discard • Swipe • Shop</p>
        </div>
      )}
    </div>
  );
}

function TopBar({
  setActiveView,
  wishlistCount,
  notification
}: {
  setActiveView: (view: ViewId) => void;
  wishlistCount: number;
  notification: string;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--surface)_86%,transparent)] px-4 py-3 backdrop-blur-2xl sm:px-6 lg:pl-32 lg:pr-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <button onClick={() => setActiveView("landing")} className="rounded-2xl text-left">
          <BrandMark />
        </button>
        <div className="hidden min-w-0 flex-1 items-center justify-center md:flex">
          <div className="glass flex w-full max-w-xl items-center gap-3 rounded-full px-4 py-2">
            <Search size={18} className="text-muted" />
            <input
              aria-label="Search Shop Swipe"
              placeholder="Search sneakers, serum, books, home..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
            />
            <kbd className="rounded-full border border-line px-2 py-1 text-[10px] font-bold text-muted">AI</kbd>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="relative grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] bg-[var(--paper)] shadow-soft">
            <Bell size={18} />
            <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-coral px-1 text-[10px] font-black text-white">
              {wishlistCount}
            </span>
          </button>
          <div className="hidden max-w-60 items-center gap-2 rounded-full bg-[var(--paper)] px-3 py-2 text-xs font-semibold text-muted shadow-soft xl:flex">
            <Zap size={15} className="text-coral" />
            <span className="truncate">{notification}</span>
          </div>
        </div>
      </div>
    </header>
  );
}

function DesktopSidebar({
  activeView,
  setActiveView,
  wishlistCount
}: {
  activeView: ViewId;
  setActiveView: (view: ViewId) => void;
  wishlistCount: number;
}) {
  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-24 flex-col items-center border-r border-[var(--line)] bg-[color-mix(in_srgb,var(--paper)_78%,transparent)] px-3 py-5 backdrop-blur-2xl lg:flex">
      <BrandMark compact />
      <nav className="mt-8 flex flex-1 flex-col gap-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              title={item.label}
              className={`group relative grid h-14 w-14 place-items-center rounded-2xl transition ${
                active ? "bg-ink text-paper shadow-lift" : "text-muted hover:bg-cream-2 hover:text-ink"
              }`}
            >
              <Icon size={20} />
              {item.id === "wishlist" && wishlistCount > 0 && (
                <span className="absolute right-1 top-1 h-4 min-w-4 rounded-full bg-coral px-1 text-[9px] font-black text-white">
                  {wishlistCount}
                </span>
              )}
              <span className="pointer-events-none absolute left-16 rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-paper opacity-0 shadow-soft transition group-hover:opacity-100">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
      <button className="grid h-14 w-14 place-items-center rounded-2xl text-muted hover:bg-cream-2 hover:text-ink">
        <Settings size={20} />
      </button>
    </aside>
  );
}

function MobileNav({
  activeView,
  setActiveView,
  wishlistCount
}: {
  activeView: ViewId;
  setActiveView: (view: ViewId) => void;
  wishlistCount: number;
}) {
  const mobileItems = navItems.filter((item) =>
    ["landing", "discover", "ai", "wishlist", "profile"].includes(item.id)
  );
  return (
    <nav className="fixed bottom-4 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between rounded-[28px] border border-[var(--line)] bg-[color-mix(in_srgb,var(--paper)_88%,transparent)] px-2 py-2 shadow-glass backdrop-blur-2xl lg:hidden">
      {mobileItems.map((item) => {
        const Icon = item.icon;
        const active = activeView === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveView(item.id)}
            className={`relative flex min-h-14 flex-1 flex-col items-center justify-center rounded-3xl text-[11px] font-bold transition ${
              active ? "bg-ink text-paper" : "text-muted"
            }`}
          >
            <Icon size={19} />
            <span className="mt-1">{item.label}</span>
            {item.id === "wishlist" && wishlistCount > 0 && (
              <span className="absolute right-3 top-2 h-4 min-w-4 rounded-full bg-coral px-1 text-[9px] text-white">
                {wishlistCount}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}

function LandingView({
  products,
  setActiveView,
  setSelectedProduct
}: {
  products: Product[];
  setActiveView: (view: ViewId) => void;
  setSelectedProduct: (product: Product) => void;
}) {
  return (
    <div className="space-y-16">
      <section className="grid min-h-[calc(100vh-7rem)] items-center gap-8 pb-4 pt-6 lg:grid-cols-[1fr_0.92fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm font-bold shadow-soft">
            <Sparkles size={16} className="text-coral" />
            AI-curated shopping, swipe by swipe
          </div>
          <h1 className="text-balance text-5xl font-black leading-[0.96] sm:text-6xl lg:text-7xl">
            Shop Swipe
          </h1>
          <p className="mt-5 max-w-2xl text-xl font-semibold text-muted sm:text-2xl">
            Discard • Swipe • Shop
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            A premium Tinder-style product discovery concept where every card learns from your taste, every save feels instant, and every product surface feels ready for a launch deck.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveView("discover")}
              className="rounded-full bg-coral px-7 py-4 text-sm font-black text-white shadow-lift"
            >
              Start swiping
            </motion.button>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setActiveView("ai")}
              className="rounded-full border border-line bg-paper px-7 py-4 text-sm font-black shadow-soft"
            >
              View AI picks
            </motion.button>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {[
              ["45+", "Dummy listings"],
              ["9", "Categories"],
              ["100%", "Frontend UI"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-[24px] border border-line bg-paper p-4 shadow-soft">
                <p className="text-2xl font-black">{value}</p>
                <p className="mt-1 text-xs font-bold text-muted">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <PhoneMockup products={products.slice(0, 5)} setSelectedProduct={setSelectedProduct} />
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {[
          {
            title: "Swipe discovery",
            text: "Physics-based drag, card rotation, stacked previews, double-tap favorites, and swipe feedback.",
            icon: Layers3,
            color: "bg-coral"
          },
          {
            title: "AI recommendation UI",
            text: "Personalized rails, smart suggestion cards, confidence tags, and simulated assistant surfaces.",
            icon: Bot,
            color: "bg-moss"
          },
          {
            title: "Shopping analytics",
            text: "Budget cards, animated charts, savings insights, streaks, and frontend-only spend summaries.",
            icon: BarChart3,
            color: "bg-butter text-ink"
          }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              whileHover={{ y: -6 }}
              className="rounded-[32px] border border-line bg-paper p-6 shadow-soft"
            >
              <div className={`grid h-12 w-12 place-items-center rounded-2xl ${item.color} text-white`}>
                <Icon size={22} />
              </div>
              <h2 className="mt-8 text-2xl font-black">{item.title}</h2>
              <p className="mt-3 leading-7 text-muted">{item.text}</p>
            </motion.article>
          );
        })}
      </section>

      <section className="rounded-[36px] bg-ink p-5 text-paper shadow-glass sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-black uppercase text-butter">Swipe demo preview</p>
            <h2 className="mt-3 text-4xl font-black">A retail app that feels alive before any backend exists.</h2>
            <p className="mt-4 leading-8 text-cream-2">
              The demo includes realistic dummy data, tactile interactions, modal previews, navigation, and animated product intelligence surfaces.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {products.slice(7, 10).map((product) => (
              <button
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="overflow-hidden rounded-[28px] bg-paper/10 text-left"
              >
                <img src={product.image} alt={product.title} className="h-56 w-full object-cover" />
                <div className="p-4">
                  <p className="text-sm font-black">{product.title}</p>
                  <p className="mt-1 text-xs text-cream-2">{product.brand}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {["Feels like a funded consumer startup.", "The wishlist motion makes saving addictive.", "A sharp demo for investor and design reviews."].map(
          (quote, index) => (
            <article key={quote} className="rounded-[28px] border border-line bg-paper p-6 shadow-soft">
              <div className="flex gap-1 text-butter">
                {Array.from({ length: 5 }).map((_, star) => (
                  <Star key={star} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="mt-5 text-lg font-bold leading-7">{quote}</p>
              <p className="mt-5 text-sm font-bold text-muted">Beta shopper {index + 1}</p>
            </article>
          )
        )}
      </section>
    </div>
  );
}

function PhoneMockup({
  products,
  setSelectedProduct
}: {
  products: Product[];
  setSelectedProduct: (product: Product) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.7, delay: 0.15 }}
      className="relative mx-auto w-full max-w-[410px]"
    >
      <div className="absolute -left-4 top-12 z-10 rounded-3xl bg-paper p-4 shadow-glass">
        <p className="text-xs font-black text-muted">Taste score</p>
        <p className="mt-1 text-3xl font-black">92%</p>
      </div>
      <div className="absolute -right-4 bottom-24 z-10 rounded-3xl bg-coral p-4 text-white shadow-lift">
        <Heart size={22} fill="currentColor" />
        <p className="mt-2 text-xs font-black">Saved</p>
      </div>
      <div className="rounded-[46px] border-[10px] border-ink bg-cream p-4 shadow-glass">
        <div className="mx-auto mb-4 h-5 w-24 rounded-full bg-ink" />
        <div className="flex items-center justify-between">
          <BrandMark compact />
          <button className="grid h-10 w-10 place-items-center rounded-full bg-paper">
            <Menu size={18} />
          </button>
        </div>
        <div className="relative mt-5 h-[520px]">
          {products.slice(0, 3).map((product, index) => (
            <motion.button
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              animate={{ y: index * 14, scale: 1 - index * 0.045, rotate: index === 0 ? -1.5 : index * 2 }}
              className="absolute inset-x-0 top-0 overflow-hidden rounded-[34px] bg-paper text-left shadow-soft"
              style={{ zIndex: 5 - index }}
            >
              <img src={product.image} alt={product.title} className="h-[350px] w-full object-cover" />
              <div className="p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-full bg-butter px-3 py-1 text-xs font-black">{product.discount}</span>
                  <span className="flex items-center gap-1 text-sm font-black">
                    <Star size={15} fill="currentColor" className="text-butter" />
                    {product.rating}
                  </span>
                </div>
                <h3 className="text-2xl font-black">{product.title}</h3>
                <p className="mt-1 text-sm font-semibold text-muted">{product.brand}</p>
                <div className="mt-5 flex items-center justify-between">
                  <p className="text-2xl font-black">{currency.format(product.price)}</p>
                  <span className="rounded-full bg-moss px-3 py-2 text-xs font-black text-white">
                    AI Pick
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function DiscoverView({
  categories,
  selectedCategory,
  setSelectedCategory,
  deck,
  onSwipe,
  onWishlist,
  onDetails,
  wishlist
}: {
  categories: readonly Category[];
  selectedCategory: Category;
  setSelectedCategory: (category: Category) => void;
  deck: Product[];
  onSwipe: (direction: "left" | "right" | "up", product: Product) => void;
  onWishlist: (product: Product) => void;
  onDetails: (product: Product) => void;
  wishlist: number[];
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.72fr_1fr_0.72fr]">
      <section className="order-2 space-y-4 lg:order-none">
        <Panel>
          <p className="text-sm font-black uppercase text-coral">Swipe discovery</p>
          <h1 className="mt-2 text-3xl font-black">Find products with gesture-first shopping.</h1>
          <p className="mt-3 leading-7 text-muted">
            Drag left to discard, right to wishlist, up to view details, and double tap for a favorite burst.
          </p>
        </Panel>
        <Panel>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-black">Categories</h2>
            <SlidersHorizontal size={18} className="text-muted" />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-sm font-black transition ${
                  selectedCategory === category
                    ? "bg-ink text-paper shadow-soft"
                    : "border border-line bg-paper text-muted hover:text-ink"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </Panel>
        <FlashSaleBanner />
      </section>

      <section className="order-1 relative mx-auto h-[640px] w-full max-w-[460px] lg:order-none">
        <div className="absolute left-1/2 top-2 z-0 h-[570px] w-[88%] -translate-x-1/2 rounded-[44px] bg-line/70" />
        <AnimatePresence>
          {deck.map((product, index) => (
            <SwipeProductCard
              key={`${product.id}-${index}`}
              product={product}
              index={index}
              isTop={index === 0}
              onSwipe={onSwipe}
              onWishlist={onWishlist}
              onDetails={onDetails}
              isSaved={wishlist.includes(product.id)}
            />
          ))}
        </AnimatePresence>
        <div className="absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full border border-line bg-paper/90 p-3 shadow-glass backdrop-blur">
          <button
            onClick={() => deck[0] && onSwipe("left", deck[0])}
            className="grid h-14 w-14 place-items-center rounded-full bg-cream-2 text-ink"
            aria-label="Discard"
          >
            <X size={24} />
          </button>
          <button
            onClick={() => deck[0] && onSwipe("up", deck[0])}
            className="grid h-14 w-14 place-items-center rounded-full bg-ink text-paper"
            aria-label="View details"
          >
            <ChevronDown className="rotate-180" size={24} />
          </button>
          <button
            onClick={() => deck[0] && onSwipe("right", deck[0])}
            className="grid h-14 w-14 place-items-center rounded-full bg-coral text-white"
            aria-label="Add to wishlist"
          >
            <Heart size={24} fill="currentColor" />
          </button>
        </div>
      </section>

      <section className="order-3 space-y-4 lg:order-none">
        <Panel>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-black">Swipe signals</h2>
            <Sparkles size={18} className="text-coral" />
          </div>
          <div className="mt-5 space-y-4">
            {[
              ["Wishlist intent", 78, "bg-coral"],
              ["Budget fit", 64, "bg-moss"],
              ["Style confidence", 91, "bg-butter"]
            ].map(([label, value, color]) => (
              <div key={label as string}>
                <div className="mb-2 flex justify-between text-sm font-bold">
                  <span>{label}</span>
                  <span>{value}%</span>
                </div>
                <div className="h-3 rounded-full bg-line">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    className={`h-full rounded-full ${color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel>
          <h2 className="text-lg font-black">Recently viewed</h2>
          <div className="mt-4 space-y-3">
            {deck.slice(1, 4).map((product) => (
              <button key={product.id} onClick={() => onDetails(product)} className="flex w-full items-center gap-3 rounded-3xl bg-cream p-2 text-left">
                <img src={product.image} alt={product.title} className="h-16 w-16 rounded-2xl object-cover" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-black">{product.title}</p>
                  <p className="mt-1 text-xs font-bold text-muted">{currency.format(product.price)}</p>
                </div>
              </button>
            ))}
          </div>
        </Panel>
        <Panel>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-muted">Shopping streak</p>
              <p className="mt-1 text-3xl font-black">12 days</p>
            </div>
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-butter">
              <Zap size={24} />
            </div>
          </div>
        </Panel>
      </section>
    </div>
  );
}

function SwipeProductCard({
  product,
  index,
  isTop,
  onSwipe,
  onWishlist,
  onDetails,
  isSaved
}: {
  product: Product;
  index: number;
  isTop: boolean;
  onSwipe: (direction: "left" | "right" | "up", product: Product) => void;
  onWishlist: (product: Product) => void;
  onDetails: (product: Product) => void;
  isSaved: boolean;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useTransform(x, [-220, 0, 220], [-12, 0, 12]);
  const likeOpacity = useTransform(x, [40, 160], [0, 1]);
  const nopeOpacity = useTransform(x, [-160, -40], [1, 0]);
  const detailOpacity = useTransform(y, [-180, -60], [1, 0]);
  const [burst, setBurst] = useState(false);

  function finishDrag(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) {
    if (!isTop) return;
    if (info.offset.x > 140) {
      onSwipe("right", product);
    } else if (info.offset.x < -140) {
      onSwipe("left", product);
    } else if (info.offset.y < -140) {
      onSwipe("up", product);
    }
  }

  function favoriteBurst() {
    setBurst(true);
    onWishlist(product);
    window.setTimeout(() => setBurst(false), 900);
  }

  return (
    <motion.article
      layout
      drag={isTop}
      dragElastic={0.2}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      onDragEnd={finishDrag}
      onDoubleClick={favoriteBurst}
      initial={{ opacity: 0, scale: 0.9, y: 36 }}
      animate={{
        opacity: index > 3 ? 0 : 1,
        scale: 1 - index * 0.045,
        y: index * 18,
        rotate: index === 0 ? 0 : index % 2 ? 2 : -2
      }}
      exit={{ opacity: 0, scale: 0.84, y: -40 }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      style={{ x: isTop ? x : 0, y: isTop ? y : undefined, rotate: isTop ? rotate : undefined, zIndex: 10 - index }}
      className="absolute inset-x-0 top-4 mx-auto w-[92%] cursor-grab overflow-hidden rounded-[38px] border border-line bg-paper shadow-glass active:cursor-grabbing"
    >
      <div className="relative h-[360px] overflow-hidden sm:h-[390px]">
        <img src={product.image} alt={product.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/78 via-ink/4 to-transparent" />
        <motion.div style={{ opacity: likeOpacity }} className="absolute right-5 top-6 rotate-6 rounded-2xl border-4 border-moss bg-white/80 px-4 py-2 text-2xl font-black text-moss">
          SAVE
        </motion.div>
        <motion.div style={{ opacity: nopeOpacity }} className="absolute left-5 top-6 -rotate-6 rounded-2xl border-4 border-coral bg-white/80 px-4 py-2 text-2xl font-black text-coral">
          DISCARD
        </motion.div>
        <motion.div style={{ opacity: detailOpacity }} className="absolute left-1/2 top-6 -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-sm font-black text-paper">
          DETAILS
        </motion.div>
        <div className="absolute left-5 top-5 flex gap-2">
          <span className="rounded-full bg-coral px-3 py-1.5 text-xs font-black text-white">{product.discount}</span>
          <span className="rounded-full bg-paper/88 px-3 py-1.5 text-xs font-black text-ink">{product.category}</span>
        </div>
        <div className="absolute bottom-5 left-5 right-5 text-white">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/18 px-3 py-2 text-xs font-black backdrop-blur">
            <Sparkles size={14} />
            {product.aiTag}
          </div>
          <h2 className="text-3xl font-black leading-tight">{product.title}</h2>
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-sm font-bold text-white/78">{product.brand}</p>
            <p className="flex items-center gap-1 rounded-full bg-white/18 px-3 py-1.5 text-sm font-black backdrop-blur">
              <Star size={15} fill="currentColor" className="text-butter" /> {product.rating}
            </p>
          </div>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-3xl font-black">{currency.format(product.price)}</p>
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{product.description}</p>
          </div>
          <button
            onClick={() => onWishlist(product)}
            className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${
              isSaved ? "bg-coral text-white" : "bg-cream-2 text-ink"
            }`}
            aria-label="Favorite product"
          >
            <Heart size={20} fill={isSaved ? "currentColor" : "none"} />
          </button>
        </div>
        <button onClick={() => onDetails(product)} className="mt-5 w-full rounded-full bg-ink py-4 text-sm font-black text-paper">
          View product details
        </button>
      </div>
      <AnimatePresence>
        {burst && (
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1.4 }}
            exit={{ opacity: 0, scale: 1.8 }}
            className="pointer-events-none absolute inset-0 grid place-items-center text-coral"
          >
            <Heart size={96} fill="currentColor" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

function AIView({
  products,
  loading,
  onWishlist,
  onDetails,
  setActiveView
}: {
  products: Product[];
  loading: boolean;
  onWishlist: (product: Product) => void;
  onDetails: (product: Product) => void;
  setActiveView: (view: ViewId) => void;
}) {
  const rails = [
    ["Recommended For You", products.slice(0, 8)],
    ["Trending Products", products.slice(9, 17)],
    ["Based On Your Swipes", products.slice(18, 26)],
    ["Similar Products", products.slice(27, 35)],
    ["Smart Suggestions", products.slice(36, 44)]
  ] as const;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Panel className="overflow-hidden bg-ink text-paper">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-paper/10 px-4 py-2 text-sm font-black text-butter">
              <Bot size={16} />
              AI Picks
            </div>
            <h1 className="mt-5 max-w-2xl text-4xl font-black sm:text-5xl">
              Recommendations that react to every swipe signal.
            </h1>
            <p className="mt-4 max-w-2xl leading-8 text-cream-2">
              Frontend-only personalization UI with confidence scores, smart bundles, and editable shopping intent.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Minimal wardrobe", "Home gym", "Gift ideas", "Creator tech"].map((tag) => (
                <button key={tag} className="rounded-full border border-white/16 bg-white/10 px-4 py-2 text-sm font-bold">
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </Panel>
        <Panel>
          <h2 className="text-xl font-black">Personalization slider</h2>
          <div className="mt-6 space-y-5">
            {[
              ["Budget aware", 72],
              ["Trend forward", 58],
              ["Premium quality", 86]
            ].map(([label, value]) => (
              <div key={label as string}>
                <div className="mb-3 flex justify-between text-sm font-black">
                  <span>{label}</span>
                  <span>{value}%</span>
                </div>
                <input
                  aria-label={label as string}
                  type="range"
                  defaultValue={value as number}
                  className="w-full accent-coral"
                />
              </div>
            ))}
          </div>
          <button onClick={() => setActiveView("discover")} className="mt-6 w-full rounded-full bg-coral py-4 text-sm font-black text-white shadow-lift">
            Tune with swipes
          </button>
        </Panel>
      </section>

      {loading ? (
        <SkeletonFeed />
      ) : (
        rails.map(([title, list]) => (
          <RecommendationRail
            key={title}
            title={title}
            products={list}
            onWishlist={onWishlist}
            onDetails={onDetails}
          />
        ))
      )}
    </div>
  );
}

function RecommendationRail({
  title,
  products,
  onWishlist,
  onDetails
}: {
  title: string;
  products: Product[];
  onWishlist: (product: Product) => void;
  onDetails: (product: Product) => void;
}) {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-black">{title}</h2>
        <button className="rounded-full border border-line bg-paper px-4 py-2 text-sm font-black shadow-soft">View all</button>
      </div>
      <div className="no-scrollbar flex gap-4 overflow-x-auto pb-3">
        {products.map((product) => (
          <ProductTile key={product.id} product={product} onWishlist={onWishlist} onDetails={onDetails} wide />
        ))}
      </div>
    </section>
  );
}

function WishlistView({
  products,
  allProducts,
  removeFromWishlist,
  onDetails,
  setShowCompare
}: {
  products: Product[];
  allProducts: Product[];
  removeFromWishlist: (product: Product) => void;
  onDetails: (product: Product) => void;
  setShowCompare: (show: boolean) => void;
}) {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 lg:grid-cols-[1fr_0.58fr]">
        <Panel>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase text-coral">Wishlist</p>
              <h1 className="mt-2 text-4xl font-black">Saved products</h1>
              <p className="mt-3 text-muted">{products.length} products saved across curated collections.</p>
            </div>
            <button onClick={() => setShowCompare(true)} className="rounded-full bg-ink px-6 py-4 text-sm font-black text-paper">
              Compare saved
            </button>
          </div>
        </Panel>
        <Panel>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-muted">Saved counter</p>
              <p className="mt-1 text-4xl font-black">{products.length}</p>
            </div>
            <div className="grid h-16 w-16 place-items-center rounded-3xl bg-coral text-white">
              <Heart size={26} fill="currentColor" />
            </div>
          </div>
        </Panel>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        {["Weekend Fits", "Tech Upgrade", "Gift Shortlist"].map((collection, index) => (
          <motion.article key={collection} whileHover={{ y: -4 }} className="rounded-[28px] border border-line bg-paper p-5 shadow-soft">
            <div className="flex -space-x-3">
              {allProducts.slice(index * 4, index * 4 + 4).map((product) => (
                <img key={product.id} src={product.image} alt="" className="h-12 w-12 rounded-full border-2 border-paper object-cover" />
              ))}
            </div>
            <h2 className="mt-5 text-xl font-black">{collection}</h2>
            <p className="mt-2 text-sm font-semibold text-muted">{4 + index} products</p>
          </motion.article>
        ))}
      </div>

      {products.length === 0 ? (
        <EmptyState title="No saved products yet" text="Swipe right on products to build a wishlist." />
      ) : (
        <motion.div layout className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <AnimatePresence>
            {products.map((product) => (
              <motion.article
                key={product.id}
                layout
                exit={{ opacity: 0, scale: 0.86, y: 20 }}
                className="overflow-hidden rounded-[30px] border border-line bg-paper shadow-soft"
              >
                <button onClick={() => onDetails(product)} className="block w-full text-left">
                  <img src={product.image} alt={product.title} className="h-64 w-full object-cover" />
                  <div className="p-5">
                    <p className="text-xs font-black uppercase text-coral">{product.category}</p>
                    <h2 className="mt-2 text-lg font-black">{product.title}</h2>
                    <p className="mt-1 text-sm font-bold text-muted">{product.brand}</p>
                    <p className="mt-4 text-2xl font-black">{currency.format(product.price)}</p>
                  </div>
                </button>
                <div className="flex gap-2 p-4 pt-0">
                  <button onClick={() => onDetails(product)} className="flex-1 rounded-full bg-ink py-3 text-xs font-black text-paper">
                    Quick preview
                  </button>
                  <button onClick={() => removeFromWishlist(product)} className="grid h-11 w-11 place-items-center rounded-full bg-cream-2 text-coral">
                    <Trash2 size={17} />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

function CategoriesView({
  products,
  categories,
  onDetails,
  onWishlist
}: {
  products: Product[];
  categories: readonly Category[];
  onDetails: (product: Product) => void;
  onWishlist: (product: Product) => void;
}) {
  const [selected, setSelected] = useState<Category>("Fashion");
  const [grid, setGrid] = useState(true);
  const visible = products.filter((product) => product.category === selected);

  return (
    <div className="space-y-6">
      <Panel>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-black uppercase text-coral">Shopping categories</p>
            <h1 className="mt-2 text-4xl font-black">Browse every mood.</h1>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-2 rounded-full border border-line bg-cream px-4 py-3">
              <Search size={17} className="text-muted" />
              <input placeholder="Search category" className="bg-transparent text-sm outline-none placeholder:text-muted" />
            </div>
            <button className="inline-flex items-center justify-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-black shadow-soft">
              Sort <ChevronDown size={16} />
            </button>
            <button onClick={() => setGrid(!grid)} className="grid h-12 w-12 place-items-center rounded-full bg-ink text-paper">
              <Grid2X2 size={18} />
            </button>
          </div>
        </div>
      </Panel>

      <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2">
        {categories.map((category, index) => (
          <motion.button
            key={category}
            whileHover={{ y: -3 }}
            onClick={() => setSelected(category)}
            className={`min-w-44 rounded-[28px] border p-4 text-left shadow-soft ${
              selected === category ? "border-ink bg-ink text-paper" : "border-line bg-paper"
            }`}
          >
            <div className="mb-7 grid h-12 w-12 place-items-center rounded-2xl" style={{ backgroundColor: allProducts[index * 5]?.color ?? "#ED5A2A" }}>
              <ShoppingBag size={20} className="text-white" />
            </div>
            <p className="text-lg font-black">{category}</p>
            <p className={`mt-1 text-sm font-bold ${selected === category ? "text-cream-2" : "text-muted"}`}>5 swipe cards</p>
          </motion.button>
        ))}
      </div>

      <section className="overflow-hidden rounded-[34px] bg-moss p-6 text-white shadow-glass">
        <div className="grid gap-5 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-sm font-black uppercase text-butter">Category banner</p>
            <h2 className="mt-2 text-4xl font-black">{selected} refresh</h2>
            <p className="mt-3 leading-7 text-cream-2">Explore trending, AI-tagged dummy listings for this category.</p>
          </div>
          <div className="no-scrollbar flex gap-3 overflow-x-auto">
            {visible.map((product) => (
              <button key={product.id} onClick={() => onDetails(product)} className="min-w-44 overflow-hidden rounded-[24px] bg-white/12 text-left">
                <img src={product.image} alt={product.title} className="h-36 w-full object-cover" />
                <div className="p-3">
                  <p className="line-clamp-1 text-sm font-black">{product.title}</p>
                  <p className="mt-1 text-xs text-cream-2">{currency.format(product.price)}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className={grid ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-5" : "space-y-3"}>
        {visible.map((product) => (
          <ProductTile key={product.id} product={product} onWishlist={onWishlist} onDetails={onDetails} list={!grid} />
        ))}
      </div>
    </div>
  );
}

function TrackerView({ products }: { products: Product[] }) {
  const total = products.reduce((sum, product) => sum + product.price, 0);
  const chart = [42, 68, 54, 82, 49, 76, 61];

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          ["Wishlist value", currency.format(total), CircleDollarSign, "bg-coral"],
          ["Budget used", "64%", BarChart3, "bg-moss"],
          ["Saved deals", "₹5,800", Bookmark, "bg-butter text-ink"],
          ["Reward points", "3,420", Sparkles, "bg-lilac text-ink"]
        ].map(([label, value, Icon, color]) => {
          const TypedIcon = Icon as React.ComponentType<{ size?: number }>;
          return (
            <Panel key={label as string}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-muted">{label as string}</p>
                  <p className="mt-2 text-3xl font-black">{value as string}</p>
                </div>
                <div className={`grid h-14 w-14 place-items-center rounded-2xl ${color as string} text-white`}>
                  <TypedIcon size={23} />
                </div>
              </div>
            </Panel>
          );
        })}
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
        <Panel>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-black uppercase text-coral">Spending tracker</p>
              <h1 className="mt-2 text-3xl font-black">Weekly shopping analytics</h1>
            </div>
            <div className="rounded-full bg-cream px-4 py-2 text-sm font-black">May 2026</div>
          </div>
          <div className="flex h-72 items-end gap-3 rounded-[28px] bg-cream p-5">
            {chart.map((height, index) => (
              <div key={index} className="flex flex-1 flex-col items-center gap-3">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ delay: index * 0.06, type: "spring" }}
                  className="w-full rounded-t-2xl bg-coral"
                />
                <span className="text-xs font-black text-muted">{["M", "T", "W", "T", "F", "S", "S"][index]}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel>
          <h2 className="text-2xl font-black">Budget progress</h2>
          <div className="mt-6 space-y-5">
            {[
              ["Fashion", 48, "bg-coral"],
              ["Electronics", 72, "bg-moss"],
              ["Beauty", 34, "bg-rose"],
              ["Lifestyle", 58, "bg-butter"]
            ].map(([label, value, color]) => (
              <div key={label as string}>
                <div className="mb-2 flex justify-between text-sm font-black">
                  <span>{label as string}</span>
                  <span>{value as number}%</span>
                </div>
                <div className="h-4 rounded-full bg-line">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    className={`h-full rounded-full ${color as string}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {["You saved 18% more than last week.", "Sneakers are your highest intent category.", "Three wishlist items dropped below target price."].map((insight) => (
          <Panel key={insight}>
            <ShieldCheck className="text-moss" size={24} />
            <p className="mt-5 text-lg font-black leading-7">{insight}</p>
          </Panel>
        ))}
      </section>
    </div>
  );
}

function ProfileView({
  wishlistCount,
  setActiveView,
  products
}: {
  wishlistCount: number;
  setActiveView: (view: ViewId) => void;
  products: Product[];
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <Panel>
        <div className="text-center">
          <div className="mx-auto grid h-28 w-28 place-items-center rounded-[36px] bg-ink text-4xl font-black text-paper shadow-lift">
            MS
          </div>
          <h1 className="mt-5 text-3xl font-black">Mira Shopper</h1>
          <p className="mt-2 font-semibold text-muted">Premium discovery profile</p>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-3">
          {[
            [wishlistCount, "Saved"],
            [12, "Streak"],
            ["92%", "Taste"]
          ].map(([value, label]) => (
            <div key={label as string} className="rounded-3xl bg-cream p-4 text-center">
              <p className="text-2xl font-black">{value}</p>
              <p className="mt-1 text-xs font-bold text-muted">{label}</p>
            </div>
          ))}
        </div>
        <button onClick={() => setActiveView("discover")} className="mt-6 w-full rounded-full bg-coral py-4 text-sm font-black text-white">
          Continue swiping
        </button>
      </Panel>

      <div className="space-y-4">
        <Panel>
          <h2 className="text-2xl font-black">Preferences</h2>
          <div className="mt-5 space-y-3">
            {[
              ["AI deal alerts", true, () => undefined],
              ["Swipe haptics", true, () => undefined],
              ["Budget guardrails", false, () => undefined],
              ["UPI deal reminders", true, () => undefined]
            ].map(([label, enabled, action]) => (
              <button key={label as string} onClick={action as () => void} className="flex w-full items-center justify-between rounded-3xl bg-cream p-4 text-left">
                <span className="font-black">{label as string}</span>
                <span className={`flex h-7 w-12 items-center rounded-full p-1 transition ${enabled ? "bg-coral" : "bg-line"}`}>
                  <span className={`h-5 w-5 rounded-full bg-white transition ${enabled ? "translate-x-5" : ""}`} />
                </span>
              </button>
            ))}
          </div>
        </Panel>
        <Panel>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-black">Recent activity</h2>
            <MessageCircle size={18} className="text-muted" />
          </div>
          <div className="mt-5 space-y-3">
            {products.slice(0, 4).map((product) => (
              <div key={product.id} className="flex items-center gap-3 rounded-3xl bg-cream p-3">
                <img src={product.image} alt={product.title} className="h-14 w-14 rounded-2xl object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-black">Saved {product.title}</p>
                  <p className="mt-1 text-xs font-bold text-muted">Just now</p>
                </div>
                <Check size={18} className="text-moss" />
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function ProductModal({
  product,
  similar,
  isSaved,
  onClose,
  onWishlist
}: {
  product: Product;
  similar: Product[];
  isSaved: boolean;
  onClose: () => void;
  onWishlist: (product: Product) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-ink/50 p-3 backdrop-blur-xl sm:p-6"
      onClick={onClose}
    >
      <motion.section
        initial={{ opacity: 0, y: 50, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.96 }}
        transition={{ type: "spring", stiffness: 220, damping: 26 }}
        className="mx-auto grid max-h-[94vh] max-w-6xl overflow-y-auto rounded-[38px] bg-paper text-ink shadow-glass lg:grid-cols-[1fr_0.9fr]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative min-h-[560px] overflow-hidden bg-cream">
          <img src={product.image} alt={product.title} className="h-full min-h-[560px] w-full object-cover" />
          <button onClick={onClose} className="absolute left-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-paper/85 shadow-soft backdrop-blur">
            <X size={20} />
          </button>
          <div className="absolute bottom-5 left-5 right-5 flex gap-3">
            {[product, ...similar.slice(0, 2)].map((item) => (
              <img key={item.id} src={item.image} alt="" className="h-20 w-20 rounded-3xl border-2 border-white object-cover shadow-soft" />
            ))}
          </div>
        </div>
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase text-coral">{product.category}</p>
              <h2 className="mt-3 text-4xl font-black leading-tight">{product.title}</h2>
              <p className="mt-2 font-bold text-muted">{product.brand}</p>
            </div>
            <button onClick={() => onWishlist(product)} className={`grid h-14 w-14 place-items-center rounded-full ${isSaved ? "bg-coral text-white" : "bg-cream"}`}>
              <Heart size={22} fill={isSaved ? "currentColor" : "none"} />
            </button>
          </div>
          <p className="mt-6 text-4xl font-black">{currency.format(product.price)}</p>
          <p className="mt-5 leading-8 text-muted">{product.description}</p>
          <div className="mt-6 grid grid-cols-3 gap-3">
            {[
              [product.rating, "Rating"],
              [product.discount, "Offer"],
              ["AI 94%", "Fit"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-3xl bg-cream p-4 text-center">
                <p className="text-lg font-black">{value}</p>
                <p className="mt-1 text-xs font-bold text-muted">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[28px] border border-line p-5">
            <h3 className="font-black">Product specs</h3>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              {["Premium finish", "Fast shipping", "Easy returns", "Verified reviews"].map((spec) => (
                <div key={spec} className="flex items-center gap-2 font-bold text-muted">
                  <Check size={16} className="text-moss" /> {spec}
                </div>
              ))}
            </div>
          </div>
          <button onClick={() => onWishlist(product)} className="mt-6 w-full rounded-full bg-coral py-4 text-sm font-black text-white shadow-lift">
            Add to wishlist
          </button>
          <h3 className="mt-8 text-xl font-black">Similar products</h3>
          <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto">
            {similar.slice(0, 4).map((item) => (
              <div key={item.id} className="min-w-36 overflow-hidden rounded-3xl bg-cream">
                <img src={item.image} alt={item.title} className="h-28 w-full object-cover" />
                <div className="p-3">
                  <p className="line-clamp-1 text-xs font-black">{item.title}</p>
                  <p className="mt-1 text-xs font-bold text-muted">{currency.format(item.price)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </motion.div>
  );
}

function CompareModal({ products, onClose }: { products: Product[]; onClose: () => void }) {
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.section initial={{ y: 32, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 32, scale: 0.96 }} className="w-full max-w-4xl rounded-[34px] bg-paper p-6 shadow-glass">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-black">Product comparison</h2>
          <button onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full bg-cream">
            <X size={18} />
          </button>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {products.map((product) => (
            <div key={product.id} className="rounded-[28px] border border-line p-4">
              <img src={product.image} alt={product.title} className="h-44 w-full rounded-3xl object-cover" />
              <h3 className="mt-4 text-lg font-black">{product.title}</h3>
              <p className="mt-1 text-sm font-bold text-muted">{product.brand}</p>
              <p className="mt-4 text-2xl font-black">{currency.format(product.price)}</p>
              <p className="mt-3 flex items-center gap-1 text-sm font-black">
                <Star size={15} fill="currentColor" className="text-butter" /> {product.rating}
              </p>
            </div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}

function OnboardingModal({ onClose }: { onClose: () => void }) {
  return (
    <motion.div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.section initial={{ scale: 0.94, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.94, y: 24 }} className="w-full max-w-lg rounded-[36px] bg-paper p-6 shadow-glass">
        <div className="flex items-center justify-between">
          <BrandMark />
          <button onClick={onClose} className="grid h-10 w-10 place-items-center rounded-full bg-cream">
            <X size={18} />
          </button>
        </div>
        <h2 className="mt-8 text-4xl font-black">Your shopping deck is ready.</h2>
        <div className="mt-6 grid gap-3">
          {[
            ["Swipe left", "Discard products you do not want."],
            ["Swipe right", "Add products to your wishlist."],
            ["Swipe up", "Open a premium product detail view."]
          ].map(([title, text]) => (
            <div key={title} className="rounded-3xl bg-cream p-4">
              <p className="font-black">{title}</p>
              <p className="mt-1 text-sm font-semibold text-muted">{text}</p>
            </div>
          ))}
        </div>
        <button onClick={onClose} className="mt-6 w-full rounded-full bg-coral py-4 text-sm font-black text-white">
          Enter Shop Swipe
        </button>
      </motion.section>
    </motion.div>
  );
}

function FloatingAssistant({
  chatOpen,
  setChatOpen
}: {
  chatOpen: boolean;
  setChatOpen: (open: boolean) => void;
}) {
  return (
    <div className="fixed bottom-24 right-4 z-40 lg:bottom-6">
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            className="mb-3 w-[calc(100vw-2rem)] max-w-sm rounded-[30px] border border-line bg-paper p-4 shadow-glass"
          >
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-moss text-white">
                <Bot size={20} />
              </div>
              <div>
                <p className="font-black">Swipe Assistant</p>
                <p className="text-xs font-bold text-muted">Frontend-only chat widget</p>
              </div>
            </div>
            <div className="mt-4 rounded-3xl bg-cream p-4 text-sm font-semibold leading-6 text-muted">
              I can mock a capsule wardrobe, find similar items, or explain why a product is a good fit.
            </div>
            <div className="mt-3 flex gap-2">
              <input placeholder="Ask about your picks..." className="min-w-0 flex-1 rounded-full border border-line bg-paper px-4 text-sm outline-none" />
              <button className="rounded-full bg-coral px-4 text-sm font-black text-white">Send</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={() => setChatOpen(!chatOpen)} className="grid h-16 w-16 place-items-center rounded-full bg-ink text-paper shadow-glass">
        <MessageCircle size={24} />
      </button>
    </div>
  );
}

function Toast({ message }: { message: string }) {
  return (
    <motion.div
      key={message}
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      className="pointer-events-none fixed right-4 top-20 z-40 hidden max-w-sm items-center gap-3 rounded-full border border-line bg-paper px-4 py-3 text-sm font-bold shadow-glass xl:flex"
    >
      <Sparkles size={17} className="text-coral" />
      <span className="truncate">{message}</span>
    </motion.div>
  );
}

function ProductTile({
  product,
  onWishlist,
  onDetails,
  wide = false,
  list = false
}: {
  product: Product;
  onWishlist: (product: Product) => void;
  onDetails: (product: Product) => void;
  wide?: boolean;
  list?: boolean;
}) {
  if (list) {
    return (
      <div className="flex items-center gap-4 rounded-[28px] border border-line bg-paper p-3 shadow-soft">
        <img src={product.image} alt={product.title} className="h-28 w-28 rounded-3xl object-cover" />
        <button onClick={() => onDetails(product)} className="min-w-0 flex-1 text-left">
          <p className="text-xs font-black uppercase text-coral">{product.category}</p>
          <h3 className="mt-2 text-xl font-black">{product.title}</h3>
          <p className="mt-1 text-sm font-bold text-muted">{product.brand}</p>
        </button>
        <p className="hidden text-2xl font-black sm:block">{currency.format(product.price)}</p>
        <button onClick={() => onWishlist(product)} className="grid h-12 w-12 place-items-center rounded-full bg-coral text-white">
          <Heart size={19} />
        </button>
      </div>
    );
  }

  return (
    <motion.article
      whileHover={{ y: -5 }}
      className={`shrink-0 overflow-hidden rounded-[28px] border border-line bg-paper shadow-soft ${wide ? "w-64" : ""}`}
    >
      <button onClick={() => onDetails(product)} className="block w-full text-left">
        <div className="relative">
          <img src={product.image} alt={product.title} className="h-56 w-full object-cover" />
          <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-xs font-black backdrop-blur">
            {product.discount}
          </span>
        </div>
        <div className="p-4">
          <p className="text-xs font-black uppercase text-coral">{product.category}</p>
          <h3 className="mt-2 line-clamp-2 min-h-12 text-base font-black">{product.title}</h3>
          <p className="mt-1 text-sm font-bold text-muted">{product.brand}</p>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-xl font-black">{currency.format(product.price)}</p>
            <span className="flex items-center gap-1 text-xs font-black">
              <Star size={13} fill="currentColor" className="text-butter" /> {product.rating}
            </span>
          </div>
        </div>
      </button>
      <div className="px-4 pb-4">
        <button onClick={() => onWishlist(product)} className="w-full rounded-full bg-cream py-3 text-xs font-black">
          Save
        </button>
      </div>
    </motion.article>
  );
}

function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-[32px] border border-line bg-paper p-5 shadow-soft sm:p-6 ${className}`}>{children}</section>;
}

function FlashSaleBanner() {
  return (
    <div className="overflow-hidden rounded-[30px] bg-butter p-5 shadow-soft">
      <div className="flex items-center gap-3">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-paper">
          <Zap size={20} />
        </div>
        <div>
          <p className="text-lg font-black">Flash sale</p>
          <p className="text-sm font-bold text-ink/70">22 products match your saved deals.</p>
        </div>
      </div>
    </div>
  );
}

function SkeletonFeed() {
  return (
    <div className="space-y-4">
      {Array.from({ length: 2 }).map((_, section) => (
        <div key={section}>
          <div className="mb-4 h-8 w-64 animate-pulse rounded-full bg-line" />
          <div className="flex gap-4 overflow-hidden">
            {Array.from({ length: 5 }).map((__, index) => (
              <div key={index} className="h-80 min-w-64 animate-pulse rounded-[28px] bg-line" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState({ title, text }: { title: string; text: string }) {
  return (
    <div className="grid min-h-80 place-items-center rounded-[34px] border border-dashed border-line bg-paper p-8 text-center shadow-soft">
      <div>
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-3xl bg-cream">
          <ShoppingBag size={24} className="text-muted" />
        </div>
        <h2 className="mt-5 text-2xl font-black">{title}</h2>
        <p className="mt-2 font-semibold text-muted">{text}</p>
      </div>
    </div>
  );
}
