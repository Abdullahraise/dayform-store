import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Minus, Plus, Trash2, Tag } from "lucide-react";
import { useStore } from "../context/useStore";
import { getCouponStatus } from "../utils/coupon";
import coupons from "../data/coupons";

const money = (amount) =>
    `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

export default function Cart() {
    const {
        cart,
        updateQuantity,
        updateItemSize,
        removeFromCart,
        coupon,
        setCoupon,
        subtotal,
        mrpTotal,
        productDiscount,
        couponDiscount,
        deliveryFee,
        total,
    } = useStore();

    const [code, setCode] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const totalSavings = productDiscount + couponDiscount;

    const applyCoupon = (selectedCoupon) => {
        const status = getCouponStatus(selectedCoupon, subtotal);
        if (!status.eligible) {
            setMessage(status.reason);
            return;
        }

        setCoupon(selectedCoupon);
        setMessage(`${selectedCoupon.code} applied successfully!`);
        setCode("");
    };

    const handleManualApply = () => {
        const selected = coupons.find(
            (item) => item.code === code.trim().toUpperCase()
        );
        applyCoupon(selected);
    };

    if (cart.length === 0) {
        return (
            <main className="page-container">
                <div className="empty-state cart-empty">
                    <div className="empty-icon">🛍️</div>
                    <h2>Your bag is empty</h2>
                    <p>Looks like you haven&apos;t added anything yet.</p>
                    <Link to="/" className="primary-button">
                        START SHOPPING
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="page-container">
            <Link to="/" className="back-link">
                <ArrowLeft size={16} /> Continue shopping
            </Link>

            <div className="page-heading">
                <div>
                    <p className="eyebrow">YOUR SELECTION</p>
                    <h1>Shopping bag</h1>
                </div>
                <span>{cart.reduce((sum, item) => sum + item.quantity, 0)} items</span>
            </div>

            <div className="cart-layout">
                <section className="cart-items">
                    {cart.map((item) => (
                        <article className="cart-item" key={`${item.id}-${item.size}`}>
                            <img src={item.image} alt={item.name} />

                            <div className="cart-item-details">
                                <p className="product-category">
                                    {item.brand} · {item.category}
                                </p>
                                <h3>{item.name}</h3>

                                <label className="cart-size-picker">
                                    Size:{" "}
                                    <select
                                        value={item.size}
                                        onChange={(e) =>
                                            updateItemSize(item.id, item.size, e.target.value)
                                        }
                                        aria-label={`Change size for ${item.name}`}
                                    >
                                        {(item.sizes || [item.size]).map((s) => (
                                            <option key={s} value={s}>
                                                {s}
                                            </option>
                                        ))}
                                    </select>
                                </label>

                                <div className="product-prices">
                                    <strong>{money(item.price)}</strong>
                                    <del>{money(item.mrp)}</del>
                                </div>

                                <div className="quantity-control">
                                    <button
                                        type="button"
                                        aria-label={`Decrease quantity of ${item.name}`}
                                        onClick={() =>
                                            updateQuantity(item.id, item.size, item.quantity - 1)
                                        }
                                        disabled={item.quantity === 1}
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span>{item.quantity}</span>
                                    <button
                                        type="button"
                                        aria-label={`Increase quantity of ${item.name}`}
                                        onClick={() =>
                                            updateQuantity(item.id, item.size, item.quantity + 1)
                                        }
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                            </div>

                            <div className="cart-item-end">
                                <strong>{money(item.price * item.quantity)}</strong>
                                <button
                                    type="button"
                                    className="remove-button"
                                    onClick={() => removeFromCart(item.id, item.size)}
                                    aria-label={`Remove ${item.name}`}
                                >
                                    <Trash2 size={17} />
                                </button>
                            </div>
                        </article>
                    ))}
                </section>

                <aside className="order-summary">
                    <h2>Price details</h2>

                    {totalSavings > 0 && (
                        <p className="savings-banner">
                            You&apos;re saving {money(totalSavings)} on this order
                        </p>
                    )}

                    <div className="summary-row">
                        <span>MRP total</span>
                        <span>{money(mrpTotal)}</span>
                    </div>
                    <div className="summary-row discount-row">
                        <span>Product discount</span>
                        <span>-{money(productDiscount)}</span>
                    </div>
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>{money(subtotal)}</span>
                    </div>

                    <div className="summary-row">
                        <span>Delivery fee</span>
                        <span>{deliveryFee === 0 ? "FREE" : money(deliveryFee)}</span>
                    </div>

                    {subtotal > 0 && subtotal < 999 && (
                        <p className="delivery-hint">
                            Add {money(999 - subtotal)} more for free delivery.
                        </p>
                    )}

                    <div className="coupon-box">
                        <div className="coupon-title">
                            <Tag size={17} /> Apply coupon
                        </div>

                        {coupon ? (
                            <div className="applied-coupon">
                <span>
                  <strong>{coupon.code}</strong> applied
                </span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setCoupon(null);
                                        setMessage("");
                                    }}
                                >
                                    Remove
                                </button>
                            </div>
                        ) : (
                            <div className="coupon-input">
                                <input
                                    value={code}
                                    onChange={(e) => setCode(e.target.value)}
                                    placeholder="Enter coupon code"
                                    aria-label="Coupon code"
                                />
                                <button type="button" onClick={handleManualApply}>
                                    APPLY
                                </button>
                            </div>
                        )}

                        {message && (
                            <p className="coupon-message" role="status">
                                {message}
                            </p>
                        )}

                        <button
                            type="button"
                            className="browse-coupons"
                            onClick={() => navigate("/coupons")}
                        >
                            View available coupons <ArrowRight size={15} />
                        </button>
                    </div>

                    <div className="summary-row coupon-discount-row">
                        <span>Coupon discount</span>
                        <span>-{money(couponDiscount)}</span>
                    </div>

                    <div className="summary-total">
                        <strong>Amount payable</strong>
                        <strong>{money(total)}</strong>
                    </div>

                    <button
                        type="button"
                        className="checkout-button"
                        onClick={() => navigate("/checkout")}
                    >
                        PROCEED TO CHECKOUT <ArrowRight size={17} />
                    </button>

                    <p className="secure-note">Secure checkout · Easy returns</p>
                </aside>
            </div>
        </main>
    );
}
