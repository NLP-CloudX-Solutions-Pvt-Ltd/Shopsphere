import Link from "next/link";
import { ArrowRight, ArrowUpRight, Truck, ShieldCheck, RefreshCw } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function Home() {
  return <>
    <section className="hero container">
      <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> THE EVERYDAY EDIT</div><h1>Find your<br/><em>kind</em> of lovely.</h1><p>Considered essentials, little luxuries and fresh finds to make every day feel a bit more you.</p><Link href="/products" className="btn btn-dark">Explore the collection <ArrowUpRight size={17}/></Link><div className="hero-note">A GOOD DAY STARTS WITH A GOOD FIND.</div></div>
      <div className="hero-visual"><img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&q=90" alt="Beautifully curated modern retail store"/><div className="hero-sticker">CURATED<br/>FOR YOU <ArrowUpRight size={18}/></div><div className="hero-caption">NEW SEASON · NEW PERSPECTIVE</div></div>
    </section>
    <section className="benefits container"><div><Truck/><span><b>Complimentary delivery</b><small>On orders over ₹2,999</small></span></div><div><ShieldCheck/><span><b>Thoughtful quality</b><small>Picked with care</small></span></div><div><RefreshCw/><span><b>Easy returns</b><small>7-day return window (demo)</small></span></div></section>
    <section className="section container"><div className="section-heading"><div><div className="eyebrow">A LITTLE BIT OF EVERYTHING</div><h2>Shop by mood.</h2></div><Link href="/products" className="text-link">View all categories <ArrowRight size={16}/></Link></div>
      <div className="category-grid">
        <Link href="/products?category=Fashion" className="category-tile tile-fashion"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=85" alt="Fashion"/><span>01 / STYLE</span><h3>Wear it<br/>your way.</h3><b>Explore fashion <ArrowUpRight size={17}/></b></Link>
        <Link href="/products?category=Electronics" className="category-tile tile-tech"><img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900&q=85" alt="Electronics"/><span>02 / TECH</span><h3>Smart little<br/>upgrades.</h3><b>Explore tech <ArrowUpRight size={17}/></b></Link>
        <Link href="/products?category=Beauty" className="category-tile tile-beauty"><img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&q=85" alt="Beauty"/><span>03 / SELF CARE</span><h3>Make time<br/>for you.</h3><b>Explore beauty <ArrowUpRight size={17}/></b></Link>
        <Link href="/products?category=Home" className="category-tile tile-home"><img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=85" alt="Home"/><span>04 / LIVING</span><h3>Room to<br/>feel good.</h3><b>Explore home <ArrowUpRight size={17}/></b></Link>
      </div>
    </section>
    <section className="section featured-section"><div className="container"><div className="section-heading"><div><div className="eyebrow">THE CURRENT FAVOURITES</div><h2>Good things, lately.</h2><p className="section-sub">The pieces everyone's making room for.</p></div><Link href="/products" className="text-link">Shop everything <ArrowRight size={16}/></Link></div><div className="product-grid">{products.slice(0,4).map(p => <ProductCard key={p.id} product={p}/>)}</div></div></section>
    <section className="editorial container"><div className="editorial-image"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1100&q=85" alt="Curated wardrobe essentials"/></div><div className="editorial-copy"><div className="eyebrow">LESS, BUT LOVELIER</div><h2>Thoughtful finds.<br/><em>Everyday magic.</em></h2><p>We believe the best things aren't always the loudest. Explore a considered mix of useful, beautiful and just-because things.</p><Link href="/products" className="btn btn-outline">Find your next favourite <ArrowUpRight size={17}/></Link></div></section>
    <section className="bottom-cta"><div className="eyebrow">YOUR NEXT GOOD FIND IS HERE</div><h2>A little joy looks<br/>good on you.</h2><Link href="/products" className="btn btn-light">Start exploring <ArrowUpRight size={17}/></Link></section>
  </>;
}