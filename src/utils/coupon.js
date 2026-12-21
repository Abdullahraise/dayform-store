export function isCouponExpired(coupon, now = new Date()) {
    if (!coupon?.expiry) return false;
    // Parse YYYY-MM-DD as end of day in local time
    const [year, month, day] = coupon.expiry.split("-").map(Number);
    const endOfDay = new Date(year, month - 1, day, 23, 59, 59, 999);
    return endOfDay < now;
}

export function getCouponStatus(coupon, subtotal, now = new Date()) {
    if (!coupon) {
        return { eligible: false, expired: false, reason: "Invalid coupon code." };
    }
    if (isCouponExpired(coupon, now)) {
        return { eligible: false, expired: true, reason: "This coupon has expired." };
    }
    if (subtotal < coupon.minOrder) {
        const remaining = coupon.minOrder - subtotal;
        return {
            eligible: false,
            expired: false,
            reason: `Add ₹${remaining.toLocaleString("en-IN")} more to unlock`,
        };
    }
    return { eligible: true, expired: false, reason: "Available for your order" };
}

export function calculateCouponDiscount(coupon, subtotal) {
    if (!coupon || !getCouponStatus(coupon, subtotal).eligible) return 0;
    const raw =
        coupon.type === "percent"
            ? (subtotal * coupon.value) / 100
            : coupon.value;
    return Math.min(raw, coupon.maxDiscount ?? Infinity);
}
