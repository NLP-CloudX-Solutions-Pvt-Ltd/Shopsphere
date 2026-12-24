"use client";
import Link from "next/link";
import { Search, Heart, ShoppingBag, Menu } from "lucide-react";
import { useShop } from "../context/ShopContext";
import { useState } from "react";

export default function Navbar() {
  const { cartCount, wishlist } = useShop();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  function search(e) {
    e.preventDefault();
    window.location.href = query.trim() ? `/products?search=${encodeURIComponent(query)}` : "/products";
  }
  return <header className="site-header">
    <div className="top-strip">Complimentary shipping on orders over ₹2,999 <span> • </span> Thoughtful finds, delivered to you</div>
    <div className="nav-wrap container">
      <button className="icon-btn mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"><Menu /></button>
      <Link href="/" className="logo">shop<span>sphere</span><i>.</i></Link>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        <Link href="/products">Shop all</Link><Link href="/products?category=Fashion">Fashion</Link><Link href="/products?category=Electronics">Electronics</Link><Link href="/products?category=Home">Home & living</Link>
      </nav>
      <div className="nav-actions">
        <form className="search-box" onSubmit={search}><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..." aria-label="Search products"/><button aria-label="Search"><Search size={18}/></button></form>
        <Link className="icon-btn wishlist-nav" href="/wishlist" aria-label="Wishlist"><Heart/><span className="count">{wishlist.length}</span></Link>
        <Link className="icon-btn" href="/cart" aria-label="Shopping bag"><ShoppingBag/><span className="count">{cartCount}</span></Link>
      </div>
    </div>
  </header>;
}