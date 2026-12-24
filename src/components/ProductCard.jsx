"use client";
import Link from "next/link";
import { Heart, Star, ShoppingBag } from "lucide-react";
import { useShop } from "../context/ShopContext";

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const discount = Math.round((1 - product.price / product.oldPrice) * 100);
  return <article className="product-card">
    <div className="product-image-wrap" style={{background: product.color}}>
      <Link href={`/product/${product.id}`}><img src={product.image} alt={product.name}/></Link>
      {product.tag && <span className="product-tag">{product.tag}</span>}
      <button className={`heart-float ${isWishlisted(product.id) ? "active" : ""}`} onClick={() => toggleWishlist(product)} aria-label="Toggle wishlist"><Heart size={18} fill={isWishlisted(product.id) ? "currentColor" : "none"}/></button>
      <button className="quick-add" onClick={() => addToCart(product)}><ShoppingBag size={15}/> Quick add</button>
    </div>
    <div className="product-info">
      <div className="product-category">{product.category}</div>
      <Link href={`/product/${product.id}`} className="product-name">{product.name}</Link>
      <div className="rating"><Star size={14} fill="currentColor"/> {product.rating} <span>({product.reviews})</span></div>
      <div className="price-row"><strong>₹{product.price.toLocaleString("en-IN")}</strong><del>₹{product.oldPrice.toLocaleString("en-IN")}</del><span>{discount}% off</span></div>
    </div>
  </article>;
}