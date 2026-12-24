"use client";
import Link from "next/link";
import { Heart } from "lucide-react";
import ProductCard from "../../components/ProductCard";
import { useShop } from "../../context/ShopContext";
export default function WishlistPage() {
 const { wishlist } = useShop();
 return <div className="container page-shell"><div className="eyebrow">SAVED FOR LATER</div><h1 className="page-title">Your wishlist.</h1>{wishlist.length ? <div className="product-grid">{wishlist.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <div className="empty-state"><Heart size={34}/><h2>A place for your favourites.</h2><p>Tap the heart on anything you love and it'll be waiting here.</p><Link href="/products" className="btn btn-dark">Explore products</Link></div>}</div>;
}