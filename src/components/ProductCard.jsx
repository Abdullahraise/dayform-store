import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { useStore } from "../context/useStore";

export default function ProductCard({ product }) {
    const [size, setSize] = useState(product.sizes[0]);
    const [added, setAdded] = useState(false);
    const { addToCart } = useStore();

    const discount = Math.max(
        0,
        Math.round(((product.mrp - product.price) / product.mrp) * 100)
    );

    const handleAdd = () => {
        addToCart(product, size);
        setAdded(true);
        setTimeout(() => setAdded(false), 1200);
    };

    return (
        <article className="product-card">
            <div className="product-image">
                <img src={product.image} alt={product.name} loading="lazy" />
                {discount > 0 && <span className="discount-tag">{discount}% OFF</span>}
                <button
                    type="button"
                    className="quick-add"
                    onClick={handleAdd}
                    aria-label={`Quick add ${product.name} (${size}) to bag`}
                >
                    <ShoppingBag size={18} />
                </button>
            </div>

            <div className="product-info">
                <p className="product-category">
                    {product.brand} · {product.category}
                </p>
                <h3>{product.name}</h3>

                <div className="product-prices">
                    <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                    <del>₹{product.mrp.toLocaleString("en-IN")}</del>
                </div>

                <div className="size-selector" role="group" aria-label={`Select size for ${product.name}`}>
                    {product.sizes.map((item) => (
                        <button
                            key={item}
                            type="button"
                            className={size === item ? "selected-size" : ""}
                            onClick={() => setSize(item)}
                            aria-pressed={size === item}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <button type="button" className="add-button" onClick={handleAdd}>
                    {added ? "ADDED TO BAG ✓" : "ADD TO BAG"}
                </button>
            </div>
        </article>
    );
}
