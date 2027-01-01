import React, { useEffect, useRef, useState } from "react";
import {
  Heart, ShoppingBag, Star, ArrowRight, ArrowLeft, MapPin, Clock, Search,
  Sparkles, Truck, ShieldCheck, Gift, X, Plus, Minus
} from "lucide-react";

/* ---------- Edit your store data here ---------- */

// The countdown hides itself after this date. Set it to your real offer end date.
const OFFER_ENDS = new Date("2027-01-10T23:59:59+05:30");

const img = (id, w = 600) => `https://images.unsplash.com/photo-${id}?w=${w}`;

// Replace `image` with a photo of your own product (URL or imported file).
// If a photo fails to load, `backup` is used, then a drawn watch.
// Names, prices and ratings for products 5-16 are SAMPLE data.
const watches = [
  { id: 1, name: "Rose Gold Elegance", category: "Women", price: 2499, oldPrice: 3299, rating: 4.9, tag: "Bestseller", image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600", dial: "#fbe4e8", strap: "#d99a86" },
  { id: 2, name: "Classic Pink Watch", category: "Women", price: 1899, oldPrice: 2599, rating: 4.8, tag: "Sale", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600", dial: "#ffd9e4", strap: "#e8799c" },
  { id: 3, name: "Luxury Silver Watch", category: "Men", price: 2999, oldPrice: 3999, rating: 5.0, tag: "Premium", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600", dial: "#eef1f5", strap: "#9aa3ae" },
  { id: 4, name: "Elegant Golden Watch", category: "Women", price: 2199, oldPrice: 2999, rating: 4.7, tag: "Sale", image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600", dial: "#fff1c9", strap: "#c99b3f" },
  { id: 5, name: "Midnight Chrono", category: "Men", price: 3499, oldPrice: 4499, rating: 4.8, tag: "New", image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600", dial: "#1c2340", strap: "#20242e" },
  { id: 6, name: "Heritage Leather", category: "Men", price: 1799, oldPrice: 2399, rating: 4.6, tag: "Classic", image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=600", dial: "#f6efe2", strap: "#7a4a2b" },
  { id: 7, name: "Pearl Blossom", category: "Women", price: 2299, oldPrice: 2899, rating: 4.9, tag: "New", image: "https://unsplash.com/photos/n8FxAlB2cDU/download?force=true&w=600", backup: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600", dial: "#fdf6ff", strap: "#cdb4db" },
  { id: 8, name: "Emerald Royale", category: "Premium", price: 4999, oldPrice: 6499, rating: 4.9, tag: "Limited", image: "https://unsplash.com/photos/yHn3NFCQBnM/download?force=true&w=600", backup: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600", dial: "#0f5c4a", strap: "#c9a45c" },
  { id: 9, name: "Ocean Diver", category: "Men", price: 3199, oldPrice: 3999, rating: 4.7, tag: "New", image: "https://unsplash.com/photos/zGL-ArgFYB0/download?force=true&w=600", backup: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600", dial: "#0b4f7a", strap: "#263746" },
  { id: 10, name: "Couple Harmony Set", category: "Couple", price: 3999, oldPrice: 5499, rating: 4.8, tag: "Gift", image: "https://unsplash.com/photos/dXXAW0D4Z28/download?force=true&w=600", backup: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=600", dial: "#fbeee6", strap: "#8d5b4c" },
  { id: 11, name: "Forever Together Pair", category: "Couple", price: 4599, oldPrice: 5999, rating: 4.9, tag: "Gift", image: "https://unsplash.com/photos/kEHDHB24-tk/download?force=true&w=600", backup: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600", dial: "#2b2233", strap: "#b76e79" },
  { id: 12, name: "Smart Active Fit", category: "Smart", price: 2799, oldPrice: 3799, rating: 4.5, tag: "New", image: "https://unsplash.com/photos/6pjwLMv_lsM/download?force=true&w=600", backup: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600", dial: "#111827", strap: "#ec4899" },
  { id: 13, name: "Smart Pro Sport", category: "Smart", price: 3299, oldPrice: 4299, rating: 4.6, tag: "Sale", image: "https://unsplash.com/photos/Q8Szeb97fxA/download?force=true&w=600", backup: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600", dial: "#0f172a", strap: "#14b8a6" },
  { id: 14, name: "Little Star Kids", category: "Kids", price: 899, oldPrice: 1299, rating: 4.7, tag: "Sale", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600", dial: "#fff7ae", strap: "#60a5fa" },
  { id: 15, name: "Candy Time Kids", category: "Kids", price: 799, oldPrice: 1199, rating: 4.6, tag: "New", image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600", dial: "#ffffff", strap: "#fb7185" },
  { id: 16, name: "Royal Diamond Edit", category: "Premium", price: 6999, oldPrice: 8999, rating: 5.0, tag: "Limited", image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600", dial: "#f8fafc", strap: "#d4af37" }
];

const categories = ["All", "Women", "Men", "Couple", "Smart", "Kids", "Premium"];

const stats = [
  { value: 50, suffix: "+", label: "Watch Designs" },
  { value: 4.9, suffix: "★", label: "Customer Rating", decimals: 1 },
  { value: 2000, suffix: "+", label: "Happy Customers" }
];

const perks = [
  { icon: Sparkles, title: "Premium Quality", text: "Beautiful designs" },
  { icon: Truck, title: "Free Delivery", text: "On selected orders" },
  { icon: ShieldCheck, title: "Made With Care", text: "Elegant collections" },
  { icon: Gift, title: "Gift Ready", text: "For every occasion" }
];

const occasions = [
  { title: "Weddings", text: "Gold and pearl tones that match festive outfits.", category: "Women" },
  { title: "Office", text: "Clean, classic dials for every working day.", category: "Men" },
  { title: "Anniversary", text: "Matching pairs for two people, one story.", category: "Couple" },
  { title: "Fitness", text: "Sporty smart styles that keep up with you.", category: "Smart" },
  { title: "Birthdays", text: "Bright, fun watches the little ones love.", category: "Kids" }
];

const rupee = (n) => "₹" + n.toLocaleString("en-IN");
const off = (w) => Math.round((1 - w.price / w.oldPrice) * 100);

/* ---------- Animations (plain CSS) ---------- */

const css = `
.serif{font-family:"Playfair Display",Georgia,serif}
@keyframes marquee{to{transform:translateX(-50%)}}
@keyframes floaty{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}
@keyframes shine{to{background-position:200% center}}
@keyframes rise{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}
@keyframes spin-slow{to{transform:rotate(360deg)}}
@keyframes blob{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,-30px) scale(1.2)}}
@keyframes pop{50%{transform:scale(1.35)}}
.marquee{animation:marquee 28s linear infinite;width:max-content}
.marquee:hover{animation-play-state:paused}
.floaty{animation:floaty 5s ease-in-out infinite}
.blob{animation:blob 9s ease-in-out infinite}
.spin-slow{animation:spin-slow 30s linear infinite}
.pop{animation:pop .35s ease}
.rise{animation:rise .8s ease both}
.shine{background:linear-gradient(90deg,#8a6a2f,#c9a45c,#6b4f1d,#8a6a2f);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 5s linear infinite}
.reveal{opacity:0;transform:translateY(40px);transition:opacity .8s ease,transform .8s ease}
.reveal.show{opacity:1;transform:none}
.no-bar{scrollbar-width:none}
.no-bar::-webkit-scrollbar{display:none}
@media (prefers-reduced-motion:reduce){
  .marquee,.floaty,.blob,.spin-slow,.pop,.rise,.shine{animation:none}
  .reveal{opacity:1;transform:none;transition:none}
}
`;

/* ---------- Small components ---------- */

// Fades content in the first time it scrolls into view
const Reveal = ({ children, className = "", delay = 0 }) => {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShow(true);
        io.disconnect();
      }
    }, { threshold: 0.1 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`reveal ${show ? "show" : ""} ${className}`}>
      {children}
    </div>
  );
};

const CountUp = ({ value, suffix, decimals = 0 }) => {
  const [n, setN] = useState(0);

  useEffect(() => {
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 1600, 1);
      setN(value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{n.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</>;
};

const useNow = () => {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
};

// Drawn watch shown only if a photo fails to load
const WatchArt = ({ dial = "#fbf6ec", strap = "#a98446", className = "" }) => {
  const h = 305, m = 60, s = 210;
  const n = parseInt(dial.slice(1), 16);
  const dark = ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 < 128;
  const ink = dark ? "#fff" : "#2a1a22";

  return (
    <svg viewBox="0 0 200 260" className={className} role="img" aria-label="Wrist watch">
      <rect x="68" y="0" width="64" height="80" rx="14" fill={strap} />
      <rect x="68" y="180" width="64" height="80" rx="14" fill={strap} />
      <rect x="170" y="120" width="14" height="20" rx="4" fill={strap} />
      <circle cx="100" cy="130" r="74" fill={strap} />
      <circle cx="100" cy="130" r="64" fill={dial} />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1="100" y1="72" x2="100" y2={i % 3 ? 78 : 84} stroke={ink} strokeWidth={i % 3 ? 2 : 4} transform={`rotate(${i * 30} 100 130)`} />
      ))}
      <line x1="100" y1="130" x2="100" y2="96" stroke={ink} strokeWidth="6" strokeLinecap="round" transform={`rotate(${h} 100 130)`} />
      <line x1="100" y1="130" x2="100" y2="80" stroke={ink} strokeWidth="4" strokeLinecap="round" transform={`rotate(${m} 100 130)`} />
      <line x1="100" y1="142" x2="100" y2="74" stroke="#f43f5e" strokeWidth="2" transform={`rotate(${s} 100 130)`} />
      <circle cx="100" cy="130" r="5" fill="#f43f5e" />
    </svg>
  );
};

const Countdown = () => {
  const now = useNow();
  const left = OFFER_ENDS - now;
  if (left <= 0) return null;
  const parts = [
    ["Days", Math.floor(left / 86400000)],
    ["Hours", Math.floor(left / 3600000) % 24],
    ["Mins", Math.floor(left / 60000) % 60],
    ["Secs", Math.floor(left / 1000) % 60]
  ];
  return (
    <div className="grid grid-cols-4 gap-2 max-w-xs mt-7">
      {parts.map(([label, v]) => (
        <div key={label} className="bg-white/20 backdrop-blur rounded-2xl py-3 text-center">
          <div className="text-2xl font-bold tabular-nums">{String(v).padStart(2, "0")}</div>
          <div className="text-xs opacity-80">{label}</div>
        </div>
      ))}
    </div>
  );
};

const ProductCard = ({ watch, liked, onLike, onAdd, onZoom }) => {
  const [failed, setFailed] = useState(0);
  const src = [watch.image, watch.backup].filter(Boolean)[failed];
  return (
    <article className="group h-full bg-white border border-stone-200 rounded-3xl overflow-hidden hover:-translate-y-2 hover:border-amber-600/60 hover:shadow-2xl hover:shadow-stone-900/10 transition duration-300">
      <div className="relative h-64 overflow-hidden bg-stone-100">
        <button onClick={() => onZoom({ name: watch.name, src, watch })} aria-label={`View ${watch.name} full screen`} className="block w-full h-full cursor-zoom-in">
        {src ? (
          <img key={src} src={src} alt={watch.name} loading="lazy" onError={() => setFailed((f) => f + 1)} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
        ) : (
          <WatchArt dial={watch.dial} strap={watch.strap} className="w-full h-full py-3 group-hover:scale-110 group-hover:rotate-6 transition duration-700" />
        )}
        </button>
        <span className="absolute top-4 left-4 bg-stone-900 text-amber-100 text-xs font-bold px-3 py-1.5 rounded-full">
          {watch.tag}
        </span>
        <button onClick={onLike} aria-label={`Wishlist ${watch.name}`} aria-pressed={liked} className="absolute top-3 right-3 bg-white p-3 rounded-full text-amber-800 shadow hover:scale-110 transition">
          <Heart size={18} fill={liked ? "currentColor" : "none"} className={liked ? "pop" : ""} />
        </button>
      </div>

      <div className="p-5">
        <div className="flex justify-between text-sm text-stone-500">
          <span>{watch.category}</span>
          <span className="flex items-center gap-1 text-amber-600">
            <Star size={14} fill="currentColor" /> {watch.rating.toFixed(1)}
          </span>
        </div>
        <h3 className="font-bold text-lg mt-2">{watch.name}</h3>
        <div className="flex flex-wrap gap-2 items-baseline mt-2">
          <span className="text-amber-700 font-bold text-xl">{rupee(watch.price)}</span>
          <span className="text-stone-400 line-through text-sm">{rupee(watch.oldPrice)}</span>
          <span className="text-emerald-700 text-xs font-bold">{off(watch)}% OFF</span>
        </div>
        <button onClick={onAdd} className="w-full mt-4 border border-stone-900 text-stone-900 py-3 rounded-xl hover:bg-stone-900 hover:text-white active:scale-95 transition flex items-center justify-center gap-2 font-semibold">
          <ShoppingBag size={18} /> Add To Cart
        </button>
      </div>
    </article>
  );
};

// Full screen image viewer: close with the X, the Esc key or a click on the background
const Lightbox = ({ item, onClose }) => {
  const closeRef = useRef(null);

  useEffect(() => {
    const before = document.activeElement;
    const overflow = document.body.style.overflow;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current.focus();
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      before?.focus?.({ preventScroll: true });
    };
  }, []);

  // Ask for a larger version of the same photo
  const big = item.src && item.src.replace(/w=\d+/, "w=1600");

  return (
    <div role="dialog" aria-modal="true" aria-label={item.name} onClick={onClose} className="fixed inset-0 z-[60] bg-black/95 flex flex-col items-center justify-center p-4 text-white cursor-zoom-out">
      <button ref={closeRef} onClick={onClose} aria-label="Close full screen" className="absolute top-4 right-4 bg-white text-stone-900 p-3 rounded-full">
        <X />
      </button>
      {big ? (
        <img src={big} alt={item.name} onClick={(e) => e.stopPropagation()} className="rise max-w-full max-h-[80vh] object-contain rounded-2xl cursor-default" />
      ) : (
        <WatchArt dial={item.watch.dial} strap={item.watch.strap} className="rise w-full h-[80vh]" />
      )}
      <p className="serif text-xl mt-4">{item.name}</p>
      {big && (
        <a href={big} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="mt-1 text-amber-200 underline text-sm">
          Open image link
        </a>
      )}
    </div>
  );
};

// Horizontal scroll list with arrow buttons and swipe support
const ScrollRow = ({ children, label }) => {
  const ref = useRef(null);
  const move = (dir) => ref.current.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div>
      <div className="flex justify-end gap-2 mb-4">
        {[[-1, ArrowLeft, "left"], [1, ArrowRight, "right"]].map(([dir, Icon, side]) => (
          <button key={side} onClick={() => move(dir)} aria-label={`Scroll ${label} ${side}`} className="p-3 rounded-full border border-stone-300 hover:bg-stone-900 hover:text-white transition">
            <Icon size={18} />
          </button>
        ))}
      </div>
      <div ref={ref} className="no-bar flex gap-6 overflow-x-auto snap-x snap-mandatory pt-3 pb-6">
        {children}
      </div>
    </div>
  );
};

const Heading = ({ eyebrow, title }) => (
  <Reveal className="text-center mb-10">
    <p className="text-amber-700 font-semibold tracking-[0.3em] text-sm">{eyebrow}</p>
    <h2 className="serif text-4xl md:text-5xl font-bold mt-3">{title}</h2>
  </Reveal>
);

/* ---------- Page ---------- */

const Watch = () => {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [likes, setLikes] = useState([]);
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [zoom, setZoom] = useState(null);

  const change = (id, by) =>
    setCart((c) => {
      const next = { ...c, [id]: (c[id] || 0) + by };
      if (next[id] <= 0) delete next[id];
      return next;
    });

  const toggleLike = (id) =>
    setLikes((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));

  const items = watches.filter((w) => cart[w.id]);
  const count = items.reduce((t, w) => t + cart[w.id], 0);
  const total = items.reduce((t, w) => t + cart[w.id] * w.price, 0);

  const list = watches
    .filter((w) => category === "All" || w.category === category)
    .filter((w) => w.name.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) =>
      sort === "low" ? a.price - b.price :
      sort === "high" ? b.price - a.price :
      sort === "rating" ? b.rating - a.rating : a.id - b.id
    );

  const card = (w) => (
    <ProductCard watch={w} liked={likes.includes(w.id)} onLike={() => toggleLike(w.id)} onAdd={() => change(w.id, 1)} onZoom={setZoom} />
  );

  const shop = (c) => {
    setCategory(c);
    setQuery("");
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  };

  const ticker = ["NEW YEAR SALE", "UP TO 40% OFF", "FREE DELIVERY ON SELECTED ORDERS", "GIFT READY WATCHES", "VISIT US IN KANTAI, BIHAR"];

  return (
    <div className="min-h-screen bg-[#faf7f2] text-stone-900 overflow-x-clip">
      <style>{css}</style>

      {/* Announcement ticker */}
      <div className="bg-stone-900 text-amber-200 py-2 overflow-hidden">
        <div className="marquee flex text-sm font-bold">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
            <span key={i} className="px-6 whitespace-nowrap">✦ {t}</span>
          ))}
        </div>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-30 backdrop-blur bg-[#faf7f2]/90 border-b border-stone-200 px-6 md:px-16 py-4 flex items-center justify-between">
        <a href="#top" className="serif text-2xl font-bold shine">Timeless</a>
        <nav className="hidden md:flex gap-8 text-sm text-stone-600">
          {[["Shop", "shop"], ["Offers", "offer"], ["About", "about"], ["Store", "store"]].map(([t, id]) => (
            <a key={id} href={`#${id}`} className="hover:text-amber-700 transition">{t}</a>
          ))}
        </nav>
        <div className="flex gap-5 items-center">
          <span className="flex items-center gap-1 text-sm"><Heart size={20} /> {likes.length}</span>
          <button onClick={() => setCartOpen(true)} aria-label="Open cart" className="relative">
            <ShoppingBag size={24} />
            {count > 0 && (
              <span key={count} className="pop absolute -top-2 -right-2 bg-amber-700 text-white text-xs font-bold rounded-full min-w-5 h-5 px-1 flex items-center justify-center">{count}</span>
            )}
          </button>
        </div>
      </header>

      {/* Marketing hero */}
      <section id="top" className="relative px-6 md:px-16 py-16 md:py-24">
        <div className="blob absolute -top-10 -left-20 w-80 h-80 bg-amber-300/30 rounded-full blur-3xl" />
        <div className="blob absolute bottom-0 right-0 w-96 h-96 bg-stone-300/40 rounded-full blur-3xl" style={{ animationDelay: "-4s" }} />

        <div className="relative grid md:grid-cols-2 gap-12 items-center">
          <div className="rise">
            <span className="inline-flex items-center gap-2 border border-amber-700/40 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold">
              <Sparkles size={16} /> NEW YEAR, NEW TIME
            </span>
            <h1 className="serif text-5xl md:text-7xl font-bold mt-7 leading-tight">
              Every Second
              <span className="block shine">Looks Beautiful.</span>
            </h1>
            <p className="text-stone-600 mt-6 text-lg leading-8 max-w-lg">
              Start the year wearing something you love. Elegant watches for her, for him
              and for the two of you, from {rupee(Math.min(...watches.map((w) => w.price)))}.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <a href="#shop" className="group bg-stone-900 text-white font-bold px-8 py-4 rounded-full hover:shadow-lg hover:shadow-stone-900/30 hover:scale-105 transition flex items-center gap-2">
                Shop the Sale <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
              </a>
              <a href="#offer" className="border border-stone-400 px-8 py-4 rounded-full hover:bg-stone-100 transition">
                See Offer
              </a>
            </div>
            <div className="flex flex-wrap gap-10 mt-12">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="serif text-3xl font-bold text-amber-700"><CountUp {...s} /></p>
                  <p className="text-stone-500 text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-[48px] border border-amber-700/30" />
            <img src={img("1547996160-81dfa63595aa", 1000)} alt="Rose gold wrist watch" onClick={(e) => setZoom({ name: "Rose gold wrist watch", src: e.currentTarget.src })} className="relative w-full h-[420px] md:h-[500px] object-cover rounded-[40px] shadow-2xl cursor-zoom-in" />
            <div className="floaty absolute top-6 left-0 bg-white text-[#1a0f22] px-5 py-3 rounded-2xl shadow-xl" style={{ animationDelay: "-2s" }}>
              <p className="text-xs text-gray-500">Festive offer</p>
              <p className="font-bold text-amber-800">Up to 40% OFF</p>
            </div>
            <div className="floaty absolute bottom-6 right-0 bg-stone-900 text-white px-5 py-3 rounded-2xl" style={{ animationDelay: "-3.5s" }}>
              <p className="text-xs text-amber-200">Luxury Edition</p>
              <p className="font-bold">From {rupee(4999)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 px-6 md:px-16 py-6">
        {perks.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 120}>
            <div className="h-full text-center bg-white border border-stone-200 rounded-2xl p-6 hover:bg-stone-100 transition">
              <Icon className="mx-auto mb-3 text-amber-700" size={30} />
              <h3 className="font-bold">{title}</h3>
              <p className="text-stone-500 text-sm mt-1">{text}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* Trending scroll list */}
      <section className="px-6 md:px-16 py-16">
        <Heading eyebrow="SWIPE TO EXPLORE" title="Trending Now" />
        <ScrollRow label="trending watches">
          {watches.filter((w) => w.rating >= 4.8).map((w) => (
            <div key={w.id} className="snap-start shrink-0 w-[270px]">{card(w)}</div>
          ))}
        </ScrollRow>
      </section>

      {/* Occasion scroll list */}
      <section className="px-6 md:px-16 pb-10">
        <Heading eyebrow="SHOP BY MOMENT" title="A Watch For Every Story" />
        <ScrollRow label="occasions">
          {occasions.map((o) => (
            <button key={o.title} onClick={() => shop(o.category)} className="group snap-start shrink-0 w-[260px] text-left rounded-3xl p-7 bg-white border border-stone-200 hover:border-amber-700 transition">
              <h3 className="serif text-2xl font-bold">{o.title}</h3>
              <p className="text-stone-600 mt-3 min-h-12">{o.text}</p>
              <span className="mt-5 flex items-center gap-2 text-amber-700 font-semibold">
                Explore <ArrowRight size={16} className="group-hover:translate-x-2 transition" />
              </span>
            </button>
          ))}
        </ScrollRow>
      </section>

      {/* Full collection */}
      <section id="shop" className="scroll-mt-20 px-6 md:px-16 py-16">
        <Heading eyebrow="OUR COLLECTION" title="Find Your Perfect Watch" />

        <div className="flex flex-col md:flex-row gap-3 mb-5">
          <label className="flex-1 flex items-center gap-3 bg-white border border-stone-200 rounded-full px-5">
            <Search size={18} className="text-stone-500" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search watches" className="w-full bg-transparent py-3 outline-none" />
          </label>
          <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort watches" className="bg-white border border-stone-200 rounded-full px-5 py-3">
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        <div className="no-bar flex gap-3 overflow-x-auto pb-6">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={`shrink-0 px-6 py-2 rounded-full border transition ${category === c ? "bg-stone-900 border-stone-900 text-white font-bold" : "border-stone-300 hover:border-amber-700"}`}>
              {c}
            </button>
          ))}
        </div>

        {list.length ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {list.map((w) => (
              <div key={w.id} className="rise">{card(w)}</div>
            ))}
          </div>
        ) : (
          <p className="text-center text-stone-500 py-16">No watches found. Try another name or category.</p>
        )}
      </section>

      {/* Offer */}
      <section id="offer" className="scroll-mt-20 px-6 md:px-16 py-10">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 items-center rounded-[35px] overflow-hidden bg-stone-900 text-white">
            <div className="p-7 md:p-16">
              <span className="bg-amber-200 text-stone-900 px-4 py-2 rounded-full text-sm font-bold">LIMITED TIME OFFER</span>
              <h2 className="serif text-4xl md:text-5xl font-bold mt-7 leading-tight">Make Your Time More Beautiful</h2>
              <p className="mt-5 text-stone-300 text-lg">Get up to 40% OFF on our exclusive watch collection.</p>
              <Countdown />
              <a href="#shop" className="inline-flex items-center gap-2 mt-8 bg-amber-200 text-stone-900 px-8 py-4 rounded-full font-bold hover:scale-105 transition">
                Shop Now <ArrowRight size={18} />
              </a>
            </div>
            <img src={img("1523170335258-f5ed11844a49", 900)} alt="Luxury watch offer" onClick={(e) => setZoom({ name: "Luxury watch offer", src: e.currentTarget.src })} className="w-full h-full min-h-[320px] object-cover cursor-zoom-in" />
          </div>
        </Reveal>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-20 px-6 md:px-16 py-20 grid md:grid-cols-2 gap-12 items-center">
        <Reveal>
          <img src={img("1434056886845-dac89ffe9b56", 900)} alt="Premium watch collection" onClick={(e) => setZoom({ name: "Premium watch collection", src: e.currentTarget.src })} className="w-full h-[400px] object-cover rounded-3xl cursor-zoom-in" />
        </Reveal>
        <Reveal delay={150}>
          <p className="text-amber-700 font-bold tracking-[0.3em] text-sm">ABOUT OUR BRAND</p>
          <h2 className="serif text-4xl font-bold mt-4">Style That Never Goes Out Of Time</h2>
          <p className="text-stone-600 leading-8 mt-6">
            We believe a watch is more than an accessory. It shows your personality,
            confidence and elegance. Explore our collection and discover your style.
          </p>
          <div className="mt-7 space-y-4">
            {["Premium Designs", "Affordable Luxury", "Beautiful Collections"].map((t) => (
              <p key={t} className="flex items-center gap-3"><Star className="text-amber-700" /> {t}</p>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Store */}
      <section id="store" className="scroll-mt-20 px-6 md:px-16 py-16">
        <Heading eyebrow="VISIT OUR STORE" title="Find Our Shop" />
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 rounded-3xl overflow-hidden">
            <iframe
              title="Watch shop location map"
              src="https://maps.google.com/maps?q=Kantai%20Bihar%20India&t=&z=12&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="350"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
            />
          </div>
          <div className="bg-white border border-stone-200 rounded-3xl p-8 flex flex-col justify-center">
            <MapPin className="text-amber-700 mb-4" size={35} />
            <h3 className="serif text-2xl font-bold">Our Store</h3>
            <p className="text-stone-600 mt-3">Kantai, Bihar, India</p>
            <p className="flex gap-3 mt-7 items-center text-stone-700"><Clock className="text-amber-700" /> Mon - Sat: 10 AM - 8 PM</p>
            <a href="https://www.google.com/maps/search/?api=1&query=Kantai+Bihar+India" target="_blank" rel="noreferrer" className="mt-8 bg-stone-900 text-white font-bold text-center py-3 rounded-xl hover:bg-amber-800 transition">
              Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-6 md:px-16 pb-20">
        <Reveal>
          <div className="bg-white border border-stone-200 rounded-3xl text-center p-10 md:p-16">
            <h2 className="serif text-3xl md:text-4xl font-bold">Stay In Style!</h2>
            <p className="text-stone-600 mt-3">Discover new arrivals and exclusive offers.</p>
            {/* Connect this form to your email service or backend */}
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mt-8">
              <input type="email" required placeholder="Enter your email address" className="flex-1 px-5 py-4 rounded-full outline-none bg-white text-stone-800 border border-stone-300" />
              <button className="bg-stone-900 text-white font-bold px-8 py-4 rounded-full hover:bg-amber-800 transition">Subscribe</button>
            </form>
          </div>
        </Reveal>
      </section>

      {zoom && <Lightbox item={zoom} onClose={() => setZoom(null)} />}

      {/* Cart drawer */}
      <div onClick={() => setCartOpen(false)} className={`fixed inset-0 z-40 bg-black/60 transition-opacity ${cartOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`} />
      <aside className={`fixed top-0 right-0 z-50 h-full w-[88%] max-w-sm bg-[#faf7f2] p-6 flex flex-col transition-all duration-300 ${cartOpen ? "translate-x-0 visible" : "translate-x-full invisible"}`}>
        <div className="flex justify-between items-center">
          <h2 className="serif text-2xl font-bold">Your Cart</h2>
          <button onClick={() => setCartOpen(false)} aria-label="Close cart"><X /></button>
        </div>
        <div className="flex-1 overflow-y-auto mt-6 space-y-4">
          {!items.length && <p className="text-stone-500">Your cart is empty.</p>}
          {items.map((w) => (
            <div key={w.id} className="flex justify-between items-center gap-3 bg-white rounded-2xl p-4">
              <div>
                <p className="font-semibold">{w.name}</p>
                <p className="text-amber-700 text-sm">{rupee(w.price * cart[w.id])}</p>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => change(w.id, -1)} aria-label={`Remove one ${w.name}`}><Minus size={16} /></button>
                <span>{cart[w.id]}</span>
                <button onClick={() => change(w.id, 1)} aria-label={`Add one ${w.name}`}><Plus size={16} /></button>
              </div>
            </div>
          ))}
        </div>
        <p className="flex justify-between text-xl font-bold border-t border-stone-200 pt-4">
          <span>Total</span><span>{rupee(total)}</span>
        </p>
      </aside>
    </div>
  );
};

export default Watch;