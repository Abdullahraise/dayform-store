import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowDownUp, ArrowRight } from "lucide-react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [sort, setSort] = useState("featured");
    const [maxPrice, setMaxPrice] = useState(2000);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 350);
        return () => clearTimeout(timer);
    }, []);

    const category = searchParams.get("category") || "All";
    const categories = ["All", "Boys", "Teens", "Men", "Essentials"];

    const visibleProducts = useMemo(() => {
        const result = products.filter((product) => {
            const matchesCategory =
                category === "All" || product.category === category;
            return matchesCategory && product.price <= maxPrice;
        });

        if (sort === "low") result.sort((a, b) => a.price - b.price);
        if (sort === "high") result.sort((a, b) => b.price - a.price);
        if (sort === "discount") {
            result.sort(
                (a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp
            );
        }

        return result;
    }, [category, sort, maxPrice]);

    return (
        <>
            <section className="hero">
                <div className="hero-content">
                    <p className="eyebrow">MADE FOR EVERYDAY</p>
                    <h1>
                        Everyday fits.
                        <br />
                        Every age.
                    </h1>
                    <p className="hero-description">
                        Easy-to-wear styles for boys, teens and men. Find your fit. Make it
                        yours.
                    </p>
                    <a href="#products" className="shop-button">
                        SHOP COLLECTIONS <ArrowRight size={16} />
                    </a>
                </div>

                <div className="hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1200"
                        alt="Everyday clothing collection"
                    />
                    <span className="hero-image-label">THE EVERYDAY EDIT — 2026</span>
                </div>
            </section>

            <section className="products-section" id="products">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">THE DAYFORM COLLECTION</p>
                        <h2>Everyday essentials</h2>
                    </div>
                    <span>{loading ? "Loading..." : `${visibleProducts.length} products`}</span>
                </div>

                <div className="product-controls">
                    <div className="category-filters">
                        {categories.map((item) => (
                            <button
                                key={item}
                                type="button"
                                className={category === item ? "active-filter" : ""}
                                onClick={() => {
                                    if (item === "All") setSearchParams({});
                                    else setSearchParams({ category: item });
                                }}
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    <div className="sort-control">
                        <ArrowDownUp size={16} />
                        <label htmlFor="sort-select" className="sr-only">
                            Sort products
                        </label>
                        <select
                            id="sort-select"
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                        >
                            <option value="featured">Featured</option>
                            <option value="low">Price: Low to high</option>
                            <option value="high">Price: High to low</option>
                            <option value="discount">Biggest discount</option>
                        </select>
                    </div>
                </div>

                <div className="price-filter">
                    <label htmlFor="max-price">
                        Maximum price: ₹{maxPrice.toLocaleString("en-IN")}
                    </label>
                    <input
                        id="max-price"
                        type="range"
                        min="300"
                        max="2000"
                        step="100"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(Number(e.target.value))}
                    />
                </div>

                {loading ? (
                    <div className="product-grid" aria-busy="true" aria-label="Loading products">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div className="skeleton-card" key={i}>
                                <div className="skeleton-img" />
                                <div className="skeleton-line short" />
                                <div className="skeleton-line" />
                                <div className="skeleton-line half" />
                            </div>
                        ))}
                    </div>
                ) : visibleProducts.length > 0 ? (
                    <div className="product-grid">
                        {visibleProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <h3>No products found</h3>
                        <p>Try changing your category or price filter.</p>
                        <button
                            type="button"
                            onClick={() => {
                                setSearchParams({});
                                setMaxPrice(2000);
                            }}
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </section>
        </>
    );
}
