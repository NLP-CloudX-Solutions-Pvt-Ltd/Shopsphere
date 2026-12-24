"use client";
import Link from "next/link";
export default function Footer() {
  return <footer className="footer"><div className="container footer-grid">
    <div><Link href="/" className="logo footer-logo">shop<span>sphere</span><i>.</i></Link><p>Good finds. Great feelings. A little something for every day.</p></div>
    <div><h4>Explore</h4><Link href="/products">Shop all</Link><Link href="/products?category=Fashion">Fashion</Link><Link href="/products?category=Electronics">Electronics</Link></div>
    <div><h4>Customer care</h4><Link href="/cart">Your cart</Link><Link href="/wishlist">Wishlist</Link><Link href="/checkout">Checkout demo</Link></div>
    <div><h4>Stay in the loop</h4><p>New arrivals, fresh edits and little surprises.</p><form className="newsletter" onSubmit={e => {e.preventDefault(); alert("Thanks for subscribing! (Demo)");}}><input type="email" required placeholder="Your email address"/><button>Join</button></form></div>
  </div><div className="container footer-bottom"><span>© 2026 ShopSphere. Demo storefront.</span><span>Made for curious shoppers.</span></div></footer>;
}