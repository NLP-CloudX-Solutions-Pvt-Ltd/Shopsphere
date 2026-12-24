"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { Heart, Star, Minus, Plus, ArrowLeft } from "lucide-react";
import { products } from "../../../data/products";
import { useShop } from "../../../context/ShopContext";

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [qty, setQty] = useState(1);
  if (!product) return <div className="container empty-state"><h2>Product not found</h2><Link href="/products" className="btn btn-dark">Back to shop</Link></div>;
  return <div className="container detail-page"><Link href="/products" className="back-link"><ArrowLeft size={16}/> Back to shop</Link><div className="detail-grid"><div className="detail-image" style={{background:product.color}}><img src={product.image} alt={product.name}/></div><div className="detail-copy"><div className="eyebrow">{product.category.toUpperCase()} / SHOPSPHERE EDIT</div><h1>{product.name}</h1><div className="rating detail-rating"><Star size={16} fill="currentColor"/> {product.rating} <span>({product.reviews} reviews)</span></div><div className="detail-price">₹{product.price.toLocaleString("en-IN")} <del>₹{product.oldPrice.toLocaleString("en-IN")}</del></div><p>{product.description}</p><div className="detail-divider"/><div className="quantity-row"><span>Quantity</span><div className="quantity-control"><button onClick={()=>setQty(Math.max(1,qty-1))}><Minus size={15}/></button><b>{qty}</b><button onClick={()=>setQty(qty+1)}><Plus size={15}/></button></div></div><button className="btn btn-dark full-btn" onClick={()=>{for(let i=0;i<qty;i++) addToCart(product);}}>Add to bag — ₹{(product.price*qty).toLocaleString("en-IN")}</button><button className="btn btn-outline full-btn" onClick={()=>toggleWishlist(product)}><Heart size={17} fill={isWishlisted(product.id)?"currentColor":"none"}/>{isWishlisted(product.id)?"Saved to wishlist":"Add to wishlist"}</button><div className="detail-perks"><span>✓ Carefully selected</span><span>✓ Easy returns (demo)</span><span>✓ Secure checkout demo</span></div></div></div></div>;
}