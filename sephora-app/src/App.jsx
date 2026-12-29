import { useEffect, useRef, useState } from "react";
import "./App.css";

const CATEGORIES = ["All", "Makeup", "Skincare", "Fragrance", "Hair", "Bath & Body"];

const PRODUCTS = [
  { id: 1, name: "Hydrating Lip Oil", brand: "GLOW LAB", category: "Makeup", price: "$24", rating: "4.8", badge: "Bestseller", color: "#fde2e4" },
  { id: 2, name: "Daily Barrier Cream", brand: "DERMA PURE", category: "Skincare", price: "$38", rating: "4.9", badge: "Top Rated", color: "#e2ece9" },
  { id: 3, name: "Citrus Bloom Mist", brand: "AURA", category: "Fragrance", price: "$65", rating: "4.7", badge: "New", color: "#fff1d0" },
  { id: 4, name: "Velvet Matte Blush", brand: "GLOW LAB", category: "Makeup", price: "$28", rating: "4.6", badge: "Trending", color: "#f9dcc4" },
  { id: 5, name: "Vitamin C Bright Serum", brand: "DERMA PURE", category: "Skincare", price: "$46", rating: "4.8", badge: "Bestseller", color: "#fef3c7" },
  { id: 6, name: "Silk Repair Hair Mask", brand: "STRANDS", category: "Hair", price: "$32", rating: "4.7", badge: "New", color: "#e0e7ff" },
  { id: 7, name: "Amber Woods Eau de Parfum", brand: "AURA", category: "Fragrance", price: "$92", rating: "4.9", badge: "Limited", color: "#ede9fe" },
  { id: 8, name: "Whipped Vanilla Body Butter", brand: "SOFTHUE", category: "Bath & Body", price: "$26", rating: "4.8", badge: "Fan Favorite", color: "#fce7f3" },
  { id: 9, name: "Length & Lift Mascara", brand: "GLOW LAB", category: "Makeup", price: "$22", rating: "4.5", badge: "Bestseller", color: "#e5e7eb" },
];

export default function App() {
  const [showModal, setShowModal] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const audioRef = useRef(null);
  const timerRef = useRef(null);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleEnter = async () => {
    setShowModal(false);
    if (!audioRef.current) return;

    try {
      audioRef.current.volume = 1.0;
      await audioRef.current.play();

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(stopAudio, 90 * 1000);
    } catch {
      stopAudio();
    }
  };

  useEffect(() => {
    return () => stopAudio();
  }, []);

  const filteredProducts = PRODUCTS.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.brand.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app">
      <div className="promo-bar">
        Extra 20% off seasonal favorites • Free shipping on orders over $50
      </div>

      <header className="header">
        <div className="brand">GLOW & CO.</div>
        <input
          className="search-box"
          type="search"
          placeholder="Search makeup, skincare, fragrance..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="header-actions">
          <span>Account</span>
          <span>Bag (0)</span>
        </div>
      </header>

      <nav className="category-bar">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            className={`cat-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">NEW ARRIVALS</span>
          <h1>Everyday Beauty Essentials</h1>
          <p>Discover bestselling skincare, clean makeup, and fresh fragrances.</p>
          <button className="hero-btn" onClick={() => setActiveCategory("All")}>
            Shop Bestsellers
          </button>
        </div>
      </section>

      <main className="main">
        <div className="section-head">
          <h2>{activeCategory === "All" ? "Trending Now" : activeCategory}</h2>
          <span>{filteredProducts.length} products</span>
        </div>

        <div className="grid">
          {filteredProducts.map((item) => (
            <div className="card" key={item.id}>
              <div className="card-thumb" style={{ background: item.color }}>
                <span className="badge">{item.badge}</span>
                <span className="thumb-label">{item.category}</span>
              </div>
              <div className="card-body">
                <div className="card-brand">{item.brand}</div>
                <h3>{item.name}</h3>
                <div className="card-footer">
                  <span className="price">{item.price}</span>
                  <span className="rating">★ {item.rating}</span>
                </div>
                <button className="add-btn">Add to Bag</button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {showModal && (
        <div className="overlay">
          <div className="modal">
            <span className="modal-tag">WELCOME OFFER</span>
            <h2>Unlock 20% Off</h2>
            <p>Click below to enter the store and claim your exclusive discount.</p>
            <button className="enter-btn" onClick={handleEnter}>
              Claim 20% Off & Enter Store
            </button>
          </div>
        </div>
      )}

    <audio ref={audioRef} src="/funny sound.wav" loop preload="auto" />
    </div>
  );
}