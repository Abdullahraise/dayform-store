import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { useStore } from "../context/useStore";


const money = (amount) =>
    `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const popularBanks = ["State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank"];
const banks = [
    ...popularBanks,
    "Kotak Mahindra Bank",
    "Punjab National Bank",
    "Bank of Baroda",
    "Canara Bank",
];

const upiApps = [
    { label: "Google Pay", suffix: "@okaxis" },
    { label: "PhonePe", suffix: "@ybl" },
    { label: "Paytm", suffix: "@paytm" },
];

const savedAddress = {
    name: "Aarav Sharma",
    phone: "9876543210",
    line: "14, Anna Nagar 2nd Avenue",
    city: "Chennai",
    pincode: "600040",
};

export default function Checkout() {
    const { cart, total, subtotal, couponDiscount, deliveryFee, clearCart } =
        useStore();
    const navigate = useNavigate();
    const timerRef = useRef(null);

    const [useSavedAddress, setUseSavedAddress] = useState(true);
    const [address, setAddress] = useState(savedAddress);

    const [paymentMethod, setPaymentMethod] = useState("upi");
    const [upiId, setUpiId] = useState("");
    const [card, setCard] = useState({
        number: "",
        name: "",
        expiry: "",
        cvv: "",
    });
    const [bank, setBank] = useState("");
    const [processing, setProcessing] = useState(false);

    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    const updateAddress = (e) => {
        setAddress({ ...address, [e.target.name]: e.target.value });
    };

    const updateCard = (e) => {
        setCard({ ...card, [e.target.name]: e.target.value });
    };

    const switchAddressMode = (useSaved) => {
        setUseSavedAddress(useSaved);
        setAddress(
            useSaved
                ? savedAddress
                : { name: "", phone: "", line: "", city: "", pincode: "" }
        );
    };

    const cardNumber = card.number.replace(/\s/g, "");
    const cardBrand = /^4/.test(cardNumber)
        ? "Visa"
        : /^(5[1-5]|2)/.test(cardNumber)
            ? "Mastercard"
            : /^6/.test(cardNumber)
                ? "RuPay"
                : "";

    const validAddress =
        address.name.trim().length >= 2 &&
        /^[6-9]\d{9}$/.test(address.phone) &&
        address.line.trim().length >= 5 &&
        address.city.trim().length >= 2 &&
        /^\d{6}$/.test(address.pincode);

    const validCard =
        /^\d{16}$/.test(cardNumber) &&
        /^\d{2}\/\d{2}$/.test(card.expiry) &&
        /^\d{3,4}$/.test(card.cvv) &&
        card.name.trim().length >= 2;

    const validPayment =
        paymentMethod === "upi"
            ? /^[\w.-]+@[\w-]+$/.test(upiId.trim())
            : paymentMethod === "card"
                ? validCard
                : paymentMethod === "netbanking"
                    ? Boolean(bank)
                    : paymentMethod === "cod"
                        ? total < 5000
                        : false;

    const valid = cart.length > 0 && validAddress && validPayment;

    const placeOrder = (e) => {
        e.preventDefault();
        if (!valid || processing) return;

        setProcessing(true);

        const order = {
            id: `DF${Date.now().toString().slice(-8)}`,
            amount: total,
            method: paymentMethod,
            date: new Date().toISOString(),
            address,
            items: cart,
        };

        // Mock payment only. No real payment is processed.
        timerRef.current = setTimeout(() => {
            sessionStorage.setItem("dayform-order", JSON.stringify(order));
            clearCart();
            navigate("/success", { replace: true });
        }, 1500);
    };

    if (cart.length === 0 && !processing) {
        return (
            <main className="page-container empty-state">
                <h2>Your bag is empty</h2>
                <Link to="/" className="primary-button">
                    Continue shopping
                </Link>
            </main>
        );
    }

    return (
        <main className="page-container">
            <Link to="/cart" className="back-link">
                <ArrowLeft size={16} /> Back to bag
            </Link>

            <div className="page-heading">
                <div>
                    <p className="eyebrow">ALMOST THERE</p>
                    <h1>Checkout</h1>
                </div>
                <span>
          <ShieldCheck size={16} /> Secure checkout
        </span>
            </div>

            <form className="checkout-layout" onSubmit={placeOrder}>
                <div className="checkout-main">
                    <section className="checkout-card">
                        <div className="card-header-row">
                            <h2>1. Delivery address</h2>
                            <button
                                type="button"
                                className="browse-coupons"
                                onClick={() => switchAddressMode(!useSavedAddress)}
                            >
                                {useSavedAddress ? "+ Add new address" : "Use saved address"}
                            </button>
                        </div>

                        {useSavedAddress ? (
                            <div className="saved-address-box">
                                <strong>{savedAddress.name}</strong>
                                <p>{savedAddress.line}</p>
                                <p>
                                    {savedAddress.city} — {savedAddress.pincode}
                                </p>
                                <p>Mobile: {savedAddress.phone}</p>
                            </div>
                        ) : (
                            <div className="form-grid">
                                <label>
                                    Full name
                                    <input
                                        name="name"
                                        value={address.name}
                                        onChange={updateAddress}
                                        required
                                        placeholder="Your name"
                                    />
                                </label>
                                <label>
                                    Mobile number
                                    <input
                                        name="phone"
                                        value={address.phone}
                                        onChange={updateAddress}
                                        required
                                        maxLength={10}
                                        placeholder="10-digit mobile number"
                                    />
                                </label>
                                <label className="full-width">
                                    Address
                                    <textarea
                                        name="line"
                                        value={address.line}
                                        onChange={updateAddress}
                                        required
                                        placeholder="House number, street, area"
                                    />
                                </label>
                                <label>
                                    City
                                    <input
                                        name="city"
                                        value={address.city}
                                        onChange={updateAddress}
                                        required
                                    />
                                </label>
                                <label>
                                    PIN code
                                    <input
                                        name="pincode"
                                        value={address.pincode}
                                        onChange={updateAddress}
                                        required
                                        maxLength={6}
                                    />
                                </label>
                            </div>
                        )}
                    </section>

                    <section className="checkout-card">
                        <h2>2. Payment method</h2>

                        <div className="payment-options">
                            {[
                                ["upi", "UPI"],
                                ["card", "Credit / Debit Card"],
                                ["netbanking", "Net Banking"],
                                ["cod", "Cash on Delivery"],
                            ].map(([value, label]) => (
                                <label
                                    className={`payment-option ${
                                        paymentMethod === value ? "payment-selected" : ""
                                    }`}
                                    key={value}
                                >
                                    <input
                                        type="radio"
                                        name="payment"
                                        value={value}
                                        checked={paymentMethod === value}
                                        onChange={() => setPaymentMethod(value)}
                                    />
                                    {label}
                                </label>
                            ))}
                        </div>

                        {paymentMethod === "upi" && (
                            <div className="payment-fields">
                                <div className="quick-picks">
                                    {upiApps.map((app) => (
                                        <button
                                            key={app.label}
                                            type="button"
                                            className="quick-pick-chip"
                                            onClick={() => setUpiId(`name${app.suffix}`)}
                                        >
                                            {app.label}
                                        </button>
                                    ))}
                                </div>
                                <label>
                                    UPI ID
                                    <input
                                        value={upiId}
                                        onChange={(e) => setUpiId(e.target.value)}
                                        placeholder="example@upi"
                                    />
                                </label>
                                <p className="form-hint">
                                    Pick an app or enter a valid UPI ID for this mock payment.
                                </p>
                            </div>
                        )}

                        {paymentMethod === "card" && (
                            <div className="payment-fields form-grid">
                                <label className="full-width">
                                    Card number{" "}
                                    {cardBrand && (
                                        <span className="card-brand"> · {cardBrand}</span>
                                    )}
                                    <input
                                        name="number"
                                        value={card.number}
                                        onChange={(e) =>
                                            updateCard({
                                                target: {
                                                    name: "number",
                                                    value: e.target.value
                                                        .replace(/\D/g, "")
                                                        .slice(0, 16)
                                                        .replace(/(.{4})/g, "$1 ")
                                                        .trim(),
                                                },
                                            })
                                        }
                                        placeholder="1234 5678 9012 3456"
                                        maxLength={19}
                                    />
                                </label>
                                <label className="full-width">
                                    Name on card
                                    <input
                                        name="name"
                                        value={card.name}
                                        onChange={updateCard}
                                        placeholder="Cardholder name"
                                    />
                                </label>
                                <label>
                                    Expiry (MM/YY)
                                    <input
                                        name="expiry"
                                        value={card.expiry}
                                        onChange={(e) =>
                                            setCard({
                                                ...card,
                                                expiry: e.target.value
                                                    .replace(/\D/g, "")
                                                    .slice(0, 4)
                                                    .replace(/^(\d{2})(\d)/, "$1/$2"),
                                            })
                                        }
                                        placeholder="MM/YY"
                                        maxLength={5}
                                    />
                                </label>
                                <label>
                                    CVV
                                    <input
                                        name="cvv"
                                        type="password"
                                        value={card.cvv}
                                        onChange={(e) =>
                                            setCard({
                                                ...card,
                                                cvv: e.target.value.replace(/\D/g, "").slice(0, 4),
                                            })
                                        }
                                        placeholder="CVV"
                                        maxLength={4}
                                    />
                                </label>
                            </div>
                        )}

                        {paymentMethod === "netbanking" && (
                            <div className="payment-fields">
                                <div className="quick-picks">
                                    {popularBanks.map((b) => (
                                        <button
                                            key={b}
                                            type="button"
                                            className={`quick-pick-chip ${
                                                bank === b ? "active-chip" : ""
                                            }`}
                                            onClick={() => setBank(b)}
                                        >
                                            {b}
                                        </button>
                                    ))}
                                </div>
                                <label>
                                    All banks
                                    <select
                                        value={bank}
                                        onChange={(e) => setBank(e.target.value)}
                                    >
                                        <option value="">Choose a bank</option>
                                        {banks.map((item) => (
                                            <option key={item} value={item}>
                                                {item}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            </div>
                        )}

                        {paymentMethod === "cod" && (
                            <p className="form-hint">
                                {total < 5000
                                    ? "Cash on Delivery is available for this order."
                                    : "COD is unavailable for orders of ₹5,000 or more."}
                            </p>
                        )}
                    </section>
                </div>

                <aside className="order-summary checkout-summary">
                    <h2>Order summary</h2>

                    {cart.map((item) => (
                        <div className="checkout-item" key={`${item.id}-${item.size}`}>
                            <img src={item.image} alt={item.name} />
                            <div>
                                <strong>{item.name}</strong>
                                <p>
                                    Size: {item.size} · Qty: {item.quantity}
                                </p>
                            </div>
                            <strong>{money(item.price * item.quantity)}</strong>
                        </div>
                    ))}

                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>{money(subtotal)}</span>
                    </div>
                    <div className="summary-row">
                        <span>Coupon discount</span>
                        <span>-{money(couponDiscount)}</span>
                    </div>
                    <div className="summary-row">
                        <span>Delivery</span>
                        <span>{deliveryFee === 0 ? "FREE" : money(deliveryFee)}</span>
                    </div>

                    <div className="summary-total">
                        <strong>Payable amount</strong>
                        <strong>{money(total)}</strong>
                    </div>

                    <button
                        className="checkout-button"
                        type="submit"
                        disabled={!valid || processing}
                    >
                        {processing ? "PROCESSING..." : `PAY ${money(total)}`}
                    </button>

                    {!valid && (
                        <p className="form-hint">
                            Complete your address and valid payment details to continue.
                        </p>
                    )}
                    <p className="secure-note">
                        Demo checkout · No real payment will be charged
                    </p>
                </aside>
            </form>
        </main>
    );
}
