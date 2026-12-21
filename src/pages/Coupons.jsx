import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Copy, Tag } from "lucide-react";
import { useStore } from "../context/useStore";

import { getCouponStatus } from "../utils/coupon";
import coupons from "../data/coupons";

const money = (amount) => `₹${amount.toLocaleString("en-IN")}`;

export default function Coupons() {
    const { subtotal, coupon, setCoupon } = useStore();
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const available = coupons.filter(
        (item) => getCouponStatus(item, subtotal).eligible
    );
    const unavailable = coupons.filter(
        (item) => !getCouponStatus(item, subtotal).eligible
    );

    const apply = (item) => {
        const status = getCouponStatus(item, subtotal);
        if (!status.eligible) {
            setMessage(status.reason);
            return;
        }
        setCoupon(item);
        navigate("/cart");
    };

    const copyCode = async (code) => {
        try {
            await navigator.clipboard.writeText(code);
            setMessage(`${code} copied. Apply it in your bag.`);
        } catch {
            setMessage(`Copy code manually: ${code}`);
        }
    };

    const renderCard = (item) => {
        const status = getCouponStatus(item, subtotal);
        const disabled = !status.eligible;

        return (
            <article
                className={`coupon-card ${disabled ? "coupon-disabled" : ""}`}
                key={item.code}
            >
                <div className="coupon-card-top">
                    <div className="coupon-icon">
                        <Tag size={23} />
                    </div>
                    <div>
                        <h2>{item.title}</h2>
                        <p>{item.description}</p>
                    </div>
                </div>

                <div className="coupon-code">
                    <strong>{item.code}</strong>
                    <button
                        type="button"
                        aria-label={`Copy ${item.code}`}
                        onClick={() => copyCode(item.code)}
                    >
                        <Copy size={16} />
                    </button>
                </div>

                <div className="coupon-details">
                    <span>Minimum order: {money(item.minOrder)}</span>
                    <span>Valid till: {item.expiry}</span>
                </div>

                <p className="coupon-eligibility">{status.reason}</p>

                <button
                    type="button"
                    className="coupon-apply-button"
                    disabled={disabled}
                    onClick={() => apply(item)}
                >
                    {coupon?.code === item.code ? "APPLIED" : "APPLY OFFER"}
                </button>
            </article>
        );
    };

    return (
        <main className="page-container">
            <Link to="/cart" className="back-link">
                <ArrowLeft size={16} /> Back to bag
            </Link>

            <div className="page-heading">
                <div>
                    <p className="eyebrow">MORE VALUE FOR YOU</p>
                    <h1>Available offers</h1>
                </div>
            </div>

            {message && (
                <p className="coupon-message" role="status">
                    {message}
                </p>
            )}

            <section className="coupon-section">
                <h2 className="coupon-section-title">
                    Available ({available.length})
                </h2>
                {available.length > 0 ? (
                    <div className="coupon-grid">{available.map(renderCard)}</div>
                ) : (
                    <p className="form-hint">
                        No offers unlocked yet for your current bag total ({money(subtotal)}).
                    </p>
                )}
            </section>

            {unavailable.length > 0 && (
                <section className="coupon-section">
                    <h2 className="coupon-section-title">
                        Unavailable ({unavailable.length})
                    </h2>
                    <div className="coupon-grid">{unavailable.map(renderCard)}</div>
                </section>
            )}
        </main>
    );
}
