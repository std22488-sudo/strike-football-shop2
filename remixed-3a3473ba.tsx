import React, { useState, useMemo } from "react";
import {
  ShoppingCart, X, Star, Plus, Minus, ChevronLeft, ChevronRight,
  Check, Filter, Trash2, Zap, Truck, ShieldCheck, ArrowRight
} from "lucide-react";

/* ------------------------------------------------------------------
   TOKENS
   bg:      #0B0B0D  (near-black pitch-at-night)
   surface: #17181C
   surface2:#1F2025
   red:     #E4162B  (STRIKE red — primary accent)
   yellow:  #F2C400  (speed yellow — "มาแรง" energy accent)
   ink:     #F4F3EF  (off-white text)
   mute:    #86868C
------------------------------------------------------------------- */
const C = {
  bg: "#0B0B0D",
  surface: "#17181C",
  surface2: "#1F2025",
  red: "#E4162B",
  redDark: "#A30F1F",
  yellow: "#F2C400",
  ink: "#F4F3EF",
  mute: "#86868C",
  line: "#2A2B30",
};

const FONT_IMPORT = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');
`;

/* ------------------------------------------------------------------
   MOCK PRODUCT DATA — 8 รุ่น
------------------------------------------------------------------- */
const PRODUCTS = [
  {
    id: 1,
    brand: "Nike",
    name: "Mercurial Vapor 16 Elite",
    price: 8990,
    ground: "หญ้าจริง",
    badge: "มาแรง",
    rating: 4.8,
    reviews: 214,
    colors: ["#E4162B", "#0B0B0D", "#F4F3EF"],
    accent: "#E4162B",
    tagline: "เร็วที่สุดในกลุ่ม Speed",
    tech: ["เพลทคาร์บอนไฟเบอร์ Aerotrak", "อัปเปอร์ Vaporposite+ บางเฉียบ", "น้ำหนักเบาเพียง 170g", "ปุ่มสตั๊ดทรงเข็มขัดเร่งความเร็ว"],
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: 2,
    brand: "Nike",
    name: "Phantom GX Elite",
    price: 7490,
    ground: "หญ้าเทียม",
    badge: "New",
    rating: 4.6,
    reviews: 132,
    colors: ["#1B4CE0", "#F4F3EF", "#0B0B0D"],
    accent: "#1B4CE0",
    tagline: "คุมบอลแม่นทุกสัมผัส",
    tech: ["เทคโนโลยี Gripknit ครอบข้อเท้า", "ผิวสัมผัส Motion Spine เพิ่มแรงเสียดทาน", "พื้น AG เกาะหญ้าเทียมเยี่ยม", "ซัพพอร์ตกลางเท้าแน่นกระชับ"],
    videoUrl: "https://www.youtube.com/embed/jNQXAC9IVRw",
  },
  {
    id: 3,
    brand: "Nike",
    name: "Tiempo Legend 10",
    price: 6290,
    ground: "หญ้าจริง",
    badge: null,
    rating: 4.7,
    reviews: 98,
    colors: ["#0B0B0D", "#F2C400", "#86868C"],
    accent: "#F2C400",
    tagline: "หนังแท้ สัมผัสคลาสสิก",
    tech: ["หนังคังการูแท้ 100%", "โฟม Poron รองส้นเท้านุ่มพิเศษ", "ทรงพอดีเท้าแบบสตั๊ดคลาสสิก", "เหมาะกองกลางที่เน้นการจ่ายบอล"],
    videoUrl: "https://www.youtube.com/embed/lB95KLmpLR4",
  },
  {
    id: 4,
    brand: "Adidas",
    name: "Predator Elite FG",
    price: 8590,
    ground: "หญ้าจริง",
    badge: "มาแรง",
    rating: 4.9,
    reviews: 301,
    colors: ["#0B0B0D", "#E4162B", "#F4F3EF"],
    accent: "#E4162B",
    tagline: "ยิงแม่น จ่ายนิ่ง ทุกจังหวะ",
    tech: ["ผิวยาง Hybridtouch ควบคุมบอลเหนือชั้น", "เพลท Rigid Carbon เร่งแรงระเบิด", "ปุ่มสตั๊ด Hybrid Traction", "ซัพพอร์ต Sockfit Collar รอบข้อเท้า"],
    videoUrl: "https://www.youtube.com/embed/9bZkp7q19f0",
  },
  {
    id: 5,
    brand: "Adidas",
    name: "F50 Elite AG",
    price: 7890,
    ground: "หญ้าเทียม",
    badge: "New",
    rating: 4.5,
    reviews: 76,
    colors: ["#9B2FE0", "#F2C400", "#0B0B0D"],
    accent: "#9B2FE0",
    tagline: "ระเบิดความเร็วทุกก้าววิ่ง",
    tech: ["อัปเปอร์ Speedmesh น้ำหนักเบาสุด", "เพลท Carbitex โค้งรับแรงส้นเท้า", "ดีไซน์ตัดต่อกระชับพลิ้ว", "พื้น AG เกาะพื้นหญ้าเทียมมั่นใจ"],
    videoUrl: "https://www.youtube.com/embed/ZYKpWBEY_5w",
  },
  {
    id: 6,
    brand: "Adidas",
    name: "Copa Pure 2",
    price: 5990,
    ground: "ฟุตซอล",
    badge: null,
    rating: 4.4,
    reviews: 54,
    colors: ["#5C3A21", "#F2C400", "#F4F3EF"],
    accent: "#F2C400",
    tagline: "สัมผัสนุ่ม คุมจังหวะในที่แคบ",
    tech: ["หนังนุ่มพิเศษไร้เชือกผูก", "ดีไซน์ Laceless กระชับทุกจังหวะบิดตัว", "พื้นยาง IC เกาะพื้นสนามในร่ม", "เหมาะกับฟุตซอล/ห้าคนเป็นพิเศษ"],
    videoUrl: "https://www.youtube.com/embed/OPf0YbXqDm0",
  },
  {
    id: 7,
    brand: "Puma",
    name: "Future Ultimate FG",
    price: 7290,
    ground: "หญ้าจริง",
    badge: "มาแรง",
    rating: 4.7,
    reviews: 189,
    colors: ["#1FA35B", "#F2C400", "#0B0B0D"],
    accent: "#1FA35B",
    tagline: "ปรับกระชับได้ตามฟอร์มเท้า",
    tech: ["ระบบ FUZIONFIT+ รัดกระชับปรับได้", "เพลท Dynamic Motion System", "อัปเปอร์ยืดหยุ่นรับสัมผัสบอล", "น้ำหนักเบาเหมาะเกมส์บุกเร็ว"],
    videoUrl: "https://www.youtube.com/embed/kJQP7kiw9Fk",
  },
  {
    id: 8,
    brand: "Puma",
    name: "King Ultimate IC",
    price: 6490,
    ground: "ฟุตซอล",
    badge: null,
    rating: 4.6,
    reviews: 61,
    colors: ["#F4F3EF", "#0B0B0D", "#86868C"],
    accent: "#86868C",
    tagline: "ตำนานหนังแท้ ฟื้นคืนชีพ",
    tech: ["หนัง K-Leather นุ่มสัมผัสดี", "ดีไซน์ย้อนยุคทรงสตั๊ดคลาสสิก", "พื้น IC เหมาะสนามในร่ม/ฟุตซอล", "เสริมโฟมรองส้นเพิ่มความนุ่มสบาย"],
    videoUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ",
  },
];

const SIZES = [39, 40, 41, 42, 43, 44, 45];
const GROUNDS = ["หญ้าจริง", "หญ้าเทียม", "ฟุตซอล"];
const BRANDS = ["Nike", "Adidas", "Puma"];

/* ------------------------------------------------------------------
   Illustrated boot — signature visual element.
   A stylised football-boot silhouette rendered in the product's own
   colourway with a diagonal "speed stripe" motif running through the
   sole plate — the same motif used across the whole site.
------------------------------------------------------------------- */
function BootArt({ colors, accent, angle = "side", size = 220 }) {
  const [c1, c2, c3] = colors;
  const flip = angle === "front";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 220"
      style={{ transform: flip ? "scaleX(-1) rotate(4deg)" : "rotate(-4deg)" }}
    >
      <ellipse cx="110" cy="185" rx="88" ry="10" fill="#000" opacity="0.35" />
      {/* sole plate */}
      <path d="M20 150 Q30 175 70 178 L175 168 Q195 165 195 150 L190 140 L25 140 Z" fill={C.bg} stroke={C.line} strokeWidth="2" />
      {/* studs */}
      {[40, 70, 100, 130, 160].map((x, i) => (
        <rect key={i} x={x} y="172" width="6" height="10" rx="2" fill="#0B0B0D" />
      ))}
      {/* upper body */}
      <path
        d="M15 140 C10 100 35 55 90 40 C130 28 165 40 180 65 C192 85 190 115 190 140 Z"
        fill={c1}
        stroke="#000"
        strokeOpacity="0.25"
        strokeWidth="1.5"
      />
      {/* speed stripe motif */}
      <path d="M40 105 L110 85 L100 100 L165 82" fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round" opacity="0.9" />
      <path d="M35 122 L120 100" fill="none" stroke={c2} strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      {/* lace area */}
      <path d="M75 50 C60 65 55 85 55 105" fill="none" stroke={c3} strokeWidth="10" strokeLinecap="round" opacity="0.9" />
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1={68 - i * 3} y1={58 + i * 15} x2={90 - i * 4} y2={54 + i * 15} stroke="#000" strokeOpacity="0.4" strokeWidth="2" />
      ))}
      {/* heel tab */}
      <path d="M178 68 C192 78 195 100 190 118" fill="none" stroke={accent} strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------
   ProductImage — real photo (keyed by brand/model so it's consistent
   per product), with graceful fallback to the illustrated BootArt if
   the photo fails to load (offline, blocked domain, etc).
------------------------------------------------------------------- */
function ProductImage({ product, angle = "side", size = 220, rounded = "rounded-lg" }) {
  const [failed, setFailed] = useState(false);
  const keyword = encodeURIComponent(`${product.brand} football boots ${product.ground}`);
  const seed = product.id * 7 + (angle === "front" ? 1 : 0);
  const src = `https://loremflickr.com/${size}/${size}/${keyword}/all?lock=${seed}`;

  if (failed) {
    return <BootArt colors={product.colors} accent={product.accent} angle={angle} size={size} />;
  }
  return (
    <img
      src={src}
      alt={`${product.brand} ${product.name}`}
      width={size}
      height={size}
      onError={() => setFailed(true)}
      className={`${rounded} object-cover`}
      style={{ width: size, height: size }}
    />
  );
}

function StripeDivider() {
  return (
    <div style={{ display: "flex", height: 6, width: "100%", overflow: "hidden" }}>
      {Array.from({ length: 40 }).map((_, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            transform: "skewX(-25deg)",
            background: i % 2 === 0 ? C.red : "transparent",
          }}
        />
      ))}
    </div>
  );
}

function Badge({ text }) {
  if (!text) return null;
  const isHot = text === "มาแรง";
  return (
    <span
      className="text-xs font-bold px-3 py-1 uppercase tracking-wide"
      style={{
        background: isHot ? C.red : C.yellow,
        color: isHot ? C.ink : C.bg,
        clipPath: "polygon(8% 0, 100% 0, 92% 100%, 0 100%)",
        fontFamily: "Inter",
      }}
    >
      {text === "มาแรง" ? "🔥 มาแรง" : "New"}
    </span>
  );
}

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          fill={i < Math.round(rating) ? C.yellow : "none"}
          stroke={C.yellow}
        />
      ))}
      <span style={{ color: C.mute, fontFamily: "Inter" }} className="text-xs ml-1">
        {rating}
      </span>
    </div>
  );
}

function Price({ value, size = "text-xl" }) {
  return (
    <span className={`${size} font-bold`} style={{ fontFamily: "'Space Mono', monospace", color: C.ink }}>
      ฿{value.toLocaleString()}
    </span>
  );
}

/* ------------------------------------------------------------------ */
function Header({ page, setPage, cartCount }) {
  const nav = [
    { key: "home", label: "หน้าแรก" },
    { key: "shop", label: "สินค้าทั้งหมด" },
  ];
  return (
    <header
      className="sticky top-0 z-40 flex items-center justify-between px-5 md:px-10 py-4"
      style={{ background: "rgba(11,11,13,0.92)", borderBottom: `1px solid ${C.line}`, backdropFilter: "blur(6px)" }}
    >
      <button onClick={() => setPage("home")} className="flex items-center gap-2">
        <Zap size={22} color={C.red} fill={C.red} />
        <span style={{ fontFamily: "Anton", letterSpacing: 1 }} className="text-2xl" >
          <span style={{ color: C.ink }}>STRIKE</span>
          <span style={{ color: C.red }}>.</span>
        </span>
      </button>
      <nav className="hidden md:flex gap-8" style={{ fontFamily: "Inter" }}>
        {nav.map((n) => (
          <button
            key={n.key}
            onClick={() => setPage(n.key)}
            className="text-sm font-semibold uppercase tracking-wide transition"
            style={{ color: page === n.key ? C.red : C.ink }}
          >
            {n.label}
          </button>
        ))}
      </nav>
      <button onClick={() => setPage("cart")} className="relative flex items-center gap-2">
        <ShoppingCart size={22} color={C.ink} />
        {cartCount > 0 && (
          <span
            className="absolute -top-2 -right-2 text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full"
            style={{ background: C.red, color: C.ink }}
          >
            {cartCount}
          </span>
        )}
      </button>
    </header>
  );
}

/* ------------------------------------------------------------------ */
function Hero({ setPage }) {
  const hot = PRODUCTS.filter((p) => p.badge === "มาแรง")[0];
  return (
    <section className="relative overflow-hidden" style={{ background: `linear-gradient(160deg, ${C.bg} 60%, ${C.surface} 100%)` }}>
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(-25deg, ${C.red} 0 2px, transparent 2px 40px)`,
        }}
      />
      <div className="relative max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p style={{ color: C.red, fontFamily: "Inter" }} className="uppercase tracking-[0.3em] text-xs font-bold mb-4">
            คอลเลกชันฤดูกาลใหม่
          </p>
          <h1 style={{ fontFamily: "Anton", color: C.ink, lineHeight: 0.95 }} className="text-5xl md:text-7xl mb-6">
            วิ่งไว<br />
            <span style={{ color: C.red }}>ยิงให้ขาด</span>
          </h1>
          <p style={{ color: C.mute, fontFamily: "Inter" }} className="text-base md:text-lg mb-8 max-w-md">
            รองเท้าสตั๊ดรุ่นมาแรงที่สุดตอนนี้ จาก Nike, Adidas และ Puma พร้อมเทคโนโลยีล่าสุดที่นักเตะระดับโลกเลือกใช้
          </p>
          <button
            onClick={() => setPage("shop")}
            className="inline-flex items-center gap-2 font-bold uppercase tracking-wide px-8 py-4 transition hover:brightness-110"
            style={{ background: C.red, color: C.ink, clipPath: "polygon(4% 0, 100% 0, 96% 100%, 0 100%)", fontFamily: "Inter" }}
          >
            ช้อปเลย <ArrowRight size={18} />
          </button>
          <div className="flex gap-6 mt-10" style={{ fontFamily: "Inter" }}>
            <div className="flex items-center gap-2 text-sm" style={{ color: C.mute }}>
              <Truck size={16} color={C.yellow} /> ส่งฟรีทั่วประเทศ
            </div>
            <div className="flex items-center gap-2 text-sm" style={{ color: C.mute }}>
              <ShieldCheck size={16} color={C.yellow} /> ของแท้ 100%
            </div>
          </div>
        </div>
        <div className="relative flex justify-center">
          <div
            className="absolute w-72 h-72 rounded-full blur-3xl opacity-30"
            style={{ background: hot.accent }}
          />
          <div className="relative flex flex-col items-center">
            <ProductImage product={hot} size={280} rounded="rounded-2xl" />
            <div className="text-center mt-2">
              <p style={{ color: C.mute, fontFamily: "Inter" }} className="text-xs uppercase tracking-widest">{hot.brand}</p>
              <p style={{ color: C.ink, fontFamily: "Anton" }} className="text-xl">{hot.name}</p>
            </div>
          </div>
        </div>
      </div>
      <StripeDivider />
    </section>
  );
}

function FeaturedStrip({ setPage, openProduct }) {
  const featured = PRODUCTS.filter((p) => p.badge);
  return (
    <section className="max-w-6xl mx-auto px-6 md:px-10 py-16">
      <div className="flex items-end justify-between mb-8">
        <h2 style={{ fontFamily: "Anton", color: C.ink }} className="text-3xl md:text-4xl">
          รุ่น<span style={{ color: C.red }}>มาแรง</span>ตอนนี้
        </h2>
        <button onClick={() => setPage("shop")} style={{ color: C.mute, fontFamily: "Inter" }} className="text-sm font-semibold flex items-center gap-1">
          ดูทั้งหมด <ChevronRight size={16} />
        </button>
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
        {featured.map((p) => (
          <ProductCard key={p.id} p={p} onClick={() => openProduct(p)} />
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
function ProductCard({ p, onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-left group rounded-xl overflow-hidden transition hover:-translate-y-1"
      style={{ background: C.surface, border: `1px solid ${C.line}` }}
    >
      <div className="relative flex items-center justify-center py-8" style={{ background: C.surface2 }}>
        <div className="absolute top-3 left-3">
          <Badge text={p.badge} />
        </div>
        <ProductImage product={p} size={140} rounded="rounded-lg" />
      </div>
      <div className="p-4">
        <p style={{ color: C.mute, fontFamily: "Inter" }} className="text-xs uppercase tracking-widest mb-1">
          {p.brand} · {p.ground}
        </p>
        <h3 style={{ color: C.ink, fontFamily: "Inter" }} className="font-bold text-sm mb-2 leading-snug">
          {p.name}
        </h3>
        <Stars rating={p.rating} />
        <div className="mt-2">
          <Price value={p.price} size="text-base" />
        </div>
      </div>
    </button>
  );
}

/* ------------------------------------------------------------------ */
function FilterPanel({ filters, setFilters }) {
  const toggle = (key, val) =>
    setFilters((f) => ({ ...f, [key]: f[key] === val ? null : val }));

  return (
    <div className="space-y-6" style={{ fontFamily: "Inter" }}>
      <div>
        <p style={{ color: C.mute }} className="text-xs uppercase tracking-widest font-bold mb-3">แบรนด์</p>
        <div className="flex flex-wrap gap-2">
          {BRANDS.map((b) => (
            <button
              key={b}
              onClick={() => toggle("brand", b)}
              className="px-3 py-1.5 text-xs font-semibold rounded-md transition"
              style={{
                background: filters.brand === b ? C.red : C.surface2,
                color: filters.brand === b ? C.ink : C.mute,
                border: `1px solid ${filters.brand === b ? C.red : C.line}`,
              }}
            >
              {b}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p style={{ color: C.mute }} className="text-xs uppercase tracking-widest font-bold mb-3">ประเภทพื้นสนาม</p>
        <div className="flex flex-wrap gap-2">
          {GROUNDS.map((g) => (
            <button
              key={g}
              onClick={() => toggle("ground", g)}
              className="px-3 py-1.5 text-xs font-semibold rounded-md transition"
              style={{
                background: filters.ground === g ? C.red : C.surface2,
                color: filters.ground === g ? C.ink : C.mute,
                border: `1px solid ${filters.ground === g ? C.red : C.line}`,
              }}
            >
              {g}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p style={{ color: C.mute }} className="text-xs uppercase tracking-widest font-bold mb-3">ไซส์</p>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              onClick={() => toggle("size", s)}
              className="w-9 h-9 text-xs font-semibold rounded-md transition"
              style={{
                background: filters.size === s ? C.red : C.surface2,
                color: filters.size === s ? C.ink : C.mute,
                border: `1px solid ${filters.size === s ? C.red : C.line}`,
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p style={{ color: C.mute }} className="text-xs uppercase tracking-widest font-bold mb-3">
          ช่วงราคา (สูงสุด ฿{filters.maxPrice.toLocaleString()})
        </p>
        <input
          type="range"
          min="5000"
          max="9000"
          step="100"
          value={filters.maxPrice}
          onChange={(e) => setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))}
          className="w-full accent-red-600"
          style={{ accentColor: C.red }}
        />
      </div>
      <button
        onClick={() => setFilters({ brand: null, ground: null, size: null, maxPrice: 9000 })}
        style={{ color: C.mute }}
        className="text-xs underline"
      >
        ล้างตัวกรองทั้งหมด
      </button>
    </div>
  );
}

function ShopPage({ openProduct }) {
  const [filters, setFilters] = useState({ brand: null, ground: null, size: null, maxPrice: 9000 });
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (filters.brand && p.brand !== filters.brand) return false;
      if (filters.ground && p.ground !== filters.ground) return false;
      if (filters.size && !SIZES.includes(filters.size)) return false;
      if (p.price > filters.maxPrice) return false;
      return true;
    });
  }, [filters]);

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-10">
      <h1 style={{ fontFamily: "Anton", color: C.ink }} className="text-4xl mb-2">สินค้าทั้งหมด</h1>
      <p style={{ color: C.mute, fontFamily: "Inter" }} className="mb-8 text-sm">พบ {filtered.length} รายการ</p>

      <button
        onClick={() => setShowFilters((s) => !s)}
        className="md:hidden flex items-center gap-2 mb-4 text-sm font-semibold px-4 py-2 rounded-md"
        style={{ background: C.surface2, color: C.ink, fontFamily: "Inter" }}
      >
        <Filter size={16} /> ตัวกรอง
      </button>

      <div className="grid md:grid-cols-[220px_1fr] gap-10">
        <div className={`${showFilters ? "block" : "hidden"} md:block`}>
          <FilterPanel filters={filters} setFilters={setFilters} />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p) => (
            <ProductCard key={p.id} p={p} onClick={() => openProduct(p)} />
          ))}
          {filtered.length === 0 && (
            <p style={{ color: C.mute, fontFamily: "Inter" }} className="col-span-full text-center py-20">
              ไม่พบสินค้าที่ตรงกับตัวกรองนี้
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
function ProductDetail({ product, addToCart, back }) {
  const [angle, setAngle] = useState("side");
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState("gallery"); // "gallery" or "video"

  const reviewsMock = [
    { name: "ต้น F.", text: "ใส่วิ่งเร็วขึ้นจริง เบามาก คุมบอลดีเกินราคา", stars: 5 },
    { name: "ปอนด์ K.", text: "หนังนุ่ม ใส่สบายตั้งแต่คู่แรกไม่ต้องเบรกอิน", stars: 5 },
    { name: "เจมส์ S.", text: "เกาะพื้นดีมากตอนเลี้ยงหักศอก แนะนำเลย", stars: 4 },
  ];

  const handleAdd = () => {
    if (!size) return;
    addToCart(product, size, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 py-10">
      <button onClick={back} style={{ color: C.mute, fontFamily: "Inter" }} className="flex items-center gap-1 text-sm mb-6">
        <ChevronLeft size={16} /> กลับไปหน้าสินค้า
      </button>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Gallery & Video */}
        <div>
          {/* Tab buttons */}
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => setTab("gallery")}
              className="flex-1 py-2 text-sm font-semibold rounded-lg transition"
              style={{
                background: tab === "gallery" ? C.red : C.surface2,
                color: tab === "gallery" ? C.ink : C.mute,
                border: `1px solid ${tab === "gallery" ? C.red : C.line}`,
              }}
            >
              รูปภาพ
            </button>
            <button
              onClick={() => setTab("video")}
              className="flex-1 py-2 text-sm font-semibold rounded-lg transition"
              style={{
                background: tab === "video" ? C.red : C.surface2,
                color: tab === "video" ? C.ink : C.mute,
                border: `1px solid ${tab === "video" ? C.red : C.line}`,
              }}
            >
              วิดีโอ
            </button>
          </div>

          {tab === "gallery" ? (
            <>
              <div className="rounded-xl flex items-center justify-center py-16" style={{ background: C.surface2, border: `1px solid ${C.line}` }}>
                <ProductImage product={product} angle={angle} size={260} rounded="rounded-xl" />
              </div>
              <div className="flex gap-3 mt-4">
                {["side", "front"].map((a) => (
                  <button
                    key={a}
                    onClick={() => setAngle(a)}
                    className="flex-1 py-3 rounded-lg flex items-center justify-center"
                    style={{ background: angle === a ? C.surface2 : C.surface, border: `1px solid ${angle === a ? product.accent : C.line}` }}
                  >
                    <ProductImage product={product} angle={a} size={70} rounded="rounded-md" />
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="rounded-xl overflow-hidden" style={{ background: C.surface2, border: `1px solid ${C.line}` }}>
              <iframe
                width="100%"
                height="400"
                src={product.videoUrl}
                title="Product Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ borderRadius: 0 }}
              />
            </div>
          )}
        </div>

        {/* Info */}
        <div style={{ fontFamily: "Inter" }}>
          <p style={{ color: C.mute }} className="text-xs uppercase tracking-widest mb-2">{product.brand} · {product.ground}</p>
          <div className="flex items-center gap-3 mb-3">
            <h1 style={{ fontFamily: "Anton", color: C.ink }} className="text-3xl">{product.name}</h1>
            <Badge text={product.badge} />
          </div>
          <p style={{ color: product.accent }} className="font-semibold mb-4">{product.tagline}</p>
          <Stars rating={product.rating} />
          <p style={{ color: C.mute }} className="text-xs mt-1 mb-6">{product.reviews} รีวิว</p>
          <Price value={product.price} size="text-3xl" />

          <div className="mt-8">
            <p style={{ color: C.ink }} className="text-sm font-bold mb-3">เลือกไซส์ (EU)</p>
            <div className="flex flex-wrap gap-2">
              {SIZES.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className="w-11 h-11 rounded-md text-sm font-semibold"
                  style={{
                    background: size === s ? C.red : C.surface2,
                    color: size === s ? C.ink : C.ink,
                    border: `1px solid ${size === s ? C.red : C.line}`,
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            {!size && <p style={{ color: C.mute }} className="text-xs mt-2">กรุณาเลือกไซส์ก่อนเพิ่มลงตะกร้า</p>}
          </div>

          <div className="mt-6 flex items-center gap-4">
            <p style={{ color: C.ink }} className="text-sm font-bold">จำนวน</p>
            <div className="flex items-center rounded-md" style={{ border: `1px solid ${C.line}` }}>
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-2"><Minus size={14} color={C.ink} /></button>
              <span className="px-4 text-sm" style={{ color: C.ink }}>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="p-2"><Plus size={14} color={C.ink} /></button>
            </div>
          </div>

          <button
            onClick={handleAdd}
            disabled={!size}
            className="mt-8 w-full flex items-center justify-center gap-2 font-bold uppercase tracking-wide py-4 transition disabled:opacity-40"
            style={{ background: added ? "#1FA35B" : C.red, color: C.ink, clipPath: "polygon(2% 0, 100% 0, 98% 100%, 0 100%)" }}
          >
            {added ? <>เพิ่มแล้ว <Check size={18} /></> : <>เพิ่มลงตะกร้า <ShoppingCart size={18} /></>}
          </button>

          <div className="mt-10">
            <p style={{ color: C.ink }} className="text-sm font-bold mb-3">วัสดุ & เทคโนโลยี</p>
            <ul className="space-y-2">
              {product.tech.map((t, i) => (
                <li key={i} className="flex items-start gap-2 text-sm" style={{ color: C.mute }}>
                  <Zap size={14} color={product.accent} className="mt-0.5 flex-shrink-0" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10">
            <p style={{ color: C.ink }} className="text-sm font-bold mb-3">รีวิวจากลูกค้า</p>
            <div className="space-y-4">
              {reviewsMock.map((r, i) => (
                <div key={i} className="p-4 rounded-lg" style={{ background: C.surface, border: `1px solid ${C.line}` }}>
                  <div className="flex items-center justify-between mb-1">
                    <span style={{ color: C.ink }} className="text-sm font-semibold">{r.name}</span>
                    <Stars rating={r.stars} />
                  </div>
                  <p style={{ color: C.mute }} className="text-sm">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
function CartPage({ cart, updateQty, removeItem, setPage }) {
  const [checkout, setCheckout] = useState(false);
  const [placed, setPlaced] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "", payment: "โอนเงิน" });

  const subtotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const shipping = subtotal > 0 ? (subtotal >= 3000 ? 0 : 50) : 0;
  const total = subtotal + shipping;

  if (placed) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center" style={{ fontFamily: "Inter" }}>
        <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: C.red }}>
          <Check size={32} color={C.ink} />
        </div>
        <h1 style={{ fontFamily: "Anton", color: C.ink }} className="text-3xl mb-3">สั่งซื้อสำเร็จ!</h1>
        <p style={{ color: C.mute }} className="mb-8">ขอบคุณสำหรับคำสั่งซื้อ เราจะจัดส่งสินค้าให้เร็วที่สุด</p>
        <button
          onClick={() => setPage("shop")}
          className="px-8 py-3 font-bold uppercase tracking-wide"
          style={{ background: C.red, color: C.ink, clipPath: "polygon(4% 0, 100% 0, 96% 100%, 0 100%)" }}
        >
          กลับไปช้อปต่อ
        </button>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center" style={{ fontFamily: "Inter" }}>
        <ShoppingCart size={48} color={C.mute} className="mx-auto mb-4" />
        <h1 style={{ fontFamily: "Anton", color: C.ink }} className="text-2xl mb-2">ตะกร้าว่างเปล่า</h1>
        <p style={{ color: C.mute }} className="mb-8">ยังไม่มีสินค้าในตะกร้าของคุณ</p>
        <button onClick={() => setPage("shop")} className="px-8 py-3 font-bold uppercase tracking-wide" style={{ background: C.red, color: C.ink }}>
          เลือกซื้อสินค้า
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 md:px-10 py-10" style={{ fontFamily: "Inter" }}>
      <h1 style={{ fontFamily: "Anton", color: C.ink }} className="text-4xl mb-8">
        {checkout ? "ชำระเงิน" : "ตะกร้าสินค้า"}
      </h1>

      {!checkout ? (
        <>
          <div className="space-y-4 mb-8">
            {cart.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4 p-4 rounded-xl" style={{ background: C.surface, border: `1px solid ${C.line}` }}>
                <div style={{ background: C.surface2 }} className="rounded-lg p-2">
                  <ProductImage product={item.product} size={70} rounded="rounded-md" />
                </div>
                <div className="flex-1">
                  <p style={{ color: C.ink }} className="font-semibold text-sm">{item.product.name}</p>
                  <p style={{ color: C.mute }} className="text-xs">ไซส์ {item.size} · {item.product.brand}</p>
                  <div className="flex items-center mt-2 rounded-md w-fit" style={{ border: `1px solid ${C.line}` }}>
                    <button onClick={() => updateQty(idx, -1)} className="p-1.5"><Minus size={12} color={C.ink} /></button>
                    <span className="px-3 text-xs" style={{ color: C.ink }}>{item.qty}</span>
                    <button onClick={() => updateQty(idx, 1)} className="p-1.5"><Plus size={12} color={C.ink} /></button>
                  </div>
                </div>
                <div className="text-right">
                  <Price value={item.product.price * item.qty} size="text-sm" />
                  <button onClick={() => removeItem(idx)} className="block mt-2 ml-auto">
                    <Trash2 size={16} color={C.mute} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="p-5 rounded-xl mb-6" style={{ background: C.surface, border: `1px solid ${C.line}` }}>
            <div className="flex justify-between text-sm mb-2" style={{ color: C.mute }}>
              <span>ยอดรวมสินค้า</span><span>฿{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm mb-2" style={{ color: C.mute }}>
              <span>ค่าจัดส่ง</span><span>{shipping === 0 ? "ฟรี" : `฿${shipping}`}</span>
            </div>
            <div className="flex justify-between font-bold pt-2 mt-2" style={{ color: C.ink, borderTop: `1px solid ${C.line}` }}>
              <span>ยอดรวมทั้งหมด</span><Price value={total} />
            </div>
          </div>

          <button
            onClick={() => setCheckout(true)}
            className="w-full py-4 font-bold uppercase tracking-wide"
            style={{ background: C.red, color: C.ink, clipPath: "polygon(2% 0, 100% 0, 98% 100%, 0 100%)" }}
          >
            ไปหน้าชำระเงิน
          </button>
        </>
      ) : (
        <div className="grid md:grid-cols-[1fr_280px] gap-8">
          <div className="space-y-5">
            <div>
              <p style={{ color: C.red }} className="text-xs font-bold mb-3">1. ที่อยู่จัดส่ง</p>
              <div className="space-y-3">
                <input
                  placeholder="ชื่อ-นามสกุล"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full p-3 rounded-lg text-sm outline-none"
                  style={{ background: C.surface, border: `1px solid ${C.line}`, color: C.ink }}
                />
                <input
                  placeholder="เบอร์โทรศัพท์"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  className="w-full p-3 rounded-lg text-sm outline-none"
                  style={{ background: C.surface, border: `1px solid ${C.line}`, color: C.ink }}
                />
                <textarea
                  placeholder="ที่อยู่จัดส่งแบบเต็ม"
                  value={form.address}
                  onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
                  rows={3}
                  className="w-full p-3 rounded-lg text-sm outline-none resize-none"
                  style={{ background: C.surface, border: `1px solid ${C.line}`, color: C.ink }}
                />
              </div>
            </div>

            <div>
              <p style={{ color: C.red }} className="text-xs font-bold mb-3">2. วิธีชำระเงิน</p>
              <div className="space-y-2">
                {["โอนเงิน / พร้อมเพย์", "บัตรเครดิต/เดบิต", "เก็บเงินปลายทาง (COD)"].map((m) => (
                  <button
                    key={m}
                    onClick={() => setForm((f) => ({ ...f, payment: m }))}
                    className="w-full flex items-center justify-between p-3 rounded-lg text-sm"
                    style={{ background: C.surface, border: `1px solid ${form.payment === m ? C.red : C.line}`, color: C.ink }}
                  >
                    {m}
                    {form.payment === m && <Check size={16} color={C.red} />}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="p-5 rounded-xl sticky top-24" style={{ background: C.surface, border: `1px solid ${C.line}` }}>
              <p style={{ color: C.ink }} className="text-sm font-bold mb-3">3. สรุปคำสั่งซื้อ</p>
              <div className="flex justify-between text-sm mb-2" style={{ color: C.mute }}>
                <span>สินค้า ({cart.length})</span><span>฿{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm mb-3" style={{ color: C.mute }}>
                <span>จัดส่ง</span><span>{shipping === 0 ? "ฟรี" : `฿${shipping}`}</span>
              </div>
              <div className="flex justify-between font-bold pt-3 mb-4" style={{ color: C.ink, borderTop: `1px solid ${C.line}` }}>
                <span>รวม</span><Price value={total} />
              </div>
              <button
                onClick={() => setPlaced(true)}
                disabled={!form.name || !form.phone || !form.address}
                className="w-full py-3 font-bold uppercase tracking-wide text-sm disabled:opacity-40"
                style={{ background: C.red, color: C.ink }}
              >
                ยืนยันคำสั่งซื้อ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
export default function StrikeShop() {
  const [page, setPage] = useState("home");
  const [selected, setSelected] = useState(null);
  const [cart, setCart] = useState([]);

  const openProduct = (p) => { setSelected(p); setPage("detail"); window.scrollTo(0, 0); };
  const goPage = (p) => { setPage(p); setSelected(null); window.scrollTo(0, 0); };

  const addToCart = (product, size, qty) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx].qty += qty;
        return copy;
      }
      return [...prev, { product, size, qty }];
    });
  };
  const updateQty = (idx, delta) =>
    setCart((prev) => prev.map((it, i) => (i === idx ? { ...it, qty: Math.max(1, it.qty + delta) } : it)));
  const removeItem = (idx) => setCart((prev) => prev.filter((_, i) => i !== idx));

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div style={{ background: C.bg, minHeight: "100vh" }}>
      <style>{FONT_IMPORT}</style>
      <Header page={page} setPage={goPage} cartCount={cartCount} />

      {page === "home" && (
        <>
          <Hero setPage={goPage} />
          <FeaturedStrip setPage={goPage} openProduct={openProduct} />
        </>
      )}
      {page === "shop" && <ShopPage openProduct={openProduct} />}
      {page === "detail" && selected && (
        <ProductDetail product={selected} addToCart={addToCart} back={() => goPage("shop")} />
      )}
      {page === "cart" && (
        <CartPage cart={cart} updateQty={updateQty} removeItem={removeItem} setPage={goPage} />
      )}

      <footer className="mt-10 py-8 text-center text-xs" style={{ color: C.mute, borderTop: `1px solid ${C.line}`, fontFamily: "Inter" }}>
        © 2026 STRIKE. — รองเท้าฟุตบอลสำหรับนักเตะทุกระดับ
      </footer>
    </div>
  );
}
