import { Link, Navigate } from "react-router-dom";
import { CheckCircle2, Package, ArrowRight } from "lucide-react";

export default function Success() {
    let order;
    try {
        order = JSON.parse(sessionStorage.getItem("dayform-order"));
    } catch {
        order = null;
    }

    if (!order) return <Navigate to="/" replace />;

    const date = new Date(order.date).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
    });

    const paymentNames = {
        upi: "UPI",
        card: "Credit / Debit Card",
        netbanking: "Net Banking",
        cod: "Cash on Delivery",
    };

    return (
        <main className="success-page">
            <div className="success-card">
                <div className="success-icon">
                    <CheckCircle2 size={58} />
                </div>

                <p className="eyebrow">ORDER CONFIRMED</p>
                <h1>Thank you for shopping!</h1>
                <p className="success-description">
                    Your order has been successfully placed. We&apos;ve got your everyday
                    essentials covered.
                </p>

                <div className="order-id">
                    <span>ORDER ID</span>
                    <strong>{order.id}</strong>
                </div>

                <div className="success-details">
                    <div>
                        <span>Amount</span>
                        <strong>₹{order.amount.toLocaleString("en-IN")}</strong>
                    </div>
                    <div>
                        <span>Payment method</span>
                        <strong>{paymentNames[order.method] || "Online Payment"}</strong>
                    </div>
                    <div>
                        <span>Order date</span>
                        <strong>{date}</strong>
                    </div>
                </div>

                <div className="success-items">
                    <h3>
                        <Package size={18} /> Your items
                    </h3>
                    {order.items.map((item) => (
                        <div className="success-item" key={`${item.id}-${item.size}`}>
                            <img src={item.image} alt={item.name} />
                            <div>
                                <strong>{item.name}</strong>
                                <p>
                                    Size: {item.size} · Qty: {item.quantity}
                                </p>
                            </div>
                            <strong>
                                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                            </strong>
                        </div>
                    ))}
                </div>

                <p className="delivery-estimate">
                    Estimated delivery: 5–7 business days
                </p>

                <Link
                    to="/"
                    onClick={() => sessionStorage.removeItem("dayform-order")}
                    className="checkout-button success-button"
                >
                    CONTINUE SHOPPING <ArrowRight size={17} />
                </Link>
            </div>
        </main>
    );
}
