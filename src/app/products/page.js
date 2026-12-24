"use client";
import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "../../components/ProductCard";
import { products, categories } from "../../data/products";

function ProductsContent() {
  const params = useSearchParams();
  const [category, setCategory] = useState(params.get("category") || "All");
  const [sort, setSort] = useState("featured");
  const [search, setSearch] = useState(params.get("search") || "");
  const [maxPrice, setMaxPrice] = useState("all");
  const filtered = useMemo(() => {
    let list = products.filter(p => (category === "All" || p.category === category) && p.name.toLowerCase().includes(search.toLowerCase()) && (maxPrice === "all" || p.price <= Number(maxPrice)));
    if (sort === "low") list.sort((a,b) => a.price-b.price);
    if (sort === "high") list.sort((a,b) => b.price-a.price);
    if (sort === "rating") list.sort((a,b) => b.rating-a.rating);
    return list;
  }, [category, sort, search, maxPrice]);
  return <div className="container page-shell"><div className="page-intro"><div className="eyebrow">THE SHOP</div><h1>Find your next<br/><em>favourite thing.</em></h1><p>Good design, useful details and things worth keeping.</p></div>
    <div className="catalog-toolbar"><div className="category-pills">{categories.map(c => <button key={c} className={category===c?"pill active":"pill"} onClick={() => setCategory(c)}>{c}</button>)}</div><div className="catalog-controls"><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search products..."/><select value={maxPrice} onChange={e=>setMaxPrice(e.target.value)}><option value="all">Any price</option><option value="1500">Under ₹1,500</option><option value="3000">Under ₹3,000</option><option value="5000">Under ₹5,000</option></select><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></div></div>
    <div className="results-line">{filtered.length} products <span>Showing our considered collection</span></div>
    {filtered.length ? <div className="product-grid">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <div className="empty-state"><h2>No finds just yet.</h2><p>Try another search or category.</p><button className="btn btn-dark" onClick={()=>{setCategory("All");setSearch("");setMaxPrice("all");}}>Clear filters</button></div>}
  </div>;
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container page-shell"><div className="results-line">Loading products...</div></div>}>
      <ProductsContent />
    </Suspense>
  );
}